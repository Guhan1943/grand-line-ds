import "server-only";

import { cache } from "react";
import type { NotificationKind } from "@/generated/prisma/client";
import { getPrisma, readOptionalLearningData } from "@/lib/prisma";
import { defaultPreferences, preferenceSchema, type WorkspacePreferences } from "./preferences";

export const getPreferences = cache(async (userId: string): Promise<WorkspacePreferences> => {
  const saved = await readOptionalLearningData(() => getPrisma().workspacePreference.findUnique({ where: { userId } }));
  if (!saved) return defaultPreferences;
  const { userId: owner, ...fields } = saved;
  return owner === userId ? preferenceSchema.safeParse(fields).data ?? defaultPreferences : defaultPreferences;
});

export function getProfile(userId: string) {
  return getPrisma().user.findUnique({
    where: { id: userId }, select: { name: true, email: true },
  });
}

export function savePreferences(userId: string, data: WorkspacePreferences) {
  return getPrisma().workspacePreference.upsert({ where: { userId }, create: { userId, ...data }, update: data });
}

const noticeSettings = {
  LESSON_COMPLETE: "lessonNotices",
  QUIZ_RESULT: "quizNotices",
  CHALLENGE_ACCEPTED: "challengeNotices",
} as const;

type Notice = { kind: NotificationKind; reference: string; title: string; href: string };

export async function notify(userId: string, notice: Notice) {
  await readOptionalLearningData(async () => {
    const prisma = getPrisma();
    const prefs = await prisma.workspacePreference.findUnique({ where: { userId } });
    if (prefs?.[noticeSettings[notice.kind]] === false) return;
    await prisma.notification.createMany({ data: { userId, ...notice }, skipDuplicates: true });
  });
}

export function unreadNotifications(userId: string) {
  return getPrisma().notification.count({ where: { userId, readAt: null } });
}

export function getNotifications(userId: string) {
  return getPrisma().notification.findMany({
    where: { userId }, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 100,
    select: { id: true, title: true, href: true, readAt: true, createdAt: true },
  });
}

export async function updateNotifications(userId: string, mode: "read" | "readAll" | "delete", id?: string) {
  const prisma = getPrisma();
  if (mode === "readAll") {
    await prisma.notification.updateMany({ where: { userId, readAt: null }, data: { readAt: new Date() } });
    return true;
  }
  if (!id) return false;
  const where = { id, userId };
  if (mode === "delete") return (await prisma.notification.deleteMany({ where })).count === 1;
  return (await prisma.notification.updateMany({ where, data: { readAt: new Date() } })).count === 1;
}
