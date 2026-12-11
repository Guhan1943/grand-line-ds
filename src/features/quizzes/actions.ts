"use server";

import { revalidatePath } from "next/cache";
import { notify } from "@/features/workspace-services/service";
import { getCurrentUserId } from "@/lib/current-user";
import { quizSubmissionSchema } from "@/features/quizzes/schemas";
import { submitQuizAttempt } from "@/features/quizzes/service";

export type QuizActionResult =
  | { ok: false; message: string }
  | {
      ok: true;
      score: number;
      totalQuestions: number;
      answers: NonNullable<Awaited<ReturnType<typeof submitQuizAttempt>>>["answers"];
    };

export async function submitQuizAction(input: unknown): Promise<QuizActionResult> {
  const parsed = quizSubmissionSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Answer every question before submitting." };

  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, message: "Sign in to save a quiz attempt." };

  let result: Awaited<ReturnType<typeof submitQuizAttempt>>;
  try {
    result = await submitQuizAttempt(userId, parsed.data.quizId, parsed.data.answers);
  } catch (error) {
    console.error("Could not save quiz attempt.", error);
    return { ok: false, message: "We couldn’t save your attempt. Please try again." };
  }
  if (!result) return { ok: false, message: "This quiz or one of your answers is no longer available. Refresh and try again." };

  await notify(userId, {
    kind: "QUIZ_RESULT", reference: result.attempt.id,
    title: "Quiz submitted · " + result.attempt.score + "/" + result.attempt.totalQuestions + " correct",
    href: "/quizzes/" + parsed.data.quizId + "/attempts/" + result.attempt.id,
  });
  revalidatePath("/notifications");
  revalidatePath("/quizzes");
  revalidatePath(`/quizzes/${parsed.data.quizId}`);
  revalidatePath("/dashboard");
  return { ok: true, score: result.attempt.score ?? 0, totalQuestions: result.attempt.totalQuestions, answers: result.answers };
}
