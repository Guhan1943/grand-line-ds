import { practiceChallenges } from "@/features/challenges/catalog";
import { ArrowRight, CircleHelp, Maximize2 } from "lucide-react";
import type { CSSProperties } from "react";
import { getLearningAnalytics } from "@/features/analytics/service";
import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculumManifest, getLessonHref, getLessonsForTopic, describeRelatedLesson, getPracticeLessonsForTopic, getRelatedLessonsForTopic, getTopic } from "@/lib/curriculum";
import { TopicPractice } from "@/features/curriculum/topic-practice";
import { getCurrentUserId } from "@/lib/current-user";
import { getTopicLearningState } from "@/features/progress/service";
import { TopicLearningControls } from "@/features/progress/topic-learning-controls";
import { TopicNoteEditor } from "@/features/progress/topic-note-editor";
import { getQuizzesForTopic } from "@/features/quizzes/service";
import { readOptionalLearningData } from "@/lib/prisma";

type TopicPageProps = { params: Promise<{ topicId: string }> };

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return curriculumManifest.topics.map((topic) => ({ topicId: topic.id }));
}

export async function generateMetadata({ params }: TopicPageProps) {
  const { topicId } = await params;
  const topic = getTopic(topicId);
  return { title: topic ? `${topic.title} · Grand Line DSA` : "Topic · Grand Line DSA" };
}

type TopicLesson = ReturnType<typeof getLessonsForTopic>[number];

