import { ArrowRight, CircleHelp } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculumManifest, getLessonsForTopic, getTopic } from "@/lib/curriculum";
import { getCurrentUserId } from "@/lib/current-user";
import { getTopicLearningState } from "@/features/progress/service";
import { TopicLearningControls } from "@/features/progress/topic-learning-controls";
import { TopicNoteEditor } from "@/features/progress/topic-note-editor";
import { getQuizzesForTopic } from "@/features/quizzes/service";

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

export default async function TopicPage({ params }: TopicPageProps) {
  const { topicId } = await params;
  const topic = getTopic(topicId);
  if (!topic) notFound();

  const domain = curriculumManifest.domains.find((item) => item.id === topic.domainId);
  const lessons = getLessonsForTopic(topicId);
  const quizzes = await getQuizzesForTopic(topicId);
  const userId = await getCurrentUserId();
  const learningState = userId ? await getTopicLearningState(userId, topicId) : null;

  return (
    <div className="page-stack">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/curriculum">Curriculum</Link><span aria-hidden="true">/</span><span>{topic.title}</span>
      </nav>
      <header className="page-heading">
        <p className="page-context">{domain?.title ?? "Learning topic"}</p>
        <h1>{topic.title}</h1>
        <p>{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"} in this topic, arranged in the source curriculum order.</p>
      </header>
      <TopicLearningControls
        initialBookmarked={learningState?.isBookmarked ?? false}
        initialStatus={learningState?.status ?? null}
        signedIn={Boolean(userId)}
        topicId={topicId}
      />
      {userId && <TopicNoteEditor initialContent={learningState?.note ?? ""} topicId={topicId} />}
      <ol className="lesson-list">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <Link className="lesson-row" href={`/learn/${lesson.id}`}>
              <span className="lesson-row-id">{lesson.id}</span>
              <span className="lesson-row-copy"><strong>{lesson.title}</strong><small>Chapter {lesson.chapterNumber} · {lesson.chapterTitle}</small></span>
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </li>
        ))}
      </ol>
      {quizzes.length > 0 && <section className="topic-knowledge-checks" aria-labelledby="topic-quiz-heading">
        <div><p className="page-context">Practice</p><h2 id="topic-quiz-heading">Knowledge checks</h2><p>See what you remember before moving to the next topic.</p></div>
        <ul>{quizzes.map((quiz) => <li key={quiz.id}><Link href={`/quizzes/${quiz.id}`}><span><CircleHelp aria-hidden="true" size={17} /><strong>{quiz.title}</strong><small>{quiz.questionCount} questions</small></span><ArrowRight aria-hidden="true" size={17} /></Link></li>)}</ul>
      </section>}
    </div>
  );
}
