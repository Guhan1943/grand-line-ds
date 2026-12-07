"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function read(file) {
  return fs.readFileSync(path.join(__dirname, "..", file), "utf8");
}
const html = read("index.html");
const bookRenderer = read("src/learning/book-renderer.js");
const workspace = read("src/experiments/workspace-experiments.js");
const visualizer = read("src/visualizer/array-visualizer.js");
const store = read("src/experiments/experiment-store.js");
const packageJson = JSON.parse(read("package.json"));

assert.ok(html.includes('id="experimentsWorkspace"'));
assert.ok(html.includes('id="templatesWorkspace"'));
assert.ok(html.indexOf('src="./src/experiments/experiment-store.js"') < html.indexOf('src="./src/experiments/workspace-experiments.js"'));
assert.ok(html.indexOf('src="./src/experiments/workspace-experiments.js"') < html.indexOf('src="./src/visualizer/visualizer.js'));
assert.ok(bookRenderer.includes('grandLineDSA.bookProgress.v1'), "The existing learning progress key must remain intact.");
assert.ok(workspace.includes('let pendingSave = false;'), "Experiment navigation guard needs an initialized pending-save flag.");

[
  "grandLineDSA.experiments.v1",
  "grandLineDSA.templates.v1",
  "grand-line:restore-experiment",
  "grand-line:experiment-closed",
  "MAX_SAVED_EXPERIMENTS",
  "beforeunload",
  "pagehide",
  "Save failed",
  "retrySave",
  "parseTemplateImport",
  "mergeTemplates",
  "archiveExperiment",
  "restoreSaved"
].forEach(token => assert.ok(workspace.includes(token), "Missing experiment integration contract: " + token));

[
  "vizSessionName",
  "vizSavedSessions",
  "vizNewExperiment",
  "vizSaveTemplate",
  "builtInputs",
  "stepId",
  "grand-line:restore-experiment",
  "grand-line:experiment-closed",
  "saveSession(false,false)"
].forEach(token => assert.ok(visualizer.includes(token), "Missing visualizer session contract: " + token));

const restoreStart = visualizer.indexOf("function restoreSession(session)");
const restoreEnd = visualizer.indexOf('window.addEventListener("grand-line:restore-experiment"', restoreStart);
assert.ok(restoreStart >= 0 && restoreEnd > restoreStart);
assert.ok(!visualizer.slice(restoreStart, restoreEnd).includes("play()"), "Restored sessions must never autoplay.");

assert.ok(store.includes("schemaVersion"));
assert.ok(store.includes("function normalizeState"));
assert.ok(store.includes("function normalizeTemplateCollection"));
assert.ok(store.includes("function parseTemplateImport"));
assert.ok(store.includes("function mergeTemplates"));
assert.ok(!store.includes("executionTrace"), "Templates must store inputs, not generated execution traces.");
assert.ok(packageJson.scripts["test:experiments"]);

console.log("Experiment integration contract passed: independent storage, load order, lifecycle wiring, paused restoration, retry/warning hooks, and template portability.");
