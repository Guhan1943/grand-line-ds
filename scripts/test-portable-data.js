"use strict";
const assert = require("node:assert/strict");
const Store = require("../src/experiments/experiment-store.js");
const Portable = require("../src/workspace/portable-data.js");
const now = 1700000000000;
function progress() {
  return {
    schemaVersion: 1, current: "1.1",
    sections: { "1.1": "studied", "1.2": "mastered" },
    challenges: {
      "array-traverse-beginner": {
        status: "completed", attempts: [
          { id: "attempt-1", at: now, correct: true, hintsUsed: 3, difficulty: "beginner", answer: "visited" }
        ], hintsUsed: 3, correctCount: 1, lastAttemptAt: now
      }
    },
    operations: { traverse: { explored: true, completedAt: now } },
    recentActivity: [{ type: "operation-explored", operation: "traverse", at: now }],
    updatedAt: now
  };
}
function settings(theme) {
  return {
    schemaVersion: 1,
    appearance: { theme: theme || "dark" },
    playback: { speed: "1x", detailMode: "detailed" },
    accessibility: { reducedMotion: "system", keyboardShortcuts: true, announcements: "balanced" },
    notifications: { errors: true, "save-failures": true, "experiment-activity": true, "challenge-completions": true, "progress-milestones": true, "save-notifications": true }
  };
}
function profile(name) {
  return { schemaVersion: 1, displayName: name || "Learner", avatarType: "initials", avatarPreset: "compass", avatarUpdatedAt: 0, createdAt: now, updatedAt: now };
}
function backup(overrides) {
  const p = progress();
  return Object.assign({
    format: Portable.FORMAT, schemaVersion: 1, exportedAt: new Date(now).toISOString(),
    profile: profile("Roronoa"), settings: settings(),
    learningProgress: p, bookProgress: { current: p.current, statuses: Object.assign({}, p.sections) },
    experiments: Store.emptyState(), templates: { schemaVersion: 1, templates: [] }
  }, overrides || {});
}
const valid = Portable.validateBackup(backup());
assert.equal(valid.ok, true);
assert.equal(Portable.validateBackup(Object.assign(backup(), { format: "grand-line-dsa-local-backup" })).ok, true, "previous Phase 5 backup format remains importable");
assert.equal(Portable.validateBackup(Object.assign(backup(), { format: "grand-line-dsa-local-backup" })).ok, true, "previous Phase 5 backup format remains importable");
const withActive = Store.emptyState();
withActive.active = Store.createExperiment({ operation: "traverse", inputs: { values: "1, 2", argument: "", value: "" } }, now);
const noActiveBackup = Portable.createBackup({
  profile: profile(), settings: settings(), learningProgress: progress(),
  experiments: withActive, templates: { schemaVersion: 1, templates: [] }
}, false);
assert.equal(noActiveBackup.experiments.active, null);
const activeBackup = Portable.createBackup({
  profile: profile(), settings: settings(), learningProgress: progress(),
  experiments: withActive, templates: { schemaVersion: 1, templates: [] }
}, true);
assert.equal(activeBackup.experiments.active.status, "paused");
assert.equal(Portable.validateBackup(activeBackup).ok, true);
assert.equal(Portable.validateBackup(Object.assign(backup(), { unexpected: "browser data" })).ok, false);
assert.equal(Portable.validateBackup(Object.assign(backup(), { schemaVersion: 99 })).ok, false);
assert.equal(Portable.validateBackup(Object.assign(backup(), { learningProgress: { schemaVersion: 1 } })).ok, false);
const invalidCounter = progress(); invalidCounter.challenges["array-traverse-beginner"].hintsUsed = -1;
assert.equal(Portable.validateBackup(Object.assign(backup(), { learningProgress: invalidCounter })).ok, false, "negative aggregate counters are rejected");
assert.equal(Portable.validateBackup(Object.assign(backup(), { bookProgress: { current: "1.1", statuses: {} } })).ok, false);
assert.equal(Portable.validateBackup(Object.assign(backup(), { settings: Object.assign(settings(), { notifications: Object.assign(settings().notifications, { errors: false }) }) })).ok, false);
assert.equal(Portable.validateBackup(Object.assign(backup(), { experiments: { schemaVersion: 1, active: null, saved: [ { id: "bad" } ] } })).ok, false);
assert.equal(Portable.validateBackup(Object.assign(backup(), { templates: { schemaVersion: 1, templates: [{ id: "bad" }] } })).ok, false);

