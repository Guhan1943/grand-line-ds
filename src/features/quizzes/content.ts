export type QuizSeed = {
  id: string;
  topicId: string;
  title: string;
  description: string;
  questions: {
    id: string;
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
      { id: "analysis-q1", prompt: "What does Big O describe?", options: [{ id: "a", text: "An asymptotic upper bound on growth" }, { id: "b", text: "The exact runtime on every machine" }, { id: "c", text: "Only the best-case runtime" }, { id: "d", text: "The amount of source code" }], correctAnswer: "a", explanation: "Big O gives an asymptotic upper bound, commonly used to describe worst-case growth." },
      { id: "analysis-q2", prompt: "If an algorithm scans an array once, what is its time complexity in the array length n?", options: [{ id: "a", text: "O(1)" }, { id: "b", text: "O(log n)" }, { id: "c", text: "O(n)" }, { id: "d", text: "O(n²)" }], correctAnswer: "c", explanation: "A single scan performs work proportional to the number of elements." },
      { id: "analysis-q3", prompt: "When comparing growth rates as n becomes large, which term dominates n² + 5n + 8?", options: [{ id: "a", text: "8" }, { id: "b", text: "5n" }, { id: "c", text: "n²" }, { id: "d", text: "All terms equally" }], correctAnswer: "c", explanation: "The quadratic term grows faster than the linear and constant terms." },
    ],
  },
  {
    id: "arrays-check",
    topicId: "arrays",
    title: "Arrays Check",
    description: "Review indexing, traversal, and the cost of array operations.",
    questions: [
      { id: "arrays-q1", prompt: "In a zero-indexed array of length n, what is the final valid index?", options: [{ id: "a", text: "n" }, { id: "b", text: "n - 1" }, { id: "c", text: "n + 1" }, { id: "d", text: "1" }], correctAnswer: "b", explanation: "The first item is at index 0, so the last is at index n - 1." },
      { id: "arrays-q2", prompt: "What is the typical time complexity of reading an array item by index?", options: [{ id: "a", text: "O(1)" }, { id: "b", text: "O(log n)" }, { id: "c", text: "O(n)" }, { id: "d", text: "O(n log n)" }], correctAnswer: "a", explanation: "Arrays support direct indexed access in constant time." },
      { id: "arrays-q3", prompt: "Inserting at the beginning of a packed array usually requires what?", options: [{ id: "a", text: "No movement of existing elements" }, { id: "b", text: "Shifting existing elements" }, { id: "c", text: "Sorting the array" }, { id: "d", text: "Reversing the array" }], correctAnswer: "b", explanation: "Existing values generally shift right to make room, so insertion takes linear time." },
    ],
  },
  {
    id: "recursion-check",
    topicId: "recursion",
    title: "Recursion Check",
    description: "Test base cases, recursive progress, and call-stack behavior.",
    questions: [
      { id: "recursion-q1", prompt: "What is the main role of a base case?", options: [{ id: "a", text: "Stop recursion for a solved or smallest input" }, { id: "b", text: "Increase the input size" }, { id: "c", text: "Create another recursive call" }, { id: "d", text: "Store every result in a global variable" }], correctAnswer: "a", explanation: "A base case returns directly and prevents recursive calls from continuing forever." },
      { id: "recursion-q2", prompt: "What must be true of a recursive call for a simple terminating argument?", options: [{ id: "a", text: "It must make progress toward a base case" }, { id: "b", text: "It must use more memory than the prior call" }, { id: "c", text: "It must call itself twice" }, { id: "d", text: "It must return a constant" }], correctAnswer: "a", explanation: "Each recursive path needs a decreasing measure or another argument that guarantees reaching a base case." },
      { id: "recursion-q3", prompt: "What usually determines the auxiliary stack space of a recursive algorithm?", options: [{ id: "a", text: "The maximum number of simultaneously active calls" }, { id: "b", text: "The number of comments" }, { id: "c", text: "The number of base cases only" }, { id: "d", text: "The name of the method" }], correctAnswer: "a", explanation: "Active calls remain on the call stack until they return; maximum call depth determines stack usage." },
    ],
  },
  {
    id: "sorting-check",
    topicId: "sorting",
    title: "Sorting Check",
    description: "Compare common sorting behavior and algorithm guarantees.",
    questions: [
      { id: "sorting-q1", prompt: "What is the worst-case time complexity of merge sort?", options: [{ id: "a", text: "O(1)" }, { id: "b", text: "O(log n)" }, { id: "c", text: "O(n log n)" }, { id: "d", text: "O(n² log n)" }], correctAnswer: "c", explanation: "Merge sort divides into logarithmically many levels and merges n items per level." },
      { id: "sorting-q2", prompt: "Which property does a stable sort preserve?", options: [{ id: "a", text: "The original order of equal-key items" }, { id: "b", text: "The original array length only" }, { id: "c", text: "The largest item at index zero" }, { id: "d", text: "Constant auxiliary space" }], correctAnswer: "a", explanation: "Stability preserves relative order among elements with equal sort keys." },
      { id: "sorting-q3", prompt: "What is a common worst-case time complexity for quicksort with consistently poor pivots?", options: [{ id: "a", text: "O(log n)" }, { id: "b", text: "O(n)" }, { id: "c", text: "O(n log n)" }, { id: "d", text: "O(n²)" }], correctAnswer: "d", explanation: "Highly unbalanced partitions can produce quadratic work." },
    ],
  },
  {
    id: "graphs-check",
    topicId: "graphs",
    title: "Graph Representations Check",
    description: "Review graph representation tradeoffs and traversal basics.",
    questions: [
      { id: "graphs-q1", prompt: "For a sparse graph, which representation is often space-efficient?", options: [{ id: "a", text: "Adjacency lists" }, { id: "b", text: "A full n × n matrix" }, { id: "c", text: "A sorted edge matrix with empty cells" }, { id: "d", text: "A stack of all possible paths" }], correctAnswer: "a", explanation: "Adjacency lists use space proportional to vertices plus edges, O(V + E)." },
      { id: "graphs-q2", prompt: "Which data structure is commonly used by breadth-first search?", options: [{ id: "a", text: "Queue" }, { id: "b", text: "Min-heap in every implementation" }, { id: "c", text: "Call stack only" }, { id: "d", text: "Hash map as the worklist" }], correctAnswer: "a", explanation: "A queue processes discovered vertices in first-in, first-out order." },
      { id: "graphs-q3", prompt: "Why should a graph traversal track visited vertices?", options: [{ id: "a", text: "To avoid revisiting vertices and looping on cycles" }, { id: "b", text: "To sort every adjacency list" }, { id: "c", text: "To make every graph a tree" }, { id: "d", text: "To remove all edges" }], correctAnswer: "a", explanation: "Visited tracking prevents repeated work and infinite traversal around cycles." },
    ],
  },
];
