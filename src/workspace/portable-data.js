(function (root) {
  "use strict";
  const ExperimentStore = root.GrandLineExperimentStore || (typeof require === "function" ? require("../experiments/experiment-store.js") : null);
  const FORMAT = "grand-line-dsa-portable";
  const VERSION = 1;
  const SECTION_STATUSES = ["not-started", "in-progress", "studied", "mastered"];
  const CHALLENGE_STATUSES = ["not-started", "in-progress", "completed", "mastered"];
  const DIFFICULTIES = ["beginner", "intermediate", "interview"];
  const NOTIFICATION_KEYS = ["errors", "save-failures", "experiment-activity", "challenge-completions", "progress-milestones", "save-notifications"];
  const DEFAULT_SETTINGS = {
    schemaVersion: 1,
    appearance: { theme: "system" },
    playback: { speed: "automatic", detailMode: "standard" },
    accessibility: { reducedMotion: "system", keyboardShortcuts: true, announcements: "balanced" },
    notifications: { errors: true, "save-failures": true, "experiment-activity": true, "challenge-completions": true, "progress-milestones": true, "save-notifications": true }
  };
  function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function object(value) { return Boolean(value && typeof value === "object" && !Array.isArray(value)); }
  function finite(value) { return typeof value === "number" && Number.isFinite(value); }
  function validateSettings(raw) {
    if (!object(raw) || raw.schemaVersion !== 1 || !object(raw.appearance) || !object(raw.playback) || !object(raw.accessibility) || !object(raw.notifications)) {
      return { ok: false, error: "Settings are missing or use an unsupported schema." };
    }
    if (!["system", "dark", "light"].includes(raw.appearance.theme) ||
        !["automatic", "0.5x", "1x", "2x"].includes(raw.playback.speed) ||
        !["standard", "detailed"].includes(raw.playback.detailMode) ||
        !["system", "reduce", "no-preference"].includes(raw.accessibility.reducedMotion) ||
        typeof raw.accessibility.keyboardShortcuts !== "boolean" ||
        !["balanced", "all", "critical"].includes(raw.accessibility.announcements)) {
      return { ok: false, error: "One or more appearance, playback, or accessibility settings are invalid." };
    }
    for (const key of NOTIFICATION_KEYS) if (typeof raw.notifications[key] !== "boolean") return { ok: false, error: "Notification preferences are incomplete or invalid." };
    if (!raw.notifications.errors || !raw.notifications["save-failures"]) return { ok: false, error: "Critical error and save-failure notifications must remain enabled." };
    return { ok: true, value: {
      schemaVersion: 1,
      appearance: { theme: raw.appearance.theme },
      playback: { speed: raw.playback.speed, detailMode: raw.playback.detailMode },
      accessibility: { reducedMotion: raw.accessibility.reducedMotion, keyboardShortcuts: raw.accessibility.keyboardShortcuts, announcements: raw.accessibility.announcements },
      notifications: Object.fromEntries(NOTIFICATION_KEYS.map(key => [key, raw.notifications[key]]))
    } };
  }
  function validateProfile(raw) {
    if (!object(raw) || raw.schemaVersion !== 1 || typeof raw.displayName !== "string" || !raw.displayName.trim() || raw.displayName !== raw.displayName.trim() ||
        Array.from(raw.displayName).length > 30 || !["initials", "preset", "custom"].includes(raw.avatarType) ||
        (raw.createdAt != null && !finite(raw.createdAt)) || (raw.updatedAt != null && !finite(raw.updatedAt)) || (raw.avatarUpdatedAt != null && !finite(raw.avatarUpdatedAt)) ||
        !["initials", "compass", "ship", "anchor", "sword", "wave", "book", "star"].includes(raw.avatarPreset)) {
      return { ok: false, error: "The local profile record is invalid." };
    }
    return { ok: true, value: clone(raw) };
  }
  function validateProgress(raw) {
    if (!object(raw) || raw.schemaVersion !== 1 || typeof raw.current !== "string" || !/^\d+(\.\d+)+$/.test(raw.current) ||
        !object(raw.sections) || !object(raw.challenges) || !object(raw.operations) ||
        !Array.isArray(raw.recentActivity) || raw.recentActivity.length > 30 ||
        (raw.updatedAt != null && !finite(raw.updatedAt))) return { ok: false, error: "Learning progress is malformed or unsupported." };
    for (const status of Object.values(raw.sections)) if (!SECTION_STATUSES.includes(status)) return { ok: false, error: "Learning progress contains an invalid lesson status." };
    for (const [id, record] of Object.entries(raw.challenges)) {
      if (!id || !object(record) || !CHALLENGE_STATUSES.includes(record.status) || !Array.isArray(record.attempts) ||
          !finite(record.hintsUsed) || record.hintsUsed < 0 || !Number.isInteger(record.hintsUsed) || !finite(record.correctCount) || record.correctCount < 0 || !Number.isInteger(record.correctCount) ||
          (record.lastAttemptAt != null && !finite(record.lastAttemptAt))) return { ok: false, error: "A challenge progress record is invalid." };
      const attemptIds = new Set();
      for (const attempt of record.attempts) {
        if (!object(attempt) || typeof attempt.id !== "string" || !finite(attempt.at) || typeof attempt.correct !== "boolean" ||
            !Number.isInteger(attempt.hintsUsed) || attempt.hintsUsed < 0 || attempt.hintsUsed > 3 ||
            !DIFFICULTIES.includes(attempt.difficulty) || typeof attempt.answer !== "string" || attemptIds.has(attempt.id)) return { ok: false, error: "A challenge attempt is invalid or duplicated." };
        attemptIds.add(attempt.id);
      }
    }
    for (const [operation, record] of Object.entries(raw.operations)) {
      if (!ExperimentStore || !ExperimentStore.OPERATIONS.includes(operation) || !object(record) || record.explored !== true || !finite(record.completedAt)) return { ok: false, error: "An explored-operation record is invalid." };
    }
    for (const item of raw.recentActivity) if (!object(item) || !["challenge-attempt", "operation-explored"].includes(item.type) || !finite(item.at)) return { ok: false, error: "Recent learning activity is invalid." };
    return { ok: true, value: clone(raw) };
  }
  function validateBookProgress(raw, progress) {
    if (!object(raw) || typeof raw.current !== "string" || raw.current !== progress.current || !object(raw.statuses)) return { ok: false, error: "Book progress is malformed." };
    for (const status of Object.values(raw.statuses)) if (!SECTION_STATUSES.includes(status)) return { ok: false, error: "Book progress contains an invalid status." };
    const statusKeys = Object.keys(raw.statuses), progressKeys = Object.keys(progress.sections);
    if (statusKeys.length !== progressKeys.length || statusKeys.some(key => raw.statuses[key] !== progress.sections[key])) return { ok: false, error: "Book progress does not match the canonical learning-progress lesson statuses." };
    return { ok: true, value: { current: raw.current, statuses: clone(raw.statuses) } };
  }
  function validateBackup(raw) {
    if (!object(raw) || !([FORMAT, "grand-line-dsa-local-backup"].includes(raw.format)) || raw.schemaVersion !== VERSION) return { ok: false, error: "This is not a supported Grand Line DSA backup (schema version 1)." };
    const allowed = ["format", "schemaVersion", "exportedAt", "profile", "settings", "learningProgress", "bookProgress", "experiments", "templates"];
    if (Object.keys(raw).some(key => !allowed.includes(key))) return { ok: false, error: "The backup contains unsupported top-level fields. No data was imported." };
    if (raw.exportedAt != null && (typeof raw.exportedAt !== "string" || !Number.isFinite(Date.parse(raw.exportedAt)))) return { ok: false, error: "The backup export timestamp is invalid." };
    const profile = validateProfile(raw.profile), settings = validateSettings(raw.settings), progress = validateProgress(raw.learningProgress);
    if (!profile.ok) return profile;
    if (!settings.ok) return settings;
    if (!progress.ok) return progress;
    const book = validateBookProgress(raw.bookProgress, progress.value);
    if (!book.ok) return book;
    if (!ExperimentStore) return { ok: false, error: "The experiment validator is unavailable." };
    const experiments = ExperimentStore.normalizeState(raw.experiments);
    if (!experiments.ok) return { ok: false, error: experiments.error };
    const templates = ExperimentStore.normalizeTemplateCollection(raw.templates);
    if (!templates.ok) return { ok: false, error: templates.error };
    return { ok: true, value: {
      format: FORMAT, schemaVersion: VERSION, exportedAt: raw.exportedAt || "",
      profile: profile.value, settings: settings.value, learningProgress: progress.value, bookProgress: book.value,
      experiments: experiments.state, templates: { schemaVersion: 1, templates: templates.templates }
    } };
  }
  function createBackup(input, includeActive) {
    const data = input || {};
    const state = ExperimentStore.normalizeState(data.experiments || ExperimentStore.emptyState());
    const templates = ExperimentStore.normalizeTemplateCollection(data.templates || { schemaVersion: 1, templates: [] });
    if (!state.ok) throw new Error(state.error);
    if (!templates.ok) throw new Error(templates.error);
    const progress = validateProgress(data.learningProgress);
    const settings = validateSettings(data.settings);
    const profile = validateProfile(data.profile);
    if (!progress.ok || !settings.ok || !profile.ok) throw new Error((!progress.ok && progress.error) || (!settings.ok && settings.error) || profile.error);
    const active = includeActive && state.state.active ? clone(state.state.active) : null;
    if (active) active.status = "paused";
    const result = {
      format: FORMAT, schemaVersion: VERSION, exportedAt: new Date().toISOString(),
      profile: profile.value, settings: settings.value,
      learningProgress: progress.value,
      bookProgress: { current: progress.value.current, statuses: clone(progress.value.sections) },
      experiments: { schemaVersion: 1, active: active, saved: clone(state.state.saved) },
      templates: { schemaVersion: 1, templates: templates.templates }
    };
    return result;
  }
  function mergeProgress(localRaw, incomingRaw, now) {
    const local = validateProgress(localRaw), incoming = validateProgress(incomingRaw);
    if (!local.ok || !incoming.ok) throw new Error("Learning progress cannot be merged because one record is invalid.");
    const a = local.value, b = incoming.value, result = clone(a);
    const rank = status => SECTION_STATUSES.indexOf(status);
    Object.keys(b.sections).forEach(id => {
      if (!result.sections[id] || rank(b.sections[id]) > rank(result.sections[id])) result.sections[id] = b.sections[id];
    });
    Object.keys(b.operations).forEach(id => {
      const old = result.operations[id];
      if (!old || b.operations[id].completedAt > old.completedAt) result.operations[id] = clone(b.operations[id]);
    });
    Object.keys(b.challenges).forEach(id => {
      const incomingRecord = b.challenges[id], current = result.challenges[id];
      if (!current) { result.challenges[id] = clone(incomingRecord); return; }
      const attempts = current.attempts.slice(), seen = new Set(attempts.map(item => item.id));
      incomingRecord.attempts.forEach(item => { if (!seen.has(item.id)) { attempts.push(clone(item)); seen.add(item.id); } });
      const statusRank = status => CHALLENGE_STATUSES.indexOf(status);
      const merged = Object.assign({}, current, incomingRecord, {
        attempts: attempts.sort((x, y) => x.at - y.at),
        status: statusRank(incomingRecord.status) > statusRank(current.status) ? incomingRecord.status : current.status,
        hintsUsed: attempts.reduce((sum, item) => sum + item.hintsUsed, 0),
        correctCount: Math.max(Number(current.correctCount) || 0, Number(incomingRecord.correctCount) || 0, attempts.filter(item => item.correct).length),
        lastAttemptAt: Math.max(Number(current.lastAttemptAt) || 0, Number(incomingRecord.lastAttemptAt) || 0)
      });
      result.challenges[id] = merged;
    });
    const activity = a.recentActivity.concat(b.recentActivity), seenActivity = new Set();
    result.recentActivity = activity.filter(item => {
      const key = item.type === "challenge-attempt" ? [item.type, item.challengeId, item.at, item.correct, item.hintsUsed].join("|") : [item.type, item.operation, item.at].join("|");
      if (seenActivity.has(key)) return false; seenActivity.add(key); return true;
    }).sort((x, y) => x.at - y.at).slice(-30);
    result.updatedAt = Number.isFinite(now) ? now : Date.now();
    return result;
  }
  function mergeExperiments(localRaw, incomingRaw, mode, now) {
    const local = ExperimentStore.normalizeState(localRaw), incoming = ExperimentStore.normalizeState(incomingRaw);
    if (!local.ok || !incoming.ok) throw new Error("Experiment data is invalid and cannot be merged.");
    if (mode === "replace") {
      const replaced = clone(incoming.state);
      if (!replaced.active && local.state.active) replaced.active = clone(local.state.active);
      if (replaced.active) replaced.active.status = "paused";
      const names = [];
      if (replaced.active) { replaced.active.name = ExperimentStore.uniqueName(replaced.active.name, names); names.push(replaced.active.name); }
      replaced.saved.forEach(item => { item.name = ExperimentStore.uniqueName(item.name, names); names.push(item.name); });
      return replaced;
    }
    const result = clone(local.state), existing = [result.active].concat(result.saved).filter(Boolean), usedIds = new Set(existing.map(item => item.id)), usedNames = existing.map(item => item.name);
    const additions = [];
    if (!result.active && incoming.state.active) { result.active = clone(incoming.state.active); result.active.status = "paused"; result.active.name = ExperimentStore.uniqueName(result.active.name, usedNames); usedNames.push(result.active.name); }
    const sources = incoming.state.saved.concat(incoming.state.active && local.state.active ? [incoming.state.active] : []);
    sources.forEach((source, index) => {
      const item = clone(source);
      item.name = ExperimentStore.uniqueName(item.name, usedNames); usedNames.push(item.name);
      if (usedIds.has(item.id)) item.id = "import-" + Number(now || Date.now()).toString(36) + "-" + (index + 1);
      while (usedIds.has(item.id)) item.id += "-copy";
      usedIds.add(item.id);
      if (item.status === "active") item.status = "paused";
      additions.push(item);
    });
    if (additions.length + result.saved.length > ExperimentStore.MAX_SAVED_EXPERIMENTS) throw new Error("Import would exceed the 20 saved-experiment limit. Delete or archive items before importing; no data was changed.");
    result.saved = result.saved.concat(additions);
    return result;
  }
  function mergeTemplates(localRaw, incomingRaw, mode, now, builtInNames) {
    const local = ExperimentStore.normalizeTemplateCollection(localRaw), incoming = ExperimentStore.normalizeTemplateCollection(incomingRaw);
    if (!local.ok || !incoming.ok) throw new Error("Template data is invalid and cannot be merged.");
    if (mode === "replace") return { schemaVersion: 1, templates: ExperimentStore.mergeTemplates([], incoming.templates, builtInNames || [], now) };
    const merged = ExperimentStore.mergeTemplates(local.templates, incoming.templates, builtInNames || [], now);
    return { schemaVersion: 1, templates: merged };
  }
  function planImport(local, incomingRaw, mode, now) {
    const validated = validateBackup(incomingRaw);
    if (!validated.ok) return validated;
    const incoming = validated.value, selectedMode = mode === "replace" ? "replace" : "merge";
    try {
      const localProgress = validateProgress(local.learningProgress), localSettings = validateSettings(local.settings), localProfile = validateProfile(local.profile);
      const localExperiments = ExperimentStore.normalizeState(local.experiments), localTemplates = ExperimentStore.normalizeTemplateCollection(local.templates);
      if (!localProgress.ok || !localSettings.ok || !localProfile.ok || !localExperiments.ok || !localTemplates.ok) throw new Error("Current local data is invalid or unavailable. Resolve its storage warning before importing.");
      const progress = selectedMode === "replace" ? clone(incoming.learningProgress) : mergeProgress(localProgress.value, incoming.learningProgress, now);
      const settings = selectedMode === "replace" ? clone(incoming.settings) : Object.assign({}, localSettings.value, {
        appearance: clone(incoming.settings.appearance), playback: clone(incoming.settings.playback),
        accessibility: clone(incoming.settings.accessibility), notifications: clone(incoming.settings.notifications)
      });
      const experiments = mergeExperiments(localExperiments.state, incoming.experiments, selectedMode, now);
      const templates = mergeTemplates({ schemaVersion: 1, templates: localTemplates.templates }, incoming.templates, selectedMode, now, local.builtInTemplateNames || []);
      const profile = selectedMode === "replace" ? clone(incoming.profile) : clone(localProfile.value);
      const avatarFallback = selectedMode === "replace" && profile.avatarType === "custom";
      if (avatarFallback) profile.avatarType = "initials";
      const preferencesChanged = JSON.stringify(localSettings.value) !== JSON.stringify(incoming.settings);
      return { ok: true, mode: selectedMode, preferencesChanged: preferencesChanged, avatarFallback: avatarFallback, data: {
        profile: profile, settings: settings, learningProgress: progress,
        bookProgress: { current: progress.current, statuses: clone(progress.sections) },
        experiments: experiments, templates: templates
      }, summary: {
        lessons: Object.keys(incoming.learningProgress.sections).length,
        challenges: Object.keys(incoming.learningProgress.challenges).length,
        attempts: Object.values(incoming.learningProgress.challenges).reduce((sum, item) => sum + item.attempts.length, 0),
        savedExperiments: incoming.experiments.saved.length + (incoming.experiments.active ? 1 : 0),
        templates: incoming.templates.templates.length,
        operations: Object.keys(incoming.learningProgress.operations).length
      } };
    } catch (error) { return { ok: false, error: error.message }; }
  }
  function resetPreview(progressRaw) {
    const checked = validateProgress(progressRaw);
    if (!checked.ok) throw new Error(checked.error);
    const progress = checked.value, statuses = { "not-started": 0, "in-progress": 0, studied: 0, mastered: 0 };
    Object.values(progress.sections).forEach(status => { statuses[status] += 1; });
    const records = Object.values(progress.challenges);
    return {
      lessonStatuses: statuses,
      totalLessonStatuses: Object.keys(progress.sections).length,
      masteredChallenges: records.filter(item => item.status === "mastered").length,
      completedChallenges: records.filter(item => item.status === "completed" || item.status === "mastered").length,
      challengeRecords: records.length,
      attempts: records.reduce((sum, item) => sum + item.attempts.length, 0),
      hintsUsed: records.reduce((sum, item) => sum + item.hintsUsed, 0),
      operationsExplored: Object.keys(progress.operations).length,
      recentActivity: progress.recentActivity.length
    };
  }
  function emptyProgress() {
    return { schemaVersion: 1, current: "1.1", sections: {}, challenges: {}, operations: {}, recentActivity: [], updatedAt: Date.now() };
  }
  const api = { FORMAT, VERSION, DEFAULT_SETTINGS: clone(DEFAULT_SETTINGS), validateBackup, validateProgress, validateSettings, createBackup, mergeProgress, mergeExperiments, mergeTemplates, planImport, resetPreview, emptyProgress };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.GrandLinePortableData = api;
})(typeof window !== "undefined" ? window : globalThis);
