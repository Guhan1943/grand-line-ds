import { ArrowRight, BookOpenText } from "lucide-react";
import Link from "next/link";
import { curriculumManifest } from "@/lib/curriculum";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export const metadata = { title: "Dashboard · Grand Line DSA" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=%2Fdashboard");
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
          <h2 id="start-heading">Ready to learn{session.user.name ? `, ${session.user.name}` : ""}?</h2>
          <p>Your saved progress will appear here as progress tracking becomes available. For now, your complete curriculum is ready to explore.</p>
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
      <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
        <button className="button-secondary" type="submit">Sign out</button>
      </form>
    </div>
  );
}
