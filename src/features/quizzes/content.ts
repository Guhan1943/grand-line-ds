import { additionalChecks } from "./additional-checks";

export type QuizSeed = {
  id: string;
  topicId: string;
  title: string;
  description: string;
  questions: {
    id: string;
    lessonId: string;
    prompt: string;
    options: { id: string; text: string }[];
    correctAnswer: string;
    explanation: string;
  }[];
};

export const starterQuizzes: QuizSeed[] = [
  {
    id: "algorithm-analysis-check",
    topicId: "algorithm-analysis",
    title: "Algorithm Analysis Check",
    description: "Check your understanding of asymptotic growth and input size.",
    questions: [
      { id: "analysis-q1", lessonId: "1.14", prompt: "What does Big O describe?", options: [{ id: "a", text: "An asymptotic upper bound on growth" }, { id: "b", text: "The exact runtime on every machine" }, { id: "c", text: "Only the best-case runtime" }, { id: "d", text: "The amount of source code" }], correctAnswer: "a", explanation: "Big O gives an asymptotic upper bound, commonly used to describe worst-case growth." },
      {
        id: "analysis-q2",
        lessonId: "1.16",
        prompt: "What is the tight time bound for a scan that visits all n array elements and does constant work at each one?",
        options: [
          { id: "constant", text: "Θ(1)" },
          { id: "logarithmic", text: "Θ(log n)" },
          { id: "linear", text: "Θ(n)" },
          { id: "quadratic", text: "Θ(n²)" },
        ],
        correctAnswer: "linear",
        explanation: "Visiting all n elements takes time proportional to n. Θ(n) expresses both an upper and a lower bound.",
      },
      { id: "analysis-q3", lessonId: "1.10", prompt: "When comparing growth rates as n becomes large, which term dominates n² + 5n + 8?", options: [{ id: "a", text: "8" }, { id: "b", text: "5n" }, { id: "c", text: "n²" }, { id: "d", text: "All terms equally" }], correctAnswer: "c", explanation: "The quadratic term grows faster than the linear and constant terms." },
      {
        id: "analysis-sorted-cost", lessonId: "1.6",
        prompt: "An already sorted array holds 15 distinct values. For a target beyond the largest value, how many keys will an inclusive binary search inspect before reporting absence?",
        options: [
          { id: "a", text: "3" },
          { id: "b", text: "4" },
          { id: "c", text: "7" },
          { id: "d", text: "15" },
        ],
        correctAnswer: "b",
        explanation: "The candidate spans have lengths 15, 7, 3, and 1. After the fourth comparison no candidate remains.",
      },
    ],
  },
  {
    id: "arrays-check",
    topicId: "arrays",
    title: "Arrays Check",
    description: "Check valid indices, insertion costs, and what happens when a dynamic array grows.",
    questions: [
      {
        id: "arrays-q1",
        lessonId: "3.4",
        prompt: "For a zero-indexed array of length n, when is n − 1 a valid index?",
        options: [
          { id: "always", text: "For every length, including zero" },
          { id: "even", text: "Only when n is even" },
          { id: "nonempty", text: "Only when n is greater than zero" },
          { id: "never", text: "For no length" },
        ],
        correctAnswer: "nonempty",
        explanation: "For n > 0, valid indices run from 0 through n − 1. An empty array has no valid indices.",
      },
      { id: "arrays-q2", lessonId: "3.4", prompt: "What is the typical time complexity of reading an array item by index?", options: [{ id: "a", text: "O(1)" }, { id: "b", text: "O(log n)" }, { id: "c", text: "O(n)" }, { id: "d", text: "O(n log n)" }], correctAnswer: "a", explanation: "Arrays support direct indexed access in constant time." },
      { id: "arrays-q3", lessonId: "3.4", prompt: "Inserting at the beginning of a packed array usually requires what?", options: [{ id: "a", text: "No movement of existing elements" }, { id: "b", text: "Shifting existing elements" }, { id: "c", text: "Sorting the array" }, { id: "d", text: "Reversing the array" }], correctAnswer: "b", explanation: "Existing values generally shift right to make room, so insertion takes linear time." },
      {
        id: "arrays-resize",
        lessonId: "3.4",
        prompt: "A dynamic array has size 4 and capacity 4. It doubles capacity when full. After appending one element, what are its size, capacity, and number of existing elements copied?",
        options: [
          { id: "a", text: "Size 5, capacity 5, 4 copied" },
          { id: "b", text: "Size 8, capacity 8, 4 copied" },
          { id: "c", text: "Size 5, capacity 8, 5 copied" },
          { id: "d", text: "Size 5, capacity 8, 4 copied" },
        ],
        correctAnswer: "d",
        explanation: "Allocate eight slots, copy the four old values, then write the new value at index 4. Size counts the five stored elements.",
      },
      {
        id: "arrays-amortized",
        lessonId: "3.4",
        prompt: "With capacity doubling, how does the cost of an append that grows a size-n array compare with the amortized cost per append?",
        options: [
          { id: "a", text: "Θ(n) for the growing append and Θ(1) amortized per append" },
          { id: "b", text: "Θ(1) for the growing append and Θ(1) amortized per append" },
          { id: "c", text: "Θ(n) for the growing append and Θ(n) amortized per append" },
          { id: "d", text: "Θ(log n) for the growing append and Θ(log n) amortized per append" },
        ],
        correctAnswer: "a",
        explanation: "A growing append copies n existing values. Over many appends the copy counts form a geometric series, so the total work grows linearly with the number of appends.",
      },
    ],
  },
  {
    id: "recursion-check",
    topicId: "recursion",
    title: "Recursion Check",
    description: "Test base cases, recursive progress, and call-stack behavior.",
    questions: [
      { id: "recursion-q1", lessonId: "2.4", prompt: "What is the main role of a base case?", options: [{ id: "a", text: "Stop recursion for a solved or smallest input" }, { id: "b", text: "Increase the input size" }, { id: "c", text: "Create another recursive call" }, { id: "d", text: "Store every result in a global variable" }], correctAnswer: "a", explanation: "A base case returns directly and prevents recursive calls from continuing forever." },
      { id: "recursion-q2", lessonId: "2.4", prompt: "What must be true of a recursive call for a simple terminating argument?", options: [{ id: "a", text: "It must make progress toward a base case" }, { id: "b", text: "It must use more memory than the prior call" }, { id: "c", text: "It must call itself twice" }, { id: "d", text: "It must return a constant" }], correctAnswer: "a", explanation: "Each recursive path needs a decreasing measure or another argument that guarantees reaching a base case." },
      { id: "recursion-q3", lessonId: "2.5", prompt: "What usually determines the auxiliary stack space of a recursive algorithm?", options: [{ id: "a", text: "The maximum number of simultaneously active calls" }, { id: "b", text: "The number of comments" }, { id: "c", text: "The number of base cases only" }, { id: "d", text: "The name of the method" }], correctAnswer: "a", explanation: "Active calls remain on the call stack until they return; maximum call depth determines stack usage." },
    ],
  },
  {
    id: "sorting-check",
    topicId: "sorting",
    title: "Sorting Check",
    description: "Compare common sorting behavior and algorithm guarantees.",
    questions: [
      { id: "sorting-q1", lessonId: "10.9", prompt: "What is the worst-case time complexity of merge sort?", options: [{ id: "a", text: "O(1)" }, { id: "b", text: "O(log n)" }, { id: "c", text: "O(n log n)" }, { id: "d", text: "O(n² log n)" }], correctAnswer: "c", explanation: "Merge sort divides into logarithmically many levels and merges n items per level." },
      { id: "sorting-q2", lessonId: "10.4", prompt: "Which property does a stable sort preserve?", options: [{ id: "a", text: "The original order of equal-key items" }, { id: "b", text: "The original array length only" }, { id: "c", text: "The largest item at index zero" }, { id: "d", text: "Constant auxiliary space" }], correctAnswer: "a", explanation: "Stability preserves relative order among elements with equal sort keys." },
      { id: "sorting-q3", lessonId: "10.11", prompt: "What is a common worst-case time complexity for quicksort with consistently poor pivots?", options: [{ id: "a", text: "O(log n)" }, { id: "b", text: "O(n)" }, { id: "c", text: "O(n log n)" }, { id: "d", text: "O(n²)" }], correctAnswer: "d", explanation: "Highly unbalanced partitions can produce quadratic work." },
      {
        id: "sorting-selection-stability", lessonId: "10.6",
        prompt: "Standard selection sort swaps the suffix minimum into place. Which tags appear after the first swap on [3a, 3b, 1]?",
        options: [
          { id: "a", text: "[1, 3a, 3b]" },
          { id: "b", text: "[3b, 3a, 1]" },
          { id: "c", text: "[1, 3b, 3a]" },
          { id: "d", text: "[3a, 1, 3b]" },
        ],
        correctAnswer: "c",
        explanation: "The minimum 1 exchanges with 3a. Even though the keys labeled a and b are equal, the swap reverses their relative order.",
      },
    ],
  },
  // Move the existing traversal question IDs before assigning their old slots in the Graph Basics check.
  {
    id: "graph-algorithms-check",
    topicId: "graph-algorithms",
    title: "Graph Traversal Check",
    description: "Trace a breadth-first search through a cycle and check when vertices join the queue.",
    questions: [
      {
        id: "graph-traversal-queue-trace",
        lessonId: "9.5",
        prompt: "An undirected graph has edges A–B, A–C, B–C, and B–D. Start BFS at A, scan neighbors alphabetically, and mark vertices visited when enqueued. What is the queue, front first, after processing A and then B?",
        options: [
          { id: "a", text: "[C, C, D]" },
          { id: "b", text: "[C, D]" },
          { id: "c", text: "[D, C]" },
          { id: "d", text: "[D]" },
        ],
        correctAnswer: "b",
        explanation: "Processing A puts B and C in the queue. Processing B skips already discovered A and C and adds D behind C.",
      },
      { id: "graphs-q2", lessonId: "9.5", prompt: "Which data structure is commonly used by breadth-first search?", options: [{ id: "a", text: "Queue" }, { id: "b", text: "Min-heap in every implementation" }, { id: "c", text: "Call stack only" }, { id: "d", text: "Hash map as the worklist" }], correctAnswer: "a", explanation: "A queue processes discovered vertices in first-in, first-out order." },
      { id: "graphs-q3", lessonId: "9.5", prompt: "Why should a graph traversal track visited vertices?", options: [{ id: "a", text: "To avoid revisiting vertices and looping on cycles" }, { id: "b", text: "To sort every adjacency list" }, { id: "c", text: "To make every graph a tree" }, { id: "d", text: "To remove all edges" }], correctAnswer: "a", explanation: "Visited tracking prevents repeated work and infinite traversal around cycles." },
    ],
  },
  {
    id: "graphs-check",
    topicId: "graphs",
    title: "Graph Representations Check",
    description: "Translate edges into lists and matrices and compare representation costs.",
    questions: [
      { id: "graphs-q1", lessonId: "9.4", prompt: "For a sparse graph, which representation is often space-efficient?", options: [{ id: "a", text: "Adjacency lists" }, { id: "b", text: "A full n × n matrix" }, { id: "c", text: "A sorted edge matrix with empty cells" }, { id: "d", text: "A stack of all possible paths" }], correctAnswer: "a", explanation: "Adjacency lists use space proportional to vertices plus edges, O(V + E)." },
      {
        id: "graph-representation-undirected",
        lessonId: "9.4",
        prompt: "Which entries represent the undirected edge 0–2?",
        options: [
          { id: "a", text: "Only 2 in list[0] and only matrix[0][2]" },
          { id: "b", text: "Both list entries, but only matrix[0][2]" },
          { id: "c", text: "2 in list[0] and 0 in list[2], with both matrix[0][2] and matrix[2][0] set" },
          { id: "d", text: "2 in list[2] and 0 in list[0], with both diagonal matrix entries set" },
        ],
        correctAnswer: "c",
        explanation: "An undirected edge is present in both directions, so both lists receive an entry and the corresponding matrix cells are symmetric.",
      },
      {
        id: "graph-representation-lookup",
        lessonId: "9.4",
        prompt: "A graph is dense, memory for a full matrix is available, and you frequently test whether a given pair has an edge. Which representation gives constant-time tests by indexing?",
        options: [
          { id: "a", text: "An unsorted edge list" },
          { id: "b", text: "An adjacency matrix" },
          { id: "c", text: "An adjacency list with unsorted arrays for neighbors" },
          { id: "d", text: "An array holding only vertex degrees" },
        ],
        correctAnswer: "b",
        explanation: "A matrix directly addresses cell [u][v]. An unsorted adjacency list may have to scan u’s neighbors.",
      },
    ],
  },
  {
    id: "dynamic-programming-check",
    topicId: "dynamic-programming",
    title: "Dynamic Programming Check",
    description: "Identify repeated subproblems, fill a coin change state, and read the result of a small LCS table.",
    questions: [
      {
        id: "dp-overlapping-fibonacci",
        lessonId: "19.5",
        prompt: "In naive Fibonacci recursion, F(5) calls F(4) and F(3), and F(4) also calls F(3). What should a memoized implementation do on the second visit to F(3)?",
        options: [
          { id: "a", text: "Skip F(3) and use zero for its result" },
          { id: "b", text: "Recompute F(3) because its caller is different" },
          { id: "c", text: "Reuse the previously computed value for F(3)" },
          { id: "d", text: "Use the saved result for F(4) in place of F(3)" },
        ],
        correctAnswer: "c",
        explanation: "The Fibonacci state is the index. Both calls ask for the same value for index 3, so a cache can return it directly.",
      },
      {
        id: "dp-coin-change-step",
        lessonId: "19.7",
        prompt: "With coins [1, 3, 4], the table has best[2] = 2, best[3] = 1, and best[5] = 2. At amount 6, which final coin gives the fewest coins in total?",
        options: [
          { id: "one-three", text: "Coin 1, for 3 coins total" },
          { id: "three-two", text: "Coin 3, for 2 coins total" },
          { id: "four-three", text: "Coin 4, for 3 coins total" },
          { id: "four-one", text: "Coin 4, for 1 coin total" },
        ],
        correctAnswer: "three-two",
        explanation: "A final 3 leaves amount 3, so 1 + best[3] = 2. A final 1 or 4 needs 3 coins in total. The minimum uses two 3s.",
      },
      {
        id: "dp-lcs-diagonal",
        lessonId: "19.8",
        prompt: "In the longest common subsequence table for ABC and AC, the last characters match at C and the diagonal predecessor has value 1. What value goes in the final cell?",
        options: [
          { id: "a", text: "2" },
          { id: "b", text: "1" },
          { id: "c", text: "3" },
          { id: "d", text: "0" },
        ],
        correctAnswer: "a",
        explanation: "A character match adds one to the diagonal predecessor. Here C extends the shared subsequence A to AC, of length two.",
      },
    ],
  },
  {
    id: "interview-patterns-check",
    topicId: "interview-patterns",
    title: "Interview Patterns Check",
    description: "Move two pointers, answer a range-sum query from a prefix array, and follow a monotonic stack.",
    questions: [
      {
        id: "patterns-two-pointers-move",
        lessonId: "21.4",
        prompt: "In the sorted array [1, 3, 4, 6, 9] you want two values that add to 7. With left at index 0 and right at index 4 the sum is 10. Which move is correct?",
        options: [
          { id: "move-right-down", text: "Move right down, because 9 is too large to pair with any value at or after left" },
          { id: "move-left-up", text: "Move left up, because the sum has to shrink" },
          { id: "move-both", text: "Move both pointers inward at once" },
          { id: "restart", text: "Restart both pointers from the middle" },
        ],
        correctAnswer: "move-right-down",
        explanation: "The smallest remaining value is 1, and 1 + 9 is already above 7, so 9 cannot be in any answer. Moving right down discards it, and 1 + 6 = 7 is found next.",
      },
      {
        id: "patterns-prefix-range",
        lessonId: "21.5",
        prompt: "For the values {3, 1, 4, 1, 5, 9} the prefix array is [0, 3, 4, 8, 9, 14, 23]. What is the sum of the values at indices 2 through 4?",
        options: [
          { id: "ten", text: "10, which is prefix[5] − prefix[2]" },
          { id: "six", text: "6, which is prefix[5] − prefix[3]" },
          { id: "fourteen", text: "14, which is prefix[5]" },
          { id: "eleven", text: "11, which is prefix[5] − prefix[1]" },
        ],
        correctAnswer: "ten",
        explanation: "The range from index 2 to index 4 ends at prefix[4 + 1] and starts after prefix[2], so the sum is 14 − 4 = 10, which is 4 + 1 + 5.",
      },
      {
        id: "patterns-monotonic-pop",
        lessonId: "21.6",
        prompt: "A monotonic stack processes {2, 1, 5, 3, 4}. The stack holds indices 0 and 1 (values 2 and 1) when the value 5 arrives. What happens?",
        options: [
          { id: "pop-both", text: "Both indices are popped and each gets the answer 5" },
          { id: "pop-one", text: "Only index 1 is popped" },
          { id: "pop-none", text: "Nothing is popped, because 5 is on the right" },
          { id: "pop-zero", text: "Only index 0 is popped" },
        ],
        correctAnswer: "pop-both",
        explanation: "Both waiting values are smaller than 5, so 5 is the next greater value for each of them. Index 2 is then pushed and the stack holds only it.",
      },
    ],
  },
  ...additionalChecks,
];
