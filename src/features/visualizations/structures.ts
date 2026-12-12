import type { GraphStep, VisualizationInput, VisualizationTrace } from "./trace";

export const structureSpecs = {
  listTraversal: { title: "Linked list traversal", example: "3, 8, 5, 11", lessonId: "3.6" },
  stackPush: { title: "Stack push and pop", example: "4, 8, 12", value: "15", lessonId: "4.3" },
  queueCycle: { title: "Queue enqueue and dequeue", example: "4, 8, 12", value: "15", lessonId: "5.3" },
  recursionSum: { title: "Recursive sum", example: "3, 8, 5", lessonId: "2.2" },
  recursionWalk: { title: "Recursive calls and returns", example: "3", valuesLabel: "Starting depth", lessonId: "2.5" },
  heapExtract: { title: "Min-heap extraction", example: "1, 3, 5, 7", valuesLabel: "Min-heap in level order", lessonId: "7.6" },
  disjointFind: { title: "Disjoint-set path compression", example: "0, 0, 0, 2", valuesLabel: "Parent indices", argument: "3", argumentLabel: "Element", lessonId: "8.9" },
  lcsTable: { title: "Longest common subsequence table", example: "ABC", valuesLabel: "First string", argument: "AC", argumentLabel: "Second string", lessonId: "19.8" },
  treePreorder: { title: "Tree preorder traversal", example: "8, 5, 11, 3, 6, 9, 13", lessonId: "6.6" },
  bstSearch: { title: "Binary search tree lookup", example: "8, 5, 11, 3, 6, 9, 13", argument: "6", argumentLabel: "Target", lessonId: "6.11" },
  heapInsert: { title: "Min-heap insertion", example: "2, 6, 4, 9, 8", value: "1", lessonId: "7.6" },
  hashProbe: { title: "Hash table linear probing", example: "3, 10, 17, -1", lessonId: "14.15" },
  graphBfs: { title: "Graph breadth-first search", example: "0-1, 0-2, 1-3, 2-4", valuesLabel: "Undirected edges", argument: "0", argumentLabel: "Start node", lessonId: "9.5" },
  graphDfs: { title: "Graph depth-first search", example: "0-1, 0-2, 1-3, 2-4", valuesLabel: "Undirected edges", argument: "0", argumentLabel: "Start node", lessonId: "9.5" },
} as const;

type StructureId = keyof typeof structureSpecs;
type Operation = (input: VisualizationInput) => VisualizationTrace;

function integer(value: string) {
  const input = value.trim();
  const number = Number(input);
  if (!/^-?\d+$/.test(input) || !Number.isSafeInteger(number)) throw new Error("Use whole numbers.");
  return number;
}

function values(input: string, max = 12) {
  const result = input.trim() ? input.split(",").map(integer) : [];
  if (result.length > max) throw new Error(`Use at most ${max} values for this operation.`);
  return result;
}

function createTrace(code: string[], state: (number | null)[]) {
  const trace: VisualizationTrace = { code, frames: [] };
  return {
    trace,
    step(explanation: string, line: number, active: number[] = [], changed: number[] = [], details?: string, graph?: GraphStep) {
      trace.frames.push({ id: String(trace.frames.length), values: [...state], explanation, line, active, changed, details, graph });
    },
  };
}

function linear(input: VisualizationInput, mode: "list" | "stack" | "queue") {
  const state = values(input.values);
  if (mode === "list") {
    const { trace, step } = createTrace(["Start at head", "Visit and follow next", "Stop at null"], state);
    step("Each position represents one node in the chain.", 0);
    state.forEach((value, index) => step(`Read ${value} and follow its next pointer.`, 1, [index], [],
      index + 1 < state.length ? `Node ${index} → Node ${index + 1}` : `Node ${index} → null`));
    step("There is no next node.", 2);
    return trace;
  }
  const push = mode === "stack" ? "Push at the top" : "Append to the tail";
  const pop = mode === "stack" ? "Pop from the top" : "Remove from the front";
  const { trace, step } = createTrace(["Inspect the starting state", push, pop], state);
  step(mode === "stack" ? "The rightmost value is the top." : "The leftmost value is the front.", 0);
  const value = integer(input.value);
  state.push(value);
  step(`${push} with value ${value}.`, 1, [state.length - 1], [state.length - 1]);
  const removed = mode === "stack" ? state.pop() : state.shift();
  step(`${pop}. The removed value is ${removed}.`, 2, [], mode === "stack" ? [state.length] : state.map((_, i) => i));
  return trace;
}

