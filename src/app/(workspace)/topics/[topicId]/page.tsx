import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculumManifest, getLessonsForTopic, getTopic } from "@/lib/curriculum";

type TopicPageProps = { params: Promise<{ topicId: string }> };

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
    </div>
  );
}
