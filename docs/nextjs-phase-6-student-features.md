# Next.js migration — Phase 6: Student Features

Phase 6 brings learner progress, bookmarks, private notes, and resume learning into the App Router application. The legacy browser workspace remains intact.

## Data and authorization

- `UserProgress` remains unique per user and topic. A nullable `lastViewedLessonId` references the most recently opened lesson so the dashboard can resume at that exact point.
- The schema change is additive: existing progress rows keep their status and receive a null last-viewed lesson until the learner opens a lesson again.
- Bookmark and note operations derive `userId` from the Auth.js session. Client inputs contain only a curriculum identifier and the requested change; they cannot choose an owner.
- Server Actions validate all inputs, confirm that lesson/topic IDs exist in the checked-in curriculum, and return minimal status messages.
- Notes are limited to 10,000 characters and one note per user/topic. Clearing a note deletes only that user's note for the selected topic.
- `MASTERED` progress cannot be downgraded by the topic completion control.

## Learner flows

- Opening a lesson while signed in records the topic and exact lesson as the learner's latest location.
- The dashboard shows topic completion, in-progress topics, bookmark/note counts, recent topics, and a resume link.
- Learners can mark a topic studied or reopen it, bookmark/unbookmark it, and save a private note on the topic page.
- The curriculum displays per-topic progress for signed-in learners. Dedicated Bookmarks and Notes pages support finding and updating saved items.

## Database rollout

`prisma/migrations/20261208110000_add_last_viewed_lesson/migration.sql` adds the nullable lesson reference and its index. Production migration remains part of the existing validated Vercel Production build. No production data was reset or rewritten as part of this phase.

Local database integration still requires a development Neon connection configured in an ignored `.env.local`; production credentials must not be copied there.
