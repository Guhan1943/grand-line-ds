import { Compass, Layers3, Route } from "lucide-react";

const migrationPillars = [
  {
    icon: Layers3,
    title: "Keep the curriculum intact",
    description: "Preserve the existing chapters, lesson order, Java examples, and visual learning material.",
  },
  {
    icon: Route,
    title: "Move one learning flow at a time",
    description: "Build the new application in small, verifiable steps while the current workspace remains available.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-svh px-5 py-12 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex items-center gap-3 text-sm font-semibold tracking-wide text-[var(--accent-gold)]">
          <Compass aria-hidden="true" className="size-5" />
          <span>THE ALGORITHM NAVIGATOR</span>
        </div>

        <section className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-teal)]">
            Migration foundation
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-6xl">
            A clearer path through data structures and algorithms.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Grand Line DSA is moving to a full-stack learning platform. The foundation is in place; curriculum and learner features will move over incrementally.
          </p>
        </section>

        <section aria-label="Migration principles" className="mt-14 grid gap-4 sm:grid-cols-2">
          {migrationPillars.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <Icon aria-hidden="true" className="mb-5 size-5 text-[var(--accent-teal)]" />
              <h2 className="text-lg font-semibold text-[var(--foreground)]">{title}</h2>
              <p className="mt-2 leading-7 text-[var(--muted)]">{description}</p>
            </article>
          ))}
        </section>

        <p className="mt-10 border-t border-[var(--border)] pt-5 text-sm text-[var(--muted)]">
          Phase 2 · App Router, strict TypeScript, Tailwind CSS, and shared UI foundations
        </p>
      </div>
    </main>
  );
}
