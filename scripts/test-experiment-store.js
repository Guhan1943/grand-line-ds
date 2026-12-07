"use strict";
const assert = require("node:assert/strict");
const Store = require("../src/experiments/experiment-store.js");

const empty = Store.emptyState();
assert.equal(empty.schemaVersion, 1);
assert.equal(empty.active, null);
assert.deepEqual(empty.saved, []);
assert.equal(Object.prototype.hasOwnProperty.call(empty, "templates"), false, "Templates use an independent storage model.");

const first = Store.createExperiment({
  id: "exp-1",
  operation: "traverse",
  inputs: { values: "1, 2, 3", argument: "", value: "" },
  builtInputs: { values: "1, 2, 3", argument: "", value: "" },
  cursor: 2,
  stepId: "traverse:2"
}, 1000);
let state = Store.startNew(empty, first, 1000);
assert.equal(state.active.id, "exp-1");
assert.equal(state.active.status, "active");
assert.equal(state.active.builtInputs.values, "1, 2, 3");

const second = Store.createExperiment({
  id: "exp-2",
  operation: "binarySearch",
  inputs: { values: "1, 3, 5", argument: "3", value: "" }
}, 2000);
state = Store.startNew(state, second, 2000);
assert.equal(state.active.id, "exp-2");
assert.equal(state.saved.length, 1);
assert.equal(state.saved[0].id, "exp-1");
assert.equal(state.saved[0].status, "paused");
assert.equal(state.saved[0].cursor, 2);
assert.equal(state.saved[0].stepId, "traverse:2");

state = Store.restoreSaved(state, "exp-1", 3000);
assert.equal(state.active.id, "exp-1");
assert.equal(state.active.status, "active");
assert.equal(state.saved.length, 1);
assert.equal(state.saved[0].id, "exp-2");

state = Store.saveActive(state, { inputs: { values: "1, 2, 3, 4", argument: "", value: "" }, cursor: 3, status: "completed" }, 3500);
assert.equal(state.active.inputs.values, "1, 2, 3, 4");
assert.equal(state.active.status, "completed");
assert.equal(state.active.cursor, 3);

state = Store.closeActive(state, 4000);
assert.equal(state.active, null);
assert.equal(state.saved[0].status, "completed");
state = Store.archiveExperiment(state, "exp-1", 5000);
assert.equal(state.saved.find(item => item.id === "exp-1").status, "archived");
assert.equal(state.saved.find(item => item.id === "exp-1").archivedFrom, "completed");
state = Store.restoreSaved(state, "exp-1", 6000);
assert.equal(state.active.id, "exp-1");
assert.equal(state.active.status, "completed");

const swapped = Store.restoreSaved(state, "exp-2", 7000);
assert.equal(swapped.active.id, "exp-2");
assert.equal(swapped.saved[0].id, "exp-1");
assert.equal(swapped.saved[0].status, "completed");

let quota = Store.emptyState();
for (let index = 0; index < Store.MAX_SAVED_EXPERIMENTS; index += 1) {
  quota.saved.push(Object.assign(Store.createExperiment({
    id: "saved-" + index,
    operation: "traverse",
    inputs: { values: "1", argument: "", value: "" }
  }, 8000 + index), { status: index === 0 ? "archived" : "paused", archivedFrom: "paused" }));
}
quota.active = Store.createExperiment({
  id: "quota-active",
  operation: "access",
  inputs: { values: "1", argument: "0", value: "" }
}, 9000);
assert.throws(() => Store.startNew(quota, Store.createExperiment({
  id: "quota-new",
  operation: "insert",
  inputs: { values: "1", argument: "1", value: "2" }
}, 10000), 10000), /20 saved experiments/);
assert.throws(() => Store.closeActive(quota, 10000), /20 saved experiments/);
assert.equal(quota.active.id, "quota-active", "A quota failure must not discard the active experiment.");
assert.equal(quota.saved.length, 20, "Archived records count toward the saved limit.");
const quotaSwap = Store.restoreSaved(quota, "saved-0", 11000);
assert.equal(quotaSwap.saved.length, 20, "Restoring one of 20 saved sessions swaps the previous active session into the freed slot.");
assert.equal(quotaSwap.active.id, "saved-0");

