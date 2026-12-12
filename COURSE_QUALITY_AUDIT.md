# Course quality audit

Baseline at `4c8817858ab4909a1be5bced88690c9a0aef79ab`, the merge of PR #47. The audit covers the current Next.js experience and its exported lesson sources. Preserve the historical static routes and their source files.

## Baseline measurements

| Measure | Count |
| --- | ---: |
| Chapters, lessons, topics | 21, 225, 32 |
| Unique lessons in a guided core sequence | 187 |
| Embedded runnable Java Labs | 225 |
| Lessons with a separate Java snippet in the lesson body | 95 |
| Lessons with a populated inline worked trace | 225 |
| Lessons linked to an interactive structure or algorithm visualization | 13 in 18 operations |
| Lessons with a practice heading or a numbered exercise | 224 |
| Numbered exercises across 25 lesson catalogs | 692 |
| Lessons directly cited in a scored quiz question | 75 |
| Lessons in a topic with a quiz | 225 across 32 topics |
| Lessons associated with independently graded Java checks | 6 |
| Lessons with explicit prerequisite lesson links under a prerequisite heading | 0 |
| Lessons with a complexity text match | 166 |
| Lessons with a boundary-case text match | 51 |
| Missing internal lesson or topic link targets | 0 |
| Exact recurring practice prompts | 18 groups covering 145 distinct lessons |

Reproduce with `node --import tsx scripts/audit-course-quality.ts`. The [lesson-by-lesson ledger](docs/course-quality-baseline.md) records the evidence per lesson. Trace presence measures a rendered block. Complexity and boundary measures use text markers and can overcount incorrect or unexplained claims and undercount coverage expressed in a different form. Practice count includes explanatory questions and guided reading prompts. Static trace coverage and Java Lab availability are different from verified algorithm state and compilation. A quiz link at topic level does not certify the contents of a lesson.

## Findings and priorities

| Priority | Finding and evidence | Repair |
| --- | --- | --- |
| High | Practice text tells learners to apply a named sorting method in 10.1–10.4, although those lessons explain purpose and classifications. The same prompt is used by 10.18, which works on directed acyclic graphs. The generic graph exercise in 9.6 specifically requires a cycle, a case with no topological ordering. The generic search exercise in 11.10 asks for array search indices without clearly defining candidate string offsets. | Replace repeated prompts with specific input, conditions, and a deliverable for the section actually taught. |
| High | 8.9 is mapped to a textbook section whose heading says Quick FIND. The page body demonstrates parent forests, weighting and path compression. Lesson 10.18 duplicates the name of 9.6 legitimately, yet only 9.6 is the core teaching entry. The curricular preview and practice need to preserve that distinction. | Document the heading discrepancy, keep the body scope, and link references to the guided teaching lesson. |
| High | The embedded Java Lab can show executed source lines, but the interactive trace registry at baseline has no dedicated operation for recursion unwind, heap extraction, disjoint-set compression or DP cell dependencies. A learner must infer these states from prose or snapshots. | Make those states explicit and test them against the corresponding algorithm. |
| High | Topic mastery uses completed core lessons and available quiz or independent judge evidence. There is no standalone graded evidence for most lessons, no structured scoring of reasoning, and no backed claim that 692 worked exercises are independent assessments. | Preserve existing evidence and labels. Separate self-checks and reveal events from independently verified mastery. |
| Medium | Missing linked prerequisites leave learners to infer dependencies. 1.22 assumes a recurrence model, 6.6 needs stack/queue operation and recursion, and 19.8 needs prefix-state definitions. | Add precise links and describe the required prior skill. Validate link targets and cycles. |
| Medium | Availability of a Java Lab is universal, but prose often says to trace the panel without identifying an invariant or why a branch/return is needed. An algorithm can compile and still teach a different pattern from its trace. | Cross-check result and intermediate state on the same input. Explain variables, bounds, and preconditions where they matter. |
| Medium | Challenge guidance currently has three expandable hints and a separate solution that can be requested immediately. Some early hints already disclose an approach. | Add a clear sequence in guided lesson practice, then apply appropriate sequencing to challenge hints while preserving accumulated assistance. |

## Textbook evidence and limits

The source is Narasimha Karumanchi’s *Data Structures and Algorithms Made Easy*, fifth edition, in the user-supplied 827-page PDF. The SHA-256 is `b56185c27f819bdeacbd74319885eeaaa33a3763b20afd4ac4e5052d54f4dcf2`. The current audit found all 225 numbered headings in the extracted PDF text and compared them to the current app mapping. The old extraction script starts at viewer page 15 and labels that page 15. A previous ledger added one to those labels. This audit records one-based PDF viewer pages directly and verifies headings against the extracted text at index page minus one.

The section number and title establish source scope only. The ledger makes no blanket claim about textbook examples, prose correctness, or all exercise answers. Chapter 8 has an apparent mislabeled source heading at 8.9 (PDF viewer page 416). Current titles for lessons in other chapters are close matches or editorial variants. Java adaptations, interview prompts, and app traces may be independently authored. Verify algorithm assumptions, sample states, edge cases, and complexity claims against behavior before certifying each lesson.
