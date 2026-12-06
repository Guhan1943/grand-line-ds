# DSA Visualizer — Implementation Agent Prompts

**Repository:** `Guhan1943/grand-line-ds`  
**Specification source:** `docs/visualizer-ux-decision-log.md`  
**Status:** Prompts prepared; each phase requires separate project-owner authorization. Phases 0–6 are implemented and merged; the project owner reports the Phase 6 release deployed to production. Phase 7 is explicitly authorized and in progress. Production deployment of Phase 7 remains separately gated.

## Instructions applying to every phase

You are implementing the DSA learning workspace in the existing repository. Before editing, inspect the current application, its framework, routing, styles, lesson rendering, progress storage, and deployment setup. Preserve existing lesson content and working behavior unless the approved specification explicitly replaces it.

Treat `docs/visualizer-ux-decision-log.md` as the source of truth. Do not invent product behavior where the specification is explicit. If repository constraints make a requirement infeasible, document the conflict and propose the smallest safe adjustment instead of silently changing scope.

Work only on the phase assigned. Do not begin later phases. Use small, reviewable commits. Add or update tests with each behavior. Do not claim a requirement is complete unless its acceptance criteria pass. Do not deploy to production unless separately authorized.

For every phase, report: files changed, architecture decisions, tests run and results, known limitations, manual verification still required, and commit/branch identifiers.

---

## Phase 0 — Repository audit and implementation plan

**Agent prompt**

Audit the existing repository and compare it with the UX decision log. Do not implement features in this phase. Identify the current application entry points, framework/build setup, routes, styling conventions, lesson content model, existing Array visualizer implementation, progress/localStorage behavior, tests, and deployment workflow.

Produce a concise technical audit and a phased implementation plan. Map each specification requirement to existing code, new modules, dependencies, and tests. Identify migration risks and backward-compatibility concerns, especially for existing lessons and saved progress. Recommend the smallest architecture that cleanly separates algorithm execution, execution traces, visualization rendering, and learning/progress behavior.

**Acceptance criteria**

- Existing app structure and relevant files are accurately documented.
- Existing visualizer and lesson integration are assessed without assuming unverified behavior.
- Every specification area is mapped to a planned phase or explicitly marked as a later/deferred capability.
- Dependencies, data migration risks, and test strategy are identified.
- No application behavior or production data is changed.
- Audit and plan are committed as a reviewable document.

---

## Phase 1 — Shared workspace foundation and design system

**Agent prompt**

Implement the responsive learning workspace shell and shared design foundation described in the decision log. Establish routing/navigation for Overview, Visualizer, Experiments, Templates, Challenges, Progress, and Settings. Build the persistent collapsible desktop sidebar, mobile slide-out drawer, contextual desktop header, compact/hybrid mobile header, theme system, and responsive page layout.

Implement dark/light themes with OS preference on first visit and persisted manual choice. Keep navigation state separate from progress and experiment data. Preserve active experiment state during navigation. Build accessible reusable controls, status indicators, dialogs, toasts, and notification-center primitives where appropriate.

Do not implement complete challenge, experiment, or template business logic in this phase; provide stable page shells and integration points only. Preserve existing lesson routes/content.

**Acceptance criteria**

- All seven destinations are reachable and active navigation is indicated correctly.
- Desktop sidebar expands/collapses and remembers its local preference.
- Mobile drawer opens, closes, and closes after destination selection.
- Header adapts without horizontal overflow or clipped primary actions.
- OS theme is used initially; manual theme selection persists and applies consistently.
- Keyboard focus is visible; controls have accessible names and semantic structure.
- Navigation does not discard active workspace state.
- Existing lessons remain reachable and render as before.
- Automated component/navigation/theme tests pass; desktop and mobile manual checks are documented.

---

## Phase 2 — Execution engine and Array reference visualizer

**Agent prompt**

Build the shared, deterministic execution engine and complete Array visualizer as the reference implementation. Keep algorithm execution independent from rendering and learning/progress layers. Define typed or otherwise validated execution-step records containing stable step ID and sequence, event type, before/after state, relevant variables/indices/pointers, pseudocode line, learner-facing explanation, and operation/comparison counters.

Implement deterministic history reconstruction using periodic snapshots and individual state changes. Implement Array traversal, access, update, linear search, binary search, insertion, and deletion. Include every meaningful intermediate action: comparisons, matches/not-found, index selection, assignments, shifts, removals, and binary-search boundary movement. Standard and Detailed granularity may change presentation but must not hide algorithm decisions or falsify counts.

Implement Build Steps, Previous, Next, Play/Pause, Reset, speed controls (automatic, 0.5x, 1x, 2x), step counter, pseudocode synchronization, adaptive execution-state inspector, and optional collapsible Java panel. Include operation-specific input validation, editable examples, restore-example action, and explicit sortedness/preprocessing behavior for binary search. Provide completion summaries and replay.

**Acceptance criteria**