assert.equal(Store.normalizeState({ schemaVersion: 99, active: null, saved: [] }).ok, false);
const migrated = Store.normalizeState({ schemaVersion: 0, active: first, saved: [] });
assert.equal(migrated.ok, true);
assert.equal(migrated.migrated, true);
assert.equal(migrated.state.schemaVersion, 1);
assert.equal(Store.normalizeTemplateCollection({ schemaVersion: 0, templates: [] }).migrated, true);
assert.equal(Store.normalizeState({ schemaVersion: 1, active: null, saved: "invalid" }).ok, false);
assert.equal(Store.normalizeState({ schemaVersion: 1, active: null, saved: [null] }).ok, false);
assert.equal(Store.normalizeTemplateCollection({ schemaVersion: 1, templates: [null] }).ok, false);

const template = Store.createTemplate({
  id: "tpl-1",
  name: "Binary Search Example",
  description: "Ascending values",
  operation: "binarySearch",
  inputs: { values: "1, 3, 5", argument: "3", value: "" }
}, 11000);
let customTemplates = [template];
customTemplates = Store.renameTemplate(customTemplates, "tpl-1", "Binary Search Basics", 12000);
assert.equal(customTemplates[0].name, "Binary Search Basics");
customTemplates = Store.updateTemplate(customTemplates, "tpl-1", {
  inputs: { values: "2, 4, 6", argument: "4", value: "" },
  description: "Edited values"
}, 13000);
assert.equal(customTemplates[0].inputs.values, "2, 4, 6");
const exported = Store.exportTemplates(customTemplates);
const parsed = Store.parseTemplateImport(JSON.stringify(exported));
assert.equal(parsed.ok, true);
assert.equal(parsed.templates.length, 1);
const merged = Store.mergeTemplates(customTemplates, parsed.templates, ["Binary Search Basics"], 14000);
assert.equal(merged.length, 2);
assert.equal(merged[1].name, "Binary Search Basics (2)");
assert.equal(merged[1].createdAt, template.createdAt, "Import retains original custom template creation metadata.");
assert.notEqual(merged[1].id, merged[0].id);
assert.equal(Store.parseTemplateImport("{").ok, false);
assert.equal(Store.parseTemplateImport(JSON.stringify({ format: "wrong", schemaVersion: 1, templates: [] })).ok, false);
assert.equal(Store.parseTemplateImport(JSON.stringify({
  format: "grand-line-dsa-templates",
  schemaVersion: 1,
  templates: [{ id: "bad-binary", name: "Unsorted", operation: "binarySearch", inputs: { values: "3, 1, 2", argument: "1", value: "" } }]
})).ok, false, "Operation-specific validation rejects unsorted binary-search templates.");
assert.equal(Store.parseTemplateImport(JSON.stringify({
  format: "grand-line-dsa-templates",
  schemaVersion: 1,
  templates: [{ id: "bad-metadata", name: "Bad difficulty", operation: "traverse", inputs: { values: "1, 2", argument: "", value: "" }, difficulty: "expert" }]
})).ok, false, "Unsupported template metadata is rejected rather than silently defaulted.");
assert.equal(Store.parseTemplateImport(JSON.stringify({
  format: "grand-line-dsa-templates",
  schemaVersion: 1,
  templates: [template, { name: "Invalid", operation: "not-an-operation", inputs: {} }]
})).ok, false, "Invalid imports are rejected as a whole.");
assert.equal(Store.deleteTemplate(customTemplates, "tpl-1").length, 0);

console.log("Experiment store tests passed: lifecycle, 20-item quota, archived quota accounting, session data, independent schemas, template CRUD, and atomic import validation.");
