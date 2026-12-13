import "server-only";
import { notify } from "@/features/workspace-services/service";
import { getPracticeSummary } from "@/features/challenges/service";
import { challengeDefinitions, practiceChallenges } from "@/features/challenges/catalog";
import { curriculumManifest, getLesson, getLessonHref, getTopic } from "@/lib/curriculum";
import { getPrisma } from "@/lib/prisma";
import { countStudySessions, studyIntervalSeconds, studyIntervalStart, topicEvidence, windowStart } from "./domain";

export async function completeLesson(userId: string, topicId: string, lessonId: string) {
  if (!getTopic(topicId)?.coreLessonIds.includes(lessonId)) return false;
  const result = await getPrisma().lessonCompletion.createMany({ data: { userId, topicId, lessonId }, skipDuplicates: true });
  if (result.count) {
    await notify(userId, {
      kind: "LESSON_COMPLETE", reference: topicId + ":" + lessonId,
      title: "Lesson completed · " + (getLesson(lessonId)?.title ?? lessonId), href: getLessonHref(lessonId, topicId),
    });
  }
  return true;
}

export async function hasCompletedLesson(userId: string, topicId: string, lessonId: string) {
  return Boolean(await getPrisma().lessonCompletion.findUnique({
    where: { userId_topicId_lessonId: { userId, topicId, lessonId } },
    select: { completedAt: true },
  }));
}

export async function recordStudyInterval(userId: string, now = new Date()) {
  await getPrisma().studyInterval.createMany({
    data: { userId, startsAt: studyIntervalStart(now) }, skipDuplicates: true,
  });
}

