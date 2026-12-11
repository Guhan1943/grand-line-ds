# Phase 6 · Workspace services

Status **Complete** for local acceptance.

- Added public curriculum, challenge and visualization search, plus authenticated experiment and template results. The search shortcut opens the search page and focuses the input. Added a private profile and preferences page, and an in-app notification inbox with unread state, mark read, mark all read and delete.
- Search reuses the curriculum manifest and existing catalog and trace registry. Account services reuse Auth.js identity and Prisma. Profile edits change the display name. The sign-in email is read-only. Preferences control theme, reduced motion, deterministic visualizer speed and optional notification events.
- Applied additive migration `20261211103000_add_workspace_services` to the disposable local database. It adds owner-scoped preferences and notification tables. Notification event keys are unique per learner and type.
- Added routes for search, account and notifications and the files under `src/features/workspace-services`. Updated the shared shell, lesson completion, quiz submission and challenge completion flows. Secondary links now use the More disclosure on desktop and mobile.
- Ran TypeScript, app and feature lint, existing analytics integration checks and a local Chrome test. Verified public and private search, shortcut focus, two accounts, fresh-login persistence, theme and playback defaults, notification opt-out, inbox changes and widths from 320 to 2560 px.
- The inbox shows the 100 most recent notices. Notification creation is best-effort after the learning record is saved. Hosted validation is tracked in Phase 8.
