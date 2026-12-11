"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/current-user";
import { lessonIdSchema, topicIdSchema, type StudentActionResult } from "@/features/progress/schemas";
import { completeLesson, recordStudyInterval } from "./service";

export async function completeLessonAction(topic: unknown, lesson: unknown): Promise<StudentActionResult> {
  const id = lessonIdSchema.safeParse(lesson);
  const topicId = topicIdSchema.safeParse(topic);
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, message: "Sign in to complete lessons." };
  if (!id.success || !topicId.success || !await completeLesson(userId, topicId.data, id.data)) {
    return { ok: false, message: "This core lesson could not be completed." };
  }
  revalidatePath("/dashboard");
  revalidatePath("/activity");
  revalidatePath("/learn/" + id.data);
  return { ok: true };
}

export async function recordStudyIntervalAction() {
  const userId = await getCurrentUserId();
  if (userId) await recordStudyInterval(userId);
}
