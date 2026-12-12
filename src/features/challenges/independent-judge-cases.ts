import "server-only";

type JudgeCase = readonly [input: string, expected: string];

const overlapCases: readonly JudgeCase[] = [["aaaaaa\naaa\n","4"],["ab\nabab\n","0"],["AbABaBa\nBa\n","2"]];

export const independentJudgeCases: Readonly<Record<string, readonly JudgeCase[]>> = {
  "subset-sum-count:1": [["3 0\n0 0 3\n","4"],["5 4\n2 2 2 2 3\n","6"],["3 7\n1 2 3\n","0"]],
  "linked-list-remove-from-end:1": [["1 1\n7\n","EMPTY"],["4 4\n1 2 3 4\n","2 3 4"],["5 1\n2 2 -4 7 7\n","2 2 -4 7"]],
  "bounded-fifo:1": [["1 7\n?\n+ 7\n+ 2\n?\n-\n-\n?\n","EMPTY\nFULL\n7\n7\nEMPTY\nEMPTY"],["2 9\n+ 0\n+ -1\n-\n+ 2\n-\n+ 3\n-\n-\n-\n","0\n-1\n2\n3\nEMPTY"],["5 2\n-\n?\n","EMPTY\nEMPTY"]],
  "bst-delete-preorder:1": [["9 3\n8 4 12 2 6 10 15 9 11\n8 12 42\n","9 4 2 6 15 10 11"],["3 1\n5 5 5\n5\n","EMPTY"],["4 2\n9 5 3 1\n9 3\n","5 1"]],
  "heap-kth-largest:1": [["1 1\n-2147483648\n","-2147483648"],["6 6\n10 -4 3 3 7 2\n","-4"],["6 4\n9 6 6 6 2 1\n","6"]],
  "connectivity-stream:1": [["1 3\nQ 0 0\nU 0 0\nQ 0 0\n","1\n1"],["6 7\nU 0 1\nU 2 3\nU 4 5\nU 1 3\nQ 0 2\nQ 3 5\nQ 5 4\n","1\n0\n1"],["4 5\nU 0 1\nU 0 1\nQ 1 0\nQ 0 2\nQ 3 3\n","1\n0\n1"]],
  "weighted-shortest-route:1": [["4 3 0 3\n0 1 1000000000\n1 2 1000000000\n2 3 1000000000\n","3000000000"],["3 2 2 0\n0 1 0\n1 2 4\n","-1"],["5 7 0 4\n0 1 8\n0 1 6\n0 2 2\n2 1 0\n1 3 1\n3 2 0\n3 4 4\n","7"]],
  "minimum-forest-cost:1": [["4 5\n0 0 -100\n0 1 4\n0 1 -2\n2 3 1000000000\n1 0 3\n","999999998"],["4 3\n0 1 1000000000\n1 2 1000000000\n2 3 1000000000\n","3000000000"],["5 0\n","0"]],
  "probing-tombstone-queries:1": [["1 9\nA 0\nA 1\nQ 1\nD 0\nQ 0\nA -1\nQ -1\nA 0\nQ 0\n","-1\n-1\n0\n-1"],["5 9\nA -1\nA 4\nA 9\nD 4\nA 9\nQ 9\nA 14\nQ 14\nQ 4\n","1\n0\n-1"],["2 7\nA 0\nA 2\nD 0\nD 2\nQ 6\nA 6\nQ 6\n","-1\n0"]],
  "maximum-compatible-meetings:1": [["0\n","0"],["6\n-9 -7\n-7 -5\n-8 -1\n-5 -4\n-4 -3\n-4 -3\n","4"],["3\n0 3\n3 6\n2 4\n","2"]],
  "knapsack-once:1": [["1 4\n2 9\n","9"],["4 5\n2 4\n2 4\n2 4\n1 1\n","9"],["3 0\n1 9\n2 18\n3 24\n","0"]],
  "count-overlapping-pattern:1": [
    ...overlapCases,
    ["a".repeat(26000) + "b\n" + "a".repeat(3999) + "b\n", "1"],
  ],
};
