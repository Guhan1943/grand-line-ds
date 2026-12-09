# Curriculum audit implementation

This ledger connects the 225 rows in the supplied Full Lesson Audit workbook to the exported lessons. The course follows *Data Structures and Algorithms Made Easy*, fifth edition, by Narasimha Karumanchi. Page numbers below use the PDF viewer’s page numbering. The workbook’s Overview, Lesson Audit, Topic Links, Fix Backlog, and Lesson Standard tabs informed the changes.

## Findings and decisions

- The three P0 lessons were corrected and their Java behavior was executed. Ten additional core Java examples and examples from five practice sets were exercised with runtime checks.
- The 35 P1 lessons received substantive revisions, practice indexing, or both. The 133 P2 lessons received section-specific examples and practice. The 54 P3 rows were reviewed for focused changes and generally retain their lesson prose.
- In the problem catalogs, continuous exercise numbering was checked within each set. The PDF count and section numbering take precedence over the workbook’s count cells. The duplicate entry for exercise 6 in 8.11 referred to the same exercise and was removed.
- The fixed-increment stack analysis in 4.7 follows the arithmetic sum of copied capacities. The harmonic-series bound printed on PDF page 193 does not count those copies. Exercise 25 in 7.8 distinguishes the book’s equal-rank heap extraction from finding the largest sums across all pairs.
- The public site was checked with read-only requests. The root, curriculum and a lesson were served by Next.js. The local production build renders the newly exported MDX through the same route. The audit changes are in the workspace.

## Practice coverage

All 692 numbered exercises have a difficulty, a worked input and result, and a walkthrough that starts with a direct method and shows what can be improved. Proof and classification exercises use concrete cases and derivations. The difficulty is an instructional rating assigned for Grand Line DSA. The Java column identifies sections with selected implementations.

The [practice walkthroughs](../content/practice-walkthroughs.js) include 182 introductory, 384 intermediate, and 126 advanced exercises. `npm test` checks every practice record and disclosure. The [local smoke script](../scripts/smoke-curriculum.mjs) verifies all exercise numbers and examples in rendered lesson pages.

The follow-up source check resolved the figure-based analysis questions in lesson 1.28 and the reversal sequence in 21.3. The modulo condition in 1.28 #57 gives a tight quartic bound. The three reversals in 21.3 #4 rotate the array left as described in the book’s explanation; the printed option letter points to a different result.

| Lesson | Workbook count | PDF numbering | Count | Practice Java |
| --- | ---: | --- | ---: | --- |
| [1.23](../content/dsa/chapters/01/1.23.mdx) | — | 1–20 | 20 | Approach summaries |
| [1.28](../content/dsa/chapters/01/1.28.mdx) | 45 | 21–65 | 45 | Selected examples |
| [2.9](../content/dsa/chapters/02/2.9.mdx) | 2 | 1–2 | 2 | Selected examples |
| [2.12](../content/dsa/chapters/02/2.12.mdx) | 4 | 3–6 | 4 | Selected examples |
| [3.12](../content/dsa/chapters/03/3.12.mdx) | 13 | 1–56 | 56 | Selected examples |
| [4.7](../content/dsa/chapters/04/4.7.mdx) | 3 | 1–31 | 31 | Selected examples |
| [5.7](../content/dsa/chapters/05/5.7.mdx) | 10 | 1–11 | 11 | Selected examples |
| [6.6](../content/dsa/chapters/06/6.6.mdx) | — | 1–35 | 35 | Selected examples |
| [6.7](../content/dsa/chapters/06/6.7.mdx) | — | 36–44 | 9 | Selected examples |
| [6.8](../content/dsa/chapters/06/6.8.mdx) | — | 45–46 | 2 | Selected examples |
| [6.11](../content/dsa/chapters/06/6.11.mdx) | — | 47–72 | 26 | Selected examples |
| [6.13](../content/dsa/chapters/06/6.13.mdx) | — | 73–93 | 21 | Selected examples |
| [7.8](../content/dsa/chapters/07/7.8.mdx) | 19 | 1–36 | 36 | Selected examples |
| [8.11](../content/dsa/chapters/08/8.11.mdx) | 8 | 1–8 | 8 | Selected examples |
| [9.9](../content/dsa/chapters/09/9.9.mdx) | 16 | 1–55 | 55 | Selected examples |
| [10.20](../content/dsa/chapters/10/10.20.mdx) | 24 | 1–58 | 58 | Selected examples |
| [11.11](../content/dsa/chapters/11/11.11.mdx) | 17 | 1–80 | 80 | Selected examples |
| [12.6](../content/dsa/chapters/12/12.6.mdx) | 11 | 1–23 | 23 | Selected examples |
| [14.18](../content/dsa/chapters/14/14.18.mdx) | 10 | 1–21 | 21 | Selected examples |
| [15.15](../content/dsa/chapters/15/15.15.mdx) | 13 | 1–18 | 18 | Selected examples |
| [17.8](../content/dsa/chapters/17/17.8.mdx) | 15 | 1–19 | 19 | Selected examples |
| [18.10](../content/dsa/chapters/18/18.10.mdx) | 18 | 1–31 | 31 | Selected examples |
| [19.9](../content/dsa/chapters/19/19.9.mdx) | 11 | 1–48 | 48 | Selected examples |
| [20.8](../content/dsa/chapters/20/20.8.mdx) | 18 | 1–18 | 18 | Approach summaries |
| [21.3](../content/dsa/chapters/21/21.3.mdx) | 8 | 1–15 | 15 | Selected examples |

## Topic entry fixes

