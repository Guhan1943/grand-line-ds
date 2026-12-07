(function (global) {
  "use strict";

  function diff(before, after) {
    const changes = [];
    const size = Math.max(before.length, after.length);
    for (let index = 0; index < size; index++) {
      if (before[index] !== after[index] || index >= before.length || index >= after.length) {
        changes.push({ index: index, before: before[index], after: after[index] });
      }
    }
    return { changes: changes, beforeLength: before.length, afterLength: after.length };
  }

  function buildHistory(steps, interval) {
    const every = Number.isInteger(interval) && interval > 0 ? interval : 8;
    const snapshots = [];
    const changes = steps.map(function (step, index) {
      if (index === 0 || index % every === 0) {
        snapshots.push({ sequence: index, state: step.afterState.slice() });
      }
      return Object.assign({ sequence: index }, diff(step.beforeState, step.afterState));
    });
    return { interval: every, snapshots: snapshots, changes: changes, length: steps.length };
  }

  function reconstruct(history, sequence) {
    if (!history || !Number.isInteger(sequence) || sequence < 0 || sequence >= history.length) {
      throw new RangeError("History sequence is outside the available steps.");
    }
    let snapshot = null;
    for (let i = 0; i < history.snapshots.length; i++) {
      if (history.snapshots[i].sequence <= sequence) snapshot = history.snapshots[i];
      else break;
    }
    if (!snapshot) throw new Error("History is missing its initial snapshot.");
    const state = snapshot.state.slice();
    for (let index = snapshot.sequence + 1; index <= sequence; index++) {
      const change = history.changes[index];
      change.changes.forEach(function (item) {
        if (item.after === undefined && item.index >= change.afterLength) return;
        state[item.index] = item.after;
      });
      state.length = change.afterLength;
    }
    return state;
  }

  const api = { diff: diff, buildHistory: buildHistory, reconstruct: reconstruct };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.ArrayExecutionHistory = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
