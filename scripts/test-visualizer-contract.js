"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const ui = read("src/visualizer/array-visualizer.js");
const loader = read("src/visualizer/visualizer.js");
const engine = read("src/visualizer/execution-engine.js");
const css = read("src/visualizer/array-visualizer.css");

[
  "vizBuild", "vizRestore", "vizExamplePreset", "vizSort", "vizReset", "vizPrev", "vizNext",
  "vizPlay", "vizSpeed", "vizStep", "vizProgress", "vizPseudocode",
  "vizInspector", "vizHistory", "vizCompletion", "vizReplay", "vizAnother", "vizJavaPanel", "vizJavaCode", "vizCopyJava"
].forEach(id => assert.ok(ui.includes('id="' + id + '"') || ui.includes('id="'+id+'"'), "Missing visualizer control: " + id));

["traverse", "access", "update", "insert", "delete", "linearSearch", "binarySearch"].forEach(operation => {
  assert.ok(ui.includes('data-operation="' + operation + '"'), "Missing operation card: " + operation);
});
assert.ok(ui.includes("Single element") && ui.includes("Duplicates") && ui.includes("Empty array"), "Reusable edge-case examples must be available.");
assert.ok(ui.includes("ArrayExecutionHistory.reconstruct(history,cursor)"), "Canvas must reconstruct from execution history.");
assert.ok(ui.includes("renderPseudocode(step)"), "Pseudocode must synchronize with the current step.");
assert.ok(ui.includes("renderInspector(step)"), "Inspector must synchronize with the current step.");
assert.ok(ui.includes("window.setInterval"), "Playback must have an automatic step scheduler.");
assert.ok(ui.includes("if(cursor>=trace.steps.length-1)stop()"), "Playback must stop at the final step.");
assert.ok(ui.includes('button.setAttribute("aria-current",String(index===cursor))'), "History must expose its selected step.");
assert.ok(ui.includes('item.setAttribute("aria-pressed",String(item===button))'), "Granularity controls must expose their selected state.");
assert.ok(ui.includes('return 850/Number(speed)'), "Manual playback speed must scale the interval.");
assert.ok(ui.includes("grandLineDSA.visualizer.speed.v1") && ui.includes("grandLineDSA.visualizer.inspector.v1"), "Playback and inspector preferences must be stored separately from learning progress.");
assert.ok(loader.indexOf('"java-reference.js"') < loader.indexOf('"execution-engine.js"'), "Java reference mappings must load before the execution engine.");
assert.ok(loader.indexOf('"execution-engine.js"') < loader.indexOf('"execution-history.js"'), "Engine must load before history.");
assert.ok(loader.indexOf('"execution-history.js"') < loader.indexOf('"array-visualizer.js"'), "History must load before the visualizer.");
assert.ok(engine.includes("Binary search requires ascending order") || engine.includes("requires ascending order"), "Binary search must reject unsorted input.");
assert.ok(engine.includes("javaLine: JavaReference ? JavaReference.getLine(operation, line) : null"), "Each execution step must carry its verified Java source line.");
assert.ok(ui.includes("renderJava(step)") && ui.includes("Current Java line:"), "Java source highlighting must follow the selected trace step.");
["vizPredictionPanel", "vizPredictionChoices", "vizPredictionCheck", "vizPredictionFeedback"].forEach(id => assert.ok(ui.includes('id="' + id + '"'), "Missing active-recall control: " + id));
assert.ok(ui.includes("function expectedPrediction(nextStep)"), "Prediction feedback must be derived from the next execution step.");
assert.ok(ui.includes("predictionFeedback=(correct?\"Correct. \":\"Not quite. \")+next.explanation"), "Prediction feedback must explain the next trace event.");
assert.ok(!engine.includes(".sort("), "The execution engine must never sort input implicitly.");
assert.ok(css.includes("@media(max-width:600px)"), "Visualizer must define a narrow-screen layout.");
assert.ok(css.includes(".viz-operation-card:focus-visible"), "Operation cards need visible keyboard focus.");
assert.ok(css.includes(".viz-input-field[hidden]{display:none}"), "Operation-specific inputs marked hidden must not be forced visible by the grid display rule.");
assert.ok(css.includes("var(--workspace-surface-raised)"), "Visualizer surfaces must follow shared theme tokens.");
assert.ok(css.includes('body[data-theme="light"] .visualizer-error'), "Validation errors need readable light-theme contrast.");

console.log("Array visualizer contract checks passed.");