function TopicLessonRows({ lessons, topicId, related = false }: { lessons: TopicLesson[]; topicId: string; related?: boolean }) {
  return lessons.map((lesson) => (
    <li key={lesson.id}>
      <Link className="lesson-row" href={getLessonHref(lesson.id, topicId)}>
        <span className="lesson-row-id">{lesson.id}</span>
        <span className="lesson-row-copy">
          <strong>{lesson.title}</strong>
          <small>{related ? `${describeRelatedLesson(lesson.id, topicId).label} · ` : ""}From Chapter {lesson.chapterNumber} · {lesson.chapterTitle}</small>
        </span>
        <ArrowRight aria-hidden="true" size={17} />
      </Link>
    </li>
  ));
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { topicId } = await params;
  const topic = getTopic(topicId);
  if (!topic) notFound();

  const domain = curriculumManifest.domains.find((item) => item.id === topic.domainId);
  const coreLessons = getLessonsForTopic(topicId);
  const practiceLessons = getPracticeLessonsForTopic(topicId);
  const challenges = practiceChallenges.filter((challenge) => challenge.topicId === topicId);
  const relatedLessons = getRelatedLessonsForTopic(topicId).filter((lesson) => !topic.practiceLessonIds?.includes(lesson.id));
  const [quizzes, userId] = await Promise.all([
    readOptionalLearningData(() => getQuizzesForTopic(topicId)),
    getCurrentUserId(),
  ]);
  const [learningState, analytics] = userId ? await Promise.all([
    readOptionalLearningData(() => getTopicLearningState(userId, topicId)),
    readOptionalLearningData(() => getLearningAnalytics(userId)),
  ]) : [null, null];
  const stats = analytics?.topics.find(({ id }) => id === topicId);
  const phaseIndex = curriculumManifest.domains.findIndex(({ id }) => id === topic.domainId);
  const percent = (part: number, whole: number) => whole > 0 ? Math.round((100 * part) / whole) : 0;
  const nextLessonHref = stats?.nextLessonId ? getLessonHref(stats.nextLessonId, topicId) : coreLessons[0] ? getLessonHref(coreLessons[0].id, topicId) : null;

  return (
    <div className="page-stack page-wide" style={{ "--lane": `var(--ch${phaseIndex + 1})` } as CSSProperties}>
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/curriculum">Curriculum</Link><span aria-hidden="true">/</span>{domain ? <Link href={`/curriculum#domain-${domain.id}`}>{domain.title}</Link> : <span>Learning topic</span>}<span aria-hidden="true">/</span><span>{topic.title}</span>
      </nav>
      <header className="page-heading">
        <h1>{topic.title}</h1>
        <p className="topic-path-note">Core lessons are the path for this topic. They count toward your progress, the knowledge check and mastery. Related reading is extra: an optional deep dive, or a lesson that is taught in another topic and connects to this one.</p>
      </header>
      <div className="page-grid">
        <div className="page-main">
          <section className="card" aria-labelledby="core-lessons-heading">
            <header className="card-header">
              <div><h2 id="core-lessons-heading">Core lessons</h2><p>{coreLessons.length} {coreLessons.length === 1 ? "lesson" : "lessons"} in order</p></div>
              {nextLessonHref && <Link className="pill-button" href={nextLessonHref}>{stats?.completed ? "Continue" : "Start"} <ArrowRight aria-hidden="true" size={14} /></Link>}
            </header>
            <ol className="lesson-list" role="list">
              <TopicLessonRows lessons={coreLessons} topicId={topicId} />
            </ol>
          </section>
          <TopicPractice lessons={practiceLessons} topicId={topicId} />
          {challenges.length > 0 && (
            <section className="card" aria-labelledby="topic-challenges-heading">
              <header className="card-header">
                <div><h2 id="topic-challenges-heading">Coding challenges</h2><p>Write Java against real tests.</p></div>
                <Link aria-label="All practice challenges" className="round-button" href="/practice"><Maximize2 aria-hidden="true" size={16} /></Link>
              </header>
              <ul className="lesson-list">
                {challenges.map((challenge) => (
                  <li key={challenge.id}>
                    <Link className="lesson-row" href={`/practice/${challenge.id}`}>
                      <span className="lesson-row-copy"><strong>{challenge.title}</strong><small>{challenge.difficulty} · {challenge.pattern}</small></span>
                      <ArrowRight aria-hidden="true" size={17} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {relatedLessons.length > 0 && (
            <section className="card" aria-labelledby="related-reading-heading">
              <header className="card-header">
                <div><h2 id="related-reading-heading">Related reading</h2><p>You can skip these without missing anything the knowledge check covers. Each is marked as an optional deep dive or as a core lesson of another topic.</p></div>
              </header>
              <ul className="lesson-list" role="list">
                <TopicLessonRows lessons={relatedLessons} topicId={topicId} related />
              </ul>
            </section>
          )}
        </div>

        <aside aria-label="Topic progress" className="page-rail">
          <section aria-labelledby="topic-progress-heading" className="card">
            <header className="card-header">
              <h2 id="topic-progress-heading">Progress</h2>
              {stats && <span className="soft-tag" data-tone={stats.mastery === "Mastered" ? "ok" : stats.completed ? "key" : undefined}>{stats.mastery}</span>}
            </header>
            <p className="big-figure">
              <span className="big-number">{stats?.completed ?? 0}<small>/{coreLessons.length}</small></span>
              <span className="big-label">core lessons<br />completed</span>
            </p>
            {stats && (
              <div className="tile-list">
                <div className="meter-tile">
                  <p><span>Core lessons</span><span className="readout">{stats.completed}<small>/{stats.lessonCount}</small></span></p>
                  <span aria-hidden="true" className="meter-bar"><span style={{ width: `${percent(stats.completed, stats.lessonCount)}%` }} /></span>
                </div>
                {stats.challenges > 0 && (
                  <div className="meter-tile">
                    <p><span>Challenges</span><span className="readout">{stats.masteredChallenges}<small>/{stats.challenges}</small></span></p>
                    <span aria-hidden="true" className="meter-bar"><span style={{ width: `${percent(stats.masteredChallenges, stats.challenges)}%` }} /></span>
                  </div>
                )}
              </div>
            )}
            {!userId && <p className="card-note"><Link className="text-link" href={`/login?callbackUrl=${encodeURIComponent("/topics/" + topicId)}`}>Sign in</Link> to track progress on this topic.</p>}
          </section>

          {quizzes && quizzes.length > 0 && (
            <section className="card" aria-labelledby="topic-quiz-heading">
              <header className="card-header">
                <div><h2 id="topic-quiz-heading">Knowledge check</h2><p>{userId ? stats?.quiz === "Passed" ? "Passed. Retake it any time." : "Score 80% or more to count toward mastery." : "Sign in to take a knowledge check and save your score."}</p></div>
              </header>
              <ul className="tile-list">
                {quizzes.map((quiz) => (
                  <li key={quiz.id}>
                    <Link className="tile" href={`/quizzes/${quiz.id}`}>
                      <span aria-hidden="true" className="tile-icon"><CircleHelp size={16} /></span>
                      <span className="tile-copy"><strong>{quiz.title}</strong><small>{quiz.questionCount} questions</small></span>
                      <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {quizzes === null && <p className="card card-note">Knowledge checks are temporarily unavailable.</p>}

          {userId && !learningState ? (
            <p className="card card-note">Progress, bookmarks, and notes are temporarily unavailable.</p>
          ) : (
            <div className="card topic-controls-card">
              <TopicLearningControls
                initialBookmarked={learningState?.isBookmarked ?? false}
                initialStatus={learningState?.status ?? null}
                signedIn={Boolean(userId)}
                topicId={topicId}
              />
            </div>
          )}
          {userId && learningState && (
            <div className="card">
              <TopicNoteEditor key={`${userId}:${topicId}`} userId={userId} initialContent={learningState.note} topicId={topicId} />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
