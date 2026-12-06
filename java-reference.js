(function (global) {
  "use strict";

  const REFERENCES = {
    traverse: {
      label: "Array traversal",
      code: [
        "static void traverse(int[] array) {",
        "    for (int i = 0; i < array.length; i++) {",
        "        System.out.println(array[i]);",
        "    }",
        "}"
      ],
      lineMap: [2, 3, 4]
    },
    access: {
      label: "Indexed access",
      code: [
        "static int access(int[] array, int index) {",
        "    int value = array[index];",
        "    return value;",
        "}"
      ],
      lineMap: [2, 3]
    },
    update: {
      label: "Array update",
      code: [
        "static int[] update(int[] array, int index, int newValue) {",
        "    array[index] = newValue;",
        "    return array;",
        "}"
      ],
      lineMap: [2, 3]
    },
    linearSearch: {
      label: "Linear search",
      code: [
        "static int linearSearch(int[] array, int target) {",
        "    for (int i = 0; i < array.length; i++) {",
        "        if (array[i] == target) {",
        "            return i;",
        "        }",
        "    }",
        "    return -1;",
        "}"
      ],
      lineMap: [2, 3, 4, 5, 6, 7]
    },
    binarySearch: {
      label: "Binary search",
      code: [
        "static int binarySearch(int[] array, int target) {",
        "    int low = 0, high = array.length - 1;",
        "    while (low <= high) {",
        "        int mid = low + (high - low) / 2;",
        "        if (array[mid] == target) return mid;",
        "        if (array[mid] < target) low = mid + 1;",
        "        else high = mid - 1;",
        "    }",
        "    return -1;",
        "}"
      ],
      lineMap: [2, 3, 4, 5, 6, 7, 8, 9]
    },
    insert: {
      label: "Array insertion",
      code: [
        "static int[] insert(int[] array, int index, int value) {",
        "    int[] result = java.util.Arrays.copyOf(array, array.length + 1);",
        "    for (int i = array.length - 1; i >= index; i--) {",
        "        result[i + 1] = result[i];",
        "    }",
        "    result[index] = value;",
        "    return result;",
        "}"
      ],
      lineMap: [3, 4, 5, 6]
    },
    delete: {
      label: "Array deletion",
      code: [
        "static int[] delete(int[] array, int index) {",
        "    int[] result = java.util.Arrays.copyOf(array, array.length);",
        "    for (int i = index; i < result.length - 1; i++) {",
        "        result[i] = result[i + 1];",
        "    }",
        "    return java.util.Arrays.copyOf(result, result.length - 1);",
        "}"
      ],
      lineMap: [3, 4, 5, 6]
    }
  };

  function get(operation) {
    const item = REFERENCES[operation];
    if (!item) throw new Error("No Java reference is available for this operation.");
    return {
      operation: operation,
      label: item.label,
      lines: item.code.slice(),
      code: item.code.join("\n"),
      lineMap: item.lineMap.slice()
    };
  }

  function getLine(operation, pseudocodeLine) {
    const item = REFERENCES[operation];
    if (!item || !Number.isInteger(pseudocodeLine) || pseudocodeLine < 0) return null;
    return item.lineMap[pseudocodeLine] || null;
  }

  function list() {
    return Object.keys(REFERENCES).map(function (operation) {
      return { operation: operation, label: REFERENCES[operation].label, code: REFERENCES[operation].code.join("\n") };
    });
  }

  const api = { get: get, getLine: getLine, list: list };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.ArrayJavaReference = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
