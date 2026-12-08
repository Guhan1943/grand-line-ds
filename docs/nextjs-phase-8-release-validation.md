# Next.js Phase 8: Release Validation

## Automated checks

The pull request workflow installs dependencies and now runs Prisma client generation and schema validation, ESLint, TypeScript, the existing curriculum/workspace/visualizer/challenge suite, student-feature and quiz-domain checks, and a production Next.js build. Java examples continue to compile in the existing CI job. No Java runtime is installed as part of local verification.

## Database deployment

The production deploy workflow targets the `grand-line-dsa` Vercel project. Its production build validates the configured Neon target, applies pending additive migrations, upserts curriculum and starter quizzes, and verifies the database connection/data before completing. Preview builds skip production database setup. Migration or seed failures fail the deployment.

Phase 6 adds a nullable last-viewed lesson field and its index/foreign key. Phase 7 adds quiz content through idempotent seed upserts and requires no schema migration. No destructive migration is included.

## Verification limits and post-deploy checks

Local checks cover domain behavior, static contracts, schema validity, lint, type safety, and production compilation. This environment has no local database URL and no running local PostgreSQL service, so database-backed auth, migration, and attempt-persistence flows cannot be exercised locally. Browser testing of authenticated flows also requires a configured development account/database.

After the Vercel production deployment is ready, verify:

1. `/curriculum` and a topic page load and list their lessons.
2. A registered student can mark a topic studied, bookmark it, and save a note; the dashboard, bookmarks, and notes reflect those changes.
3. A student can resume at the last opened lesson.
4. The quizzes catalog lists seeded checks; answer submission stores the score, shows explanations, and the recent-attempt list retains it after refresh.
5. A second account cannot see or change the first account's progress, notes, bookmarks, or attempts.

The deployment's database setup step must complete successfully before considering the release live.