The guided path now has explicit core lessons for each topic. The table records the original audit redirects. The current Graph Algorithms path starts at [9.5](../content/dsa/chapters/09/9.5.mdx) after Graph Basics (9.1–9.4). String Data Structures starts at [15.1](../content/dsa/chapters/15/15.1.mdx) to introduce the vocabulary before comparing indexes. Arrays teaches resizing in 3.4 and keeps 3.3 and 3.5 in Related reading.

| Topic | Previous lesson | Corrected lesson |
| --- | ---: | ---: |
| Recursion | 1.24 | [2.2](../content/dsa/chapters/02/2.2.mdx) |
| Arrays and Dynamic Arrays | 3.3 | [3.4](../content/dsa/chapters/03/3.4.mdx) |
| Symbol Tables | 11.9 | [13.1](../content/dsa/chapters/13/13.1.mdx) |
| Hash Tables and Bloom Filters | 11.9 | [14.1](../content/dsa/chapters/14/14.1.mdx) |
| String Data Structures | 15.1 | [15.8](../content/dsa/chapters/15/15.8.mdx) |
| Searching Algorithms | 3.11 | [11.1](../content/dsa/chapters/11/11.1.mdx) |
| Sorting Algorithms | 7.7 | [10.1](../content/dsa/chapters/10/10.1.mdx) |
| Graph Algorithms | 8.4 | [9.1](../content/dsa/chapters/09/9.1.mdx) |
| String Matching Algorithms | 11.10 | [15.2](../content/dsa/chapters/15/15.2.mdx) |
| Backtracking | 2.1 | [2.10](../content/dsa/chapters/02/2.10.mdx) |
| Greedy Algorithms | 16.4 | [17.1](../content/dsa/chapters/17/17.1.mdx) |
| Divide and Conquer | 1.22 | [18.1](../content/dsa/chapters/18/18.1.mdx) |
| Dynamic Programming | 16.4 | [19.1](../content/dsa/chapters/19/19.1.mdx) |
| Algorithm Design Techniques | 15.3 | [16.1](../content/dsa/chapters/16/16.1.mdx) |
| Bitwise Programming | 6.10 | [21.2](../content/dsa/chapters/21/21.2.mdx) |

## Remaining coverage differences

- The practice sets include selected runnable Java examples. The remaining exercises use worked explanations or derivations.
- The suffix-tree lesson uses a quadratic educational builder and explains suffix links. Linear-time construction remains conceptual. Boyer–Moore implements the bad-character rule and explains how the good-suffix rule changes the shift.
- Some existing Java guidance and misconceptions are still shared within a chapter. The audit pass added lesson-specific practice and examples across the P2 rows, and targeted Java replacements where the workbook called out concrete gaps.
- Compilation covers all exported examples, practice Java, and the visualizer reference snippets. Runtime assertions cover the three corrected lessons, ten core algorithms, and examples from five practice sets.

## Lesson ledger

