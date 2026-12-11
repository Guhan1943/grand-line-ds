# Phase 4 · Experiments and templates

Status **Complete** for local acceptance.

- The visualizer can save its applied inputs, optional topic and exact step as an experiment. Reopening a saved experiment starts paused at that step. Starter and personal templates open in a separate viewer at the first step.
- The library supports search, including template categories, and experiment archive, restore, duplicate and confirmed deletion. Personal templates can be edited, duplicated or deleted independently.
- The implementation reuses the deterministic visualization engine, curriculum registry, Auth.js identity and shared practice layouts. User ownership and revision checks are applied in the database write predicate.
- Added `Experiment` and `ExperimentTemplate` through additive migration `20261211093000_add_experiments`. Applied it to the disposable database with the earlier phase records still present.
- Added the library route, feature modules under `src/features/experiments`, and this report. Updated the visualization route and viewer. The config schema has an explicit version. Revisions detect stale edits. Revision history is outside the current library workflow.
- Ran TypeScript, app lint and the existing deterministic and legacy visualizer suites. Ran local Chrome with two accounts and a fresh sign-in. Tested invalid unsaved input, cross-session resume, archive and restore, confirmed deletion, template copies and category search, stale writes, private URL isolation, and library widths from 320 to 2560 px.
- The library returns up to 100 matching records per group. A full production build and hosted checks are tracked in Phase 8.
