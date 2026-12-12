# Course quality final report

Completed backlog and later verification are recorded in the [course quality follow-up](COURSE_QUALITY_FOLLOWUP.md).

The curriculum baseline and textbook heading audit cover all 225 lessons. This implementation pass changed 167 lessons and added the full guided-practice sequence to 22 lessons across all 21 chapters. The remaining lessons still need individual teaching-quality sign-off against the [lesson standard](LESSON_QUALITY_STANDARD.md). The implementation is on `codex/course-quality`. The local production build uses `2357d31`.

## Before and after

| Measure | Baseline | This pass |
| --- | ---: | ---: |
| Chapters, lessons, topics | 21 / 225 / 32 | 21 / 225 / 32 |
| Core lessons on the guided path | 187 | 187 |
| Lessons with a runnable Java Lab | 225 | 225 |
| Lessons with a separate Java snippet in the body | 95 | 95 |
| Lessons with an inline worked trace | 225 | 225 |
| Lessons linked to an interactive visualization | 13 | 16 |
| Interactive operations | 18 | 22 |
| Lessons with a detected practice prompt or catalog | 224 | 225 |
| Exact repeated practice-prompt groups | 18 | 0 |
| Numbered problems | 692 | 692 |
| Lessons with explicit linked prerequisites | 0 | 22 |
| Lessons directly referenced in a scored quiz question | 75 | 80 |
| Lessons covered by a quiz at topic level | 225 | 225 |
| Lessons connected to an independent Java judge assessment | 6 | 6 |
| Lessons with a complexity text match in the original body | 166 | 166 |
| Lessons with a boundary-case text match in the original body | 51 | 53 |
| Missing internal lesson or topic link targets | 0 | 0 |

The updated practice content replaces 145 repeated prompts and gives 3.9 its own Java-specific question. Nine Chapter 3 source notes now use verified one-based PDF viewer page numbers. The source heading on viewer page 416 uses an inconsistent Quick FIND label for 8.9. The section explains weighted parent forests, with path compression introduced on viewer page 420. The [baseline ledger](docs/course-quality-baseline.md) gives every source heading page and the original coverage flags. Run `node --import tsx scripts/audit-course-quality.ts` for current metrics or add `--json` for individual records.

## Learner workflow and evidence

- Guided practice supplies a problem, a prediction, four sequential hints, the walkthrough, a step-by-step trace, Java implementation notes, applicable cost derivation, boundary cases, and independent transfer practice. The summary links to the topic assessment. The expected output of each guided Java example was checked against the local runner.
- The self-check response and reveal state live in the current lesson page. The existing completion, quiz history, challenge attempts, challenge hint usage, and topic evidence retain their current persistence. A walkthrough reveal provides no additional mastery credit.
- The six public coding challenges each offer four named hint stages. A compiled graded attempt unlocks the full solution for a new learner. An already-open solution remains available. A later assisted submission keeps the archived hint count and assistance markers. The six independent checks remain without guidance and keep their existing submission and mastery rules.
- The lesson outline and reading position now include guided practice without changing the existing lesson section anchors. The visualization workspace adds recursion stack frames, min-heap removal, disjoint-set path compression, and an LCS grid with updated cells and referenced dependencies.
- Five new questions extend the existing quiz IDs and question sets. The seeded database check preserved earlier attempts. All 22 guided lessons now link to a scored question that references the lesson. Topic-level quiz evidence remains narrower than a graded proof or interview task.

## Verified locally

| Check | Observed result |
| --- | --- |
| Application and content checks | `npm test`, app and changed-feature ESLint, TypeScript, deterministic visualization tests, guided practice contracts, and prerequisite ID and cycle checks passed. |
| Lesson integrity | The curriculum audit verified 225 lesson modules, core versus related order, 15 topic entries, and 692 exercise IDs. Existing source-based regressions executed selected algorithm and practice programs. |
| Java | All 128 lesson and problem-set snippets compiled. All 225 embedded examples compiled, ran, produced output, and emitted in-range source trace steps in both development and production-mode sweeps. The Java examples, route, and runner were identical in the final preview build. Following the 21.2 guard change, the updated example ran again and correctly handled bit 31, rejected index 32, and rejected negative indices. The 22 guided stdout fixtures matched. |
| Database and judge | Challenge and analytics fixtures passed in a disposable database. They covered duplicate and assisted attempts, independent mastery, legacy progress, related reading, and account isolation. The judge suite passed all 12 programs, the public example, and verdict edge cases on an isolated rerun. One positive program timed out on the initial run while other verification jobs were active. |
| Production build and HTTP smoke | `npm run build` succeeded. The local production smoke rendered 225 lessons, all 692 practice examples, 32 topics, and the curriculum. It followed the Arrays and Graphs guided transitions and verified five existing practice links. |
| Signed-in Chrome | A disposable learner registered, resumed Arrays after opening related reading, persisted lesson completion, followed Graphs Next lesson links, and opened all 22 guided lessons across 21 chapters. Quiz submission and history, a newly seeded scored question, challenge hint persistence and solution gating, four new visualization controls, and production-built Run & trace were exercised. |
| Responsive and accessible interactions | Guided practice was exercised at 390, 1440, and 2560 px, including keyboard activation, required reasoning, hint order, and step endpoints. The LCS workspace was exercised at 390, 768, 1440, and 2560 px. Its maximum-size input was also checked at 320 px, including the focusable table scroller. Semantic labels and status output were checked by browser queries. A full assistive-technology audit remains outside these checks. |

