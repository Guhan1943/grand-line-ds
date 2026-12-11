import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { MDXProps } from "mdx/types";
import type { ComponentType } from "react";
import { JavaLab } from "@/features/java-lab/java-lab";
import { javaExamples, type JavaExampleId } from "@/features/java-lab/examples";
import { getLessonJavaExample } from "@/features/java-lab/lesson-example";
import { LessonLabDescription, LessonLabReference } from "@/features/java-lab/lesson-lab-reference";
import { getTopicProgressStatus } from "@/features/progress/service";
import { getLesson, getLessonHref, getLessonsForTopic, getLessonTopicId, getTopic } from "@/lib/curriculum";
import { getCurrentUserId } from "@/lib/current-user";
import { lessonContentModules } from "@/lib/lesson-content.generated";
import { readOptionalLearningData } from "@/lib/prisma";

export const metadata = { title: "Java Lab · Grand Line DSA" };

const topicStatus = {
  IN_PROGRESS: "Topic in progress",
  STUDIED: "Topic studied",
  MASTERED: "Topic mastered",
};

export default async function VisualizerPage({ searchParams }: { searchParams: Promise<{ example?: string | string[]; lesson?: string | string[] }> }) {
  const { example: requested, lesson } = await searchParams;
  const example = typeof requested === "string" && Object.hasOwn(javaExamples, requested) ? requested as JavaExampleId : "search";
  const lessonExample = typeof lesson === "string" ? getLessonJavaExample(lesson) : undefined;
  const lessonInfo = lessonExample ? getLesson(lessonExample.lessonId) : undefined;
  const topicId = lessonInfo ? getLessonTopicId(lessonInfo.id) : undefined;
  const topic = topicId ? getTopic(topicId) : undefined;
  const topicLessons = topic ? getLessonsForTopic(topic.id) : [];
  const lessonIndex = topicLessons.findIndex(({ id }) => id === lessonInfo?.id);
  const previous = lessonIndex >= 0 ? topicLessons[lessonIndex - 1] : undefined;
  const next = lessonIndex >= 0 ? topicLessons[lessonIndex + 1] : undefined;
  const userId = await getCurrentUserId();
  const progress = topic && userId ? await readOptionalLearningData(() => getTopicProgressStatus(userId, topic.id)) : null;
  const Reference: ComponentType<MDXProps> | undefined = lessonInfo ? lessonContentModules[lessonInfo.id] : undefined;

  return (
    <div className="java-lab-page">
      <header className="java-workspace-heading">
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          <Link href="/curriculum">Curriculum</Link>
          {topic && <><span aria-hidden="true">/</span><Link href={`/topics/${topic.id}`}>{topic.title}</Link></>}
          <span aria-hidden="true">/</span>
          <span aria-current="page">Java Lab</span>
        </nav>
        <div className="java-workspace-title">
          <div>
            <h1>{lessonInfo?.title ?? "Java Lab"}</h1>
            {lessonInfo ? (
              <p className="java-workspace-meta">Chapter {lessonInfo.chapterNumber} · {lessonInfo.chapterTitle} <span aria-hidden="true">/</span> Section {lessonInfo.id}</p>
            ) : (
              <p>Run Java and inspect variables, arrays, and the call stack one line at a time.</p>
            )}
          </div>
          {lessonInfo && <Link className="button-secondary java-workspace-lesson-link" href={getLessonHref(lessonInfo.id)}><ArrowLeft aria-hidden="true" size={15} />Back to lesson</Link>}
        </div>
        {Reference && <Reference components={{ LegacyHtml: LessonLabDescription }} />}
      </header>
      <div className="java-workspace-layout" data-lesson={Boolean(lessonInfo)}>
        <JavaLab userId={userId} example={example} lessonExample={lessonExample} key={lessonExample?.lessonId ?? example} />
        {lessonInfo && (
          <aside className="java-workspace-companion" aria-label="Lesson guide">
            <header>
              <h2>Lesson guide</h2>
              {lessonIndex >= 0 && <p>Lesson {lessonIndex + 1} of {topicLessons.length} in this topic</p>}
              {progress && <p className="java-workspace-progress">{progress.status ? topicStatus[progress.status] : "Topic not started"}</p>}
            </header>
            {Reference && <Reference components={{ LegacyHtml: LessonLabReference }} />}
            <Link className="text-link" href={`${getLessonHref(lessonInfo.id)}#lesson-body`}>Read lesson and practice <ArrowRight aria-hidden="true" size={14} /></Link>
            {(previous || next) && (
              <nav aria-label="Labs in this topic" className="java-workspace-neighbors">
                {previous && <Link href={`/visualizer?lesson=${previous.id}`}><small>Previous lab</small>{previous.title}</Link>}
                {next && <Link href={`/visualizer?lesson=${next.id}`}><small>Next lab</small>{next.title}</Link>}
              </nav>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
