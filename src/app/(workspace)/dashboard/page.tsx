import { ArrowRight, BookOpenText } from "lucide-react";
import Link from "next/link";
import { curriculumManifest } from "@/lib/curriculum";

export const metadata = { title: "Dashboard · Grand Line DSA" };

export default function DashboardPage() {
  const firstLesson = curriculumManifest.lessons[0];

  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="page-context">Your study space</p>
        <h1>Dashboard</h1>
        <p>Pick up a lesson or find the next topic to study.</p>
      </header>

      <section aria-labelledby="start-heading" className="start-panel">
        <div className="start-panel-icon"><BookOpenText aria-hidden="true" size={22} /></div>
        <div className="start-panel-copy">
          <h2 id="start-heading">Ready to learn?</h2>
          <p>Your learning dashboard will show saved progress when learner accounts are connected. For now, your complete curriculum is ready to explore.</p>
          <div className="inline-actions">
            <Link className="button-primary" href={`/learn/${firstLesson.id}`}>
              Start with {firstLesson.title}<ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link className="button-secondary" href="/curriculum">Browse curriculum</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="curriculum-at-a-glance" className="text-section">
        <h2 id="curriculum-at-a-glance">Your learning path</h2>
        <p>{curriculumManifest.domains.length} learning phases organize {curriculumManifest.topics.length} topics and {curriculumManifest.lessons.length} lessons, from programming foundations to complexity theory.</p>
        <Link className="text-link" href="/curriculum">View all topics <ArrowRight aria-hidden="true" size={15} /></Link>
      </section>
    </div>
  );
}
