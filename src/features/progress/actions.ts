"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/current-user";
import { getTopic } from "@/lib/curriculum";
import { getPrisma } from "@/lib/prisma";
import { lessonIdSchema, noteSchema, topicCompletionSchema, topicIdSchema, type StudentActionResult } from "@/features/progress/schemas";
import { recordLessonView, setTopicStudied } from "@/features/progress/service";

export async function recordLessonViewAction(input: unknown, topicInput?: unknown): Promise<StudentActionResult> {
  const parsed = lessonIdSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "This lesson could not be saved." };
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, message: "Sign in to save your learning progress." };

  const topic = topicIdSchema.optional().safeParse(topicInput);
  if (!topic.success) return { ok: false, message: "This topic is not available." };

  const saved = await recordLessonView(userId, parsed.data, topic.data);
  if (!saved) return { ok: false, message: "This lesson is not part of the curriculum." };
  revalidatePath("/");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function setTopicCompletionAction(input: unknown): Promise<StudentActionResult> {
  const parsed = topicCompletionSchema.safeParse(input);
  if (!parsed.success || !getTopic(parsed.data.topicId)) return { ok: false, message: "This topic is not available." };
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, message: "Sign in to save your learning progress." };
  await setTopicStudied(userId, parsed.data.topicId, parsed.data.studied);
  revalidatePath("/dashboard");
  revalidatePath("/curriculum");
  revalidatePath(`/topics/${parsed.data.topicId}`);
  return { ok: true };
}

export async function toggleTopicBookmarkAction(input: unknown): Promise<StudentActionResult & { isBookmarked?: boolean }> {
  const parsed = topicIdSchema.safeParse(input);
  if (!parsed.success || !getTopic(parsed.data)) return { ok: false, message: "This topic is not available." };
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, message: "Sign in to save bookmarks." };

  const where = { userId_topicId: { userId, topicId: parsed.data } };
  const existing = await getPrisma().bookmark.findUnique({ where, select: { topicId: true } });
  if (existing) {
    await getPrisma().bookmark.deleteMany({ where: { userId, topicId: parsed.data } });
    revalidatePath("/bookmarks");
    revalidatePath("/dashboard");
    revalidatePath(`/topics/${parsed.data}`);
    return { ok: true, isBookmarked: false };
  }

  try {
    await getPrisma().bookmark.create({ data: { userId, topicId: parsed.data } });
  } catch (error) {
    if (!isUniqueConstraintError(error)) throw error;
  }
  revalidatePath("/bookmarks");
  revalidatePath("/dashboard");
  revalidatePath(`/topics/${parsed.data}`);
  return { ok: true, isBookmarked: true };
}

export async function saveTopicNoteAction(input: unknown): Promise<StudentActionResult> {
  const parsed = noteSchema.safeParse(input);
  if (!parsed.success || !getTopic(parsed.data.topicId)) return { ok: false, message: "Check the note and try again." };
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, message: "Sign in to save personal notes." };
  const content = parsed.data.content.trim();
  const where = { userId_topicId: { userId, topicId: parsed.data.topicId } };

  if (!content) {
    await getPrisma().userNote.deleteMany({ where: { userId, topicId: parsed.data.topicId } });
  } else {
    await getPrisma().userNote.upsert({
      where,
      create: { userId, topicId: parsed.data.topicId, content },
      update: { content },
    });
  }

  revalidatePath("/notes");
  revalidatePath("/dashboard");
  revalidatePath(`/topics/${parsed.data.topicId}`);
  revalidatePath("/learn/[lessonId]", "page");
  return { ok: true };
}

function isUniqueConstraintError(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
}
