export type Operation = "traverse" | "access" | "update" | "linearSearch" | "binarySearch" | "insert" | "delete";

export function build(input: { operation: Operation; values: string; argument: string; value: string }): {
  steps: Array<{
    id: string;
    eventType: string;
    afterState: Array<number | null>;
    changes: Array<{ index: number; before?: number | null; after?: number | null }>;
    variables: Record<string, unknown>;
    pseudocodeLine: number;
    explanation: string;
  }>;
  pseudocode: string[];
};
