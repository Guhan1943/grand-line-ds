import { CountUp } from "@/components/count-up";
import { PhaseCourse, type PhaseSummary } from "@/features/dashboard/phase-course";
import { formatStudyTime } from "@/features/analytics/domain";
import { getActivityTrace, getLearningAnalytics } from "@/features/analytics/service";
import { Bookmark, CalendarDays, ChevronRight, CircleHelp, Plus, Puzzle, RotateCcw, SquareTerminal, StickyNote, Zap } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { redirect } from "next/navigation";
import { getProfile } from "@/features/workspace-services/service";
import { auth } from "@/auth";
import { getDashboardLearningData } from "@/features/progress/service";
import { getQuizCatalog } from "@/features/quizzes/service";
import { curriculumManifest, getLesson, getLessonHref, getPhaseShortTitle, getTopic } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "./dashboard.module.css";

export const metadata = { title: "Dashboard · Grand Line DSA" };

const activityDate = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
const weekday = new Intl.DateTimeFormat("en", { weekday: "narrow", timeZone: "UTC" });
const weekdayLong = new Intl.DateTimeFormat("en", { weekday: "long", month: "short", day: "numeric", timeZone: "UTC" });
const progressStatus = { IN_PROGRESS: "In progress", STUDIED: "Studied", MASTERED: "Mastered" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=%2Fdashboard");
  if (!session.user.id) redirect("/login?callbackUrl=%2Fdashboard");
  const userId = session.user.id;
  const [learning, quizCatalog, analytics, profile, trace] = await Promise.all([
    getDashboardLearningData(userId),
    readOptionalLearningData(() => getQuizCatalog()),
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
  const topicProgress = new Map(analytics?.topics.map((entry) => [entry.id, entry]));
  const percent = (part: number, whole: number) => whole > 0 ? Math.round((100 * part) / whole) : 0;
  const name = (profile?.name ?? session.user.name)?.trim().split(/\s+/)[0];

  const quizByTopic = new Map((quizCatalog ?? []).map((quiz) => [quiz.topicId, quiz]));
  const topicHref = (entry: { id: string; nextLessonId?: string | null }) => entry.nextLessonId ? getLessonHref(entry.nextLessonId, entry.id) : "/topics/" + entry.id;
  const phases: PhaseSummary[] = curriculumManifest.domains.map((phase, index) => {
    const topics = curriculumManifest.topics.filter(({ domainId }) => domainId === phase.id).map((entry) => {
      const stats = topicProgress.get(entry.id);
      return {
        id: entry.id, title: entry.title, completed: stats?.completed ?? 0, lessonCount: entry.coreLessonIds.length,
        mastery: stats?.mastery ?? "Keep learning", quizPassed: stats?.quiz === "Passed", hasQuiz: quizByTopic.has(entry.id),
        challenges: stats?.challenges ?? 0, masteredChallenges: stats?.masteredChallenges ?? 0,
        href: topicHref({ id: entry.id, nextLessonId: stats ? stats.nextLessonId : entry.coreLessonIds[0] }),
      };
    });
    const due = topics.find((entry) => entry.hasQuiz && !entry.quizPassed && entry.completed > 0) ?? topics.find((entry) => entry.hasQuiz && !entry.quizPassed);
    const quiz = due && quizByTopic.get(due.id);
    const shortTitle = getPhaseShortTitle(phase.id);
    return { id: phase.id, title: phase.title, shortTitle, index, topics, nextCheck: quiz ? { title: quiz.title, href: "/quizzes/" + quiz.id } : null };
  });
  const currentPhase = curriculumManifest.domains.find(({ id }) => id === topic?.domainId)?.id ?? phases[0].id;
  const days = trace ?? [];
  const active = (day: (typeof days)[number]) => day.studySeconds > 0 || day.lessons > 0 || day.quizzes > 0;
  const activeDays = days.filter(active).length;
  const week = days.slice(-7);
  const topicLessonsLeft = topic && !assessment && !courseComplete ? Math.max(0, topic.coreLessonIds.length - (topicProgress.get(topic.id)?.completed ?? 0)) : 0;
  const checksDue = phases.flatMap(({ topics }) => topics).filter((entry) => entry.hasQuiz && !entry.quizPassed && entry.completed >= entry.lessonCount && entry.lessonCount > 0);
  const nextCheck = phases.find(({ id }) => id === currentPhase)?.nextCheck ?? phases.find(({ nextCheck }) => nextCheck)?.nextCheck ?? null;
  const challengesOpen = analytics ? analytics.challengeTotal - analytics.challengeCompleted : 0;

  return (
    <div className={styles.dashboard}>
      <header className={styles.greeting}>
        <h1><span>Welcome{resume ? " back" : ""},</span> {name ? name + "!" : "learner!"}</h1>
      </header>

      <div className={styles.layout}>
        <div className={styles.main}>
          {analytics ? <PhaseCourse initialPhaseId={currentPhase} phases={phases} /> : (
            <p className={`${styles.card} ${styles.empty}`}>Progress couldn’t load. Your lessons are still available from the curriculum.</p>
          )}

          <section aria-labelledby="recent-heading" className={`${styles.card} ${styles.tableCard}`}>
            <header className={styles.cardHeader}>
              <h2 id="recent-heading">Recently opened</h2>
              <span className={styles.headerTools}>
                <Link aria-label={`${learning.bookmarkCount} bookmarks`} className={styles.countLink} href="/bookmarks"><Bookmark aria-hidden="true" size={14} />{learning.bookmarkCount}</Link>
                <Link aria-label={`${learning.noteCount} notes`} className={styles.countLink} href="/notes"><StickyNote aria-hidden="true" size={14} />{learning.noteCount}</Link>
                <Link aria-label="Browse the curriculum" className={styles.roundButton} href="/curriculum"><Plus aria-hidden="true" size={16} /></Link>
              </span>
            </header>
            {learning.recentTopics.length > 0 ? (
              <div className={styles.tableScroll}>
                <table className={styles.table}>
                  <thead>
                    <tr><th scope="col">Topic</th><th scope="col">Phase</th><th scope="col">Status</th><th scope="col">Opened</th><th scope="col">Core lessons</th></tr>
                  </thead>
                  <tbody>
                    {learning.recentTopics.map((item) => {
                      const meta = getTopic(item.topicId);
                      const phaseIndex = curriculumManifest.domains.findIndex(({ id }) => id === meta?.domainId);
                      const stats = topicProgress.get(item.topicId);
                      const done = stats?.completed ?? 0;
                      const total = meta?.coreLessonIds.length ?? 0;
                      return (
                        <tr key={item.topicId} style={{ "--lane": `var(--ch${phaseIndex + 1})` } as CSSProperties}>
                          <th scope="row">
                            <Link className={styles.topicCell} href={item.lessonId ? getLessonHref(item.lessonId, item.topicId) : `/topics/${item.topicId}`}>
                              <span aria-hidden="true" className={styles.topicAvatar}>{item.title.slice(0, 1)}</span>{item.title}
                            </Link>
                          </th>
                          <td>{curriculumManifest.domains[phaseIndex]?.title ?? "—"}</td>
                          <td><span className={styles.tag} data-status={item.status}>{progressStatus[item.status]}</span></td>
                          <td><time dateTime={item.lastViewedAt}>{activityDate.format(new Date(item.lastViewedAt))}</time></td>
                          <td className={styles.progressCell}><span className="readout">{done}<small>/{total}</small></span><span className={styles.percent} data-done={done >= total && total > 0 ? "true" : undefined}>{percent(done, total)}%</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className={styles.empty}>Topics you open will be listed here so you can jump back in.</p>
            )}
          </section>
        </div>

        <aside aria-label="Today" className={styles.rail}>
          <section aria-labelledby="activity-heading" className={styles.card}>
            <header className={styles.cardHeader}>
              <h2 id="activity-heading">Activity</h2>
              <Link aria-label="Open the full activity log" className={styles.roundButton} href="/activity"><CalendarDays aria-hidden="true" size={16} /></Link>
            </header>
            <p className={styles.bigFigure}>
              <span className={styles.bigNumber}><CountUp value={activeDays} /></span>
              <span className={styles.bigLabel}>{activeDays === 1 ? "day" : "days"} active<br />last 12 weeks</span>
            </p>
            <ol aria-label="Last 7 days" className={styles.week}>
              {week.map((day, index) => {
                const date = new Date(day.date);
                const on = active(day);
                return (
                  <li data-active={on || undefined} data-today={index === week.length - 1 || undefined} key={day.date} title={weekdayLong.format(date)}>
                    {on ? <Zap aria-hidden="true" size={16} /> : <span aria-hidden="true">{weekday.format(date)}</span>}
                    <span className="sr-only">{weekdayLong.format(date)}: {on ? "active" : "no activity"}</span>
                  </li>
                );
              })}
            </ol>
            {analytics && <p className={styles.caption}>{formatStudyTime(analytics.studySeconds)} studied in the last 30 days</p>}
          </section>

          <section aria-labelledby="plan-heading" className={styles.card}>
            <header className={styles.cardHeader}><h2 id="plan-heading">Today’s plan</h2></header>
            <ol className={styles.tasks}>
              <li>
                <span aria-hidden="true" className={styles.taskIcon}><RotateCcw size={17} /></span>
                <span className={styles.taskText}>
                  <small>{assessment ? "Lessons done" : courseComplete ? "Core path complete" : `${topicLessonsLeft} ${topicLessonsLeft === 1 ? "lesson" : "lessons"} left in ${topic?.title ?? "this topic"}`}</small>
                  <Link href={nextHref}>{title}</Link>
                </span>
                <span className={styles.chip}>{lessonNumber > 0 && !assessment ? <>{lessonNumber}<small>/{topic?.coreLessonIds.length}</small></> : "—"}</span>
              </li>
              <li>
                <span aria-hidden="true" className={styles.taskIcon}><CircleHelp size={17} /></span>
                <span className={styles.taskText}>
                  <small>{checksDue.length ? `${checksDue.length} ${checksDue.length === 1 ? "check" : "checks"} ready to take` : "Next knowledge check"}</small>
                  {nextCheck ? <Link href={nextCheck.href}>{nextCheck.title}</Link> : <Link href="/quizzes">Knowledge checks</Link>}
                </span>
                <span className={styles.chip}>{checksDue.length}</span>
              </li>
              <li>
                <span aria-hidden="true" className={styles.taskIcon} data-accent="true"><Puzzle size={17} /></span>
                <span className={styles.taskText}>
                  <small>{challengesOpen} {challengesOpen === 1 ? "challenge" : "challenges"} open</small>
                  <Link href="/practice">Practice challenges</Link>
                </span>
                <span className={styles.chip}>{challengesOpen}</span>
              </li>
            </ol>
            <Link className={`button-primary ${styles.fullButton}`} href={nextHref}>{action}</Link>
          </section>

          {!assessment && !courseComplete && (
            <section aria-labelledby="lab-heading" className={styles.card}>
              <header className={styles.cardHeader}>
                <h2 id="lab-heading">Trace it in the Java Lab</h2>
                <Link aria-label={`Trace ${lesson.title} in the Java Lab`} className={styles.roundButton} href={"/visualizer?lesson=" + lesson.id}><ChevronRight aria-hidden="true" size={16} /></Link>
              </header>
              <Link className={styles.labTile} href={"/visualizer?lesson=" + lesson.id}>
                <span aria-hidden="true" className={styles.labPreview}><SquareTerminal size={26} /></span>
                <span>
                  <span className={styles.tag}>{topic?.title ?? "Java"}</span>
                  <strong>{lesson.title}</strong>
                  <small>Step through the code and watch each variable change.</small>
                </span>
              </Link>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
