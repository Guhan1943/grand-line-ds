"use strict";

const assert = require("node:assert/strict");
const JavaReference = require("../src/visualizer/java-reference.js");
const Engine = require("../src/visualizer/execution-engine.js");

const cases = [
  { operation: "traverse", values: "4, 8, 12" },
  { operation: "access", values: "4, 8, 12", argument: "1" },
  { operation: "update", values: "4, 8, 12", argument: "1", value: "9" },
  { operation: "insert", values: "4, 8, 12", argument: "1", value: "9" },
  { operation: "delete", values: "4, 8, 12", argument: "1" },
  { operation: "linearSearch", values: "4, 8, 12", argument: "8" },
  { operation: "binarySearch", values: "4, 8, 12", argument: "8" }
];

for (const input of cases) {
  const reference = JavaReference.get(input.operation);
  const trace = Engine.build(input);
  assert.equal(reference.lineMap.length, trace.pseudocode.length,
    input.operation + " must map every pseudocode line.");
  assert.ok(reference.lines.length > 0, input.operation + " must have Java source.");

  for (const step of trace.steps) {
    assert.ok(Number.isInteger(step.javaLine),
      input.operation + " step " + step.id + " must map to a Java line.");
    assert.ok(step.javaLine >= 1 && step.javaLine <= reference.lines.length,
      input.operation + " step " + step.id + " maps outside its Java source.");
    assert.equal(step.javaLine, JavaReference.getLine(input.operation, step.pseudocodeLine),
      input.operation + " step " + step.id + " must follow its pseudocode mapping.");
  }
}

assert.equal(JavaReference.getLine("missing", 0), null);
assert.equal(JavaReference.list().length, 7);
console.log("Java reference and trace-line mapping checks passed for all seven Array operations.");
