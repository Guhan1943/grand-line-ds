"use strict";
const assert = require("node:assert/strict");
const engine = require("../src/visualizer/execution-engine.js");
const history = require("../src/visualizer/execution-history.js");

function run(input) { return engine.build(input); }
function lastState(trace) { return trace.steps[trace.steps.length - 1].afterState; }

const traversal = run({ values: "4,8,12", operation: "traverse" });
assert.deepEqual(traversal.finalState, [4, 8, 12]);
assert.equal(traversal.steps.filter(step => step.eventType === "visit").length, 3);
assert.equal(traversal.counters.operations, 3);
assert.equal(traversal.steps.filter(step => step.eventType === "loop-condition").length, 4);

const access = run({ values: [9, 2], operation: "access", argument: 1 });
assert.deepEqual(access.result, { index: 1, value: 2 });

const update = run({ values: [1, 2, 3], operation: "update", argument: 1, value: 7 });
assert.deepEqual(update.finalState, [1, 7, 3]);
assert.equal(update.steps.find(step => step.eventType === "assign").pseudocodeLine, 0);

const linear = run({ values: [5, 3, 5, 8], operation: "linearSearch", argument: 5 });
assert.deepEqual(linear.result, { index: 0, found: true });
assert.equal(linear.steps.filter(step => step.eventType === "compare").length, 1);
assert.equal(linear.steps.filter(step => step.eventType === "loop-condition").length, 1);
const linearMiss = run({ values: [5, 3], operation: "linearSearch", argument: 9 });
assert.equal(linearMiss.result.index, -1);
assert.equal(linearMiss.steps.at(-2).eventType, "not-found");

const binary = run({ values: [1, 3, 5, 7, 9, 11], operation: "binarySearch", argument: 9 });
assert.deepEqual(binary.result, { index: 4, found: true });
assert.ok(binary.steps.some(step => step.eventType === "move-low" || step.eventType === "move-high"));
assert.ok(binary.steps.some(step => step.eventType === "compare-direction"));
const binaryMiss = run({ values: [1, 3, 5], operation: "binarySearch", argument: 4 });
assert.equal(binaryMiss.result.found, false);
assert.throws(() => run({ values: [3, 1, 2], operation: "binarySearch", argument: 2 }), /ascending order/);
assert.deepEqual(run({ values: "", operation: "binarySearch", argument: 2 }).finalState, []);
const duplicateBinary = run({ values: [2, 2, 2, 2], operation: "binarySearch", argument: 2 });
assert.equal(duplicateBinary.result.found, true);
const singleBinary = run({ values: [42], operation: "binarySearch", argument: 42 });
assert.deepEqual(singleBinary.result, { index: 0, found: true });

const insertMiddle = run({ values: [10, 20, 30], operation: "insert", argument: 1, value: 15 });
assert.deepEqual(insertMiddle.finalState, [10, 15, 20, 30]);
assert.equal(insertMiddle.steps.filter(step => step.eventType === "shift-right").length, 2);
assert.equal(insertMiddle.steps.filter(step => step.eventType === "loop-condition").length, 3);
const insertEnd = run({ values: [10], operation: "insert", argument: 1, value: 20 });
assert.deepEqual(insertEnd.finalState, [10, 20]);
const insertEmpty = run({ values: "", operation: "insert", argument: 0, value: 6 });
assert.deepEqual(insertEmpty.finalState, [6]);

const deleteMiddle = run({ values: [10, 20, 30, 40], operation: "delete", argument: 1 });
assert.deepEqual(deleteMiddle.finalState, [10, 30, 40]);
assert.equal(deleteMiddle.steps.filter(step => step.eventType === "shift-left").length, 2);
assert.equal(deleteMiddle.steps.filter(step => step.eventType === "loop-condition").length, 3);
assert.equal(deleteMiddle.result.removed, 20);
const deleteLast = run({ values: [10, 20], operation: "delete", argument: 1 });
assert.deepEqual(deleteLast.finalState, [10]);

assert.throws(() => run({ values: "1,,2", operation: "traverse" }), /empty values/);
assert.throws(() => run({ values: "1,2", operation: "access", argument: 2 }), /Index must be/);
assert.throws(() => run({ values: "1,2", operation: "update", argument: 0, value: "x" }), /New value/);
assert.throws(() => run({ values: "1,2", operation: "insert", argument: 3, value: 4 }), /Index must be/);
const maximumArray = Array.from({ length: 20 }, (_, i) => i);
assert.throws(() => run({ values: maximumArray, operation: "insert", argument: 0, value: 99 }), /exceed/);
const maximumTraversal = run({ values: maximumArray, operation: "traverse" });
assert.equal(maximumTraversal.finalState.length, 20);
assert.equal(maximumTraversal.steps.filter(step => step.eventType === "visit").length, 20);
assert.throws(() => run({ values: "1,2", operation: "linearSearch" }), /target/);

const traces = [
  traversal, access, update, linear, linearMiss, binary, binaryMiss,
  insertMiddle, insertEnd, insertEmpty, deleteMiddle, deleteLast, duplicateBinary, singleBinary, maximumTraversal
];
traces.forEach(trace => {
  trace.steps.forEach((step, index) => {
    assert.equal(step.sequence, index);
    assert.equal(step.id, "array-" + trace.operation + "-" + String(index + 1).padStart(3, "0"));
    assert.ok(Array.isArray(step.beforeState));
    assert.ok(Array.isArray(step.afterState));
    assert.equal(step.counters.total, step.counters.operations + step.counters.comparisons);
    assert.deepEqual(step.changes, history.diff(step.beforeState, step.afterState).changes);
  });
  const replay = history.buildHistory(trace.steps, 4);
  trace.steps.forEach((step, index) => {
    assert.deepEqual(history.reconstruct(replay, index), step.afterState, trace.operation + " history step " + index);
  });
});

const stableA = run({ values: [1, 2], operation: "linearSearch", argument: 2 });
const stableB = run({ values: [1, 2], operation: "linearSearch", argument: 2 });
assert.deepEqual(stableA.steps.map(step => step.id), stableB.steps.map(step => step.id));
assert.equal(lastState(insertMiddle).length, 4);

console.log("Array execution engine tests passed (" + traces.length + " operation traces).");
