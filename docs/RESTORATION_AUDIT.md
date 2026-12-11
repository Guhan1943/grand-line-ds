# Grand Line DSA restoration audit

**Phase 0 · 11 December 2026**

Audited the Next.js workspace at `38a7b38` on `codex/complete-lesson-workspace`, the legacy browser application retained in the same repository, and remote `main` at `3b5478c`. The local working tree also contains a separate registration-form fix and its test. The dashboard and fixed lesson workspace at `38a7b38` are in [draft PR #46](https://github.com/Guhan1943/grand-line-ds/pull/46), so they are a local and PR baseline. The public landing page returned HTTP 200. That check does not establish the deployed commit or behavior behind sign-in.

Related documents are the [feature matrix](FEATURE_MATRIX.md), [architecture proposal](ARCHITECTURE_PROPOSAL.md), and [implementation roadmap](RESTORATION_ROADMAP.md).

## Current architecture and routes

| Area | Current behavior and evidence |
| --- | --- |
| Runtime and shell | `package.json`, `next.config.ts`, `src/app/layout.tsx`, and `src/app/(workspace)/layout.tsx` establish Next.js 16 App Router, React 19, TypeScript, MDX, existing Tailwind/CSS, and one application shell. `src/components/app-shell.tsx` and `app-navigation.tsx` render account-aware navigation. |
| Public learning | `/`, `/curriculum`, `/topics/[topicId]`, `/learn/[lessonId]`, and `/visualizer`. Curriculum search and phase shortcuts live inside the curriculum browser. Topic and lesson routes use the manifest for core order and related reading. The current `/visualizer` page is **Java Lab**, including lesson-specific deep links. |
| Learner and account | `/login`, `/register`, `/dashboard`, `/bookmarks`, and `/notes`. The dashboard summarizes topics, drills into saved items and recent attempts, and resumes the last core lesson. Topics have manual studied status. Notes are saved per account and topic, with browser drafts scoped to the account and topic. |
| Quizzes | `/quizzes`, `/quizzes/[quizId]`, and `/quizzes/[quizId]/attempts/[attemptId]`. The catalog describes quizzes and counts. Authenticated submission is graded on the server. History and feedback reads are owner-scoped. The service falls back to saved grades and question data for older attempts without an original feedback snapshot. |
| Auth and writes | `src/auth.ts` uses Auth.js Credentials and JWT sessions. `src/features/auth/service.ts` normalizes email and hashes passwords with bcrypt. `src/lib/current-user.ts` derives identity from the server session. Progress and quiz actions validate inputs and scope writes to that identity. The current API routes are Auth.js and Java Lab. |
| Content | `content/dsa/manifest.json`, `content/dsa/chapters/`, `src/lib/curriculum.ts`, and `src/lib/lesson-content.generated.ts` drive six phases, 32 topics, and 225 lessons. Lesson IDs are shared by navigation, practice links, DB relations, and Java examples. The exporter bridges legacy source into MDX and generated Java data. Practice examples are teaching material, including worked examples and numbered exercise anchors. |
| Persistence | `prisma/schema.prisma` contains User, Phase, Topic, CurriculumChapter, Lesson, LessonTopic, UserProgress, UserNote, Bookmark, Quiz, QuizQuestion, QuizAttempt, and QuizAnswer. UserProgress, UserNote, and Bookmark are unique per learner/topic. The application uses Neon or PostgreSQL adapters through `src/lib/prisma.ts`. |
| Migrations and deployment | Three checked-in migrations create the baseline schema, add the last-viewed lesson FK, and add quiz feedback snapshots. `prisma/seed.ts` upserts curriculum and quizzes, with compatibility logic for quiz feedback. `.github/workflows/deploy.yml` deploys Vercel after pushes to main, and `scripts/prepare-neon-production.mjs` validates the target before Production migration, seed, and verification. Preview builds skip production setup. |
| Java Lab | `src/features/java-lab/`, `src/app/api/java-lab/route.ts`, and `tools/java-lab/` provide source editing, compile/run, bounded JDI traces, step navigation, synchronized Java lines, local variable/array inspection, and selected prediction checkpoints. The application dispatches runs to Docker locally or ephemeral Vercel Sandbox in hosted environments. Hosted execution requires sign-in. |

## Historical evidence and what transfers

| Evidence | Reuse in the App Router implementation |
| --- | --- |
| [PR #25](https://github.com/Guhan1943/grand-line-ds/pull/25) and `fade021` improved search, difficulty/operation/status filters, counts, hints, retry, and mastery presentation in the legacy challenge workspace. | Port filter semantics, fixtures, ordered hints, and review flow from `src/learning/workspace-learning.js`, `challenge-engine.js`, and `learning-progress.js`. The engine generates 21 deterministic array/search exercises and compares normalized typed answers. Its public expected-answer fields and local mastery are unsuitable as the account judge or trusted evidence. Review old lesson IDs against the current manifest. |
| [PR #28](https://github.com/Guhan1943/grand-line-ds/pull/28) added embedded lesson visualizations and learning integration. `src/lesson-visualizations/lesson-visualizations.js` contains scripted examples and prediction UI. | Port tested fixtures and interaction behavior. Back/forward, reset, active state, and plot/diagram examples are useful. Convert injected DOM markup and action wiring into React components. A scripted lesson fixture is evidence for that example only. |
| The older standalone visualizer under `src/visualizer/` has seven Array operations, deterministic event traces, replay, speed, an inspector, snapshot/change reconstruction, and code mappings. | Reuse the input model, operation semantics, history tests, and verified mapping in `execution-engine.js`, `execution-history.js`, and `java-reference.js`. Verify any additional algorithm against its own reference and fixtures. |
| [PR #45](https://github.com/Guhan1943/grand-line-ds/pull/45) was merged at `3b5478c` and includes the lesson workspace and pedagogy improvements. [PR #46](https://github.com/Guhan1943/grand-line-ds/pull/46) adds the account dashboard redesign, fixed lesson header/panels, and copyable Variables example. | Extend the existing lesson TOC, notes, links, practice anchors, checkpoints, and responsive workspace. Preserve Java Lab and its existing links when adding a separate deterministic visualizer. |
| `src/experiments/experiment-store.js` and `workspace-experiments.js` implement browser experiments and custom templates. [Phase 3 history](phase-3-experiments-templates-persistence.md) describes versioning and autosave. | Reuse validation fixtures, the operation configuration schema, experiment states, built-in templates, and paused restoration. Move durable storage, ownership, quotas and conflicts into PostgreSQL services. Browser storage can still hold unsent edits. |
| `src/workspace/workspace-services.js` and `workspace-app.js` provide local search, notification state, profile settings and avatar metadata. [Phase 5 history](phase-5-search-notifications-profile-settings.md) records their contract. | Reuse ranking rules, event categories, state transitions and settings defaults. Read private entities server-side and use Auth.js identity. Browser profile IDs and IndexedDB assets cannot establish ownership. |
| `src/workspace/portable-data.js` implements versioned browser backups, validation, preview and merge. [Phase 6 history](phase-6-data-portability-accessibility-release.md) describes two historical envelopes. | Reuse edge-case fixtures and preview concepts. Add account-scoped validation and transactions, explicit replacement, stable duplicate identity and provenance rules. Old quiz or challenge scores from unsigned files are not server-verified evidence. |

## Gaps and dependencies

- **Practice** has two existing paths, lesson exercises and quizzes. A separately discoverable challenge catalog, Java grading, authenticated attempts and mastery are absent from the App Router. The first release needs a public/private challenge data contract, durable attempts, and an isolated judge before awarding implementation evidence.
- **Visualization** has executable Java tracing and selected predictions. Deterministic visualizer controls and broad structure coverage are still a legacy feature or missing beyond individual scripted examples. Keep the two execution models distinct.
- **Progress** has a last core view per topic, topic status, quiz feedback and live phase summaries on PR #46. A topic view overwrites its last-view timestamp. It cannot establish a history, study time, daily streaks or per-lesson completion. No verified three-dimensional mastery model exists.
- **Workspace services** for experiments, templates, global search, notifications, profile settings and portable backups run in the legacy browser app. Account-backed routes, relations, preferences and ownership are the restoration work.
- **Educational design** already includes concepts, examples, traces, guided practice and knowledge checks. Restore a guided cycle where relevant by integrating prediction, hints, implementation, feedback and an independent attempt. Preserve conceptual lessons and authored material.

## Risks to resolve

1. **Grading trust and capacity.** Java Lab is a tracer. Its output is not a verdict. Worker isolation can be reused only after the judge protocol, private cases, redacted output, cancellation and per-user/global capacity are validated. The current two-run limit is process-local.
2. **Compatibility and migration.** Keep core/related routing stable and preserve historical topic status and quiz feedback. Use additive migrations and test the preceding schema populated with fixture records. The build path can apply real migrations when Production is selected, so environment checks and approval must precede release actions.
3. **Identity and concurrency.** Derive user identity in the server boundary, use composite uniqueness and bounded queries, and test two users plus concurrent retries, events, edits and import confirmation. The pending credential-form change needs separate release tracking and a pre-hydration regression check.
4. **Content source drift.** Several surfaces use legacy JavaScript, generated MDX/JSON and DB seed data. Agree where each catalog is authored and add consistency checks before adding challenge/visualizer mappings. Avoid unreviewed generated overwrites of edited MDX.
5. **Test scope.** Much of `npm test` checks the legacy static application. Passing those tests does not prove browser flows, owner isolation or server persistence for restored Next.js features. The CI workflow's Java compilation, deploy workflow, and existing smoke scripts are separate evidence.

## Phase 0 completion report

| Item | Result |
| --- | --- |
| Work completed | Source and historical review, requirement classifications, migration proposal, and phased acceptance gates. |
| Existing work reused | Legacy tests and migration notes, repository and workflow history, Next.js feature services, Prisma ownership model, curriculum IDs, and Java Lab boundaries. |
| Files created | `RESTORATION_AUDIT.md`, `FEATURE_MATRIX.md`, `ARCHITECTURE_PROPOSAL.md`, `RESTORATION_ROADMAP.md`. |
| Application files modified, DB changes, tests added | None for this phase. |
| Baseline checks | TypeScript, ESLint, Prisma schema validation and the full `npm test` suite passed on the local working tree, including the separate registration patch. The suite compiled 128/128 Java snippets. The read-only smoke at `localhost:3001` rendered all 225 lessons, 692 practice examples, 32 topics and the curriculum, and verified the Arrays/Graphs related paths and all five guided practice links. Public production landing page returned HTTP 200. |
| Known issues and remaining work | The gaps and risks above are Phase 1–8 work. Full authenticated production validation is reserved for release validation. |
| Status | **Complete.** Phase 1 is awaiting approval. |
