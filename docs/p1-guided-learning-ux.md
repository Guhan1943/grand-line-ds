# P1 Learner Experience Improvements

## Implemented in this change

### Guided learning path
- Overview now presents a four-stage route: Learn, Visualize, Predict, and Practise.
- The current lesson identifier and title are shown in the path.
- Lesson status changes update the path guidance.
- The visualizer action opens the lesson-linked Array example where a mapping exists, or the standalone visualizer otherwise.
- The visualizer now has an optional “Pause and predict” checkpoint before advancing each trace step. It checks the predicted event category and then reveals the actual step explanation.
- The guided prediction action uses a Beginner challenge; independent practice uses an Intermediate challenge. If the current lesson has no linked challenge, the action opens the corresponding challenge bank rather than presenting a dead end.
- The path adapts to narrow viewports and uses semantic ordered-list markup.

### Keyboard and navigation accessibility
- Added a visible-on-focus skip-to-main-content link.
- Workspace page navigation moves focus to the new page heading.
- Mobile navigation moves focus into the drawer when opened.
- Escape closes the drawer and restores focus to its trigger.
- The mobile menu accessible name reflects its expanded/collapsed state.

### Existing capabilities retained
The following already existed and are reused:
- Progressive challenge hints and unlimited retries.
- Answer feedback, explanations, and misconception guidance.
- Completion/mastery rules and progress summaries.
- Execution trace explanations synchronized with pseudocode and Java reference lines.
- Reduced-motion settings, visible focus outlines, and active-cell text labels for assistive technology.

## Automated checks added
- Guided learning stage and action integration assertions.
- Prediction-versus-practice challenge difficulty assertions.
- Visualizer prediction controls, next-step classification, and explanatory feedback contract assertions.
- Skip-link, page-heading focus, and mobile drawer focus-restoration assertions.

## Manual acceptance still required
Automated checks do not replace real browser and assistive-technology testing. Before production release, verify:
1. Desktop, tablet, and narrow-mobile layouts without horizontal overflow.
2. Keyboard-only navigation through every workspace destination and guided action.
3. NVDA/Firefox or Chrome, VoiceOver/Safari, and TalkBack/Chrome announcements and focus order.
4. WCAG AA text/control contrast in dark and light themes.
5. Reduced-motion behavior while stepping and autoplaying traces.
6. Representative mobile-device animation responsiveness and visualizer readability.
7. Guided path behavior for both mapped Array lessons and lessons without linked challenge/visualizer examples.
8. Visualizer prediction checkpoints across array mutations, comparisons, variable/index updates, and completion events.


## Lesson-embedded concept visualizations

The generic Overview guided-learning panel has been removed. Visualizations now mount inside the selected lesson and are selected by stable curriculum section ID. The standalone Visualizer remains available for open-ended experiments.

Initial lesson-linked examples:
- 3.4 — array memory and index access
- 11.4 — linear search
- 11.6 — binary search
- 2.2, 2.4 and 2.5 — recursive calls, base cases and call-stack memory

Each example includes step navigation, reset, a current-state explanation and a prediction checkpoint. Lessons without a mapped visualization intentionally show no unrelated fallback.

Core data-structure visualizations now added:
- 3.1, 3.6, 3.7 and 3.8 — singly linked-list traversal/insertion, doubly linked references, and circular traversal
- 4.1 and 4.5 — stack LIFO behavior and Java stack operations
- 5.1 and 5.6 — queue FIFO behavior and circular-array queue indices
- 6.1, 6.3, 6.6 and 6.11 — tree relationships, binary-tree structure, traversal orders, and BST search
- 7.5 and 7.6 — min-heap order and insertion/sift-up
- 9.4 and 9.5 — graph adjacency concepts and BFS frontier progression

Each mapped lesson uses the existing in-lesson mount, step navigation, reset, explanation and prediction controls. The standalone Visualizer remains unchanged. These are representative guided traces, not arbitrary user-editable data-structure sandboxes. Browser and assistive-technology acceptance remains required before treating the phase as fully validated.
