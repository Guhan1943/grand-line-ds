import Link from "next/link";
import { getLesson, getLessonHref } from "@/lib/curriculum";
import styles from "../guided-practice/panel.module.css";
import { algorithmHints, lessonReviews } from "./content";
import { AlgorithmReview } from "./algorithm-review";

type AssessmentLink = { href: string; title: string };

export function LessonReview({ id, quiz, independent }: {
  id: string;
  quiz?: AssessmentLink;
  independent?: AssessmentLink;
}) {
  const review = lessonReviews[id];
  if (!review) return null;
  const hints = algorithmHints[id];
  const prerequisite = review.prerequisite ? getLesson(review.prerequisite) : undefined;

  return (
    <section className={styles.panel} aria-labelledby="lesson-reasoning-check">
      <h2 id="lesson-reasoning-check">Apply what you learned</h2>
      {prerequisite && (
        <p className={styles.hintCount}>
          Review if needed <Link href={getLessonHref(prerequisite.id)}>{prerequisite.title}</Link>
        </p>
      )}
      <p id="lesson-review-prompt">{review.prompt}</p>
      {hints ? <AlgorithmReview hints={hints} reasoning={review.reasoning} /> : (
        <details className={styles.walkthrough}>
          <summary>Compare your reasoning</summary>
          <p>{review.reasoning}</p>
        </details>
      )}
      <div className={styles.transfer}>
        <h3>Try a variation</h3>
        <p>{review.transfer}</p>
      </div>
      {(quiz || independent) && (
        <ul className={styles.assessments}>
          {quiz && <li><Link href={quiz.href}>{quiz.title}</Link></li>}
          {independent && <li><Link href={independent.href}>{independent.title} (independent coding)</Link></li>}
        </ul>
      )}
    </section>
  );
}
