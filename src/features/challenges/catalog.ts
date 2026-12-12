import { z } from "zod";
import { getLesson, getTopic } from "@/lib/curriculum";
import { independentCodingChecks } from "./independent-checks";

const challengeDefinitionSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]{0,79}$/),
  revision: z.number().int().positive(),
  assessmentOf: z.string().optional(),
  independent: z.literal(true).optional(),
  topicId: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  difficulty: z.enum(["beginner", "intermediate", "interview"]),
  pattern: z.string().min(1),
  operation: z.string().min(1),
  constraints: z.array(z.string().min(1)).min(1),
  examples: z.array(z.object({ input: z.string().min(1), output: z.string().min(1) })).min(1),
  relatedLessonIds: z.array(z.string()).min(1),
});

export type ChallengeDefinition = z.infer<typeof challengeDefinitionSchema>;

export const challengeDefinitions = z.array(challengeDefinitionSchema).parse([
  {
    id: "array-value-at-index", revision: 1, topicId: "arrays", title: "Read an array position",
    description: "Given an integer array and a valid zero-based index, print the integer at that index.",
    difficulty: "beginner", pattern: "Direct access", operation: "Array access",
    constraints: ["The first line is n and an index i, with 1 ≤ n ≤ 100 and 0 ≤ i < n.",
      "The second line contains n space-separated integers."],
    examples: [{ input: "4 2\n8 -3 7 9", output: "7" }],
    relatedLessonIds: ["3.4"],
  },
  {
    id: "linear-search-first-match", revision: 1, topicId: "searching", title: "Find the first match",
    description: "Print the smallest zero-based index whose value equals the target. Print -1 when the target is absent.",
    difficulty: "beginner", pattern: "Linear scan", operation: "Linear search",
    constraints: ["The first line is n and a target, with 0 ≤ n ≤ 1000.",
      "The second line contains n space-separated integers in any order."],
    examples: [{ input: "5 2\n5 2 7 2 9", output: "1" }, { input: "3 0\n4 2 7", output: "-1" }],
    relatedLessonIds: ["11.4"],
  },
  {
    id: "binary-search-insertion-point", revision: 1, topicId: "searching", title: "Find the insertion point",
    description: "Print the first zero-based index whose value is at least the target. Print n when all values are smaller.",
    difficulty: "intermediate", pattern: "Lower bound", operation: "Binary search",
    constraints: ["The first line is n and a target, with 0 ≤ n ≤ 100000.",
      "The second line contains n space-separated integers in nondecreasing order.",
      "Aim for O(log n) comparisons after reading the input."],
    examples: [{ input: "6 5\n1 3 5 5 7 9", output: "2" }, { input: "3 8\n1 3 7", output: "3" }],
    relatedLessonIds: ["11.6"],
  },
  {
    id: "array-index-difference", assessmentOf: "array-value-at-index", revision: 1, topicId: "arrays", title: "Find the difference at two positions",
    description: "Read a zero-based pair of indices i and j and print values[j] minus values[i].",
    difficulty: "beginner", pattern: "Direct access", operation: "Array access",
    constraints: ["The first line is n, i, and j, with 1 ≤ n ≤ 100 and 0 ≤ i, j < n.",
      "The second line contains n integers between −1000000 and 1000000."],
    examples: [{ input: "4 1 3\n8 -3 7 9", output: "12" }], relatedLessonIds: ["3.4"],
  },
  {
    id: "linear-search-last-match", assessmentOf: "linear-search-first-match", revision: 1, topicId: "searching", title: "Find the last match",
    description: "Print the largest zero-based index whose value equals the target, or -1 if it is absent.",
    difficulty: "beginner", pattern: "Linear scan", operation: "Linear search",
    constraints: ["The first line is n and a target, with 0 ≤ n ≤ 1000.",
      "The second line contains n space-separated integers in any order."],
    examples: [{ input: "5 2\n5 2 7 2 9", output: "3" }], relatedLessonIds: ["11.4"],
  },
  {
    id: "binary-search-first-greater", assessmentOf: "binary-search-insertion-point", revision: 1, topicId: "searching", title: "Find the first strictly greater value",
    description: "Print the first zero-based index whose value is greater than the target, or n if there is no such element.",
    difficulty: "intermediate", pattern: "Upper bound", operation: "Binary search",
    constraints: ["The first line is n and a target, with 0 ≤ n ≤ 100000.",
      "The second line contains n integers in nondecreasing order. Aim for O(log n) comparisons after reading the input."],
    examples: [{ input: "6 5\n1 3 5 5 7 9", output: "4" }], relatedLessonIds: ["11.6"],
  },
  {
    id: "balanced-parentheses", revision: 1, topicId: "stacks", title: "Check balanced parentheses",
    description: "Print true if every opening parenthesis has a matching closing parenthesis in the right order. Print false otherwise.",
    difficulty: "beginner", pattern: "Stack", operation: "Delimiter matching",
    constraints: ["Read one string of 1 to 2000 characters, each either ( or )."],
    examples: [{"input":"(()())","output":"true"},{"input":")(","output":"false"}], relatedLessonIds: ["4.3"],
  },
  {
    id: "parentheses-nesting-depth", revision: 1, topicId: "stacks", title: "Measure the maximum nesting depth",
    assessmentOf: "balanced-parentheses",
    description: "Print the greatest number of parentheses open at the same time while reading the string from left to right.",
    difficulty: "beginner", pattern: "Stack", operation: "Delimiter matching",
    constraints: ["Read one balanced string of 2 to 2000 characters, each either ( or )."],
    examples: [{"input":"()(())","output":"2"}], relatedLessonIds: ["4.3"],
  },
  {
    id: "selection-sort-ascending", revision: 1, topicId: "sorting", title: "Sort readings in ascending order",
    description: "Use selection sort to put the readings in ascending order, then print them separated by single spaces.",
    difficulty: "beginner", pattern: "Selection sort", operation: "Sort numbers",
    constraints: ["Read n (1 ≤ n ≤ 100), followed by n integers between −10000 and 10000. Duplicates are allowed."],
    examples: [{"input":"5\n4 -3 6 4 1","output":"-3 1 4 4 6"}], relatedLessonIds: ["10.6"],
  },
  {
    id: "selection-sort-descending", revision: 1, topicId: "sorting", title: "Sort readings in descending order",
    assessmentOf: "selection-sort-ascending",
    description: "Use selection sort to put the readings in descending order, then print them separated by single spaces.",
    difficulty: "beginner", pattern: "Selection sort", operation: "Sort numbers",
    constraints: ["Read n (1 ≤ n ≤ 100), followed by n integers between −10000 and 10000. Duplicates are allowed."],
    examples: [{"input":"5\n4 -3 6 4 1","output":"6 4 4 1 -3"}], relatedLessonIds: ["10.6"],
  },
  {
    id: "graph-reachable-count", revision: 1, topicId: "graph-algorithms", title: "Count reachable vertices",
    description: "Given an undirected graph and a starting vertex, print the number of vertices reachable from it, including the start.",
    difficulty: "intermediate", pattern: "Breadth-first search", operation: "Graph traversal",
    constraints: ["The first line is n, m and start, with 1 ≤ n ≤ 50, 0 ≤ m ≤ 200 and 0 ≤ start < n.","The next m lines are undirected edges a b. Vertex labels run from 0 to n − 1."],
    examples: [{"input":"5 3 0\n0 1\n1 2\n3 4","output":"3"}], relatedLessonIds: ["9.5"],
  },
  {
    id: "graph-minimum-hops", revision: 1, topicId: "graph-algorithms", title: "Find the fewest hops",
    assessmentOf: "graph-reachable-count",
    description: "Print the fewest edges from start to target in an undirected graph, or -1 if the target is unreachable.",
    difficulty: "intermediate", pattern: "Breadth-first search", operation: "Graph traversal",
    constraints: ["The first line is n, m, start and target, with 1 ≤ n ≤ 50 and 0 ≤ m ≤ 200.","The next m lines are undirected edges a b. Vertex labels run from 0 to n − 1."],
    examples: [{"input":"6 4 0 4\n0 1\n1 3\n3 4\n0 3","output":"2"}], relatedLessonIds: ["9.5"],
  },
  ...independentCodingChecks,
]);

