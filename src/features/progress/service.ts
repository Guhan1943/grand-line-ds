import "server-only";
import { ProgressStatus } from "@/generated/prisma/client";
import { getLesson, getLessonTopicId, getTopic, curriculumManifest } from "@/lib/curriculum";
import { getPrisma } from "@/lib/prisma";
import { findLatestResumableProgress, nextTopicProgressStatus, summarizeTopicProgress } from "@/features/progress/domain";

export async function getTopicLearningState(userId: string, topicId: string) {
  const [progress, bookmark, note] = await Promise.all([
    getPrisma().userProgress.findUnique({ where: { userId_topicId: { userId, topicId } } }),
    getPrisma().bookmark.findUnique({ where: { userId_topicId: { userId, topicId } }, select: { createdAt: true } }),
    getTopicNote(userId, topicId),
  ]);

  return {
    status: progress?.status ?? null,
    isBookmarked: Boolean(bookmark),
    note: note.content,
    noteUpdatedAt: note.updatedAt?.toISOString() ?? null,
  };
}

export async function getTopicNote(userId: string, topicId: string) {
  const note = await getPrisma().userNote.findUnique({
    where: { userId_topicId: { userId, topicId } },
    select: { content: true, updatedAt: true },
  });
  return { content: note?.content ?? "", updatedAt: note?.updatedAt ?? null };
}

export async function getTopicProgressStatuses(userId: string) {
  const rows = await getPrisma().userProgress.findMany({ where: { userId }, select: { topicId: true, status: true } });
  return Object.fromEntries(rows.map((row) => [row.topicId, row.status]));
}

export async function getTopicProgressStatus(userId: string, topicId: string) {
  const progress = await getPrisma().userProgress.findUnique({
    where: { userId_topicId: { userId, topicId } },
    select: { status: true },
  });
  return { status: progress?.status ?? null };
}

export async function recordLessonView(userId: string, lessonId: string, requestedTopicId?: string) {
  const topicId = requestedTopicId ?? getLessonTopicId(lessonId);
  if (!topicId || !getTopic(topicId)?.coreLessonIds.includes(lessonId)) return false;

  await getPrisma().userProgress.upsert({
    where: { userId_topicId: { userId, topicId } },
    create: {
      userId,
      topicId,
      lastViewedLessonId: lessonId,
      lastViewedAt: new Date(),
      status: ProgressStatus.IN_PROGRESS,
    },
    update: { lastViewedLessonId: lessonId, lastViewedAt: new Date() },
  });
  return true;
}

export async function setTopicStudied(userId: string, topicId: string, studied: boolean) {
  if (!getTopic(topicId)) return false;
  const current = await getPrisma().userProgress.findUnique({
    where: { userId_topicId: { userId, topicId } },
    select: { status: true },
  });
  if (current?.status === ProgressStatus.MASTERED) return true;
  const now = new Date();
  const status = nextTopicProgressStatus(current?.status ?? null, studied);
  await getPrisma().userProgress.upsert({
    where: { userId_topicId: { userId, topicId } },
    create: { userId, topicId, status, completedAt: studied ? now : null },
    update: { status, completedAt: studied ? now : null },
  });
  return true;
}

export async function getDashboardLearningData(userId: string) {
  const [savedProgress, bookmarkCount, noteCount] = await Promise.all([
    getPrisma().userProgress.findMany({
      where: { userId },
      orderBy: { lastViewedAt: "desc" },
      select: { topicId: true, status: true, lastViewedAt: true, lastViewedLessonId: true },
    }),
    getPrisma().bookmark.count({ where: { userId } }),
    getPrisma().userNote.count({ where: { userId } }),
  ]);
  const progressRows = savedProgress.filter((row) => getTopic(row.topicId));
  const progressByTopic = new Map(progressRows.map((row) => [row.topicId, row.status]));
  const phases = curriculumManifest.domains.map((phase) => {
    const topics = curriculumManifest.topics.filter((topic) => topic.domainId === phase.id);
    const counts = summarizeTopicProgress(topics.flatMap((topic) => progressByTopic.get(topic.id) ?? []));
    return { id: phase.id, title: phase.title, topicCount: topics.length, ...counts };
  });
  const latest = findLatestResumableProgress(progressRows, (lessonId) => Boolean(getLesson(lessonId)));
  const resumeTopic = latest ? getTopic(latest.topicId) : undefined;
  const previousLessonId = latest?.lastViewedLessonId;
  const resumeLessonId = previousLessonId && resumeTopic?.coreLessonIds.includes(previousLessonId)
    ? previousLessonId
    : resumeTopic?.coreLessonIds[0];
  const resumeLesson = resumeLessonId ? getLesson(resumeLessonId) : undefined;
  const counts = summarizeTopicProgress(progressRows.map((row) => row.status));

  return {
    topicCount: curriculumManifest.topics.length,
    phases,
    ...counts,
    bookmarkCount,
    noteCount,
    resume: resumeLesson && resumeTopic ? { id: resumeLesson.id, title: resumeLesson.title, topicId: resumeTopic.id } : null,
    recentTopics: progressRows.filter((row) => row.lastViewedLessonId).slice(0, 5).map((row) => ({
      topicId: row.topicId,
      title: getTopic(row.topicId)?.title ?? row.topicId,
      status: row.status,
      lastViewedAt: row.lastViewedAt.toISOString(),
      lessonId: row.lastViewedLessonId,
    })),
  };
}

export async function getBookmarkedTopics(userId: string) {
  const rows = await getPrisma().bookmark.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { topicId: true, createdAt: true },
  });
  return rows.flatMap((row) => {
    const topic = getTopic(row.topicId);
    return topic ? [{ id: topic.id, title: topic.title, createdAt: row.createdAt.toISOString() }] : [];
  });
}

export async function getUserNotes(userId: string) {
  const rows = await getPrisma().userNote.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    select: { topicId: true, content: true, updatedAt: true },
  });
  return rows.flatMap((row) => {
    const topic = getTopic(row.topicId);
    return topic ? [{ topicId: row.topicId, title: topic.title, content: row.content, updatedAt: row.updatedAt.toISOString() }] : [];
  });
}
