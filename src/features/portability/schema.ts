import { z } from "zod";
import { configurationSchema, readConfiguration } from "@/features/experiments/configuration";
import { getLessonTopicId, getTopic } from "@/lib/curriculum";
import { defaultPreferences, preferenceSchema } from "@/features/workspace-services/preferences";

export const backupFormat = "grand-line-dsa-account";
const iso = z.iso.datetime();
const id = z.string().min(1).max(120);
const name = z.string().trim().min(1).max(100);
const topic = id.refine((value) => Boolean(getTopic(value)), "Unknown topic");
const count = z.number().int().min(0);

const experiment = z.strictObject({
  name, topicId: topic.nullable(), configuration: configurationSchema, cursor: count, archivedAt: iso.nullable(),
}).refine(({ configuration, cursor }) => Boolean(readConfiguration(configuration, cursor)), "Invalid trace or saved step");
const template = z.strictObject({
  name, category: z.string().trim().min(1).max(50), configuration: configurationSchema,
}).refine(({ configuration }) => Boolean(readConfiguration(configuration)), "Invalid template inputs");
const progress = z.strictObject({
  topicId: topic, lastViewedLessonId: id.nullable(), status: z.enum(["IN_PROGRESS", "STUDIED", "MASTERED"]),
  startedAt: iso, completedAt: iso.nullable(), lastViewedAt: iso,
}).refine(({ topicId, lastViewedLessonId }) => !lastViewedLessonId || Boolean(getTopic(topicId)?.coreLessonIds.includes(lastViewedLessonId)), "Resume lesson is outside the core topic");
const completion = z.strictObject({ topicId: topic, lessonId: id, completedAt: iso })
  .refine(({ topicId, lessonId }) => Boolean(getTopic(topicId)?.coreLessonIds.includes(lessonId)), "Only core lessons can be completed");
const quiz = z.strictObject({
  id, quizId: id, score: count, totalQuestions: count.min(1).max(500), startedAt: iso, completedAt: iso,
  feedback: z.json(),
  answers: z.array(z.strictObject({ questionId: id, selectedAnswer: z.string().max(10000), isCorrect: z.boolean() })).max(500),
}).refine(({ score, totalQuestions, startedAt, completedAt }) => score <= totalQuestions && startedAt <= completedAt, "Invalid quiz result");
const challenge = z.strictObject({
  id, challengeId: id, revision: count.min(1), hintsRevealed: count.max(20), solutionRevealed: z.boolean(),
  status: z.enum(["ACCEPTED", "WRONG_ANSWER", "COMPILE_ERROR", "RUNTIME_ERROR", "TIMED_OUT", "SERVICE_ERROR"]),
  startedAt: iso, expiresAt: iso, completedAt: iso,
}).refine(({ startedAt, expiresAt, completedAt }) => startedAt < expiresAt && startedAt <= completedAt, "Invalid challenge timestamps");
const assistance = z.strictObject({ challengeId: id, revision: count.min(1), hintsRevealed: count.max(20), solutionRevealed: z.boolean() });

function unique<T>(rows: T[], key: (row: T) => string) {
  return new Set(rows.map(key)).size === rows.length;
}

export const evidenceSchema = z.strictObject({
  completions: z.array(completion).max(2000).refine((rows) => unique(rows, (row) => row.topicId + "/" + row.lessonId), "Duplicate lesson completions"),
  studyIntervals: z.array(iso).max(70_000).refine((rows) => unique(rows, (row) => row), "Duplicate study intervals"),
  quizzes: z.array(quiz).max(3000).refine((rows) => unique(rows, (row) => row.id), "Duplicate quiz attempts"),
  challenges: z.array(challenge).max(3000).refine((rows) => unique(rows, (row) => row.id), "Duplicate challenge attempts"),
  assistance: z.array(assistance).max(1000).refine((rows) => unique(rows, (row) => row.challengeId + "/" + row.revision), "Duplicate assistance records"),
});
export const emptyEvidence = { completions: [], studyIntervals: [], quizzes: [], challenges: [], assistance: [] } satisfies z.infer<typeof evidenceSchema>;

export const personalSchema = z.strictObject({
  displayName: z.string().trim().min(1).max(80).nullable(),
  preferences: preferenceSchema.nullable(),
  notes: z.array(z.strictObject({ topicId: topic, content: z.string().min(1).max(10_000) })).max(500)
    .refine((rows) => unique(rows, (row) => row.topicId), "Duplicate note topics"),
  bookmarks: z.array(topic).max(500).refine((rows) => unique(rows, (row) => row), "Duplicate bookmarks"),
  progress: z.array(progress).max(500).refine((rows) => unique(rows, (row) => row.topicId), "Duplicate topic progress"),
  experiments: z.array(experiment).max(1000),
  templates: z.array(template).max(1000),
});

export const backupSchema = z.strictObject({
  format: z.literal(backupFormat),
  schemaVersion: z.literal(1),
  exportedAt: iso,
  personal: personalSchema,
  evidence: evidenceSchema,
  proof: z.string().regex(/^[a-f0-9]{64}$/).nullable(),
});

export type AccountBackup = z.infer<typeof backupSchema>;
export type PersonalData = z.infer<typeof personalSchema>;
export type Evidence = z.infer<typeof evidenceSchema>;

