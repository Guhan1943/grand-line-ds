# Phase 6 — Data Portability, Accessibility, Performance, and Release Verification

**Branch:** `feature/phase-6-data-portability-accessibility-release`  
**Base:** Phase 5 merge commit `14d286bca4b198e979d07fb42c80d977bd05e610`  
**Status:** Merged in PR #9. GitHub Actions run #338 passed on PR head `a0a19a304f6e349508e3e4521c5fe73a1d93c6fd`. Real-browser, assistive-technology, device, and 60 FPS acceptance measurements have not been performed.  
**Production deployment:** The project owner reports deployment to production; this was not independently verified here.

## Scope and implementation

### Portable backup format

- Added `portable-data.js`, a browser-independent schema validator and import planner.
- New format identifier: `grand-line-dsa-portable`; schema version: `1`.
- Export allowlist contains only the local learner profile metadata, workspace preferences, canonical learning progress, mirrored book statuses, saved experiments, optional active experiment, and custom templates.
- Credentials, unrelated browser storage, notification history, and avatar image bytes are not exported.
- The active experiment is optional and is unchecked by default. If included, it is exported paused and always restores paused; import never autoplays.
- The previous Phase 5 `grand-line-dsa-local-backup` format remains accepted as a version-1 import.
- Custom avatar image bytes are not embedded. When a backup replaces a profile whose avatar type is custom, the imported profile uses the initials fallback.
- JSON imports are limited to 10 MB and must have a JSON MIME type or `.json` extension.

### Import validation, preview, and merge

- Validates the complete payload before writing any local records: format/version, allowed top-level fields, profile, settings, lesson/challenge progress, book-status mirror, experiment state, and custom templates.
- Rejects unsupported versions, unknown top-level fields, malformed records, invalid notification preferences, inconsistent book/progress statuses, invalid experiments/templates, and duplicate record IDs.
- The Data & Privacy page shows an import preview with lesson, challenge, attempt, operation, experiment, and template counts.
- Merge is the default. It preserves the current profile, keeps the strongest lesson/challenge mastery, deduplicates attempts by attempt ID, unions explored operations, and deduplicates/sorts recent activity.
- Imported workspace preferences are applied only after a separate confirmation; otherwise local preferences remain.
- Experiments are merged without replacing the local active experiment. An imported active experiment becomes the active session only when there is no local active session; otherwise it is added to saved experiments paused. Imported experiment IDs are made unique and duplicate names receive a suffix. The existing 20-saved-experiment limit is enforced before writes.
- Custom templates merge with existing templates. Names colliding with built-ins, existing custom templates, or other imported templates are automatically disambiguated; IDs are regenerated. The 500-template limit is enforced before writes.
- Replace is a separate action with explicit confirmation. It replaces the imported profile, preferences, progress, saved experiments, and templates. If the backup omits an active experiment, the current active experiment is retained.
- When local stores are corrupt/unavailable, merge is disabled. A validated Replace remains available as an explicit recovery path.
- Multi-key writes capture previous values and attempt rollback if any write fails. The UI reports when rollback is incomplete. Import/reset reloads the workspace only after successful writes. Successful import and progress reset clear the legacy progress marker so stale statuses cannot reappear.

### Separate reset scopes

- **Learning progress reset:** previews lesson-status counts, tracked lessons, challenge records, completed/mastered challenges, attempts, hints, explored operations, and recent activity. Offers backup export. Resets canonical progress and mirrored book statuses. Workspace preferences are retained unless the learner explicitly checks the additional reset option. Profile, experiments, and templates remain.
- **Active experiment reset:** deletes only the current active experiment. All saved experiments and custom templates remain. Offers backup export and requires a separate confirmation.
- **Profile deletion:** offers optional backup and confirmation; resets the local profile to the default Learner profile, learning progress, and active/saved experiments. Custom templates, notification history, and workspace preferences are retained.
- Pending experiment saves are flushed before reset/deletion transitions to avoid a delayed autosave restoring data that was just reset.

### Accessibility

