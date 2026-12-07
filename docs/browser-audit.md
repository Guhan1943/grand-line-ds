# Browser audit

Date: 2026-12-07

## Environment

- Chromium headless shell via Playwright, workspace `index.html` loaded from a local `file:` URL.
- Desktop viewport: 1440 × 1000; mobile viewport: 390 × 844.
- Local HTTP serving was unavailable because the execution sandbox blocks listening sockets. The file URL loaded local CSS and scripts successfully.
- No production deployment was accessed. Browser storage was isolated to the temporary browser context.

## Result

The final interaction pass passed **27/27 checks**, with **zero page exceptions** and **zero failed requests**. It covered:

- Overview initial render and first stylesheet ordering.
- Navigation and visibility for Overview, Curriculum, Visualizer, Experiments, Templates, Challenges, Progress, and Settings.
- Experiment/template content, challenge operation filtering, opening a challenge, revealing a hint, selecting an answer, and feedback rendering.
- Progress dashboard and Playback settings controls.
- Search results, expanded view, and Escape close/reset behavior; Notifications dialog; Profile editor selection and cancel.
- Array visualizer load, trace build, next-step advance, and Detailed mode; theme toggle.
- Mobile drawer opening, background inertness, keyboard focus containment, Escape close/focus restoration, and horizontal overflow.

The Overview mobile screenshot was visually reviewed at 390 × 844. No horizontal overflow or clipping was observed in the initial viewport.

## Issues found and fixed

1. Profile edit initialization and avatar-change listeners called `.forEach` on the single-result query helper. They now use the collection helper, so profile editing opens with the selected avatar and no page exception.
2. Experiment navigation used `pendingSave` without declaring it. The flag is initialized to `false`, so navigation guards can evaluate the pending-save state without throwing.
3. Search Escape only collapsed expanded Search and left its dialog open. Escape now closes Search in either view and clears the expanded state.
4. Mobile navigation allowed keyboard focus behind the open drawer. The page is now inert while the drawer is open; Tab remains in the drawer, and close actions restore access and focus.

## Automated checks

`npm test` ran the curriculum, workspace, execution engine, visualizer, lesson visualization, Java reference, experiments, challenges, workspace app, portability, and Phase 6 checks successfully. The final Java snippet compilation step could not run: `javac` is not present in this environment. Java was not installed, per the project owner's instruction.

## Coverage limits

This Chromium audit is not a substitute for the Phase 6 browser matrix. It does not verify Safari, Firefox, Edge, physical mobile devices, screen readers, full import/export/reset/delete workflows, or a 60 FPS playback measurement. Destructive data flows remain covered by project contract tests; they were not invoked in this visual browser session.
