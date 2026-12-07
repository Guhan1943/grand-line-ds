(function () {
  "use strict";
  const Store = window.GrandLineExperimentStore;
  if (!Store) return;

  const EXPERIMENT_KEY = "grandLineDSA.experiments.v1";
  const TEMPLATE_KEY = "grandLineDSA.templates.v1";
  const pageExperiments = document.getElementById("page-experiments");
  const pageTemplates = document.getElementById("page-templates");
  const builtIns = [
    { id: "builtin-array-traverse", name: "Array traversal · small", description: "A compact array for following each visit.", structure: "Array", operation: "traverse", inputs: { values: "4, 8, 12", argument: "", value: "" }, category: "recommended", difficulty: "beginner", schemaVersion: 1 },
    { id: "builtin-array-access", name: "Array access · middle index", description: "Read the value stored at a valid index.", structure: "Array", operation: "access", inputs: { values: "12, 24, 36", argument: "1", value: "" }, category: "recommended", difficulty: "beginner", schemaVersion: 1 },
    { id: "builtin-array-update", name: "Array update · replace value", description: "Replace one value without changing the array length.", structure: "Array", operation: "update", inputs: { values: "12, 24, 36", argument: "1", value: "99" }, category: "recommended", difficulty: "beginner", schemaVersion: 1 },
    { id: "builtin-array-insert", name: "Array insertion · middle", description: "Shift values right before inserting.", structure: "Array", operation: "insert", inputs: { values: "3, 6, 9", argument: "1", value: "4" }, category: "recommended", difficulty: "intermediate", schemaVersion: 1 },
    { id: "builtin-array-delete", name: "Array deletion · middle", description: "Remove a value and shift following elements left.", structure: "Array", operation: "delete", inputs: { values: "3, 6, 9", argument: "1", value: "" }, category: "recommended", difficulty: "intermediate", schemaVersion: 1 },
    { id: "builtin-linear-search", name: "Linear search · target", description: "Find a target by checking values from left to right.", structure: "Array", operation: "linearSearch", inputs: { values: "4, 7, 9", argument: "7", value: "" }, category: "recommended", difficulty: "beginner", schemaVersion: 1 },
    { id: "builtin-binary-sorted", name: "Binary search · sorted", description: "Trace midpoint selection and boundary movement.", structure: "Array", operation: "binarySearch", inputs: { values: "1, 3, 5, 7, 9", argument: "7", value: "" }, category: "recommended", difficulty: "intermediate", schemaVersion: 1 },
    { id: "builtin-linear-duplicates", name: "Linear search · duplicates", description: "Find the first matching value when duplicates exist.", structure: "Array", operation: "linearSearch", inputs: { values: "5, 2, 5, 9", argument: "5", value: "" }, category: "edge-case", difficulty: "intermediate", schemaVersion: 1 },
    { id: "builtin-insert-empty", name: "Insert · empty array", description: "Insert the first element into an empty array.", structure: "Array", operation: "insert", inputs: { values: "", argument: "0", value: "42" }, category: "edge-case", difficulty: "beginner", schemaVersion: 1 },
    { id: "builtin-delete-single", name: "Delete · single element", description: "Remove the only element and observe the length change.", structure: "Array", operation: "delete", inputs: { values: "42", argument: "0", value: "" }, category: "edge-case", difficulty: "beginner", schemaVersion: 1 }
  ];

  let state = Store.emptyState();
  let templates = [];
  let storageHealthy = true;
  let templateStorageHealthy = true;
  let saveTimer = null;
  let saveState = "saved";
  let pendingSave = false;

  function node(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text !== undefined && text !== null) item.textContent = String(text);
    return item;
  }
  function actionButton(label, action, id, primary, danger) {
    const button = node("button", "workspace-action" + (primary ? " workspace-action-primary" : "") + (danger ? " workspace-action-danger" : ""), label);
    button.type = "button";
    button.dataset.experimentAction = action;
    if (id) button.dataset.id = id;
    return button;
  }
  function templateButton(label, action, id, primary, danger) {
    const button = node("button", "workspace-action" + (primary ? " workspace-action-primary" : "") + (danger ? " workspace-action-danger" : ""), label);
    button.type = "button";
    button.dataset.templateAction = action;
    if (id) button.dataset.id = id;
    return button;
  }
  function readStorage(key) {
    try { return { ok: true, value: window.localStorage.getItem(key) }; }
    catch (error) { return { ok: false, error: error }; }
  }
  function loadData() {
    const saved = readStorage(EXPERIMENT_KEY);
    if (!saved.ok) {
      storageHealthy = false;
      saveState = "failed";
    } else if (saved.value) {
      try {
        const normalized = Store.normalizeState(JSON.parse(saved.value));
        if (normalized.ok) {
          state = normalized.state;
          if (state.active && state.active.status === "active") state.active.status = "paused";
          if (normalized.migrated) persistExperiments();
        } else {
          storageHealthy = false;
          saveState = "failed";
          console.error(normalized.error);
        }
      } catch (error) {
        storageHealthy = false;
        saveState = "failed";
        console.error("Experiment storage could not be read.", error);
      }
    }
    const savedTemplates = readStorage(TEMPLATE_KEY);
    if (!savedTemplates.ok) templateStorageHealthy = false;
    else if (savedTemplates.value) {
      try {
        const normalized = Store.normalizeTemplateCollection(JSON.parse(savedTemplates.value));
        if (normalized.ok) { templates = normalized.templates; if (normalized.migrated) persistTemplates(); }
        else {
          templateStorageHealthy = false;
          console.error(normalized.error);
        }
      } catch (error) {
        templateStorageHealthy = false;
        console.error("Template storage could not be read.", error);
      }
    }
  }
  function toast(message) {
    if (window.GrandLineWorkspace && window.GrandLineWorkspace.toast) window.GrandLineWorkspace.toast(message);
  }
  function persistExperiments() {
    if (!storageHealthy) {
      pendingSave = true;
      setSaveStatus("failed");
      return false;
    }
    try {
      window.localStorage.setItem(EXPERIMENT_KEY, JSON.stringify(state));
      pendingSave = false;
      setSaveStatus("saved");
      return true;
    } catch (error) {
      pendingSave = true;
      setSaveStatus("failed");
      return false;
    }
  }
  function persistTemplates() {
    if (!templateStorageHealthy) {
      toast("Template storage is unavailable. Existing template data was left unchanged.");
      return false;
    }
    try {
      window.localStorage.setItem(TEMPLATE_KEY, JSON.stringify({ schemaVersion: Store.VERSION, templates: templates }));
      renderTemplates();
      return true;
    } catch (error) {
      toast("Template save failed. Your current in-memory changes remain available; free browser storage and retry.");
      return false;
    }
  }
  function setSaveStatus(next) {
    const previous = saveState;
    saveState = next;
    const status = document.getElementById("vizSaveState");
    if (status) {
      status.textContent = next === "saving" ? "Saving…" : next === "failed" ? "Save failed" : "Saved";
      status.dataset.state = next;
    }
    if (next !== previous && (next === "saved" || next === "failed")) document.dispatchEvent(new CustomEvent("grand-line:experiment-save-status", { detail: { status: next, message: next === "failed" ? "Experiment changes could not be saved. Retry is available." : "Experiment changes were saved." } }));
    const retry = document.getElementById("vizRetrySave");
    if (retry) retry.hidden = next !== "failed";
    renderExperimentPage();
    renderSessionSwitcher();
  }
  function flushSave() {
    if (saveTimer !== null) window.clearTimeout(saveTimer);
    saveTimer = null;
    return persistExperiments();
  }
  function scheduleSave() {
    if (saveTimer !== null) window.clearTimeout(saveTimer);
    pendingSave = true;
    setSaveStatus("saving");
    saveTimer = window.setTimeout(function () {
      saveTimer = null;
      persistExperiments();
    }, 450);
  }
  function getActive() {
    return state.active ? JSON.parse(JSON.stringify(state.active)) : null;
  }
  function getState() {
    return JSON.parse(JSON.stringify(state));
  }
  function allTemplateNames() {
    return builtIns.map(item => item.name).concat(templates.map(item => item.name));
  }
  function getTemplate(id) {
    return builtIns.find(item => item.id === id) || templates.find(item => item.id === id) || null;
  }
  function renderSessionSwitcher() {
    const select = document.getElementById("vizSavedSessions");
    const name = document.getElementById("vizSessionName");
    const status = document.getElementById("vizSessionStatus");
    if (!select || !name || !status) return;
    name.textContent = state.active ? state.active.name : "No active experiment";
    status.textContent = state.active ? (state.active.status === "completed" ? "Completed" : state.active.status === "paused" ? "Paused" : "Active") : "Inactive";
    select.innerHTML = '<option value="">Switch to saved experiment…</option>';
    state.saved.forEach(function (item) {
      const option = node("option", "", item.name + " · " + item.status);
      option.value = item.id;
      select.append(option);
    });
    select.disabled = state.saved.length === 0;
    renderTemplates();
    const limit = document.getElementById("vizExperimentLimit");
    if (limit) limit.textContent = state.saved.length + " / " + Store.MAX_SAVED_EXPERIMENTS + " saved";
  }
  function cardTop(status, updated, created) {
    const top = node("div", "experiment-card-top");
    top.append(node("span", "experiment-status status-" + status, status.charAt(0).toUpperCase() + status.slice(1)));
    const dates = (created ? "Created " + new Date(created).toLocaleString() : "") + (updated ? " · Updated " + new Date(updated).toLocaleString() : "");
    top.append(node("span", "experiment-updated", dates));
    return top;
  }
  function renderExperimentPage() {
    const root = document.getElementById("experimentsWorkspace");
    if (!root) return;
    root.innerHTML = "";
    const heading = node("div", "experiment-page-heading");
    const intro = node("div");
    intro.append(node("div", "eyebrow", "Workspace"), node("h2", "", "Experiments"), node("p", "", "Separate algorithm sessions keep their inputs and paused execution position."));
    heading.append(intro, actionButton("New experiment", "new", "", true));
    root.append(heading);

    const currentSection = node("section", "experiment-section");
    const currentHeading = node("div", "experiment-group-heading");
    currentHeading.append(node("h3", "", "Current experiment"), node("span", "", saveState === "failed" ? "Save failed" : saveState === "saving" ? "Saving…" : "Saved"));
    currentSection.append(currentHeading);
    if (state.active) {
      const active = state.active;
      const card = node("article", "experiment-card experiment-active-card");
      card.append(cardTop(active.status === "completed" ? "completed" : active.status === "paused" ? "paused" : "active", active.updatedAt, active.createdAt), node("h3", "", active.name));
      card.append(node("p", "", "Array · " + active.operation + " · Step " + (active.cursor + 1)));
      const actions = node("div", "experiment-card-actions");
      actions.append(actionButton("Open visualizer", "open", active.id, true), actionButton("Rename", "rename", active.id), actionButton("Close and save", "close", active.id));
      card.append(actions);
      currentSection.append(card);
    } else currentSection.append(node("div", "experiment-empty", "There is no active experiment. Start one from the Visualizer page or restore a saved experiment."));
    root.append(currentSection);

    const savedSection = node("section", "experiment-section");
    const savedHeading = node("div", "experiment-group-heading");
    savedHeading.append(node("h3", "", "Saved experiments"), node("span", "", state.saved.length + " / " + Store.MAX_SAVED_EXPERIMENTS));
    savedSection.append(savedHeading);
    ["paused", "completed", "archived"].forEach(function (status) {
      const items = state.saved.filter(item => item.status === status);
      if (!items.length) return;
      const group = node("div", "experiment-group");
      const groupHeading = node("div", "experiment-group-heading");
      groupHeading.append(node("h4", "", status.charAt(0).toUpperCase() + status.slice(1)), node("span", "", String(items.length)));
      group.append(groupHeading);
      const list = node("div", "experiment-list");
      items.forEach(function (item) {
        const card = node("article", "experiment-card");
        card.append(cardTop(status, item.updatedAt, item.createdAt), node("h3", "", item.name));
        card.append(node("p", "", "Array · " + item.operation + " · Step " + (item.cursor + 1)));
        const actions = node("div", "experiment-card-actions");
        actions.append(actionButton(status === "archived" ? "Restore" : "Resume", "restore", item.id, true), actionButton("Rename", "rename", item.id));
        if (status !== "archived") actions.append(actionButton("Archive", "archive", item.id));
        actions.append(actionButton("Delete", "delete", item.id, false, true));
        card.append(actions);
        list.append(card);
      });
      group.append(list);
      savedSection.append(group);
    });
    if (!state.saved.length) savedSection.append(node("div", "experiment-empty", "Saved experiments will appear here when you switch operations or close a session."));
    root.append(savedSection);
    if (state.saved.length >= Store.MAX_SAVED_EXPERIMENTS) root.append(node("p", "experiment-limit-note", "The saved-experiment limit is reached. Delete a saved experiment before creating or closing another session. Archived experiments count toward the limit."));
    root.append(node("p", "experiment-storage-note", "Experiments are stored locally in this browser. Playback is restored paused."));
  }
  function renderTemplates() {
    const root = document.getElementById("templatesWorkspace");
    if (!root) return;
    root.innerHTML = "";
    const heading = node("div", "experiment-page-heading");
    const intro = node("div");
    intro.append(node("div", "eyebrow", "Workspace"), node("h2", "", "Templates"), node("p", "", "Reusable inputs and parameters. Execution traces are rebuilt when a template is applied."));
    const toolbar = node("div", "template-toolbar");
    toolbar.append(templateButton("Import", "import"), templateButton("Export my templates", "export", "", true));
    const file = node("input");
    file.type = "file"; file.id = "templateImportFile"; file.accept = ".json,application/json"; file.hidden = true;
    toolbar.append(file);
    heading.append(intro, toolbar);
    root.append(heading);

    const activeOperation = state.active ? state.active.operation : null;
    const recommended = builtIns.filter(item => item.category === "recommended").sort(function (left, right) {
      return Number(right.operation === activeOperation) - Number(left.operation === activeOperation);
    });
    [
      { title: "Recommended", items: recommended, custom: false },
      { title: "Edge cases", items: builtIns.filter(item => item.category === "edge-case"), custom: false },
      { title: "My templates", items: templates, custom: true }
    ].forEach(function (groupData) {
      const group = node("section", "template-group");
      const groupHeading = node("div", "experiment-group-heading");
      groupHeading.append(node("h3", "", groupData.title), node("span", "", String(groupData.items.length)));
      group.append(groupHeading);
      if (!groupData.items.length) group.append(node("div", "experiment-empty", "Save an experiment as a template to build your own reusable examples."));
      else {
        const grid = node("div", "template-grid");
        groupData.items.forEach(function (item) {
          const card = node("article", "template-card");
          const top = node("div", "experiment-card-top");
          top.append(node("span", "template-category", groupData.custom ? "Custom" : groupData.title), node("span", "template-difficulty", item.difficulty || "all"));
          card.append(top, node("h3", "", item.name), node("p", "", item.description || "Array example template."), node("p", "template-meta", "Array · " + item.operation + " · [" + item.inputs.values + "]"));
          if (groupData.custom) card.append(node("p", "template-meta", "Created " + new Date(item.createdAt).toLocaleDateString() + " · Modified " + new Date(item.updatedAt).toLocaleDateString()));
          const details = node("details", "template-preview");
          details.append(node("summary", "", "Preview inputs"));
          const definition = node("dl");
          [["Values", item.inputs.values || "(empty)"], ["Argument", item.inputs.argument || "—"], ["Value", item.inputs.value || "—"]].forEach(function (pair) {
            definition.append(node("dt", "", pair[0]), node("dd", "", pair[1]));
          });
          details.append(definition);
          card.append(details);
          const actions = node("div", "experiment-card-actions");
          actions.append(templateButton("Use template", "apply", item.id, true));
          if (groupData.custom) {
            actions.append(templateButton("Edit", "edit", item.id), templateButton("Delete", "delete", item.id, false, true));
          }
          card.append(actions);
          grid.append(card);
        });
        group.append(grid);
      }
      root.append(group);
    });
    root.append(node("p", "experiment-storage-note", "Built-in templates cannot be overwritten. Imported templates are merged and renamed when names conflict."));
  }
  function confirmAction(message, heading) {
    if (window.GrandLineWorkspace && window.GrandLineWorkspace.confirm) return window.GrandLineWorkspace.confirm(message, heading);
    return Promise.resolve(window.confirm(message));
  }
  function openVisualizer() {
    if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate("visualizer");
  }
  function dispatchRestore(session) {
    window.dispatchEvent(new CustomEvent("grand-line:restore-experiment", { detail: JSON.parse(JSON.stringify(session)) }));
    openVisualizer();
  }
  function startNew(config) {
    const now = Date.now();
    const session = Store.createExperiment(config, now);
    try { state = Store.startNew(state, session, now); }
    catch (error) { toast(error.message); return false; }
    persistExperiments();
    renderExperimentPage();
    renderSessionSwitcher();
    dispatchRestore(state.active);
    document.dispatchEvent(new CustomEvent("grand-line:experiment-activity", { detail: { title: "Experiment started", message: "A new " + (state.active.operation || "Array") + " experiment is active." } }));
    return true;
  }
  function updateActive(snapshot, options) {
    if (!state.active) return false;
    try {
      state = Store.saveActive(state, snapshot || {}, Date.now());
      if (!options || options.persist !== false) scheduleSave();
      if (!options || options.render !== false) {
        renderSessionSwitcher();
        renderExperimentPage();
      }
      return true;
    } catch (error) {
      setSaveStatus("failed");
      return false;
    }
  }
  function retrySave() {
    if (saveTimer !== null) window.clearTimeout(saveTimer);
    saveTimer = null;
    persistExperiments();
  }
  async function handleExperimentAction(action, id) {
    if (action === "new") {
      const current = getActive();
      startNew(current ? { operation: current.operation, inputs: current.inputs, detailMode: current.detailMode, speed: current.speed, inspectorOpen: current.inspectorOpen } : {});
      return;
    }
    if (action === "open") { openVisualizer(); return; }
    if (action === "rename") {
      const item = state.active && state.active.id === id ? state.active : state.saved.find(record => record.id === id);
      if (!item) return;
      const name = window.prompt("Experiment name (1–80 characters):", item.name);
      if (name === null) return;
      try { state = Store.renameExperiment(state, id, name, Date.now()); persistExperiments(); renderExperimentPage(); renderSessionSwitcher(); }
      catch (error) { toast(error.message); }
      return;
    }
    if (action === "close") {
      const ok = await confirmAction("Close this experiment? It will be saved as a paused experiment and can be restored later.", "Close experiment");
      if (!ok) return;
      flushSave();
      try {
        state = Store.closeActive(state, Date.now());
        persistExperiments();
        renderExperimentPage();
        renderSessionSwitcher();
        window.dispatchEvent(new CustomEvent("grand-line:experiment-closed"));
      }
      catch (error) { toast(error.message); }
      return;
    }
    if (action === "restore") {
      try { state = Store.restoreSaved(state, id, Date.now()); persistExperiments(); renderExperimentPage(); renderSessionSwitcher(); dispatchRestore(state.active); }
      catch (error) { toast(error.message); }
      return;
    }
    if (action === "archive") {
      try { state = Store.archiveExperiment(state, id, Date.now()); persistExperiments(); renderExperimentPage(); renderSessionSwitcher(); }
      catch (error) { toast(error.message); }
      return;
    }
    if (action === "delete") {
      const ok = await confirmAction("Permanently delete this saved experiment? This does not delete learning progress or templates.", "Delete experiment");
      if (!ok) return;
      state = Store.deleteExperiment(state, id); persistExperiments(); renderExperimentPage(); renderSessionSwitcher();
    }
  }
  async function applyTemplate(id) {
    const template = getTemplate(id);
    if (!template) return;
    const active = state.active;
    const replaced = active ? "\n\nCurrent experiment that will be saved: " + active.name + "\nCurrent values: " + (active.inputs.values || "(empty)") + "\nCurrent operation: " + active.operation : "\n\nThere is no active experiment to replace.";
    const message = "Apply “" + template.name + "” to a new experiment?\n\nArray values: " + (template.inputs.values || "(empty)") + "\nArgument: " + (template.inputs.argument || "—") + "\nValue: " + (template.inputs.value || "—") + replaced;
    if (!await confirmAction(message, "Preview and apply template")) return;
    startNew({ name: template.name, operation: template.operation, inputs: template.inputs, builtInputs: template.inputs });
  }
  function saveActiveAsTemplate() {
    const active = state.active;
    if (!active) { toast("Start an experiment before saving a template."); return; }
    const name = window.prompt("Template name (1–80 characters):", active.name + " template");
    if (name === null) return;
    const description = window.prompt("Short description (optional):", "Reusable Array " + active.operation + " inputs.");
    if (description === null) return;
    const difficulty = window.prompt("Difficulty: beginner, intermediate, interview, or all", "all");
    if (difficulty === null) return;
    try {
      const template = Store.createTemplate({ name: name, description: description, operation: active.operation, inputs: active.inputs, difficulty: difficulty.trim().toLowerCase() }, Date.now());
      template.name = Store.uniqueName(template.name, allTemplateNames());
      templates.push(template);
      persistTemplates();
      toast("Template saved.");
    } catch (error) { toast(error.message); }
  }
  async function handleTemplateAction(action, id) {
    if (action === "import") {
      const input = document.getElementById("templateImportFile");
      if (input) input.click();
      return;
    }
    if (action === "export") {
      const payload = Store.exportTemplates(templates);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url; link.download = "grand-line-dsa-templates.json"; link.click();
      URL.revokeObjectURL(url);
      return;
    }
    if (action === "apply") { await applyTemplate(id); return; }
    const item = templates.find(record => record.id === id);
    if (!item) return;
    if (action === "delete") {
      if (!await confirmAction("Delete the custom template “" + item.name + "”? Existing experiments will not be changed.", "Delete template")) return;
      templates = Store.deleteTemplate(templates, id); persistTemplates(); return;
    }
    if (action === "edit") {
      const name = window.prompt("Template name:", item.name);
      if (name === null) return;
      const values = window.prompt("Array values (comma-separated integers; blank for empty):", item.inputs.values);
      if (values === null) return;
      const argument = window.prompt("Index or target argument:", item.inputs.argument);
      if (argument === null) return;
      const value = window.prompt("New/inserted value:", item.inputs.value);
      if (value === null) return;
      const description = window.prompt("Description:", item.description);
      if (description === null) return;
      const difficulty = window.prompt("Difficulty: beginner, intermediate, interview, or all", item.difficulty || "all");
      if (difficulty === null) return;
      try {
        const unique = Store.uniqueName(name.trim() || item.name, allTemplateNames().filter(existing => existing.toLocaleLowerCase() !== item.name.toLocaleLowerCase()));
        templates = Store.updateTemplate(templates, id, { name: unique, description: description, difficulty: difficulty.trim().toLowerCase(), inputs: { values: values, argument: argument, value: value } }, Date.now());
        persistTemplates();
      } catch (error) { toast(error.message); }
    }
  }

  loadData();
  renderExperimentPage();
  renderTemplates();
  function clearAllExperiments() {
    if (saveTimer !== null) window.clearTimeout(saveTimer);
    saveTimer = null;
    pendingSave = false;
    state = Store.emptyState();
    const saved = persistExperiments();
    renderExperimentPage();
    renderSessionSwitcher();
    return saved;
  }
  window.GrandLineExperiments = {
    getState: getState,
    getActive: getActive,
    clearAll: clearAllExperiments,
    getTemplates: function () { return JSON.parse(JSON.stringify(templates)); },
    getBuiltIns: function () { return JSON.parse(JSON.stringify(builtIns)); },
    isHealthy: function () { return storageHealthy; },
    isTemplateHealthy: function () { return templateStorageHealthy; },
    ensureActive: function (config) {
      if (state.active) return getActive();
      state.active = Store.createExperiment(config || {}, Date.now());
      persistExperiments();
      renderExperimentPage();
      renderSessionSwitcher();
      return getActive();
    },
    startNew: startNew,
    switchOperation: startNew,
    updateActive: updateActive,
    flushSave: flushSave,
    retrySave: retrySave,
    saveActiveAsTemplate: saveActiveAsTemplate,
    applyTemplate: applyTemplate,
    renderSessionSwitcher: renderSessionSwitcher
  };
  if (pageExperiments) pageExperiments.addEventListener("click", function (event) {
    const button = event.target.closest("[data-experiment-action]");
    if (button) handleExperimentAction(button.dataset.experimentAction, button.dataset.id || "");
  });
  if (pageTemplates) {
    pageTemplates.addEventListener("click", function (event) {
      const button = event.target.closest("[data-template-action]");
      if (button) handleTemplateAction(button.dataset.templateAction, button.dataset.id || "");
    });
    pageTemplates.addEventListener("change", async function (event) {
      if (event.target.id !== "templateImportFile" || !event.target.files || !event.target.files[0]) return;
      const file = event.target.files[0];
      try {
        if (file.type !== "application/json" && !file.name.toLowerCase().endsWith(".json")) {
          throw new Error("Choose a JSON template file.");
        }
        if (file.size > 1048576) throw new Error("Template import files must be 1 MB or smaller.");
        const parsed = Store.parseTemplateImport(await file.text());
        if (!parsed.ok) throw new Error(parsed.error);
        const merged = Store.mergeTemplates(templates, parsed.templates, builtIns.map(item => item.name), Date.now());
        const previous = templates;
        templates = merged;
        if (!persistTemplates()) { templates = previous; throw new Error("Template save failed. No imported templates were committed."); }
        toast(parsed.templates.length + " template(s) imported. Existing templates were preserved.");
      } catch (error) { toast(error.message); }
      event.target.value = "";
    });
  }
  document.addEventListener("change", function (event) {
    if (event.target.id !== "vizSavedSessions" || !event.target.value) return;
    try {
      state = Store.restoreSaved(state, event.target.value, Date.now());
      persistExperiments();
      renderExperimentPage();
      renderSessionSwitcher();
      dispatchRestore(state.active);
    } catch (error) { toast(error.message); }
    event.target.value = "";
  });
  document.addEventListener("click", function (event) {
    if (event.target.closest("#vizNewExperiment")) {
      const active = getActive();
      startNew(active ? { operation: active.operation, inputs: active.inputs, detailMode: active.detailMode, speed: active.speed } : {});
    } else if (event.target.closest("#vizSaveTemplate")) saveActiveAsTemplate();
    else if (event.target.closest("#vizRetrySave")) retrySave();
    else if (event.target.closest("#vizOpenExperiments")) {
      if (window.GrandLineWorkspace) window.GrandLineWorkspace.navigate("experiments");
    }
  });
  document.addEventListener("click", function (event) {
    const link = event.target.closest("[data-workspace-target]");
    if (!link || (!pendingSave && saveState !== "failed")) return;
    flushSave();
    if (saveState !== "failed") return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const destination = link.dataset.workspaceTarget;
    confirmAction("The latest experiment changes could not be saved. Your in-memory work will remain available in this tab, but leaving may lose it. Continue anyway?", "Unsaved experiment changes").then(function (confirmed) {
      if (confirmed && window.GrandLineWorkspace) window.GrandLineWorkspace.navigate(destination);
    });
  }, true);
  window.addEventListener("beforeunload", function (event) {
    if (!pendingSave && saveState !== "failed") return;
    event.preventDefault();
    event.returnValue = "";
  });
  window.addEventListener("pagehide", function () {
    if (!state.active) return;
    try { state = Store.saveActive(state, { status: state.active.status === "completed" ? "completed" : "paused" }, Date.now()); }
    catch (error) {}
    if (saveTimer !== null) window.clearTimeout(saveTimer);
    persistExperiments();
  });
  renderSessionSwitcher();
  setSaveStatus(saveState);
})();
