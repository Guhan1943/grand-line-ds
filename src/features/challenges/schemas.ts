import { z } from "zod";

export const challengeRefSchema = z.strictObject({
  challengeId: z.string().regex(/^[a-z][a-z0-9-]{0,79}$/),
  revision: z.number().int().positive().max(2_147_483_647),
});

const programSource = z.string().max(24_000).refine((source) => source.trim().length > 0
    && new TextEncoder().encode(source).byteLength <= 24_000);

export const challengeSubmissionSchema = challengeRefSchema.extend({ requestKey: z.uuid(), source: programSource });

export const challengeExampleSchema = challengeRefSchema.extend({ exampleIndex: z.number().int().min(0).max(20), source: programSource });

export const challengeHintSchema = challengeRefSchema.extend({ level: z.number().int().positive().max(10) });

export type ChallengeRef = z.infer<typeof challengeRefSchema>;
export type ChallengeSubmission = z.infer<typeof challengeSubmissionSchema>;

export type ChallengeVerdict = "ACCEPTED" | "WRONG_ANSWER" | "COMPILE_ERROR" | "RUNTIME_ERROR" | "TIMED_OUT" | "SERVICE_ERROR";
