import { z } from "zod";

export const preferenceSchema = z.strictObject({
  theme: z.enum(["SYSTEM", "LIGHT", "DARK"]),
  reduceMotion: z.boolean(),
  playbackPercent: z.literal([50, 100, 200]),
  lessonNotices: z.boolean(),
  quizNotices: z.boolean(),
  challengeNotices: z.boolean(),
});

export const defaultPreferences = {
  theme: "SYSTEM",
  reduceMotion: false,
  playbackPercent: 100,
  lessonNotices: true,
  quizNotices: true,
  challengeNotices: true,
} as const satisfies z.infer<typeof preferenceSchema>;

export type WorkspacePreferences = z.infer<typeof preferenceSchema>;

export function playbackSpeed(percent: number) {
  return percent === 50 ? 0.5 : percent === 200 ? 2 : 1;
}
