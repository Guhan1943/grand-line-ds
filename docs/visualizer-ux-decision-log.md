# DSA Visualizer UX Specification — Decision Log

**Project:** Grand Line DSA  
**Status:** UX discovery in progress. This document records confirmed decisions and does not authorize implementation.

## Working agreement

1. Specify UX one decision at a time.
2. Record each confirmed decision here and in the checklist.
3. Convert confirmed requirements into implementation-ready agent prompts.
4. Review prompts for omissions, dependencies, and acceptance criteria.
5. Wait for explicit user authorization before implementation.
6. Update checklist statuses as work progresses and verification completes.

Checklist statuses: [ ] Not specified/not started; [~] specified, prompt not finalized; [P] prompt ready; [W] work in progress; [x] implemented and verified. Code written alone is not sufficient for [x]; acceptance checks must pass.

## 1. Product foundation and architecture

- Dedicated learning workspace with modern developer-tool styling: neutral backgrounds, restrained accents, subtle borders, clean typography, monospace values/indices/code.
- Dark and light themes. First visit follows OS preference; manual choice persists. Shared by standalone and lesson-embedded visualizers.
- Responsive desktop workspace and mobile stacked layout. Canvas remains readable; controls accessible.
- Both standalone Visualizer page and visualizers embedded in relevant lessons, sharing rendering, animation, playback, and theme systems.
- Hybrid implementation strategy: shared architecture first, complete Array as reference implementation, validate, then expand.
- Separate algorithm execution, visualization rendering, and learning layers. Rendering never determines algorithm correctness. Simplifying animation must not remove execution steps.
- Execution step contract: stable step ID/sequence, event type, before/after structure state, relevant variables/indices/pointers, pseudocode line, learner explanation, operation/comparison counters.
- Execution history: periodic full snapshots plus individual state changes; deterministic reconstruction for back/forward; checkpoints for long histories.

## 2. Navigation and workspace shell

### Side navigation

Persistent, collapsible side navigation:

| Group | Destinations |
|---|---|
| Workspace | Overview, Visualizer, Experiments, Templates |
| Learning | Challenges, Progress |
| Account | Settings |

- Desktop expanded by default; learner can collapse to icons.
- Expanded mode shows icons and labels; collapsed mode shows icons with accessible tooltips.
- Mobile uses slide-out drawer; selecting a destination closes it automatically.
- Selected destination remains highlighted.
- Expanded/collapsed preference persists locally in the current browser, separate from progress and experiment state.
- Navigation preserves active experiment state and never silently discards work.

### Header

Desktop header: sidebar toggle, page title, breadcrumbs, active experiment name when applicable, context-sensitive quick actions. Examples: Visualizer—Build Steps/Reset; Experiments—New Experiment; Templates—Create Template/Import; Challenges—Start Challenge; Progress—Export Progress. Destructive actions require confirmation.

Mobile header is responsive hybrid: compact by default with menu, title, primary action; second row when experiment context or multiple actions are needed; secondary actions in overflow when space is limited; no horizontal scrolling or clipped controls.

## 3. Global search

Search lessons/topics, data structures/operations, challenges, saved experiments, built-in/custom templates, and navigation destinations.

- Header search button; Ctrl+K (Windows/Linux), Cmd+K (macOS); Esc closes.
- Shortcuts do not intercept input, textarea, or editable fields.
- Quick search is a centered command palette; expand to full search page for more results/advanced filters.
- Preserve query and filters when expanding; closing returns to previous workspace location.
- Selecting experiment/template does not silently replace active experiment.
- Default ranking: relevance first; recently used gets boost when relevance is similar; exact title matches above partial; older relevant results remain discoverable.

Category sorting:

| Category | Sort options |
|---|---|
| All results | Relevance, Recently used |
| Lessons | Relevance, Alphabetical |
| Challenges | Relevance, Difficulty, Recently used |
| Experiments | Recently used, Recently created, Alphabetical |
| Templates | Recently modified, Recently created, Alphabetical |
| Operations | Relevance, Alphabetical |

No results: clear message, spelling/query suggestions when applicable, related categories, clear-search action; do not invent matches or show unrelated recommendations.

