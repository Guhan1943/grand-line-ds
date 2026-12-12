# Grand Line DSA — Curriculum Restructuring Specification

**Status:** In progress  
**Source of truth:** *Data Structures and Algorithms Made Easy*, 5th edition, Narasimha Karumanchi, including the chapter text (not only the printed Table of Contents).  
**Implementation target:** Java-first instruction for interview preparation.  
**Rule:** Preserve the book's chapter and section order. Clearly label any interview-oriented additions as supplements; do not silently attribute them to the book.

## 1. Audit decisions

1. Retain the existing 21-chapter sequence and existing section IDs.
2. Correct Chapter 8 by adding sections **8.6 Fast FIND Implementation (Quick FIND)** and **8.7 Fast UNION Implementation (Quick UNION)**. These occur in the chapter body even though they are absent from the printed contents list.
3. Keep the problem catalog; audit it against the book's problem-set ordering and verify Java solutions independently.
4. Do not mark a section complete merely because a roadmap entry exists.
5. Replace generic placeholder explanations and generic dry-run instructions with section-specific teaching material.
6. Preserve learner progress when curriculum content is updated. A progress reset is a separate learner-data action, not a side effect of changing curriculum files.

## 2. Canonical lesson contract

Every teachable section must declare which parts apply. Do not force irrelevant algorithm patterns into conceptual sections or problem-set indexes.

- **Source scope:** exact book section title and source page range; note omissions or unavailable figures.
- **Concept and intuition:** define terminology and explain why the concept exists.
- **Prerequisites and connections:** link to earlier book sections.
- **Core explanation:** diagrams, properties, operations, invariants and trade-offs.
- **Approach comparison:** brute force → improved → optimal when the topic is an algorithmic problem; explain when an approach is not applicable.
- **Algorithm:** clear steps or pseudocode.
- **Worked dry run:** concrete input, every important state change, and final result.
- **Java implementation:** compilable, readable code; explain variables, loops, conditions, calls and returns.
- **Correctness reasoning:** invariant, proof idea, or reason the procedure works.
- **Complexity:** derive time and auxiliary space; discuss best/average/worst where meaningful and state assumptions.
- **Edge cases and common mistakes.**
- **Practice:** book problems first, then clearly labelled supplementary interview problems.
- **Mastery check:** learner explains the idea, traces it, implements it, and justifies complexity without copying.

A section may use a subset of these blocks where appropriate, but the omitted blocks must be marked **not applicable**, not silently absent.

## 3. Chapter-by-chapter restructuring scope

The section IDs and titles remain in `curriculum.js`. This scope describes the content that must be taught and checked inside those sections.

