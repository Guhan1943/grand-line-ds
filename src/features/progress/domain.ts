export type StudentProgressStatus = "IN_PROGRESS" | "STUDIED" | "MASTERED";

export type ProgressRow = {
  topicId: string;
  status: StudentProgressStatus;
  lastViewedAt: Date | string;
  lastViewedLessonId: string | null;
};

export function nextTopicProgressStatus(currentStatus: StudentProgressStatus | null, studied: boolean): StudentProgressStatus {
  if (currentStatus === "MASTERED") return "MASTERED";
  return studied ? "STUDIED" : "IN_PROGRESS";
}

export function summarizeTopicProgress(statuses: StudentProgressStatus[]) {
  return {
    completedTopicCount: statuses.filter((status) => status === "STUDIED" || status === "MASTERED").length,
    inProgressTopicCount: statuses.filter((status) => status === "IN_PROGRESS").length,
  };
}

export function findLatestResumableProgress(rows: ProgressRow[], isKnownLesson: (lessonId: string) => boolean) {
  return [...rows]
    .filter((row) => row.lastViewedLessonId && isKnownLesson(row.lastViewedLessonId))
    .sort((left, right) => new Date(right.lastViewedAt).getTime() - new Date(left.lastViewedAt).getTime())[0] ?? null;
}
