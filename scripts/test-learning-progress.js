"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
function memoryStorage(seed) {
  const data = new Map(Object.entries(seed || {}));
  return {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, value); },
    data
  };
}
const context = { localStorage: memoryStorage() };
vm.runInNewContext(fs.readFileSync("src/learning/learning-progress.js", "utf8"), context, { filename: "learning-progress.js" });
const api = context.GrandLineLearningProgress;
const oldStorage = memoryStorage({
  "grandLineDSA.bookProgress.v1": JSON.stringify({ current: "11.6", statuses: { "3.4": "studied", "11.6": "mastered" } })
});
const store = api.createStore(oldStorage);
const migrated = store.load();
assert.equal(migrated.current, "11.6");
assert.equal(store.getSectionStatus("3.4"), "studied");
assert.equal(store.getSectionStatus("11.6"), "mastered");
const challenge = { id: "array-linearSearch-beginner-1", title: "Linear search", difficulty: "beginner", sectionIds: ["11.4"] };
assert.equal(store.recordAttempt(challenge, { correct: false, hintsUsed: 1, answer: "wrong" }), true);
assert.equal(store.snapshot().challenges[challenge.id].status, "in-progress");
store.recordAttempt(challenge, { correct: true, hintsUsed: 3, answer: "2" });
assert.equal(store.snapshot().challenges[challenge.id].status, "completed", "hinted correct answer is Completed");
assert.equal(store.getSectionStatus("11.4"), "studied");
const recommendationEngine = {
  difficulties: ["beginner", "intermediate", "interview"],
  list() {
    return [
      { id: "first", title: "First in curriculum", operation: "traverse", difficulty: "beginner" },
      { id: "weak", title: "Weak topic", operation: "access", difficulty: "beginner" }
    ];
  }
};
const freshRecommendationStore = api.createStore(memoryStorage());
freshRecommendationStore.load();
assert.equal(freshRecommendationStore.recommendation(recommendationEngine).challenge.id, "first", "default recommendation follows curriculum order");
const weakChallenge = { id: "weak", title: "Weak topic", difficulty: "beginner", sectionIds: [] };
freshRecommendationStore.recordAttempt(weakChallenge, { correct: false, hintsUsed: 0, answer: "x" });
freshRecommendationStore.recordAttempt(weakChallenge, { correct: false, hintsUsed: 0, answer: "x" });
assert.equal(freshRecommendationStore.recommendation(recommendationEngine).challenge.id, "weak", "repeated misses prioritize a weak area");
store.recordAttempt(challenge, { correct: true, hintsUsed: 0, answer: "2" });
assert.equal(store.snapshot().challenges[challenge.id].status, "mastered", "correct attempt without all three hints grants Mastered");
store.recordAttempt(challenge, { correct: false, hintsUsed: 0, answer: "wrong" });
assert.equal(store.snapshot().challenges[challenge.id].status, "mastered", "mastery is never downgraded by a later miss");
const twoHintChallenge = { id: "array-access-intermediate-1", title: "Access", difficulty: "intermediate", sectionIds: [] };
store.recordAttempt(twoHintChallenge, { correct: true, hintsUsed: 2, answer: "8" });
assert.equal(store.snapshot().challenges[twoHintChallenge.id].status, "mastered", "using fewer than all three hints may still earn Mastered");
assert.equal(store.stats().attempts, 5, "attempts are retained without a retry limit");
assert.equal(store.recordOperationExplored("traverse"), true);
assert.equal(store.recordOperationExplored("traverse"), false, "replaying an explored operation must not inflate progress");
assert.equal(store.stats().operationsExplored, 1);
const canonical = JSON.parse(oldStorage.getItem(api.key));
assert.equal(canonical.schemaVersion, 1);
assert.equal(JSON.parse(oldStorage.getItem("grandLineDSA.bookProgress.v1")).statuses["11.4"], "mastered");
const legacyStorage = memoryStorage({
  "grandLineDSA": JSON.stringify({ bookProgress: { current: "3.4", studied: { "3.4": true, "4.1": true } } })
});
const legacy = api.createStore(legacyStorage).load();
assert.equal(legacy.sections["3.4"], "studied");
assert.equal(legacy.sections["4.1"], "studied");
const failing = api.createStore({ getItem() { return null; }, setItem() { throw new Error("quota"); } });
failing.load();
assert.equal(failing.isHealthy(), false);
const corruptRaw = "{not valid json";
const corruptStorage = memoryStorage({ "grandLineDSA.learningProgress.v1": corruptRaw, "grandLineDSA.bookProgress.v1": JSON.stringify({ current: "3.4", statuses: { "3.4": "studied" } }) });
const corruptStore = api.createStore(corruptStorage);
corruptStore.load();
assert.equal(corruptStore.isHealthy(), false);
assert.equal(corruptStore.getSectionStatus("3.4"), "studied", "readable legacy book progress remains visible when the new record is corrupt");
assert.equal(corruptStore.setSectionStatus("3.4", "studied"), false);
assert.equal(corruptStorage.getItem("grandLineDSA.learningProgress.v1"), corruptRaw, "corrupt records must not be overwritten");
const unsupportedStorage = memoryStorage({ "grandLineDSA.learningProgress.v1": JSON.stringify({ schemaVersion: 99 }) });
const unsupportedStore = api.createStore(unsupportedStorage);
unsupportedStore.load();
assert.equal(unsupportedStore.isHealthy(), false);
assert.equal(unsupportedStorage.getItem("grandLineDSA.learningProgress.v1"), JSON.stringify({ schemaVersion: 99 }), "unsupported versions must be preserved");
console.log("Learning progress tests passed: legacy migration, statuses, hinted completion, independent mastery, unlimited attempts, and idempotent exploration.");