| Chapter | Required teaching scope and audit focus |
|---|---|
| 1. Introduction | Variables, types, data structures, ADTs, algorithms, why analysis matters, running-time analysis, comparing algorithms, growth rates, analysis cases, asymptotic notation (O, Ω, Θ), logarithms/summations, divide-and-conquer and subtract-and-conquer recurrences, Master Theorems, guessing/confirmation, amortized analysis. |
| 2. Recursion and Backtracking | Recursive definition, base and recursive cases, progress toward base case, call-stack/memory visualization, recursion versus iteration, recursive examples, Towers of Hanoi, recursive sortedness, backtracking search tree, choose/check/recurse/undo, pruning, binary and k-ary strings, N-Queens, knapsack, Hamiltonian cycles and graph coloring where covered by the source/problem set. |
| 3. Linked Lists | List ADT; motivation; arrays and dynamic arrays comparison; singly, doubly and circular lists; memory-efficient doubly linked lists; unrolled lists; skip lists; traversal, insertion, deletion, search, reversal and pointer correctness. |
| 4. Stacks | Stack behavior and LIFO; stack ADT; use cases; array and linked implementations; overflow/underflow and exceptions; implementation comparison; applications such as expression processing and call-stack behavior where supported by the source. |
| 5. Queues | FIFO behavior; queue ADT; use cases; exceptions; applications; array/linked implementations and circular-array mechanics; implementation trade-offs. |
| 6. Trees | Tree terminology; binary-tree forms and properties; traversals; generic/n-ary trees; threaded traversals; expression trees; XOR trees; BST operations; balanced BST concepts; AVL balance and rotations; other tree variations named by the source. |
| 7. Priority Queues and Heaps | Priority-queue ADT and applications; array/list/tree implementation trade-offs; binary heap structure and order property; insert, peek, extract, heapify/build-heap; heapsort; operation-level complexity. |
| 8. Disjoint Sets ADT | Equivalence relations/classes; disjoint-set operations and applications; implementation trade-offs; **8.6 Quick FIND**; **8.7 Quick UNION**; 8.8 slow FIND / fast UNION; 8.9 quick FIND variants and path compression as described in the chapter; compare sequences of operations and amortized behavior. |
| 9. Graph Algorithms | Graph terminology and applications; representations; BFS and DFS; traversal state; topological sorting and cycle constraints; shortest paths (unweighted and weighted variants in source); minimum spanning trees; Prim/Kruskal where covered; disconnected graphs and complexity by representation. |
| 10. Sorting | Sorting purpose and classification; stability, in-place and other classifications; bubble, selection, insertion, Shell, merge, heap, quick and tree sort; algorithm comparison; linear sorting; counting, bucket and radix sort; topological sorting; external sorting and multiway merge concepts; stability and input assumptions. |
| 11. Searching | Search types; unordered and ordered linear search; binary search; interpolation search; comparisons; symbol tables/hashing cross-reference; string searching cross-reference. |
| 12. Selection Algorithms | Selection problem; selection by sorting; partition-based selection; median of medians / linear selection; k smallest elements in sorted order; correctness and worst-case guarantees. |
| 13. Symbol Tables | Symbol-table contract and operations; implementations using unordered/ordered arrays, linked structures, search trees and hashing as covered; compare search, insertion, deletion, ordering and space trade-offs. |
| 14. Hashing | Hash-table ADT; hash function and components; load factor; collision behavior; separate chaining; open addressing; linear/quadratic probing and double hashing where covered; comparison; expected O(1) assumptions; hashing limitations; Bloom filters and false positives. |
| 15. String Algorithms | String matching problem; brute force; Rabin–Karp and rolling hash; finite automata; KMP and prefix/failure table; Boyer–Moore; string storage; hash tables/BSTs for strings; tries; ternary search trees; suffix trees; compare time and space. |
| 16. Algorithms Design Techniques | Classifications by implementation, design and other dimensions as laid out by the book; distinguish paradigms from data structures; compare when each technique applies. |
| 17. Greedy Algorithms | Greedy strategy; greedy-choice property and optimal substructure; proof/counterexample of correctness; limitations; applications named by source (including Huffman where present); distinguish locally optimal from globally optimal. |
| 18. Divide and Conquer | Divide/combine structure; recursion visualization; when it works or fails; advantages/disadvantages; recurrence construction; Master Theorem; source applications such as merge sort, quicksort and binary search. |
| 19. Dynamic Programming | DP strategy and properties; overlapping subproblems and optimal substructure; top-down memoization and bottom-up tabulation; define states, transitions, base cases and evaluation order; source examples including LCS and other listed DP problems; reconstruct solutions where applicable. |
| 20. Complexity Classes | Polynomial/exponential time; decision problems and procedures; complexity classes; P, NP and related classes named in the book; reductions; NP-hard/NP-complete distinctions and source examples; avoid claiming P ≠ NP. |
| 21. Miscellaneous Concepts | Bitwise programming operations and identities; other programming questions in the source; preserve source question order and clearly mark any partial transcription or missing figures/solutions. |

## 4. Coverage and quality states

Use separate states; do not conflate them:

- **Indexed:** section exists in the roadmap.
- **Source-audited:** section has been checked against the book chapter body and problem set.
- **Content-drafted:** section-specific explanation exists.
- **Java-verified:** code compiles and examples have been checked.
- **Dry-run-verified:** trace matches the implementation.
- **Complexity-verified:** derivation and assumptions are explicit.
- **Practice-mapped:** relevant source problems are linked and ordered.
- **Mastery-ready:** all applicable quality checks pass.

A learner's personal status (not started / in progress / studied / mastered) is separate from these content-quality states.

## 5. Work sequence

### Phase A — Source and index integrity
- [x] Preserve the 21-chapter sequence.
- [x] Add the two missing Chapter 8 body sections to the index.
- [ ] Verify every section title and ordering against the book chapter body.
- [ ] Record source page ranges and any figure/table dependencies.

