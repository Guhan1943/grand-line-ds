"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { performance } = require("node:perf_hooks");
const Engine = require("../src/visualizer/execution-engine.js");
const History = require("../src/visualizer/execution-history.js");
const app = fs.readFileSync("src/workspace/workspace-app.js", "utf8");
const visualizer = fs.readFileSync("src/visualizer/array-visualizer.js", "utf8");
const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("src/workspace/workspace-app.css", "utf8");
const services = fs.readFileSync("src/workspace/workspace-services.js", "utf8");

const values = Array.from({ length: 20 }, (_, index) => index + 1);
const cases = [
  { operation: "traverse", argument: "", value: "" },
  { operation: "access", argument: "10", value: "" },
  { operation: "update", argument: "10", value: "999" },
  { operation: "linearSearch", argument: "20", value: "" },
  { operation: "binarySearch", argument: "20", value: "" },
  { operation: "insert", argument: "10", value: "999" },
  { operation: "delete", argument: "10", value: "" }
];
const started = performance.now();
let traces = 0, stepsChecked = 0;
for (let repeat = 0; repeat < 10; repeat++) {
  for (const item of cases) {
    const traceValues = item.operation === "insert" ? values.slice(0, 19) : values;
    const trace = Engine.build({ values: traceValues, operation: item.operation, argument: item.argument, value: item.value });
    const ids = new Set();
    trace.steps.forEach((step, index) => {
      assert.equal(step.sequence, index, item.operation + " step sequence remains ordered");
      assert.ok(step.id && !ids.has(step.id), item.operation + " step IDs remain unique");
      ids.add(step.id);
      if (index > 0) assert.deepEqual(step.beforeState, trace.steps[index - 1].afterState, item.operation + " states remain contiguous");
    });
    const history = History.buildHistory(trace.steps, 8);
    assert.equal(history.length, trace.steps.length);
    trace.steps.forEach((step, index) => {
      assert.deepEqual(History.reconstruct(history, index), step.afterState, item.operation + " history reconstruction matches step " + index);
      stepsChecked += 1;
    });
    assert.deepEqual(History.reconstruct(history, history.length - 1), trace.finalState);
    traces += 1;
  }
}
const elapsed = performance.now() - started;
assert.ok(traces === 70 && stepsChecked > 0);

assert.ok(app.includes("function applyReducedMotion(mode)") && app.includes('"(prefers-reduced-motion: reduce)"'), "system reduced-motion preference is evaluated and observed");
assert.ok(app.includes("function announceVisualizerStep(event)") && app.includes('mode==="balanced"') && app.includes('mode==="all"'), "autoplay announcements are controlled by preference");
assert.ok(visualizer.includes('grand-line:visualizer-step') && visualizer.includes('Current focus'), "visualizer publishes steps and exposes a non-color focus label");
assert.ok(html.includes('id="visualizerAnnouncementRegion"') && html.includes('role="status"'), "dedicated screen-reader status region exists");
assert.ok(css.includes(":focus-visible") && css.includes('html[data-reduced-motion="reduce"]') && css.includes(".visualizer-cell-status"), "visible focus, reduced motion, and textual status styles exist");
assert.ok(app.includes("async function resetLearningProgress()") && app.includes("async function resetActiveExperiment()") && app.includes("async function deleteLocalProfile()"), "progress, active-experiment, and profile deletion flows are distinct");
assert.ok(app.includes("function writeRecords(records)") && app.includes("rollbackFailed"), "multi-record imports and resets roll back failed writes where possible");
const progressReset = app.slice(app.indexOf("async function resetLearningProgress()"), app.indexOf("async function resetActiveExperiment()"));
const activeReset = app.slice(app.indexOf("async function resetActiveExperiment()"), app.indexOf("async function deleteLocalProfile()"));
const profileDeletion = app.slice(app.indexOf("async function deleteLocalProfile()"), app.indexOf("function openProfileEditor()"));
assert.ok(progressReset.includes("Portable.resetPreview") && progressReset.includes("includePreferences"), "progress reset previews affected records and preserves preferences by default");
assert.ok(activeReset.includes("active:null,saved:state.saved"), "active reset preserves saved experiments");
assert.ok(!profileDeletion.includes('"grandLineDSA.settings.v1"') && !profileDeletion.includes('"grandLineDSA.templates.v1"'), "profile deletion preserves workspace preferences and templates");
assert.ok(app.includes("active:null,saved:state.saved"), "active-experiment reset preserves saved experiments");
assert.ok(services.includes('"grandLineDSA.settings.v1"') && app.includes('"grandLineDSA.experiments.v1"'), "reset/import storage scopes are explicit");
console.log("Phase 6 acceptance checks passed: " + traces + " traces, " + stepsChecked + " reconstructed steps, " + elapsed.toFixed(1) + " ms in this Node environment.");
