# Next.js Phase 7: Knowledge Checks

## Scope

- Adds a quiz catalog and quiz links on topics that have an assessment.
- Seeds five starter topic checks with three authored multiple-choice questions each.
- Requires a signed-in student to submit an attempt; login returns to the selected quiz.
- Grades answers on the server, stores attempt totals and individual selections, and reveals correct options and explanations only after grading.
- Shows the student's five latest scores for that quiz.

## Data and security

Phase 3 already created the `Quiz`, `QuizQuestion`, `QuizAttempt`, and `QuizAnswer` tables, so this phase needs no schema migration. The seed upserts stable quiz and question IDs alongside curriculum content. It does not delete prior attempts.

Question reads for the quiz UI explicitly omit `correctAnswer` and `explanation`. The submission action validates the quiz ID and unique answer list, reads the answer key on the server, checks every question and option against the quiz, grades, and creates an attempt with its answers in one nested Prisma write. The authenticated user ID comes from Auth.js; the client cannot provide an owner ID.

## Local verification

Run `npm run db:seed` after configuring a development database, then sign in and try a quiz. Pure grading and validation checks run with `npm run test:quiz-domain` and need no Java runtime or database.

Database-backed attempts and browser flows could not be exercised in this environment because no local database URL is configured and the available PostgreSQL/Docker services are not running.
