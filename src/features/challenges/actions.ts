"use server";

import { getCurrentUserId } from "@/lib/current-user";
import { challengeHintSchema, challengeRefSchema } from "./schemas";
import { releaseChallengeGuidance } from "./service";

const unavailable = { ok: false, message: "This challenge or requested guidance is unavailable." } as const;
const signedOut = { ok: false, message: "Sign in to save your challenge progress." } as const;

export async function revealChallengeHintAction(input: unknown) {
  const validated = challengeHintSchema.safeParse(input);
  if (!validated.success) return unavailable;
  const userId = await getCurrentUserId();
  if (!userId) return signedOut;
  const { level, ...reference } = validated.data;
  const guidance = await releaseChallengeGuidance(userId, reference, level);
  return guidance ? { ok: true as const, ...guidance } : unavailable;
}

export async function revealChallengeSolutionAction(input: unknown) {
  const validated = challengeRefSchema.safeParse(input);
  if (!validated.success) return unavailable;
  const userId = await getCurrentUserId();
  if (!userId) return signedOut;
  const guidance = await releaseChallengeGuidance(userId, validated.data, "solution");
  return guidance ? { ok: true as const, ...guidance }
    : { ok: false as const, message: "Submit a program that compiles before reviewing the full solution." };
}