const legacyInput = z.object({ values: z.string().max(160), argument: z.string().max(32), value: z.string().max(32) });
const legacyOperation = z.enum(["traverse", "access", "update", "linearSearch", "binarySearch", "insert", "delete"]);
const legacyTrace = z.object({ name, operation: legacyOperation, inputs: legacyInput, builtInputs: legacyInput.nullish() });
const legacySettings = z.object({
  schemaVersion: z.literal(1),
  appearance: z.object({ theme: z.enum(["system", "light", "dark"]) }),
  playback: z.object({ speed: z.enum(["automatic", "0.5x", "1x", "2x"]) }),
  accessibility: z.object({ reducedMotion: z.enum(["system", "reduce", "no-preference"]) }),
  notifications: z.object({ "progress-milestones": z.boolean(), "challenge-completions": z.boolean() }),
});
const legacyBackupSchema = z.strictObject({
  format: z.enum(["grand-line-dsa-portable", "grand-line-dsa-local-backup"]),
  schemaVersion: z.literal(1),
  exportedAt: iso.nullish(),
  profile: z.object({ schemaVersion: z.literal(1), displayName: z.string().trim().min(1).max(80) }),
  settings: legacySettings,
  learningProgress: z.object({
    schemaVersion: z.literal(1),
    current: id,
    sections: z.record(id, z.enum(["not-started", "in-progress", "studied", "mastered"])),
    challenges: z.record(id, z.unknown()),
  }),
  bookProgress: z.object({ current: id, statuses: z.record(id, z.string()) }),
  experiments: z.object({ schemaVersion: z.literal(1), active: legacyTrace.nullable(), saved: z.array(legacyTrace).max(500) }),
  templates: z.object({ schemaVersion: z.literal(1), templates: z.array(legacyTrace).max(500) }),
});

function legacyPersonal(raw: z.infer<typeof legacyBackupSchema>): { personal: PersonalData; warnings: string[] } {
  const warnings = ["Legacy visits can restore a resume point. Legacy grades and history cannot be verified."];
  const progressRows: PersonalData["progress"] = [];
  const date = raw.exportedAt ?? new Date(0).toISOString();
  const currentLesson = raw.learningProgress.current;
  const topicId = getLessonTopicId(currentLesson);
  if (topicId && getTopic(topicId)?.coreLessonIds.includes(currentLesson)) {
    progressRows.push({ topicId, lastViewedLessonId: currentLesson, status: "IN_PROGRESS", startedAt: date, lastViewedAt: date, completedAt: null });
  }
  const projects = [...raw.experiments.saved, ...(raw.experiments.active ? [raw.experiments.active] : [])];
  const experiments = projects.flatMap((entry) => {
    const configuration = readConfiguration({ schemaVersion: 1, operation: entry.operation, input: entry.builtInputs ?? entry.inputs });
    return configuration ? [{ configuration, name: entry.name, cursor: 0, topicId: null, archivedAt: null }] : [];
  });
  const templates = raw.templates.templates.flatMap((entry) => {
    const configuration = readConfiguration({ schemaVersion: 1, operation: entry.operation, input: entry.inputs });
    return configuration ? [{ configuration, name: entry.name, category: "Imported", }] : [];
  });
  const skipped = projects.length - experiments.length + raw.templates.templates.length - templates.length;
  if (skipped) warnings.push(skipped + " legacy trace configuration(s) need to be recreated with supported inputs.");
  return { warnings, personal: {
    displayName: raw.profile.displayName,
    preferences: {
      ...defaultPreferences,
      theme: raw.settings.appearance.theme === "dark" ? "DARK" : raw.settings.appearance.theme === "light" ? "LIGHT" : "SYSTEM",
      reduceMotion: raw.settings.accessibility.reducedMotion === "reduce",
      playbackPercent: raw.settings.playback.speed === "0.5x" ? 50 : raw.settings.playback.speed === "2x" ? 200 : 100,
      lessonNotices: raw.settings.notifications["progress-milestones"],
      challengeNotices: raw.settings.notifications["challenge-completions"],
    },
    notes: [], bookmarks: [], progress: progressRows, experiments, templates,
  } };
}

export function parseBackup(text: string) {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return { ok: false, errors: ["The file is not valid JSON."] } as const; }
  const legacy = typeof raw === "object" && raw !== null && "format" in raw &&
    (raw.format === "grand-line-dsa-portable" || raw.format === "grand-line-dsa-local-backup");
  if (legacy) {
    const parsed = legacyBackupSchema.safeParse(raw);
    if (parsed.success) {
      const { personal, warnings } = legacyPersonal(parsed.data);
      return { ok: true, personal, legacy, warnings, evidence: emptyEvidence, proof: null } as const;
    }
    return { ok: false, errors: parsed.error.issues.slice(0, 12).map((issue) => issue.path.join(".") + " · " + issue.message) } as const;
  }
  const parsed = backupSchema.safeParse(raw);
  return parsed.success ? { ok: true, ...parsed.data, legacy, warnings: [] as string[] } as const
    : { ok: false, errors: parsed.error.issues.slice(0, 12).map((issue) => (issue.path.join(".") || "File") + " · " + issue.message) } as const;
}
