import "server-only";

import type { ChallengeRef } from "./schemas";

const guidance = {
  "array-value-at-index:1": {
    hints: [
      "The input already tells you the position of the requested value.",
      "The first valid position in a Java array is zero.",
      "Use direct indexed access.",
      "Read n and i, fill values with n integers, then print values[i].",
    ],
    solution: "Read n, i, and the array. Print values[i]. Reading the input takes Θ(n) time. Once the array exists, accessing a position takes constant time and extra space.",
  },
  "linear-search-first-match:1": {
    hints: [
      "The same key can appear more than once.",
      "An earlier matching position always wins.",
      "Use a left-to-right linear scan with an early return.",
      "For i from 0 through n − 1, print i and return if values[i] equals target. After the loop print −1.",
    ],
    solution: "Scan in increasing index order. The first equality is the smallest matching index. Return −1 when the scan finishes without a match. At worst each of n values is compared once, and only an index is needed beyond the input.",
  },
  "binary-search-insertion-point:1": {
    hints: [
      "The sorted order makes the values below the target a prefix.",
      "An equal middle value could have another equal value to its left.",
      "Use a half-open lower-bound binary search.",
      "Set low = 0 and high = n. While low < high, compute mid. If values[mid] < target, set low = mid + 1. Otherwise set high = mid. Print low.",
    ],
    solution: "Keep all positions before low strictly smaller than the target and all positions from high onward at least as large. When low and high meet, that shared index is the insertion point. Each comparison halves the unresolved span, so the search uses O(log n) comparisons and a fixed number of indices.",
  },
  "balanced-parentheses:1": {
    hints: [
      "A close can only match an opening that appeared earlier.",
      "A negative balance would show an impossible prefix.",
      "Use a counter for unmatched openings of this one bracket type.",
      "Start depth = 0. Add one for each opening and subtract one for each closing. Print false immediately if depth is negative. At the end print whether depth is zero.",
    ],
    solution: "The counter is the number of currently unmatched openings. A negative value proves a premature closing parenthesis, and a positive final count leaves openings unmatched. A single pass uses Θ(n) time in the worst case and one counter.",
  },
  "selection-sort-ascending:1": {
    hints: [
      "The first sorted position needs the smallest available value.",
      "Once a position is filled, leave that prefix alone.",
      "Use selection sort on each remaining suffix.",
      "For each i before the last position, find minimumIndex in i through n − 1. Swap a[i] and a[minimumIndex]. Print the array.",
    ],
    solution: "For every position, place the remaining minimum there. The fixed prefix contains the smallest values in sorted order. Summing n − 1 through 1 comparisons gives n(n − 1)/2, and the in-place swaps use constant extra space.",
  },
  "graph-reachable-count:1": {
    hints: [
      "An undirected edge permits movement in both directions.",
      "In a cycle, multiple frontier vertices can discover the same neighbor.",
      "Use breadth-first search with an adjacency list and visited flags.",
      "Add both directions of every edge. Mark and enqueue start. While the queue is nonempty, dequeue a vertex, increment count, and mark each unseen neighbor before enqueuing it.",
    ],
    solution: "Use a queue and mark vertices at discovery so each is enqueued once. Every reached vertex is counted on removal. In the worst case, the algorithm processes V vertices and 2E adjacency entries, so time and adjacency storage are O(V + E). The queue and flags require O(V) beyond the adjacency lists.",
  },
} satisfies Record<string, { hints: [string, string, string, string]; solution: string }>;

export function getChallengeGuidance({ challengeId, revision }: ChallengeRef) {
  const key = `${challengeId}:${revision}`;
  return Object.hasOwn(guidance, key) ? guidance[key as keyof typeof guidance] : undefined;
}
