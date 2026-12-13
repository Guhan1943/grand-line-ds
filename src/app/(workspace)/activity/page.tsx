import Link from "next/link";
import { analyticsWindowDays, formatStudyTime } from "@/features/analytics/domain";
import { ActivityTrace } from "@/features/analytics/activity-trace";
import { PhaseLanes } from "@/features/analytics/phase-lanes";
import { getActivityTrace, getLearningAnalytics } from "@/features/analytics/service";
import { verdictLabels } from "@/features/challenges/presentation";
import { requireCurrentUserId } from "@/lib/current-user";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "../practice/practice.module.css";

export const metadata = { title: "Learning activity · Grand Line DSA" };

const dates = new Intl.DateTimeFormat("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

function Timestamp({ date }: { date: Date }) {
  return <time dateTime={date.toISOString()}>{dates.format(date)}</time>;
}

export default async function ActivityPage() {
  const userId = await requireCurrentUserId("/activity");
  const [evidence, trace] = await Promise.all([
    readOptionalLearningData(() => getLearningAnalytics(userId)),
    readOptionalLearningData(() => getActivityTrace(userId)),
  ]);
  return (
    <div className={"page-stack " + styles.page}>
      <header className="page-heading">
        <h1>Learning activity</h1>
        <p>Everything you have studied, completed and submitted, with the evidence each topic needs for mastery.</p>
        <Link className="text-link" href="/dashboard">Back to dashboard</Link>
      </header>
      {!evidence ? <p>Learning activity is temporarily unavailable. Reload to try again.</p> : (
        <>
          <section className={styles.catalog} aria-labelledby="study-heading">
            <h2 className={styles.groupHeading} id="study-heading">Last {analyticsWindowDays} days</h2>
            <dl className={styles.stats}>
              <div><dt>Study sessions</dt><dd>{evidence.sessions}</dd></div>
              <div><dt>Active study time</dt><dd>{formatStudyTime(evidence.studySeconds)}</dd></div>
              <div><dt>Core lessons completed</dt><dd>{evidence.completedInWindow}</dd><dd className={styles.statCaption}>{evidence.completedInPreviousWindow} in the {analyticsWindowDays} days before</dd></div>
              <div><dt>Quizzes submitted</dt><dd>{evidence.quizCount}</dd></div>
            </dl>
            <p className={styles.meta}>Study time counts 30-second intervals while a core lesson is visible and focused. A gap of more than two minutes starts a new session.</p>
          </section>
          <section className={styles.panel} aria-labelledby="trace-heading">
            <h2 id="trace-heading">Daily trace, last 12 weeks</h2>
            {trace ? <ActivityTrace days={trace} /> : <p className={styles.meta}>The daily trace couldn’t load. Try again in a moment.</p>}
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
            <h2 className={styles.groupHeading} id="mastery-heading">Topic mastery</h2>
            <p className={styles.meta}>Mastery requires all core lessons, a quiz score of at least 80% when available, and an independent pass on each published challenge. A topic needs at least one assessment.</p>
            <div className={styles.panel}>
              <PhaseLanes topics={evidence.topics} />
            </div>
            <details className={styles.masteryPhase}>
              <summary>Show the evidence for every topic</summary>
              <div className={styles.tableScroll}>
                <table className={styles.evidenceTable}>
                  <thead><tr><th scope="col">Topic</th><th scope="col">Core lessons</th><th scope="col">Quiz</th><th scope="col">Independent challenges</th><th scope="col">Status</th></tr></thead>
                  <tbody>
                    {evidence.topics.map((topic) => (
                      <tr key={topic.id}>
                        <th scope="row"><Link className="text-link" href={"/topics/" + topic.id}>{topic.title}</Link></th>
                        <td>{topic.completed}/{topic.lessonCount}</td>
                        <td>{topic.quiz}</td>
                        <td>{topic.masteredChallenges}/{topic.challenges}</td>
                        <td>{topic.mastery}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </section>
        </>
      )}
    </div>
  );
}
