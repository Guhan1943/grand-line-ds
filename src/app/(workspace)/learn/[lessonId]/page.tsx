import { ArrowLeft, ArrowRight, CircleHelp } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculumManifest, getLesson, getLessonHref, getLessonsForTopic, getLessonTopicId, getNextTopic, getTopic } from "@/lib/curriculum";
import { lessonContentModules } from "@/lib/lesson-content.generated";
import { LessonNotes } from "@/features/curriculum/lesson-notes";
import { LessonTableOfContents } from "@/features/curriculum/lesson-toc";
import { JavaLab } from "@/features/java-lab/java-lab";
import { getLessonJavaExample } from "@/features/java-lab/lesson-example";
import { RecordLessonView } from "@/features/progress/record-lesson-view";
import { getTopicNote, getTopicProgressStatus } from "@/features/progress/service";
import { TopicLearningControls } from "@/features/progress/topic-learning-controls";
import { TopicNoteEditor } from "@/features/progress/topic-note-editor";
import { getQuizzesForTopic } from "@/features/quizzes/service";
import { getCurrentUserId } from "@/lib/current-user";
import { readOptionalLearningData } from "@/lib/prisma";

type LessonPageProps = {
  params: Promise<{ lessonId: string }>;
  searchParams: Promise<{ topic?: string | string[] }>;
};

