import { ArrowRight, CircleHelp } from "lucide-react";
import Link from "next/link";
import { normalizeLearningQuery } from "@/features/curriculum/search-terms";
import { getDashboardLearningData } from "@/features/progress/service";
import { getQuizBestScores, getQuizCatalog } from "@/features/quizzes/service";
import { LiveFilterForm } from "@/components/live-filter-form";
import { getCurrentUserId } from "@/lib/current-user";
import { curriculumManifest, getTopic } from "@/lib/curriculum";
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
    <div className={`page-stack ${styles.page}`}>
      <header className="page-heading">
        <h1>Quizzes</h1>
        <p>{userId ? "Short knowledge checks, one per topic. Score 80% or more to count a topic toward mastery." : "Sign in to take knowledge checks and save your scores."}</p>
      </header>
      {!!quizzes?.length && (
        <>
          {userId && best && (
            <dl className={styles.stats} aria-label="Quiz progress">
              <div><dt className="legend">Passed</dt><dd className="readout">{passedCount}<small>/{quizzes.length}</small></dd></div>
              <div><dt className="legend">Attempted</dt><dd className="readout">{best.size}</dd></div>
              {recommended && !query && !phaseId && (
                <div className={styles.statsLink}>
                  <Link className="button-primary" href={"/quizzes/" + recommended.id}>
                    {learning?.resume ? "Quiz for your current topic" : "Start with"}: {recommended.topicTitle}<ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              )}
            </dl>
          )}
          <LiveFilterForm className={styles.filters} label="Quiz catalog" role="search">
            <label className={styles.search}>Search<input type="search" name="q" defaultValue={query} maxLength={100} placeholder="Topic or idea" /></label>
            <label>Phase<select name="phase" defaultValue={phaseId ?? ""}>
              <option value="">All phases</option>
              {curriculumManifest.domains.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select></label>
            <button className="button-secondary live-filter-submit" type="submit">Find quizzes</button>
            {(query || phaseId) && <Link className={styles.clear} href="/quizzes">Clear filters</Link>}
          </LiveFilterForm>
          <p aria-live="polite" className="filter-count">{shown} of {quizzes.length} quizzes</p>
          {phases.length === 0 && <p className={styles.meta}>No quizzes match these filters. <Link className="text-link" href="/quizzes">Clear filters</Link></p>}
          {phases.map(({ id, title, items }) => (
            <section className={styles.catalog} aria-labelledby={"quiz-phase-" + id} key={id}>
              <h2 className={styles.groupHeading} id={"quiz-phase-" + id}>{title}<span className="readout">{items.length}</span></h2>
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
        </>
      )}
      {!quizzes?.length && <section className="empty-state">
        <CircleHelp aria-hidden="true" size={22} /><h2>{quizzes ? "Knowledge checks are being prepared" : "Knowledge checks are temporarily unavailable"}</h2>
        <p>{quizzes ? "New quizzes will appear here as they are added." : "You can keep studying lessons and check back later."}</p>
        <Link className="button-primary" href="/curriculum">Explore the curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
      </section>}
    </div>
  );
}
