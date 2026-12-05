# Phase 2 — Execution Engine and Array Reference Visualizer

**Branch:** \`feature/phase-2-array-execution-engine\`  
**Base:** \`main\` after Phase 1 merge  
**Status:** Implementation in progress; final CI and manual browser verification are required before this phase can be marked complete.  
**Production deployment:** Not performed.

## Scope delivered

Phase 2 establishes the Array visualizer as the first consumer of a deterministic execution engine. Algorithm execution is implemented in a browser-independent module; the visualizer renders its trace and does not decide algorithm results.

### Architecture

- \`execution-engine.js\` validates inputs and produces immutable-by-convention execution traces. It can be loaded in a browser or required by Node tests.
- \`execution-history.js\` builds periodic snapshots (every eight steps by default) and per-step index changes. It reconstructs any selected state from the nearest preceding snapshot plus subsequent changes.
- \`array-visualizer.js\` renders operation selection, inputs, array state, playback, pseudocode, inspector, history, and completion summary.
- \`visualizer.js\` remains the existing HTML entry point and loads the engine, history, and visualizer modules in dependency order. This avoids changing the Phase 1 DOM relocation contract.
- \`array-visualizer.css\` contains the responsive visualizer-specific presentation.
- Learning progress storage and lesson content are not changed.

### Trace record

Each execution step includes:

- Stable operation-scoped ID and zero-based sequence.
- Event type.
- Full before/after array state.
- Per-index state changes.
- Relevant variables and indices.
- Synchronized pseudocode line.
- Learner-facing explanation.
- Cumulative operation, comparison, and total counters.

The engine emits all meaningful algorithm decisions. Standard and Detailed modes use the same trace; changing the inspector detail does not remove, reorder, or recalculate steps.

### Array operations

- Traversal: loop conditions and element visits.
- Access: indexed read.
- Update: selection and replacement assignment.
- Linear search: loop conditions, each value comparison, first match, and not-found outcome.
- Binary search: sorted-input validation, loop conditions, midpoint selection, equality and direction comparisons, low/high movement, match, and not-found outcome.
- Insertion: every loop condition, rightward shift, and inserted-value assignment.
- Deletion: selected value, every loop condition, each leftward shift, and final slot removal.

Binary search never sorts automatically. When the entered values are not ascending, the engine rejects the build. The UI offers a separate, explicit “Sort values” action; the learner can instead edit the values manually.

### Controls and feedback

- Build Steps, Previous, Next, Play/Pause, Reset, Replay, and Try Another Example.
- Automatic, 0.5×, 1×, and 2× playback speed, with the selected speed remembered locally.
- Manual inspector expansion preference is remembered locally, independently from learning progress.
- Step counter and progress indicator.
- Pseudocode line synchronization.
- Adaptive execution-state inspector and Standard/Detailed presentation toggle.
- Selectable execution-history entries.
- Completion summary with final array, result, operation/comparison counts, and best/average/worst time plus auxiliary-space complexity.
- Inline validation errors; invalid builds do not clear the user's inputs or replace the last valid trace.
- Operation-specific example restoration plus reusable Duplicates, Sorted, Single element, and Empty array presets.

The optional Java panel is not included: there is not yet a verified Java-line-to-trace mapping. Showing line highlighting without that mapping would be misleading.

## Files changed

- \`execution-engine.js\` — shared deterministic algorithm execution.
- \`execution-history.js\` — snapshot and change-based reconstruction.
- \`array-visualizer.js\` — trace-driven UI.
- \`array-visualizer.css\` — responsive visualizer styles.
- \`visualizer.js\` — ordered module loader preserving the existing entry point.
- \`scripts/test-execution-engine.js\` — algorithm, validation, trace, and history tests.
- \`scripts/test-visualizer-contract.js\` — visualizer control and synchronization contract checks.
- \`package.json\` — \`test:engine\`, \`test:visualizer\`, and aggregate \`test\` scripts.
- \`.github/workflows/validate-lessons.yml\` — Phase 2 test and JavaScript syntax checks.
- \`docs/phase-2-array-execution-engine.md\` — this implementation report.

## Automated verification

GitHub Actions run **47558140760** completed successfully on commit `75072e949e27507e14f45f25dde35d025fc26049`.

All workflow steps passed:
- Curriculum and lesson validation.
- Phase 1 workspace validation.
- Array algorithm, input-validation, stable trace, state-change, and history-reconstruction tests.
- Visualizer operation/control, synchronization, example-preset, theme, and preference contract checks.
- JavaScript syntax checks for all new and updated visualizer modules.
- Java compilation: **54/54** lesson and problem-set snippets.

Engine tests include empty, single-element, duplicate, sorted, and maximum-size arrays, as well as invalid values, indices, unsorted binary-search input, and insertion beyond the supported size.

## Manual verification still required

No real-browser or physical-device checks have been performed. Before treating Phase 2 as verified, check:

1. Desktop and mobile layouts, including narrow screens and horizontal array scrolling.
2. Every operation card, operation-specific input, Restore Example, empty input, and invalid input preservation.
3. Binary search rejects unsorted values; the explicit sort action is the only automatic reorder path.
4. Insert and delete show each intermediate shift and the final length change.
5. Previous/Next reconstruct exact states; history selection updates the canvas, pseudocode, explanation, and inspector together.
6. Play/Pause, speed changes during playback, end-of-trace stopping, Replay, and manual navigation while paused.
7. Standard/Detailed switching preserves the selected step and counters.
8. Keyboard-only operation, visible focus, screen-reader labels/live announcements, and reduced-width usability.

## Known limitations and deferred work

- Browser manual verification remains outstanding.
- Java code panel and line highlighting are deferred until a correct mapping can be verified.
- Experiment/session persistence and restoring an active trace are Phase 3 scope.
- Challenge and lesson progress integration are Phase 4 scope.
- The 20-element maximum is retained for this Array visualizer; dynamic capacity modeling is not implemented.
- Performance has not been measured against the 60 FPS target on physical devices.

## Commit and review details

The implementation is committed to the branch named above. No changes were pushed directly to \`main\`, no PR was merged, and no production deployment was initiated.
