# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People learning data structures and algorithms through a structured, self-directed Java curriculum. They need to understand concepts, trace behavior, practice implementation, and decide what to study next.

## Product Purpose

Grand Line DSA helps learners move from understanding DSA concepts to implementing and explaining them independently. Success means a learner can resume a lesson, practice an algorithm, and see honest progress grounded in their own activity.

## Positioning

Structured DSA self study in Java with interactive visualizations. Lessons, Java examples, deterministic traces, and practice challenges connect explanation to algorithm behavior.

## Operating Context

The product is a static browser application. Learners use hash-based workspace navigation and may return through bookmarks or direct links. Profile, lesson progress, challenge attempts, operation activity, preferences, and experiments are stored in the current browser; there is no sign-in or cloud sync.

## Capabilities and Constraints

- The curriculum is organized by DSA domain and stable chapter/section identifiers.
- Lessons include explanations, Java examples, traces, and practice where content is available.
- Interactive visualization, experiments, templates, challenges, progress, search, learner settings, and portable backups are available.
- The current challenge and execution visualizer coverage focuses on Array operations; do not imply that every curriculum structure has an interactive visualizer.
- Implementations use static HTML, CSS, and vanilla JavaScript with ordered classic-script loading, browser globals, hash navigation, localStorage, and IndexedDB. Preserve those contracts and storage keys.
- Keep existing routes, lesson identifiers, progress schemas, accessibility behavior, and working learning features compatible.
- Dashboard statistics, recommendations, and activity must come from the existing learner records and curriculum. Never invent sample progress or timestamps.

## Brand Commitments

- Product name: Grand Line DSA.
- The learning examples and programming context are Java focused.
- Use clear, instructional language that supports independent learning.

## Evidence on Hand

- Curriculum and taxonomy: `content/curriculum.js`, `content/topic-taxonomy.js`, and `content/concept-registry.js`.
- Lesson content and rendering: `content/` and `src/learning/book-renderer.js`.
- Local progress, challenge recommendations, attempts, operation records, and activity: `src/learning/learning-progress.js` and `src/learning/workspace-learning.js`.
- Learner profile and navigation: `src/workspace/workspace-services.js`, `src/workspace/workspace-app.js`, and `src/workspace/workspace.js`.
- No testimonials, cloud learner records, or externally verified learning outcomes are present; do not fabricate them.

## Product Principles

- Put the learner's next useful action before analytics.
- Ground progress and recommendations in persisted learner state and the real curriculum.
- Connect concepts to Java implementation and observable algorithm behavior.
- Preserve learner work and existing browser data contracts.
- Keep learning destinations usable with keyboard, assistive technology, and small screens.

## Accessibility & Inclusion

Maintain semantic structure, keyboard navigation, visible focus, accessible names, readable status indicators that do not rely on color alone, reduced-motion support, and responsive touch-friendly controls. Verify the dark and light themes.