const incoming = progress();
incoming.sections["1.1"] = "mastered";
incoming.challenges["array-traverse-beginner"].status = "mastered";
incoming.challenges["array-traverse-beginner"].attempts.push({ id: "attempt-2", at: now + 1, correct: true, hintsUsed: 0, difficulty: "beginner", answer: "visited" });
incoming.challenges["array-traverse-beginner"].hintsUsed = 3;
incoming.challenges["array-traverse-beginner"].correctCount = 2;
incoming.operations.access = { explored: true, completedAt: now + 1 };
incoming.recentActivity.push({ type: "operation-explored", operation: "access", at: now + 1 });
const mergedProgress = Portable.mergeProgress(progress(), incoming, now + 2);
assert.equal(mergedProgress.sections["1.1"], "mastered");
assert.equal(mergedProgress.challenges["array-traverse-beginner"].attempts.length, 2);
assert.equal(mergedProgress.challenges["array-traverse-beginner"].status, "mastered");
assert.equal(mergedProgress.operations.access.explored, true);
assert.equal(mergedProgress.recentActivity.length, 2);

const activeLocal = Store.emptyState();
const activeIncoming = Store.emptyState();
activeIncoming.active = Store.createExperiment({ name: "Shared experiment", operation: "access", inputs: { values: "4, 8", argument: "1", value: "" } }, now + 3);
const mergedExperiments = Portable.mergeExperiments(activeLocal, activeIncoming, "merge", now + 4);
assert.equal(mergedExperiments.active.status, "paused");
const secondActive = Store.emptyState();
secondActive.active = Store.createExperiment({ name: "Shared experiment", operation: "traverse", inputs: { values: "3", argument: "", value: "" } }, now + 5);
const twoSides = Portable.mergeExperiments(secondActive, activeIncoming, "merge", now + 6);
assert.equal(twoSides.active.id, secondActive.active.id);
assert.equal(twoSides.saved.length, 1);
assert.equal(twoSides.saved[0].status, "paused");
assert.notEqual(twoSides.saved[0].id, secondActive.active.id);
assert.equal(twoSides.saved[0].name, "Shared experiment (2)");

const local = {
  profile: profile("Local"), settings: settings("light"), learningProgress: progress(),
  experiments: Store.emptyState(), templates: { schemaVersion: 1, templates: [] },
  builtInTemplateNames: ["Array traversal · small"]
};
const importedTemplate = Store.createTemplate({
  name: "Array traversal · small", operation: "traverse",
  inputs: { values: "2, 4", argument: "", value: "" }
}, now + 7);
const incomingBackup = backup({
  templates: { schemaVersion: 1, templates: [importedTemplate] },
  experiments: activeIncoming
});
const mergePlan = Portable.planImport(local, incomingBackup, "merge", now + 8);
assert.equal(mergePlan.ok, true, mergePlan.error);
assert.equal(mergePlan.data.profile.displayName, "Local");
assert.equal(mergePlan.data.settings.appearance.theme, "dark");
assert.equal(mergePlan.data.templates.templates[0].name, "Array traversal · small (2)");
assert.equal(mergePlan.data.experiments.active.status, "paused");
const replacePlan = Portable.planImport(local, incomingBackup, "replace", now + 9);
assert.equal(replacePlan.ok, true, replacePlan.error);
assert.equal(replacePlan.data.profile.displayName, "Roronoa");
assert.equal(replacePlan.data.settings.appearance.theme, "dark");
const customProfileBackup = backup({ profile: Object.assign(profile("Custom"), { avatarType: "custom" }) });
const customPlan = Portable.planImport(local, customProfileBackup, "replace", now + 10);
assert.equal(customPlan.ok, true);
assert.equal(customPlan.avatarFallback, true);
assert.equal(customPlan.data.profile.avatarType, "initials");
assert.equal(Portable.resetPreview(progress()).attempts, 1);
assert.equal(Portable.resetPreview(progress()).lessonStatuses.studied, 1);
assert.equal(Portable.emptyProgress().schemaVersion, 1);
const fullLocal = Store.emptyState();
fullLocal.active = Store.createExperiment({ name: "Local active", operation: "traverse", inputs: { values: "1", argument: "", value: "" } }, now + 11);
fullLocal.saved = Array.from({ length: 20 }, (_, index) => {
  const item = Store.createExperiment({ name: "Saved " + index, operation: "traverse", inputs: { values: "1", argument: "", value: "" } }, now + 12 + index);
  item.status = "paused";
  return item;
});
assert.throws(() => Portable.mergeExperiments(fullLocal, activeIncoming, "merge", now + 40), /20 saved-experiment limit/);
console.log("Phase 6 portable-data tests passed.");
