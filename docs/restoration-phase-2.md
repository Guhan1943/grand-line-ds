# Restoration Phase 2 · Practice and challenges

**Status: Complete for the launch catalog.** Broader content can use the same published challenge contract.

- Added `/practice` and `/practice/[challengeId]` with search, difficulty, topic, operation, pattern and account-status filters. Each task has public examples, constraints, related lesson links and a Java editor. Arrays and Search topic pages link to their tasks.
- Added progressive authenticated hints, a separately revealed explanation, repeated submissions, sanitized verdicts, recent attempt history, and the Practice progress overview. Completion comes from an accepted attempt. Challenge mastery requires a verified independent accepted attempt. Topic mastery is later work.
- Added a separate submission API that uses the Phase 1 ownership, request-key and attempt lifecycle. Docker and configured Vercel Sandbox transport use a fresh no-network environment per private case, with time, memory and output bounds. Expected answers stay in the server-side judge. The DB admits at most three active challenge runs across app instances and one per learner.
- Reused the current shell, curriculum topics and UI styles, Auth.js, PostgreSQL, the Java Lab image and the Phase 1 tables. Added no database migration in this phase. Existing quiz routes remain separate.

## Files and verification

- Created `src/app/(workspace)/practice/`, `src/app/api/challenge-attempts/route.ts`, `src/features/challenges/{challenge-workspace,judge,presentation}.*`, and `scripts/test-challenge-judge.ts`. Updated the challenge service, topic links, shell navigation, mobile styles and test scripts.
- TypeScript and ESLint passed. Docker tests passed reference solutions for all three challenges and wrong-answer, compile-error, runtime-error and time-limit cases.
- Signed-in Chrome checks passed search, retry after wrong answer, an independent accepted submission, saved hint and solution, mastery filtering, output redaction, cross-account isolation, and the separate quiz route. Verified catalog widths from 320 to 2560 px. The local application returned the new route successfully in both development and the signed-in browser workflow.
- The production build attempt reached compilation and typechecking before a WSL restart. Phase 8 still needs a complete build with the final combined changes and an authorized Vercel preview for Sandbox grading and deployment capacity.