- Algorithm results are correct independently of the renderer.
- Trace IDs/order are stable; no step is dropped, duplicated, or reordered.
- Previous/Next reconstruct exact state; snapshots and change records agree.
- Array operations show required intermediate states and accurate counters.
- Standard/Detailed switching preserves current execution state.
- Playback stops at the end; controls disable at boundaries; manual navigation works while paused.
- Pseudocode and explanations remain synchronized with the selected step.
- Invalid inputs show inline errors and preserve valid input; binary search never silently sorts.
- Empty, single-element, duplicates, sorted, and maximum-size examples are tested.
- Automated algorithm, trace, history, playback, and validation tests pass.
- Java code and line highlighting are shown only where mapping is verified.

---

## Phase 3 — Experiments, templates, and persistence

**Agent prompt**

Implement local-first experiment lifecycle, session restoration, autosave, and template management according to the decision log. Separate learning progress, workspace preferences, active experiment, saved experiments, and templates in the data model. Use versioned schemas and safe migrations.

Support Active, Paused, Completed, and Archived experiment states; rename, close, archive, restore, and confirmed deletion. Keep one active experiment separate from the maximum of 20 saved experiments; archived experiments count toward that limit. Autosave meaningful changes, debounce input edits, and persist paused playback state rather than every animation frame. Recover unexpectedly closed sessions paused, never autoplay.

Implement built-in and custom templates, metadata, preview/confirmation, apply-to-new-session behavior, import/export, and automatic duplicate-name disambiguation. Store template inputs/parameters, not execution traces. Validate imported files fully before applying any change. Merge by default; never silently overwrite local experiments or templates.

**Acceptance criteria**

- Active/saved/archived lifecycle transitions behave as specified.
- The 20-item limit includes archived saved experiments; no item is automatically deleted.
- Autosave reports Saving/Saved/Save failed; failures retain in-memory work and offer Retry.
- Reload/closure restores the last valid session paused.
- Templates preview replaced values and require confirmation before application.
- Applying a template preserves the previous experiment and rebuilds its trace.
- Import rejects malformed/unsupported files without partial writes.
- Merge preserves strongest valid mastery, deduplicates attempts, and disambiguates duplicate names.
- Schema migration and persistence tests pass, including corrupt/old data cases.

---

## Phase 4 — Challenges, learning progress, and lesson integration

**Agent prompt**

Implement curated challenges and deterministic generated variations with Beginner, Intermediate, and Interview difficulty. Implement the progressive optional hint ladder (observation, direction, strong clue), feedback, unlimited retries, mastery rules, adaptive recommendations, and progress tracking exactly as specified.

Track attempts, hints used, correctness, completion, and statuses Not started/In progress/Completed/Mastered. A correct attempt after hints may count Completed; Mastered requires an independent correct attempt without revealing all three hints. Do not add points or leaderboards. Recommendations should default to curriculum order, use weak areas when relevant, explain why, and allow learner override.

Integrate the same progress records into the dashboard and individual lessons. Opening a visualizer does not count as completion; completing an operation counts as explored; repeated playback does not inflate progress. Carry lesson context into the visualizer and preserve return location/lesson position.

**Acceptance criteria**

- Challenge difficulty, hints, retry behavior, and feedback follow the specified rules.
- Mastery cannot be granted by an attempt that used all three hints.
- Replaying an operation does not inflate progress.
- Dashboard and lesson progress agree because they use the same records.
- Recommendations are explainable and overridable.
- Lesson-to-visualizer context, Reset to lesson example, Start Fresh, and return navigation work.
- Progress updates immediately and survives reload.
- Challenge, mastery, recommendation, and lesson integration tests pass.

---

## Phase 5 — Search, notifications, profile, and settings

**Agent prompt**

Implement global search, notification center/toasts, local learner profile, and settings based on the decision log. Search lessons/topics, structures/operations, challenges, experiments, templates, and navigation. Implement Ctrl/Cmd+K, Escape, adaptive command palette/full search, category sorting, relevance ranking, empty/loading/error states, result preview, and preserved query/filter/scroll state.

Implement notification history, unread counts, category preferences, non-blocking toasts, and non-dismissible unresolved critical errors/save failures. Notifications must never interrupt playback.

Create a local profile automatically with display name Learner. Support editing a 30-character Unicode display name, initials/preset/custom avatar, and optional PNG/JPEG/WebP upload up to 2 MB with preview and fallback. Store image data outside localStorage (for example, IndexedDB). Do not expose authentication/sign-in/cloud-sync controls in the local-only release. Implement responsive settings navigation: desktop category sidebar, mobile category selector; categories Appearance, Playback, Accessibility, Notifications, Profile, Data & Privacy. Settings autosave; Restore Defaults is confirmed and never deletes learning data. Profile deletion offers optional backup export, then permanently deletes profile, progress, and experiments only after confirmation.

**Acceptance criteria**