Loading/errors: skeleton placeholders; explain failure and provide Retry; preserve previous successful results, query, and filters; allow browsing previous results; label previous results as belonging to prior search, never as matches for failed query.

Full result preview: title, category, description, relevant metadata (difficulty, structure, operation, last-used date), larger content preview where available, context-sensitive actions (Open/Preview/Start/Load), Back action, preserved query/filters/scroll position. Preview experiments/templates before loading. Loading requires explicit action and confirmation if existing work could be affected.

## 4. Notifications

- Full notification center with history, unread count, categories, preferences, mark-as-read, and clear actions.
- Categories: errors, save failures, experiment activity, challenge completions, progress milestones, save notifications.
- Notifications never interrupt visualization playback.
- Hybrid delivery: important events can show brief dismissible toasts; every notification remains in history. Toasts auto-dismiss unless critical, never cover playback controls or important visualization content. Critical errors/save failures remain visible until addressed. Dismissing toast does not remove history entry.
- Category-based preferences independently control non-critical save, experiment, challenge-completion, and progress notifications.
- Critical errors and save failures cannot be disabled. Unresolved critical notifications cannot be cleared from the center until addressed; resolved items can be dismissed or cleared.

## 5. Account and local learner profile

Profile menu: account information; learning statistics, streak, achievements; profile editing; backup/export; import; account management; Settings shortcut. Detailed statistics remain in Progress; profile menu provides summary and shortcuts.

### Settings organization

- Hybrid responsive layout: category sidebar on desktop and a compact category selector on mobile.
- Categories: Appearance, Playback, Accessibility, Notifications, Profile, and Data & Privacy.
- Each category has a focused settings view. Settings save automatically when changed; show a brief saving/saved/error status where useful. Do not require a separate Save button. If a save is still pending, preserve the edit while navigating between categories.
- Provide a Restore Defaults action for settings, with a preview or clear explanation of what will reset and explicit confirmation. Restoring settings must not delete progress or experiments.

- Account creation optional; workspace works without sign-in.
- Create local learner profile in browser automatically. Local progress and experiments work without account.
- Cloud synchronization deferred. Future local-to-cloud migration requires explicit consent.
- Signing out must not silently delete local learning data.
- Deleting the local learner profile permanently deletes all associated local profile data, learning progress, and experiments after an explicit confirmation. This is distinct from signing out.
- The deletion confirmation offers an optional export of a backup before deletion. Backup export is not mandatory; the learner may proceed with permanent deletion without exporting.
- Initial local release must not imply cloud features exist.
- Default profile created on first visit; no setup form blocks entry.
- Default display name is **Learner**. The learner can edit it later; no setup form is required.
- Display name and avatar are optional and editable later; changes persist locally. No personal information required.
- **Avatar behavior confirmed: both.** Use an initials avatar by default; learners can choose a built-in preset avatar or upload a custom image.
- Custom avatar upload is optional. Provide a sensible initials fallback if no image is selected or an uploaded image is unavailable.
- Store the selected avatar choice in the local learner profile. Cloud profile/avatar synchronization remains deferred with the rest of cloud sync.
- Display names are trimmed, limited to 30 characters, and may use normal Unicode text. Empty names revert to “Learner”.
- Custom avatar uploads accept PNG, JPEG, or WebP up to 2 MB. Provide a preview and explicit Apply/Cancel; invalid or oversized files are rejected with a clear explanation.
- Keep profile details local in the initial release. Do not show sign-in/sign-out controls until authentication exists; account management initially contains local profile editing, export, and deletion.
- Store uploaded avatar data separately from small preference values (for example, in IndexedDB) rather than placing image data in localStorage.

## 6. Visualizer operations, inputs, and playback

### Operation discovery

Use categorized operation cards, not a long dropdown. Array categories: traversal; access/modification; searching (linear and binary); insertion/deletion.

### Playback

Build Steps, Previous, Next, Play/Pause, Reset, speed, step counter/progress. Disable Previous at first step and Next at final step. Stop at end; allow manual navigation while paused.

### Pseudocode and Java

