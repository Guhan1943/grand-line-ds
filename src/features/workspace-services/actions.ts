"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUserId } from "@/lib/current-user";
import { getPrisma } from "@/lib/prisma";
import { preferenceSchema } from "./preferences";
import { savePreferences, updateNotifications } from "./service";

export type FormFeedback = { message: string; ok: boolean };

export async function saveProfileAction(_: FormFeedback | null, form: FormData): Promise<FormFeedback> {
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, message: "Sign in to update your profile." };
  const parsed = z.string().trim().min(1).max(80).safeParse(form.get("name"));
  if (!parsed.success) return { ok: false, message: "Enter a display name between 1 and 80 characters." };
  try {
    const result = await getPrisma().user.updateMany({ where: { id: userId }, data: { name: parsed.data } });
    if (result.count !== 1) return { ok: false, message: "Your profile is unavailable." };
  } catch {
    return { ok: false, message: "Your profile could not be saved. Try again." };
  }
  revalidatePath("/dashboard");
  revalidatePath("/account");
  return { ok: true, message: "Profile saved." };
}

export async function savePreferencesAction(_: FormFeedback | null, form: FormData): Promise<FormFeedback> {
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, message: "Sign in to update your preferences." };
  const parsed = preferenceSchema.safeParse({
    theme: form.get("theme"),
    reduceMotion: form.get("reduceMotion") === "on",
    playbackPercent: Number(form.get("playbackPercent")),
    lessonNotices: form.get("lessonNotices") === "on",
    quizNotices: form.get("quizNotices") === "on",
    challengeNotices: form.get("challengeNotices") === "on",
  });
  if (!parsed.success) return { ok: false, message: "Check the selected preferences." };
  try {
    await savePreferences(userId, parsed.data);
  } catch {
    return { ok: false, message: "Your preferences could not be saved. Try again." };
  }
  revalidatePath("/", "layout");
  return { ok: true, message: "Preferences saved." };
}

const noticeCommand = z.discriminatedUnion("operation", [
  z.object({ operation: z.literal("readAll") }),
  z.object({ operation: z.enum(["read", "delete"]), id: z.cuid() }),
]);

export async function notificationAction(command: unknown): Promise<FormFeedback> {
  const userId = await getCurrentUserId();
  const parsed = noticeCommand.safeParse(command);
  if (!userId || !parsed.success) return { ok: false, message: "This notification is unavailable." };
  try {
    const updated = await updateNotifications(userId, parsed.data.operation, "id" in parsed.data ? parsed.data.id : undefined);
    if (!updated) return { ok: false, message: "This notification is unavailable." };
  } catch {
    return { ok: false, message: "Try updating your notifications again." };
  }
  revalidatePath("/notifications");
  revalidatePath("/", "layout");
  return { ok: true, message: "" };
}
