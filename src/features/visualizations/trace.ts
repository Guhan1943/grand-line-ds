import { build as buildArray, type Operation as ArrayOperation } from "@/visualizer/execution-engine.js";
import { buildStructure, structureSpecs } from "./structures";


export const visualizations = {
  ...structureSpecs,
  traverse: { title: "Array traversal", example: "4, 7, 9, 12", lessonId: "3.4" },
  access: { title: "Array access", example: "4, 7, 9, 12", argument: "2", argumentLabel: "Index", lessonId: "3.4" },
  update: { title: "Array update", example: "4, 7, 9, 12", argument: "2", argumentLabel: "Index", value: "15", lessonId: "3.4" },
  linearSearch: { title: "Linear search", example: "7, 2, 5, 2, 9", argument: "2", argumentLabel: "Target", lessonId: "11.4" },
  binarySearch: { title: "Binary search", example: "2, 4, 7, 9, 11, 13", argument: "11", argumentLabel: "Target", lessonId: "11.6" },
  insert: { title: "Array insertion", example: "4, 7, 9, 12", argument: "2", argumentLabel: "Index", value: "8", lessonId: "3.4" },
  delete: { title: "Array deletion", example: "4, 7, 9, 12", argument: "2", argumentLabel: "Index", lessonId: "3.4" },
  bubbleSort: { title: "Bubble sort", example: "7, 2, 8, 3, 4", lessonId: "10.5" },
} satisfies Record<ArrayOperation | "bubbleSort" | keyof typeof structureSpecs, {
  title: string; example: string; valuesLabel?: string; lessonId: string; argument?: string; argumentLabel?: string; value?: string;
}>;

export type VisualizationId = keyof typeof visualizations;
export type VisualizationInput = { values: string; argument: string; value: string };
export type GraphStep = {
  edges: ReadonlyArray<readonly [number, number]>;
  frontier: number[];
  visited: number[];
};

type Frame = {
  id: string; values: (number | null)[]; active: number[]; changed: number[];
  explanation: string; line: number; details?: string; graph?: GraphStep;
};
export type VisualizationTrace = { frames: Frame[]; code: string[]; grid?: { rows: string[]; columns: string[] } };

export function isVisualizationId(value: string): value is VisualizationId {
  return Object.hasOwn(visualizations, value);
}

export function defaultVisualizationInput(id: VisualizationId): VisualizationInput {
  const spec = visualizations[id];
  return {
    values: spec.example,
    argument: "argument" in spec ? spec.argument : "",
    value: "value" in spec ? spec.value : "",
  };
}

function bubbleSort(values: number[]): VisualizationTrace {
  const state = [...values];
  const frames: Frame[] = [];
  const append = (explanation: string, line: number, active: number[] = [], changed: number[] = []) =>
    frames.push({ id: `bubble-${frames.length}`, values: [...state], active, changed, explanation, line });
  append("Start with the entire unsorted array.", 0);
  for (let end = state.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      append(`Compare ${state[i]} and ${state[i + 1]}.`, 1, [i, i + 1]);
      if (state[i] > state[i + 1]) {
        [state[i], state[i + 1]] = [state[i + 1], state[i]];
        swapped = true;
        append("Swap the two values to put the larger one on the right.", 2, [i, i + 1], [i, i + 1]);
      }
    }
    if (!swapped) {
      append("No swaps happened in this pass. The array is sorted.", 3);
      break;
    }
    append(`The value at index ${end} reached its final position.`, 0, [end]);
  }
  append("Sorting is complete.", 4);
  return { frames, code: ["Repeat over the unsorted range", "Compare neighboring values",
    "Swap when the left value is larger", "Stop early if a pass made no swaps", "Return the sorted array"] };
}

function isStructureId(id: VisualizationId): id is keyof typeof structureSpecs {
  return Object.hasOwn(structureSpecs, id);
}

export function buildVisualization(id: VisualizationId, input: VisualizationInput): VisualizationTrace {
  if (isStructureId(id)) return buildStructure(id, input);
  if (id === "bubbleSort") {
    const original = buildArray({ operation: "traverse", ...input });
    return bubbleSort(original.steps[0].afterState.filter((value): value is number => value !== null));
  }

  const trace = buildArray({ operation: id, ...input });
  return {
    code: trace.pseudocode,
    frames: trace.steps.map((step) => ({
      id: step.id, values: step.afterState, changed: step.changes.map(({ index }) => index),
      active: ["index", "mid", "from", "to"].flatMap((key) => {
        const value = step.variables[key];
        return typeof value === "number" && Number.isInteger(value) && value >= 0 && value < step.afterState.length
          ? [value] : [];
      }),
      explanation: step.explanation, line: step.pseudocodeLine,
    })),
  };
}
