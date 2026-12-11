# Grand Line DSA feature matrix

Status is for the current Next.js checkout at `38a7b38`. **Existing** means an App Router capability exists. **Partial** means some of the requested capability exists in Next.js. **Legacy-only** means usable behavior is confined to the classic browser app. **Missing** means this audit found no implementation of the requested behavior. **Needs improvement** means the behavior exists but needs adaptation for this brief. Bracketed source keys resolve below. DB means proposed PostgreSQL work after Phase 0.

## Current MVP and educational experience

| Requirement | Status | Sources and reuse | Required change, dependency, and DB impact | Verification |
| --- | --- | --- | --- | --- |
| Curriculum, topic pages, core/related lesson order, TOC and curriculum search | Existing | [Content], [Lesson] | Retain stable IDs, section anchors and phase shortcuts. No DB change. | Full route smoke and related reading regression. |
| Account, bookmarks, notes and drafts | Existing | [Account], [Progress] | Keep current ownership and topic-scoped data. Account settings can extend User in H. | Registration and sign-in, two-account access, drafts, bookmarks. |
| Resume, recent topics and topic studied status | Existing | [Progress] | Preserve latest-core-view semantics and existing rows when adding evidence. | Related reading, dashboard resume, prior records. |
| Lesson-specific Java editing, execution and trace | Existing | [Lab] | Preserve the editor, runner route and query links when adding A and B. | Local Docker and authenticated Vercel preview, compile/error/step paths. |
| Quiz catalog, knowledge checks, answers and feedback history | Existing | [Quiz] | Preserve per-quiz history and legacy feedback fallback. Aggregate in C only. | Cross-user history, repeat attempts, zero scores, old snapshots. |
| Guided intuition, brute force and optimization, dry run, code, time/space, edges and practice | Needs improvement | [Content], [Lesson], [Embedded], [Lab] | Reuse authored walkthroughs. Build links between A, B and lessons. Add missing sections only where they teach the concept. No DB edits for the content. | Audit representative conceptual, implementation and advanced lessons. Follow lesson-to-practice links. |

## A · Deterministic visualizer

| Requirement | Status | Sources and reuse | Required change, dependency, and DB impact | Verification |
| --- | --- | --- | --- | --- |
| Separate visualizer workspace | Legacy-only | [Engine], [Lab] | New route such as `/visualizations`. Keep `/visualizer?lesson=…` serving Java Lab. No DB required. | Direct links, active navigation, Lab regression. |
| Step forward/back, reset, history, active elements, state changes and explanations | Partial | [Engine], [Embedded], [Lab] | Port control and renderer contracts around deterministic steps. Reuse Lab concepts and accessible status. No DB. | Same state across Next, Prev, seek and reset. |
| Play/pause, speed and replay | Legacy-only | [Engine] | Port timer lifecycle. Persist optional playback defaults through H. | Pause at end/unmount, keyboard and reduced motion. |
| Predictions and code/pseudocode synchronization | Partial | [Embedded], [Engine], [Lab] | Bind checkpoint IDs and verified line maps to trace steps. Use pseudocode when Java mapping is absent. | Checkpoint reveal/retry and each mapped line. |
| Arrays, linear search and binary search | Legacy-only | [Engine], [Embedded] | Port tested seven-operation engine into a typed pure domain. No DB. | Empty/duplicates/bounds, sorted precondition and deterministic replay. |
| Sorting; lists, stacks, queues and recursion | Partial | [Content], [Embedded], [Lab] | Promote relevant fixtures to configurable algorithms, verify sorting invariants. Add missing variants. No DB. | Small valid/invalid inputs, base cases, ordering and state transitions. |
| Trees, BSTs, heaps, hash tables, graphs and traversals | Partial | [Content], [Embedded], [Lab] | Convert reference material and validated fixtures into typed models, add missing implementations. No DB. | Empty structures, ties, collisions, cycles, disconnected graphs, correct traversal order. |

## B · Challenges

