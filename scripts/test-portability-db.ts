import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { exportAccount } from "../src/features/portability/export";
import { canRestoreEvidence, restoreAccount } from "../src/features/portability/import";
import { createPreviewToken, digest, validPreviewToken } from "../src/features/portability/proof";
import { emptyEvidence, parseBackup } from "../src/features/portability/schema";
import { builtinConfiguration } from "../src/features/experiments/configuration";
import { getPrisma } from "../src/lib/prisma";

async function main() {
  const url = new URL(process.env.DATABASE_URL ?? "postgresql://missing");
  assert.equal(process.env.ALLOW_LOCAL_PORTABILITY_TEST, "1");
  assert(["localhost", "127.0.0.1"].includes(url.hostname), "Use a disposable local database.");
  process.env.PORTABLE_DATA_SECRET = randomUUID();
  const prisma = getPrisma();
  const email = () => "portable-fixture-" + randomUUID() + "@example.test";
  const [learner, other] = await Promise.all([
    prisma.user.create({ data: { email: email(), name: "Backup Source" } }),
    prisma.user.create({ data: { email: email(), name: "Backup Target" } }),
  ]);
  const userId = learner.id;
  const quiz = await prisma.quiz.findFirstOrThrow({ where: { topicId: "programming-basics" }, include: { questions: true } });
  const topicId = "programming-basics";
  const now = new Date();
  const config = builtinConfiguration("binary-search")!.configuration;
  try {
    await prisma.userNote.create({ data: { userId, topicId, content: "Previous note" } });
    await prisma.bookmark.create({ data: { userId, topicId } });
    await prisma.userProgress.create({ data: { userId, topicId, lastViewedLessonId: "1.1", status: "STUDIED" } });
    await prisma.experiment.create({ data: { userId, name: "Saved trace", configuration: config, cursor: 2, topicId } });
    await prisma.experimentTemplate.create({ data: { userId, name: "Area template", category: "Study", configuration: config } });
    await prisma.workspacePreference.create({ data: { userId, theme: "LIGHT" } });
    await prisma.lessonCompletion.create({ data: { userId, topicId, lessonId: "1.1" } });
    await prisma.studyInterval.create({ data: { userId, startsAt: now } });
    await prisma.challengeAssistance.create({ data: { userId, challengeId: "array-value-at-index", revision: 1, hintsRevealed: 1 } });
    await prisma.challengeAttempt.create({
      data: { userId, challengeId: "array-value-at-index", revision: 1, status: "ACCEPTED", sourceDigest: "f".repeat(64),
        requestKey: randomUUID(), startedAt: now, expiresAt: new Date(now.getTime() + 60_000), completedAt: now },
    });
    const quizAttempt = await prisma.quizAttempt.create({
      data: { userId, quizId: quiz.id, startedAt: now, completedAt: now, score: quiz.questions.length, totalQuestions: quiz.questions.length,
        answers: { create: quiz.questions.map(({ id, correctAnswer }) => ({ questionId: id, selectedAnswer: correctAnswer, isCorrect: true })) } },
    });
    const originalExperimentId = (await prisma.experiment.findFirstOrThrow({ where: { userId } })).id;
    const backup = await exportAccount(userId);
    const text = JSON.stringify(backup);
    assert(!text.includes(learner.email));
    assert(!text.includes("passwordHash"));
    assert(!text.includes("sourceDigest"));
    assert(!text.includes("requestKey"));
    assert(!parseBackup("[").ok);
    assert(!parseBackup(JSON.stringify({ ...backup, schemaVersion: 2 })).ok);
    assert(!parseBackup(JSON.stringify({ ...backup, personal: { ...backup.personal, bookmarks: [topicId, topicId] } })).ok);
    const parsed = parseBackup(text);
    assert(parsed.ok);
    assert(canRestoreEvidence(userId, parsed.evidence, parsed.proof));
    assert(!canRestoreEvidence(other.id, parsed.evidence, parsed.proof));
    assert(!canRestoreEvidence(userId, { ...parsed.evidence, quizzes: [] }, parsed.proof));
    const preview = createPreviewToken(userId, text);
    assert(preview);
    assert(validPreviewToken(userId, text, preview));
    assert(!validPreviewToken(other.id, text, preview));
    assert(!validPreviewToken(userId, text + " ", preview));
    assert(!validPreviewToken(userId, text, preview, Date.now() + 30 * 60_000));

    await prisma.userNote.create({ data: { userId: other.id, topicId, content: "Keep my note" } });
    await restoreAccount(other.id, parsed.personal, parsed.evidence, parsed.proof, false);
    await restoreAccount(other.id, parsed.personal, parsed.evidence, parsed.proof, false);
    assert.equal((await prisma.userNote.findFirstOrThrow({ where: { userId: other.id } })).content, "Keep my note");
    assert.equal(await prisma.experiment.count({ where: { userId: other.id } }), 1);
    assert.equal(await prisma.quizAttempt.count({ where: { userId: other.id } }), 0);

    await prisma.quizAttempt.deleteMany({ where: { userId } });
    await prisma.challengeAttempt.deleteMany({ where: { userId } });
    await prisma.challengeAssistance.deleteMany({ where: { userId } });
    await prisma.studyInterval.deleteMany({ where: { userId } });
    await prisma.lessonCompletion.deleteMany({ where: { userId } });
    await prisma.userNote.updateMany({ where: { userId }, data: { content: "Newer copy" } });

    const bad = { ...parsed.evidence, quizzes: [{ ...parsed.evidence.quizzes[0], quizId: "unknown-quiz" }] };
    await assert.rejects(restoreAccount(userId, parsed.personal, bad, digest(userId, "evidence", bad), true));
    assert.equal((await prisma.userNote.findFirstOrThrow({ where: { userId } })).content, "Newer copy");
    await restoreAccount(userId, parsed.personal, parsed.evidence, parsed.proof, true);
    await restoreAccount(userId, parsed.personal, parsed.evidence, parsed.proof, true);
    assert.equal((await prisma.userNote.findFirstOrThrow({ where: { userId } })).content, "Previous note");
    assert.equal((await prisma.experiment.findFirstOrThrow({ where: { userId } })).id, originalExperimentId);
    assert.equal(await prisma.quizAnswer.count({ where: { attemptId: quizAttempt.id } }), quiz.questions.length);
    assert.equal(await prisma.challengeAttempt.count({ where: { userId } }), 1);
    assert.equal((await prisma.challengeAssistance.findFirstOrThrow({ where: { userId } })).hintsRevealed, 1);
    assert.equal(await prisma.studyInterval.count({ where: { userId } }), 1);
    assert.equal(await prisma.lessonCompletion.count({ where: { userId } }), 1);
    const legacy = parseBackup(JSON.stringify({
      format: "grand-line-dsa-local-backup", schemaVersion: 1, profile: { schemaVersion: 1, displayName: "Legacy" },
      settings: { schemaVersion: 1, appearance: { theme: "dark" }, playback: { speed: "2x" }, accessibility: { reducedMotion: "system" },
        notifications: { "progress-milestones": true, "challenge-completions": true } },
      learningProgress: { schemaVersion: 1, current: "1.1", sections: { "1.1": "mastered" }, challenges: {} },
      bookProgress: { current: "1.1", statuses: { "1.1": "mastered" } },
      experiments: { schemaVersion: 1, active: null, saved: [] }, templates: { schemaVersion: 1, templates: [] },
    }));
    assert(legacy.ok && legacy.legacy);
    assert.equal(legacy.personal.progress[0].status, "IN_PROGRESS");
    assert.deepEqual(legacy.evidence, emptyEvidence);
    console.log("Portability passed: complete signed same-account round trip, cross-account evidence rejection, legacy recognition, duplicate validation, token expiry/tamper, non-destructive merge, scoped replace and rollback.");
  } finally {
    await prisma.user.deleteMany({ where: { id: { in: [learner.id, other.id] } } });
    await prisma.$disconnect();
  }
}

void main().catch((error) => { console.error(error); process.exitCode = 1; });
