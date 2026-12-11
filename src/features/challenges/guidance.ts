import "server-only";

import type { ChallengeRef } from "./schemas";

const guidance = {
  "array-value-at-index:1": {
    hints: ["Use the supplied index directly.", "Java arrays start at index zero.",
      "Read the array and print the value at the supplied index."],
    solution: "Read n, i, and the array. Print values[i]. Reading the input takes O(n) time. Once the array is available, the lookup uses O(1) time and O(1) additional space.",
  },
  "linear-search-first-match:1": {
    hints: ["Visit the elements in input order.", "Stop as soon as the current value equals the target.",
      "Return the current zero-based index on a match. Use -1 when the scan finishes without one."],
    solution: "Scan from index zero to n − 1. On equality, print that index and return. Print -1 after an unsuccessful scan. The scan performs O(n) comparisons in the worst case and uses O(1) additional space.",
  },
  "binary-search-insertion-point:1": {
    hints: ["The sorted order makes values below the target a prefix.", "Maintain a half-open candidate interval [low, high). When values[mid] is smaller, move low past mid.",
      "Otherwise set high to mid, so an equal value remains a candidate. At termination print low."],
    solution: "Start with low = 0 and high = n. While low < high, compare values[low + (high − low) / 2] to the target. Advance low past a smaller middle value, otherwise move high to the middle. The final low is the insertion index. The search takes O(log n) comparisons and O(1) additional space.",
  },
  "balanced-parentheses:1": {"hints":["Track how many openings are waiting for their closing parentheses.","On a closing parenthesis, check that the count is positive before decreasing it.","The count must be zero after processing the final character."],"solution":"Start with zero openings. Increment for (, decrement for ), and stop with false if the count becomes negative. Print true only when the final count is zero. One type of bracket needs only a counter."},
  "selection-sort-ascending:1": {"hints":["Use one pass for each position to fill.","Scan the remaining suffix to find its minimum index.","Swap its value into the current position before starting the next pass."],"solution":"For each i, find the smallest value in indices i through n − 1 and swap it with a[i]. The prefix through i is now sorted and contains the smallest i + 1 values. Print the array in order."},
  "graph-reachable-count:1": {"hints":["Build an adjacency list and add each undirected edge in both directions.","Mark the start and add it to a queue. Mark each new neighbor before adding it.","Count removals from the queue until it is empty."],"solution":"Use a queue for breadth-first search. Mark each vertex as soon as it is scheduled, so cycles and repeated edges cannot add it twice. Increment the count for each vertex removed. The time is O(V + E) with adjacency lists."},
} satisfies Record<string, { hints: string[]; solution: string }>;

export function getChallengeGuidance({ challengeId, revision }: ChallengeRef) {
  const key = `${challengeId}:${revision}`;
  return Object.hasOwn(guidance, key) ? guidance[key as keyof typeof guidance] : undefined;
}
