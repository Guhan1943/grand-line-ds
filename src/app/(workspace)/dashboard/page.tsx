import { ArrowRight, BookOpenText, Bookmark, ChartNoAxesColumn, CircleHelp, Compass, FlaskConical, History } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getDashboardLearningData } from "@/features/progress/service";
import { getDashboardQuizData } from "@/features/quizzes/service";
import { curriculumManifest, getLessonHref, getTopic } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "./dashboard.module.css";

export const metadata = { title: "Dashboard · Grand Line DSA" };

const activityDate = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
const progressStatus = { IN_PROGRESS: "In progress", STUDIED: "Studied", MASTERED: "Mastered" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=%2Fdashboard");
  if (!session.user.id) redirect("/login?callbackUrl=%2Fdashboard");
  const userId = session.user.id;
  const [learning, quizzes] = await Promise.all([
    getDashboardLearningData(userId),
    readOptionalLearningData(() => getDashboardQuizData(userId)),
  ]);
  const resume = learning.resume;
  const lesson = resume ?? curriculumManifest.lessons[0];
  const topic = resume ? getTopic(resume.topicId) : curriculumManifest.topics[0];
  const lessonNumber = (topic?.coreLessonIds.indexOf(lesson.id) ?? -1) + 1;
  const completedPercent = Math.round(100 * learning.completedTopicCount / learning.topicCount);
  const name = session.user.name?.trim().split(/\s+/)[0];

  return (
    <div className={styles.dashboard}>
      <header className="page-heading">
        <h1>Dashboard</h1>
        {name && <p>Welcome{resume ? " back" : ""}, {name}.</p>}
      </header>

      <section aria-label="Learning overview" className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles.metricLabel}><ChartNoAxesColumn size={16} aria-hidden="true" />Topics studied</span>
          <strong>{learning.completedTopicCount}<span> / {learning.topicCount}</span></strong>
          <div aria-hidden="true" className={styles.meter}><span style={{ width: `${completedPercent}%` }} /></div>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}><Compass size={16} aria-hidden="true" />In progress</span>
          <strong>{learning.inProgressTopicCount}</strong>
          <span className={styles.metricDetail}>{learning.inProgressTopicCount === 1 ? "Topic started" : "Topics started"}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}><CircleHelp size={16} aria-hidden="true" />Quiz attempts</span>
          <strong>{quizzes?.attemptCount ?? "—"}</strong>
          <span className={styles.metricDetail}>{quizzes ? "Submitted" : "Unavailable"}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}><Bookmark size={16} aria-hidden="true" />Saved items</span>
          <strong>{learning.bookmarkCount + learning.noteCount}</strong>
          <div className={styles.savedLinks}>
            <Link href="/bookmarks">{learning.bookmarkCount} {learning.bookmarkCount === 1 ? "bookmark" : "bookmarks"}</Link>
            <Link href="/notes">{learning.noteCount} {learning.noteCount === 1 ? "note" : "notes"}</Link>
          </div>
        </div>
      </section>

      <div className={styles.panels}>
        <section aria-labelledby="resume-heading" className={`${styles.panel} ${styles.resume}`}>
          <h2 id="resume-heading">{resume ? "Continue learning" : "Start learning"}</h2>
          <div className={styles.resumeLesson}>
            <div className={styles.lessonIcon}><BookOpenText size={25} aria-hidden="true" /></div>
            <h3>{lesson.title}</h3>
            <p className={styles.lessonMeta}>
              {topic?.title}
              {topic && lessonNumber > 0 && <span>Lesson {lessonNumber} of {topic.coreLessonIds.length}</span>}
            </p>
          </div>
          <div className={styles.resumeActions}>
            <Link className="button-primary" href={getLessonHref(lesson.id, topic?.id)}>
              {resume ? "Resume lesson" : "Start lesson"} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className={styles.actionLink} href={`/visualizer?lesson=${lesson.id}`}>
              <FlaskConical size={16} aria-hidden="true" /> Open in Java Lab
            </Link>
          </div>
        </section>

        <section aria-labelledby="phase-heading" className={`${styles.panel} ${styles.phases}`}>
          <header className={styles.panelHeader}>
            <h2 id="phase-heading">Progress by phase</h2>
            <Link className={styles.actionLink} href="/curriculum">Curriculum <ArrowRight size={15} aria-hidden="true" /></Link>
          </header>
          <ul className={styles.phaseList}>
            {learning.phases.map(({ id, title, topicCount, completedTopicCount, inProgressTopicCount }) => (
              <li key={id}>
                <Link className={styles.phase} href={`/curriculum#domain-${id}`}>
                  <span className={styles.phaseName}>{title}</span>
                  <span className={styles.phaseCount}>
                    {completedTopicCount}/{topicCount} studied
                    {inProgressTopicCount > 0 && <span> · {inProgressTopicCount} in progress</span>}
                  </span>
                  <div aria-hidden="true" className={styles.meter}>
                    <span style={{ width: `${100 * completedTopicCount / topicCount}%` }} />
                    <span className={styles.inProgressMeter} style={{ width: `${100 * inProgressTopicCount / topicCount}%` }} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="activity-heading" className={`${styles.panel} ${styles.activity}`}>
          <header className={styles.panelHeader}>
            <h2 id="activity-heading">Recently opened</h2>
            <History size={18} aria-hidden="true" />
          </header>
          {learning.recentTopics.length > 0 ? (
            <ol className={styles.rows}>
              {learning.recentTopics.map((item) => (
                <li key={item.topicId}>
                  <Link className={styles.row} href={item.lessonId ? getLessonHref(item.lessonId, item.topicId) : `/topics/${item.topicId}`}>
                    <span className={styles.rowTitle}>{item.title}</span>
                    <span className={styles.rowMeta}>
                      {progressStatus[item.status]} <span aria-hidden="true">·</span>{" "}
                      <time dateTime={item.lastViewedAt}>{activityDate.format(new Date(item.lastViewedAt))}</time>
                    </span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.empty}>The topics you open will appear here.</p>
          )}
        </section>

        <section aria-labelledby="quizzes-heading" className={`${styles.panel} ${styles.quizzes}`}>
          <header className={styles.panelHeader}>
            <h2 id="quizzes-heading">Recent quiz results</h2>
            <Link className={styles.actionLink} href="/quizzes">All quizzes <ArrowRight size={15} aria-hidden="true" /></Link>
          </header>
          {!quizzes ? (
            <p className={styles.empty}>Quiz results couldn’t load. Open Quizzes to try again.</p>
          ) : quizzes.recent.length > 0 ? (
            <ol className={styles.rows}>
              {quizzes.recent.map(({ id, quizId, score, totalQuestions, completedAt, quiz }) => (
                <li key={id}>
                  <Link className={`${styles.row} ${styles.quizRow}`} href={`/quizzes/${quizId}/attempts/${id}`}>
                    <span className={styles.rowTitle}>{quiz.title}</span>
                    <span className={styles.quizScore} aria-label={`${score} of ${totalQuestions} correct`}>{score}/{totalQuestions}</span>
                    <time className={styles.rowMeta} dateTime={completedAt.toISOString()}>{activityDate.format(completedAt)}</time>
                    <div aria-hidden="true" className={styles.meter}><span style={{ width: `${totalQuestions > 0 ? 100 * score / totalQuestions : 0}%` }} /></div>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.empty}>Take a quiz to see your score and reopen your answer feedback here.</p>
          )}
        </section>
      </div>
    </div>
  );
}
