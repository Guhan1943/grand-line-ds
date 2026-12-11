import { revalidatePath } from "next/cache";
import { z } from "zod";
import { lessonIdSchema, topicIdSchema } from "@/features/progress/schemas";
import { recordLessonView } from "@/features/progress/service";
import { getCurrentUserId } from "@/lib/current-user";

const lessonView = z.object({ lessonId: lessonIdSchema, topicId: topicIdSchema.optional() });

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site === "cross-site" || site === "same-site") return new Response(null, { status: 403 });
  const contentType = request.headers.get("content-type")?.split(";")[0];
  if (contentType !== "application/x-www-form-urlencoded") return new Response(null, { status: 415 });
  const userId = await getCurrentUserId();
  if (!userId) return new Response(null, { status: 401 });

  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const decoder = new TextDecoder();
  let total = 0;
  let body = "";
  for (;;) {
    const part = await reader.read();
    if (part.done) break;
    total += part.value.byteLength;
    if (total > 1024) {
      await reader.cancel();
      return new Response(null, { status: 413 });
    }
    body += decoder.decode(part.value, { stream: true });
  }
  const fields = new URLSearchParams(body + decoder.decode());
  const parsed = lessonView.safeParse({ lessonId: fields.get("lessonId"), topicId: fields.get("topicId") ?? undefined });
  if (!parsed.success || !await recordLessonView(userId, parsed.data.lessonId, parsed.data.topicId)) {
    return new Response(null, { status: 422 });
  }

  revalidatePath("/");
  revalidatePath("/dashboard");
  return new Response(null, { status: 204 });
}