function recurse(input: VisualizationInput) {
  const state = values(input.values);
  const { trace, step } = createTrace(["Call sum(i)", "Return 0 at the base case", "Return values[i] + sum(i + 1)"], state);
  function sum(index: number): number {
    step(`Call sum(${index}).`, 0, index < state.length ? [index] : [], [], `Stack depth ${index + 1}`);
    if (index === state.length) {
      step("There are no remaining values. Return 0.", 1);
      return 0;
    }
    const result = state[index] + sum(index + 1);
    step(`Return ${result} from sum(${index}).`, 2, [index]);
    return result;
  }
  sum(0);
  return trace;
}

function tree(input: VisualizationInput, search: boolean) {
  const state = values(input.values);
  const links = state.map(() => [null, null] as [number | null, number | null]);
  for (let index = 1; index < state.length; index++) {
    if (!search) {
      links[Math.floor((index - 1) / 2)][(index - 1) % 2] = index;
      continue;
    }
    let position = 0;
    for (;;) {
      const side = state[index] < state[position] ? 0 : 1;
      const child = links[position][side];
      if (child === null) { links[position][side] = index; break; }
      position = child;
    }
  }
  const { trace, step } = createTrace(search
    ? ["Start at root", "Compare with current node", "Follow left or right", "Stop"]
    : ["Start at root", "Visit the node", "Traverse left", "Traverse right", "Stop"], state);
  const topology = links.map(([left, right], i) => `${i}: L=${left ?? "—"} R=${right ?? "—"}`).join(" · ");
  step("Cells are node IDs with their key values.", 0, [], [], topology);
  if (search) {
    const target = integer(input.argument);
    let index: number | null = state.length ? 0 : null;
    while (index !== null) {
      const key = state[index];
      step(`Compare ${target} to ${key}.`, 1, [index], [], topology);
      if (key === target) break;
      const side = target < key ? 0 : 1;
      step(`Follow the ${side === 0 ? "left" : "right"} child.`, 2, [index], [], topology);
      index = links[index][side];
    }
    step(index === null ? "The key is absent." : "The key was found.", 3, index === null ? [] : [index], [], topology);
  } else {
    function preorder(index: number | null) {
      if (index === null) return;
      const [left, right] = links[index];
      step(`Visit ${state[index]} before either child.`, 1, [index], [], topology);
      if (left !== null) step("Traverse the left subtree.", 2, [left], [], topology);
      preorder(left);
      if (right !== null) step("Traverse the right subtree.", 3, [right], [], topology);
      preorder(right);
    }
    preorder(state.length ? 0 : null);
    step("All nodes have been visited.", 4, [], [], topology);
  }
  return trace;
}

function heap(input: VisualizationInput) {
  const state = values(input.values);
  if (state.some((value, index) => index > 0 && state[Math.floor((index - 1) / 2)] > value)) {
    throw new Error("Start with a valid min-heap in level order. Each parent must be at most its children.");
  }
  const { trace, step } = createTrace(["Append the new value", "Compare with its parent", "Swap and repeat", "Stop"], state);
  const value = integer(input.value);
  step("The array stores a min-heap in level order.", 0);
  state.push(value);
  let index = state.length - 1;
  step(`Append ${value} at the next position.`, 0, [index], [index]);
  while (index > 0) {
    const parent = Math.floor((index - 1) / 2);
    step("Compare the new value with its parent.", 1, [index, parent]);
    if (state[parent] <= state[index]) break;
    [state[parent], state[index]] = [state[index], state[parent]];
    step("Swap with the larger parent.", 2, [index, parent], [index, parent]);
    index = parent;
  }
  step("The heap ordering is restored.", 3, [index]);
  return trace;
}

function hash(input: VisualizationInput) {
  const items = values(input.values, 6);
  const state = Array<number | null>(7).fill(null);
  const { trace, step } = createTrace(["Map a key to a bucket", "Probe the next bucket", "Store in an empty bucket", "Stop"], state);
  step("Start with seven empty buckets.", 0);
  for (const key of items) {
    let index = ((key % state.length) + state.length) % state.length;
    step(`Map ${key} to bucket ${index}.`, 0, [index]);
    while (state[index] !== null && state[index] !== key) {
      step(`Bucket ${index} is occupied. Try the next bucket.`, 1, [index]);
      index = (index + 1) % state.length;
    }
    if (state[index] !== key) {
      state[index] = key;
      step(`Store ${key} in bucket ${index}.`, 2, [index], [index]);
    }
  }
  step("All distinct keys are stored.", 3);
  return trace;
}

