# Grand Line DSA restoration architecture proposal

**Phase 0 design for review.** This proposal uses the existing Next.js App Router, React, Prisma/PostgreSQL, Auth.js, CSS conventions and Vercel setup. See the [audit](RESTORATION_AUDIT.md) and [roadmap](RESTORATION_ROADMAP.md).

## Application boundaries

- Keep routes under `src/app/(workspace)` and reusable domain logic, validators, server-only services, actions, and focused client components under `src/features`. Keep Prisma access behind server services. Use current session and safe return URL helpers at protected entry points.
- Keep `/learn/[lessonId]` and all lesson IDs, quiz review URLs, progression rules and Java Lab links. Use `/practice` for challenges and a separate route such as `/visualizations` for deterministic playback. Add authenticated experiment, template, profile, settings and portability pages through the existing shell. Add only the primary learning destinations to top-level navigation.
- Keep curated teaching assets in the repository with stable IDs and a validated version. The curriculum manifest owns core/related membership, ordering and labels. The seed mirrors relational references for ownership and integrity. Declare a canonical source for each data kind and test IDs and URLs against it.
- Follow existing visual tokens and workspaces. Keep the lesson reader and Java Lab controls accessible at narrow widths and keyboard zoom. New features should have explicit loading, empty, errors, focus recovery and a safe return to the originating lesson.

## Practice and execution

**Catalog and judge.** Store human-reviewed definitions with stable challenge IDs and immutable revisions. A validated definition maps a topic, patterns, difficulty, constraints, public examples and related lesson IDs. Seed only durable definition identity and browse metadata needed for FKs and queries. Put private cases and comparison rules in server-only assets or the trusted judge side of the runner. Expose an explicit public projection. Public examples are intentional and can be used for a practice run. The authoritative judge tests the requested revision with independently curated edge cases.

**Submission.** Authenticate, validate input and revision, enforce source and request limits, then claim an attempt by a per-user idempotency key. Invoke the sandbox with a server-issued run identity outside the database transaction. Finalize with a guarded transition from pending/running to a terminal state, and write any verified evidence in the same short transaction. Handle timeouts, client disconnects, worker failure, duplicate requests and abandoned runs. Distinguish accepted, wrong answer, compile/runtime errors, timeout and service errors. Service errors do not count as incorrect work. Start with a bounded request-based workflow if the current host timeout supports the configured case budget. Introduce asynchronous infrastructure only if measured capacity requires it.

**Runner separation.** Reuse the existing fresh Docker/Vercel Sandbox lifecycle, disabled network, bounded input/output, timeout and cleanup patterns where appropriate. Run Java outside Next.js. Keep the tracer and the judge as different contracts. Run untrusted code in a restricted process and keep expected values and comparison in a trusted harness. Never inject secret values or credentials into learner-visible programs, stdout, stderr, traces, or API responses. Verify authenticated per-learner and shared execution limits across instances, fresh workspace behavior, cancellation and safe cleanup. Return sanitized diagnostics and small verdict summaries, never hidden test inputs or expected results. A trace, self-reported score or imported result is insufficient to pass a challenge.

**Assistance and retries.** Store the support actually released for each learner and challenge revision, including hint level and solution disclosure. Snapshot it on attempt creation with the revision. Refresh and retry cannot silently erase assistance. A fresh independently verified challenge of equivalent scope can demonstrate independent work later. Allow unlimited learning retries subject to actual fair-use limits.

## Deterministic visualizer and experiments

A typed operation registry maps an algorithm ID and version to an input validator, pure step generator and renderer. A step has a stable ID, displayable state or changes, active elements, explanation, operation counters where meaningful, and an optional verified code/pseudocode line and checkpoint. Use tested array/history behavior from `src/visualizer` early. Generalize after Arrays, linear search, binary search and sorting. Avoid DOM globals, materialized players per algorithm and repeated storage writes on each playback tick. Bound input, steps and history memory.

Playback state consists of the current index, play/pause and speed. An effect manages pause, teardown and reduced-motion behavior. Native navigation and keyboard controls share one transition path. Lesson widgets use the same contract with curated input and optional prediction. Preserve the difference between before/after states in the legacy engine and Java Lab's pre-line snapshots.

Experiments save validated, versioned algorithm configuration, title, optional topic, cursor and archive state. Regenerate the trace on load for the retained engine version and resume paused. Keep old config versions readable or provide an explicit migration/preview. Use optimistic version checks to avoid silent cross-tab replacement. Templates contain reusable configuration and category only. Built-ins are versioned and read-only. Custom templates have ownership, and loading applies to a new draft or confirms overwriting edits. Add experiment revisions only when historical restores are a supported workflow.

## Proposed data changes

