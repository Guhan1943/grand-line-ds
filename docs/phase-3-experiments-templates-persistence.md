# Phase 3 — Experiments, Templates, and Persistence

**Branch:** \`feature/phase-3-experiments-templates-persistence\`  
**Base:** \`main\` after Phase 2 PR #5 merge  
**Status:** Final automated CI passed; real-browser/device verification remains before marking Phase 3 complete.  
**Production deployment:** Not performed.

## Scope delivered

Phase 3 adds a local-first experiment workspace and a separate template library. Experiment state is stored independently from curriculum progress and workspace preferences. Saved traces are not serialized; the visualizer deterministically rebuilds the last successful trace from the saved inputs and restores the selected step.

### Experiment data model

- Versioned experiment storage key: \`grandLineDSA.experiments.v1\`.
- Versioned template storage key: \`grandLineDSA.templates.v1\`.
- Existing book progress keys and workspace preference keys remain unchanged.
- One active experiment is stored separately from up to 20 saved experiments.
- Saved records use Paused, Completed, or Archived states; the active record is separate.
- Archived records count toward the 20 saved-experiment limit.
- Version-zero records are migrated additively to version one. Unsupported or invalid data is left in local storage and reported as a save/read failure rather than silently overwritten.
- Session records preserve operation, current input edits, last successfully built inputs, cursor, stable step ID, playback speed, detail mode, inspector expansion, timestamps, and status.

### Lifecycle and restoration

- Switching Array operations saves the current experiment as paused and creates a separate active experiment.
- Returning to a saved experiment rebuilds its trace and restores the cursor by stable step ID, falling back to the saved cursor if needed.
- Playback always restores paused; it never autoplays.
- Close retains the active experiment in the saved list.
- Rename, archive, restore, and confirmed deletion are supported.
- Creating/switching/closing is blocked when saving the active item would exceed 20 saved records. No item is automatically deleted.
- The Visualizer includes a saved-session switcher, new-experiment action, active experiment name/status, and save status.

### Autosave and failure behavior

- Input edits are debounced; builds, manual step changes, speed/detail changes, and pause/completion state are persisted.
- Playback frame changes update in-memory state only; local storage is not written on every animation frame.
- Save status displays Saving, Saved, or Save failed.
- A failed write retains the in-memory session and exposes Retry.
- Navigation and browser-close warnings are enabled while changes are pending or a save has failed.
- Page hide performs a final paused-state save attempt.

### Template library

- Curated built-ins cover all seven Array operations, plus duplicates, empty-array insertion, and single-element deletion.
- Templates are grouped into Recommended, Edge cases, and My templates. Recommended templates matching the active operation are shown first.
- Custom templates can be saved from the active experiment, edited, renamed, and deleted.
- Templates store inputs and parameters only; they do not store execution traces.
- Preview displays the template inputs and the active experiment values that will be replaced. Applying requires confirmation, saves the current experiment, starts a new experiment, and rebuilds its trace.
- JSON export/import is supported for custom templates.
- Imports validate file type, size, schema, every record, and operation-specific input constraints before applying. A failed validation performs no partial merge.
- Imports merge by default; existing templates are never overwritten. Duplicate names are disambiguated with suffixes such as \`(2)\`.
- Imported template metadata is retained; only the imported ID/category and conflicting name are normalized for the local library.

## Files changed

- \`experiment-store.js\` — browser-independent versioned schema, validation, migration, lifecycle transitions, template CRUD, and import/export helpers.
- \`workspace-experiments.js\` — local storage adapter, autosave/retry, experiment and template pages, lifecycle actions, import/export, and unsaved-change warnings.
- \`experiment-workspace.css\` — responsive session, experiment, and template presentation.
- \`array-visualizer.js\` — active session controls, operation-to-experiment switching, input autosave, paused playback state, and trace reconstruction on restore.
- \`index.html\` — experiment/template page integration and ordered module loading.
- \`scripts/test-experiment-store.js\` — lifecycle, quota, migration, template CRUD, and import validation tests.
- \`scripts/test-experiment-integration.js\` — application integration and storage separation contract tests.
- \`package.json\` — \`test:experiments\` and aggregate test integration.
- \`.github/workflows/validate-lessons.yml\` — Phase 3 test and syntax-check steps.
- \`docs/phase-3-experiments-templates-persistence.md\` — this report.

## Automated verification

GitHub Actions run **47596341944** passed on final branch head \`22f622384d91425fad340993dcf13ab3bc2981f1\`.

All workflow steps passed:
- Curriculum and lesson validation.
- Phase 1 workspace validation.
- Phase 2 execution engine/history tests.
- Phase 2 visualizer control and synchronization tests.
- Phase 3 lifecycle, quota, migration, template CRUD/import, and integration contract tests.
- JavaScript syntax checks for the visualizer and experiment modules.
- Java lesson/problem-set compilation: **54/54** snippets compiled.

The Phase 3 tests verify the 20-saved-item limit including archived items, restore-at-capacity behavior, additive version-zero migration, operation-specific template validation, invalid-import rejection without partial merge, duplicate-name disambiguation, metadata preservation, and no-autoplay restoration.

## Manual verification still required

No real-browser or physical-device verification has been performed. Check:

1. Reload after building a trace and moving to a nonzero step; confirm exact array state, pseudocode, inspector, input edits, speed, and cursor are restored paused.
2. Switch between multiple operations and return to each saved experiment without manual rebuilding.
3. Verify New, Rename, Close, Resume, Archive, Restore, and confirmed Delete for active, paused, completed, and archived sessions.
4. Fill the saved list to 20 including archived records; confirm creating/switching/closing is blocked without data loss, and deleting one frees a slot.
5. Simulate localStorage quota/unavailable errors; verify Save failed, in-memory retention, Retry, navigation warning, and browser-close warning.
6. Verify input debounce and confirm playback does not write to localStorage on every animation frame.
7. Save, edit, rename, delete, export, and re-import custom templates; verify duplicate names are disambiguated and built-ins remain unchanged.
8. Import malformed JSON, unsupported schema, wrong file type, oversized files, invalid operation parameters, and unsorted binary-search templates; confirm no partial changes.
9. Apply a template and confirm the previous experiment remains saved while the new trace is rebuilt.
10. Test desktop, tablet, and mobile layouts; keyboard focus, dialog confirmations, and screen-reader labels.

## Known limitations and deferred work

- Browser/device and accessibility manual checks remain outstanding.
- Storage is local to the current browser; cloud sync is intentionally deferred.
- The Java panel remains deferred until a reliable Java-line-to-trace mapping exists.
- The current reference visualizer supports Array only; additional data structures remain later-phase work.
- Template export/import covers custom templates. Learning progress backup/import and profile deletion remain in later phases.
- The 20 saved-experiment limit includes archived records; users must delete an item to free a slot.
- Performance has not been measured on physical devices.
- GitHub Actions reports upstream deprecation warnings for the current setup-node/setup-java action versions; the workflow still passes.

## Review and deployment

The implementation is isolated on the branch named above. No changes were pushed directly to \`main\`, no PR has been merged, and no production deployment was initiated.
