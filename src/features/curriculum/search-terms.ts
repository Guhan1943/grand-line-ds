export function normalizeLearningQuery(value: string) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").trim().toLowerCase();
}

const lessonKeywords: Readonly<Record<string, string>> = {
  "1.1": "assignment reassignment declare initialize variables",
  "1.2": "java syntax basics primitive types reference types int boolean array indexing condition conditional if loops for loop methods return parameter",
  "1.6": "runtime work count sorted vs unsorted search comparisons",
  "1.27": "amortized analysis dynamic array resizing doubling capacity",
  "2.2": "recursive calls base case recursion stack",
  "3.4": "array indexing arraylist dynamic array capacity append resize insertion",
  "4.3": "lifo push pop peek parentheses stack",
  "5.3": "fifo enqueue dequeue queue",
  "6.6": "tree dfs preorder inorder postorder traversal",
  "6.11": "bst binary tree search lookup",
  "7.6": "priority queue sift up heap insertion",
  "8.11": "union find disjoint set path compression",
  "9.5": "graph bfs dfs breadth first depth first queues stacks",
  "10.6": "selection sort ascending descending",
  "11.6": "lower bound upper bound midpoint binary search",
  "14.15": "hash collisions linear probing",
  "19.1": "dp dynamic programming memoization tabulation",
  "19.8": "lcs longest common subsequence",
  "20.7": "np hardness polynomial reduction",
  "21.2": "bitwise operations masks shift xor",
};

export function getLessonKeywords(id: string) {
  return lessonKeywords[id] ?? "";
}