function graph(input: VisualizationInput, breadthFirst: boolean) {
  const start = integer(input.argument);
  if (start < 0) throw new Error("Use a nonnegative start node.");
  const parsedEdges = input.values.trim() ? input.values.split(",").map((edge) => {
    const match = /^(\d+)\s*-\s*(\d+)$/.exec(edge.trim());
    if (!match) throw new Error("Enter undirected edges like 0-1, 0-2.");
    return [integer(match[1]), integer(match[2])] as const;
  }) : [];
  if (parsedEdges.length > 20) throw new Error("Enter at most 20 edges.");
  const edges = [...new Map(parsedEdges.map(([a, b]) => {
    const pair = [Math.min(a, b), Math.max(a, b)] as const;
    return [pair.join("-"), pair] as const;
  })).values()];
  const nodes = [...new Set([start, ...edges.flat()])].sort((a, b) => a - b);
  const adjacent = new Map(nodes.map((node) => [node, new Set<number>()]));
  for (const [a, b] of edges) { adjacent.get(a)?.add(b); adjacent.get(b)?.add(a); }
  const { trace, step } = createTrace(["Mark and schedule the start node", "Visit the next node", "Mark and schedule unseen neighbors", "Stop"], nodes);
  const frontier = [start];
  const seen = new Set([start]);
  const visited: number[] = [];
  const description = () => `Edges: ${edges.map(([a, b]) => `${a}–${b}`).join(", ") || "none"} · ${breadthFirst ? "Queue" : "Stack"}: ${frontier.join(", ") || "empty"} · Visited: ${visited.join(", ") || "none"}`;
  const graphStep = (message: string, line: number, active: number[] = []) =>
    step(message, line, active, [], description(), { edges, frontier: [...frontier], visited: [...visited] });
  graphStep(`Schedule node ${start}.`, 0, [nodes.indexOf(start)]);
  while (frontier.length) {
    const node = (breadthFirst ? frontier.shift() : frontier.pop())!;
    visited.push(node);
    graphStep(`Visit node ${node}.`, 1, [nodes.indexOf(node)]);
    const neighbors = [...(adjacent.get(node) ?? [])].sort((a, b) => breadthFirst ? a - b : b - a);
    for (const neighbor of neighbors) {
      if (seen.has(neighbor)) continue;
      seen.add(neighbor);
      frontier.push(neighbor);
      graphStep(`Schedule unseen neighbor ${neighbor}.`, 2, [nodes.indexOf(neighbor)]);
    }
  }
  graphStep("All reachable nodes have been visited.", 3);
  return trace;
}

function walkRecursion(input: VisualizationInput) {
  const depth = integer(input.values);
  if (depth < 0 || depth > 12) throw new Error("Use a starting depth from 0 to 12.");
  const stack: number[] = [];
  const { trace, step } = createTrace(["Enter walk(remaining)", "Return when remaining is zero", "Call walk(remaining − 1)", "Resume and return"], stack);
  const describe = () => "Stack from bottom to top: " + (stack.join(" → ") || "empty");
  function walk(remaining: number) {
    stack.push(remaining);
    step(`Enter walk(${remaining}).`, 0, [stack.length - 1], [stack.length - 1], describe());
    if (remaining === 0) {
      stack.pop();
      step("The base case returns immediately.", 1, [], [], describe());
      return;
    }
    step(`Print enter ${remaining}, then call walk(${remaining - 1}).`, 2, [stack.length - 1], [], describe());
    walk(remaining - 1);
    stack.pop();
    step(`Resume walk(${remaining}), print return ${remaining}, and pop its frame.`, 3, [], [], describe());
  }
  walk(depth);
  return trace;
}

