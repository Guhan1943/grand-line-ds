import "server-only";
import { createHash } from "node:crypto";
import type { Prisma } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";
import { challengeDefinitions, getChallengeDefinition } from "./catalog";
import type { PracticeStatus } from "./presentation";
import { getChallengeGuidance } from "./guidance";
import type { ChallengeRef, ChallengeSubmission, ChallengeVerdict } from "./schemas";

const RUN_LEASE_MS = 60_000;
const DATE_ORDER = [{ startedAt: "desc" }, { id: "desc" }] as const;

const publicAttempt = {
  id: true, challengeId: true, revision: true, status: true, startedAt: true, completedAt: true,
  hintsRevealed: true, solutionRevealed: true,
} satisfies Prisma.ChallengeAttemptSelect;

export const wasIndependent = (attempt: { status: string; hintsRevealed: number; solutionRevealed: boolean }) =>
  attempt.status === "ACCEPTED" && attempt.hintsRevealed === 0 && !attempt.solutionRevealed;

function withChallengeLock<T>(userId: string, work: (tx: Prisma.TransactionClient) => Promise<T>) {
  return getPrisma().$transaction(async (tx) => {
    // Serialize short claim/disclosure writes for a learner across application instances.
    await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext('grand-line-challenge'), hashtext(${userId}))`;
    return work(tx);
  });
}

function expireAttempts(userId: string, now: Date, db = getPrisma().challengeAttempt) {
  return db.updateMany({
    where: { userId, status: "RUNNING", expiresAt: { lte: now } },
    data: { status: "SERVICE_ERROR", completedAt: now },
  });
}

export async function claimChallengeAttempt(userId: string, input: ChallengeSubmission) {
  const { challengeId, revision, requestKey, source } = input;
  if (!getChallengeDefinition(challengeId, revision)) return { outcome: "missing" } as const;
  const sourceDigest = createHash("sha256").update(source).digest("hex");

  return withChallengeLock(userId, async (tx) => {
    const now = new Date();
    await expireAttempts(userId, now, tx.challengeAttempt);
    const existing = await tx.challengeAttempt.findUnique({
      where: { userId_requestKey: { userId, requestKey } },
      select: { ...publicAttempt, sourceDigest: true },
    });
    if (existing) {
      const { sourceDigest: existingDigest, ...attempt } = existing;
      if (attempt.challengeId !== challengeId || attempt.revision !== revision || existingDigest !== sourceDigest) {
        return { outcome: "conflict" } as const;
      }
      return { outcome: "replayed", attempt } as const;
    }
    const running = await tx.challengeAttempt.findFirst({ where: { userId, status: "RUNNING" }, select: { id: true } });
    if (running) return { outcome: "busy" } as const;

    await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext('grand-line-challenge-capacity'), 0)`;
    const activeCount = await tx.challengeAttempt.count({ where: { status: "RUNNING", expiresAt: { gt: now } } });
    if (activeCount >= 3) return { outcome: "busy" } as const;

    const assistance = await tx.challengeAssistance.findUnique({
      where: { userId_challengeId_revision: { userId, challengeId, revision } },
      select: { hintsRevealed: true, solutionRevealed: true },
    });
    const attempt = await tx.challengeAttempt.create({
      data: {
        userId, challengeId, revision, requestKey, sourceDigest, ...assistance,
        startedAt: now, expiresAt: new Date(now.getTime() + RUN_LEASE_MS),
      },
      select: publicAttempt,
    });
    return { outcome: "claimed", attempt } as const;
  });
}

// Only the trusted judge integration calls this. Verdicts are never accepted by a Server Action.
export async function finishChallengeAttempt(userId: string, attemptId: string, status: ChallengeVerdict) {
  const now = new Date();
  const rows = await getPrisma().challengeAttempt.updateManyAndReturn({
    where: { userId, id: attemptId, status: "RUNNING", expiresAt: { gt: now } },
    data: { status, completedAt: now },
    select: publicAttempt,
  });
  return rows[0] ?? null;
}

export async function getChallengeAttempts(userId: string, challengeId: string) {
  await expireAttempts(userId, new Date());
  return getPrisma().challengeAttempt.findMany({
    where: { userId, challengeId }, select: publicAttempt, orderBy: [...DATE_ORDER], take: 50,
  });
}

export async function getRevealedChallengeGuidance(userId: string, reference: ChallengeRef) {
  const guidance = getChallengeGuidance(reference);
  if (!guidance) return null;
  const stored = await getPrisma().challengeAssistance.findUnique({
    where: { userId_challengeId_revision: { userId, ...reference } },
    select: { hintsRevealed: true, solutionRevealed: true },
  });
  return {
    hints: guidance.hints.slice(0, stored?.hintsRevealed ?? 0),
    solution: stored?.solutionRevealed ? guidance.solution : null,
  };
}

export async function releaseChallengeGuidance(userId: string, reference: ChallengeRef, request: number | "solution") {
  const guidance = getChallengeGuidance(reference);
  if (!guidance || !getChallengeDefinition(reference.challengeId, reference.revision)) return null;

  return withChallengeLock(userId, async (tx) => {
    const key = { userId, ...reference };
    const where = { userId_challengeId_revision: key };
    const assistance = await tx.challengeAssistance.findUnique({
      where, select: { hintsRevealed: true, solutionRevealed: true },
    });
    const hintsRevealed = assistance?.hintsRevealed ?? 0;
    const solutionRevealed = assistance?.solutionRevealed ?? false;
    if (request !== "solution" && (request > guidance.hints.length || request > hintsRevealed + 1)) {
      return null;
    }

    if (request === "solution" && !solutionRevealed) {
      const attempted = await tx.challengeAttempt.findFirst({
        where: { ...key, status: { in: ["ACCEPTED", "WRONG_ANSWER", "RUNTIME_ERROR", "TIMED_OUT"] } },
        select: { id: true },
      });
      if (!attempted) return null;
    }

    const next = {
      hintsRevealed: request === "solution" ? hintsRevealed : Math.max(request, hintsRevealed),
      solutionRevealed: request === "solution" || solutionRevealed,
    };
    await tx.challengeAssistance.upsert({ where, create: { ...key, ...next }, update: next });
    return {
      hints: guidance.hints.slice(0, next.hintsRevealed),
      solution: next.solutionRevealed ? guidance.solution : null,
    };
  });
}


export async function getPracticeSummary(userId: string) {
  await expireAttempts(userId, new Date());
  const groups = await getPrisma().challengeAttempt.groupBy({
    by: ["challengeId", "status", "hintsRevealed", "solutionRevealed"],
    where: { userId, OR: challengeDefinitions.map(({ id, revision }) => ({ challengeId: id, revision })) },
    _count: { _all: true },
  });
  const byId: Record<string, { status: PracticeStatus; count: number }> = {};
  const skillByChallenge = new Map(challengeDefinitions.map(({ id, assessmentOf }) => [id, assessmentOf ?? id]));
  let attempts = 0;
  for (const group of groups) {
    const skill = skillByChallenge.get(group.challengeId) ?? group.challengeId;
    const record = byId[skill] ??= { status: "Attempted", count: 0 };
    record.count += group._count._all;
    attempts += group._count._all;
    if (wasIndependent(group)) record.status = "Mastered";
    else if (group.status === "ACCEPTED" && record.status !== "Mastered") record.status = "Completed";
  }
  const entries = Object.values(byId);
  return {
    byId, attempts, completed: entries.filter(({ status }) => status === "Completed" || status === "Mastered").length,
    mastered: entries.filter(({ status }) => status === "Mastered").length,
  };
}
