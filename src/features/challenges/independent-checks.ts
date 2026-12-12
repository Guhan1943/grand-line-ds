import type { ChallengeDefinition } from "./catalog";

export const independentCodingChecks = [
  {
    "id": "subset-sum-count",
    "revision": 1,
    "independent": true,
    "topicId": "backtracking",
    "title": "Count subsets that reach a target",
    "description": "Print the number of subsets of positions whose values sum exactly to target. Repeated values at different positions are separate choices. The empty subset counts when target is zero.",
    "difficulty": "intermediate",
    "pattern": "Subset counting",
    "operation": "Subset enumeration",
    "constraints": [
      "Read n and target, followed by n integers. 0 ≤ n ≤ 18, 0 ≤ target ≤ 200, and each value is between 0 and 100."
    ],
    "examples": [
      {
        "input": "4 3\n1 2 2 3",
        "output": "3"
      }
    ],
    "relatedLessonIds": [
      "2.10",
      "2.12"
    ]
  },
  {
    "id": "linked-list-remove-from-end",
    "revision": 1,
    "independent": true,
    "topicId": "linked-lists",
    "title": "Remove a node counted from the end",
    "description": "Delete the k-th node from the tail, counting the tail as one. Print all remaining values in their original order separated by single spaces, or EMPTY when the result has no nodes.",
    "difficulty": "intermediate",
    "pattern": "Linked list updates",
    "operation": "Node removal",
    "constraints": [
      "Read n and k followed by n values in list order. 1 ≤ k ≤ n ≤ 50 and −99 ≤ value ≤ 99.",
      "Implement the deletion using a singly linked list to practice the reference update."
    ],
    "examples": [
      {
        "input": "5 2\n8 3 8 4 2",
        "output": "8 3 8 2"
      }
    ],
    "relatedLessonIds": [
      "3.6",
      "3.12"
    ]
  },
  {
    "id": "bounded-fifo",
    "revision": 1,
    "independent": true,
    "topicId": "queues",
    "title": "Run a bounded queue",
    "description": "Start with an empty queue. For + x, append x unless the queue is full, in which case print FULL. For -, remove and print the front. For ?, print the front without removing it. Print EMPTY when either read encounters an empty queue.",
    "difficulty": "intermediate",
    "pattern": "Circular buffer",
    "operation": "Queue commands",
    "constraints": [
      "Read capacity and command count q. 1 ≤ capacity ≤ 20, 1 ≤ q ≤ 50, and −99 ≤ x ≤ 99.",
      "One command per line. Print each result on its own line. Successful appends produce no output, and at least one command produces a result."
    ],
    "examples": [
      {
        "input": "2 7\n+ 4\n+ 6\n-\n+ 8\n+ 9\n?\n-",
        "output": "4\nFULL\n6\n6"
      }
    ],
    "relatedLessonIds": [
      "5.3",
      "5.6",
      "5.7"
    ]
  },
  {
    "id": "bst-delete-preorder",
    "revision": 1,
    "independent": true,
    "topicId": "binary-search-trees",
    "title": "Delete keys from a BST and report its shape",
    "description": "Insert the keys in order and ignore duplicates. Delete the requested keys in order and ignore absent keys. When deleting a node with two children, replace it with its inorder successor. Print preorder as space-separated keys or EMPTY.",
    "difficulty": "intermediate",
    "pattern": "Binary search tree",
    "operation": "BST deletion",
    "constraints": [
      "Read n and q followed by n insert keys and q delete keys. 0 ≤ n,q ≤ 50, and keys are integers between −99 and 99."
    ],
    "examples": [
      {
        "input": "7 2\n8 4 12 2 6 9 15\n8 2",
        "output": "9 4 6 12 15"
      }
    ],
    "relatedLessonIds": [
      "6.11"
    ]
  },
  {
    "id": "heap-kth-largest",
    "revision": 1,
    "independent": true,
    "topicId": "heaps-priority-queues",
    "title": "Find the k-th largest reading",
    "description": "Print the k-th largest integer, with repeated values counted separately. Read the values once and keep at most k candidates to practice a bounded priority queue.",
    "difficulty": "intermediate",
    "pattern": "Bounded priority queue",
    "operation": "Rank selection",
    "constraints": [
      "Read n and k followed by n integers. 1 ≤ k ≤ n ≤ 1000 and values fit in a signed Java int."
    ],
    "examples": [
      {
        "input": "7 3\n9 1 9 -4 7 5 2",
        "output": "7"
      }
    ],
    "relatedLessonIds": [
      "7.6",
      "7.8"
    ]
  },
  {
    "id": "connectivity-stream",
    "revision": 1,
    "independent": true,
    "topicId": "disjoint-sets",
    "title": "Answer online connectivity queries",
    "description": "Start with n singleton components. U a b joins the two components. Q a b prints 1 when a and b share a component and 0 otherwise. Answer queries in input order.",
    "difficulty": "intermediate",
    "pattern": "Disjoint sets",
    "operation": "Dynamic connectivity",
    "constraints": [
      "Read n and q. 1 ≤ n,q ≤ 50. Each of the next q lines has U or Q followed by two labels in [0,n).",
      "At least one command is a query; print one answer per line."
    ],
    "examples": [
      {
        "input": "5 6\nU 0 1\nQ 0 2\nU 3 2\nU 1 3\nQ 0 2\nQ 4 4",
        "output": "0\n1\n1"
      }
    ],
    "relatedLessonIds": [
      "8.9",
      "8.11"
    ]
  },
  {
    "id": "weighted-shortest-route",
    "revision": 1,
    "independent": true,
    "topicId": "graph-algorithms",
    "title": "Find a weighted shortest route",
    "description": "Print the minimum total weight from source to target in a directed graph with nonnegative weights, or −1 when unreachable. Use long for the result.",
    "difficulty": "interview",
    "pattern": "Weighted graph paths",
    "operation": "Shortest path",
    "constraints": [
      "Read n, m, source and target; 1 ≤ n ≤ 60, 0 ≤ m ≤ 200, and vertex labels lie in [0,n).",
      "Each edge line contains from, to, weight. 0 ≤ weight ≤ 1000000000. Parallel edges and self-loops are allowed."
    ],
    "examples": [
      {
        "input": "4 4 0 3\n0 1 6\n0 2 2\n2 1 1\n1 3 8",
        "output": "11"
      }
    ],
    "relatedLessonIds": [
      "9.7"
    ]
  },
  {
    "id": "minimum-forest-cost",
    "revision": 1,
    "independent": true,
    "topicId": "graph-algorithms",
    "title": "Connect every graph component as cheaply as possible",
    "description": "Print the sum of edge weights of a minimum spanning forest of an undirected graph. Include each component; an isolated vertex adds zero.",
    "difficulty": "interview",
    "pattern": "Minimum spanning forests",
    "operation": "Weighted edge selection",
    "constraints": [
      "Read n and m; 1 ≤ n ≤ 60 and 0 ≤ m ≤ 200. Each edge contains two labels in [0,n) and an integer weight from −1000000000 to 1000000000.",
      "Self-loops, parallel edges and negative weights are allowed. Print a signed long total."
    ],
    "examples": [
      {
        "input": "5 4\n0 1 4\n1 2 -3\n0 2 6\n3 4 2",
        "output": "3"
      }
    ],
    "relatedLessonIds": [
      "9.8"
    ]
  },
  {
    "id": "probing-tombstone-queries",
    "revision": 1,
    "independent": true,
    "topicId": "hash-tables",
    "title": "Preserve lookup across tombstones",
    "description": "Simulate a fixed linear-probing set. Each key starts at floorMod(key, capacity). A k adds k unless already present or no slot is available. D k marks a found slot deleted. Q k prints the exact live slot, or −1 if absent.",
    "difficulty": "interview",
    "pattern": "Open addressing",
    "operation": "Hash table updates",
    "constraints": [
      "Read capacity and q. 1 ≤ capacity ≤ 20, 1 ≤ q ≤ 50, −100 ≤ key ≤ 100. Each command has A, D, or Q followed by a key. At least one command is Q.",
      "During lookup, continue past deleted slots and stop at a never-used slot or after scanning capacity slots.",
      "For insertion, remember the first deleted slot while checking for duplicates, then use it ahead of any later never-used slot."
    ],
    "examples": [
      {
        "input": "4 8\nA 3\nA 7\nD 3\nQ 7\nA 7\nA -1\nQ -1\nQ 3",
        "output": "0\n3\n-1"
      }
    ],
    "relatedLessonIds": [
      "14.12",
      "14.15"
    ]
  },
  {
    "id": "count-overlapping-pattern",
    "revision": 1,
    "independent": true,
    "topicId": "string-matching",
    "title": "Count overlapping occurrences",
    "description": "Print the number of positions at which the pattern occurs, including overlaps. Matching is literal and case-sensitive.",
    "difficulty": "intermediate",
    "pattern": "Pattern matching",
    "operation": "Overlapping matches",
    "constraints": [
      "Read two nonempty tokens, first the text and then the pattern. Tokens use ASCII letters only. Text length ≤ 30000 and pattern length ≤ 5000.",
      "Aim to reuse partial match information rather than comparing the pattern from the beginning at every position."
    ],
    "examples": [
      {
        "input": "ababa\naba",
        "output": "2"
      }
    ],
    "relatedLessonIds": [
      "15.6",
      "15.15"
    ]
  },
  {
    "id": "maximum-compatible-meetings",
    "revision": 1,
    "independent": true,
    "topicId": "greedy",
    "title": "Select the most compatible meetings",
    "description": "Print the maximum number of meetings that do not overlap. A meeting occupies a half-open interval [start,end), so an ending time may equal the next starting time.",
    "difficulty": "intermediate",
    "pattern": "Interval scheduling",
    "operation": "Greedy selection",
    "constraints": [
      "Read n with 0 ≤ n ≤ 200, then n pairs start end. −1000 ≤ start < end ≤ 1000. Identical intervals may occur."
    ],
    "examples": [
      {
        "input": "4\n0 6\n1 2\n2 4\n5 6",
        "output": "3"
      }
    ],
    "relatedLessonIds": [
      "17.2",
      "17.3"
    ]
  },
  {
    "id": "knapsack-once",
    "revision": 1,
    "independent": true,
    "topicId": "dynamic-programming",
    "title": "Pack each item at most once",
    "description": "Print the maximum total value of items whose combined weight is at most capacity. Each item is available once, including items with identical weights and values.",
    "difficulty": "intermediate",
    "pattern": "Zero-one knapsack",
    "operation": "Dynamic programming",
    "constraints": [
      "Read n and capacity, followed by n lines weight value. 0 ≤ n ≤ 35, 0 ≤ capacity ≤ 60, 1 ≤ weight ≤ 50, and 0 ≤ value ≤ 100."
    ],
    "examples": [
      {
        "input": "3 5\n2 4\n3 5\n4 7",
        "output": "9"
      }
    ],
    "relatedLessonIds": [
      "19.7",
      "19.9"
    ]
  }
] satisfies ChallengeDefinition[];
