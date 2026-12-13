import { practiceChallenges } from "@/features/challenges/catalog";
import { ArrowRight, CircleHelp } from "lucide-react";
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
  const learningState = userId ? await readOptionalLearningData(() => getTopicLearningState(userId, topicId)) : null;

  return (
    <div className="page-stack reading-stack">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/curriculum">Curriculum</Link><span aria-hidden="true">/</span>{domain ? <Link href={`/curriculum#domain-${domain.id}`}>{domain.title}</Link> : <span>Learning topic</span>}<span aria-hidden="true">/</span><span>{topic.title}</span>
      </nav>
      <header className="page-heading">
        <h1>{topic.title}</h1>
        <p>{coreLessons.length} {coreLessons.length === 1 ? "core lesson" : "core lessons"}</p>
        <p className="topic-path-note">Core lessons are the path for this topic. They count toward your progress, the knowledge check and mastery. Related reading is extra: an optional deep dive, or a lesson that is taught in another topic and connects to this one.</p>
      </header>
      <section className="topic-lesson-section" aria-labelledby="core-lessons-heading">
        <h2 id="core-lessons-heading">Core lessons</h2>
        <ol className="lesson-list" role="list">
          <TopicLessonRows lessons={coreLessons} topicId={topicId} />
        </ol>
      </section>
      <TopicPractice lessons={practiceLessons} topicId={topicId} />
      {challenges.length > 0 && (
        <section className="topic-lesson-section" aria-labelledby="topic-challenges-heading">
          <h2 id="topic-challenges-heading">Coding challenges</h2>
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

      {quizzes && quizzes.length > 0 && <section className="topic-knowledge-checks" aria-labelledby="topic-quiz-heading">
        <div><h2 id="topic-quiz-heading">Knowledge checks</h2><p>{userId ? "See what you remember before moving to the next topic." : "Sign in to take a knowledge check and save your score."}</p></div>
        <ul>{quizzes.map((quiz) => <li key={quiz.id}><Link href={`/quizzes/${quiz.id}`}><span><CircleHelp aria-hidden="true" size={17} /><strong>{quiz.title}</strong><small>{quiz.questionCount} questions</small></span><ArrowRight aria-hidden="true" size={17} /></Link></li>)}</ul>
      </section>}
      {quizzes === null && <p className="student-feature-prompt">Knowledge checks are temporarily unavailable.</p>}
      {relatedLessons.length > 0 && (
        <section className="topic-lesson-section" aria-labelledby="related-reading-heading">
          <h2 id="related-reading-heading">Related reading</h2>
          <p className="student-feature-prompt">You can skip these without missing anything the knowledge check covers. Each is marked as an optional deep dive or as a core lesson of another topic.</p>
          <ul className="lesson-list" role="list">
            <TopicLessonRows lessons={relatedLessons} topicId={topicId} related />
          </ul>
        </section>
      )}
      {userId && !learningState ? (
        <p className="student-feature-prompt">Progress, bookmarks, and notes are temporarily unavailable.</p>
      ) : (
        <TopicLearningControls
          initialBookmarked={learningState?.isBookmarked ?? false}
          initialStatus={learningState?.status ?? null}
          signedIn={Boolean(userId)}
          topicId={topicId}
        />
      )}
      {userId && learningState && <TopicNoteEditor key={`${userId}:${topicId}`} userId={userId} initialContent={learningState.note} topicId={topicId} />}
    </div>
  );
}
