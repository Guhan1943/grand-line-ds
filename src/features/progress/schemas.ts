import { z } from "zod";

export const topicIdSchema = z.string().trim().min(1).max(120);
export const lessonIdSchema = z.string().trim().min(1).max(40);
export const topicCompletionSchema = z.object({ topicId: topicIdSchema, studied: z.boolean() });
export const noteSchema = z.object({
  topicId: topicIdSchema,
  content: z.string().max(10_000, "Notes must be 10,000 characters or fewer."),
});

export type StudentActionResult = { ok: true } | { ok: false; message: string };
