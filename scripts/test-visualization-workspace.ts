import assert from "node:assert/strict";
import { buildVisualization, defaultVisualizationInput, isVisualizationId, visualizations } from "../src/features/visualizations/trace";
import { getLesson } from "../src/lib/curriculum";

for (const operation of Object.keys(visualizations)) {
  assert(isVisualizationId(operation));
  const definition = visualizations[operation];
  assert(getLesson(definition.lessonId));
  const input = defaultVisualizationInput(operation);
  const trace = buildVisualization(operation, input);
  assert(trace.frames.length >= 2);
  assert.deepEqual(trace, buildVisualization(operation, input), operation);
  assert(trace.frames.every((frame) => frame.line >= 0 && frame.line < trace.code.length));
  assert.equal(new Set(trace.frames.map((frame) => frame.id)).size, trace.frames.length);
}

const sorted = buildVisualization("bubbleSort", { values: "3, 2, 3, -1, 0", argument: "", value: "" });
assert.deepEqual(sorted.frames.at(-1)?.values, [-1, 0, 2, 3, 3]);
assert.throws(() => buildVisualization("binarySearch", { values: "3, 1", argument: "1", value: "" }), /ascending/);
assert.throws(() => buildVisualization("heapInsert", { values: "3, 1", argument: "", value: "0" }), /min-heap/);
assert.deepEqual(buildVisualization("stackPush", defaultVisualizationInput("stackPush")).frames.at(-1)?.values, [4, 8, 12]);
assert.deepEqual(buildVisualization("queueCycle", defaultVisualizationInput("queueCycle")).frames.at(-1)?.values, [8, 12, 15]);
assert.match(buildVisualization("recursionSum", defaultVisualizationInput("recursionSum")).frames.at(-1)?.explanation ?? "", /Return 16/);
assert.match(buildVisualization("bstSearch", defaultVisualizationInput("bstSearch")).frames.at(-1)?.explanation ?? "", /found/);
assert.deepEqual(buildVisualization("hashProbe", defaultVisualizationInput("hashProbe")).frames.at(-1)?.values, [null, null, null, 3, 10, 17, -1]);
const graph = { values: "0-1,0-2,1-3,2-4,1-2,7-8", argument: "0", value: "" };
assert.match(buildVisualization("graphBfs", graph).frames.at(-1)?.details ?? "", /Visited: 0, 1, 2, 3, 4/);
assert.match(buildVisualization("graphDfs", graph).frames.at(-1)?.details ?? "", /Visited: 0, 1, 3, 2, 4/);
console.log("All deterministic visualization defaults and operation edge cases passed.");
const triangle = buildVisualization("graphDfs", { values: "0-1,0-2,1-2,1-0,2-2", argument: "0", value: "" });
assert.equal(triangle.frames.filter(({ explanation }) => explanation === "Schedule unseen neighbor 2.").length, 1);
assert(triangle.frames.every(({ graph }) => graph && new Set(graph.frontier).size === graph.frontier.length));
assert.deepEqual(triangle.frames.at(-1)?.graph?.visited, [0, 1, 2]);

const walk = buildVisualization("recursionWalk", defaultVisualizationInput("recursionWalk"));
assert(walk.frames.some(({ values }) => values.join(",") === "3,2,1,0"));
assert.deepEqual(walk.frames.filter(({ line }) => line === 3).map(({ values }) => values), [[3, 2], [3], []]);
assert.throws(() => buildVisualization("recursionWalk", { values: "-1", argument: "", value: "" }), /depth/);

const extract = buildVisualization("heapExtract", defaultVisualizationInput("heapExtract"));
assert.deepEqual(extract.frames.at(-1)?.values, [3, 7, 5]);
assert.match(extract.frames.at(-1)?.explanation ?? "", /Return 1/);
assert.deepEqual(buildVisualization("heapExtract", { values: "9", argument: "", value: "" }).frames.at(-1)?.values, []);
assert.throws(() => buildVisualization("heapExtract", { values: "", argument: "", value: "" }), /nonempty/);

const compression = buildVisualization("disjointFind", defaultVisualizationInput("disjointFind"));
assert.deepEqual(compression.frames.at(-1)?.values, [0, 0, 0, 0]);
assert.deepEqual(compression.frames.filter(({ changed }) => changed.length).map(({ changed }) => changed), [[3]]);
assert.throws(() => buildVisualization("disjointFind", { values: "1,0", argument: "0", value: "" }), /root/);
assert.throws(() => buildVisualization("disjointFind", { values: "0,2", argument: "0", value: "" }), /valid/);

const lcs = buildVisualization("lcsTable", defaultVisualizationInput("lcsTable"));
assert.deepEqual(lcs.grid?.columns, ["∅", "A", "C"]);
assert.deepEqual(lcs.frames.at(-1)?.values, [0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 1, 2]);
assert.equal(lcs.frames.filter(({ changed }) => changed.length).length, 6);
assert.deepEqual(buildVisualization("lcsTable", { values: "", argument: "AB", value: "" }).frames.at(-1)?.values, [0, 0, 0]);