## Outstanding lesson work

The table below identifies the lessons with guided practice and the exact lesson IDs that still need an individual review for prerequisites, justified complexity, edge cases, trace alignment, interview practice, and appropriate assessment. The remaining group includes conceptual readings and exercise catalogs, for which the [lesson standard](LESSON_QUALITY_STANDARD.md) specifies different evidence.

There are 203 lessons outside the guided-practice series, 145 lessons with no direct quiz mapping, and 219 lessons with no independent coding check mapped to them. Some of those lessons are conceptual and do not need standalone coding. The audit has mapped textbook scope for all headings, but detailed verification of every claim, figure, exercise answer, complexity derivation, and trace across the remaining lessons is still open. A successful Java run checks one concrete program and trace path. It cannot establish correctness for all inputs.

Source-dependent open items include the figure-based material noted in 1.23 and 1.28, plus queue practice 5.7 problem 1, tree practice 6.11 problem 71 and 6.13 problem 92, heaps 7.8 problems 7 and 31, divide and conquer 18.10 problems 1 and 17, DP 19.9 problems 6, 11, 12, 30, and 47, and bitwise 21.3 problem 13. The app provides exercise entries and adaptations. Equivalence to the rendered source figures still needs review.

Future batches should prioritize correctness and reasoning on shortest paths, MSTs, open addressing deletion and resize, BST deletion, backtracking state restoration, advanced selection and sorting, and DP reconstruction. Where a topic currently relies on multiple-choice questions, follow the latest teaching examples with independently judged variants and explicit reasoning checks.

| Chapter | Guided practice | Further review |
| --- | --- | --- |
| 1. Introduction | 1.6 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.7, 1.8, 1.9, 1.10, 1.11, 1.12, 1.13, 1.14, 1.15, 1.16, 1.17, 1.18, 1.19, 1.20, 1.21, 1.22, 1.23, 1.24, 1.25, 1.26, 1.27, 1.28 |
| 2. Recursion and Backtracking | 2.5, 2.11 | 2.1, 2.2, 2.3, 2.4, 2.6, 2.7, 2.8, 2.9, 2.10, 2.12 |
| 3. Linked Lists | 3.6 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12 |
| 4. Stacks | 4.4 | 4.1, 4.2, 4.3, 4.5, 4.6, 4.7 |
| 5. Queues | 5.6 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.7 |
| 6. Trees | 6.6 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12, 6.13, 6.14 |
| 7. Priority Queues and Heaps | 7.6 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.7, 7.8 |
| 8. Disjoint Sets ADT | 8.9 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.10, 8.11 |
| 9. Graph Algorithms | 9.5 | 9.1, 9.2, 9.3, 9.4, 9.6, 9.7, 9.8, 9.9 |
| 10. Sorting | 10.6 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.7, 10.8, 10.9, 10.10, 10.11, 10.12, 10.13, 10.14, 10.15, 10.16, 10.17, 10.18, 10.19, 10.20 |
| 11. Searching | 11.6 | 11.1, 11.2, 11.3, 11.4, 11.5, 11.7, 11.8, 11.9, 11.10, 11.11 |
| 12. Selection Algorithms [Medians] | 12.3 | 12.1, 12.2, 12.4, 12.5, 12.6 |
| 13. Symbol Tables | 13.2 | 13.1, 13.3, 13.4 |
| 14. Hashing | 14.12 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8, 14.9, 14.10, 14.11, 14.13, 14.14, 14.15, 14.16, 14.17, 14.18 |
| 15. String Algorithms | 15.6 | 15.1, 15.2, 15.3, 15.4, 15.5, 15.7, 15.8, 15.9, 15.10, 15.11, 15.12, 15.13, 15.14, 15.15 |
| 16. Algorithms Design Techniques | 16.4 | 16.1, 16.2, 16.3, 16.5 |
| 17. Greedy Algorithms | 17.7 | 17.1, 17.2, 17.3, 17.4, 17.5, 17.6, 17.8 |
| 18. Divide and Conquer Algorithms | 18.8 | 18.1, 18.2, 18.3, 18.4, 18.5, 18.6, 18.7, 18.9, 18.10 |
| 19. Dynamic Programming | 19.8 | 19.1, 19.2, 19.3, 19.4, 19.5, 19.6, 19.7, 19.9 |
| 20. Complexity Classes | 20.6 | 20.1, 20.2, 20.3, 20.4, 20.5, 20.7, 20.8 |
| 21. Miscellaneous Concepts | 21.2 | 21.1, 21.3 |