export async function getLearningAnalytics(userId: string, now = new Date()) {
  const prisma = getPrisma();
  const start = windowStart(now);
  const previousStart = windowStart(start);
  const [completionRows, intervals, quizzes, passing, practice, recentAttempts, quizCount] = await Promise.all([
    prisma.lessonCompletion.findMany({
      where: { userId }, orderBy: [{ completedAt: "desc" }, { lessonId: "asc" }],
      select: { lessonId: true, topicId: true, completedAt: true },
    }),
    prisma.studyInterval.findMany({
      where: { userId, startsAt: { gte: start, lte: now } },
      orderBy: { startsAt: "asc" }, select: { startsAt: true },
    }),
    prisma.quiz.findMany({ distinct: ["topicId"], select: { topicId: true } }),
    prisma.$queryRaw<{ topicId: string }[]>`SELECT DISTINCT quiz."topicId"
      FROM "QuizAttempt" attempt JOIN "Quiz" quiz ON quiz.id = attempt."quizId"
      WHERE attempt."userId" = ${userId} AND attempt."completedAt" IS NOT NULL
        AND attempt."totalQuestions" > 0 AND attempt.score <= attempt."totalQuestions"
        AND attempt.score::bigint * 5 >= attempt."totalQuestions"::bigint * 4`,
    getPracticeSummary(userId),
    prisma.challengeAttempt.findMany({
      where: { userId, completedAt: { not: null } },
      orderBy: [{ completedAt: "desc" }, { id: "asc" }], take: 10,
      select: { id: true, challengeId: true, revision: true, status: true, completedAt: true },
    }),
    prisma.quizAttempt.count({ where: { userId, completedAt: { gte: start, lte: now }, score: { not: null } } }),
  ]);

  const completedByTopic = new Map<string, Set<string>>();
  for (const row of completionRows) {
    if (!getTopic(row.topicId)?.coreLessonIds.includes(row.lessonId)) continue;
    const completed = completedByTopic.get(row.topicId) ?? new Set<string>();
    completed.add(row.lessonId);
    completedByTopic.set(row.topicId, completed);
  }
  const topicsWithQuiz = new Set(quizzes.map(({ topicId }) => topicId));
  const passedTopics = new Set(passing.map(({ topicId }) => topicId));
  const topics = curriculumManifest.topics.map((topic) => {
    const completed = completedByTopic.get(topic.id);
    const next = topic.coreLessonIds.find((lessonId) => !completed?.has(lessonId));
    const challenges = practiceChallenges.filter((entry) => entry.topicId === topic.id);
    const masteredChallenges = challenges.filter(({ id }) => practice.byId[id]?.status === "Mastered");
    const requiredChallenges = challenges.filter(({ independent }) => !independent);
    const requiredMastered = masteredChallenges.filter(({ independent }) => !independent);
    const hasQuiz = topicsWithQuiz.has(topic.id);
    const passed = passedTopics.has(topic.id);
    return {
      id: topic.id, title: topic.title, phaseId: topic.domainId,
      lessonCount: topic.coreLessonIds.length, completed: completed?.size ?? 0,
      completedLessonIds: [...(completed ?? [])],
      nextLessonId: next, mastery: topicEvidence(topic.coreLessonIds.length, completed?.size ?? 0, hasQuiz, passed, requiredChallenges.length, requiredMastered.length),
      quiz: hasQuiz ? passed ? "Passed" : "Pass needed" : "Unavailable",
      challenges: challenges.length, masteredChallenges: masteredChallenges.length,
    };
  });
  const recentCompletions = completionRows.filter((row) => completedByTopic.get(row.topicId)?.has(row.lessonId));
  return {
    topics, quizCount,
    lessonsCompleted: topics.reduce((sum, topic) => sum + topic.completed, 0),
    lessonsTotal: topics.reduce((sum, topic) => sum + topic.lessonCount, 0),
    masteryCount: topics.filter(({ mastery }) => mastery === "Mastered").length,
    challengeCompleted: practice.completed,
    challengeTotal: practiceChallenges.length,
    sessions: countStudySessions(intervals.map(({ startsAt }) => startsAt)),
    studySeconds: intervals.length * studyIntervalSeconds,
    completedInWindow: recentCompletions.filter(({ completedAt }) => completedAt >= start && completedAt <= now).length,
    completedInPreviousWindow: recentCompletions.filter(({ completedAt }) => completedAt >= previousStart && completedAt < start).length,
    recentCompletions: recentCompletions.slice(0, 10).map((row) => ({
      ...row, title: getLesson(row.lessonId)?.title ?? row.lessonId, href: getLessonHref(row.lessonId, row.topicId),
    })),
    recentAttempts: recentAttempts.map((row) => ({
      ...row, title: challengeDefinitions.find(({ id }) => id === row.challengeId)?.title ?? row.challengeId,
    })),
  };
}

export const activityTraceDays = 84;

/** Daily study minutes, lesson completions and quiz submissions for the last 12 weeks, oldest first (UTC days). */
export async function getActivityTrace(userId: string, now = new Date()) {
  const dayMs = 86_400_000;
  const today = Math.floor(now.getTime() / dayMs);
  const first = today - activityTraceDays + 1;
  const since = new Date(first * dayMs);
  const [intervals, completions, attempts] = await Promise.all([
    getPrisma().studyInterval.findMany({ where: { userId, startsAt: { gte: since } }, select: { startsAt: true } }),
    getPrisma().lessonCompletion.findMany({ where: { userId, completedAt: { gte: since } }, select: { completedAt: true } }),
    getPrisma().quizAttempt.findMany({ where: { userId, completedAt: { gte: since } }, select: { completedAt: true } }),
  ]);
  const days = Array.from({ length: activityTraceDays }, (_, index) => ({
    date: new Date((first + index) * dayMs).toISOString().slice(0, 10), studySeconds: 0, lessons: 0, quizzes: 0,
  }));
  const slot = (date: Date) => days[Math.floor(date.getTime() / dayMs) - first];
  for (const { startsAt } of intervals) { const day = slot(startsAt); if (day) day.studySeconds += studyIntervalSeconds; }
  for (const { completedAt } of completions) { const day = slot(completedAt); if (day) day.lessons += 1; }
  for (const { completedAt } of attempts) { const day = completedAt && slot(completedAt); if (day) day.quizzes += 1; }
  return days;
}
