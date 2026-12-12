import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { challengeDefinitions } from "../src/features/challenges/catalog";
import { challengeHintSchema, challengeSubmissionSchema } from "../src/features/challenges/schemas";
import {
  claimChallengeAttempt, finishChallengeAttempt, getChallengeAttempts, getRevealedChallengeGuidance,
  releaseChallengeGuidance, wasIndependent,
} from "../src/features/challenges/service";
import { getPrisma } from "../src/lib/prisma";

async function main() {
  const url = new URL(process.env.DATABASE_URL ?? "");
  assert.ok(["localhost", "127.0.0.1"].includes(url.hostname) && /^\/phase1_(fresh|upgrade)$/.test(url.pathname),
    "Run this integration test with a disposable local phase1_fresh or phase1_upgrade database.");
  const prisma = getPrisma();

  try {
    const users = await Promise.all(Array.from({ length: 2 }, () => prisma.user.create({
      data: { email: `restoration-test-${randomUUID()}@example.test` }, select: { id: true },
    })));
    const [owner, other] = users.map(({ id }) => id);
    const definition = challengeDefinitions[0];
    const reference = { challengeId: definition.id, revision: definition.revision };
    const unassisted = { ...reference, requestKey: randomUUID(), source: "class Main {}" };

    assert(challengeSubmissionSchema.safeParse(unassisted).success);
    assert(!challengeSubmissionSchema.safeParse({ ...unassisted, userId: other }).success);
    assert(!challengeSubmissionSchema.safeParse({ ...unassisted, source: "💻".repeat(6001) }).success);
    assert(!challengeHintSchema.safeParse({ ...reference, level: 0 }).success);
    assert.equal(await releaseChallengeGuidance(owner, reference, 3), null);
    assert.equal(await releaseChallengeGuidance(owner, reference, "solution"), null);
    assert.deepEqual(await getRevealedChallengeGuidance(owner, reference), { hints: [], solution: null });

    const claims = await Promise.all([
      claimChallengeAttempt(owner, unassisted), claimChallengeAttempt(owner, unassisted),
    ]);
    const claimed = claims.find(({ outcome }) => outcome === "claimed");
    const replayed = claims.find(({ outcome }) => outcome === "replayed");
    assert(claimed?.outcome === "claimed" && replayed?.outcome === "replayed");
    assert.equal(claimed.attempt.id, replayed.attempt.id);
    assert(!Object.hasOwn(claimed.attempt, "sourceDigest"));
    assert.equal((await claimChallengeAttempt(owner, { ...unassisted, source: "class Other {}" })).outcome, "conflict");
    assert.equal((await claimChallengeAttempt(owner, { ...unassisted, requestKey: randomUUID() })).outcome, "busy");
    assert.equal(await finishChallengeAttempt(other, claimed.attempt.id, "ACCEPTED"), null);
    assert.deepEqual(await getChallengeAttempts(other, definition.id), []);
    const completed = await finishChallengeAttempt(owner, claimed.attempt.id, "ACCEPTED");
    assert(completed && wasIndependent(completed));
    assert.equal(await finishChallengeAttempt(owner, claimed.attempt.id, "WRONG_ANSWER"), null);

    const hint = await releaseChallengeGuidance(owner, reference, 1);
    assert.equal(hint?.hints.length, 1);
    assert.equal(hint?.solution, null);
    assert.deepEqual(await releaseChallengeGuidance(owner, reference, 1), hint);
    assert.deepEqual(await getRevealedChallengeGuidance(other, reference), { hints: [], solution: null });
    assert.equal(await releaseChallengeGuidance(owner, reference, 4), null);
    for (const level of [2, 3, 4]) {
      assert.equal((await releaseChallengeGuidance(owner, reference, level))?.hints.length, level);
    }
    const solution = await releaseChallengeGuidance(owner, reference, "solution");
    assert(solution?.solution);

    const assisted = await claimChallengeAttempt(owner, { ...unassisted, requestKey: randomUUID() });
    assert.equal(assisted.outcome, "claimed");
    if (assisted.outcome !== "claimed") throw new Error("Claim missing");
    const assistedAccepted = await finishChallengeAttempt(owner, assisted.attempt.id, "ACCEPTED");
    assert(assistedAccepted && !wasIndependent(assistedAccepted));
    assert.equal(assistedAccepted.hintsRevealed, 4);
    assert.equal(assistedAccepted.solutionRevealed, true);

    const stale = await claimChallengeAttempt(owner, { ...unassisted, requestKey: randomUUID() });
    assert.equal(stale.outcome, "claimed");
    if (stale.outcome !== "claimed") throw new Error("Claim missing");
    await prisma.challengeAttempt.update({
      where: { id: stale.attempt.id },
      data: { startedAt: new Date(Date.now() - 120_000), expiresAt: new Date(Date.now() - 60_000) },
    });
    assert.equal(await finishChallengeAttempt(owner, stale.attempt.id, "ACCEPTED"), null);
    const history = await getChallengeAttempts(owner, definition.id);
    assert.equal(history.length, 3);
    assert(history.some((entry) => entry.id === stale.attempt.id && entry.status === "SERVICE_ERROR"));

    if (url.pathname === "/phase1_upgrade") {
      const legacy = await prisma.user.findUnique({
        where: { id: "phase1-legacy-user" },
        include: { progress: true, notes: true, bookmarks: true, quizAttempts: true },
      });
      assert(legacy);
      assert.equal(legacy.progress[0].status, "STUDIED");
      assert.equal(legacy.progress[0].lastViewedLessonId, "1.1");
      assert.equal(legacy.notes[0].content, "Keep my private note");
      assert.equal(legacy.bookmarks[0].topicId, "programming-basics");
      assert.deepEqual(legacy.quizAttempts[0].feedback, [{ test: "preserve" }]);
    }

    console.log(`Challenge foundation checks passed on ${url.pathname.slice(1)}.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