| Phase | Entity or change | Ownership, relations and integrity |
| --- | --- | --- |
| 1 | `ChallengeDefinition`, `ChallengeAttempt`, `ChallengeAssistance` (names provisional) | Definition identity unique by challenge/revision, topic FK, stable lesson links in validated content. Attempt references definition and User. Unique `(userId, requestKey)` and indexed owner/challenge/time queries. Assistance is unique per user/definition with monotonic release state. Keep terminal verdict and assistance provenance. |
| 1 | Minimal `LessonCompletion` and `LearningActivity` contracts where used by the foundation | Completion unique by user/topic/lesson with membership validation. Owner/time event indexes and unique source-event identity per owner. Introduce tables in additive migrations when a writer exists or has an imminent consumer. No broad legacy backfill. |
| 4 | `Experiment`, `ExperimentTemplate` | User FK, optional topic FK, bounded validated JSON, schema version and update revision. Owner/archive/update indexes and predictable sort. Optional history remains separate. |
| 5 | `StudySession`, evidence read model | User FK, bounded start/end, source and duplicate protection. Derive mastery from original quiz/attempt rows or provenance-linked events. Add a materialized per-topic evidence table only if measured read volume warrants it. |
| 6 | `UserPreference`, `Notification` | Preference key unique per user or one versioned profile row. Notification owner FK, read time and owner/read/time index; unique event key prevents duplicate milestones. Derive unread count from owned state. |
| 7 | Import preview/receipt if persistence is needed | Owner, payload digest, format version, conflict snapshot and expiry. Unique owner/import request key to make confirmed writes idempotent. Keep preview artifacts out of routine learner history. |

Keep existing records and legacy status enums, including existing MASTERED values. Do not reclassify them as verified evidence. Prefer FKs aligned with the current schema, additive nullable/default columns, FK checks for curriculum IDs, and transactional changes for a logical mutation. Keep public catalog seed updates separate from learner writes. Test schema migration on an empty dev database and on a copy of the preceding schema with fixture learner rows, repeated seeding, and safe retry after interruption. Preview DBs need explicit migrations because the current production prebuild is gated. Verify backup and recovery before production rollout.

## Evidence and calculations

Document rule version, exact denominator, time window and provenance in the UI or nearby help. Start with counts and statuses until rule thresholds have acceptance tests.

| Measure | Calculation and interpretation |
| --- | --- |
| Lesson/topic/phase completion | Distinct explicit completions of core lessons divided by the number of core lessons in the chosen current scope. Keep the existing studied-topic metric as a separate distinct count over curriculum topics. Related reading and repeated views do not yield completion. |
| Concept understanding | Correct answers divided by scored questions from the latest eligible completed quiz per quiz definition for that topic, with attempt date and sample count. Preserve all attempts in history. No scored questions means no evidence. |
| Implementation ability | Distinct challenges with a verified accepted submission divided by the number of eligible published challenges attributed to the topic, with compatible revisions defined by the rule. Track assisted success separately. |
| Independent problem solving | Distinct challenges passed under verified independent conditions divided by the eligible published challenge count for that scope. A versioned policy defines qualifying assistance and minimum distinct tasks. One manual click, browser backup or arbitrary trace cannot satisfy it. |
| Activity/session stats and trends | Count deduplicated meaningful server events by explicit timezone and period, or sum valid non-overlapping active session intervals after idle cutoff. Existing last-view rows can provide resume pointers, not historic sessions. |
| Weak topics and recommendations | Require a minimum configured evidence sample and use verified errors/missing dimensions plus prerequisites. With insufficient data, suggest the next core lesson or a diagnostic quiz and describe the missing evidence. |

## Search, notifications, settings and portability

Use a small public metadata index for course concepts, visualizations and challenge definitions. Combine it with bounded, owner-scoped name queries for experiments and templates. Debounce remote searches and ignore stale responses. Group results with keyboard focus and real destination links. No separate search server is required for the known catalog size.

Generate in-app notifications on meaningful writes with deterministic event IDs and uniqueness. Respect notification preferences before generating optional events. Start with milestones and durable completion. Use existing Auth.js identity and `User.createdAt`. User-visible profile fields are selected separately from credentials. Set theme preferences without a mismatched first render and apply accessibility/playback settings to both visualization surfaces.

Export a versioned allowlist with stable record identities, immutable facts and no auth secrets. Accept only known envelopes and validate, cap, deduplicate and preview before write. Assign the owner from the session. Recompute the merged plan if underlying records change before confirmation. For replace, present scope and a backup option, then transact the scoped removal/import, retaining integrity on failure. Unsigned legacy evidence can be kept as labelled history where supported. For restoring verified grades, accept only evidence with trusted same-account server provenance or match an existing verified server record. Tampered files cannot grant mastery.
