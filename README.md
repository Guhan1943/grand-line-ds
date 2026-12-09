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

The legacy browser workspace lives in `index.html` and loads classic scripts in a required order. Domain logic and content are grouped under `src/`, `content/`, and `styles/`. See [the source map](docs/source-map.md) for module ownership, runtime dependencies, and contracts to preserve when organizing files. The [project review and organization plan](PROJECT_REVIEW_AND_ORGANIZATION_PLAN.md) tracks the reviewed menus, known UX follow-ups, and safe migration sequence.

## Migration status

The public learning experience uses the Next.js App Router in `src/app/`. `/curriculum` lists the domains and `/learn/[lessonId]` renders the exported MDX. The legacy static workspace remains available in `index.html`.

The application uses Next.js App Router, strict TypeScript, Tailwind CSS, shadcn/ui-compatible components, and Lucide icons. Curriculum content is exported into MDX and a manifest; PostgreSQL stores learner data through Prisma. `DATABASE_URL` is the pooled runtime connection; `DIRECT_URL` is optional and intended for Prisma CLI operations. No database credentials are committed.

The lesson exporter preserves legacy lesson IDs, HTML, Java, traces, practice catalogs, and topic entry points.

```bash
npm run content:export
npm run db:generate
npm run db:validate
```

`npm run db:seed` upserts curriculum content and taxonomy. It requires a configured database. Review the schema before creating migrations; production builds validate the Neon target, apply pending migrations through `DIRECT_URL`, seed the curriculum through `DATABASE_URL`, and verify the resulting records before deployment can finish. This setup runs only for Vercel Production builds, never local or Preview builds. Migration and seed failures fail the deployment.

## Run locally

Install dependencies and set `DATABASE_URL` and `AUTH_SECRET` in a local `.env`. Use a PostgreSQL database you own on the development machine, for example `postgresql://USER:PASSWORD@127.0.0.1:5432/grand_line_dsa`. Generate a local auth secret with `openssl rand -base64 32`.

```bash
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

The migration command applies the checked-in migrations to the configured database. Set `DIRECT_URL` only if the migration connection differs from `DATABASE_URL`.

The previous Vercel development command is retained as `npm run dev:legacy` during the transition.

### Java lab

With Docker running, build the local Java runner from the project root.

```sh
docker build -t grand-line-java-lab:local tools/java-lab
```

Open `/visualizer` in the Next.js dev app or run the example embedded in any lesson. The lab runs a single Java source file with a `public static void main(String[] args)` entry point and records up to 160 executed steps. Each snapshot shows values immediately before the highlighted line. Runs use a short-lived Docker container with networking disabled and resource limits.

To exercise the runner against the local app on port 3001, run `node --import tsx scripts/test-java-lab.mts http://localhost:3001`. Run `node --import tsx scripts/test-lesson-java-labs.mts http://localhost:3001` to compile and trace every lesson example. Append lesson IDs to test individual examples. Self-hosted production servers using Docker require `JAVA_LAB_ENABLED=1` and the local image.

On Vercel, the deploy workflow publishes the Java 21 image to the project's container registry and passes its tag as `JAVA_LAB_SANDBOX_IMAGE`. The Node.js route uses the project's Vercel OIDC credentials to start a fresh Sandbox per signed-in run. Each sandbox has outbound networking disabled and is discarded after the run. To deploy a preview with the runner, dispatch the Vercel workflow for your branch. Set `JAVA_LAB_ENABLED=0` and redeploy to disable hosted executions.

## Validation

Run the project checks:

```bash
npm test
node --import tsx scripts/test-curriculum-audit.ts
node scripts/smoke-curriculum.mjs http://localhost:3000
```

Run the smoke script against a running app to check every lesson and topic route. The [curriculum audit](docs/curriculum-audit-implementation.md) records the source checks and lesson changes.

## Production

[Open Grand Line DSA](https://grand-line-dsa.vercel.app/)

The application is deployed on Vercel from the `main` branch.
