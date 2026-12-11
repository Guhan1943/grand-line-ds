# Phase 8 · Integration and release verification

The restored Next.js workspace is on local branch `codex/product-restoration`. It builds and serves on port 3001 with an isolated PostgreSQL database and the local Docker Java runner. Existing learner databases were left intact.

Local implementation and validation are complete. Phase 8 remains **Partially complete** under the original release checklist until hosted and assistive-technology checks are available.

## Local verification

- `npm test` passed, including compilation of 128 Java snippets. TypeScript, app and feature lint, Prisma validation and `git diff --check` passed.
- The challenge foundation and isolated Java judge checks passed for all three launch challenges and the wrong-answer, compile-error, runtime-error and timeout outcomes. Analytics and portability PostgreSQL fixtures passed against the release database.
- The production Webpack build completed. All seven migrations applied to a fresh local database. Repeated seed and migration runs were idempotent. Prisma detected no schema differences. Local records matched six phases, 32 topics, 21 chapters, 225 lessons, 32 quizzes and three graded challenge definitions.
- A separate populated database upgraded from the previous schema. An injected error inside the workspace-services migration rolled it back. Retrying the migration preserved the existing note, bookmark, core resume pointer and a zero-score quiz attempt with its feedback.
- Curriculum HTTP smoke rendered 225 lessons, 692 practice walkthroughs, 32 topics and the curriculum. It followed the Arrays, Linked Lists, Graph Basics and Graph Algorithms routes and all five guided practice links.
- Chrome verified registration, sign-in, authentication callback paths and credential URL protection before hydration and after interaction. It also verified lesson navigation and notes, quiz submission and persisted feedback, visualization controls, experiment ownership and replay, analytics and mastery, private search, notification preferences and inbox actions, and backup export and restore.
- All 225 lesson-specific Java Lab examples compiled and ran using the local production server. Each printed output and returned trace steps within the submitted source. The focused runner suite also passed on search, arrays, recursion, sorting, compiler and runtime diagnostics, and trace limits.
- A signed-in Chrome session followed curriculum → Arrays lesson → visualization → saved paused experiment → lesson Java Lab → Java implementation challenge. It verified a rejected attempt and a later accepted attempt, the dashboard evidence, unsaved note recovery, note storage, related-reading resume isolation, accessible page landmarks, keyboard focus, and redirect after clearing the session.
- Browser layouts were checked down to 320 px and up to 2560 px. Reduced-motion and keyboard tests ran in Chrome. Physical device, screen-reader software and hosted preview coverage remain open.

## Release status

The local build and disposable database checks do not use production credentials. The Neon verification script targets the configured production connection, so local row and migration counts were verified directly in PostgreSQL. The hosted build, migrations, Java Sandbox behavior and application workflows are still pending an authorized preview or production release.

## Files and prior phase reports

| Phase | Report |
| --- | --- |
| Audit | [Baseline and risks](RESTORATION_AUDIT.md) |
| Foundation | [Challenge data](restoration-phase-1.md) |
| Practice | [Challenge workflow](restoration-phase-2.md) |
| Visualizer | [Deterministic execution](restoration-phase-3.md) |
| Experiments | [Saved traces and templates](restoration-phase-4.md) |
| Analytics | [Activity and mastery](restoration-phase-5.md) |
| Workspace | [Search, profile and inbox](restoration-phase-6.md) |
| Data portability | [Export and restore](restoration-phase-7.md) |
