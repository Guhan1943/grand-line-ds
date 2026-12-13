"use client";

import { BookOpenText, ChevronDown, ChevronRight, ListTree } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import styles from "./lesson-curriculum.module.css";

type ChapterLesson = { id: string; title: string; chapterNumber: number; chapterTitle: string; href: string };

const topicStatusLabels = {
  IN_PROGRESS: "In progress",
  STUDIED: "Studied",
  MASTERED: "Mastered",
};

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
    <nav aria-label="Topic curriculum" className={`lesson-sidebar ${styles.sidebar}`}>
      <button
        type="button"
        className={styles.toggle}
        aria-controls={id}
        aria-expanded={expanded}
        onClick={() => setExpanded((current) => !current)}
      >
        <ListTree aria-hidden="true" size={17} />
        Topic curriculum
        <ChevronDown aria-hidden="true" size={16} />
      </button>
      <div id={id} className={styles.content} data-expanded={expanded}>
        <div className={styles.topic}>
          <div className={styles.topicHeading}>
            <BookOpenText aria-hidden="true" size={17} />
            <h2>{topicTitle}</h2>
          </div>
          <p className={styles.topicMeta}>
            {lessons.length > 0 && <span>{lessons.length} core {lessons.length === 1 ? "lesson" : "lessons"}</span>}
            {topicStatus && <span className={styles.status}>{topicStatusLabels[topicStatus]}</span>}
          </p>
        </div>
        {chapters.map((items) => (
          <details key={items[0].id} className={styles.chapter} open={items[0].chapterNumber === chapter || chapters.length === 1}>
            <summary>
              <span><span className={styles.chapterNumber}>{items[0].chapterNumber}</span>{items[0].chapterTitle}</span>
              <ChevronDown aria-hidden="true" size={15} />
            </summary>
            <ol className={styles.lessons}>
              {items.map(({ id, title, href }) => (
                <li key={id}>
                  <Link href={href} aria-current={id === lessonId ? "page" : undefined}>
                    <span className={styles.lessonNumber}>{id}</span>
                    <span>{title}</span>
                    {id === lessonId && <ChevronRight aria-hidden="true" size={15} />}
                  </Link>
                </li>
              ))}
            </ol>
          </details>
        ))}
        {relatedLesson && (
          <div className={styles.chapter}>
            <h3 className={styles.relatedHeading}>Related reading</h3>
            <ol className={styles.lessons}>
              <li>
                <Link href={relatedLesson.href} aria-current="page">
                  <span className={styles.lessonNumber}>{relatedLesson.id}</span>
                  <span>{relatedLesson.title}</span>
                  <ChevronRight aria-hidden="true" size={15} />
                </Link>
              </li>
            </ol>
          </div>
        )}
      </div>
    </nav>
  );
}
