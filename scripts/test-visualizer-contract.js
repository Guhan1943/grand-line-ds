"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const ui = read("array-visualizer.js");
const loader = read("visualizer.js");
const engine = read("execution-engine.js");
const css = read("array-visualizer.css");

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
assert.ok(!engine.includes(".sort("), "The execution engine must never sort input implicitly.");
assert.ok(css.includes("@media(max-width:600px)"), "Visualizer must define a narrow-screen layout.");
assert.ok(css.includes("#dsaVisualizer [hidden]{display:none!important}"), "Hidden visualizer controls must remain hidden even when component classes set display:grid or display:flex.");
assert.ok(ui.includes('id="vizArgumentField"') && ui.includes('id="vizValueField" hidden'), "Operation-specific inputs must expose their initial visibility state.");
assert.ok(ui.includes('$("vizArgumentField").hidden=operation==="traverse"') && ui.includes('$("vizValueField").hidden=!hasValue'), "Operation changes must control index and new-value input visibility.");
assert.ok(css.includes(".viz-operation-card:focus-visible"), "Operation cards need visible keyboard focus.");
assert.ok(css.includes("var(--workspace-surface-raised)"), "Visualizer surfaces must follow shared theme tokens.");
assert.ok(css.includes('body[data-theme="light"] .visualizer-error'), "Validation errors need readable light-theme contrast.");

console.log("Array visualizer contract checks passed.");
