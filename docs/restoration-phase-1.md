# Restoration Phase 1 · Challenge foundation

**Status: Complete.** Local branch `codex/product-restoration`.

## Delivered

- Added revisioned challenge identities, learner-owned assistance, and attempts with request idempotency and bounded execution leases. Three initial challenges cover Array access, linear search and binary search.
- Added a typed catalog and private guidance, validation schemas, and authenticated hint and solution actions. Hint releases advance monotonically. Attempt creation snapshots assistance and keeps source text out of history.
- Added a server-only lifecycle for claim, duplicate replay, lost-run recovery, trusted verdict finalization, and scoped history. A PostgreSQL transaction lock serializes each learner's claim and assistance writes across app instances.
- Reused the current session boundary, Prisma client, seed transaction, curriculum IDs and course navigation. Java judging and its user-facing practice workspace belong to Phase 2. Lesson-completion and activity storage remain scheduled with their consuming workflow.

## Files and database

- Created `src/features/challenges/{actions,catalog,guidance,schemas,service}.ts` and `scripts/test-challenge-foundation.ts`.
- Added `prisma/migrations/20261211090000_add_challenge_foundation/migration.sql` and updated `prisma/schema.prisma`, `prisma/seed.ts`, and `package.json`.
- The migration adds an enum, three tables, relations, indexes and constraints. Its statements execute in one transaction. Existing learner records have no backfill or schema rewrite.

## Verification

- Fresh install and upgrade from the three previous migrations passed with PostgreSQL 16 in an isolated local cluster. Seed passed twice on both databases. Prisma reported no schema drift.
- The new integration test passed on both databases. It covered concurrent duplicate claims, reused keys with changed source, single-active-run enforcement, expired attempts, owner-scoped history/finalization, progressive disclosure and assisted versus independent verdicts. The upgrade fixture retained progress, a note, a bookmark, and quiz feedback.
- TypeScript, ESLint, Prisma validation and a local production build passed. Browser regression against the upgraded database verified registration and session, lesson resume, topic completion, notes, bookmarks, a submitted quiz and reopening feedback.
- The package test command is `npm run test:challenge-foundation`. It expects a seeded, disposable local database named `phase1_fresh` or `phase1_upgrade`. The upgrade test also expects the fixtures described above.

## Remaining

Phase 2 must connect the server-only verdict boundary to a real isolated Java judge, validate private fixtures, enforce cross-learner runner capacity, and add the Practice catalog, problem UI, results and mastery. Production deployment is a separate release action.