| Lesson | PDF page | Workbook priority and status | Disposition |
| --- | ---: | --- | --- |
| [1.1 Variables](../content/dsa/chapters/01/1.1.mdx) | 16 | P2 · Partial | Added a section-specific worked example and practice question. |
| [1.2 Data Types](../content/dsa/chapters/01/1.2.mdx) | 17 | P2 · Partial | Added a section-specific worked example and practice question. |
| [1.3 Data Structures](../content/dsa/chapters/01/1.3.mdx) | 18 | P2 · Partial | Added a section-specific worked example and practice question. |
| [1.4 Abstract Data Types (ADTs)](../content/dsa/chapters/01/1.4.mdx) | 18 | P2 · Partial | Added a section-specific worked example and practice question. |
| [1.5 What is an Algorithm?](../content/dsa/chapters/01/1.5.mdx) | 19 | P2 · Partial | Added a section-specific worked example and practice question. |
| [1.6 Why the Analysis of Algorithms?](../content/dsa/chapters/01/1.6.mdx) | 19 | P2 · Partial | Added a section-specific worked example and practice question. |
| [1.7 Goal of the Analysis of Algorithms](../content/dsa/chapters/01/1.7.mdx) | 20 | P2 · Partial | Added a section-specific worked example and practice question. |
| [1.8 What is Running Time Analysis?](../content/dsa/chapters/01/1.8.mdx) | 20 | P3 · Aligned | Retained aligned content. |
| [1.9 How to Compare Algorithms](../content/dsa/chapters/01/1.9.mdx) | 20 | P3 · Aligned | Retained aligned content. |
| [1.10 What is Rate of Growth?](../content/dsa/chapters/01/1.10.mdx) | 20 | P3 · Aligned | Retained aligned content. |
| [1.11 Commonly Used Rates of Growth](../content/dsa/chapters/01/1.11.mdx) | 21 | P3 · Aligned | Retained aligned content. |
| [1.12 Types of Analysis](../content/dsa/chapters/01/1.12.mdx) | 23 | P3 · Aligned | Retained aligned content. |
| [1.13 Asymptotic Notation](../content/dsa/chapters/01/1.13.mdx) | 24 | P3 · Aligned | Retained aligned content. |
| [1.14 Big-O Notation [Upper Bounding Function]](../content/dsa/chapters/01/1.14.mdx) | 24 | P3 · Aligned | Retained aligned content. |
| [1.15 Omega-Q Notation [Lower Bounding Function]](../content/dsa/chapters/01/1.15.mdx) | 26 | P3 · Aligned | Retained aligned content. |
| [1.16 Theta-Θ Notation [Order Function]](../content/dsa/chapters/01/1.16.mdx) | 28 | P3 · Aligned | Retained aligned content. |
| [1.17 Important Notes](../content/dsa/chapters/01/1.17.mdx) | 29 | P3 · Aligned | Retained aligned content. |
| [1.18 Why is it called Asymptotic Analysis?](../content/dsa/chapters/01/1.18.mdx) | 29 | P3 · Aligned | Retained aligned content. |
| [1.19 Guidelines for Asymptotic Analysis](../content/dsa/chapters/01/1.19.mdx) | 30 | P3 · Aligned | Retained aligned content. |
| [1.20 Simplyfying properties of asymptotic notations](../content/dsa/chapters/01/1.20.mdx) | 32 | P3 · Aligned | Retained aligned content. |
| [1.21 Commonly used Logarithms and Summations](../content/dsa/chapters/01/1.21.mdx) | 32 | P3 · Aligned | Retained aligned content. |
| [1.22 Master Theorem for Divide and Conquer Recurrences](../content/dsa/chapters/01/1.22.mdx) | 33 | P3 · Aligned | Retained aligned content. |
| [1.23 Divide and Conquer Master Theorem: Problems & Solutions](../content/dsa/chapters/01/1.23.mdx) | 34 | P3 · Aligned | Retained aligned lesson and surfaced exercises 1–20 in Next.js. |
| [1.24 Master Theorem for Subtract and Conquer Recurrences](../content/dsa/chapters/01/1.24.mdx) | 35 | P3 · Aligned | Retained aligned content. |
| [1.25 Variant of Subtraction and Conquer Master Theorem](../content/dsa/chapters/01/1.25.mdx) | 36 | P3 · Aligned | Retained aligned content. |
| [1.26 Method of Guessing and Confirming](../content/dsa/chapters/01/1.26.mdx) | 36 | P3 · Aligned | Retained aligned content. |
| [1.27 Amortized Analysis](../content/dsa/chapters/01/1.27.mdx) | 38 | P3 · Aligned | Retained aligned content. |
| [1.28 Algorithms Analysis: Problems & Solutions](../content/dsa/chapters/01/1.28.mdx) | 39 | P1 · Gap | All exercises 21–65 surfaced. Worked examples cover summing loop counts and solving the base-sensitive recurrence. |
| [2.1 Introduction](../content/dsa/chapters/02/2.1.mdx) | 62 | P2 · Partial | Added a section-specific worked example and practice question. |
| [2.2 What is Recursion?](../content/dsa/chapters/02/2.2.mdx) | 62 | P3 · Aligned | Retained aligned content. |
| [2.3 Why Recursion?](../content/dsa/chapters/02/2.3.mdx) | 63 | P2 · Partial | Added a section-specific worked example and practice question. |
| [2.4 Format of a Recursive Function](../content/dsa/chapters/02/2.4.mdx) | 63 | P3 · Aligned | Retained aligned content. |
| [2.5 Recursion and Memory (Visualization)](../content/dsa/chapters/02/2.5.mdx) | 64 | P3 · Aligned | Retained aligned content. |
| [2.6 Recursion versus Iteration](../content/dsa/chapters/02/2.6.mdx) | 65 | P3 · Aligned | Retained aligned content. |
| [2.7 Notes on Recursion](../content/dsa/chapters/02/2.7.mdx) | 66 | P2 · Partial | Added a section-specific worked example and practice question. |
| [2.8 Example Algorithms of Recursion](../content/dsa/chapters/02/2.8.mdx) | 66 | P3 · Aligned | Retained aligned content. |
| [2.9 Recursion: Problems & Solutions](../content/dsa/chapters/02/2.9.mdx) | 67 | P2 · Partial | Added a section-specific worked example and practice question. |
| [2.10 What is Backtracking?](../content/dsa/chapters/02/2.10.mdx) | 68 | P1 · Gap | Decision-tree invariant, prune/restore steps, and Java for a constrained-bits warmup. N-Queens implementation continues in 2.11. |
| [2.11 Example Algorithms of Backtracking](../content/dsa/chapters/02/2.11.mdx) | 69 | P0 · Incorrect / mismatch | Replaced the region trace with N-Queens, including a failed branch, two solutions, and matching Java. |
| [2.12 Backtracking: Problems & Solutions](../content/dsa/chapters/02/2.12.mdx) | 69 | P1 · Gap | Four numbered exercises. Added string generation and eight-neighbor region code and corrected the largest region trace to seven cells. |
| [3.1 What is a Linked List?](../content/dsa/chapters/03/3.1.mdx) | 74 | P3 · Aligned | Retained aligned content. |
| [3.2 Linked Lists ADT](../content/dsa/chapters/03/3.2.mdx) | 75 | P3 · Aligned | Retained aligned content. |
| [3.3 Why Linked Lists?](../content/dsa/chapters/03/3.3.mdx) | 75 | P1 · Gap | Dynamic-size and insertion/deletion trade-offs with a workload comparison. |
| [3.4 Arrays Overview](../content/dsa/chapters/03/3.4.mdx) | 75 | P1 · Gap | Contiguous indexing, address arithmetic and insertion shifts with Java arrays and ArrayList. |
| [3.5 Comparison of Linked Lists with Arrays & Dynamic Arrays](../content/dsa/chapters/03/3.5.mdx) | 77 | P1 · Gap | Operation costs, locality, memory, capacity growth, and workload practice. |
| [3.6 Singly Linked Lists](../content/dsa/chapters/03/3.6.mdx) | 78 | P1 · Partial | Complete singly linked list with empty, singleton, indexed, head, and tail transitions. |
| [3.7 Doubly Linked Lists](../content/dsa/chapters/03/3.7.mdx) | 88 | P2 · Partial | Added a section-specific worked example and practice question. |
| [3.8 Circular Linked Lists](../content/dsa/chapters/03/3.8.mdx) | 96 | P2 · Partial | Added a section-specific worked example and practice question. |
| [3.9 A Memory-efficient Doubly Linked List](../content/dsa/chapters/03/3.9.mdx) | 107 | P3 · Aligned | Retained aligned content. |
| [3.10 Unrolled Linked Lists](../content/dsa/chapters/03/3.10.mdx) | 109 | P2 · Partial | Added a section-specific worked example and practice question. |
| [3.11 Skip Lists](../content/dsa/chapters/03/3.11.mdx) | 118 | P2 · Partial | Added a section-specific worked example and practice question. |
| [3.12 Linked Lists: Problems & Solutions](../content/dsa/chapters/03/3.12.mdx) | 123 | P3 · Aligned | All 56 numbered exercises and selected Java surfaced in Next.js. Lesson Audit assigns P3; Fix Backlog assigns P1 for the index. |
| [4.1 What is a Stack?](../content/dsa/chapters/04/4.1.mdx) | 163 | P2 · Partial | Added a section-specific worked example and practice question. |
| [4.2 How Stacks are used](../content/dsa/chapters/04/4.2.mdx) | 164 | P2 · Partial | Added a section-specific worked example and practice question. |
| [4.3 Stack ADT](../content/dsa/chapters/04/4.3.mdx) | 164 | P2 · Partial | Added a section-specific worked example and practice question. |
| [4.4 Applications](../content/dsa/chapters/04/4.4.mdx) | 165 | P2 · Partial | Added a section-specific worked example and practice question. |
| [4.5 Implementation](../content/dsa/chapters/04/4.5.mdx) | 165 | P1 · Partial | Bounded array and linked stack Java, policies, invariants, and costs. |
| [4.6 Comparison of Implementations](../content/dsa/chapters/04/4.6.mdx) | 173 | P2 · Partial | Added a section-specific worked example and practice question. |
| [4.7 Stacks: Problems & Solutions](../content/dsa/chapters/04/4.7.mdx) | 174 | P1 · Gap | All 31 exercises. Java covers balancing, infix-to-postfix, evaluation and monotonic stack examples. Fixed the fixed-growth derivation. |
| [5.1 What is a Queue?](../content/dsa/chapters/05/5.1.mdx) | 205 | P2 · Partial | Added a section-specific worked example and practice question. |
| [5.2 How are Queues Used?](../content/dsa/chapters/05/5.2.mdx) | 206 | P2 · Partial | Added a section-specific worked example and practice question. |
| [5.3 Queue ADT](../content/dsa/chapters/05/5.3.mdx) | 206 | P2 · Partial | Added a section-specific worked example and practice question. |
| [5.4 Exceptions](../content/dsa/chapters/05/5.4.mdx) | 206 | P2 · Partial | Bounded Java queue with full/empty policies and a matching trace. |
| [5.5 Applications](../content/dsa/chapters/05/5.5.mdx) | 207 | P2 · Partial | Added a section-specific worked example and practice question. |
| [5.6 Implementation](../content/dsa/chapters/05/5.6.mdx) | 207 | P2 · Partial | Added a section-specific worked example and practice question. |
| [5.7 Queues: Problems & Solutions](../content/dsa/chapters/05/5.7.mdx) | 214 | P1 · Gap | All 11 exercises. Two-container implementations, sliding-window deque strategy, and amortized trace. |
| [6.1 What is a Tree?](../content/dsa/chapters/06/6.1.mdx) | 224 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.2 Glossary](../content/dsa/chapters/06/6.2.mdx) | 224 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.3 Binary Trees](../content/dsa/chapters/06/6.3.mdx) | 227 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.4 Types of Binary Trees](../content/dsa/chapters/06/6.4.mdx) | 228 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.5 Properties of Binary Trees](../content/dsa/chapters/06/6.5.mdx) | 229 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.6 Binary Tree Traversals](../content/dsa/chapters/06/6.6.mdx) | 232 | P1 · Gap | Recursive and iterative versions of all four traversal orders, complexity, and exercises 1–35. |
| [6.7 Generic Trees (N-ary Trees)](../content/dsa/chapters/06/6.7.mdx) | 273 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.8 Threaded Binary Tree Traversals (Stack or Queue-less Traversals)](../content/dsa/chapters/06/6.8.mdx) | 284 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.9 Expression Trees](../content/dsa/chapters/06/6.9.mdx) | 295 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.10 XOR Trees](../content/dsa/chapters/06/6.10.mdx) | 299 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.11 Binary Search Trees (BSTs)](../content/dsa/chapters/06/6.11.mdx) | 301 | P1 · Gap | BST search, insertion, deletion, ordering, and min/max. Exercises 47–72. |
| [6.12 Balanced Binary Search Trees](../content/dsa/chapters/06/6.12.mdx) | 329 | P2 · Partial | Added a section-specific worked example and practice question. |
| [6.13 AVL (Adelson-Velskii and Landis) Trees](../content/dsa/chapters/06/6.13.mdx) | 330 | P1 · Gap | Four AVL rotations and deletion, including tested sorted and zigzag inserts. Exercises 73–93. |
| [6.14 Other Variations on Trees](../content/dsa/chapters/06/6.14.mdx) | 362 | P1 · Gap | The six variants named in the PDF. The source lists B-trees; B+ trees are outside this section. |
| [7.1 What is a Priority Queue?](../content/dsa/chapters/07/7.1.mdx) | 369 | P2 · Partial | Added a section-specific worked example and practice question. |
| [7.2 Priority Queue ADT](../content/dsa/chapters/07/7.2.mdx) | 370 | P2 · Partial | Added a section-specific worked example and practice question. |
| [7.3 Priority Queue Applications](../content/dsa/chapters/07/7.3.mdx) | 370 | P2 · Partial | Added a section-specific worked example and practice question. |
| [7.4 Priority Queue Implementations](../content/dsa/chapters/07/7.4.mdx) | 371 | P2 · Partial | Added a section-specific worked example and practice question. |
| [7.5 Heaps and Binary Heaps](../content/dsa/chapters/07/7.5.mdx) | 372 | P2 · Partial | Added a section-specific worked example and practice question. |
| [7.6 Binary Heaps](../content/dsa/chapters/07/7.6.mdx) | 374 | P1 · Gap | Array heap implemented from scratch with build, insert, extract, remove and update. |
| [7.7 Heapsort](../content/dsa/chapters/07/7.7.mdx) | 386 | P2 · Partial | Added a section-specific worked example and practice question. |
| [7.8 Priority Queues [Heaps]: Problems & Solutions](../content/dsa/chapters/07/7.8.mdx) | 387 | P1 · Gap | All 36 exercises. Java includes indexed delete, rank retrieval, merging sorted lists, and a heap-backed stack. |
| [8.1 Introduction](../content/dsa/chapters/08/8.1.mdx) | 409 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.2 Equivalence Relations and Equivalence Classes](../content/dsa/chapters/08/8.2.mdx) | 409 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.3 Disjoint Sets ADT](../content/dsa/chapters/08/8.3.mdx) | 410 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.4 Applications](../content/dsa/chapters/08/8.4.mdx) | 411 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.5 Tradeoffs in Implementing Disjoint Sets ADT](../content/dsa/chapters/08/8.5.mdx) | 411 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.6 Fast FIND Implementation (Quick FIND)](../content/dsa/chapters/08/8.6.mdx) | 411 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.7 Fast UNION Implementation (Quick UNION)](../content/dsa/chapters/08/8.7.mdx) | 412 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.8 Fast UNION Implementation (Slow FIND)](../content/dsa/chapters/08/8.8.mdx) | 412 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.9 Fast UNION Implementations (Quick FIND)](../content/dsa/chapters/08/8.9.mdx) | 417 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.10 Summary](../content/dsa/chapters/08/8.10.mdx) | 423 | P2 · Partial | Added a section-specific worked example and practice question. |
| [8.11 Disjoint Sets: Problems & Solutions](../content/dsa/chapters/08/8.11.mdx) | 423 | P1 · Gap | Eight unique exercises. Compared list weighting, tree rank, and ordered quick-union; retained weighted Java with compression. |
| [9.1 Introduction](../content/dsa/chapters/09/9.1.mdx) | 426 | P2 · Partial | Added a section-specific worked example and practice question. |
| [9.2 Glossary](../content/dsa/chapters/09/9.2.mdx) | 426 | P2 · Partial | Added a section-specific worked example and practice question. |
| [9.3 Applications of Graphs](../content/dsa/chapters/09/9.3.mdx) | 431 | P2 · Partial | Added a section-specific worked example and practice question. |
| [9.4 Graph Representation](../content/dsa/chapters/09/9.4.mdx) | 432 | P2 · Partial | Added a section-specific worked example and practice question. |
| [9.5 Graph Traversals](../content/dsa/chapters/09/9.5.mdx) | 437 | P1 · Gap | BFS, both DFS forms, and directed/disconnected traversal behavior. |
| [9.6 Topological Sort](../content/dsa/chapters/09/9.6.mdx) | 449 | P2 · Partial | Added a section-specific worked example and practice question. |
| [9.7 Shortest Path Algorithms](../content/dsa/chapters/09/9.7.mdx) | 451 | P1 · Gap | BFS for hops, Dijkstra with validation and long distances, and Bellman–Ford with reachable negative-cycle detection. |
| [9.8 Minimal Spanning Tree](../content/dsa/chapters/09/9.8.mdx) | 461 | P1 · Gap | Prim and Kruskal produce minimum spanning forests. Worked comparison includes disconnected components and equal weights. |
| [9.9 Graph Algorithms: Problems & Solutions](../content/dsa/chapters/09/9.9.mdx) | 471 | P1 · Gap | All 55 exercises. Java includes reachability, Floyd–Warshall, topological ordering, SCCs, articulation points, and bridges. |
| [10.1 What is Sorting?](../content/dsa/chapters/10/10.1.mdx) | 504 | P2 · Partial | Added a section-specific worked example and practice question. |
| [10.2 Why is Sorting Necessary?](../content/dsa/chapters/10/10.2.mdx) | 504 | P2 · Partial | Added a section-specific worked example and practice question. |
| [10.3 Classification of Sorting Algorithms](../content/dsa/chapters/10/10.3.mdx) | 504 | P2 · Partial | Added a section-specific worked example and practice question. |
| [10.4 Other Classifications](../content/dsa/chapters/10/10.4.mdx) | 506 | P2 · Partial | Added a section-specific worked example and practice question. |
| [10.5 Bubble Sort](../content/dsa/chapters/10/10.5.mdx) | 506 | P3 · Aligned | Retained aligned content. |
| [10.6 Selection Sort](../content/dsa/chapters/10/10.6.mdx) | 508 | P3 · Aligned | Retained aligned content. |
| [10.7 Insertion Sort](../content/dsa/chapters/10/10.7.mdx) | 509 | P3 · Aligned | Retained aligned content. |
| [10.8 Shell Sort](../content/dsa/chapters/10/10.8.mdx) | 512 | P3 · Aligned | Retained aligned content. |
| [10.9 Merge Sort](../content/dsa/chapters/10/10.9.mdx) | 514 | P3 · Aligned | Retained aligned content. |
| [10.10 Heap Sort](../content/dsa/chapters/10/10.10.mdx) | 517 | P3 · Aligned | Retained aligned content. |
| [10.11 Quicksort](../content/dsa/chapters/10/10.11.mdx) | 518 | P3 · Aligned | Retained aligned content. |
| [10.12 Tree Sort](../content/dsa/chapters/10/10.12.mdx) | 522 | P3 · Aligned | Retained aligned content. |
| [10.13 Comparison of Sorting Algorithms](../content/dsa/chapters/10/10.13.mdx) | 522 | P2 · Partial | Added a section-specific worked example and practice question. |
| [10.14 Linear Sorting Algorithms](../content/dsa/chapters/10/10.14.mdx) | 523 | P2 · Partial | Added a section-specific worked example and practice question. |
| [10.15 Counting Sort](../content/dsa/chapters/10/10.15.mdx) | 523 | P3 · Aligned | Retained aligned content. |
| [10.16 Bucket Sort (or Bin Sort)](../content/dsa/chapters/10/10.16.mdx) | 524 | P3 · Aligned | Retained aligned content. |
| [10.17 Radix Sort](../content/dsa/chapters/10/10.17.mdx) | 525 | P3 · Aligned | Retained aligned content. |
| [10.18 Topological Sort](../content/dsa/chapters/10/10.18.mdx) | 526 | P2 · Partial | Added a section-specific worked example and practice question. |
| [10.19 External Sorting](../content/dsa/chapters/10/10.19.mdx) | 526 | P2 · Partial | Added a section-specific worked example and practice question. |
| [10.20 Sorting: Problems & Solutions](../content/dsa/chapters/10/10.20.mdx) | 528 | P0 · Incorrect / mismatch | Duplicates detected with the nested baseline and heap-sort scan. Worked trace matches the Java. All 58 exercises surfaced. |
| [11.1 What is Searching?](../content/dsa/chapters/11/11.1.mdx) | 547 | P2 · Partial | Added a section-specific worked example and practice question. |
| [11.2 Why do we need Searching?](../content/dsa/chapters/11/11.2.mdx) | 547 | P2 · Partial | Added a section-specific worked example and practice question. |
| [11.3 Types of Searching](../content/dsa/chapters/11/11.3.mdx) | 548 | P2 · Partial | Added a section-specific worked example and practice question. |
| [11.4 Unordered Linear Search](../content/dsa/chapters/11/11.4.mdx) | 548 | P3 · Aligned | Retained aligned content. |
| [11.5 Sorted/Ordered Linear Search](../content/dsa/chapters/11/11.5.mdx) | 548 | P3 · Aligned | Retained aligned content. |
| [11.6 Binary Search](../content/dsa/chapters/11/11.6.mdx) | 549 | P2 · Partial | Added a section-specific worked example and practice question. |
| [11.7 Interpolation Search](../content/dsa/chapters/11/11.7.mdx) | 550 | P3 · Aligned | Retained aligned content. |
| [11.8 Comparing Basic Searching Algorithms](../content/dsa/chapters/11/11.8.mdx) | 553 | P2 · Partial | Added a section-specific worked example and practice question. |
| [11.9 Symbol Tables and Hashing](../content/dsa/chapters/11/11.9.mdx) | 553 | P2 · Partial | Added a section-specific worked example and practice question. |
| [11.10 String Searching Algorithms](../content/dsa/chapters/11/11.10.mdx) | 553 | P2 · Partial | Added a section-specific worked example and practice question. |
| [11.11 Searching: Problems & Solutions](../content/dsa/chapters/11/11.11.mdx) | 553 | P1 · Gap | All 80 exercises surfaced, with selected Java for search, frequency, and pair-style problems. |
| [12.1 What are Selection Algorithms?](../content/dsa/chapters/12/12.1.mdx) | 590 | P2 · Partial | Added a section-specific worked example and practice question. |
| [12.2 Selection by Sorting](../content/dsa/chapters/12/12.2.mdx) | 590 | P2 · Partial | Added a section-specific worked example and practice question. |
| [12.3 Partition-based Selection Algorithm](../content/dsa/chapters/12/12.3.mdx) | 591 | P3 · Aligned | Retained aligned content. |
| [12.4 Linear Selection Algorithm - Median of Medians Algorithm](../content/dsa/chapters/12/12.4.mdx) | 591 | P3 · Aligned | Retained aligned content. |
| [12.5 Finding the K Smallest Elements in Sorted Order](../content/dsa/chapters/12/12.5.mdx) | 591 | P2 · Partial | Added a section-specific worked example and practice question. |
| [12.6 Selection Algorithms: Problems & Solutions](../content/dsa/chapters/12/12.6.mdx) | 591 | P1 · Gap | All 23 exercises surfaced, with selected Java for min/max, distinct second largest, partition, and ranked search. |
| [13.1 Introduction](../content/dsa/chapters/13/13.1.mdx) | 606 | P2 · Partial | Added a section-specific worked example and practice question. |
| [13.2 What are Symbol Tables?](../content/dsa/chapters/13/13.2.mdx) | 606 | P3 · Aligned | Retained aligned content. |
| [13.3 Symbol Table Implementations](../content/dsa/chapters/13/13.3.mdx) | 607 | P3 · Aligned | Retained aligned content. |
| [13.4 Comparison Table of Symbols for Implementations](../content/dsa/chapters/13/13.4.mdx) | 608 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.1 What is Hashing?](../content/dsa/chapters/14/14.1.mdx) | 610 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.2 Why Hashing?](../content/dsa/chapters/14/14.2.mdx) | 610 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.3 HashTable ADT](../content/dsa/chapters/14/14.3.mdx) | 610 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.4 Understanding Hashing](../content/dsa/chapters/14/14.4.mdx) | 611 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.5 Components of Hashing](../content/dsa/chapters/14/14.5.mdx) | 613 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.6 Hash Table](../content/dsa/chapters/14/14.6.mdx) | 613 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.7 Hash Function](../content/dsa/chapters/14/14.7.mdx) | 613 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.8 Load Factor](../content/dsa/chapters/14/14.8.mdx) | 614 | P3 · Aligned | Retained aligned content. |
| [14.9 Collisions](../content/dsa/chapters/14/14.9.mdx) | 615 | P3 · Aligned | Retained aligned content. |
| [14.10 Collision Resolution Techniques](../content/dsa/chapters/14/14.10.mdx) | 615 | P3 · Aligned | Retained aligned content. |
| [14.11 Separate Chaining](../content/dsa/chapters/14/14.11.mdx) | 615 | P1 · Partial | Separate-chaining map supports replacement, get, contains, remove, and resize. |
| [14.12 Open Addressing](../content/dsa/chapters/14/14.12.mdx) | 616 | P1 · Partial | Linear probing uses tombstones and handles wraparound, duplicate keys, and a full probe cycle. |
| [14.13 Comparison of Collision Resolution Techniques](../content/dsa/chapters/14/14.13.mdx) | 619 | P3 · Aligned | Retained aligned content. |
| [14.14 How Hashing Gets O(1) Complexity](../content/dsa/chapters/14/14.14.mdx) | 620 | P3 · Aligned | Retained aligned content. |
| [14.15 Hashing Techniques](../content/dsa/chapters/14/14.15.mdx) | 621 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.16 Problems for which Hash Tables are not suitable](../content/dsa/chapters/14/14.16.mdx) | 621 | P3 · Aligned | Retained aligned content. |
| [14.17 Bloom Filters](../content/dsa/chapters/14/14.17.mdx) | 621 | P2 · Partial | Added a section-specific worked example and practice question. |
| [14.18 Hashing: Problems & Solutions](../content/dsa/chapters/14/14.18.mdx) | 624 | P1 · Gap | All 21 exercises. Chaining is taught in 14.11. Added selected hash-based Java for multiplicity, cycle detection, and pair sums. |
| [15.1 Introduction](../content/dsa/chapters/15/15.1.mdx) | 640 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.2 String Matching Algorithms](../content/dsa/chapters/15/15.2.mdx) | 641 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.3 Brute Force Method](../content/dsa/chapters/15/15.3.mdx) | 641 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.4 Rabin-Karp String Matching Algorithm](../content/dsa/chapters/15/15.4.mdx) | 642 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.5 String Matching with Finite Automata](../content/dsa/chapters/15/15.5.mdx) | 643 | P0 · Incorrect / mismatch | Accepting-state transitions continue through the longest proper border. The implementation and trace report every overlapping match. |
| [15.6 KMP Algorithm](../content/dsa/chapters/15/15.6.mdx) | 645 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.7 Boyer-Moore Algorithm](../content/dsa/chapters/15/15.7.mdx) | 651 | P1 · Partial | Bad-character Java and a comparison with full Boyer–Moore’s good-suffix rule. |
| [15.8 Data Structures for Storing Strings](../content/dsa/chapters/15/15.8.mdx) | 651 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.9 Hash Tables for Strings](../content/dsa/chapters/15/15.9.mdx) | 651 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.10 Binary Search Trees for Strings](../content/dsa/chapters/15/15.10.mdx) | 652 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.11 Tries](../content/dsa/chapters/15/15.11.mdx) | 652 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.12 Ternary Search Trees](../content/dsa/chapters/15/15.12.mdx) | 655 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.13 Comparing BSTs, Tries and TSTs](../content/dsa/chapters/15/15.13.mdx) | 663 | P2 · Partial | Added a section-specific worked example and practice question. |
| [15.14 Suffix Trees](../content/dsa/chapters/15/15.14.mdx) | 664 | P1 · Gap | Compressed suffix diagram, range-based edges, terminator and links, and a queryable Java suffix tree. |
| [15.15 String Algorithms: Problems & Solutions](../content/dsa/chapters/15/15.15.mdx) | 668 | P1 · Gap | All 18 exercises. Java includes common substring, palindrome, dictionary successor, subsets, permutations, and minimum window. |
| [16.1 Introduction](../content/dsa/chapters/16/16.1.mdx) | 685 | P2 · Partial | Added a section-specific worked example and practice question. |
| [16.2 Classification](../content/dsa/chapters/16/16.2.mdx) | 685 | P2 · Partial | Added a section-specific worked example and practice question. |
| [16.3 Classification by Implementation Method](../content/dsa/chapters/16/16.3.mdx) | 686 | P2 · Partial | Added a section-specific worked example and practice question. |
| [16.4 Classification by Design Method](../content/dsa/chapters/16/16.4.mdx) | 687 | P2 · Partial | Added a section-specific worked example and practice question. |
| [16.5 Other Classifications](../content/dsa/chapters/16/16.5.mdx) | 688 | P2 · Partial | Added a section-specific worked example and practice question. |
| [17.1 Introduction](../content/dsa/chapters/17/17.1.mdx) | 690 | P2 · Partial | Added a section-specific worked example and practice question. |
| [17.2 Greedy Strategy](../content/dsa/chapters/17/17.2.mdx) | 690 | P2 · Partial | Added a section-specific worked example and practice question. |
| [17.3 Elements of Greedy Algorithms](../content/dsa/chapters/17/17.3.mdx) | 691 | P2 · Partial | Added a section-specific worked example and practice question. |
| [17.4 Does Greedy Always Work?](../content/dsa/chapters/17/17.4.mdx) | 691 | P2 · Partial | Added a section-specific worked example and practice question. |
| [17.5 Advantages and Disadvantages of Greedy Method](../content/dsa/chapters/17/17.5.mdx) | 691 | P2 · Partial | Added a section-specific worked example and practice question. |
| [17.6 Greedy Applications](../content/dsa/chapters/17/17.6.mdx) | 691 | P2 · Partial | Added a section-specific worked example and practice question. |
| [17.7 Understanding Greedy Technique](../content/dsa/chapters/17/17.7.mdx) | 692 | P2 · Partial | Added a section-specific worked example and practice question. |
| [17.8 Greedy Algorithms: Problems & Solutions](../content/dsa/chapters/17/17.8.mdx) | 696 | P1 · Gap | All 19 exercises. Selected Java with an exchange proof and two counterexamples for interval selection. |
| [18.1 Introduction](../content/dsa/chapters/18/18.1.mdx) | 706 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.2 What is Divide and Conquer Strategy?](../content/dsa/chapters/18/18.2.mdx) | 706 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.3 Does Divide and Conquer Always Work?](../content/dsa/chapters/18/18.3.mdx) | 707 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.4 Divide and Conquer Visualization](../content/dsa/chapters/18/18.4.mdx) | 707 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.5 Understanding Divide and Conquer](../content/dsa/chapters/18/18.5.mdx) | 708 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.6 Advantages of Divide and Conquer](../content/dsa/chapters/18/18.6.mdx) | 708 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.7 Disadvantages of Divide and Conquer](../content/dsa/chapters/18/18.7.mdx) | 709 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.8 Master Theorem](../content/dsa/chapters/18/18.8.mdx) | 709 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.9 Divide and Conquer Applications](../content/dsa/chapters/18/18.9.mdx) | 709 | P2 · Partial | Added a section-specific worked example and practice question. |
| [18.10 Divide and Conquer: Problems & Solutions](../content/dsa/chapters/18/18.10.mdx) | 710 | P1 · Gap | All 31 exercises. Recurrence derivations for search, sort, max/min, median, Strassen, and stock profit. |
| [19.1 Introduction](../content/dsa/chapters/19/19.1.mdx) | 734 | P2 · Partial | Added a section-specific worked example and practice question. |
| [19.2 What is Dynamic Programming Strategy?](../content/dsa/chapters/19/19.2.mdx) | 734 | P2 · Partial | Added a section-specific worked example and practice question. |
| [19.3 Properties of Dynamic Programming Strategy](../content/dsa/chapters/19/19.3.mdx) | 735 | P2 · Partial | Added a section-specific worked example and practice question. |
| [19.4 Can Dynamic Programming Solve All Problems?](../content/dsa/chapters/19/19.4.mdx) | 735 | P2 · Partial | Added a section-specific worked example and practice question. |
| [19.5 Dynamic Programming Approaches](../content/dsa/chapters/19/19.5.mdx) | 735 | P2 · Partial | Added a section-specific worked example and practice question. |
| [19.6 Examples of Dynamic Programming Algorithms](../content/dsa/chapters/19/19.6.mdx) | 736 | P2 · Partial | Added a section-specific worked example and practice question. |
| [19.7 Understanding Dynamic Programming](../content/dsa/chapters/19/19.7.mdx) | 736 | P2 · Partial | Added a section-specific worked example and practice question. |
| [19.8 Longest Common Subsequence](../content/dsa/chapters/19/19.8.mdx) | 741 | P3 · Aligned | Retained aligned content. |
| [19.9 Dynamic Programming: Problems & Solutions](../content/dsa/chapters/19/19.9.mdx) | 744 | P1 · Gap | All 48 exercises. Corrected the source-recurrence exercise series and added executable memoization, rolling values, and LIS reconstruction. |
| [20.1 Introduction](../content/dsa/chapters/20/20.1.mdx) | 795 | P2 · Partial | Added a section-specific worked example and practice question. |
| [20.2 Polynomial/Exponential Time](../content/dsa/chapters/20/20.2.mdx) | 796 | P2 · Partial | Added a section-specific worked example and practice question. |
| [20.3 What is a Decision Problem?](../content/dsa/chapters/20/20.3.mdx) | 796 | P2 · Partial | Added a section-specific worked example and practice question. |
| [20.4 Decision Procedure](../content/dsa/chapters/20/20.4.mdx) | 797 | P2 · Partial | Added a section-specific worked example and practice question. |
| [20.5 What is a Complexity Class?](../content/dsa/chapters/20/20.5.mdx) | 797 | P2 · Partial | Added a section-specific worked example and practice question. |
| [20.6 Types of Complexity Classes](../content/dsa/chapters/20/20.6.mdx) | 797 | P2 · Partial | Added a section-specific worked example and practice question. |
| [20.7 Reductions](../content/dsa/chapters/20/20.7.mdx) | 800 | P2 · Partial | Added a section-specific worked example and practice question. |
| [20.8 Complexity Classes: Problems & Solutions](../content/dsa/chapters/20/20.8.mdx) | 804 | P1 · Gap | All 18 classification exercises surfaced. Added a decision/certificate/reduction guide. |
| [21.1 Introduction](../content/dsa/chapters/21/21.1.mdx) | 808 | P2 · Partial | Added a section-specific worked example and practice question. |
| [21.2 Hacks on Bitwise Programming](../content/dsa/chapters/21/21.2.mdx) | 808 | P1 · Gap | Java bit isolation, masks, reversal, and adjacent-bit swap; signed widths and shifts explained. |
| [21.3 Other Programming Questions with Solutions](../content/dsa/chapters/21/21.3.mdx) | 816 | P1 · Gap | All 15 exercises. Selected Java and traces for shuffle, grouping anagrams, compacting spaces, and rotation. |