- Language-neutral pseudocode is primary and synchronized with animation/explanation.
- Highlight current line and distinguish completed/current/upcoming lines.
- Java code is optional in a collapsible panel, not tabs or side-by-side.
- Highlight Java lines only where mapping is reliable; provide copy action.
- Phase 7 confirms compilable Java reference implementations for all seven Array operations. Each deterministic trace step carries an explicit Java source-line mapping corresponding to its pseudocode line.
- The Java panel remains optional/collapsible, displays line numbers, synchronizes on manual navigation, history selection, autoplay, replay, and session restore, and offers a copy action.
- The deterministic Array engine remains authoritative. This phase does not execute arbitrary learner-supplied Java or add a remote code runner; Java snippets are compiled in CI and their trace-line maps are contract-tested.
- Java panel expansion preference is persisted separately from learning progress and experiment records.

### Inputs and validation

- Preloaded editable operation-relevant example; Restore Example and Build Steps.
- Binary search example must be sorted.
- Reusable examples: small, duplicates, sorted, single-element, empty.
- Operation-specific inputs; comma-separated integers; maximum array size.
- Reject empty values/invalid numbers; validate indices and binary-search sortedness.
- Inline errors; preserve valid input after errors.
- If correction possible, explain issue and show proposed correction; apply only after confirmation; preserve original if declined.
- Sorting for binary search must be explicit preprocessing, never silent.

### Animation fidelity

Show intermediate states, not just initial/final:
- Insertion: every shift.
- Search: compare, match, not found.
- Access: selected index.
- Update: old/new values.
- Delete: removal and subsequent shifts.
- Binary search: boundaries and movement.

### Completion and challenge learning

- Completion summary: final state, result, operation/comparison count, time/space complexity, replay, Try Another Example; optional follow-up challenge.
- Curated and deterministic generated challenge variations initially; no AI service required.
- Beginner, intermediate, interview difficulty.
- Progressive hints: observation, direction, strong clue; one at a time. Optional; do not auto-mark incorrect.
- Mastery-based progress, no points/leaderboards. Track attempts, hints, correctness, completion.
- Statuses: Not started, In progress, Completed, Mastered.
- Correct after hints can count Completed; Mastered requires independent correct attempt without revealing all three hints.
- Feedback explains correctness, relevant algorithm steps, and misconceptions without immediately revealing full solution.
- Unlimited retries; progressively stronger support after repeated incorrect attempts.
- Adaptive difficulty recommendations based on performance; learner can override/select any level; explain recommendation.

### Progress and recommendations

- Same progress records shown in dashboard and individual lessons.
- Dashboard: overall progress, per-structure progress, difficulty breakdown, recent activity.
- Organize primarily by data structure; filter by difficulty and mastery.
- Next activity recommendation: curriculum order by default, weak areas when relevant, explain recommendation, allow learner choice.

## 7. Progress, experiments, templates, and persistence

### Progress and backup

- localStorage initially; cloud sync deferred.
- Opening visualizer does not count as complete; completing operation counts as explored; correct challenge updates mastery; repeated playback does not inflate progress; lesson status updates immediately.
- Manual progress export/import. Export learning records/preferences and optionally active experiment.
- Import validates file type, schema version, and content before changing data; preview the proposed changes and merge by default. Ask before any overwrite. Reject malformed or unsupported files without partially applying them.
- Merge learning records preserving strongest valid mastery; deduplicate attempts; merge preferences and experiments separately. Resolve duplicate experiment/template names with the documented auto-rename behavior; do not silently replace local items.
- Never export credentials or unrelated browser data. Export files include a schema version and are portable JSON; users can choose whether to include the active experiment.
- Progress reset requires preview and confirmation. Show statuses, attempts/hints, aggregate progress, recent activity to be deleted. Offer backup export. Keep workspace preferences unless explicitly selected. Distinguish progress reset from active experiment reset.

### Lesson context and session restore

- Carry lesson structure, operation, example/edited values, parameters/configuration, and state where possible into visualizer.
- Provide Reset to lesson example and Start fresh; return to lesson; preserve origin and lesson position.
- Restore last structure, operation, array, parameters, step, speed, theme, Java panel expansion.
- Playback always resumes paused, never autoplay.
- Provide Start Fresh. Separate learning progress, workspace preferences, and active experiment state.

### Playback speed, detail, inspector, and history