### Phase B — Content audit and repair
- [x] Source-audit Chapters 1–2 against the chapter body (Chapter 1, pp. 16–61; Chapter 2, pp. 62–74). Chapter 1 sections 1.1–1.28 and Chapter 2 sections 2.1–2.12 were checked in source order. Figure-only formulas/code in Chapter 1 problem sets remain explicitly partial and are not treated as fully transcribed. Chapter 2 now has explicit traces for call-stack memory, recursion versus iteration, binary backtracking, k-ary strings, eight-neighbor regions and the source recurrence T(n) = 2T(n − 1) + 2ⁿ.
- [ ] Source-audit Chapters 4–7 for section-level examples, Java code and source-faithful dry runs.
  - [x] Chapter 3 source-audited against pp. 74–161. Replaced generic material in 3.3–3.12 with section-specific explanations and traces; corrected the unrelated StackDemo in 3.12. The XOR-pointer section is conceptual only for Java; figure-based unrolled-list formulas and skip-list implementation diagrams remain labelled source limitations. Java problem solutions still require independent compilation and verification.
- [ ] Repair Chapter 8, including the newly indexed 8.6 and 8.7.
- [ ] Audit Chapters 9–15 algorithm-by-algorithm.
- [ ] Audit Chapters 16–21 concept-by-concept and problem-by-problem.

### Phase C — Problem bank
- [ ] Map each problem-set entry to the exact book section and source order.
- [ ] Identify missing, duplicated, paraphrased or only partially represented problems.
- [ ] Verify every supplied Java solution; distinguish reference solution from learner exercise.
- [ ] Do not claim full coverage of the book's approximately 700 problems without a completed reconciliation.

### Phase D — Learning experience
- [x] Standardize all non-Chapter-3 lessons (Chapters 1, 2 and 4–21) to the Chapter 3 lesson layout: numbered concept, intuition, core explanation, Java mapping where applicable, complexity guidance, common mistakes, understanding checks, practice and mastery checkpoint. Preserve existing code panels and source text. Conceptual/mathematical sections are not forced to contain Java code.
- [ ] Show source coverage separately from lesson quality and learner mastery.
- [ ] Add section prerequisites and recommended learning order without changing book order.
- [ ] Keep interview supplements explicitly labelled.
- [ ] Source-audit the new guided trace panels against the exact textbook algorithms; some chapter-level traces are illustrative scaffolds rather than complete per-section worked solutions.
- [ ] Run curriculum, lesson-contract, Java compilation and dry-run regression checks.

## 6. Acceptance criteria

The restructuring is complete only when:

1. Every source chapter and section is represented in the right order, including Chapter 8's body-only sections.
2. Every section is source-audited; partial or unavailable source material is labelled.
3. No section relies on generic filler in place of its actual topic.
4. Every algorithmic lesson has a concrete dry run and a Java implementation or an explicit reason code is not applicable.
5. Complexity explanations derive the result and state assumptions.
6. Source problems are mapped and Java solutions are tested independently.
7. Automated validation passes and the learner's progress remains separate from curriculum authoring status.

## 7. Progress reset note

Learning records are browser-local. Use **Settings → Reset learning progress** in the deployed application to clear lesson statuses, challenge attempts, hints, explored operations and recent activity. The reset flow previews the data and asks for confirmation; it can offer a backup first. It does not delete the learner profile, saved experiments or templates. Curriculum changes must never silently reset learner data.


### Post-merge textbook content audit
- Follow-up audit branch: `audit/textbook-traces-and-java-coverage`.
- Detailed trace and Java coverage log: [TEXTBOOK_CONTENT_AUDIT.md](TEXTBOOK_CONTENT_AUDIT.md).
- 225/225 lessons now have section-specific trace panels; 91 have Java code panels and 134 remain conceptual, mathematical, comparative or survey-oriented by design.
- Keep the follow-up PR in draft until its latest validation run and exact source/edge-case review are complete.

## Supplements outside the book

- **1.29 Java Toolkit for the Rest of the Course.** Added after the book's Chapter 1 sections as a labelled supplement. It is on the guided path in Programming Basics after 1.2 and teaches the Java language and library features that later lessons assume: array and object references, strings, the main collection classes with their costs, numeric pitfalls and exceptions. It is not attributed to the textbook.

- **21.4–21.8 Interview Patterns (Supplement).** Two pointers and sliding window, prefix sums and difference arrays, monotonic stack and grid BFS, tree interview problems (LCA, right view, diameter), and how to choose a technique. They form the `interview-patterns` topic in Programming Techniques, with a three-question check. They are interview additions, not textbook content, and each title says so.
- **Java refresher link.** Lessons whose Java example uses the common collection classes link to 1.29 above the lab. The per-lesson "Review if needed" prerequisite already existed for every lesson except 1.1.
