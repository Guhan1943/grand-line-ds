import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getLessonHref, type getPracticeLessonsForTopic } from "@/lib/curriculum";

export function TopicPractice({ lessons, topicId }: {
  lessons: ReturnType<typeof getPracticeLessonsForTopic>;
  topicId: string;
}) {
  if (!lessons.length) return null;

  return (
    <section className="topic-lesson-section" aria-labelledby="guided-practice-heading">
      <h2 id="guided-practice-heading">Practice</h2>
      <ul className="lesson-quiz-links">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <Link className="button-secondary" href={getLessonHref(lesson.id, topicId) + "#practice-problems"}>
              {lesson.title}<ArrowRight aria-hidden="true" size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
