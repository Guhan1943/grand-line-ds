# Grand Line DSA

Grand Line DSA is a Java-focused Data Structures and Algorithms learning workspace.

## Learning experience

- Topic-first curriculum organised by DSA domain.
- Structured lessons with Java examples, walkthroughs, traces, and practice.
- Interactive data-structure and algorithm visualizers.
- Experiments and reusable templates for exploring operations.
- Coding challenges with hints, feedback, and mastery tracking.
- Learning progress, global search, learner settings, and portable backups.

## Project map

The app is a static browser workspace. `index.html` defines the pages and loads classic scripts in a required order; domain logic and content are grouped under `src/`, `content/`, and `styles/`. See [the source map](docs/source-map.md) for module ownership, runtime dependencies, and contracts to preserve when organizing files. The [project review and organization plan](PROJECT_REVIEW_AND_ORGANIZATION_PLAN.md) tracks the reviewed menus, known UX follow-ups, and safe migration sequence.

## Run locally

Install dependencies and start the Vercel development server:

```bash
npm install
npm run dev
```

## Validation

Run the project checks:

```bash
npm test
```

## Production

[Open Grand Line DSA](https://grand-line-dsa.vercel.app/)

The application is deployed on Vercel from the `main` branch.
