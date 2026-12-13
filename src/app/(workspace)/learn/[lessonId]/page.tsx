import { LessonCompletion } from "@/features/analytics/lesson-completion";
import { hasCompletedLesson } from "@/features/analytics/service";
import { StudyClock } from "@/features/analytics/study-clock";
import { visualizations } from "@/features/visualizations/trace";
import { ArrowDown, ArrowLeft, ArrowRight, BookOpenText, ChevronRight, CircleHelp, CirclePlay, CodeXml } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculumManifest, describeRelatedLesson, getLesson, getLessonHref, getLessonsForTopic, getLessonTopicId, getNextTopic, getPracticeLessonsForTopic, getTopic } from "@/lib/curriculum";
import { lessonContentModules } from "@/lib/lesson-content.generated";
import { guidedPractice } from "@/features/curriculum/guided-practice/content";
import { GuidedPracticePanel } from "@/features/curriculum/guided-practice/panel";
import { LessonReview } from "@/features/curriculum/lesson-review/panel";
import { LessonNotes } from "@/features/curriculum/lesson-notes";
import { LessonWorkspace } from "@/features/curriculum/lesson-toc";
import { LessonCurriculum } from "@/features/curriculum/lesson-curriculum";
import { TopicPractice } from "@/features/curriculum/topic-practice";
import { JavaLab } from "@/features/java-lab/java-lab";
import { getLessonJavaExample } from "@/features/java-lab/lesson-example";
import { RecordLessonView } from "@/features/progress/record-lesson-view";
import { getTopicNote, getTopicProgressStatus } from "@/features/progress/service";
import { TopicLearningControls } from "@/features/progress/topic-learning-controls";
import { TopicNoteEditor } from "@/features/progress/topic-note-editor";
import { starterQuizzes } from "@/features/quizzes/content";
import { challengeDefinitions, isIndependentCheck } from "@/features/challenges/catalog";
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
  const [progress, note, completed] = await Promise.all([
    topic && userId ? readOptionalLearningData(() => getTopicProgressStatus(userId, topicId)) : null,
    topic && userId ? readOptionalLearningData(() => getTopicNote(userId, topicId)) : null,
    userId && isCoreLesson ? readOptionalLearningData(() => hasCompletedLesson(userId, topicId, lessonId)) : null,
  ]);
  const nextTopic = finishesTopic ? getNextTopic(topicId) : undefined;
  const nextLessonHref = next ? getLessonHref(next.id, topicId) : null;
  const nextTopicHref = nextTopic ? `/topics/${nextTopic.id}` : "/curriculum";
  const nextCheck = quizzes?.[0];
  const quickNext = next && nextLessonHref ? { href: nextLessonHref, label: "Next: " + next.title, text: "Next" }
    : finishesTopic ? nextCheck
      ? { href: "/quizzes/" + nextCheck.id, label: "Take " + nextCheck.title, text: "Quiz" }
      : { href: nextTopicHref, label: nextTopic ? "Next topic: " + nextTopic.title : "Back to curriculum", text: nextTopic ? "Next topic" : "Curriculum" }
    : null;
  const practice = guidedPractice[lesson.id];
  const prerequisites = practice?.prerequisites.flatMap(({ id, skill }) => {
    const prerequisite = getLesson(id);
    return prerequisite ? [{ href: getLessonHref(id), title: prerequisite.title, skill }] : [];
  }) ?? [];
  const guidedQuiz = starterQuizzes.find((quiz) => quiz.questions.some(({ lessonId }) => lessonId === lesson.id));
  const topicQuiz = guidedQuiz ?? starterQuizzes.find((quiz) => quiz.topicId === topicId);
  const quizLink = topicQuiz ? { href: "/quizzes/" + topicQuiz.id, title: topicQuiz.title } : undefined;
  const independentCheck = challengeDefinitions.find((challenge) =>
    isIndependentCheck(challenge) && challenge.relatedLessonIds.includes(lesson.id));
  const independentLink = independentCheck ? { href: "/practice/" + independentCheck.id, title: independentCheck.title } : undefined;
  const relatedInfo = !isCoreLesson && topic ? describeRelatedLesson(lesson.id, topic.id) : undefined;
  const javaExample = getLessonJavaExample(lesson.id);
  const javaToolkit = getLesson("1.29");
  const needsJavaToolkit = Boolean(javaToolkit && javaExample && lesson.id !== javaToolkit.id
    && /\b(HashMap|HashSet|TreeMap|ArrayDeque|PriorityQueue|Comparator|StringBuilder|ArrayList|LinkedList)\b/.test(javaExample.source));
  const lessonVisualizations = Object.entries(visualizations).filter(([, entry]) => entry.lessonId === lesson.id);

  const heading = (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/curriculum">Curriculum</Link>
        {topic && <><ChevronRight aria-hidden="true" size={13} /><Link href={`/topics/${topic.id}`}>{topic.title}</Link></>}
        <ChevronRight aria-hidden="true" size={13} />
        <span>Chapter {lesson.chapterNumber}: {lesson.chapterTitle}</span>
      </nav>
      <div className="lesson-title-row">
        <div className="lesson-title">
          <span className="lesson-number"><span className="sr-only">Section </span>{lesson.id}</span>
          <h1>{lesson.title}</h1>
        </div>
        {quickNext && <Link className="button-secondary lesson-quick-next" href={quickNext.href} aria-label={quickNext.label}>
          {quickNext.text}<ArrowRight aria-hidden="true" size={14} />
        </Link>}
        {javaExample && (
          <a aria-label="Jump to Java Lab" className="lesson-lab-jump button-secondary" href="#lesson-java-lab">
            <CodeXml aria-hidden="true" size={16} /><span><span className="lesson-lab-verb">Jump to </span>Java Lab</span><ArrowDown aria-hidden="true" size={14} />
          </a>
        )}
      </div>
    </>
  );

  const metadata = (
    <div className="lesson-meta">
      <span><BookOpenText aria-hidden="true" size={14} />{isCoreLesson ? `Lesson ${lessonIndex + 1} of ${coreLessons.length}` : relatedInfo?.label ?? "Related reading"}</span>
    </div>
  );

  const curriculum = (
    <LessonCurriculum
      chapter={lesson.chapterNumber}
      lessonId={lesson.id}
      topicTitle={topic?.title ?? "Curriculum"}
      topicStatus={progress?.status}
      lessons={coreLessons.map(({ id, title, chapterNumber, chapterTitle }) => ({
        id, title, chapterNumber, chapterTitle, href: getLessonHref(id, topicId),
      }))}
      relatedLesson={!isCoreLesson ? { id: lesson.id, title: lesson.title, href: getLessonHref(lesson.id, topicId) } : undefined}
    />
  );

  const tools = (
    <>
      {topic && (
        <LessonNotes key={`${userId ?? "guest"}:${topicId}`} topicTitle={topic.title}>
          {userId && note && <TopicNoteEditor userId={userId} topicId={topicId} initialContent={note.content} />}
          {userId && !note && <p className="student-feature-prompt">Notes are temporarily unavailable. Reload the lesson to try again.</p>}
          {!userId && (
            <p className="student-feature-prompt">
              <Link href={`/login?callbackUrl=${encodeURIComponent(getLessonHref(lesson.id, topicId))}`}>Sign in</Link> to write private notes for this topic.
            </p>
          )}
        </LessonNotes>
      )}
      {isCoreLesson ? (
        <nav aria-labelledby="lesson-next-up-heading" className="lesson-next-up">
          {userId && completed !== null && (
            <LessonCompletion initialCompleted={completed} lessonId={lesson.id} topicId={topicId} variant="rail" />
          )}
          <h2 id="lesson-next-up-heading"><CirclePlay aria-hidden="true" size={16} />{next ? "Next lesson" : "Next up"}</h2>
          {next && nextLessonHref ? (
            <Link aria-label={`Continue to ${next.title}`} className="lesson-next-link" href={nextLessonHref}>
              <span className="lesson-next-number">{next.id}</span>
              <span>{next.title}</span>
              <ArrowRight aria-hidden="true" size={16} />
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
      ) : (
        <nav aria-label="Next up" className="lesson-next-up">
          <Link className="text-link" href={topic ? `/topics/${topic.id}` : "/curriculum"}>Return to {topic?.title ?? "curriculum"} <ArrowRight aria-hidden="true" size={14} /></Link>
        </nav>
      )}
    </>
  );

  return (
    <>
      {userId && isCoreLesson && <><RecordLessonView lessonId={lesson.id} topicId={topicId} /><StudyClock /></>}
      <LessonWorkspace key={`${lesson.id}:${topicId}`} hasJavaLab={Boolean(javaExample)} heading={heading} metadata={metadata} curriculum={curriculum} tools={tools}>
        {practice && (
          <GuidedPracticePanel practice={practice} prerequisites={prerequisites}
            quiz={quizLink} independent={independentLink} />
        )}
        {relatedInfo && topic && (
          <aside aria-label="About this lesson" className="related-lesson-note">
            {relatedInfo.kind === "optional" ? (
              <p><strong>Optional deep dive.</strong> This lesson extends {topic.title}. The topic&apos;s knowledge check and mastery do not depend on it, so skip it if you want to stay on the core path. It has no completion button and is not counted in your progress. <Link href={`/topics/${topic.id}`}>Back to the core lessons</Link></p>
            ) : (
              <p><strong>Taught in {relatedInfo.owner.title}.</strong> This is a core lesson of another topic and is linked here because it connects to {topic.title}. To count it toward progress, open it from <Link href={getLessonHref(lesson.id)}>{relatedInfo.owner.title}</Link>.</p>
            )}
          </aside>
        )}
        <div className="lesson-content" id="lesson-body">
          <Content />
          {!practice && <LessonReview id={lesson.id} quiz={quizLink} independent={independentLink} />}
        </div>
        {lessonVisualizations.length > 0 && (
          <nav className="lesson-pagination" aria-label="Lesson visualizations">
            {lessonVisualizations.map(([operation, visualization]) => (
              <Link className="button-secondary" key={operation} href={`/visualizations?operation=${operation}`}>
                {visualization.title}
              </Link>
            ))}
          </nav>
        )}
        {needsJavaToolkit && javaToolkit && (
          <p className="lesson-java-refresher">
            Unsure about the Java collections in this example? <Link href={getLessonHref(javaToolkit.id)}>{javaToolkit.title}</Link> covers them.
          </p>
        )}
        {javaExample && <div id="lesson-java-lab" tabIndex={-1}><JavaLab embedded userId={userId} lessonExample={javaExample} key={lesson.id} /></div>}

        {userId && isCoreLesson && completed !== null && (
          <LessonCompletion lessonId={lesson.id} topicId={topicId} initialCompleted={completed} topicTitle={topic?.title} />
        )}

        {finishesTopic && topic && (
          <section aria-labelledby="topic-finish-heading" className="lesson-finish" id="finish-topic">
            <h2 id="topic-finish-heading">Finish {topic.title}</h2>
            <TopicPractice lessons={getPracticeLessonsForTopic(topic.id)} topicId={topic.id} />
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
      </LessonWorkspace>
    </>
  );
}