- Reduced motion follows `prefers-reduced-motion` by default, reacts to operating-system changes, and supports explicit Reduce/Allow overrides. Reduced motion disables CSS animation/transitions without dropping algorithm steps.
- The active array cell displays a textual “Current focus” label and an accessible index/value label, so active state is not conveyed by color alone.
- Added a dedicated polite screen-reader announcement region. Manually selected steps announce immediately; autoplay announces every step in All mode, every fifth step plus critical events in Balanced mode, and critical events only in Critical mode. Match/found, boundary, not-found, error, and completion event names are treated as critical.
- Added visible `:focus-visible` outlines and responsive import/reset controls.
- Existing visualizer keyboard shortcuts remain guarded against editable controls.

### Performance and regression coverage

- Added `scripts/test-portable-data.js` for schema validation, previous-format compatibility, merge/replace planning, mastery preservation, attempt deduplication, active-session pausing, duplicate naming, quota protection, avatar fallback, and reset previews.
- Added `scripts/test-phase6-acceptance.js` for trace sequence/ID integrity, contiguous states, history reconstruction, reduced-motion and announcement contracts, visible focus/status labels, and distinct reset scopes.
- Performance harness builds all seven Array operation traces repeatedly using maximum-size valid inputs and reconstructs every step through execution history. It detects missing, reordered, duplicated, or incorrectly reconstructed steps.
- GitHub Actions run #336 measured 70 traces and 1,650 reconstructed steps in 14.4 ms on its Node 20 Linux runner. This is a trace/history integrity measurement, not a browser animation benchmark. No physical-device 60 FPS measurement is claimed.

## Requirement traceability

| Requirement | Implementation | Automated evidence |
|---|---|---|
| Versioned portable JSON; optional active experiment | `portable-data.js`, `workspace-app.js` | Backup validation and paused-active tests |
| Full validation before import; no partial malformed import | `validateBackup`, import preview, `writeRecords` rollback | Invalid-schema/content tests; rollback contract |
| Merge by default; confirmation for overwrite/preferences | `planImport`, Data & Privacy UI | Merge/replace planning tests |
| Preserve strongest mastery; deduplicate attempts | `mergeProgress` | Mastery and attempt-ID tests |
| Separate experiment/template merge and duplicate names | `mergeExperiments`, `mergeTemplates` | Name collision and 20/500 limit tests |
| Progress reset preview and optional preference reset | `resetLearningProgress` | Reset summary contract |
| Active experiment reset distinct from profile deletion | `resetActiveExperiment`, `deleteLocalProfile` | Scope assertions |
| Reduced motion and controlled announcements | `workspace-app.js`, `array-visualizer.js`, CSS, HTML | Accessibility contract checks |
| No dropped/reordered execution-history steps | `test-phase6-acceptance.js` | Repeated trace/history reconstruction |
| Browser/device and real 60 FPS verification | Manual test matrix below | Not yet run |

## Browser and assistive-technology matrix

No browser or physical-device sessions have been run in this implementation environment. The following remains required before marking Phase 6 fully accepted:

| Target | Required coverage | Status |
|---|---|---|
| Chrome — latest two major versions | Windows, macOS, Linux | Not run |
| Edge — latest two major versions | Windows | Not run |
| Firefox — latest two major versions | Windows, macOS, Linux | Not run |
| Safari — latest two major versions | macOS | Not run |
| iOS Safari — current supported release | iPhone and iPad | Not run |
| Android Chrome — current supported release | Phone and tablet | Not run |
| NVDA with Firefox and Chrome | Keyboard, dialogs, live announcements, status labels | Not run |
| VoiceOver with Safari | macOS and iOS | Not run |
| TalkBack with Chrome | Android | Not run |
| Contrast and focus review | WCAG AA contrast, visible focus, non-color status cues | Not run |
| Reduced-motion review | OS preference, Reduce override, Allow override | Not run |
| Performance | 60 FPS target during normal visualizer playback on documented devices | Not measured |

## Manual acceptance checklist

