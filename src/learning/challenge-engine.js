(function (root) {
  "use strict";
  const DIFFICULTIES = ["beginner", "intermediate", "interview"];
  const OPERATION_LABELS = {
    traverse: "Traversal", access: "Access", update: "Update",
    insert: "Insertion", delete: "Deletion",
    linearSearch: "Linear search", binarySearch: "Binary search"
  };
  const SECTION_MAP = {
    traverse: ["3.4"], access: ["3.4"], update: ["3.4"],
    insert: ["3.4"], delete: ["3.4"], linearSearch: ["11.4"],
    binarySearch: ["11.6"]
  };
  const SCENARIOS = {
    beginner: [
      { values: [4, 8, 12], index: 1, value: 9, target: 8 },
      { values: [2, 5, 7, 10], index: 2, value: 6, target: 10 },
      { values: [3, 6, 9, 12], index: 0, value: 4, target: 3 }
    ],
    intermediate: [
      { values: [1, 3, 5, 7, 9], index: 2, value: 6, target: 7 },
      { values: [2, 4, 4, 8, 10], index: 1, value: 5, target: 4 },
      { values: [5, 10, 15, 20, 25], index: 4, value: 30, target: 15 }
    ],
    interview: [
      { values: [-3, 0, 0, 4, 8, 12], index: 3, value: -1, target: 0 },
      { values: [1, 2, 2, 2, 6, 9, 11], index: 0, value: 7, target: 2 },
      { values: [-8, -2, 3, 5, 13, 21, 34], index: 6, value: 0, target: 34 }
    ]
  };
  const COMPLEXITY = { traverse: "O(n)", access: "O(1)", update: "O(1)", insert: "O(n)", delete: "O(n)", linearSearch: "O(n)", binarySearch: "O(log n)" };
  const COMPLEXITY_HINTS = {
    traverse: ["Traversal visits every element.", "The number of visits grows with array length n.", "A full pass performs work proportional to n."],
    access: ["The requested index is already known.", "A direct array index reads one slot.", "No loop or shift is required, regardless of n."],
    update: ["The index is supplied.", "Replacing one slot is a direct write.", "No scan or shift is required."],
    insert: ["Insertion may need to move existing elements.", "The worst position is the front, where the whole suffix shifts.", "Up to n elements may move, so the worst case grows linearly."],
    delete: ["Deletion may need to close the gap.", "The worst position is the front, where every later element shifts.", "Up to n - 1 elements may move."],
    linearSearch: ["The target may be at the end or absent.", "In the worst case every element is checked.", "The number of comparisons grows linearly with n."],
    binarySearch: ["The input is sorted and the search range is halved.", "Each comparison cuts the remaining range roughly in half.", "The number of halvings needed to reach one element grows logarithmically."]
  };
  const HINTS = {
    traverse: [
      "Traversal visits elements in index order; it does not change the array.",
      "Start at index 0 and move one position right after each visit.",
      "Write the values from left to right, including duplicates."
    ],
    access: [
      "An array index identifies one position, not a value.",
      "Use the supplied index directly; no search is required.",
      "Array indexing is zero-based, so index 0 is the first element."
    ],
    update: [
      "An update changes one slot and leaves the array length unchanged.",
      "Copy the original array, then replace the value at the given index.",
      "Only the indexed element changes; every other position stays the same."
    ],
    insert: [
      "Insertion creates a new slot and increases the length by one.",
      "Move elements at and after the index one position to the right.",
      "Place the new value at the requested index after shifting."
    ],
    delete: [
      "Deletion removes the indexed element and decreases the length by one.",
      "Elements after the deleted index move one position to the left.",
      "Do not keep the removed value in the resulting array."
    ],
    linearSearch: [
      "Linear search checks values from the beginning until the first match.",
      "The result is the first matching index, or -1 if no value matches.",
      "For duplicates, stop at the earliest matching position."
    ],
    binarySearch: [
      "Binary search only applies to an ascending sorted array.",
      "Compare the target with the middle element, then discard one half.",
      "Use the zero-based index of a match; return -1 if the range becomes empty."
    ]
  };
  function arrayText(values) { return "[" + values.join(", ") + "]"; }
  function compute(operation, input) {
    const a = input.values.slice();
    if (operation === "traverse") return a.join(" → ");
    if (operation === "access") return String(a[input.index]);
    if (operation === "update") { a[input.index] = input.value; return arrayText(a); }
    if (operation === "insert") { a.splice(input.index, 0, input.value); return arrayText(a); }
    if (operation === "delete") { a.splice(input.index, 1); return arrayText(a); }
    if (operation === "linearSearch") return String(a.indexOf(input.target));
    if (operation === "binarySearch") {
      let low = 0, high = a.length - 1;
      while (low <= high) {
        const mid = Math.floor(low + (high - low) / 2);
        if (a[mid] === input.target) return String(mid);
        if (a[mid] < input.target) low = mid + 1;
        else high = mid - 1;
      }
      return "-1";
    }
    throw new Error("Unsupported Array operation.");
  }
  function normalizeAnswer(value) {
    return String(value == null ? "" : value).trim().replace(/\s+/g, "").replace(/−/g, "-");
  }
  function makeChallenge(operation, difficulty, variant) {
    const scenario = SCENARIOS[difficulty][variant % SCENARIOS[difficulty].length];
    const input = {
      values: scenario.values.slice(), index: scenario.index,
      value: scenario.value, target: scenario.target
    };
    if (operation === "binarySearch") {
      input.values.sort((a, b) => a - b);
      if (difficulty === "interview") input.target = 4;
    }
    let expected = compute(operation, input);
    const label = OPERATION_LABELS[operation];
    const id = "array-" + operation + "-" + difficulty + "-" + (variant + 1);
    let detail = {
      traverse: "the order in which each element is visited",
      access: "the value stored at the requested zero-based index",
      update: "the array after replacing one value",
      insert: "the array after inserting one value at the requested index",
      delete: "the array after removing the requested index",
      linearSearch: "the first matching index, or -1 when absent",
      binarySearch: "the matching index, or -1 when the sorted search range is empty"
    }[operation];
    let prompt = "";
    if (operation === "traverse") prompt = "In what order will the traversal visit the values in " + arrayText(input.values) + "?";
    if (operation === "access") prompt = "What value is stored at index " + input.index + " in " + arrayText(input.values) + "?";
    if (operation === "update") prompt = "After setting index " + input.index + " to " + input.value + ", what is the array?";
    if (operation === "insert") prompt = "After inserting " + input.value + " at index " + input.index + ", what is the array?";
    if (operation === "delete") prompt = "After deleting the value at index " + input.index + ", what is the array?";
    if (operation === "linearSearch") prompt = "Using linear search, what is the first index of target " + input.target + " in " + arrayText(input.values) + "?";
    if (operation === "binarySearch") prompt = "Using binary search, what index contains target " + input.target + " in the sorted array " + arrayText(input.values) + "?";
    if (difficulty === "interview") {
      expected = COMPLEXITY[operation];
      detail = "worst-case time complexity";
      prompt = "What is the worst-case time complexity of " + label.toLowerCase() + " on a standard array?";
    }
    const wrong = [];
    if (operation === "access") wrong.push(String(input.values[0]), String(input.values[input.values.length - 1]), String(input.index));
    else if (operation === "linearSearch" || operation === "binarySearch") wrong.push(String(input.values.indexOf(input.target) + 1), "-1", String(input.values.length));
    else if (operation === "traverse") wrong.push(input.values.slice().reverse().join(" → "), input.values.join(", "), arrayText(input.values.slice(1)));
    else {
      const changed = input.values.slice();
      if (operation === "update") changed[input.index] = input.value + 1;
      if (operation === "insert") changed.splice(input.index + 1, 0, input.value);
      if (operation === "delete") changed.splice(Math.min(input.index + 1, changed.length - 1), 1);
      wrong.push(arrayText(changed), arrayText(input.values), arrayText(input.values.slice().reverse()));
    }
    const options = difficulty === "interview"
      ? [expected, "O(1)", "O(log n)", "O(n)", "O(n²)"].filter((value, index, list) => list.indexOf(value) === index).slice(0, 4)
      : Array.from(new Set([expected].concat(wrong))).slice(0, 4);
    while (options.length < 4) options.push("Not enough information");
    const explanations = {
      traverse: "A traversal visits each index once from left to right. The array itself is unchanged.",
      access: "Array indices are zero-based. Access reads the requested slot directly.",
      update: "An update replaces one existing slot. It does not shift elements or change length.",
      insert: "Insertion shifts the suffix right, writes the new value at the requested index, and increases length.",
      delete: "Deletion removes the selected slot and shifts the suffix left to keep the array contiguous.",
      linearSearch: "Linear search checks from index 0 upward and returns the first matching index.",
      binarySearch: "Binary search compares the middle value and narrows the sorted search interval until it finds the target or the interval is empty."
    };
    return {
      id: id, title: label + " · " + difficulty + " " + (variant + 1),
      structure: "Array", operation: operation, operationLabel: label,
      difficulty: difficulty, sectionIds: SECTION_MAP[operation].slice(),
      description: difficulty === "interview" ? "Interview check: analyze the worst-case cost of an Array operation." : "Predict the result of one Array operation.",
      prompt: prompt, inputs: {
        values: input.values.join(", "),
        argument: operation === "access" || operation === "update" || operation === "insert" || operation === "delete" ? String(input.index) : String(input.target),
        value: operation === "update" || operation === "insert" ? String(input.value) : ""
      },
      expectedAnswer: expected, options: options, hints: (difficulty === "interview" ? COMPLEXITY_HINTS[operation] : HINTS[operation]).slice(),
      explanation: explanations[operation] + (difficulty === "interview" ? " Worst-case time complexity: " + expected + "." : ""), resultFocus: detail,
      misconception: difficulty === "interview"
        ? "Distinguish direct indexed work, a full scan, element shifting, and repeatedly halving a sorted search range."
        : operation === "binarySearch"
          ? "Binary search requires ascending input and narrows a range; it is not a scan from the first element."
          : "Check the zero-based index and whether the operation changes the array length or only reads it.",
      generated: variant > 0
    };
  }
  const challenges = [];
  ["beginner", "intermediate", "interview"].forEach(function (difficulty) {
    Object.keys(OPERATION_LABELS).forEach(function (operation, index) {
      challenges.push(makeChallenge(operation, difficulty, index % 3));
    });
  });
  const byId = new Map(challenges.map(item => [item.id, item]));
  function list(filters) {
    const options = filters || {};
    return challenges.filter(function (item) {
      return (!options.difficulty || options.difficulty === "all" || item.difficulty === options.difficulty)
        && (!options.sectionId || item.sectionIds.includes(options.sectionId))
        && (!options.operation || options.operation === item.operation);
    }).map(item => JSON.parse(JSON.stringify(item)));
  }
  function get(id) {
    const item = byId.get(id);
    return item ? JSON.parse(JSON.stringify(item)) : null;
  }
  function evaluate(id, answer) {
    const item = byId.get(id);
    if (!item) throw new Error("Challenge not found.");
    const correct = normalizeAnswer(answer) === normalizeAnswer(item.expectedAnswer);
    return {
      correct: correct,
      expectedAnswer: item.expectedAnswer,
      feedback: correct
        ? "Correct. Your result matches the expected " + item.resultFocus + "."
        : "Not quite. Re-check the index boundaries and the effect of this operation. " + item.misconception,
      explanation: item.explanation
    };
  }
  root.GrandLineChallengeEngine = {
    difficulties: DIFFICULTIES.slice(),
    operations: JSON.parse(JSON.stringify(OPERATION_LABELS)),
    list: list, get: get, evaluate: evaluate,
    normalizeAnswer: normalizeAnswer
  };
})(typeof window !== "undefined" ? window : globalThis);
