import { z } from "zod";
import { getTopic } from "@/lib/curriculum";
import { buildVisualization, defaultVisualizationInput, isVisualizationId, type VisualizationId } from "@/features/visualizations/trace";

export const configurationSchema = z.strictObject({
  schemaVersion: z.literal(1),
  operation: z.custom<VisualizationId>((id) => typeof id === "string" && isVisualizationId(id)),
  input: z.strictObject({
    values: z.string().max(220),
    argument: z.string().max(16),
    value: z.string().max(16),
  }),
});

export type ExperimentConfiguration = z.infer<typeof configurationSchema>;

export function readConfiguration(value: unknown, cursor = 0) {
  const result = configurationSchema.safeParse(value);
  if (!result.success || !Number.isInteger(cursor) || cursor < 0) return null;
  try {
    const trace = buildVisualization(result.data.operation, result.data.input);
    // Early DFS traces could queue the same vertex more than once. Reopen their saved positions using the shorter trace.
    const legacyDfsCursor = result.data.operation === "graphDfs" && cursor <= 100;
    return cursor < trace.frames.length || legacyDfsCursor ? result.data : null;
  } catch {
    return null;
  }
}

const identity = z.strictObject({ id: z.cuid(), revision: z.number().int().positive().max(2_147_483_647) });
export const artifactCommand = identity.extend({
  kind: z.enum(["experiment", "template"]),
  operation: z.enum(["archive", "restore", "duplicate", "delete"]),
});

export const experimentWrite = z.strictObject({
  name: z.string().trim().min(1).max(100),
  configuration: configurationSchema,
  cursor: z.number().int().min(0),
  topicId: z.string().refine((id) => Boolean(getTopic(id))).nullable(),
  existing: identity.optional(),
});

export const templateWrite = z.strictObject({
  name: z.string().trim().min(1).max(100),
  category: z.string().trim().min(1).max(50),
  configuration: configurationSchema,
  existing: identity.optional(),
});

export const builtinTemplates = [
  { id: "binary-search", name: "Binary search on sorted values", category: "Search", operation: "binarySearch" },
  { id: "bubble-sort", name: "Bubble sort on shuffled values", category: "Sorting", operation: "bubbleSort" },
  { id: "graph-bfs", name: "Breadth-first search", category: "Graphs", operation: "graphBfs" },
] satisfies Array<{ id: string; name: string; category: string; operation: VisualizationId }>;

export function builtinConfiguration(id: string) {
  const item = builtinTemplates.find((template) => template.id === id);
  return item ? { ...item, configuration: { schemaVersion: 1 as const, operation: item.operation, input: defaultVisualizationInput(item.operation) } } : null;
}
