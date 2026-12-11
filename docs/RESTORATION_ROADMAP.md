# Grand Line DSA restoration roadmap

The phases below follow the product brief's order. Each phase should be delivered as focused, reviewable changes in the existing repository and end with a completion report. Current status is in the [audit](RESTORATION_AUDIT.md). Expected models and contracts are in the [architecture proposal](ARCHITECTURE_PROPOSAL.md).

## Phase 0 · Audit and plan

Inventory App Router routes, latest working tree and production branch, Auth.js, current Prisma migrations and seeds, live and legacy learner workflows, and PRs #25, #28 and #45. Establish which local validation checks cover the legacy runtime and which cover Next.js. Deliver the four audit documents and get approval before Phase 1.

## Phase 1 · Foundation and data architecture

- Resolve stable challenge IDs/revisions, public and private definitions, attempt transitions/idempotency, hints/solution provenance and the minimal event/completion contracts. Choose the curated first challenge set and sandbox trust boundary.
- Add only the needed additive PostgreSQL migrations, FK/index constraints, shared types, Zod validation, owner-scoped services, actions and domain tests. Defer unused tables until their phase.
- Validate on an empty local database and a populated development copy from the previous schema. Verify existing registration/sign-in, lesson resume, notes/bookmarks, quiz submission/feedback, and core/related routing. Test repeated seed, concurrent retries, two-account isolation, opt-out/error paths and no production migrations in preview.

**Exit gate.** Migrations and MVP regressions pass. The judge design has a private/public data boundary and documented capacity limits. The new tables do not create unverified history.

## Phase 2 · Practice and challenges

- Build catalog/detail, search/status/difficulty/topic/pattern/operation filters, examples, constraints, guided hints, retry and back-to-lesson links. Use a small Arrays/search launch catalog with reviewed runnable cases and distinct difficulty levels.
- Wire isolated Java submissions, sanitized feedback, attempt history, completion, verified assistance status, per-challenge mastery and practice stats. Provide public examples and progress paths for guests without exposing hidden cases.
- Test task correctness, valid zero-index results, edge cases, duplicate delivery, user isolation, timeout, failures, private payload redaction and responsive editor interactions. Keep quizzes independent. Expand the catalog after the first vertical slice.

**Exit gate.** A learner can complete the Java challenge workflow with reliable history and quiz isolation. No completion is awarded on runner failure or an unverified report.

## Phase 3 · Visualizer restoration

- Ship typed deterministic trace contracts and a separate viewer with step navigation, autoplay controls, resets, history, explanations, state/highlights, optional prediction and verified code/pseudocode synchronization.
- Port Arrays, linear search and binary search with legacy oracle tests, then add sorting. Continue with linked lists, stacks, queues, recursion, trees/BST and graphs/traversal. Include heap and hash-table coverage in this phase. Reuse tested lesson fixtures when the fit is accurate.
- Link supported visualizations from lessons. Keep Java Lab and old deep links. Verify deterministic traces, empty/invalid inputs, replay, focus, narrow layouts and reduced motion.

**Exit gate.** Each listed family has a tested supported operation, and each control and lesson link dispatches through the real model. Java Lab tracing and lesson completion still work.

## Phase 4 · Experiments and templates

- Add owner-scoped experiment and template migrations and actions. Ship create/edit/save/load, duplicate, archive/restore, confirmed delete, categories/search, topic links and paused resume with conflict-aware saves.
- Ship built-ins and personal templates with validated algorithm schemas. Confirm overwriting active changes or open a new draft. Add versions to data contracts and expose history only if the history can be restored safely.

**Exit gate.** A saved experiment reloads across sessions, stale writes raise a recoverable conflict, template copies are independent, and neither user can access the other's data.

## Phase 5 · Analytics and mastery

- Add explicit lesson completion UX, learning events and study sessions. Combine Phase 2 evidence with current quiz records for differentiated topic mastery and phase progress.
- Surface real counts, trends and recommendations on the existing dashboard with units, denominators, the date window, and a distinct low-evidence state. Maintain stable resume, studied, recent links and feedback.
- Test no-attempt/zero-score behavior, duplicate events, timezone, idle cutoff/overlap, imported evidence, known old data and documented mastery thresholds.

**Exit gate.** A learner can explain what each metric measures and trace it to actual recorded evidence.

## Phase 6 · Global workspace services

- Add keyboard-accessible global search across public curriculum, challenges and visualizations. Add authenticated experiments and templates to the same UI through scoped queries.
- Add account profile and preferences, then in-app notifications with deduplication, unread status, read/read all and scoped delete. Wire settings to theme, accessibility, playback and notification defaults. Keep sensitive account changes behind verification.
- Test permission boundaries, keyboard/focus behavior, UI states, preferences across sessions, deduplication and notification controls.

**Exit gate.** Search only returns authorized data and usable links, profile and preferences persist, and optional notification categories can be disabled.

## Phase 7 · Data portability

- Implement the versioned allowlist export and preview-first account import. Recognize old formats explicitly, resolve duplicates, report record-level errors, keep regular merges non-destructive, and require explicit replace confirmation with rollback-safe application.
- Verify all record types, unsupported/invalid/oversized input, concurrency and idempotence, cross-account checks, trusted evidence, and failure recovery. Exercise restoration against a throwaway account and keep auth data excluded.

**Exit gate.** Round trips preserve supported learning data and relationships. Failed imports leave the account intact and cannot manufacture mastery.

## Phase 8 · Integration and release validation

- Run full automated checks, typecheck/lint, production build, migration and seed upgrade tests. Run local and approved preview tests with two accounts. Exercise guest, protected, revoked/expired session, account ownership and signed-in learning flows.
- Test end to end through curriculum → lesson → visualizer → experiment → Java implementation/challenge → feedback → dashboard, along with quizzes, bookmarks/notes, search, preferences and export/import. Include desktop/ultrawide, tablet and phone, browser zoom, keyboard focus, reduced motion and screen-reader checks.
- Verify preview runner cold/warm execution, budget, rate limits and failure cleanup, and migration rollback/recovery with the safe database. Review previous draft PRs and the separate pending credential-form regression before release. The `main` deployment workflow can deploy and migrate production after a merge. Request explicit release authorization before merging or deploying.

**Exit gate.** Phase acceptance and prior MVP paths pass, and the release report includes evidence, known limitations and recovery steps.

## Review checkpoints

- Approve Phase 1 and decide how PR #46 should be integrated so implementation can build on the intended lesson and dashboard baseline. The docs can be reviewed independently.
- Confirm the initial practice catalog and versioned mastery rules by the time they are exposed to learners. Keep proposed route names and model names provisional until validated against implementation.
- At the end of each phase report what changed and what was reused, created/edited files, migrations, new and executed tests with results, known issues, remaining tasks, and status of **Complete**, **Partially complete**, or **Blocked**. Critical unresolved functionality prevents advancing.
