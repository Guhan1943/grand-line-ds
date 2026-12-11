import "server-only";

import { getTopic } from "@/lib/curriculum";
import { getPrisma } from "@/lib/prisma";
import { digest } from "./proof";
import { backupFormat, backupSchema, evidenceSchema, personalSchema } from "./schema";

export async function exportAccount(userId: string) {
  const prisma = getPrisma();
  const [profile, preferences, notes, bookmarks, progress, experiments, templates, completions, studyIntervals, quizzes, challenges, assistance] =
    await prisma.$transaction([
      prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true } }),
      prisma.workspacePreference.findUnique({
        where: { userId }, select: { theme: true, reduceMotion: true, playbackPercent: true, lessonNotices: true, quizNotices: true, challengeNotices: true },
      }),
      prisma.userNote.findMany({ where: { userId }, select: { topicId: true, content: true } }),
      prisma.bookmark.findMany({ where: { userId }, select: { topicId: true } }),
      prisma.userProgress.findMany({
        where: { userId }, select: { topicId: true, status: true, lastViewedLessonId: true, startedAt: true, completedAt: true, lastViewedAt: true },
      }),
      prisma.experiment.findMany({ where: { userId }, select: { name: true, topicId: true, configuration: true, cursor: true, archivedAt: true } }),
      prisma.experimentTemplate.findMany({ where: { userId }, select: { name: true, category: true, configuration: true } }),
      prisma.lessonCompletion.findMany({ where: { userId }, select: { topicId: true, lessonId: true, completedAt: true } }),
      prisma.studyInterval.findMany({ where: { userId }, select: { startsAt: true }, orderBy: { startsAt: "asc" } }),
      prisma.quizAttempt.findMany({
        where: { userId, completedAt: { not: null }, score: { not: null } },
        select: { id: true, quizId: true, score: true, totalQuestions: true, startedAt: true, completedAt: true, feedback: true,
          answers: { select: { questionId: true, selectedAnswer: true, isCorrect: true } } },
      }),
      prisma.challengeAttempt.findMany({
        where: { userId, completedAt: { not: null }, status: { not: "RUNNING" } },
        select: { id: true, challengeId: true, revision: true, status: true, hintsRevealed: true, solutionRevealed: true,
          startedAt: true, expiresAt: true, completedAt: true },
      }),
      prisma.challengeAssistance.findMany({ where: { userId }, select: { challengeId: true, revision: true, hintsRevealed: true, solutionRevealed: true } }),
    ], { isolationLevel: "RepeatableRead" });
  const personal = personalSchema.parse({
    displayName: profile.name,
    preferences,
    notes,
    bookmarks: bookmarks.map(({ topicId }) => topicId),
    progress: progress.map((row) => ({
      ...row, lastViewedLessonId: row.lastViewedLessonId && getTopic(row.topicId)?.coreLessonIds.includes(row.lastViewedLessonId) ? row.lastViewedLessonId : null,
      startedAt: row.startedAt.toISOString(), completedAt: row.completedAt?.toISOString() ?? null, lastViewedAt: row.lastViewedAt.toISOString(),
    })),
    experiments: experiments.map((row) => ({ ...row, archivedAt: row.archivedAt?.toISOString() ?? null })),
    templates,
  });
  const evidence = evidenceSchema.parse({
    completions: completions.filter((row) => getTopic(row.topicId)?.coreLessonIds.includes(row.lessonId))
      .map((row) => ({ ...row, completedAt: row.completedAt.toISOString() })),
    studyIntervals: studyIntervals.map((row) => row.startsAt.toISOString()),
    quizzes: quizzes.map((row) => ({ ...row, startedAt: row.startedAt.toISOString(), completedAt: row.completedAt?.toISOString() })),
    challenges: challenges.map((row) => ({
      ...row, startedAt: row.startedAt.toISOString(), expiresAt: row.expiresAt.toISOString(), completedAt: row.completedAt?.toISOString(),
    })),
    assistance,
  });

  return backupSchema.parse({
    format: backupFormat, schemaVersion: 1, exportedAt: new Date().toISOString(), personal, evidence,
    proof: digest(userId, "evidence", evidence),
  });
}
