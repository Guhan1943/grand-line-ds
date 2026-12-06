# Phase 4 — Challenges, Learning Progress, and Lesson Integration

**Branch:** \`feature/phase-4-challenges-learning-progress\`  
**Base:** \`main\` at Phase 3 merge commit \`495a4534393dfd2e39bf53e53488069c3f908d7e\`  
**Status:** Implementation in progress; automated CI and browser/device acceptance checks are pending.  
**Production deployment:** Not performed or authorized.

## Scope

Phase 4 implements the challenge and learning layer against the current Array execution reference. It preserves the existing curriculum lesson renderer and book progress key while adding challenge attempts, mastery, operation exploration, recommendations, and lesson-to-visualizer context.

## Challenge engine

- Added a deterministic challenge catalog for seven Array operations: traversal, access, update, insertion, deletion, linear search, and binary search.
- Provides Beginner, Intermediate, and Interview difficulty for each operation (21 deterministic challenge records).
- Challenge variations are generated from fixed, reproducible scenario data; binary-search inputs are always ascending.
- Beginner and Intermediate challenges predict operation results; Interview challenges ask for the operation’s worst-case time complexity. Each challenge has answer choices, operation-specific feedback, misconception guidance, and three progressive hints: Observation, Direction, and Strong clue.
- Hints are optional and revealed one at a time. Incorrect answers are not recorded automatically.
- Retries are unlimited. A correct attempt that reveals all three hints earns Completed; a correct attempt that does not reveal all three hints may earn Mastered. A later incorrect attempt cannot downgrade Mastered.
- No points, XP, streak rewards, or leaderboards are introduced.

## Learning progress and persistence

- Added versioned local progress at \`grandLineDSA.learningProgress.v1\`.
- Migrates existing \`grandLineDSA.bookProgress.v1\` statuses and legacy \`grandLineDSA.bookProgress\` markers without discarding the existing book progress key.
- Mirrors section status updates back to the existing book progress key so the current lesson and roadmap continue to use their established renderer.
- Tracks challenge attempts, hints used, correctness, completion/mastery status, unique explored Array operations, and recent activity.
- Operation exploration is idempotent: replaying a completed operation does not increase the explored count.
- Recommendations follow Array operation curriculum order by default. Topics with at least two attempts and no mastery are prioritized as weak areas, with the reason displayed.
- Progress view includes overall challenge completion, Array operation exploration, book-section status, difficulty breakdown, recent activity, a curriculum/weak-area recommendation with rationale, and difficulty/mastery filters.

## Lesson integration

- Adds related challenge and Array visualizer actions to the Array overview lesson (3.4), linear search lesson (11.4), and binary search lesson (11.6).
- Opening a lesson example creates a separate experiment; the previous active experiment is retained by the Phase 3 lifecycle.
- The visualizer context banner supports Reset to source example, Start fresh, and Return to lesson. Failed experiment saves are flushed/checked and require confirmation before lesson-context navigation can continue.
- Return navigation restores the originating lesson section and saved scroll position.
- Completing an Array operation records it as explored once and synchronizes the related lesson section status.

## Files added or changed

- \`challenge-engine.js\` — deterministic challenge scenarios, answer checking, hint metadata, and section mapping.
- \`learning-progress.js\` — versioned local progress schema, legacy migration, attempt/mastery rules, operation exploration, and recommendations.
- \`workspace-learning.js\` — Challenges and Progress page UI, hint/retry flow, filters, lesson actions, and visualizer context.
- \`learning-workspace.css\` — responsive challenge, progress, and lesson-context styles.
- \`index.html\` — challenge/progress page integration, script/style loading, and a small public lesson navigation/status API.
- \`scripts/test-challenge-engine.js\` — deterministic catalog and grading checks.
- \`scripts/test-learning-progress.js\` — migration, status, attempt, mastery, and operation idempotency checks.
- \`scripts/test-learning-integration.js\` — page, script, lesson-context, retry, and progress integration contracts.
- \`package.json\` — Phase 4 test command included in the aggregate suite.
- \`.github/workflows/validate-lessons.yml\` — Phase 4 tests and syntax checks in CI.
- \`docs/visualizer-ux-decision-log.md\` — implementation status updated.
- \`docs/phase-4-challenges-learning-progress.md\` — this report.

## Automated verification

Pending final CI run on the completed branch head. The Phase 4 suite is intended to verify:
- 21 deterministic challenge records and all three difficulty levels.
- Operation/section filters and ascending binary-search examples.
- Correct/incorrect answer evaluation and all three hints.
- Migration from current and legacy book progress.
- Hinted completion versus independent mastery.
- Unlimited attempt retention and no mastery downgrade.
- Idempotent operation exploration.
- Page/script integration and lesson context controls.

## Manual verification required

No real-browser or physical-device verification has been performed. Check:

1. Beginner, Intermediate, and Interview filters; all seven Array operation challenge types.
2. Reveal hints one at a time; confirm no hint is shown automatically and three hints are the maximum per attempt.
3. Submit incorrect answers repeatedly; verify unlimited retries and progressively stronger optional hints.
4. Submit a correct answer after hints; verify Completed, then retry without hints and verify Mastered.
5. Verify a later incorrect attempt does not downgrade Mastered.
6. Confirm challenge progress appears consistently in the Progress page and the mapped lesson status.
7. Complete an Array operation; verify it counts as explored once even after replaying the trace.
8. Open Array visualizer from lessons 3.4, 11.4, and 11.6; verify operation/input context, separate experiment creation, reset-to-source, Start Fresh, return section, and scroll position.
9. Verify experiment quota failure does not replace the active experiment when opening lesson context.
10. Test mobile/tablet/desktop layout, keyboard navigation, screen-reader labels, and visible focus.
11. Simulate localStorage unavailable/quota errors and verify the UI does not claim progress was saved.

## Known limitations and deferred work

- Challenges currently target Array operations because Array is the only implemented deterministic visualizer engine. Other data structures and problem-set challenge banks remain deferred until their execution/validation models exist.
- Challenges use structured answer choices for trace/result prediction; this phase does not add an in-browser Java coding sandbox or automated arbitrary-code grader.
- Progress export/import, reset previews, and profile deletion remain Phase 6/Phase 5 scope respectively.
- Browser/device, accessibility, and physical-device performance checks remain outstanding.
- Existing Phase 1–3 manual verification items remain outstanding where listed in their phase reports.

## Review and deployment

Implementation is isolated on \`feature/phase-4-challenges-learning-progress\`. No changes were pushed directly to \`main\`, no PR has been merged, and no production deployment was initiated.
