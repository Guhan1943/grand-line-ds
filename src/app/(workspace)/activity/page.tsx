import { Check, LayoutDashboard, Maximize2 } from "lucide-react";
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
    <div className="page-stack page-wide">
      <header className="page-heading">
        <h1>Learning activity</h1>
        <p>Everything you have studied, completed and submitted, with the evidence each topic needs for mastery.</p>
      </header>
      {!evidence ? <p className="card card-note">Learning activity is temporarily unavailable. Reload to try again.</p> : (
        <div className="page-grid">
          <div className="page-main">
            <section className="card" aria-labelledby="trace-heading">
              <header className="card-header">
                <div><h2 id="trace-heading">Daily trace</h2><p>The last 12 weeks. Use the arrow keys to read any day.</p></div>
              </header>
              {trace ? <ActivityTrace days={trace} /> : <p className="card-note">The daily trace couldn’t load. Try again in a moment.</p>}
            </section>

            <section className="card" aria-labelledby="mastery-heading">
              <header className="card-header">
                <div><h2 id="mastery-heading">Topic mastery</h2><p>Mastery needs every core lesson, a quiz score of at least 80% when a quiz exists, and an independent pass on each published challenge.</p></div>
                <Link aria-label="Open the curriculum" className="round-button" href="/curriculum"><Maximize2 aria-hidden="true" size={16} /></Link>
              </header>
              <PhaseLanes topics={evidence.topics} />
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

            <div className="page-grid-even">
              <section className="card" aria-labelledby="completion-history">
                <header className="card-header"><h2 id="completion-history">Lesson completions</h2></header>
                {evidence.recentCompletions.length ? (
                  <ul className="tile-list">{evidence.recentCompletions.map(({ topicId, lessonId, title, href, completedAt }) => (
                    <li key={topicId + ":" + lessonId}>
                      <Link className="tile" href={href}>
                        <span className="tile-copy"><strong>{title}</strong><small><Timestamp date={completedAt} /></small></span>
                        <span aria-hidden="true" className="tile-icon"><Check size={16} /></span>
                      </Link>
                    </li>
                  ))}</ul>
                ) : <p className="card-note">Mark a core lesson complete to start your completion history.</p>}
              </section>
              <section className="card" aria-labelledby="attempt-history">
                <header className="card-header"><h2 id="attempt-history">Challenge submissions</h2></header>
                {evidence.recentAttempts.length ? (
                  <ul className="tile-list">{evidence.recentAttempts.map(({ id, challengeId, title, status, completedAt }) => (
                    <li key={id}>
                      <Link className="tile" href={"/practice/" + challengeId}>
                        <span className="tile-copy"><strong>{title}</strong><small>{completedAt ? <Timestamp date={completedAt} /> : "In progress"}</small></span>
                        <span className="soft-tag">{verdictLabels[status]}</span>
                      </Link>
                    </li>
                  ))}</ul>
                ) : <p className="card-note">Submit a practice challenge to see its verdict here.</p>}
              </section>
            </div>
          </div>

          <aside aria-label="Last 30 days" className="page-rail">
            <section className="card" aria-labelledby="study-heading">
              <header className="card-header">
                <h2 id="study-heading">Last {analyticsWindowDays} days</h2>
                <Link aria-label="Back to the dashboard" className="round-button" href="/dashboard"><LayoutDashboard aria-hidden="true" size={16} /></Link>
              </header>
              <p className="big-figure">
                <span className="big-number" data-size="text">{formatStudyTime(evidence.studySeconds)}</span>
                <span className="big-label">active<br />study time</span>
              </p>
              <dl className="meter-grid">
                <div className="meter-tile"><dt>Sessions</dt><dd className="readout">{evidence.sessions}</dd></div>
                <div className="meter-tile"><dt>Quizzes</dt><dd className="readout">{evidence.quizCount}</dd></div>
                <div className="meter-tile"><dt>Lessons done</dt><dd className="readout">{evidence.completedInWindow}</dd></div>
                <div className="dashed-tile"><small>30 days before</small><span>{evidence.completedInPreviousWindow} {evidence.completedInPreviousWindow === 1 ? "lesson" : "lessons"}</span></div>
              </dl>
              <p className="card-note">Study time counts 30-second intervals while a core lesson is visible and focused. A gap of more than two minutes starts a new session.</p>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