| Requirement | Status | Sources and reuse | Required change, dependency, and DB impact | Verification |
| --- | --- | --- | --- | --- |
| Separate catalog, details, title, description, pattern, topic and difficulty | Legacy-only | [Challenge], [Content] | Add `/practice` routes, stable challenge definitions and curated task specs. Add versioned definition identity. | Catalog/detail links, valid topic/lesson references, distinct quiz navigation. |
| Search, topic/difficulty/operation/pattern and learning-status filters | Partial | [Challenge], [Content] | Port legacy controls. Join owner-specific status and support shareable filters. Topic/pattern taxonomy depends on challenge definitions. | Filter intersections, guest visibility, no matches, keyboard. |
| Constraints, public I/O examples, expected behavior, solution and related lessons | Partial | [Challenge], [Content] | Use structured specs, explicitly public examples and gated solution disclosure. Link using current core IDs. No additional table required for authored assets. | Render limits/edge cases, no private fixtures in public output, live lesson links. |
| Hints, progressive reveal, retries and feedback | Legacy-only | [Challenge] | Distinguish incremental hints from solution reveal. Persist or authenticate assistance metadata for independent evidence. Allow retries within fair-use runner limits. | Hint order, refresh/retake cannot erase assistance, actionable sanitized feedback. |
| Java submissions, hidden test cases and trusted grading | Missing | [Lab] is an isolation reference | New server judge contract with public/private data split and Phase 1 attempt foundation. Keep Lab tracing separate. | Compile/pass/fail cases, fresh isolation, timeout, cancellation, output caps, private fixture redaction and abuse controls. |
| Submission history, attempt counts and completion | Legacy-only | [Challenge], [Quiz] | Save revisioned owner-scoped attempts. Derive completion from authoritative accepted verdicts. | Two accounts, duplicate request, newest first, error vs incorrect. |
| Mastery, recommendations and practice dashboard | Legacy-only | [Challenge], [Progress] | Port per-challenge status and next-action ideas. Require verified evidence and distinguish assisted completion from independent success. Depends on B and C. | Evidence rules, honest denominators, no data, related lesson suggestions. |

## C · Analytics and mastery

| Requirement | Status | Sources and reuse | Required change, dependency, and DB impact | Verification |
| --- | --- | --- | --- | --- |
| Lesson completion tracking | Missing | [Progress], [Lesson] | Add per-user/topic/lesson completion. Keep views and explicit completion separate. | Related reading never marks core complete. Idempotence and preexisting progress. |
| Challenge attempt, completion and mastery evidence | Legacy-only | [Challenge] | Consume verified B outcomes and assistance history. Reuse attempt table. | Accepted, hinted, solved, retried and infrastructure-failure cases. |
| Quiz history and topic/phase progress | Existing | [Quiz], [Progress] | Preserve per-quiz history and PR #46 aggregates. Add per-topic evidence and progress at lesson granularity. | Valid counts, known denominators and account scoping. |
| Activity history and study sessions | Missing | [Progress], [Challenge] | Append meaningful learning events and add bounded study sessions. Never reconstruct old time-on-task from latest view. | Duplicate events, idle cutoff, overlapping tabs, stale sessions, timezone. |
| Learning statistics, trends and recommendations | Partial | [Progress], [Challenge] | Use owner-scoped verified events with documented windows. Add weak-topic rules with minimum evidence. | No-signal states, zero scores, dates, stable tie breaks, unknown topics. |
| Configurable understanding, implementation and independent work | Missing | [Quiz], [Challenge] | Define separate metrics and versioned rules over trusted quizzes and attempts, retain manual studied. | Three independent dimensions, rule changes, imported/unverified evidence. |

## D–E · Experiments and templates

| Requirement | Status | Sources and reuse | Required change, dependency, and DB impact | Verification |
| --- | --- | --- | --- | --- |
| Create, edit, save, load, duplicate, delete with confirmation | Legacy-only | [Experiment] | PostgreSQL experiment records scoped by owner. Use validated A configuration and revision checks. | Lifecycle, reload, two users, stale edits and failed saves. |
| Archive/restore, organize, topic links, resume | Legacy-only | [Experiment] | Archive timestamp, search/filter, optional topic FK, and paused cursor restore. Add user/updated indexes. | Archived data, topic changes, duplicate ID, unsupported engine version, no autoplay. |
| Built-in and custom templates, search and categories | Legacy-only | [Experiment] | Immutable built-in definitions, owner-scoped template table, validated categories and configs. | Built-ins read-only, pagination/filters, private names never leak. |
| Create, edit, duplicate, delete, load and save experiment as template | Legacy-only | [Experiment] | Use the same validated config as D. Load as a draft/new experiment or confirm replacing active edits. | Independent copies, unsaved input, collision and concurrent edit. |

## F–H · Application services

