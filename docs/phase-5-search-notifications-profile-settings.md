# Phase 5 — Search, Notifications, Local Profile, and Settings

**Branch:** `feature/phase-5-search-notifications-profile-settings`  
**Base:** `main` at Phase 4 merge commit `97b9707229a24deefdf516c3f5a78d15bd195e4f`  
**Status:** Merged through [PR #8](https://github.com/Guhan1943/grand-line-ds/pull/8) on 2026-12-06; GitHub Actions run #280 passed on PR head c81d1f9466a86692a8cb00672da675cef79dcda1. Real-browser/device and accessibility acceptance checks remain outstanding.  
**Production deployment:** Not performed or authorized.

## Scope

Phase 5 implements the global workspace search, notification center, automatically created local learner profile, and responsive settings described in the UX decision log and implementation prompt. The release remains local-only; no sign-in, authentication, or cloud-sync controls are exposed.

## Global search

- Added a local search index covering navigation destinations, all curriculum lesson sections, Array operations, deterministic challenges, active/saved experiments, and built-in/custom templates.
- Supports the centered command palette, Ctrl+K / Cmd+K, Escape, category filtering, and a larger expanded search view.
- Relevance ranks exact title matches above prefix/partial matches; recently used items break similar-relevance ties.
- Category-specific sorting is available for lessons, challenges, experiments, templates, and operations.
- Selecting a result opens a preview before taking an action. Experiment/template results navigate to their workspace pages without replacing the active experiment.
- Query and category/sort state remain in the dialog when switching between compact and expanded views.
- The index is built synchronously from local application records; it does not require a remote loading phase. Index-construction failures preserve prior results and expose Retry with a warning that retained results may be stale.

## Notifications

- Added versioned local notification history at `grandLineDSA.notifications.v1`, capped at 100 recent entries.
- Tracks unread count, category, timestamps, mark-read, resolve, and clear actions.
- Categories: errors, save failures, experiment activity, challenge completions, progress milestones, and save notifications.
- Non-critical categories have independent preferences. Errors and save failures are always enabled.
- Unresolved critical notifications cannot be cleared. Experiment save-failure alerts are resolved when a subsequent save succeeds.
- Non-critical notifications use dismissible auto-expiring toasts and remain in history after toast dismissal.
- Toasts are suppressed while the Visualizer page is active so they do not cover execution controls; notification history and unread count remain available. Playback is never paused or interrupted by notification delivery.

## Local profile and avatar

- Creates a local learner profile automatically with display name `Learner`; no setup form blocks workspace access.
- Display name is trimmed, defaults to Learner when empty, and is limited to 30 Unicode code points.
- Supports initials, built-in preset avatars, and optional custom PNG/JPEG/WebP image uploads up to 2 MB.
- Custom image bytes are stored in IndexedDB (`grandLineDSA.profile-assets.v1`), not localStorage. The profile stores only avatar selection metadata. If IndexedDB/image data is unavailable, the initials avatar is used.
- Profile menu includes local profile details, learning summary statistics, profile editing, Progress and Settings shortcuts, and backup export.
- Profile deletion offers an optional JSON backup export, then requires a separate explicit confirmation. It removes the local profile, learning/book progress, experiments, and custom avatar asset. It clears the in-memory experiment store and reloads the workspace so in-memory progress is not retained. Custom templates, notification history, and workspace settings are retained.
- No authentication, sign-in/sign-out, or cloud-sync controls are shown.

## Settings

- Added responsive categories: Appearance, Playback, Accessibility, Notifications, Profile, and Data & Privacy.
- Desktop uses a category sidebar; mobile uses a compact category selector.
- Settings autosave to `grandLineDSA.settings.v1` and report save errors with a Retry action. Corrupt/unsupported settings records are preserved rather than overwritten.
- Appearance follows the operating-system theme by default, supports persisted dark/light overrides, and migrates an existing Phase 1 manual theme choice.
- Playback settings synchronize speed and Standard/Detailed mode with the Array visualizer and retain the existing playback preference storage.
- Accessibility settings cover reduced motion, visualizer keyboard shortcuts, and screen-reader announcement frequency.
- Notification preferences cannot disable critical error/save-failure categories.
- Restore Defaults requires confirmation and resets settings only; it does not delete profile, progress, experiments, or templates.
- Data & Privacy offers local backup export and the separate profile/learning-data deletion flow.

## Architecture and storage

- `workspace-services.js` — browser-independent versioned settings and notification stores, profile normalization, and relevance-ranked search engine.
- `workspace-app.js` — global search UI/index, notifications, IndexedDB avatar storage, profile menu/editor, settings views, backup export, and deletion flow.
- `workspace-app.css` — responsive search/dialog/notification/profile/settings styling and accessibility preference presentation.
- `workspace.js` — system theme preference support and public theme-setting API.
- `array-visualizer.js` — persistent playback detail preference and change events for settings synchronization.
- `workspace-experiments.js` — publishes save-status and experiment-activity events.
- `workspace-learning.js` — publishes challenge completion/mastery, storage error, and Array exploration milestone events.
- `index.html` — search/notification/profile actions, settings workspace, dialogs, styles, and script integration.
- `scripts/test-workspace-services.js` — settings, notification, profile normalization, and search-ranking tests.
- `scripts/test-workspace-app.js` — UI integration and contract tests.
- `package.json`, `.github/workflows/validate-lessons.yml` — Phase 5 tests and syntax checks in the aggregate CI workflow.

## Automated verification

GitHub Actions run #278 (ID 47600299401) passed on branch head de91401d46564ed64f9d6ebf0811eea0382c437d.

All workflow steps passed:
- Curriculum and lesson validation.
- Phase 1 workspace validation.
- Phase 2 execution engine/history and visualizer contract tests.
- Phase 3 experiment lifecycle, quota, migration, template, and integration tests.
- Phase 4 challenge generation, learning progress, and integration tests.
- Phase 5 settings persistence/validation, notification history and critical rules, Unicode profile normalization, search ranking/filtering, and app integration contract tests.
- JavaScript syntax checks for visualizer, experiment, learning, search, and settings modules.
- Java lesson/problem-set compilation: 54/54 snippets compiled.

The Phase 5 suite verifies:
- Critical error/save-failure categories cannot be disabled; unresolved critical notifications cannot be cleared.
- Notification unread/read/resolve/clear rules and the 100-entry history cap.
- Settings value validation, confirmed defaults recovery, and corrupt/unavailable storage handling.
- Unicode display-name limit, initials fallback, preset/custom avatar metadata.
- Search exact-match ranking, category filtering, and empty results.
- Search/notification/profile/settings DOM integration, keyboard shortcut and Escape contracts, IndexedDB upload constraints, deletion boundaries, and local-only UI.

## Manual verification required

1. Use Ctrl+K / Cmd+K from overview, lessons, visualizer, experiments, templates, challenges, and settings. Verify typing in inputs does not trigger the shortcut.
2. Search exact titles, partial titles, lesson IDs, operation names, challenge difficulty, saved experiment names, and template names. Verify relevance and category-specific sorting.
3. Select experiment/template search results; verify previews appear and the active experiment is not replaced.
4. Expand/collapse search; verify query, category, sort, and result scroll position are preserved. Press Escape and verify closure/focus restoration.
5. Exercise notification categories and preferences. Verify unread counts, mark-read, resolve, clear, and history retention after toast dismissal.
6. Simulate experiment save failure and retry. Verify critical notification cannot be disabled/cleared while unresolved and is resolved after a successful save.
7. Trigger challenge completion and the all-Array-operations milestone; verify notification history and preference behavior.
8. Keep playback running while notifications are generated. Verify playback continues and toasts do not cover controls or the execution canvas.
9. Edit profile display name, test empty/over-30-character/Unicode names, select every preset, and verify initials fallback.
10. Upload valid PNG/JPEG/WebP files, invalid file types, and files above 2 MB. Verify preview, Apply, Cancel, and IndexedDB persistence after reload.
11. Test IndexedDB unavailable/cleared behavior and verify initials fallback without corrupting profile settings.
12. Change each setting category; verify immediate persistence after reload and desktop/mobile category navigation.
13. Test OS theme preference, manual theme override, reduced-motion system/reduce/allow choices, visualizer shortcuts, and announcement modes.
14. Restore defaults; verify settings reset but learning progress, profile, experiments, and templates remain.
15. Export a backup and inspect that it contains only application-owned records. Exercise profile deletion with and without optional export; verify explicit confirmation and exact deletion scope while workspace settings remain.
16. Test localStorage quota/unavailable and corrupt settings/notification data. Verify errors are visible and existing records are not silently overwritten.
17. Verify keyboard-only operation, screen-reader labels, visible focus, dialog focus behavior, contrast, and desktop/tablet/mobile layouts.

## Known limitations and deferred work

- Search indexes only the current implemented curriculum and Array challenge/visualizer records; additional structures will appear when their modules exist.
- Search is synchronous and local-first. It does not use remote search or require network loading; the retry/error state applies to local index construction failures.
- Profile streaks and achievement rewards are not introduced. Phase 4 explicitly excludes points, XP, streak rewards, and leaderboards; the profile menu therefore reports learning statistics without inventing a reward system.
- Progress import/merge, full portable-data import/export, progress reset previews, and separate experiment reset remain Phase 6 scope. Phase 5 backup export is a one-way local JSON backup.
- Avatar storage depends on browser IndexedDB support; initials remain the fallback.
- Browser/device, accessibility, and performance acceptance checks have not yet been performed.

## Review and deployment

Merged into `main` through [PR #8](https://github.com/Guhan1943/grand-line-ds/pull/8), merge commit `14d286bca4b198e979d07fb42c80d977bd05e610`. No production deployment was initiated.
