"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function read(file) {
  return fs.readFileSync(path.join(__dirname, "..", file), "utf8");
}
const html = read("index.html");
const workspace = read("workspace-experiments.js");
const visualizer = read("array-visualizer.js");
const store = read("experiment-store.js");
const packageJson = JSON.parse(read("package.json"));

assert.ok(html.includes('id="experimentsWorkspace"'));
assert.ok(html.includes('id="templatesWorkspace"'));
assert.ok(html.indexOf('src="./experiment-store.js"') < html.indexOf('src="./workspace-experiments.js"'));
assert.ok(html.indexOf('src="./workspace-experiments.js"') < html.indexOf('src="./visualizer.js"'));
assert.ok(html.includes('grandLineDSA.bookProgress.v1'), "The existing learning progress key must remain intact.");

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
