import Link from "next/link";
import { analyticsWindowDays } from "@/features/analytics/domain";
import { getLearningAnalytics } from "@/features/analytics/service";
import { verdictLabels } from "@/features/challenges/presentation";
import { requireCurrentUserId } from "@/lib/current-user";
import { curriculumManifest } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "../practice/practice.module.css";

export const metadata = { title: "Learning activity · Grand Line DSA" };

const dates = new Intl.DateTimeFormat("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

function Timestamp({ date }: { date: Date }) {
  return <time dateTime={date.toISOString()}>{dates.format(date)}</time>;
}

export default async function ActivityPage() {
  const userId = await requireCurrentUserId("/activity");
  const evidence = await readOptionalLearningData(() => getLearningAnalytics(userId));
  return (
    <div className={"page-stack " + styles.page}>
      <header className="page-heading">
        <h1>Learning activity</h1>
        <Link className="text-link" href="/dashboard">Back to dashboard</Link>
      </header>
      {!evidence ? <p>Learning activity is temporarily unavailable. Reload to try again.</p> : (
        <>
          <section className={styles.panel} aria-labelledby="study-heading">
            <h2 id="study-heading">Last {analyticsWindowDays} days</h2>
            <dl className={styles.stats}>
              <div><dt>Study sessions</dt><dd>{evidence.sessions}</dd></div>
              <div><dt>Estimated active study time</dt><dd>{evidence.studySeconds / 60} min</dd></div>
              <div><dt>Core lessons completed</dt><dd>{evidence.completedInWindow}</dd><small>{evidence.completedInPreviousWindow} in the preceding {analyticsWindowDays} days</small></div>
              <div><dt>Quizzes submitted</dt><dd>{evidence.quizCount}</dd></div>
            </dl>
            <p className={styles.meta}>Study time counts 30-second intervals while a core lesson is visible and focused. A gap of more than two minutes starts a new session.</p>
          </section>
          <div className={styles.workspace}>
            <section className={styles.panel} aria-labelledby="completion-history">
              <h2 id="completion-history">Recent lesson completions</h2>
              {evidence.recentCompletions.length ? (
                <ul className={styles.list}>{evidence.recentCompletions.map(({ topicId, lessonId, title, href, completedAt }) => (
                  <li className={styles.attempt} key={topicId + ":" + lessonId}>
                    <Link className="text-link" href={href}>{title}</Link><Timestamp date={completedAt} />
                  </li>
                ))}</ul>
              ) : <p>Mark a core lesson complete to start your completion history.</p>}
            </section>
            <section className={styles.panel} aria-labelledby="attempt-history">
              <h2 id="attempt-history">Recent challenge submissions</h2>
              {evidence.recentAttempts.length ? (
                <ul className={styles.list}>{evidence.recentAttempts.map(({ id, challengeId, title, status, completedAt }) => (
                  <li className={styles.attempt} key={id}>
                    <Link className="text-link" href={"/practice/" + challengeId}>{title}</Link>
                    <span>{verdictLabels[status]}</span>{completedAt && <Timestamp date={completedAt} />}
                  </li>
                ))}</ul>
              ) : <p>Submit a practice challenge to see its verdict here.</p>}
            </section>
          </div>
          <section className={styles.stack} aria-labelledby="mastery-heading">
            <h2 id="mastery-heading">Topic mastery</h2>
            <p className={styles.meta}>Mastery requires all core lessons, a quiz score of at least 80% when available, and an independent pass on each published challenge. A topic needs at least one assessment.</p>
            {curriculumManifest.domains.map(({ id, title }) => {
              const topics = evidence.topics.filter(({ phaseId }) => phaseId === id);
              const completed = topics.reduce((total, topic) => total + topic.completed, 0);
              const count = topics.reduce((total, topic) => total + topic.lessonCount, 0);
              return (
                <details className={styles.panel} key={id}>
                  <summary>{title} · {completed} of {count} core lessons complete</summary>
                  <ul className={styles.list}>
                    {topics.map((topic) => (
                      <li className={styles.attempt} key={topic.id}>
                        <Link className="text-link" href={"/topics/" + topic.id}>{topic.title}</Link>
                        <span>{topic.completed}/{topic.lessonCount} lessons</span>
                        <span>{topic.mastery}</span>
                        <span className={styles.meta}>Quiz {topic.quiz.toLowerCase()} · {topic.masteredChallenges}/{topic.challenges} independent challenge passes</span>
                      </li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </section>
        </>
      )}
    </div>
  );
}
