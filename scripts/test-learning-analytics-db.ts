import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { completeLesson, getLearningAnalytics, recordStudyInterval } from "../src/features/analytics/service";
import { getLessonsForTopic } from "../src/lib/curriculum";
import { claimChallengeAttempt, finishChallengeAttempt, getPracticeSummary, releaseChallengeGuidance } from "../src/features/challenges/service";
import { getPrisma } from "../src/lib/prisma";

async function main() {
  const url = new URL(process.env.DATABASE_URL ?? "postgresql://missing");
  assert.equal(process.env.ALLOW_LOCAL_ANALYTICS_TEST, "1");
  assert(["localhost", "127.0.0.1"].includes(url.hostname), "Use a disposable local database.");
  const prisma = getPrisma();
  const email = () => "analytics-fixture-" + randomUUID() + "@example.test";
  const [learner, other] = await Promise.all([
    prisma.user.create({ data: { email: email() } }),
    prisma.user.create({ data: { email: email() } }),
  ]);
  const userId = learner.id;
  const topicId = "arrays";
  const mastery = async () => (await getLearningAnalytics(userId)).topics.find(({ id }) => id === topicId)?.mastery;
  try {
    const quiz = await prisma.quiz.findFirstOrThrow({ where: { topicId }, select: { id: true } });
    await prisma.userProgress.create({ data: { userId, topicId, status: "STUDIED", lastViewedLessonId: "3.4" } });
    assert.equal(await mastery(), "Keep learning", "Older studied records do not become independent evidence.");
    assert.equal(await completeLesson(userId, topicId, "3.3"), false);
    await Promise.all(Array.from({ length: 3 }, () => completeLesson(userId, topicId, "3.4")));
    assert.equal(await prisma.lessonCompletion.count({ where: { userId } }), 1);

    const now = new Date();
    const slot = new Date(now.getTime() - 150_000);
    await Promise.all([recordStudyInterval(userId, slot), recordStudyInterval(userId, slot)]);
    await recordStudyInterval(userId, now);
    await recordStudyInterval(userId, new Date(now.getTime() - 31 * 86_400_000));
    await prisma.quizAttempt.create({ data: { userId, quizId: quiz.id, score: 0, totalQuestions: 5, completedAt: now } });
    assert.equal(await mastery(), "Ready to verify");
    await prisma.quizAttempt.create({ data: { userId, quizId: quiz.id, score: 4, totalQuestions: 5, completedAt: now } });

    const attempt = { userId, challengeId: "array-value-at-index", revision: 1, status: "ACCEPTED" as const,
      sourceDigest: "a".repeat(64), startedAt: now, expiresAt: new Date(now.getTime() + 60_000), completedAt: now };
    await prisma.challengeAttempt.create({ data: { ...attempt, requestKey: randomUUID(), hintsRevealed: 1 } });
    assert.equal(await mastery(), "Ready to verify");
    await prisma.challengeAttempt.create({ data: { ...attempt, requestKey: randomUUID(), hintsRevealed: 0 } });
    assert.equal(await mastery(), "Mastered");

    const isolated = await getLearningAnalytics(other.id);
    assert.equal(isolated.lessonsCompleted, 0);
    assert.equal(isolated.quizCount, 0);
    assert.equal(isolated.studySeconds, 0);
    assert.equal(isolated.recentAttempts.length, 0);
    const analytics = await getLearningAnalytics(userId, now);
    assert.equal(analytics.lessonsCompleted, 1);
    assert.equal(analytics.challengeCompleted, 1);
    assert.equal(analytics.studySeconds, 60);
    assert.equal(analytics.sessions, 2);
    assert.equal(analytics.quizCount, 2);
    const queueTopic = "queues";
    for (const { id } of getLessonsForTopic(queueTopic)) assert(await completeLesson(userId, queueTopic, id));
    const queueQuiz = await prisma.quiz.findFirstOrThrow({ where: { topicId: queueTopic }, select: { id: true } });
    await prisma.quizAttempt.create({ data: { userId, quizId: queueQuiz.id, score: 3, totalQuestions: 3, completedAt: now } });
    const currentQueue = async () => (await getLearningAnalytics(userId)).topics.find(({ id }) => id === queueTopic);
    assert.equal((await currentQueue())?.mastery, "Mastered", "Supplemental coding does not revoke existing topic mastery");
    assert.equal((await currentQueue())?.masteredChallenges, 0);
    const reference = { challengeId: "bounded-fifo", revision: 1 };
    assert.equal(await releaseChallengeGuidance(userId, reference, 1), null);
    const claim = await claimChallengeAttempt(userId, { ...reference, requestKey: randomUUID(), source: "class Main {}" });
    assert.equal(claim.outcome, "claimed");
    if (claim.outcome !== "claimed") throw new Error("Missing independent challenge attempt");
    await finishChallengeAttempt(userId, claim.attempt.id, "ACCEPTED");
    assert.equal((await getPracticeSummary(userId)).byId[reference.challengeId]?.status, "Mastered");
    assert.equal((await currentQueue())?.masteredChallenges, 1);
    assert.equal((await currentQueue())?.mastery, "Mastered");

    console.log("Local analytics fixtures passed: legacy data, related reading, duplicate completion/interval, rolling window, 0-score, assisted vs independent evidence, and account isolation.");
  } finally {
    await prisma.user.deleteMany({ where: { id: { in: [learner.id, other.id] } } });
    await prisma.$disconnect();
  }
}

void main().catch((error) => { console.error(error); process.exitCode = 1; });
