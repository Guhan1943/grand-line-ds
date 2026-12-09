import { ArrowRight, BookOpenText } from "lucide-react";
import Link from "next/link";
import { curriculumManifest, getLessonHref } from "@/lib/curriculum";
import { auth } from "@/auth";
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
    <div className="page-stack dashboard-layout">
      <header className="page-heading">
        <h1>Dashboard</h1>
        <p>Pick up a lesson or find the next topic to study.</p>
      </header>

      <section aria-labelledby="start-heading" className="start-panel">
        <div className="start-panel-icon"><BookOpenText aria-hidden="true" size={22} /></div>
        <div className="start-panel-copy">
          <h2 id="start-heading">{resumeLesson ? "Continue learning" : `Ready to learn${session.user.name ? `, ${session.user.name}` : ""}?`}</h2>
          <p>{resumeLesson ? "Pick up from the lesson you last opened." : "Start your first lesson. We’ll save your place as you go."}</p>
          <div className="inline-actions">
            <Link className="button-primary" href={getLessonHref(resumeLesson?.id ?? firstLesson.id, resumeLesson?.topicId)}>
              {resumeLesson ? `Resume ${resumeLesson.title}` : `Start with ${firstLesson.title}`}<ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link className="button-secondary" href="/curriculum">Browse curriculum</Link>
          </div>
        </div>
      </section>

      <section aria-label="Learning progress" className="student-stats">
        <article>
          <strong>{learning.completedTopicCount} / {learning.topicCount}</strong>
          <span>topics studied</span>
          <div aria-label="Topics studied" aria-valuenow={progressPercent} aria-valuetext={`${learning.completedTopicCount} of ${learning.topicCount} topics studied`} className="progress-track" role="progressbar">
            <span style={{ width: `${progressPercent}%` }} />
          </div>
          {learning.inProgressTopicCount > 0 && <span>{learning.inProgressTopicCount} {learning.inProgressTopicCount === 1 ? "topic" : "topics"} in progress</span>}
        </article>
        <Link href="/bookmarks"><strong>{learning.bookmarkCount}</strong><span>bookmarked topics</span><small>View bookmarks <ArrowRight aria-hidden="true" size={14} /></small></Link>
        <Link href="/notes"><strong>{learning.noteCount}</strong><span>personal notes</span><small>Open notes <ArrowRight aria-hidden="true" size={14} /></small></Link>
      </section>

      {learning.recentTopics.length > 0 && <section aria-labelledby="recent-learning-heading" className="text-section dashboard-recent">
        <h2 id="recent-learning-heading">Recent topics</h2>
        <ol className="lesson-list">
          {learning.recentTopics.map((item) => <li key={item.topicId}>
            <Link className="lesson-row" href={item.lessonId ? getLessonHref(item.lessonId, item.topicId) : `/topics/${item.topicId}`}>
              <span className="lesson-row-copy"><strong>{item.title}</strong><small>{item.status === "STUDIED" || item.status === "MASTERED" ? "Studied" : "In progress"} · {new Date(item.lastViewedAt).toLocaleDateString()}</small></span>
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </li>)}
        </ol>
      </section>}

    </div>
  );
}