1. Export backups with active-experiment inclusion both off and on. Confirm the active session is absent when unchecked and paused when included.
2. Import a valid current-format backup and a legacy Phase 5 backup. Verify the preview counts and confirm no active experiment autoplays.
3. Import malformed JSON, wrong file type, files above 10 MB, unknown schema versions, extra top-level fields, invalid settings, invalid lesson statuses, invalid attempts, duplicate IDs, malformed experiments, and malformed templates. Confirm no records change.
4. Merge a backup with overlapping progress, attempts, operations, experiments, and templates. Verify strongest mastery survives, attempts deduplicate, local active work remains, duplicate names are disambiguated, and no local item is silently replaced.
5. Fill the saved-experiment limit and template limit; confirm import is rejected before writes with an actionable message.
6. Select Replace. Verify the explicit confirmation, replacement scope, retained active experiment when the backup omitted it, and paused restore when included.
7. Simulate storage quota/unavailable errors during multi-key writes. Verify previous records are restored or the incomplete-rollback warning is shown.
8. Reset learning progress with and without the optional preference checkbox. Verify preview counts, optional backup, and preservation of profile, experiments, templates, and default preferences when not selected.
9. Reset the active experiment. Verify saved experiments, templates, progress, profile, and preferences remain.
10. Delete the local profile. Verify optional backup, confirmation, new Learner profile, cleared progress and experiments, and retained templates, notification history, and preferences.
11. Test reduced motion with OS preference changes and both manual overrides. Confirm no algorithm step is removed or reordered.
12. Test keyboard-only navigation, focus order, dialogs, Escape, visible focus, and shortcuts not intercepting editable controls.
13. Test screen-reader announcements for manual steps, Balanced/All/Critical autoplay modes, match/boundary/not-found/completion, and textual active-cell status.
14. Measure normal playback frame rate on each supported desktop/mobile target; record device, OS, browser version, array size, operation, run duration, and observed frame rate.
15. Verify all existing lessons, curriculum navigation, challenge progress, experiments, templates, and local persistence after import/reset flows.

## Automated verification

GitHub Actions run **#338** (ID `47675683431`) passed on PR head `a0a19a304f6e349508e3e4521c5fe73a1d93c6fd`.

- Existing Phase 0–5 curriculum, workspace, visualizer, experiment, challenge, learning, search, notification, profile, and settings regression suites passed.
- Phase 6 portable backup validation, legacy import compatibility, merge/replace planning, reset preview, duplicate-name handling, quota protection, and avatar fallback tests passed.
- Phase 6 trace-integrity and accessibility contract tests passed: **70 traces, 1,650 reconstructed steps** in 13.2 ms on the GitHub Actions Node runner. This is a trace/history integrity measurement, not a browser animation benchmark.
- JavaScript syntax checks passed for the workspace and portability modules.
- Java lesson/problem-set compilation passed: **54/54** snippets compiled.

## Migration, rollback, limitations

- No existing localStorage key names or canonical Phase 4 progress schema were changed. Book statuses continue to mirror canonical learning progress.
- New backups use a separate portable schema version. The Phase 5 local-backup format is accepted as a legacy import; unsupported formats are rejected.
- Import/reset writes are validated and planned before mutation. The application snapshots prior values and attempts rollback on a write failure. Browser storage cannot provide a true cross-key transaction; an incomplete rollback is surfaced explicitly.
- Backups are local JSON only. Notification history and custom avatar image bytes are excluded; custom avatars fall back to initials when a profile is replaced from backup.
- Local storage remains browser-specific; there is no cloud sync or account migration.
- The 10 MB import-file limit, 20 saved-experiment limit, and 500 custom-template limit remain.
- If IndexedDB refuses custom-avatar deletion during profile deletion, the app warns that the image bytes may remain; profile/progress/experiment records are still reset.
- Browser/device/assistive-technology acceptance and physical-device frame-rate measurements are outstanding.

## Review and deployment

Implementation was isolated on `feature/phase-6-data-portability-accessibility-release` and merged through [PR #9](https://github.com/Guhan1943/grand-line-ds/pull/9) at merge commit `4de010ba44e0d2f9977dee4ae345720fb7e97678`. The project owner reports the production deployment is complete; deployment details were not independently verified. Manual browser/device acceptance remains outstanding.
