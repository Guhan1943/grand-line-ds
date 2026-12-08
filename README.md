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

## Migration status

The production experience remains the existing static workspace in `index.html` while the Next.js application is built incrementally. The App Router foundation currently lives in `src/app/`; it is not yet a replacement for the production learning flows. Keep the two entry points intact until the curriculum and learner workflows have migrated and passed parity checks.

The new application uses Next.js App Router, strict TypeScript, Tailwind CSS, shadcn/ui-compatible components, and Lucide icons. Phase 3 adds MDX lesson files, a curriculum manifest, and the Prisma/PostgreSQL schema. `DATABASE_URL` is the pooled runtime connection; `DIRECT_URL` is optional and intended for Prisma CLI operations. No database credentials are committed.

The lesson exporter preserves the legacy curriculum IDs and lesson HTML, Java examples, and traces:

```bash
npm run content:export
npm run db:generate
npm run db:validate
```

`npm run db:seed` upserts curriculum content and taxonomy. It requires a configured database. Review the schema before creating migrations; production builds validate the Neon target, apply pending migrations through `DIRECT_URL`, seed the curriculum through `DATABASE_URL`, and verify the resulting records before deployment can finish. This setup runs only for Vercel Production builds, never local or Preview builds. Migration and seed failures fail the deployment.

## Run locally

Install dependencies and start the Next.js foundation:

```bash
npm install
npm run dev
```

The previous Vercel development command is retained as `npm run dev:legacy` during the transition.

## Validation

Run the project checks:

```bash
npm test
```

## Production

[Open Grand Line DSA](https://grand-line-dsa.vercel.app/)

The application is deployed on Vercel from the `main` branch.
