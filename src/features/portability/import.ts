import "server-only";

import { createHash, randomUUID } from "node:crypto";
import { Prisma } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";
import type { ExperimentConfiguration } from "@/features/experiments/configuration";
import { digest, matches } from "./proof";
import { emptyEvidence, type Evidence, type PersonalData } from "./schema";

export function canRestoreEvidence(userId: string, evidence: Evidence, proof: string | null) {
  return matches(digest(userId, "evidence", evidence), proof);
}

export function summary(personal: PersonalData, evidence: Evidence) {
  return {
    notes: personal.notes.length, bookmarks: personal.bookmarks.length, progress: personal.progress.length,
    experiments: personal.experiments.length, templates: personal.templates.length,
    lessons: evidence.completions.length, studyIntervals: evidence.studyIntervals.length,
    quizzes: evidence.quizzes.length, challenges: evidence.challenges.length, assistance: evidence.assistance.length,
  };
}

function configurationKey(configuration: unknown) {
  const config = configuration as Partial<ExperimentConfiguration> | null;
  return [config?.schemaVersion, config?.operation, config?.input?.values, config?.input?.argument, config?.input?.value];
}

function experimentKey(row: { name: string; topicId: string | null; configuration: unknown; cursor: number; archivedAt: Date | string | null }) {
  return JSON.stringify([row.name, row.topicId, row.cursor, row.archivedAt instanceof Date ? row.archivedAt.toISOString() : row.archivedAt, ...configurationKey(row.configuration)]);
}

function templateKey(row: { name: string; category: string; configuration: unknown }) {
  return JSON.stringify([row.name, row.category, ...configurationKey(row.configuration)]);
}

function newItems<T>(rows: T[], current: Set<string>, key: (row: T) => string) {
  return rows.filter((row) => {
    const identity = key(row);
    if (current.has(identity)) return false;
    current.add(identity);
    return true;
  });
}

async function importPersonal(tx: Prisma.TransactionClient, userId: string, data: PersonalData, replace: boolean) {
  const where = { userId };
  if (replace) {
    await tx.userNote.deleteMany({ where });
    await tx.bookmark.deleteMany({ where });
    await tx.userProgress.deleteMany({ where });
    await tx.user.update({ where: { id: userId }, data: { name: data.displayName } });
    if (data.preferences) {
      await tx.workspacePreference.upsert({ where, create: { userId, ...data.preferences }, update: data.preferences });
    } else {
      await tx.workspacePreference.deleteMany({ where });
    }
  }

  await tx.userNote.createMany({ data: data.notes.map((row) => ({ userId, ...row })), skipDuplicates: true });
  await tx.bookmark.createMany({ data: data.bookmarks.map((topicId) => ({ userId, topicId })), skipDuplicates: true });
  await tx.userProgress.createMany({
    data: data.progress.map((row) => ({
      userId, ...row, status: row.status === "MASTERED" ? "STUDIED" : row.status,
      startedAt: new Date(row.startedAt), completedAt: row.completedAt ? new Date(row.completedAt) : null, lastViewedAt: new Date(row.lastViewedAt),
    })), skipDuplicates: true,
  });

  const [experiments, templates] = await Promise.all([tx.experiment.findMany({ where }), tx.experimentTemplate.findMany({ where })]);
  const expectedExperiments = new Set(data.experiments.map(experimentKey));
  const expectedTemplates = new Set(data.templates.map(templateKey));
  if (replace) {
    const removedExperiments = experiments.filter((row) => !expectedExperiments.has(experimentKey(row))).map(({ id }) => id);
    const removedTemplates = templates.filter((row) => !expectedTemplates.has(templateKey(row))).map(({ id }) => id);
    await tx.experiment.deleteMany({ where: { ...where, id: { in: removedExperiments } } });
    await tx.experimentTemplate.deleteMany({ where: { ...where, id: { in: removedTemplates } } });
  }
  const incomingExperiments = newItems(data.experiments, new Set(experiments.map(experimentKey)), experimentKey);
  const incomingTemplates = newItems(data.templates, new Set(templates.map(templateKey)), templateKey);
  await tx.experiment.createMany({
    data: incomingExperiments.map((row) => ({ userId, ...row, archivedAt: row.archivedAt ? new Date(row.archivedAt) : null })),
  });
  await tx.experimentTemplate.createMany({ data: incomingTemplates.map((row) => ({ userId, ...row })) });
}

async function importEvidence(tx: Prisma.TransactionClient, userId: string, data: Evidence) {
  await tx.lessonCompletion.createMany({
    data: data.completions.map((row) => ({ userId, ...row, completedAt: new Date(row.completedAt) })), skipDuplicates: true,
  });
  for (let index = 0; index < data.studyIntervals.length; index += 1000) {
    await tx.studyInterval.createMany({
      data: data.studyIntervals.slice(index, index + 1000).map((startsAt) => ({ userId, startsAt: new Date(startsAt) })), skipDuplicates: true,
    });
  }
  for (const item of data.assistance) {
    const current = await tx.challengeAssistance.findUnique({
      where: { userId_challengeId_revision: { userId, challengeId: item.challengeId, revision: item.revision } },
    });
    const next = {
      hintsRevealed: Math.max(current?.hintsRevealed ?? 0, item.hintsRevealed),
      solutionRevealed: Boolean(current?.solutionRevealed || item.solutionRevealed),
    };
    await tx.challengeAssistance.upsert({
      where: { userId_challengeId_revision: { userId, challengeId: item.challengeId, revision: item.revision } },
      create: { userId, ...item, ...next }, update: next,
    });
  }
  const quizzes = await tx.quizAttempt.createManyAndReturn({
    data: data.quizzes.map(({ id, quizId, score, totalQuestions, feedback, startedAt, completedAt }) => ({
      userId, id, quizId, score, totalQuestions, startedAt: new Date(startedAt), completedAt: new Date(completedAt),
      feedback: feedback === null ? Prisma.DbNull : feedback as Prisma.InputJsonValue,
    })), skipDuplicates: true, select: { id: true },
  });
  const created = new Set(quizzes.map(({ id }) => id));
  const answers = data.quizzes.flatMap(({ id, answers }) => created.has(id)
    ? answers.map((row) => ({ attemptId: id, ...row })) : []);
  for (let index = 0; index < answers.length; index += 1000) {
    await tx.quizAnswer.createMany({ data: answers.slice(index, index + 1000), skipDuplicates: true });
  }
  await tx.challengeAttempt.createMany({
    data: data.challenges.map(({ startedAt, expiresAt, completedAt, ...row }) => ({
      userId, ...row, startedAt: new Date(startedAt), expiresAt: new Date(expiresAt), completedAt: new Date(completedAt),
      requestKey: randomUUID(), sourceDigest: createHash("sha256").update("restored:" + row.id).digest("hex"),
    })), skipDuplicates: true,
  });
}

export async function restoreAccount(userId: string, personal: PersonalData, evidence: Evidence, proof: string | null, replace: boolean) {
  const verified = canRestoreEvidence(userId, evidence, proof);
  const restoredEvidence = verified ? evidence : emptyEvidence;
  return getPrisma().$transaction(async (tx) => {
    await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext('grand-line-portable'), hashtext(${userId}))`;
    await importPersonal(tx, userId, personal, replace);
    if (verified) await importEvidence(tx, userId, restoredEvidence);
    return summary(personal, restoredEvidence);
  }, { isolationLevel: "Serializable", timeout: 20_000 });
}
