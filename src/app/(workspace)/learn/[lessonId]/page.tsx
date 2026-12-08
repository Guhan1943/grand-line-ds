import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculumManifest, getLesson, getLessonNeighbors } from "@/lib/curriculum";
import { lessonContentModules } from "@/lib/lesson-content.generated";

type LessonPageProps = { params: Promise<{ lessonId: string }> };

export async function generateStaticParams() {
  return curriculumManifest.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export async function generateMetadata({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = getLesson(lessonId);
  return { title: lesson ? `${lesson.title} · Grand Line DSA` : "Lesson · Grand Line DSA" };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = getLesson(lessonId);
  const Content = lessonContentModules[lessonId];
  if (!lesson || !Content) notFound();

  const { previous, next } = getLessonNeighbors(lessonId);
  const topic = curriculumManifest.topics.find((item) => lesson.topicIds.includes(item.id));

  return (
    <article className="page-stack lesson-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/curriculum">Curriculum</Link>
        <span aria-hidden="true">/</span>
        {topic ? <Link href={`/topics/${topic.id}`}>{topic.title}</Link> : null}
      </nav>
      <header className="lesson-heading">
        <p className="page-context">Chapter {lesson.chapterNumber} · {lesson.chapterTitle}</p>
        <h1>{lesson.title}</h1>
        <p>Lesson {lesson.id}</p>
      </header>
      <div className="lesson-content"><Content /></div>
      <nav aria-label="Lesson navigation" className="lesson-pagination">
        {previous ? (
          <Link className="button-secondary" href={`/learn/${previous.id}`}><ArrowLeft aria-hidden="true" size={16} />{previous.title}</Link>
        ) : <span />}
        {next ? (
          <Link className="button-primary" href={`/learn/${next.id}`}>{next.title}<ArrowRight aria-hidden="true" size={16} /></Link>
        ) : <Link className="button-primary" href="/curriculum">Back to curriculum<ArrowRight aria-hidden="true" size={16} /></Link>}
      </nav>
    </article>
  );
}