- Search ranking, shortcuts, filters, preview, error, and no-results behavior match the specification.
- Keyboard shortcuts never intercept typing/editable controls.
- Selecting an experiment/template does not silently replace the active experiment.
- Notification preferences cannot disable critical errors/save failures.
- Playback is never interrupted by notifications.
- Local profile works without sign-in; default name is Learner.
- Invalid/oversized avatar files are rejected; initials fallback works.
- Settings autosave and restore defaults are separate from learning-data deletion.
- Profile deletion clearly explains scope, offers optional export, and requires confirmation.
- Search, notification, profile, settings, and deletion tests pass.

---

## Phase 6 — Data portability, accessibility, performance, and release verification

**Agent prompt**

Complete and verify progress export/import, reset flows, accessibility, performance, browser compatibility, and regression coverage. Export only application-owned learning records/preferences and optionally the active experiment; never credentials or unrelated browser data. Use versioned portable JSON. Import must validate fully, preview changes, merge by default, and require confirmation for overwrites. Progress reset must preview affected records, offer backup, preserve workspace preferences unless selected, and remain distinct from experiment reset and profile deletion.

Respect reduced-motion preferences with manual override. Ensure status is never communicated by color alone. Implement keyboard and screen-reader behavior, visible focus, contrast, and controlled autoplay announcements. Verify latest two major versions of Chrome, Edge, Firefox, Safari; desktop Windows/macOS/Linux where supported; current iOS Safari and Android Chrome; tablets separately.

Optimize normal animation toward 60 FPS on supported devices without dropping, duplicating, reordering, or omitting algorithm steps. If necessary, simplify effects rather than algorithm behavior.

**Acceptance criteria**

- Export/import round-trip preserves valid data and schema version.
- Invalid import never partially mutates user data.
- Merge and overwrite confirmation rules pass automated tests.
- Progress reset, experiment reset, and profile deletion have distinct scopes and confirmations.
- Reduced-motion, keyboard-only, screen-reader, focus, and contrast checks are documented and pass.
- Performance tests show no dropped/reordered steps; 60 FPS target is measured on documented supported test devices.
- Browser/device matrix and regression checks are completed.
- Existing curriculum, lessons, and deployed baseline behavior are not unintentionally broken.
- Release notes list verified behavior and known limitations; no production deployment occurs without separate authorization.

---

## Phase 7 — Java reference execution and synchronized visualization

**Agent prompt**

Extend the existing deterministic Array visualizer with a collapsible Java reference-code panel for all seven supported Array operations: traversal, access, update, insertion, deletion, linear search, and binary search. Keep the deterministic execution engine as the canonical source of algorithm state and results. Do not execute arbitrary learner-supplied Java code or introduce a remote code runner in this phase.

Create readable, compilable Java reference implementations and an explicit, reviewed mapping from each pseudocode line to its Java source line. Every emitted execution step must carry the mapped Java line alongside its existing pseudocode line. The Java panel must display line numbers, highlight the line corresponding to the selected trace step, remain synchronized during Previous/Next/history selection/playback/replay/session restoration, and provide a copy-code action. Keep the panel optional/collapsible and persist its expansion preference independently of learning progress. A trace step with no verified mapping must show no Java highlight rather than guessing.

Compile all seven reference snippets in CI. Add contract tests that build traces for each operation and verify that every step maps to a valid Java source line and that the map covers every pseudocode line. Preserve trace ordering, algorithm results, existing storage schemas, lesson behavior, and accessibility announcements. The Java panel must not alter execution timing, counters, or trace contents beyond adding verified source-line metadata.

**Acceptance criteria**

- All seven Array operations have readable Java reference implementations that compile with the repository's Java CI.
- Each operation has an explicit mapping covering every pseudocode line.
- Every emitted trace step carries the correct Java source line; unmapped lines remain null and are never guessed.
- The active Java line stays synchronized with pseudocode and array state for manual navigation, history selection, autoplay, replay, and restored experiments.
- Java panel expansion preference persists locally and is separate from learning progress and experiment records.
- Copy action copies the complete operation-specific Java reference and reports clipboard failure accessibly.
- Java code uses safe text rendering; no learner input is inserted as executable markup.
- Existing trace IDs, sequence, before/after state, counters, and results remain unchanged.
- Java mapping tests, visualizer contract tests, full regression suite, and Java compilation pass.
- Manual browser checks cover all operations, line highlights, copy, keyboard access, theme contrast, mobile layout, and restored sessions.
- No arbitrary Java execution service, authentication, cloud runner, or production deployment is included.

---

## Final handoff requirements

After all phases are implemented and verified, provide:

1. Requirement-to-implementation traceability matrix.
2. Test report with automated and manual results.
3. Browser/device compatibility report.
4. Performance measurements and test environment.
5. Known limitations and deferred items.
6. Migration/rollback notes.
7. Exact commits and deployment status.

Do not treat this prompt document as permission to begin implementation. Explicit project-owner authorization is required.
