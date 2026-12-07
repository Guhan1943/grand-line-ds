"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const context = {};
vm.runInNewContext(fs.readFileSync("src/learning/challenge-engine.js", "utf8"), context, { filename: "challenge-engine.js" });
const engine = context.GrandLineChallengeEngine;
assert.ok(engine, "challenge engine should register its API");
assert.deepEqual(Array.from(engine.difficulties), ["beginner", "intermediate", "interview"]);
const all = engine.list();
assert.equal(all.length, 21, "seven Array operations across three difficulty levels");
for (const item of all) {
  assert.ok(item.id && item.prompt && item.expectedAnswer);
  assert.equal(item.hints.length, 3, "each challenge has exactly three progressive hints");
  assert.ok(item.options.includes(item.expectedAnswer), "correct answer must be selectable");
  assert.equal(engine.evaluate(item.id, item.expectedAnswer).correct, true);
  assert.equal(engine.evaluate(item.id, "__definitely_wrong__").correct, false);
  assert.deepEqual(engine.get(item.id), engine.get(item.id), "challenge generation must be deterministic");
}
for (const difficulty of engine.difficulties) {
  assert.equal(engine.list({ difficulty }).length, 7);
}
assert.ok(engine.list({ sectionId: "11.6" }).every(item => item.operation === "binarySearch"));
assert.ok(engine.list({ sectionId: "11.4" }).every(item => item.operation === "linearSearch"));
const expectedComplexity = { traverse: "O(n)", access: "O(1)", update: "O(1)", insert: "O(n)", delete: "O(n)", linearSearch: "O(n)", binarySearch: "O(log n)" };
for (const [operation, complexity] of Object.entries(expectedComplexity)) {
  const interview = engine.list({ operation, difficulty: "interview" })[0];
  assert.equal(interview.expectedAnswer, complexity, "Interview challenge should test worst-case complexity for " + operation);
}
for (const item of engine.list({ operation: "binarySearch" })) {
  const values = item.inputs.values.split(",").map(Number);
  assert.ok(values.every((value, index) => index === 0 || values[index - 1] <= value), "binary search examples must be sorted");
}
console.log("Challenge engine tests passed: 21 deterministic challenges, hint ladders, grading, filters, and sorted binary-search inputs.");