| Requirement | Status | Sources and reuse | Required change, dependency, and DB impact | Verification |
| --- | --- | --- | --- | --- |
| Global search for topics, lessons, concepts, algorithms, structures, challenges and visualizations | Partial | [Shell], [Content], [Workspace] | Add a shell search control and typed public index from stable route metadata. Retain curriculum search. Depends on A/B for their categories. | Ranking, category labels, real destinations and assisted keyboard navigation. |
| Search experiments/templates and suggestions, loading, empty/no-result states | Legacy-only | [Workspace], [Experiment] | Server-scope private search, bound results and debounce network queries. No dedicated search service initially. | Two accounts, response races, Escape/focus restoration, slow request. |
| Notifications, unread count, read/read all, delete, preferences | Legacy-only | [Workspace] | Add notification and preference persistence. Version event categories and deduplicate milestones. No external notifications in this release. | Retry deduplication, bulk-read scoping, disabled categories, unread integrity, no notification on every view. |
| Profile name, image, joined date, account details and summary | Partial | [Account], [Progress], [Workspace] | Use User and real stats. Support initials or existing verified image. Optional uploads require a private storage design. | Guest/privacy boundaries, validation, missing image, dates. |
| Theme, accessibility, playback, notification and account preferences | Partial | [Shell], [Workspace], [Engine] | Persist authenticated defaults in a versioned preference model, keep OS defaults, and require verification for sensitive account changes. | Reload across sessions, hydration, reduced-motion, playback defaults, unauthorized update. |

## I · Data portability

| Requirement | Status | Sources and reuse | Required change, dependency, and DB impact | Verification |
| --- | --- | --- | --- | --- |
| Versioned export and accountable data coverage | Legacy-only | [Portable], [Progress], [Quiz], [Experiment] | Export explicit user-owned records for progress, notes, bookmarks, quiz/challenge history, experiments, templates, and preferences. Exclude auth data. | Round trip and field allowlist across all stores. |
| Import validation, preview, merge, replace and error reporting | Legacy-only | [Portable] | Use strict schemas, owner-scoped conflict preview, revision-bound confirmation and transactions. The current browser importer cannot restore account rows. | Invalid, oversized/duplicate/older formats, merge, stale preview, cancel, atomic failure and explicit replace. |
| Account safety, duplicate identity and evidence integrity | Missing | [Account], [Quiz], [Portable] | Ignore external owner IDs; remap relationships; preserve trusted grades only with verifiable account provenance. Legacy imports stay unverified. | Cross-account attempts, tampered outcomes, idempotent re-import and recovery backup. |

## Source keys

| Key | Files |
| --- | --- |
| Content | `content/dsa/manifest.json`, `content/dsa/chapters/`, `content/practice-walkthroughs.js`, `scripts/export-legacy-content.mjs`, `src/lib/curriculum.ts` |
| Lesson | `src/app/(workspace)/learn/[lessonId]/page.tsx`, `src/app/(workspace)/topics/[topicId]/page.tsx`, `src/features/curriculum/`, `src/mdx-components.tsx` |
| Shell | `src/components/app-shell.tsx`, `src/components/app-navigation.tsx`, `src/app/globals.css` |
| Account | `src/auth.ts`, `src/lib/current-user.ts`, `src/features/auth/`, `prisma/schema.prisma` |
| Progress | `src/features/progress/`, `src/app/(workspace)/dashboard/page.tsx`, `src/app/(workspace)/notes/page.tsx`, `src/app/(workspace)/bookmarks/page.tsx` |
| Quiz | `src/features/quizzes/`, `src/app/(workspace)/quizzes/`, `prisma/seed.ts` |
| Lab | `src/features/java-lab/`, `src/app/(workspace)/visualizer/page.tsx`, `src/app/api/java-lab/route.ts`, `tools/java-lab/` |
| Engine | `src/visualizer/execution-engine.js`, `execution-history.js`, `java-reference.js`, `array-visualizer.js` in the same folder |
| Embedded | `src/lesson-visualizations/lesson-visualizations.js`, `scripts/test-lesson-visualizations.js` |
| Challenge | `src/learning/challenge-engine.js`, `learning-progress.js`, `workspace-learning.js` in the same folder |
| Experiment | `src/experiments/experiment-store.js`, `workspace-experiments.js` in the same folder |
| Workspace | `src/workspace/workspace-services.js`, `workspace-app.js` in the same folder |
| Portable | `src/workspace/portable-data.js`, `scripts/test-portable-data.js` |

[Content]: ../content/dsa/manifest.json
[Lesson]: ../src/features/curriculum/
[Shell]: ../src/components/app-shell.tsx
[Account]: ../src/auth.ts
[Progress]: ../src/features/progress/
[Quiz]: ../src/features/quizzes/
[Lab]: ../src/features/java-lab/
[Engine]: ../src/visualizer/execution-engine.js
[Embedded]: ../src/lesson-visualizations/lesson-visualizations.js
[Challenge]: ../src/learning/challenge-engine.js
[Experiment]: ../src/experiments/experiment-store.js
[Workspace]: ../src/workspace/workspace-services.js
[Portable]: ../src/workspace/portable-data.js