const byId = new Map<string, ChallengeDefinition>();
for (const definition of challengeDefinitions) {
  if (byId.has(definition.id) || !getTopic(definition.topicId)
    || !definition.relatedLessonIds.every((id) => getLesson(id)?.topicIds.includes(definition.topicId))) {
    throw new Error(`Invalid challenge catalog entry: ${definition.id}`);
  }
  byId.set(definition.id, definition);
}

export function getChallengeDefinition(id: string, revision: number) {
  const definition = byId.get(id);
  return definition?.revision === revision ? definition : undefined;
}

export const practiceChallenges = challengeDefinitions.filter(({ assessmentOf }) => !assessmentOf);

export function isIndependentCheck(challenge: ChallengeDefinition) {
  return challenge.independent === true || Boolean(challenge.assessmentOf);
}

export function getIndependentCheck(id: string) {
  return challengeDefinitions.find(({ assessmentOf }) => assessmentOf === id);
}

for (const entry of challengeDefinitions) {
  if (!entry.assessmentOf) continue;
  if (entry.independent) throw new Error("Independent check cannot also be paired: " + entry.id);
  const original = byId.get(entry.assessmentOf);
  if (!original || isIndependentCheck(original) || original.topicId !== entry.topicId) {
    throw new Error("Invalid linked independence check: " + entry.id);
  }
}
