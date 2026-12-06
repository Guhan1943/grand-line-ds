# Phase 7 — Java Reference Execution and Synchronized Visualization

**Branch:** \`feature/phase-7-java-synchronized-visualization\`  
**Base:** \`main\` after Phase 6 PR #9 merge, commit \`4de010ba44e0d2f9977dee4ae345720fb7e97678\`  
**Status:** Implementation prepared; GitHub Actions run #365 passed on branch head `f57a228e178c965f9549bd76c23e628c21d69f64`. Manual browser and assistive-technology verification remains pending.  
**Production deployment:** Not performed or authorized.

## Scope

Phase 7 adds a collapsible Java reference panel to the existing deterministic Array visualizer. The seven supported operations are covered: traversal, indexed access, update, insertion, deletion, linear search, and binary search.

The deterministic JavaScript execution engine remains the source of truth for results and state transitions. This phase does not run arbitrary learner-supplied Java, introduce a browser JVM, or add a remote code execution service. The Java snippets are reference implementations that are compiled in CI; their source lines are synchronized with the canonical trace through explicit mappings. The insertion and deletion references use fully qualified `java.util.Arrays.copyOf` calls so copied snippets do not require an additional import.

## Implementation

- Added \`java-reference.js\` with seven compilable Java reference methods and an explicit mapping from every pseudocode line to a 1-based Java source line.
- Updated \`execution-engine.js\` to attach \`javaLine\` metadata to every trace step using the verified mapping. Existing event order, stable IDs, before/after states, counters, and algorithm results remain unchanged.
- Updated \`visualizer.js\` to load Java references before the execution engine.
- Updated \`array-visualizer.js\` with an optional collapsible Java panel, line numbers, active-line highlighting, operation-specific source, and a copy-code action. Highlighting follows the selected trace step and is cleared when the trace is cleared.
- Persisted the panel's open/closed preference in \`grandLineDSA.visualizer.javaPanel.v1\`, separate from progress and experiment data.
- Updated \`array-visualizer.css\` with responsive Java source presentation and visible active-line treatment.
- Added \`scripts/test-java-reference.js\` to validate mappings across all trace steps for all seven operations.
- Extended \`scripts/compile-java-examples.js\` so Java reference methods are compiled alongside lesson and problem-set snippets.
- Added Java mapping tests to the aggregate test script and GitHub Actions workflow.
- Extended the visualizer contract test to require the Java panel, loader ordering, and trace-line synchronization.

## Requirement traceability

| Requirement | Implementation | Automated evidence |
|---|---|---|
| Seven Java reference implementations | \`java-reference.js\` | Java compilation in CI |
| Explicit pseudocode-to-Java line mapping | \`java-reference.js\`, \`execution-engine.js\` | \`test-java-reference.js\` |
| Every trace step maps to a valid Java line | \`execution-engine.js\` | All generated steps checked for each operation |
| Synchronized active-line highlighting | \`array-visualizer.js\` | Visualizer contract test; manual navigation checks pending |
| Optional panel and persisted expansion | \`array-visualizer.js\` | UI contract and storage-key checks |
| Copy action with failure feedback | \`array-visualizer.js\` | Manual clipboard/browser checks pending |
| No algorithm or trace behavior changes | \`execution-engine.js\` | Existing engine and regression suites |
| Java references compile | \`scripts/compile-java-examples.js\` | Java compiler step in CI |

## Automated verification

GitHub Actions run **#365** (ID `47679307560`) passed on the current implementation head.

- Curriculum validation, workspace shell, Array execution engine, and visualizer contract tests passed.
- Java reference mapping checks passed for all seven Array operations; every generated trace step mapped to a valid source line.
- Experiment lifecycle, challenge/learning progress, Phase 5 workspace services, Phase 6 portable-data, and Phase 6 trace/accessibility regression suites passed.
- Java lesson, problem-set, and Array reference snippets compiled: **61/61**.
- Phase 6 trace/history acceptance harness passed: 70 traces and 1,650 reconstructed steps in 12.4 ms on the GitHub Actions Node runner. This is not a browser FPS measurement.

## Manual verification checklist

1. Build each of the seven operations and confirm the Java panel shows the correct reference implementation.
2. Step forward and backward; verify the highlighted Java line matches the selected pseudocode line and array state.
3. Select entries from execution history and verify both code panels update together.
4. Test autoplay, pause, replay, completion, and switching operations.
5. Restore an experiment at a nonzero step and confirm the Java line is restored without autoplay.
6. Open/close the Java panel, navigate away, reload, and verify the local panel preference.
7. Copy each operation's Java reference over HTTPS and verify clipboard failure feedback in restricted contexts.
8. Test keyboard-only operation, screen-reader labels, light/dark theme contrast, and narrow mobile layouts.
9. Verify invalid inputs preserve the previous valid trace and do not leave stale Java highlighting.
10. Confirm lesson, experiment, challenge, progress, import/export, and reset workflows remain unaffected.

## Known limitations

- No arbitrary Java execution or user-code sandbox is provided. The panel displays vetted reference implementations; the deterministic Array engine drives the animation.
- The Java reference methods are concise educational implementations, not a general-purpose Java runtime or memory model.
- Browser/device and assistive-technology verification is still required.
- Clipboard access depends on browser permissions and secure-context support.
- No production deployment is included.

## Follow-up mobile visualizer fix

A post-merge mobile report identified that operation-specific input fields could remain visible even when the visualizer marked them hidden. The `.viz-input-field` grid display rule overrode the browser hidden behavior. The follow-up fix adds an explicit `[hidden]` display rule and a visualizer contract regression assertion. This fixes the visible form state on narrow screens; the deterministic execution engine and operation handlers remain unchanged.

## Review and deployment

Work is isolated on \`feature/phase-7-java-synchronized-visualization\`. Do not merge the pull request or deploy Phase 7 without separate project-owner authorization.
