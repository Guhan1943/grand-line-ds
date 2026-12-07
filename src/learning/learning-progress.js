(function (root) {
  "use strict";
  const KEY = "grandLineDSA.learningProgress.v1";
  const BOOK_KEY = "grandLineDSA.bookProgress.v1";
  const LEGACY_KEY = "grandLineDSA";
  const VALID_SECTION = ["not-started", "in-progress", "studied", "mastered"];
  function empty() {
    return { schemaVersion: 1, current: "1.1", sections: {}, challenges: {}, operations: {}, recentActivity: [], updatedAt: 0 };
  }
  function parse(value) {
    if (!value) return null;
    try { return JSON.parse(value); } catch (error) { return null; }
  }
  function normalize(raw) {
    const state = empty();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return state;
    state.current = typeof raw.current === "string" ? raw.current : "1.1";
    state.sections = raw.sections && typeof raw.sections === "object" ? raw.sections : {};
    state.challenges = raw.challenges && typeof raw.challenges === "object" ? raw.challenges : {};
    state.operations = raw.operations && typeof raw.operations === "object" ? raw.operations : {};
    state.recentActivity = Array.isArray(raw.recentActivity) ? raw.recentActivity.slice(-30) : [];
    state.updatedAt = Number.isFinite(raw.updatedAt) ? raw.updatedAt : 0;
    Object.keys(state.sections).forEach(id => {
      if (!VALID_SECTION.includes(state.sections[id])) delete state.sections[id];
    });
    Object.keys(state.challenges).forEach(id => {
      const item = state.challenges[id];
      if (!item || typeof item !== "object") delete state.challenges[id];
      else {
        item.attempts = Array.isArray(item.attempts) ? item.attempts : [];
        item.hintsUsed = Number.isFinite(item.hintsUsed) ? item.hintsUsed : 0;
        item.status = ["not-started", "in-progress", "completed", "mastered"].includes(item.status) ? item.status : "not-started";
      }
    });
    return state;
  }
  function createStore(storage) {
    const io = storage || {
      getItem: key => root.localStorage.getItem(key),
      setItem: (key, value) => root.localStorage.setItem(key, value)
    };
    let state = empty();
    let healthy = true;
    let blockedByInvalidData = false;
    function load() {
      try {
        const rawCanonical = io.getItem(KEY);
        if (rawCanonical !== null) {
          const canonical = parse(rawCanonical);
          if (!canonical || typeof canonical !== "object" || canonical.schemaVersion !== 1) {
            const fallbackBook = parse(io.getItem(BOOK_KEY));
            if (fallbackBook && fallbackBook.statuses && typeof fallbackBook.statuses === "object") {
              state = empty();
              state.current = fallbackBook.current || "1.1";
              state.sections = Object.assign({}, fallbackBook.statuses);
            }
            healthy = false; blockedByInvalidData = true; return snapshot();
          }
          state = normalize(canonical);
        } else {
          const rawBook = io.getItem(BOOK_KEY);
          if (rawBook !== null) {
            const book = parse(rawBook);
            if (!book || typeof book !== "object" || !book.statuses || typeof book.statuses !== "object") {
              healthy = false; blockedByInvalidData = true; return snapshot();
            }
            state = empty();
            state.current = book.current || "1.1";
            state.sections = Object.assign({}, book.statuses);
          } else {
            const rawLegacy = io.getItem(LEGACY_KEY);
            const legacy = parse(rawLegacy) || {};
            if (rawLegacy !== null && !parse(rawLegacy)) {
              healthy = false; blockedByInvalidData = true; return snapshot();
            }
            const oldBook = legacy.bookProgress || {};
            state.current = oldBook.current || "1.1";
            Object.keys(oldBook.studied || {}).forEach(id => { if (oldBook.studied[id]) state.sections[id] = "studied"; });
          }
          save();
        }
      } catch (error) { healthy = false; }
      return snapshot();
    }
    function save() {
      if (blockedByInvalidData) { healthy = false; return false; }
      state.updatedAt = Date.now();
      try {
        io.setItem(KEY, JSON.stringify(state));
        io.setItem(BOOK_KEY, JSON.stringify({ current: state.current, statuses: state.sections }));
        healthy = true;
        if (typeof document !== "undefined") document.dispatchEvent(new CustomEvent("grand-line:learning-progress-updated"));
        return true;
      } catch (error) { healthy = false; return false; }
    }
    function snapshot() { return JSON.parse(JSON.stringify(state)); }
    function setSectionStatus(id, status) {
      if (!id || !VALID_SECTION.includes(status)) return false;
      state.sections[id] = status;
      return save();
    }
    function getSectionStatus(id) { return state.sections[id] || "not-started"; }
    function setCurrentSection(id) { if (!id) return false; state.current = id; return save(); }
    function recordAttempt(challenge, attempt) {
      if (!challenge || !challenge.id || !attempt) return false;
      const record = state.challenges[challenge.id] || { status: "not-started", attempts: [], hintsUsed: 0, correctCount: 0 };
      const entry = {
        id: String(Date.now()) + "-" + String(record.attempts.length + 1),
        at: Date.now(), correct: Boolean(attempt.correct),
        hintsUsed: Math.max(0, Math.min(3, Number(attempt.hintsUsed) || 0)),
        difficulty: challenge.difficulty, answer: String(attempt.answer == null ? "" : attempt.answer).slice(0, 160)
      };
      record.attempts.push(entry);
      record.hintsUsed += entry.hintsUsed;
      if (entry.correct) {
        record.correctCount = (record.correctCount || 0) + 1;
        if (entry.hintsUsed < 3) record.status = "mastered";
        else if (record.status !== "mastered") record.status = "completed";
      } else if (record.status === "not-started") record.status = "in-progress";
      record.lastAttemptAt = entry.at;
      state.challenges[challenge.id] = record;
      state.recentActivity.push({
        type: "challenge-attempt", challengeId: challenge.id,
        title: challenge.title, difficulty: challenge.difficulty,
        correct: entry.correct, hintsUsed: entry.hintsUsed, at: entry.at
      });
      state.recentActivity = state.recentActivity.slice(-30);
      if (entry.correct) {
        challenge.sectionIds.forEach(id => {
          const current = getSectionStatus(id);
          const next = record.status === "mastered" ? "mastered" : "studied";
          if (current !== "mastered" && (next === "mastered" || current === "not-started" || current === "in-progress")) state.sections[id] = next;
        });
      }
      return save();
    }
    function recordOperationExplored(operation) {
      if (!operation || state.operations[operation]) return false;
      state.operations[operation] = { explored: true, completedAt: Date.now() };
      state.recentActivity.push({ type: "operation-explored", operation: operation, at: Date.now() });
      state.recentActivity = state.recentActivity.slice(-30);
      return save();
    }
    function stats() {
      const records = Object.values(state.challenges);
      const attempts = records.reduce((sum, item) => sum + item.attempts.length, 0);
      const mastered = records.filter(item => item.status === "mastered").length;
      const completed = records.filter(item => item.status === "completed" || item.status === "mastered").length;
      const explored = Object.keys(state.operations).length;
      const sectionStatuses = Object.values(state.sections);
      return {
        attempts: attempts, challengesStarted: records.filter(item => item.attempts.length).length,
        challengesCompleted: completed, challengesMastered: mastered, operationsExplored: explored,
        sectionsStudied: sectionStatuses.filter(value => value === "studied" || value === "mastered").length,
        sectionsMastered: sectionStatuses.filter(value => value === "mastered").length,
        challengeRecords: records.length
      };
    }
    function recommendation(engine) {
      const all = engine.list();
      const operationOrder = ["traverse", "access", "update", "insert", "delete", "linearSearch", "binarySearch"];
      const sequence = all.slice().sort((a, b) => {
        const operation = operationOrder.indexOf(a.operation) - operationOrder.indexOf(b.operation);
        const difficulty = engine.difficulties.indexOf(a.difficulty) - engine.difficulties.indexOf(b.difficulty);
        return operation || difficulty;
      });
      const weak = sequence.filter(item => {
        const record = state.challenges[item.id];
        return record && record.attempts.length >= 2 && record.status !== "mastered";
      }).sort((a, b) => {
        const ar = state.challenges[a.id], br = state.challenges[b.id];
        const aRate = ar.correctCount / ar.attempts.length, bRate = br.correctCount / br.attempts.length;
        return aRate - bRate || b.attempts.length - a.attempts.length;
      })[0];
      const next = weak || sequence.find(item => !state.challenges[item.id] || state.challenges[item.id].status !== "mastered") || sequence[0];
      return next ? { challenge: next, reason: weak ? "Recommended because recent attempts show this topic needs more practice." : "Recommended next in the Beginner → Intermediate → Interview practice sequence." } : null;
    }
    return {
      load: load, save: save, snapshot: snapshot, stats: stats,
      setSectionStatus: setSectionStatus, getSectionStatus: getSectionStatus, setCurrentSection: setCurrentSection,
      recordAttempt: recordAttempt, recordOperationExplored: recordOperationExplored,
      recommendation: recommendation, isHealthy: () => healthy
    };
  }
  const store = createStore();
  store.load();
  root.GrandLineLearningProgress = Object.assign({ createStore: createStore, key: KEY }, store);
})(typeof window !== "undefined" ? window : globalThis);