function heapExtract(input: VisualizationInput) {
  const state = values(input.values);
  if (!state.length || state.some((value, i) => i > 0 && state[Math.floor((i - 1) / 2)] > value)) {
    throw new Error("Start with a nonempty min-heap in level order.");
  }
  const { trace, step } = createTrace(["Save the minimum", "Replace the root with the last value", "Compare with the smaller child", "Swap downward", "Return the saved minimum"], state);
  const minimum = state[0];
  step(`Save the minimum ${minimum} at the root.`, 0, [0]);
  const last = state.pop()!;
  if (state.length) {
    state[0] = last;
    step(`Move the last value ${last} to the root.`, 1, [0], [0]);
  } else {
    step("Removing the only value leaves an empty heap.", 1);
  }
  for (let i = 0; 2 * i + 1 < state.length;) {
    let child = 2 * i + 1;
    if (child + 1 < state.length && state[child + 1] < state[child]) child++;
    step(`Compare ${state[i]} to its smaller available child ${state[child]}.`, 2, [i, child]);
    if (state[i] <= state[child]) break;
    [state[i], state[child]] = [state[child], state[i]];
    step("Swap with that child and continue from its position.", 3, [i, child], [i, child]);
    i = child;
  }
  step(`Return ${minimum}. Heap order holds in the remaining array.`, 4);
  return trace;
}

function disjointFind(input: VisualizationInput) {
  const parents = values(input.values);
  const start = integer(input.argument);
  if (start < 0 || start >= parents.length || parents.some((parent) => parent < 0 || parent >= parents.length)) {
    throw new Error("Every element and parent must be a valid zero-based position.");
  }
  for (let i = 0; i < parents.length; i++) {
    let cursor = i;
    let hops = 0;
    while (parents[cursor] !== cursor && hops < parents.length) {
      cursor = parents[cursor];
      hops++;
    }
    if (hops === parents.length) throw new Error("Parent links must end at a root that points to itself.");
  }
  const { trace, step } = createTrace(["Follow parent links", "Identify the root", "Compress links on return", "Return the root"], parents);
  const path = [start];
  while (parents[path[path.length - 1]] !== path[path.length - 1]) {
    const cursor = path[path.length - 1];
    step(`From element ${cursor}, follow its parent ${parents[cursor]}.`, 0, [cursor, parents[cursor]]);
    path.push(parents[cursor]);
  }
  const root = path.pop()!;
  step(`Element ${root} points to itself and is the representative.`, 1, [root]);
  for (const element of path.reverse()) {
    const changes = parents[element] !== root;
    parents[element] = root;
    step(`Return from find(${element}) with parent ${root}.`, 2, [element], changes ? [element] : []);
  }
  step(`Return ${root}. The same elements still share this representative.`, 3, [root]);
  return trace;
}

function lcsTable(input: VisualizationInput) {
  const a = input.values;
  const b = input.argument;
  if (a.length > 8 || b.length > 8) throw new Error("Use at most 8 Java char units per string.");
  const grid = {
    rows: ["∅", ...a.split("")],
    columns: ["∅", ...b.split("")],
  };
  const width = grid.columns.length;
  const state = Array<number | null>(grid.rows.length * width).fill(null);
  for (let i = 0; i < grid.rows.length; i++) state[i * width] = 0;
  for (let j = 0; j < width; j++) state[j] = 0;
  const { trace, step } = createTrace(["Set empty-prefix boundaries to zero", "On a match, add one to the diagonal", "On a mismatch, take the larger above or left value", "Return the bottom-right cell"], state);
  step("An empty prefix has common subsequence length zero.", 0);
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cell = i * width + j;
      if (a[i - 1] === b[j - 1]) {
        const diagonal = cell - width - 1;
        state[cell] = 1 + state[diagonal]!;
        step(`Prefixes of lengths ${i} and ${j} end in matching characters. Add one to the diagonal value.`, 1, [diagonal], [cell]);
      } else {
        const above = cell - width;
        const left = cell - 1;
        state[cell] = Math.max(state[above]!, state[left]!);
        step(`Prefixes of lengths ${i} and ${j} end in different characters. Take the larger of above and left.`, 2, [above, left], [cell]);
      }
    }
  }
  step(`Return length ${state[state.length - 1]}.`, 3, [state.length - 1]);
  return { ...trace, grid };
}

const build: Record<StructureId, Operation> = {
  recursionWalk: walkRecursion, heapExtract, disjointFind, lcsTable,
  listTraversal: (input) => linear(input, "list"),
  stackPush: (input) => linear(input, "stack"),
  queueCycle: (input) => linear(input, "queue"),
  recursionSum: recurse, treePreorder: (input) => tree(input, false), bstSearch: (input) => tree(input, true),
  heapInsert: heap, hashProbe: hash, graphBfs: (input) => graph(input, true), graphDfs: (input) => graph(input, false),
};

export function buildStructure(id: StructureId, input: VisualizationInput) {
  return build[id](input);
}
