import "server-only";

import { getPrisma } from "@/lib/prisma";
import type { z } from "zod";
import { artifactCommand, experimentWrite, readConfiguration, templateWrite } from "./configuration";

export function listExperiments(userId: string, q: string, archived: boolean) {
  return getPrisma().experiment.findMany({
    where: { userId, archivedAt: archived ? { not: null } : null, name: { contains: q, mode: "insensitive" } },
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
    take: 100,
  });
}

export function listTemplates(userId: string, q: string) {
  return getPrisma().experimentTemplate.findMany({
    where: { userId, OR: [{ name: { contains: q, mode: "insensitive" } }, { category: { contains: q, mode: "insensitive" } }] },
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
    take: 100,
  });
}

export async function getExperiment(userId: string, id: string) {
  const row = await getPrisma().experiment.findFirst({ where: { userId, id, archivedAt: null } });
  if (!row) return null;
  const configuration = readConfiguration(row.configuration, row.cursor);
  return configuration ? { id: row.id, revision: row.revision, name: row.name, topicId: row.topicId, cursor: row.cursor, configuration } : null;
}

export async function getTemplate(userId: string, id: string) {
  const row = await getPrisma().experimentTemplate.findFirst({ where: { userId, id } });
  if (!row) return null;
  const configuration = readConfiguration(row.configuration);
  return configuration ? { id: row.id, revision: row.revision, name: row.name, category: row.category, configuration } : null;
}

export async function saveExperiment(userId: string, input: z.infer<typeof experimentWrite>) {
  const { existing, ...fields } = input;
  const configuration = readConfiguration(fields.configuration, fields.cursor);
  if (!configuration) return null;
  const data = { ...fields, configuration };
  const store = getPrisma().experiment;
  if (!existing) return store.create({ data: { userId, ...data }, select: { id: true, revision: true } });
  const [result] = await store.updateManyAndReturn({
    where: { userId, ...existing, archivedAt: null }, data: { ...data, revision: { increment: 1 } }, select: { id: true, revision: true },
  });
  return result ?? null;
}

export async function saveTemplate(userId: string, input: z.infer<typeof templateWrite>) {
  const { existing, ...fields } = input;
  const configuration = readConfiguration(fields.configuration);
  if (!configuration) return null;
  const data = { ...fields, configuration };
  const store = getPrisma().experimentTemplate;
  if (!existing) return store.create({ data: { userId, ...data }, select: { id: true, revision: true } });
  const [result] = await store.updateManyAndReturn({
    where: { userId, ...existing }, data: { ...data, revision: { increment: 1 } }, select: { id: true, revision: true },
  });
  return result ?? null;
}

export async function changeArtifact(userId: string, { id, revision, kind, operation }: z.infer<typeof artifactCommand>) {
  const where = { userId, id, revision };
  const prisma = getPrisma();
  if (kind === "template") {
    const store = prisma.experimentTemplate;
    if (operation === "delete") return (await store.deleteMany({ where })).count === 1;
    if (operation !== "duplicate") return false;
    const row = await store.findFirst({ where });
    const configuration = readConfiguration(row?.configuration);
    if (!row || !configuration) return false;
    await store.create({ data: { userId, configuration, category: row.category, name: `${row.name.slice(0, 93)} (copy)` } });
    return true;
  }

  const store = prisma.experiment;
  if (operation === "delete") return (await store.deleteMany({ where })).count === 1;
  if (operation === "duplicate") {
    const row = await store.findFirst({ where });
    const configuration = row && readConfiguration(row.configuration, row.cursor);
    if (!row || !configuration) return false;
    await store.create({ data: { userId, configuration, name: `${row.name.slice(0, 93)} (copy)`, topicId: row.topicId, cursor: row.cursor } });
    return true;
  }
  const archive = operation === "archive";
  const result = await store.updateMany({
    where: { ...where, archivedAt: archive ? null : { not: null } },
    data: { archivedAt: archive ? new Date() : null, revision: { increment: 1 } },
  });
  return result.count === 1;
}