export async function generateStaticParams() {
  return curriculumManifest.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export async function generateMetadata({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = getLesson(lessonId);
  return { title: lesson ? `${lesson.title} · Grand Line DSA` : "Lesson · Grand Line DSA" };
}

export default async function LessonPage({ params, searchParams }: LessonPageProps) {
  const [{ lessonId }, { topic: requestedTopic }] = await Promise.all([params, searchParams]);
  const lesson = getLesson(lessonId);
  const Content = lessonContentModules[lessonId];
  if (!lesson || !Content) notFound();

  const topicId = typeof requestedTopic === "string" && lesson.topicIds.includes(requestedTopic)
    ? requestedTopic
    : getLessonTopicId(lesson.id) ?? lesson.topicIds[0];
  const topic = getTopic(topicId);
  const coreLessons = topic ? getLessonsForTopic(topic.id) : [];
  const lessonIndex = coreLessons.findIndex((item) => item.id === lesson.id);
  const isCoreLesson = lessonIndex !== -1;
  const previous = isCoreLesson ? coreLessons[lessonIndex - 1] : undefined;
  const next = isCoreLesson ? coreLessons[lessonIndex + 1] : undefined;
  const finishesTopic = isCoreLesson && !next;

  const [userId, quizzes] = await Promise.all([
    getCurrentUserId(),
    finishesTopic ? readOptionalLearningData(() => getQuizzesForTopic(topicId)) : null,
  ]);
  const [progress, note] = await Promise.all([
    finishesTopic && userId ? readOptionalLearningData(() => getTopicProgressStatus(userId, topicId)) : null,
    topic && userId ? readOptionalLearningData(() => getTopicNote(userId, topicId)) : null,
  ]);
  const nextTopic = finishesTopic ? getNextTopic(topicId) : undefined;
  const nextLessonHref = next ? getLessonHref(next.id, topicId) : null;
  const nextTopicHref = nextTopic ? `/topics/${nextTopic.id}` : "/curriculum";
  const nextCheck = quizzes?.[0];
  const javaExample = getLessonJavaExample(lesson.id);

  return (
    <article className="lesson-layout" data-java-lab={javaExample ? "true" : undefined}>
      {userId && isCoreLesson && <RecordLessonView lessonId={lesson.id} topicId={topicId} />}
      <header className="lesson-heading">
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          <Link href="/curriculum">Curriculum</Link>
          {topic && <><span aria-hidden="true">/</span><Link href={`/topics/${topic.id}`}>{topic.title}</Link></>}
        </nav>
        <h1>{lesson.title}</h1>
        <p className="lesson-meta">
          {isCoreLesson ? `Lesson ${lessonIndex + 1} of ${coreLessons.length}` : "Related reading"}
          <span aria-hidden="true">·</span>
          <span>Chapter {lesson.chapterNumber}: {lesson.chapterTitle}</span>
        </p>
      </header>

      <aside aria-label="Lesson outline" className="lesson-sidebar">
        {coreLessons.length > 1 && (
          <details className="lesson-topic-nav">
            <summary>Core lessons</summary>
            <ol>
              {coreLessons.map((topicLesson) => (
                <li key={topicLesson.id}>
                  <Link aria-current={topicLesson.id === lesson.id ? "page" : undefined} href={getLessonHref(topicLesson.id, topicId)}>
                    <span>{topicLesson.id}</span>{topicLesson.title}
                  </Link>
                </li>
              ))}
            </ol>
          </details>
        )}
        <LessonTableOfContents key={lesson.id} />
      </aside>

      {topic && (
        <div className="lesson-rail">
          <LessonNotes key={`${userId ?? "guest"}:${topicId}`} topicTitle={topic.title}>
            {userId && note && <TopicNoteEditor userId={userId} topicId={topicId} initialContent={note.content} />}
            {userId && !note && <p className="student-feature-prompt">Notes are temporarily unavailable. Reload the lesson to try again.</p>}
            {!userId && (
              <p className="student-feature-prompt">
                <Link href={`/login?callbackUrl=${encodeURIComponent(getLessonHref(lesson.id, topicId))}`}>Sign in</Link> to write private notes for this topic.
              </p>
            )}
          </LessonNotes>
          {isCoreLesson && (
            <nav aria-labelledby="lesson-next-up-heading" className="lesson-next-up">
              <h2 id="lesson-next-up-heading">Next up</h2>
              {next && nextLessonHref ? (
                <Link className="button-primary" href={nextLessonHref}>
                  Continue to {next.title}<ArrowRight aria-hidden="true" size={16} />
                </Link>
              ) : (
                <>
                  {nextCheck && (
                    <Link className="button-primary" href={`/quizzes/${nextCheck.id}`}>
                      Take the {nextCheck.title}<ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  )}
                  <Link className={nextCheck ? "text-link" : "button-primary"} href={nextTopicHref}>
                    {nextTopic ? `Continue to ${nextTopic.title}` : "Back to curriculum"}<ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </>
              )}
            </nav>
          )}
        </div>
      )}

      {javaExample && <JavaLab embedded lessonExample={javaExample} key={lesson.id} />}

      <div className="lesson-reading">
        <div className="lesson-content" id="lesson-body"><Content /></div>

        {finishesTopic && topic && (
          <section aria-labelledby="topic-finish-heading" className="lesson-finish" id="finish-topic">
            <h2 id="topic-finish-heading">Finish {topic.title}</h2>
            {userId && !progress ? (
              <p className="student-feature-prompt">Progress is temporarily unavailable. You can keep studying.</p>
            ) : (
              <TopicLearningControls
                initialStatus={progress?.status ?? null}
                returnTo={`${getLessonHref(lesson.id, topicId)}#finish-topic`}
                signedIn={Boolean(userId)}
                topicId={topicId}
                variant="completion"
              />
            )}
            {!userId && Boolean(quizzes?.length) && <p className="student-feature-prompt">Sign in to take a knowledge check.</p>}
            {quizzes && quizzes.length > 0 && (
              <ul className="lesson-quiz-links">
                {quizzes.map((quiz) => (
                  <li key={quiz.id}>
                    <Link className="button-secondary" href={`/quizzes/${quiz.id}`}>
                      <CircleHelp aria-hidden="true" size={16} />{quiz.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link className="button-primary" href={nextTopicHref}>
              {nextTopic ? `Next topic: ${nextTopic.title}` : "Back to curriculum"}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </section>
        )}

        {!isCoreLesson && (
          <nav aria-label="Related reading navigation" className="lesson-pagination">
            <Link className="button-secondary" href={topic ? `/topics/${topic.id}` : "/curriculum"}>
              <ArrowLeft aria-hidden="true" size={16} />{topic ? `Back to ${topic.title}` : "Back to curriculum"}
            </Link>
          </nav>
        )}

        {(previous || next) && (
          <nav aria-label="Lesson navigation" className="lesson-pagination">
            {previous && (
              <Link className="button-secondary" href={getLessonHref(previous.id, topicId)}>
                <ArrowLeft aria-hidden="true" size={16} />Previous lesson: {previous.title}
              </Link>
            )}
            {next && nextLessonHref && (
              <Link className="button-primary" href={nextLessonHref}>
                Next lesson: {next.title}<ArrowRight aria-hidden="true" size={16} />
              </Link>
            )}
          </nav>
        )}
      </div>
    </article>
  );
}
