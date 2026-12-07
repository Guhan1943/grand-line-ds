# Project review and file organization plan

Reviewed: 2026-12-07

## Project shape

Grand Line DSA is a browser-native, static learning workspace served through Vercel. The entry point is `index.html`; ordered classic scripts expose browser globals and initialize the curriculum, workspace shell, experiments, visualizer, learning flows, search/settings, and portability. There is no application bundler or framework. Browser storage is split across versioned localStorage and IndexedDB stores. The repository includes a sizable lesson/content catalog, CSS layers, phase documentation, and Node-based contract/regression scripts.

The old `docs/phase-0-repository-audit.md` describes an earlier baseline before the workspace, execution engine, experiments, challenges, settings, and portability were implemented. Use the phase 1–6 documents and current source for present behavior; retain Phase 0 as historical context.

## Menu and destination review

| Entry point | Destination / action | Current implementation | UX review |
|---|---|---|---|
| Overview | Learning summary, current lesson, visualizer | `index.html`, `src/learning/workspace-learning.js`, `src/workspace/workspace.js` | Clear route; summary values need to remain tied to actual progress state. “Continue lesson” is a scroll action and is useful only on Overview. |
| Curriculum | Search/filter domains and lessons, status updates, reset | `src/learning/book-renderer.js` | Core navigation and status controls are present. Reset is destructive and should remain confirmation-gated. |
| Visualizer | Build, step, play, reset, detail/speed, predict | `src/visualizer/array-visualizer.js`, `src/visualizer/execution-engine.js`, `src/visualizer/visualizer.js` | Feature rich; currently only the Array structure is indexed/implemented. Cross-browser and assistive-tech acceptance remains outstanding per Phase 6. |
| Experiments | Active/saved/archived work and autosave | `src/experiments/workspace-experiments.js`, `src/experiments/experiment-store.js` | Lifecycle and persistence are implemented; ensure save errors stay visible and actionable. |
| Templates | Browse/apply built-in and custom templates | `src/experiments/workspace-experiments.js`, `src/experiments/experiment-store.js` | Available; applying templates should continue to preview/confirm destructive replacement. |
| Challenges | Filter, attempt, hints, submit, completion | `src/learning/workspace-learning.js`, `src/learning/challenge-engine.js` | Functional local challenge flow; breadth depends on the current Array challenge catalog. |
| Progress | Lesson/challenge mastery and activity | `src/learning/workspace-learning.js`, `src/learning/learning-progress.js` | Separate destination is discoverable; mastery remains self-reported/defined by learning records. |
| Settings | Appearance, playback, accessibility, notifications, profile, privacy | `src/workspace/workspace-app.js`, `src/workspace/workspace-services.js`, `src/workspace/portable-data.js` | Broad local controls and recovery paths exist. Browser/device/manual accessibility checks are still pending. |
| Search | Ctrl/Cmd+K, categories, sorting, preview and navigation | `src/workspace/workspace-app.js`, `src/workspace/workspace-services.js` | Good cross-workspace shortcut; ensure preview actions keep their explicit navigation/context behavior. |
| Notifications | History, read/resolve/clear, preference shortcut | `src/workspace/workspace-app.js`, `src/workspace/workspace-services.js` | Critical errors are protected; playback toast suppression is implemented. |
| Profile | Local identity, avatar, progress/settings shortcuts, backup/delete | `src/workspace/workspace-app.js` | Local-only state is clearly scoped; destructive actions require confirmation and separate reset scopes. |
| Theme/sidebar/mobile menu | Theme toggle, collapse, drawer | `src/workspace/workspace.js`, `src/workspace/workspace.css` | Mobile drawer previously allowed keyboard focus to move behind it. Fixed in this review with background inertness, a focus loop, and focus restoration on close. |

## Implemented file organization

```text
content/                    curriculum, taxonomy, lesson and problem catalogs
src/workspace/              shell, global services, settings, search, portability
src/experiments/            experiment and template lifecycle
src/learning/               challenge and progress flows
src/visualizer/              Array UI, execution engine, history and Java reference
src/lesson-visualizations/  embedded lesson visualizations
styles/                     base, theme, and layout layers
scripts/                    validation and regression checks
docs/                       specifications, phase records, and audits
```

The ordered classic-script loader remains in `index.html`; the move preserved script order, browser globals, custom events, and storage keys. `docs/source-map.md` lists exact load order and file ownership. Chapter 2 lesson content and curriculum rendering now live in `src/learning/book-renderer.js`.

## Incremental implementation sequence

1. **Create an ownership manifest — complete.** `docs/source-map.md` records source domains, runtime dependencies, globals/events/storage contracts, and the exact `index.html` load order.
2. **Stabilize browser interaction patterns — Chromium pass complete.** Fixed issues found in Search Escape, profile avatar collection selection, experiment save guard initialization, and mobile drawer focus. `docs/browser-audit.md` records 27 passing browser checks; cross-browser and assistive-tech testing remains.
3. **Group styles without changing selectors — complete.** Base and theme layers live under `styles/`; workspace and domain stylesheets live beside their owning source modules. Cascade order is recorded in the source map.
4. **Group runtime modules by domain — complete.** Content, workspace, experiments, learning, visualizer, and lesson-visualization files now live in their domain folders; HTML, dynamic loaders, CommonJS imports, tests, and this source map use the new paths.
5. **Extract lesson data from `index.html` — complete.** Chapter 2 content and the book renderer moved to `src/learning/book-renderer.js`; the curriculum IDs and lesson schema remain intact.
6. **Choose and document loading strategy — complete.** Keep ordered classic scripts for the static Vercel app and document their sequence in the source map. Do not mix both loading models accidentally.
7. **Retire compatibility layers only after migration checks.** Remove old paths/globals only once all consumers and storage migrations are verified.

## Current follow-up UX work

- Complete the Phase 6 real-browser, keyboard-only, screen-reader, responsive, and physical-device performance checklist.
- Audit all dialogs for focus restoration, explicit close labels, and consistent Escape behavior.
- Verify narrow-screen navigation and settings category controls at phone and tablet widths.
- Review overview and progress summaries against empty, partial, and completed learning records.
- Keep the available feature set clear where content breadth is intentionally limited to arrays.

## Review boundary

This review included a local Chromium interaction audit at desktop and mobile viewport sizes. No production deployment or storage/schema changes were made. Java was not installed.

## Implementation status

- Completed the ownership map and linked it from the README.
- Extracted the original inline base/overview/curriculum stylesheet to `styles/base.css`, preserving it as the first stylesheet in the cascade.
- Fixed mobile drawer focus containment: background content becomes inert while open; Tab stays in the drawer; Escape, backdrop, and route selection restore normal page access.
- Fixed browser-discovered interaction defects: Search Escape now closes both compact and expanded dialogs; profile avatar choices use a collection selector; experiment navigation initializes its pending-save guard.
- Added workspace contract assertions for the drawer interaction.
- Runtime and content files are physically grouped by domain. The Chapter 2 lesson and renderer no longer live inline in `index.html`.
- Completed a 27-check local Chromium audit with no browser errors or failed requests; see `docs/browser-audit.md`.
