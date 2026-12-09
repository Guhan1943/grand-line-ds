# Source map and runtime ownership

This map is the compatibility contract for organizing the repository. The app currently loads classic browser scripts directly from `index.html`; order and browser globals are significant. Keep referenced paths stable until all consumers move together.

## Runtime load order

### Stylesheets (head order)

1. `styles/base.css` — base document, overview and curriculum components (first stylesheet; owns the original inline CSS).
2. `src/visualizer/visualizer.css` — visualizer shell and shared visualization layout.
3. `src/workspace/workspace.css` — workspace shell and navigation.
4. `src/experiments/experiment-workspace.css` — experiment and template pages.
5. `src/learning/learning-workspace.css` — challenge and progress pages.
6. `src/workspace/workspace-app.css` — search, notifications, profile, settings and dialog UI.
7. `src/lesson-visualizations/lesson-visualizations.css` — embedded lesson visualizations.
8. `styles/glass-theme.css` — theme overrides.
9. `styles/bento-grid.css` — final layout overrides.

### Browser scripts

| Order | File | Owns / exposes | Depends on |
|---:|---|---|---|
| 1 | `content/curriculum.js` | Curriculum records, section IDs | — |
| 2 | `content/topic-taxonomy.js` | Topic/domain metadata | Curriculum IDs |
| 3 | `content/concept-registry.js` | Lesson concept metadata | Curriculum IDs |
| 4 | `content/chapter-1-lessons.js` | Chapter 1 lesson records | — |
| 5 | `content/remaining-book-lessons.js` | Chapter 3–21 lesson records | — |
| 6 | `content/practice-walkthroughs.js`, then `content/problem-set-catalog.js` | Numbered problem prompts, examples, and walkthroughs | Curriculum IDs |
| 7 | `content/problem-set-java-examples.js` | Java snippets for problem sets | Problem set IDs |
| 8 | `src/workspace/workspace.js` | Page navigation, theme, drawer, confirmation API (`GrandLineWorkspace`) | Workspace DOM |
| 9 | `src/experiments/experiment-store.js` | Experiment/template persistence (`GrandLineExperimentStore`) | Browser storage |
| 10 | `src/experiments/workspace-experiments.js` | Experiments and templates UI | Experiment store, visualizer events |
| 11 | `src/visualizer/visualizer.js` (deferred) | Loads and mounts Array visualizer | Execution modules loaded by visualizer loader |
| 12 | `src/learning/book-renderer.js` | Lesson/curriculum rendering, Chapter 2 lesson, and book-progress mirror | Curriculum/content globals, workspace DOM |
| 13 | `src/learning/challenge-engine.js` | Challenge catalog and deterministic evaluation | Curriculum/operation identifiers |
| 14 | `src/learning/learning-progress.js` | Learning progress persistence (`GrandLineLearningProgress`) | Browser storage |
| 15 | `src/learning/workspace-learning.js` | Challenge and progress UI | Challenge engine, learning progress |
| 16 | `src/workspace/workspace-services.js` | Settings, notifications, profile metadata, search services | Browser storage |
| 17 | `src/workspace/portable-data.js` | Backup validation and merge/replace planning | Experiment store, learning schemas |
| 18 | `src/workspace/workspace-app.js` | Search, notifications, profile, settings and portability UI | Workspace/services/learning/experiment APIs |
| 19 | `src/lesson-visualizations/lesson-visualizations.js` | Embedded lesson visualization interactions | Lesson render events, visualization DOM |

The relative ordering of `src/experiments/experiment-store.js` before `src/experiments/workspace-experiments.js`, the data/content globals before `src/learning/book-renderer.js`, and service/domain modules before `src/workspace/workspace-app.js` is required. `src/visualizer/visualizer.js` dynamically loads the execution engine, Java reference, history, and renderer dependencies; keep its relative asset paths valid.

## Domain ownership

| Logical area | Current files |
|---|---|
| Shell/navigation | `src/workspace/workspace.js`, `src/workspace/workspace.css` |
| Curriculum/content | `content/curriculum.js`, `content/topic-taxonomy.js`, `content/concept-registry.js`, `content/chapter-1-lessons.js`, `content/remaining-book-lessons.js`, `content/practice-walkthroughs.js`, `content/problem-set-catalog.js`, `content/problem-set-java-examples.js`, `src/learning/book-renderer.js` |
| Visualizer/execution | `src/visualizer/visualizer.js`, `src/visualizer/array-visualizer.js`, `src/visualizer/array-visualizer.css`, `src/visualizer/execution-engine.js`, `src/visualizer/execution-history.js`, `src/visualizer/java-reference.js`, `src/visualizer/visualizer.css` |
| Experiments/templates | `src/experiments/experiment-store.js`, `src/experiments/workspace-experiments.js`, `src/experiments/experiment-workspace.css` |
| Challenges/progress | `src/learning/book-renderer.js`, `src/learning/challenge-engine.js`, `src/learning/learning-progress.js`, `src/learning/workspace-learning.js`, `src/learning/learning-workspace.css` |
| Cross-workspace services | `src/workspace/workspace-services.js`, `src/workspace/workspace-app.js`, `src/workspace/portable-data.js`, `src/workspace/workspace-app.css` |
| Theme/layout | `styles/base.css`, `styles/glass-theme.css`, `styles/bento-grid.css` |
| Lesson visualizations | `src/lesson-visualizations/lesson-visualizations.js`, `src/lesson-visualizations/lesson-visualizations.css` |
| Validation | `scripts/` |
| Product/technical records | `docs/`, root audit/restructure documents |

## Shared contracts to preserve during moves

- Curriculum section IDs are joins across curriculum, lesson content, challenges, and saved book progress.
- Browser globals are compatibility APIs between ordered classic scripts. Documented examples include `GrandLineWorkspace`, `GrandLineExperimentStore`, `GrandLineLearningProgress`, `GrandLineNotifications`, `GrandLineProfile`, and `GrandLineSettings`.
- Cross-domain custom events use the `grand-line:` prefix. Search `dispatchEvent` and `addEventListener` before moving an event producer or consumer.
- Persisted records use versioned `grandLineDSA.*.v1` keys and the legacy `grandLineDSA` book-progress key. Do not rename keys as a file-organization side effect.
- Existing validation scripts read source files by path and sometimes assert script order in `index.html`; update them with any future move.

## Migration rules

1. Move one logical area at a time and update the HTML loader, Node/CommonJS imports, tests, and documentation in the same change.
2. Preserve script order and stylesheet cascade order exactly until browser checks prove an intentional change is safe.
3. Keep data/content migration separate from runtime code migration.
4. Avoid compatibility shims that duplicate browser globals or initialize the same module twice.
5. Keep root-level `index.html`, `package.json`, and Vercel configuration in place for static hosting.