- Automatic speed based on step count/complexity; manual 0.5x, 1x, 2x; change mid-playback; remember preference; readability over speed.
- Adaptive granularity: Standard = meaningful actions; Detailed = individual comparisons, assignments, pointer movement, shifts, loop conditions, boundaries.
- Switching modes preserves current state. Never group steps if important decisions are hidden. Standard may group explanatory presentation only if state and counts stay accurate.
- Execution State inspector auto-expands when variables/indices/pointers/state changes matter; otherwise compact/collapsed. Manual control and preference persistence. Sync with current step; more detail in Detailed mode; collapsible on mobile.
- Explanation updates each step in simple language and explains purpose.
- History visibility is adaptive; compact current-step indicator always visible. Expand/collapse. Selecting history step synchronizes canvas, pseudocode, explanation, and inspector. Detailed mode shows individual actions.

### Reset and accessibility

- Start Fresh confirms only if unfinished/custom work would be discarded; no prompt if nothing meaningful to lose.
- Restart animation does not prompt. Preserve learning progress/preferences.
- Respect OS reduced-motion by default with manual override; minimal/instant transitions retain step states.
- Never use color alone; keyboard access, screen-reader announcements, visible focus, sufficient contrast.
- Workspace shortcuts enabled by default and configurable: Space play/pause; arrows previous/next; Home/End first/final; R restart; ? help. Never intercept text input.
- Screen reader: manually selected step announces step/explanation; autoplay announces at controlled intervals; match/boundary/not-found/completion announced immediately.
- Shared visual status language: default, active, compared, found, modified, removed, boundary; pair color with other cues.

### Experiment lifecycle

- Switching operation pauses and preserves current experiment (input, history, step, settings); new operation creates separate experiment; returning does not require rebuilding.
- States: Active, Paused, Completed, Archived.
- Rename and close; close retains saved experiment; archive moves out of active view; delete requires confirmation; restore reopens.
- Unexpected browser closure restores last active experiment paused, never autoplay.
- Hybrid experiment navigation: active experiment prominent; saved experiments in collapsible sidebar/compact switcher; group by state; show structure, operation, status.
- Autosave meaningful changes, not every animation frame; debounce input edits; save playback paused.
- Show Saving/Saved/Save failed. On failure retain in-memory state, notify, and provide Retry. Warn before navigation/closure if unsaved changes are at risk; never imply failed data was saved.
- Limit: 20 saved experiments total, including archived experiments; active experiment is separate. Warn at limit; learner archives/deletes before creating more; never auto-delete.
- Automatic descriptive name from structure, operation, creation date; allow rename.
- Duplicate experiment names allowed with disambiguation; never overwrite.

### Templates

- Curated built-ins and custom templates; built-ins include examples and edge cases.
- Learners can save, rename, edit, delete custom templates.
- Store inputs/parameters only, not execution trace.
- Groups: Recommended, Edge cases, My templates. Context-aware operation-specific recommendations.
- Preview before applying; show values/parameters and replaced values; confirm/cancel.
- Applying rebuilds execution steps and preserves previous experiment in saved session.
- Metadata: name/description, structure/operation, inputs/parameters, category, relevant difficulty, custom created/modified dates, schema version.
- Sharing uses file export/import.
- Duplicate imports automatically rename (e.g. Binary Search Example (2)); never silently overwrite; contents unchanged; generated name unique; learner can rename later.

## 8. Performance, compatibility, and testing

### Performance (strict)

- Target 60 FPS during normal animations on supported devices.
- Responsive controls and initialization.
- Avoid unnecessary rendering.
- Never drop, duplicate, or reorder steps.
- If needed, simplify visual effects, not algorithm behavior.

### Browser support

- Latest two major versions of Chrome, Edge, Firefox, Safari.
- Desktop Windows, macOS, Linux where supported.
- Current iOS Safari and Android Chrome; test tablets separately.
- No horizontal page overflow.
- Graceful degradation: core learning/playback remains usable; unsupported enhancements disabled with explanation.

### Testing

Automated: algorithm correctness, step transitions, playback, persistence, import/export.  
Manual: desktop/mobile, interactions, themes, lesson integration, accessibility, regression against existing app.

### Specification review and ambiguity resolutions

