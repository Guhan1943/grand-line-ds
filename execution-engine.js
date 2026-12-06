(function (global) {
  "use strict";

  const JavaReference = global.ArrayJavaReference || (typeof require === "function" ? require("./java-reference.js") : null);
  const MAX_ARRAY_SIZE = 20;
  const PSEUDOCODE = {
    traverse: [
      "for (int i = 0; i < array.length; i++) {",
      "    visit(array[i]);",
      "}"
    ],
    access: [
      "int value = array[index];",
      "return value;"
    ],
    update: [
      "array[index] = newValue;",
      "return array;"
    ],
    linearSearch: [
      "for (int i = 0; i < array.length; i++) {",
      "    if (array[i] == target) {",
      "        return i;",
      "    }",
      "}",
      "return -1;"
    ],
    binarySearch: [
      "int low = 0, high = array.length - 1;",
      "while (low <= high) {",
      "    int mid = low + (high - low) / 2;",
      "    if (array[mid] == target) return mid;",
      "    if (array[mid] < target) low = mid + 1;",
      "    else high = mid - 1;",
      "}",
      "return -1;"
    ],
    insert: [
      "for (int i = array.length - 1; i >= index; i--) {",
      "    array[i + 1] = array[i];",
      "}",
      "array[index] = value;"
    ],
    delete: [
      "for (int i = index; i < array.length - 1; i++) {",
      "    array[i] = array[i + 1];",
      "}",
      "array[array.length - 1] is removed;"
    ]
  };

  const COMPLEXITY = {
    traverse: { best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(1)" },
    access: { best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(1)" },
    update: { best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(1)" },
    linearSearch: { best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)" },
    binarySearch: { best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(1)" },
    insert: { best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)" },
    delete: { best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)" }
  };

  function clone(array) { return array.slice(); }
  function integer(value, field) {
    if (typeof value === "number" && Number.isSafeInteger(value)) return value;
    if (typeof value === "string" && /^[+-]?\d+$/.test(value.trim())) {
      const parsed = Number(value.trim());
      if (Number.isSafeInteger(parsed)) return parsed;
    }
    throw new Error(field + " must be a whole number.");
  }
  function validateInput(input) {
    if (!input || typeof input !== "object") throw new Error("Provide operation inputs.");
    const raw = input.values;
    let values;
    if (Array.isArray(raw)) {
      values = raw.map((value, index) => integer(value, "Array value at index " + index));
    } else if (typeof raw === "string") {
      if (!raw.trim()) values = [];
      else {
        const parts = raw.split(",");
        if (parts.some(part => !part.trim())) throw new Error("Remove empty values between commas.");
        values = parts.map((part, index) => integer(part, "Array value at index " + index));
      }
    } else {
      throw new Error("Array values must be entered as comma-separated integers.");
    }
    if (values.length > MAX_ARRAY_SIZE) throw new Error("Use at most " + MAX_ARRAY_SIZE + " array values.");
    const operation = input.operation;
    const allowed = ["traverse", "access", "update", "linearSearch", "binarySearch", "insert", "delete"];
    if (!allowed.includes(operation)) throw new Error("Choose a supported Array operation.");
    const arg = input.argument === undefined || input.argument === null || input.argument === "" ? null : integer(input.argument, operation === "linearSearch" || operation === "binarySearch" ? "Target" : "Index");
    let value = null;
    if (operation === "update" || operation === "insert") value = integer(input.value, operation === "update" ? "New value" : "Inserted value");
    if (["access", "update", "insert", "delete"].includes(operation)) {
      if (arg === null) throw new Error("Enter an index.");
      const upper = operation === "insert" ? values.length : values.length - 1;
      if (arg < 0 || arg > upper) throw new Error("Index must be between 0 and " + upper + ".");
    }
    if (operation === "insert" && values.length >= MAX_ARRAY_SIZE) throw new Error("Insertion would exceed the " + MAX_ARRAY_SIZE + "-element limit.");
    if ((operation === "linearSearch" || operation === "binarySearch") && arg === null) throw new Error("Enter a target value.");
    if (operation === "binarySearch") {
      for (let i = 1; i < values.length; i++) {
        if (values[i - 1] > values[i]) throw new Error("Binary search requires ascending order. Sort explicitly before building steps; the input will not be changed automatically.");
      }
    }
    return { values: values, operation: operation, argument: arg, value: value };
  }

  function build(input) {
    const config = validateInput(input);
    const operation = config.operation;
    const state = clone(config.values);
    const steps = [];
    let operations = 0;
    let comparisons = 0;
    let result = null;

    function emit(type, nextState, variables, line, explanation, opDelta, compareDelta) {
      const before = clone(state);
      if (nextState) {
        state.length = 0;
        nextState.forEach(item => state.push(item));
      }
      operations += opDelta || 0;
      comparisons += compareDelta || 0;
      const after = clone(state);
      const sequence = steps.length;
      steps.push({
        id: "array-" + operation + "-" + String(sequence + 1).padStart(3, "0"),
        sequence: sequence,
        eventType: type,
        beforeState: before,
        afterState: after,
        changes: (function () {
          const items = [];
          const size = Math.max(before.length, after.length);
          for (let index = 0; index < size; index++) {
            if (before[index] !== after[index] || index >= before.length || index >= after.length) {
              items.push({ index: index, before: before[index], after: after[index] });
            }
          }
          return items;
        })(),
        variables: Object.assign({}, variables || {}),
        pseudocodeLine: line,
        javaLine: JavaReference ? JavaReference.getLine(operation, line) : null,
        explanation: explanation,
        counters: { operations: operations, comparisons: comparisons, total: operations + comparisons }
      });
    }

    emit("start", null, { length: state.length }, 0,
      state.length ? "Start with the supplied array. Indices begin at 0." : "Start with an empty array.", 0, 0);

    if (operation === "traverse") {
      if (!state.length) emit("empty", null, { index: null }, 0, "There are no elements to visit.", 0, 0);
      let i = 0;
      while (i < state.length) {
        emit("loop-condition", null, { index: i, length: state.length, continues: true }, 0, "Check whether index " + i + " is below length " + state.length + ".", 0, 1);
        emit("visit", null, { index: i, value: state[i] }, 1, "Visit index " + i + " and read value " + state[i] + ".", 1, 0);
        i++;
      }
      emit("loop-condition", null, { index: i, length: state.length, continues: false }, 0, "Index " + i + " is no longer below the array length. Traversal stops.", 0, 1);
      result = { visited: state.length };
    } else if (operation === "access") {
      const found = state[config.argument];
      emit("access", null, { index: config.argument, value: found }, 0, "Read the element stored at index " + config.argument + ".", 1, 0);
      result = { index: config.argument, value: found };
    } else if (operation === "update") {
      const oldValue = state[config.argument];
      emit("select", null, { index: config.argument, oldValue: oldValue, newValue: config.value }, 0, "Select index " + config.argument + ". Its current value is " + oldValue + ".", 0, 0);
      const next = clone(state);
      next[config.argument] = config.value;
      emit("assign", next, { index: config.argument, oldValue: oldValue, newValue: config.value }, 0, "Assign " + config.value + " to index " + config.argument + ".", 1, 0);
      result = { index: config.argument, oldValue: oldValue, value: config.value };
    } else if (operation === "linearSearch") {
      let foundIndex = -1;
      let i = 0;
      while (i < state.length) {
        emit("loop-condition", null, { index: i, length: state.length, continues: true }, 0, "Check whether index " + i + " is below length " + state.length + ".", 0, 1);
        const current = state[i];
        const match = current === config.argument;
        emit("compare", null, { index: i, value: current, target: config.argument, matched: match }, 1,
          "Compare " + current + " at index " + i + " with target " + config.argument + ".", 1, 1);
        if (match) {
          foundIndex = i;
          emit("match", null, { index: i, value: current, target: config.argument }, 2, "The target matches at index " + i + ". Stop searching.", 0, 0);
          break;
        }
        i++;
      }
      if (foundIndex < 0) {
        emit("loop-condition", null, { index: i, length: state.length, continues: false }, 0, "Index " + i + " reached the array length. Stop searching.", 0, 1);
        emit("not-found", null, { target: config.argument }, 5, "The target was not found after checking every element.", 0, 0);
      }
      result = { index: foundIndex, found: foundIndex >= 0 };
    } else if (operation === "binarySearch") {
      let low = 0;
      let high = state.length - 1;
      let foundIndex = -1;
      emit("bounds", null, { low: low, high: high }, 0, "Initialize the search range from the first to the last index.", 0, 0);
      while (low <= high) {
        emit("condition", null, { low: low, high: high }, 1, "Check whether low (" + low + ") is less than or equal to high (" + high + ").", 0, 1);
        const mid = low + Math.floor((high - low) / 2);
        emit("midpoint", null, { low: low, high: high, mid: mid, value: state[mid] }, 2, "Choose the middle index: " + mid + ".", 1, 0);
        const current = state[mid];
        emit("compare", null, { low: low, high: high, mid: mid, value: current, target: config.argument, matched: current === config.argument }, 3,
          "Compare middle value " + current + " with target " + config.argument + ".", 1, 1);
        if (current === config.argument) {
          foundIndex = mid;
          emit("match", null, { low: low, high: high, mid: mid, value: current }, 3, "Target found at middle index " + mid + ".", 0, 0);
          break;
        }
        if (current < config.argument) {
          emit("compare-direction", null, { mid: mid, value: current, target: config.argument, relation: "less" }, 4,
            "Compare " + current + " with " + config.argument + ": the middle value is smaller.", 0, 1);
          low = mid + 1;
          emit("move-low", null, { low: low, high: high, mid: mid }, 4, "The middle value is smaller. Discard the left half by moving low to " + low + ".", 1, 0);
        } else {
          emit("compare-direction", null, { mid: mid, value: current, target: config.argument, relation: "greater" }, 5,
            "Compare " + current + " with " + config.argument + ": the middle value is larger.", 0, 1);
          high = mid - 1;
          emit("move-high", null, { low: low, high: high, mid: mid }, 5, "The middle value is larger. Discard the right half by moving high to " + high + ".", 1, 0);
        }
      }
      if (foundIndex < 0) {
        emit("condition", null, { low: low, high: high, continues: false }, 1,
          "Check the loop boundary: low (" + low + ") is now greater than high (" + high + "), so the search stops.", 0, 1);
        emit("not-found", null, { low: low, high: high, target: config.argument }, 7, "The search range is empty. The target is not present.", 0, 0);
      }
      result = { index: foundIndex, found: foundIndex >= 0 };
    } else if (operation === "insert") {
      const index = config.argument;
      let i = state.length - 1;
      while (i >= index) {
        emit("loop-condition", null, { index: i, targetIndex: index, continues: true }, 0, "Check whether index " + i + " is at or after insertion index " + index + ".", 0, 1);
        const next = clone(state);
        next[i + 1] = next[i];
        emit("shift-right", next, { from: i, to: i + 1, value: state[i], index: index }, 1,
          "Copy value " + state[i] + " from index " + i + " to index " + (i + 1) + ".", 1, 0);
        i--;
      }
      emit("loop-condition", null, { index: i, targetIndex: index, continues: false }, 0, "Index " + i + " is before the insertion index. Shifting stops.", 0, 1);
      const next = clone(state);
      next[index] = config.value;
      if (index === next.length) next.push(config.value);
      emit("insert", next, { index: index, value: config.value }, 3,
        "Write " + config.value + " at index " + index + ".", 1, 0);
      result = { index: index, value: config.value };
    } else if (operation === "delete") {
      const index = config.argument;
      const removed = state[index];
      emit("select-delete", null, { index: index, value: removed }, 0, "Select value " + removed + " at index " + index + " for removal.", 0, 0);
      let i = index;
      while (i < state.length - 1) {
        emit("loop-condition", null, { index: i, length: state.length, continues: true }, 0, "Check whether index " + i + " is before the final occupied slot.", 0, 1);
        const next = clone(state);
        next[i] = next[i + 1];
        emit("shift-left", next, { from: i + 1, to: i, value: state[i + 1] }, 1,
          "Copy value " + state[i + 1] + " from index " + (i + 1) + " to index " + i + ".", 1, 0);
        i++;
      }
      emit("loop-condition", null, { index: i, length: state.length, continues: false }, 0, "Index " + i + " reached the final slot. Shifting stops.", 0, 1);
      const next = clone(state);
      next.pop();
      emit("remove-last", next, { index: next.length, removed: removed }, 3,
        "Remove the now-duplicated final slot. The logical array length decreases by one.", 1, 0);
      result = { index: index, removed: removed };
    }

    const finalState = clone(state);
    emit("complete", null, { result: result }, PSEUDOCODE[operation].length - 1, "Operation complete. You can replay or build another example.", 0, 0);
    return {
      operation: operation,
      input: { values: clone(config.values), argument: config.argument, value: config.value },
      steps: steps,
      finalState: finalState,
      result: result,
      counters: { operations: operations, comparisons: comparisons, total: operations + comparisons },
      pseudocode: clone(PSEUDOCODE[operation]),
      complexity: Object.assign({}, COMPLEXITY[operation])
    };
  }

  const api = { MAX_ARRAY_SIZE: MAX_ARRAY_SIZE, PSEUDOCODE: PSEUDOCODE, COMPLEXITY: COMPLEXITY, validateInput: validateInput, build: build };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.ArrayExecutionEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
