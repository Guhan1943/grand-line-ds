# UI/UX audit

Date: 2026-12-12

## How this was checked

- **Pages:** every route in `src/app`, rendered by the running dev server (port 3002) in headless Chromium 1243.
  - **Signed out:** home, curriculum, a topic, two lessons, practice, quizzes, Java Lab, visualizations, search, login, register.
  - **Signed in:** a new local test account (`ui-audit@example.test`) showing a first-run learner. Pages: dashboard, a topic, a lesson, practice, quizzes, one quiz, Java Lab, visualizations, experiments, activity, bookmarks, notes, notifications, search, account, data and privacy.
- **Viewports and themes:** desktop 1440 × 900 and mobile 390 × 844, light theme. The dark theme was checked on the dashboard, a lesson and practice.
- **Automated results:** every route returned 200, with no page exceptions and no horizontal overflow at either width.
- **Not covered:** screen readers, Safari and Firefox, and a learner with months of real data. The dashboard was seen with one lesson opened.

## Overall

The visual base is sound. It has a coherent sea-slate palette, one type family, consistent radii, readable lesson text and working light and dark themes. The problems are hierarchy and behaviour, not taste:

- **Too many equal numbers.** Dashboard, activity and practice show long rows of equal-weight figures. For a new learner every one of them is 0.
- **Forms that wait to be submitted.** Practice, quizzes, experiments and search all filter only after an "Apply filters" or "Find" button.
- **Three progress systems that look alike.** They are "Mark topic as studied" (self-reported), "Mark lesson complete" (core lessons) and mastery (lessons, quiz and challenges). Each appears on several pages under slightly different words.
- **No consistent page width.** Some pages run full width and left-aligned (dashboard, practice, quizzes, experiments). Others sit in a centred 1024 px column (topic, quiz, bookmarks).

## Findings by severity

### P1: hurts learning or trust

1. **The dashboard has no hierarchy and no story.**
   - **Equal figures:** below the resume card are four identical stat cards and then a second row of four "learning evidence" figures. That is eight figures of equal weight, and on first run all are 0 or "0 / 193".
   - **Overlapping counts:** "Topics marked studied", "Topics mastered" and "Core lessons completed" sit side by side and mean different things. Nothing explains the difference except one line of fine print.
   - **Wasted space:** "Recently opened" is a tall panel with one row, and "Recent quiz results" sits alone in a half-width row.
   - **No sense of momentum:** nothing shows activity over time, even though `StudyInterval` and `LessonCompletion` rows already exist.
2. **Study time can show fractional minutes.** The dashboard and activity pages render `studySeconds / 60`. Intervals are 30 seconds, so one interval shows "0.5 min". (`src/app/(workspace)/dashboard/page.tsx:115`, `src/app/(workspace)/activity/page.tsx:33`)
3. **The lesson's completion control is hard to find.**
   - On mobile "Mark lesson complete" is a small outlined button after the Java Lab, about 4,000 px down. On desktop it sits below the content as well.
   - Completing the core lesson is the action that moves every progress figure, yet nothing on the page says so.
4. **Filtering needs a submit.**
   - **Where:** practice (search plus five selects and "Apply filters"), quizzes ("Find quizzes"), experiments ("Apply filters") and search.
   - **Effect:** results do not react while the learner types or picks. On mobile the practice filters stack into a long form before the first result.
5. **Quizzes are a long form.**
   - **Layout:** all questions appear at once, with no progress, no per-question confirmation and one "Submit answers" at the end.
   - **Feedback:** it arrives only after submission. For a learning check, answering one question at a time with immediate feedback is more effective, and it is where interactivity matters most.
6. **Practice and Quizzes are hidden on desktop.**
   - **Desktop nav:** it shows Dashboard, Curriculum and Quizzes. Practice, the Java Lab, Visualizations, Bookmarks and Notes are behind "More".
   - **The hidden half:** Practice and the Java Lab are half of the product's purpose of tracing and implementing.

### P2: friction and inconsistency

7. **Inconsistent page widths.** Dashboard, practice, quizzes, experiments, activity, account and search are full width. Topic, quiz, bookmarks and notes are a centred column. Moving between them shifts the content edge.
8. **The quizzes index is 33 identical cards.**
   - **Same everywhere:** each card has the same "Start quiz" button and no state (not taken, best score, passed).
   - **Featured quiz:** the "Quiz for your current topic" block is a large card holding one button.
9. **Every practice row says "Not started".**
   - **Repeated status:** rows repeat the same text, and difficulty is plain text ("beginner · …") with no visual scale.
   - **Counts:** "Completed 0 of 18 / Mastered 0 / Submissions 0" sit as unlabelled numbers with no progress shape.
10. **The experiments page is unbalanced.**
    - **Oversized button:** "New experiment" stretches to 750 px.
    - **Flat headings:** "Saved experiments", "My templates" and "Starter templates" are styled as body text.
    - **Template cards:** they have a large empty top area and use link-coloured titles.
11. **Activity layout bugs.**
    - **Misaligned figure:** in "Last 30 days", "Core lessons completed" is offset upward because its value has an extra line below it.
    - **Empty accordions:** each phase is a tall accordion with an empty band below its summary. The section heading "Topic mastery" is body-weight.
12. **Account rough edges.**
    - **Stray dot:** a "." is left on its own line between "Open notifications" and "Data & privacy" (the `{" · "}` separator wrapping on its own).
    - **Controls:** checkboxes are unstyled browser defaults, and the two save buttons use different styles.
13. **The visualizations page leads with configuration.**
    - **Order:** the operation select and values come first, and the step controls sit below the array.
    - **Keyboard:** there are no shortcuts (← → Space) for stepping, though stepping is the main action.
14. **Wrong plural on the home page:** "Complexity Theory · 1 topics" (`src/app/page.tsx:51`).
15. **The greeting reads "Welcome back, UI."** It uses the first token of the display name, so the name "UI Audit" becomes "UI". This is minor, but a fuller name or no name is safer.

### P3: polish

16. **Hover and press feedback** is limited to colour changes. Rows and cards have no lift or arrow movement, and nothing confirms an action (complete, save, bookmark) beyond the button label changing.
17. **Empty states** are plain sentences: bookmarks, notes, recent quiz results and recently opened. They could point to the one action that fills them.
18. **The Next.js dev indicator** ("N", bottom left) overlaps content in development only. It does not affect production.

## Context drift (reported, not changed)

`PRODUCT.md` still describes a static hash-routed app with localStorage and "no sign-in or cloud sync". The app is now Next.js with accounts and a Postgres database. `DESIGN.md` describes a "persistent sidebar", but the shell uses a top bar. Both should be refreshed in a separate pass.

## Recommended changes

The visual identity in `DESIGN.md` stays: palette, type, radii and themes. The changes are about hierarchy and interaction.

| Area | Change |
|---|---|
| Dashboard | A hero with the next action and the topic's progress ring. One progress strip with the three measures defined in place. A 12-week activity heatmap built from real study intervals and completions. A phase map showing each topic as a step. Recent activity merged into one feed. |
| Lesson | A sticky completion bar with reading progress, and confirmation feedback on completion. |
| Quiz | One question at a time with a progress bar, keyboard selection (1–4, Enter) and a review before submitting. Grading stays server-side. |
| Practice and quizzes | Filters apply as you type or choose. Status chips and per-item state. |
| Navigation | Practice and the Java Lab promoted to the top level on desktop. |
| Everywhere | One page-width system. Shared hover, press and focus motion that respects reduced motion. Better empty states. The bugs above fixed. |
