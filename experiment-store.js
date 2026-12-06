(function (global) {
  "use strict";

  const VERSION = 1;
  const MAX_SAVED_EXPERIMENTS = 20;
  const OPERATIONS = ["traverse", "access", "update", "linearSearch", "binarySearch", "insert", "delete"];
  const SPEEDS = ["auto", "0.5", "1", "2"];
  const STATUSES = ["active", "paused", "completed", "archived"];
  const TEMPLATE_CATEGORIES = ["recommended", "edge-case", "custom"];
  let sequence = 0;

  function clone(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }
  function makeId(prefix, now) {
    sequence += 1;
    return prefix + "-" + Number(now || Date.now()).toString(36) + "-" + sequence.toString(36);
  }
  function emptyState() {
    return { schemaVersion: VERSION, active: null, saved: [] };
  }
  function validInputs(inputs) {
    return Boolean(inputs && typeof inputs === "object" &&
      typeof inputs.values === "string" &&
      typeof inputs.argument === "string" &&
      typeof inputs.value === "string" &&
      inputs.values.length <= 160 &&
      inputs.argument.length <= 32 &&
      inputs.value.length <= 32);
  }
  function normalizeExperiment(raw) {
    if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || !raw.id ||
        typeof raw.name !== "string" || !raw.name.trim() ||
        raw.structure !== "Array" || !OPERATIONS.includes(raw.operation) ||
        !validInputs(raw.inputs) || (raw.builtInputs != null && !validInputs(raw.builtInputs)) || !STATUSES.includes(raw.status)) return null;
    const cursor = Number.isInteger(raw.cursor) && raw.cursor >= 0 ? raw.cursor : 0;
    const speed = SPEEDS.includes(String(raw.speed)) ? String(raw.speed) : "auto";
    const detailMode = raw.detailMode === "detailed" ? "detailed" : "standard";
    return {
      schemaVersion: VERSION,
      id: raw.id,
      name: raw.name.trim().slice(0, 80),
      structure: "Array",
      operation: raw.operation,
      inputs: { values: raw.inputs.values, argument: raw.inputs.argument, value: raw.inputs.value },
      builtInputs: raw.builtInputs ? { values: raw.builtInputs.values, argument: raw.builtInputs.argument, value: raw.builtInputs.value } : null,
      cursor: cursor,
      stepId: typeof raw.stepId === "string" ? raw.stepId.slice(0, 160) : null,
      status: raw.status,
      archivedFrom: raw.status === "archived" && (raw.archivedFrom === "completed" ? "completed" : "paused"),
      detailMode: detailMode,
      speed: speed,
      inspectorOpen: raw.inspectorOpen !== false,
      createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now(),
      updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : Date.now(),
      lastOpenedAt: Number.isFinite(raw.lastOpenedAt) ? raw.lastOpenedAt : null
    };
  }
  function validTemplateContent(operation, inputs) {
    const raw = inputs.values;
    let values;
    if (!raw.trim()) values = [];
    else {
      const parts = raw.split(",");
      if (parts.some(part => !part.trim() || !/^[-+]?\d+$/.test(part.trim()))) return false;
      values = parts.map(part => Number(part.trim()));
      if (values.some(value => !Number.isSafeInteger(value))) return false;
    }
    if (values.length > 20) return false;
    const needsIndex = ["access", "update", "insert", "delete"].includes(operation);
    const needsTarget = operation === "linearSearch" || operation === "binarySearch";
    const argument = inputs.argument.trim() === "" ? null : Number(inputs.argument);
    if ((needsIndex || needsTarget) && (argument === null || !/^[-+]?\d+$/.test(inputs.argument.trim()) || !Number.isSafeInteger(argument))) return false;
    if (!needsIndex && !needsTarget && inputs.argument.trim() !== "" && (!/^[-+]?\d+$/.test(inputs.argument.trim()) || !Number.isSafeInteger(argument))) return false;
    if (needsIndex) {
      const upper = operation === "insert" ? values.length : values.length - 1;
      if (argument < 0 || argument > upper) return false;
    }
    if (operation === "insert" && values.length >= 20) return false;
    if (operation === "update" || operation === "insert") {
      if (!/^[-+]?\d+$/.test(inputs.value.trim()) || !Number.isSafeInteger(Number(inputs.value))) return false;
    }
    if (operation === "binarySearch") {
      for (let index = 1; index < values.length; index++) if (values[index - 1] > values[index]) return false;
    }
    return true;
  }
  function normalizeTemplate(raw) {
    const allowedDifficulties = ["beginner", "intermediate", "interview", "all"];
    if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || !raw.id ||
        typeof raw.name !== "string" || !raw.name.trim() || raw.name.trim().length > 80 ||
        (raw.schemaVersion != null && raw.schemaVersion !== VERSION) ||
        (raw.description != null && (typeof raw.description !== "string" || raw.description.length > 240)) ||
        (raw.category != null && !TEMPLATE_CATEGORIES.includes(raw.category)) ||
        (raw.difficulty != null && !allowedDifficulties.includes(raw.difficulty)) ||
        (raw.createdAt != null && !Number.isFinite(raw.createdAt)) ||
        (raw.updatedAt != null && !Number.isFinite(raw.updatedAt)) ||
        !OPERATIONS.includes(raw.operation) || !validInputs(raw.inputs) || !validTemplateContent(raw.operation, raw.inputs)) return null;
    return {
      schemaVersion: VERSION,
      id: raw.id,
      name: raw.name.trim(),
      description: typeof raw.description === "string" ? raw.description : "",
      structure: "Array",
      operation: raw.operation,
      inputs: { values: raw.inputs.values, argument: raw.inputs.argument, value: raw.inputs.value },
      category: TEMPLATE_CATEGORIES.includes(raw.category) ? raw.category : "custom",
      difficulty: allowedDifficulties.includes(raw.difficulty) ? raw.difficulty : "all",
      createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now(),
      updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : Date.now()
    };
  }
  function normalizeState(raw) {
    if (raw == null) return { ok: true, state: emptyState(), migrated: false };
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return { ok: false, error: "Experiment data must be a JSON object." };
    }
    if (raw.schemaVersion !== VERSION && raw.schemaVersion !== 0) {
      return { ok: false, error: "This experiment data version is not supported. Existing data was left unchanged." };
    }
    if (raw.active != null && (!normalizeExperiment(raw.active) || raw.active.status === "archived")) {
      return { ok: false, error: "The active experiment is invalid. Existing data was left unchanged." };
    }
    if (!Array.isArray(raw.saved) || raw.saved.length > MAX_SAVED_EXPERIMENTS) {
      return { ok: false, error: "The saved experiment list is invalid or exceeds the 20-item limit." };
    }
    const active = raw.active == null ? null : normalizeExperiment(raw.active);
    const saved = raw.saved.map(normalizeExperiment);
    if (saved.some(item => !item || item.status === "active")) {
      return { ok: false, error: "Some saved experiment records are invalid. Existing data was left unchanged." };
    }
    const ids = new Set();
    for (const item of [active].concat(saved).filter(Boolean)) {
      if (ids.has(item.id)) return { ok: false, error: "Duplicate experiment IDs were found. Existing data was left unchanged." };
      ids.add(item.id);
    }
    return { ok: true, state: { schemaVersion: VERSION, active: active, saved: saved }, migrated: raw.schemaVersion === 0 };
  }
  function normalizeTemplateCollection(raw) {
    if (raw == null) return { ok: true, templates: [] };
    if (!raw || typeof raw !== "object" || (raw.schemaVersion !== VERSION && raw.schemaVersion !== 0) || !Array.isArray(raw.templates)) {
      return { ok: false, error: "The template library version or structure is not supported. Existing templates were left unchanged." };
    }
    if (raw.templates.length > 500) return { ok: false, error: "The template library exceeds the supported size." };
    const templates = raw.templates.map(normalizeTemplate);
    if (templates.some(item => !item)) return { ok: false, error: "Some custom templates are invalid. Existing templates were left unchanged." };
    const ids = new Set();
    for (const item of templates) {
      if (ids.has(item.id)) return { ok: false, error: "Duplicate template IDs were found. Existing templates were left unchanged." };
      ids.add(item.id);
    }
    return { ok: true, templates: templates, migrated: raw.schemaVersion === 0 };
  }
  function createExperiment(config, now) {
    const time = Number.isFinite(now) ? now : Date.now();
    const operation = OPERATIONS.includes(config && config.operation) ? config.operation : "traverse";
    const inputs = validInputs(config && config.inputs) ? config.inputs : { values: "12, 7, 19, 4, 15", argument: "", value: "" };
    return normalizeExperiment({
      id: config && config.id || makeId("experiment", time),
      name: config && config.name || ("Array " + operation + " · " + new Date(time).toLocaleDateString()),
      structure: "Array",
      operation: operation,
      inputs: inputs,
      builtInputs: config && config.builtInputs || null,
      cursor: config && Number.isInteger(config.cursor) ? config.cursor : 0,
      stepId: config && config.stepId || null,
      status: "active",
      detailMode: config && config.detailMode,
      speed: config && config.speed,
      inspectorOpen: !config || config.inspectorOpen !== false,
      createdAt: time,
      updatedAt: time,
      lastOpenedAt: time
    });
  }
  function copyState(state) {
    const result = normalizeState(state);
    if (!result.ok) throw new Error(result.error);
    return result.state;
  }
  function saveActive(state, patch, now) {
    const next = copyState(state);
    if (!next.active) return next;
    const merged = Object.assign({}, next.active, clone(patch || {}), { updatedAt: Number.isFinite(now) ? now : Date.now() });
    const normalized = normalizeExperiment(merged);
    if (!normalized) throw new Error("The active experiment update is invalid.");
    next.active = normalized;
    return next;
  }
  function startNew(state, experiment, now) {
    const next = copyState(state);
    if (next.active) {
      if (next.saved.length >= MAX_SAVED_EXPERIMENTS) {
        throw new Error("You have 20 saved experiments, including archived ones. Delete an experiment before starting another; nothing was removed.");
      }
      const previous = Object.assign({}, next.active, {
        status: next.active.status === "completed" ? "completed" : "paused",
        updatedAt: Number.isFinite(now) ? now : Date.now()
      });
      next.saved.unshift(normalizeExperiment(previous));
    }
    const active = normalizeExperiment(Object.assign({}, experiment, { status: "active" }));
    if (!active) throw new Error("The new experiment is invalid.");
    next.active = active;
    return next;
  }
  function closeActive(state, now) {
    const next = copyState(state);
    if (!next.active) return next;
    if (next.saved.length >= MAX_SAVED_EXPERIMENTS) {
      throw new Error("You have 20 saved experiments, including archived ones. Delete one before closing this active experiment; your active work remains open.");
    }
    const item = Object.assign({}, next.active, {
      status: next.active.status === "completed" ? "completed" : "paused",
      updatedAt: Number.isFinite(now) ? now : Date.now()
    });
    next.saved.unshift(normalizeExperiment(item));
    next.active = null;
    return next;
  }
  function restoreSaved(state, id, now) {
    const next = copyState(state);
    const index = next.saved.findIndex(item => item.id === id);
    if (index < 0) throw new Error("That saved experiment could not be found.");
    const selected = next.saved.splice(index, 1)[0];
    if (next.active) {
      next.saved.unshift(normalizeExperiment(Object.assign({}, next.active, {
        status: next.active.status === "completed" ? "completed" : "paused",
        updatedAt: Number.isFinite(now) ? now : Date.now()
      })));
    }
    selected.status = selected.status === "archived" ? (selected.archivedFrom || "paused") : selected.status;
    selected.status = selected.status === "completed" ? "completed" : "active";
    selected.lastOpenedAt = Number.isFinite(now) ? now : Date.now();
    selected.updatedAt = selected.lastOpenedAt;
    next.active = normalizeExperiment(selected);
    return next;
  }
  function archiveExperiment(state, id, now) {
    const next = copyState(state);
    const item = next.saved.find(record => record.id === id);
    if (!item) throw new Error("Only a saved experiment can be archived.");
    if (item.status !== "archived") item.archivedFrom = item.status === "completed" ? "completed" : "paused";
    item.status = "archived";
    item.updatedAt = Number.isFinite(now) ? now : Date.now();
    return next;
  }
  function renameExperiment(state, id, name, now) {
    const next = copyState(state);
    const clean = String(name || "").trim();
    if (!clean || clean.length > 80) throw new Error("Experiment names must contain 1–80 characters.");
    const item = next.active && next.active.id === id ? next.active : next.saved.find(record => record.id === id);
    if (!item) throw new Error("Experiment not found.");
    item.name = clean;
    item.updatedAt = Number.isFinite(now) ? now : Date.now();
    return next;
  }
  function deleteExperiment(state, id) {
    const next = copyState(state);
    next.saved = next.saved.filter(item => item.id !== id);
    return next;
  }
  function uniqueName(name, usedNames) {
    const base = String(name || "Imported template").trim().slice(0, 80) || "Imported template";
    const used = new Set(usedNames.map(item => item.toLocaleLowerCase()));
    if (!used.has(base.toLocaleLowerCase())) return base;
    let index = 2;
    let candidate = base + " (" + index + ")";
    while (used.has(candidate.toLocaleLowerCase())) {
      index += 1;
      candidate = base + " (" + index + ")";
    }
    return candidate;
  }
  function createTemplate(input, now) {
    const time = Number.isFinite(now) ? now : Date.now();
    const template = normalizeTemplate(Object.assign({}, input, {
      id: input && input.id || makeId("template", time),
      category: "custom",
      createdAt: time,
      updatedAt: time
    }));
    if (!template) throw new Error("Template requires a name, valid Array operation, and valid input fields.");
    return template;
  }
  function renameTemplate(templates, id, name, now) {
    const list = clone(templates);
    const item = list.find(record => record.id === id);
    const clean = String(name || "").trim();
    if (!item || !clean || clean.length > 80) throw new Error("Template name must contain 1–80 characters.");
    item.name = clean;
    item.updatedAt = Number.isFinite(now) ? now : Date.now();
    return list;
  }
  function updateTemplate(templates, id, patch, now) {
    const list = clone(templates);
    const index = list.findIndex(record => record.id === id);
    if (index < 0) throw new Error("Template not found.");
    const updated = normalizeTemplate(Object.assign({}, list[index], clone(patch || {}), { updatedAt: Number.isFinite(now) ? now : Date.now() }));
    if (!updated) throw new Error("The template changes are invalid.");
    list[index] = updated;
    return list;
  }
  function deleteTemplate(templates, id) {
    return clone(templates).filter(item => item.id !== id);
  }
  function exportTemplates(templates) {
    return {
      format: "grand-line-dsa-templates",
      schemaVersion: VERSION,
      exportedAt: new Date().toISOString(),
      templates: clone(templates)
    };
  }
  function parseTemplateImport(text) {
    let parsed;
    try { parsed = typeof text === "string" ? JSON.parse(text) : text; }
    catch (error) { return { ok: false, error: "The selected file is not valid JSON." }; }
    if (!parsed || parsed.format !== "grand-line-dsa-templates" || parsed.schemaVersion !== VERSION || !Array.isArray(parsed.templates)) {
      return { ok: false, error: "Unsupported template file or schema version. No templates were imported." };
    }
    if (parsed.templates.length > 100) return { ok: false, error: "A template file may contain at most 100 templates." };
    const templates = parsed.templates.map(normalizeTemplate);
    if (templates.some(item => !item)) return { ok: false, error: "The file contains an invalid template. No templates were imported." };
    return { ok: true, templates: templates };
  }
  function mergeTemplates(existing, incoming, builtInNames, now) {
    const result = clone(existing);
    if (result.length + incoming.length > 500) throw new Error("The custom template library is limited to 500 items. No templates were imported.");
    const names = (builtInNames || []).concat(result.map(item => item.name));
    const time = Number.isFinite(now) ? now : Date.now();
    incoming.forEach(function (source, index) {
      const item = normalizeTemplate(Object.assign({}, source, {
        id: makeId("template-import", time + index),
        name: uniqueName(source.name, names),
        category: "custom"
      }));
      if (!item) throw new Error("Template import validation failed. No changes were applied.");
      names.push(item.name);
      result.push(item);
    });
    return result;
  }

  const api = {
    VERSION: VERSION,
    MAX_SAVED_EXPERIMENTS: MAX_SAVED_EXPERIMENTS,
    OPERATIONS: OPERATIONS.slice(),
    emptyState: emptyState,
    normalizeState: normalizeState,
    normalizeTemplateCollection: normalizeTemplateCollection,
    normalizeExperiment: normalizeExperiment,
    normalizeTemplate: normalizeTemplate,
    createExperiment: createExperiment,
    saveActive: saveActive,
    startNew: startNew,
    closeActive: closeActive,
    restoreSaved: restoreSaved,
    archiveExperiment: archiveExperiment,
    renameExperiment: renameExperiment,
    deleteExperiment: deleteExperiment,
    createTemplate: createTemplate,
    renameTemplate: renameTemplate,
    updateTemplate: updateTemplate,
    deleteTemplate: deleteTemplate,
    exportTemplates: exportTemplates,
    parseTemplateImport: parseTemplateImport,
    mergeTemplates: mergeTemplates,
    uniqueName: uniqueName
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.GrandLineExperimentStore = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
