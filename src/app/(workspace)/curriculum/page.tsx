import { ArrowRight, CodeXml, LogIn } from "lucide-react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { CurriculumBrowser } from "@/features/curriculum/curriculum-browser";
import { getLearningAnalytics } from "@/features/analytics/service";
import { getTopicProgressStatuses } from "@/features/progress/service";
import { getCurrentUserId } from "@/lib/current-user";
import { curriculumManifest, getLesson, getLessonHref, getPhaseShortTitle, describeRelatedLesson, getLessonsForTopic, getRelatedLessonsForTopic } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";

export const metadata = { title: "Curriculum · Grand Line DSA" };

type CurriculumLesson = ReturnType<typeof getLessonsForTopic>[number];

export default async function CurriculumPage() {
  const userId = await getCurrentUserId();
  const [progress, analytics] = userId ? await Promise.all([
    readOptionalLearningData(() => getTopicProgressStatuses(userId)),
    readOptionalLearningData(() => getLearningAnalytics(userId)),
  ]) : [null, null];
  const completedByTopic = new Map(analytics?.topics.map(({ id, completed }) => [id, completed]));
  const phases = curriculumManifest.domains.map(({ id, title, description }) => ({
    id,
    title,
    description,
    topics: curriculumManifest.topics.filter((topic) => topic.domainId === id).map((topic) => {
      const coreLessons = getLessonsForTopic(topic.id);
      const relatedLessons = getRelatedLessonsForTopic(topic.id);
      const lessonLink = ({ id, title }: CurriculumLesson) => ({ id, title, href: getLessonHref(id, topic.id) });

      return {
        id: topic.id,
        title: topic.title,
        status: progress?.[topic.id],
        coreLessonCount: coreLessons.length,
        completed: completedByTopic.get(topic.id),
        lessons: [
          ...coreLessons.map(lessonLink),
          ...relatedLessons.map((lesson) => ({ ...lessonLink(lesson), related: true, relatedLabel: describeRelatedLesson(lesson.id, topic.id).label })),
        ],
      };
    }),
  }));

  const percent = (part: number, whole: number) => whole > 0 ? Math.round((100 * part) / whole) : 0;
  const nextTopic = analytics?.topics.find(({ completed, lessonCount }) => completed > 0 && completed < lessonCount) ?? analytics?.topics.find(({ nextLessonId }) => nextLessonId);
  const nextLesson = nextTopic?.nextLessonId ? getLesson(nextTopic.nextLessonId) : null;

  return (
    <div className="page-stack page-wide curriculum-page">
      <header className="page-heading">
        <h1>Curriculum</h1>
        <p>Follow a structured path through DSA, with Java explanations and worked examples in every chapter. Each topic lists its core lessons first; related reading after them is optional.</p>
      </header>
      <div className="page-grid">
        <div className="page-main">
          <CurriculumBrowser phases={phases} />
        </div>
        <aside aria-label="Curriculum summary" className="page-rail">
          <section aria-labelledby="path-heading" className="card">
            <header className="card-header"><h2 id="path-heading">{analytics ? "Your progress" : "The path"}</h2></header>
            {analytics ? (
              <>
                <p className="big-figure">
                  <span className="big-number">{analytics.lessonsCompleted}<small>/{analytics.lessonsTotal}</small></span>
                  <span className="big-label">core lessons<br />completed</span>
                </p>
                <ul className="tile-list">
                  {curriculumManifest.domains.map((phase, index) => {
                    const topics = analytics.topics.filter(({ phaseId }) => phaseId === phase.id);
                    const done = topics.reduce((sum, topic) => sum + topic.completed, 0);
                    const total = topics.reduce((sum, topic) => sum + topic.lessonCount, 0);
                    return (
                      <li className="meter-tile" key={phase.id} style={{ "--lane": `var(--ch${index + 1})` } as CSSProperties}>
                        <p><a href={`#domain-${phase.id}`}>{getPhaseShortTitle(phase.id)}</a><span className="readout">{done}<small>/{total}</small></span></p>
                        <span aria-hidden="true" className="meter-bar"><span style={{ width: `${percent(done, total)}%` }} /></span>
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : (
              <>
                <dl className="meter-grid">
                  <div className="meter-tile"><dt>Phases</dt><dd className="big-number">{curriculumManifest.domains.length}</dd></div>
                  <div className="meter-tile"><dt>Topics</dt><dd className="big-number">{curriculumManifest.topics.length}</dd></div>
                  <div className="meter-tile"><dt>Lessons</dt><dd className="big-number">{curriculumManifest.lessons.length}</dd></div>
                </dl>
                <Link className="button-primary" href="/login?callbackUrl=%2Fcurriculum"><LogIn aria-hidden="true" size={16} /> Sign in to save progress</Link>
              </>
            )}
          </section>
          {nextTopic && nextLesson && (
            <section aria-labelledby="continue-heading" className="card">
              <header className="card-header"><h2 id="continue-heading">Continue</h2></header>
              <Link className="tile" href={getLessonHref(nextLesson.id, nextTopic.id)}>
                <span className="tile-copy"><small>{nextTopic.title}</small><strong>{nextLesson.title}</strong></span>
                <span aria-hidden="true" className="tile-icon"><ArrowRight size={16} /></span>
              </Link>
            </section>
          )}
          <section aria-labelledby="lab-heading" className="card">
            <header className="card-header">
              <div><h2 id="lab-heading">Java Lab</h2><p>Run any lesson’s code and watch each step.</p></div>
              <Link aria-label="Open the Java Lab" className="round-button" href="/visualizer"><CodeXml aria-hidden="true" size={16} /></Link>
            </header>
          </section>
        </aside>
      </div>
    </div>
  );
}
