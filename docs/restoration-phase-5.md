# Phase 5 · Learning analytics and mastery

Status **Complete** for local acceptance.

- Added explicit core-lesson completion, 30-second active-reading intervals, session counts, completed-lesson totals, 30-day comparison, topic mastery, challenge history and evidence-based recommendations.
- The dashboard keeps its existing topic status and resume flow. Lesson views, related reading and legacy studied statuses do not award lesson completion. Mastery uses confirmed lesson completions, a valid quiz score of at least 80% where a quiz exists, and independent passes on all published challenges. Topics with no assessment show that evidence is unavailable.
- Added the `/activity` page, the `src/features/analytics` modules and domain and database fixture scripts. Updated the lesson and dashboard routes and dashboard styles.
- Applied the additive `20261211100000_add_learning_analytics` migration to the disposable local database. No legacy records were backfilled. The unique learner/lesson key makes completion idempotent, and the unique learner/time key avoids double-counting overlapping tabs.
- TypeScript, app and feature lint, deterministic checks and PostgreSQL fixtures passed. Chrome verified core versus related content, a recorded active study interval, persistence after reload, recommendation changes, two-account privacy and widths of 320–2560 px.
- Study time is an estimate. It starts with a full visible, focused core-lesson interval and groups recorded intervals with gaps of up to two minutes. The app reports the method and does not show historical estimates for time before tracking was added.