- Settings autosave means category navigation should not create unsaved edits; preserve edits only while a write is pending or has failed.
- The 20-experiment quota applies to all saved experiments, including archived ones; the active experiment is outside that quota.
- Critical notifications remain until resolved; ordinary notification history can be cleared according to category preferences.
- Failed autosaves must remain visible and recoverable; never silently discard unsaved in-memory work.
- Import is validate-then-apply: invalid files cause no partial updates. Merge is the default; overwrites require explicit confirmation.
- Initial release is local-only: no authentication controls or cloud-sync claims before those services exist. Profile and learning-data deletion is a separate, explicit destructive action.

## 9. Build checklist

### Confirmed specification decisions

- [x] Dedicated workspace and shared visualizer architecture.
- [x] Dark/light theme and system default.
- [x] Standalone and lesson-embedded visualizers.
- [x] Responsive developer-tool style.
- [x] Persistent collapsible side navigation.
- [x] Seven destinations and Workspace/Learning/Account grouping.
- [x] Local sidebar preference persistence.
- [x] Mobile drawer closes after selection.
- [x] Contextual desktop header and hybrid mobile header.
- [x] Advanced global search, keyboard shortcuts, adaptive palette/full page.
- [x] Hybrid relevance ranking and category-specific sorting.
- [x] Search empty/loading/error/preview behavior.
- [x] Full notification center, hybrid toast delivery, category preferences.
- [x] Full profile menu and optional local-first account model.
- [x] Automatic local profile creation with optional personalization.
- [x] Default display name is “Learner”, editable later without a setup form.
- [x] Settings use a desktop category sidebar and mobile category selector, with six focused categories.
- [x] Settings autosave on change; restoring defaults is explicit and separate from learning-data deletion.
- [x] Resolve settings autosave/navigation behavior and critical notification clearing.
- [x] Define experiment quota to include archived saved experiments.
- [x] Define strict validate-then-apply import behavior and duplicate handling.
- [x] Local profile deletion permanently removes profile data, progress, and experiments after confirmation.
- [x] Offer optional backup export in the deletion flow before permanent deletion.
- [x] Define local profile display-name validation, custom-avatar upload constraints, and initial-release account-management scope.
- [x] Array-first shared engine strategy and execution trace/history architecture.
- [x] Operation categories, playback, pseudocode, optional Java panel.
- [x] Define Phase 7 Java reference implementations, explicit source-line mapping, synchronized highlighting, copy behavior, and local panel preference.
- [x] Input validation/correction and animation fidelity.
- [x] Challenge, hint, mastery, recommendation behavior.
- [x] Progress dashboard and lesson integration.
- [x] Experiment lifecycle, autosave, restoration, storage limit.
- [x] Template lifecycle, preview, metadata, sharing.
- [x] Automatic duplicate-template renaming.
- [x] Performance, compatibility, accessibility, and testing strategy.

### Remaining specification work

- [x] Decide avatar behavior: initials by default, preset avatar selection, and optional custom image upload.
- [x] Define remaining profile/account details: local-only profile, display-name validation, avatar upload limits/storage, and no authentication controls before authentication exists.
- [x] Review full specification for conflicts and missing requirements; resolve identified ambiguities.
- [x] Convert requirements into agent prompts grouped by implementation phase.
- [x] Add acceptance criteria and verification steps to each prompt.
- [x] Review prompts for phase boundaries, dependencies, preservation of existing app behavior, and deployment authorization.
- [x] Project owner reviews/approves prompts.
- [x] Obtain explicit implementation authorization for the currently authorized phase.

### Implementation prompts

The phased prompts and acceptance criteria are maintained in [`docs/visualizer-implementation-agent-prompts.md`](visualizer-implementation-agent-prompts.md). The prompts are prepared for agent execution, but they do not grant implementation or deployment permission.

### Implementation status

Phases 0–6 have been implemented and merged. The project owner reports that the Phase 6 release is deployed to production; deployment was not independently verified here. Their documented manual browser/device verification items remain outstanding where noted in their phase reports. Phase 7 is explicitly authorized and in progress on `feature/phase-7-java-synchronized-visualization`. Do not merge or deploy Phase 7 without separate project-owner authorization.
