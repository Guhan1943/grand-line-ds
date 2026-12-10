"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

type ChapterLesson = { id: string; title: string; chapterNumber: number; chapterTitle: string; href: string };

export function LessonCurriculum({ chapter, lessonId, topicTitle, topicStatus, lessons, relatedLesson }: {
  chapter: number;
  lessonId: string;
  topicTitle: string;
  topicStatus?: "IN_PROGRESS" | "STUDIED" | "MASTERED" | null;
  lessons: ChapterLesson[];
  relatedLesson?: Pick<ChapterLesson, "id" | "title" | "href">;
}) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  if (!lessons.length && !relatedLesson) return null;
  const chapters: ChapterLesson[][] = [];
  for (const lesson of lessons) {
    const items = chapters.at(-1);
    if (items?.[0].chapterNumber === lesson.chapterNumber) items.push(lesson);
    else chapters.push([lesson]);
  }

  return (
    <nav aria-label="Topic curriculum" className="lesson-sidebar">
      <button type="button" className="lesson-disclosure lesson-curriculum-toggle" aria-controls={id} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        Topic curriculum <ChevronDown aria-hidden="true" size={16} />
      </button>
      <div id={id} className="lesson-curriculum-content" data-expanded={expanded}>
        <h2>{topicTitle}</h2>
        {topicStatus === "MASTERED" || topicStatus === "STUDIED" ? (
          <p className="lesson-curriculum-status">{topicStatus === "MASTERED" ? "Topic mastered" : "Topic studied"}</p>
        ) : null}
        {chapters.map((items) => (
          <details key={items[0].id} className="lesson-topic-nav" open={items[0].chapterNumber === chapter || chapters.length === 1}>
            <summary><span>Chapter {items[0].chapterNumber}<small>{items[0].chapterTitle}</small></span><ChevronDown aria-hidden="true" size={15} /></summary>
            <ol>
              {items.map(({ id, title, href }) => (
                <li key={id}><Link href={href} aria-current={id === lessonId ? "page" : undefined}><span>{id}</span>{title}</Link></li>
              ))}
            </ol>
          </details>
        ))}
        {relatedLesson && (
          <div className="lesson-topic-nav lesson-related-nav">
            <h3>Related reading</h3>
            <ol><li><Link href={relatedLesson.href} aria-current="page"><span>{relatedLesson.id}</span>{relatedLesson.title}</Link></li></ol>
          </div>
        )}
      </div>
    </nav>
  );
}
