import type { CSSProperties } from "react";
import { ArrowRight, CircleHelp } from "lucide-react";
import Link from "next/link";
import { normalizeLearningQuery } from "@/features/curriculum/search-terms";
import { getDashboardLearningData } from "@/features/progress/service";
import { getQuizBestScores, getQuizCatalog } from "@/features/quizzes/service";
import { LiveFilterForm } from "@/components/live-filter-form";
import { getCurrentUserId } from "@/lib/current-user";
import { curriculumManifest, getTopic, getPhaseShortTitle } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "../practice/practice.module.css";

export const metadata = { title: "Knowledge Checks · Grand Line DSA" };
export const dynamic = "force-dynamic";

export default async function QuizzesPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; phase?: string | string[] }> }) {
  const [quizzes, userId, filters] = await Promise.all([readOptionalLearningData(getQuizCatalog), getCurrentUserId(), searchParams]);
  const [learning, best] = userId ? await Promise.all([
    readOptionalLearningData(() => getDashboardLearningData(userId)),
    readOptionalLearningData(() => getQuizBestScores(userId)),
  ]) : [null, null];
  const query = typeof filters.q === "string" ? filters.q.trim().slice(0, 100) : "";
  const phaseId = curriculumManifest.domains.find(({ id }) => id === filters.phase)?.id;
  const terms = normalizeLearningQuery(query).split(/\s+/).filter(Boolean);
  const byTopic = new Map(curriculumManifest.topics.map(({ id }, index) => [id, index]));
  const ordered = [...(quizzes ?? [])].sort((a, b) => (byTopic.get(a.topicId) ?? 0) - (byTopic.get(b.topicId) ?? 0));
  const latestTopic = learning?.resume?.topicId ?? curriculumManifest.topics[0]?.id;
  const recommended = ordered.find(({ topicId }) => topicId === latestTopic);
  const phases = curriculumManifest.domains.flatMap((phase) => {
    if (phaseId && phase.id !== phaseId) return [];
    const items = ordered.filter((quiz) => getTopic(quiz.topicId)?.domainId === phase.id &&
      terms.every((term) => normalizeLearningQuery([quiz.title, quiz.topicTitle, quiz.description].join(" ")).includes(term)));
    return items.length ? [{ ...phase, items }] : [];
  });

  const shown = phases.reduce((sum, { items }) => sum + items.length, 0);
  const passedCount = best ? [...best.values()].filter(({ score, totalQuestions }) => score * 5 >= totalQuestions * 4).length : 0;

  return (
    <div className="page-stack page-wide">
      <header className="page-heading">
        <h1>Quizzes</h1>
        <p>{userId ? "Short knowledge checks, one per topic. Score 80% or more to count a topic toward mastery." : "Sign in to take knowledge checks and save your scores."}</p>
      </header>
      {!!quizzes?.length && (
        <div className="page-grid">
        <div className="page-main">
          <section aria-label="Filters" className="card">
          <LiveFilterForm className={styles.filters} label="Quiz catalog" role="search">
            <label className={styles.search}>Search<input type="search" name="q" defaultValue={query} maxLength={100} placeholder="Topic or idea" /></label>
            <fieldset className={styles.segmentedField}>
              <legend>Phase</legend>
              <div className="segmented">
                <label className="segmented-item"><input defaultChecked={!phaseId} name="phase" type="radio" value="" />All phases</label>
                {curriculumManifest.domains.map(({ id, title }, index) => (
                  <label className="segmented-item" key={id} style={{ "--lane": `var(--ch${index + 1})` } as CSSProperties} title={title}>
                    <input defaultChecked={phaseId === id} name="phase" type="radio" value={id} />
                    <span aria-hidden="true" className="segmented-dot" />
                    <span aria-hidden="true">{getPhaseShortTitle(id)}</span><span className="sr-only">{title}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button className="button-secondary live-filter-submit" type="submit">Find quizzes</button>
            {(query || phaseId) && <Link className={styles.clear} href="/quizzes">Clear filters</Link>}
          </LiveFilterForm>
          <p aria-live="polite" className="filter-count">{shown} of {quizzes.length} quizzes</p>
          </section>
          {phases.length === 0 && <p className={styles.meta}>No quizzes match these filters. <Link className="text-link" href="/quizzes">Clear filters</Link></p>}
          {phases.map(({ id, title, items }) => (
            <section className="card" aria-labelledby={"quiz-phase-" + id} key={id}>
              <header className="card-header">
                <h2 id={"quiz-phase-" + id}>{title}</h2>
                <span className="count-pill">{items.length} {items.length === 1 ? "quiz" : "quizzes"}</span>
              </header>
              <ol className={styles.list}>
                {items.map((quiz) => {
                  const record = best?.get(quiz.id);
                  const passed = record ? record.score * 5 >= record.totalQuestions * 4 : false;
                  return (
                    <li key={quiz.id}>
                      <Link className={styles.quizLink} href={"/quizzes/" + quiz.id} aria-label={(userId ? (record ? "Retake " : "Start ") : "Sign in to take ") + quiz.title}>
                        <span className={styles.listCopy}>
                          <strong>{quiz.title}</strong>
                          <span className={styles.meta}>{quiz.description}</span>
                        </span>
                        <span className={`readout ${styles.quizCount}`}>{quiz.questionCount} Q</span>
                        {userId && (record
                          ? <span className={styles.stamp} data-status={passed ? "Mastered" : "Attempted"}>{passed ? "Passed" : "Best"} {record.score}/{record.totalQuestions}</span>
                          : <span className={styles.dash}><span aria-hidden="true">—</span><span className="sr-only">Not taken</span></span>)}
                        <ArrowRight aria-hidden="true" size={17} />
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
        <aside aria-label="Quiz progress" className="page-rail">
          <section aria-labelledby="quiz-progress-heading" className="card">
            <header className="card-header"><h2 id="quiz-progress-heading">Your scores</h2></header>
            {userId && best ? (
              <>
                <p className="big-figure">
                  <span className="big-number">{passedCount}<small>/{quizzes.length}</small></span>
                  <span className="big-label">checks<br />passed</span>
                </p>
                <dl className="meter-grid">
                  <div className="meter-tile"><dt>Attempted</dt><dd className="readout">{best.size}</dd></div>
                  <div className="meter-tile"><dt>Pass mark</dt><dd className="readout">80%</dd></div>
                </dl>
              </>
            ) : (
              <p className="card-note"><Link className="text-link" href="/login?callbackUrl=%2Fquizzes">Sign in</Link> to take knowledge checks and keep your best scores.</p>
            )}
          </section>
          {userId && recommended && (
            <section aria-labelledby="recommended-heading" className="card">
              <header className="card-header"><h2 id="recommended-heading">{learning?.resume ? "For your current topic" : "Start here"}</h2></header>
              <Link className="tile" href={"/quizzes/" + recommended.id}>
                <span className="tile-copy"><small>{recommended.topicTitle}</small><strong>{recommended.title}</strong></span>
                <span aria-hidden="true" className="tile-icon"><ArrowRight size={16} /></span>
              </Link>
              <Link className="button-primary" href={"/quizzes/" + recommended.id}>Take this check</Link>
            </section>
          )}
        </aside>
        </div>
      )}
      {!quizzes?.length && <section className="empty-state">
        <CircleHelp aria-hidden="true" size={22} /><h2>{quizzes ? "Knowledge checks are being prepared" : "Knowledge checks are temporarily unavailable"}</h2>
        <p>{quizzes ? "New quizzes will appear here as they are added." : "You can keep studying lessons and check back later."}</p>
        <Link className="button-primary" href="/curriculum">Explore the curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
      </section>}
    </div>
  );
}
