import { ArrowRight, BookOpenText } from "lucide-react";
import Link from "next/link";
import { curriculumManifest } from "@/lib/curriculum";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { getDashboardLearningData } from "@/features/progress/service";

export const metadata = { title: "Dashboard · Grand Line DSA" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=%2Fdashboard");
  if (!session.user.id) redirect("/login?callbackUrl=%2Fdashboard");
  const learning = await getDashboardLearningData(session.user.id);
  const firstLesson = curriculumManifest.lessons[0];
  const resumeLesson = learning.resume;
  const progressPercent = learning.topicCount ? Math.round(learning.completedTopicCount / learning.topicCount * 100) : 0;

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
          <p>{resumeLesson ? "Your latest lesson is ready when you are." : "Start a lesson and your place will be saved here."} You can mark topics as studied and keep notes along the way.</p>
          <div className="inline-actions">
            <Link className="button-primary" href={`/learn/${resumeLesson?.id ?? firstLesson.id}`}>
              {resumeLesson ? `Resume ${resumeLesson.title}` : `Start with ${firstLesson.title}`}<ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link className="button-secondary" href="/curriculum">Browse curriculum</Link>
          </div>
        </div>
      </section>

      <section aria-label="Learning progress" className="student-stats">
        <article><strong>{learning.completedTopicCount} / {learning.topicCount}</strong><span>topics studied</span><div aria-label={`${progressPercent}% of topics studied`} className="progress-track"><span style={{ width: `${progressPercent}%` }} /></div></article>
        <Link href="/bookmarks"><strong>{learning.bookmarkCount}</strong><span>bookmarked topics</span><small>View bookmarks <ArrowRight aria-hidden="true" size={14} /></small></Link>
        <Link href="/notes"><strong>{learning.noteCount}</strong><span>personal notes</span><small>Open notes <ArrowRight aria-hidden="true" size={14} /></small></Link>
      </section>

      {learning.recentTopics.length > 0 && <section aria-labelledby="recent-learning-heading" className="text-section">
        <h2 id="recent-learning-heading">Pick up where you left off</h2>
        <ol className="lesson-list">
          {learning.recentTopics.map((item) => <li key={item.topicId}>
            <Link className="lesson-row" href={item.lessonId ? `/learn/${item.lessonId}` : `/topics/${item.topicId}`}>
              <span className="lesson-row-copy"><strong>{item.title}</strong><small>{item.status === "STUDIED" || item.status === "MASTERED" ? "Studied" : "In progress"} · {new Date(item.lastViewedAt).toLocaleDateString()}</small></span>
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </li>)}
        </ol>
      </section>}

      <section aria-labelledby="curriculum-at-a-glance" className="text-section">
        <h2 id="curriculum-at-a-glance">Your learning path</h2>
        <p>{curriculumManifest.domains.length} learning phases organize {curriculumManifest.topics.length} topics and {curriculumManifest.lessons.length} lessons, from programming foundations to complexity theory. {learning.inProgressTopicCount} {learning.inProgressTopicCount === 1 ? "topic is" : "topics are"} in progress.</p>
        <Link className="text-link" href="/curriculum">View all topics <ArrowRight aria-hidden="true" size={15} /></Link>
      </section>
      <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
        <button className="button-secondary" type="submit">Sign out</button>
      </form>
    </div>
  );
}
