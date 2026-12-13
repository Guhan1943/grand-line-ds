import { ActivityTrace } from "@/features/analytics/activity-trace";
import { PhaseLanes } from "@/features/analytics/phase-lanes";
import { analyticsWindowDays, formatStudyTime } from "@/features/analytics/domain";
import { getActivityTrace, getLearningAnalytics } from "@/features/analytics/service";
import { ArrowRight, Bookmark, Play, SquareTerminal, StickyNote } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getProfile } from "@/features/workspace-services/service";
import { auth } from "@/auth";
import { getDashboardLearningData } from "@/features/progress/service";
import { getDashboardQuizData } from "@/features/quizzes/service";
import { curriculumManifest, getLesson, getLessonHref, getTopic } from "@/lib/curriculum";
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
  const [learning, quizzes, analytics, profile, trace] = await Promise.all([
    getDashboardLearningData(userId),
    readOptionalLearningData(() => getDashboardQuizData(userId)),
    readOptionalLearningData(() => getLearningAnalytics(userId)),
    readOptionalLearningData(() => getProfile(userId)),
    readOptionalLearningData(() => getActivityTrace(userId)),
  ]);
  const resume = learning.resume;
  const progress = analytics?.topics.find(({ id }) => id === resume?.topicId);
  const resumeCompleted = Boolean(resume && progress?.completedLessonIds.includes(resume.id));
  const assessment = resumeCompleted && progress?.mastery === "Ready to verify" ? progress : null;
  const currentTopicIndex = analytics?.topics.findIndex(({ id }) => id === resume?.topicId) ?? -1;
  const next = progress?.nextLessonId ? progress
    : analytics?.topics.slice(currentTopicIndex + 1).find(({ nextLessonId }) => nextLessonId)
      ?? analytics?.topics.find(({ nextLessonId }) => nextLessonId);
  const continuing = Boolean(resume && !resumeCompleted);
  const nextLesson = next?.nextLessonId && getLesson(next.nextLessonId);
  const lesson = (continuing ? resume : nextLesson) || curriculumManifest.lessons[0];
  const topic = getTopic(continuing ? resume!.topicId : next?.id ?? curriculumManifest.topics[0].id);
  const courseComplete = Boolean(analytics && analytics.lessonsCompleted === analytics.lessonsTotal && !assessment);
  const nextHref = assessment ? "/topics/" + assessment.id : courseComplete ? "/activity" : getLessonHref(lesson.id, topic?.id);
  const title = assessment?.title ?? (courseComplete ? "Core path complete" : lesson.title);
  const action = assessment ? "Review topic and take a check" : courseComplete ? "Review your activity" : continuing ? "Resume lesson" : resume ? "Start next lesson" : "Start lesson";
  const lessonNumber = (topic?.coreLessonIds.indexOf(lesson.id) ?? -1) + 1;
  const corePath = curriculumManifest.topics.flatMap(({ coreLessonIds }) => coreLessonIds);
  const pathPosition = corePath.indexOf(lesson.id) + 1;
  const onDeck = assessment || courseComplete ? [] : corePath.slice(pathPosition, pathPosition + 3).flatMap((id) => {
    const entry = getLesson(id);
    const owner = curriculumManifest.topics.find(({ coreLessonIds }) => coreLessonIds.includes(id));
    return entry ? [{ id, title: entry.title, topic: owner?.title, href: getLessonHref(id, owner?.id) }] : [];
  });
  const topicProgress = new Map(analytics?.topics.map((entry) => [entry.id, entry]));
  const percent = (part: number, whole: number) => whole > 0 ? Math.round((100 * part) / whole) : 0;
  const inProgress = analytics?.topics.filter(({ completed, lessonCount }) => completed > 0 && completed < lessonCount).length ?? 0;
  const name = (profile?.name ?? session.user.name)?.trim().split(/\s+/)[0];

  return (
    <div className={styles.dashboard}>
      <header className="page-heading">
        <h1>Dashboard</h1>
        {name && <p>Welcome{resume ? " back" : ""}, {name}. {courseComplete ? "The core path is complete." : "Your next step is on the main display."}</p>}
      </header>

      <div className={styles.frontPanel}>
        <section aria-labelledby="next-heading" className={`display-window ${styles.mainDisplay}`}>
          <h2 id="next-heading" className={styles.nextTitle}>{title}</h2>
          <p className={styles.status}>
            <span className={styles.lamp} data-state={assessment ? "check" : courseComplete ? "done" : "run"} aria-hidden="true" />
            {assessment ? "verify" : courseComplete ? "complete" : continuing ? "resume" : resume ? "next" : "ready"}
          </p>
          {!assessment && !courseComplete && topic && (
            <p className={styles.nextMeta}>
              <span>{topic.title}</span>
              {lessonNumber > 0 && <span>Lesson {lessonNumber} of {topic.coreLessonIds.length}</span>}
              {pathPosition > 0 && <span>Step {pathPosition} of {corePath.length} on the core path</span>}
            </p>
          )}
          {assessment && <p className={styles.nextMeta}><span>All core lessons done. Pass the knowledge check to master this topic.</span></p>}
          <ol aria-label="Core path by topic" className={styles.ruler}>
            {curriculumManifest.topics.map((entry) => {
              const done = topicProgress.get(entry.id)?.completed ?? 0;
              return (
                <li
                  data-current={entry.id === topic?.id ? "true" : undefined}
                  key={entry.id}
                  style={{ flexGrow: Math.max(1, entry.coreLessonIds.length) }}
                  title={`${entry.title}: ${done} of ${entry.coreLessonIds.length} core lessons`}
                >
                  <span style={{ width: `${percent(done, entry.coreLessonIds.length)}%` }} />
                  <span className="sr-only">{entry.title}: {done} of {entry.coreLessonIds.length} core lessons</span>
                </li>
              );
            })}
          </ol>
          <div className={styles.keys}>
            <Link className="button-primary" href={nextHref}><Play size={16} aria-hidden="true" />{action}</Link>
            {!assessment && !courseComplete && (
              <Link className="button-secondary" href={"/visualizer?lesson=" + lesson.id}>
                <SquareTerminal size={16} aria-hidden="true" /> Trace it in the Java Lab
              </Link>
            )}
          </div>
          {onDeck.length > 0 && (
            <div className={styles.deck}>
              <h3 className="legend">On deck</h3>
              <ol>
                {onDeck.map((entry, index) => (
                  <li key={entry.id}>
                    <Link href={entry.href}>
                      <span className={styles.deckIndex}>+{index + 1}</span>
                      <span>{entry.title}</span>
                      {entry.topic && entry.topic !== topic?.title && <small>{entry.topic}</small>}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        <section aria-label="Readouts" className={styles.readouts}>
          {analytics ? (
            <dl>
              <div>
                <dt className="legend">Core lessons</dt>
                <dd className="readout">{analytics.lessonsCompleted}<small>/{analytics.lessonsTotal}</small></dd>
                <dd className={styles.caption}>{percent(analytics.lessonsCompleted, analytics.lessonsTotal)}% of the core path</dd>
              </div>
              <div>
                <dt className="legend">Topics mastered</dt>
                <dd className="readout">{analytics.masteryCount}<small>/{analytics.topics.length}</small></dd>
                <dd className={styles.caption}>{inProgress} {inProgress === 1 ? "topic" : "topics"} under way</dd>
              </div>
              <div>
                <dt className="legend">Study time · {analyticsWindowDays} days</dt>
                <dd className="readout">{formatStudyTime(analytics.studySeconds)}</dd>
                <dd className={styles.caption}>{analytics.sessions} {analytics.sessions === 1 ? "session" : "sessions"}</dd>
              </div>
              <div>
                <dt className="legend">Challenges passed</dt>
                <dd className="readout">{analytics.challengeCompleted}<small>/{analytics.challengeTotal}</small></dd>
                <dd className={styles.caption}><Link href="/practice">Open practice</Link></dd>
              </div>
            </dl>
          ) : <p className={styles.empty}>Progress readouts couldn’t load. Your lessons are still available.</p>}
        </section>
      </div>

      <section aria-labelledby="trace-heading" className={styles.panel}>
        <header className={styles.panelHeader}>
          <h2 id="trace-heading">Activity, last 12 weeks</h2>
          <Link className={styles.actionLink} href="/activity">Full activity log <ArrowRight size={15} aria-hidden="true" /></Link>
        </header>
        {trace ? <ActivityTrace days={trace} /> : <p className={styles.empty}>Activity couldn’t load. Try again in a moment.</p>}
      </section>

      {analytics && (
        <section aria-labelledby="phase-heading" className={styles.panel}>
          <header className={styles.panelHeader}>
            <h2 id="phase-heading">Progress by phase</h2>
            <Link className={styles.actionLink} href="/curriculum">Curriculum <ArrowRight size={15} aria-hidden="true" /></Link>
          </header>
          <PhaseLanes topics={analytics.topics} />
        </section>
      )}

      <div className={styles.panels}>
        <section aria-labelledby="quizzes-heading" className={styles.panel}>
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
                  <Link className={styles.row} href={`/quizzes/${quizId}/attempts/${id}`}>
                    <span className={styles.rowTitle}>{quiz.title}</span>
                    <time className={styles.rowMeta} dateTime={completedAt.toISOString()}>{activityDate.format(completedAt)}</time>
                    <span
                      aria-label={`${score} of ${totalQuestions} correct`}
                      className={styles.stamp}
                      data-pass={totalQuestions > 0 && score * 5 >= totalQuestions * 4 ? "true" : "false"}
                    >{score}/{totalQuestions}</span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.empty}>No quiz submitted yet. Each topic has a short knowledge check; your scores and answer feedback collect here.</p>
          )}
        </section>

        <section aria-labelledby="recent-heading" className={styles.panel}>
          <header className={styles.panelHeader}>
            <h2 id="recent-heading">Recently opened</h2>
            <span className={styles.saved}>
              <Link href="/bookmarks"><Bookmark size={14} aria-hidden="true" />{learning.bookmarkCount}<span className="sr-only"> bookmarks</span></Link>
              <Link href="/notes"><StickyNote size={14} aria-hidden="true" />{learning.noteCount}<span className="sr-only"> notes</span></Link>
            </span>
          </header>
          {learning.recentTopics.length > 0 ? (
            <ol className={styles.rows}>
              {learning.recentTopics.map((item) => (
                <li key={item.topicId}>
                  <Link className={styles.row} href={item.lessonId ? getLessonHref(item.lessonId, item.topicId) : `/topics/${item.topicId}`}>
                    <span className={styles.rowTitle}>{item.title}</span>
                    <time className={styles.rowMeta} dateTime={item.lastViewedAt}>{activityDate.format(new Date(item.lastViewedAt))}</time>
                    <span className={styles.stamp} data-status={item.status}>{progressStatus[item.status]}</span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.empty}>Topics you open will be listed here so you can jump back in.</p>
          )}
        </section>
      </div>
    </div>
  );
}
