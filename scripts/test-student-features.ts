import assert from "node:assert/strict";
import { findLatestResumableProgress, nextTopicProgressStatus, summarizeTopicProgress } from "../src/features/progress/domain";
import { noteSchema } from "../src/features/progress/schemas";

assert.equal(nextTopicProgressStatus(null, true), "STUDIED");
assert.equal(nextTopicProgressStatus("STUDIED", false), "IN_PROGRESS");
assert.equal(nextTopicProgressStatus("MASTERED", false), "MASTERED");
assert.equal(nextTopicProgressStatus("MASTERED", true), "MASTERED");

assert.deepEqual(
  summarizeTopicProgress(["IN_PROGRESS", "STUDIED", "MASTERED", "STUDIED"]),
  { completedTopicCount: 3, inProgressTopicCount: 1 },
);

const latest = findLatestResumableProgress([
  { topicId: "arrays", status: "IN_PROGRESS", lastViewedAt: "2026-12-07T10:00:00.000Z", lastViewedLessonId: "1.1" },
  { topicId: "search", status: "IN_PROGRESS", lastViewedAt: "2026-12-08T10:00:00.000Z", lastViewedLessonId: "missing" },
  { topicId: "loops", status: "IN_PROGRESS", lastViewedAt: "2026-12-07T11:00:00.000Z", lastViewedLessonId: "2.3" },
], (lessonId) => lessonId === "1.1" || lessonId === "2.3");
assert.equal(latest?.topicId, "loops", "resume should select the most recent valid lesson location");

assert.equal(noteSchema.safeParse({ topicId: "arrays", content: "remember edge cases" }).success, true);
assert.equal(noteSchema.safeParse({ topicId: "arrays", content: "x".repeat(10_001) }).success, false);
assert.equal(noteSchema.safeParse({ topicId: "", content: "note" }).success, false);

console.log("Student feature domain checks passed.");
