import { ArrowRight, CircleHelp } from "lucide-react";
import Link from "next/link";
import { normalizeLearningQuery } from "@/features/curriculum/search-terms";
import { getDashboardLearningData } from "@/features/progress/service";
import { getQuizCatalog } from "@/features/quizzes/service";
import { getCurrentUserId } from "@/lib/current-user";
import { curriculumManifest, getTopic } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "../practice/practice.module.css";

export const metadata = { title: "Knowledge Checks · Grand Line DSA" };
export const dynamic = "force-dynamic";

export default async function QuizzesPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; phase?: string | string[] }> }) {
  const [quizzes, userId, filters] = await Promise.all([readOptionalLearningData(getQuizCatalog), getCurrentUserId(), searchParams]);
  const learning = userId ? await readOptionalLearningData(() => getDashboardLearningData(userId)) : null;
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

  return (
    <div className="page-stack">
      <header className="page-heading">
        <h1>Quizzes</h1>
        <p>{userId ? "Test what you remember and get feedback on each answer." : "Sign in to take knowledge checks and save your scores."}</p>
      </header>
      {!!quizzes?.length && (
        <>
          {userId && recommended && !query && !phaseId && <section className={styles.panel} aria-labelledby="current-topic-quiz">
            <h2 id="current-topic-quiz">{learning?.resume ? "Quiz for your current topic" : "First quiz on the learning path"}</h2>
            <Link className="button-primary" href={"/quizzes/" + recommended.id}>
              {recommended.title}<ArrowRight aria-hidden="true" size={16} />
            </Link>
          </section>}
          <form action="/quizzes" method="get" className={styles.filters} role="search" aria-label="Quiz catalog">
            <label>Search quizzes<input type="search" name="q" defaultValue={query} maxLength={100} /></label>
            <label>Phase<select name="phase" defaultValue={phaseId ?? ""}>
              <option value="">All phases</option>
              {curriculumManifest.domains.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select></label>
            <button className="button-primary" type="submit">Find quizzes</button>
            {(query || phaseId) && <Link className="button-secondary" href="/quizzes">Clear filters</Link>}
          </form>
          {phases.length === 0 && <p>No quizzes match your filters.</p>}
          {phases.map(({ id, title, items }) => (
            <section className={styles.stack} aria-labelledby={"quiz-phase-" + id} key={id}>
              <h2 id={"quiz-phase-" + id}>{title}</h2>
              <ol className="quiz-catalog">
                {items.map((quiz) => <li className="quiz-catalog-card" key={quiz.id}>
                  <div>
                    <h3>{quiz.title}</h3>
                    <p>{quiz.description}</p>
                    <small>{quiz.questionCount} questions</small>
                  </div>
                  <Link className="button-secondary" href={"/quizzes/" + quiz.id} aria-label={(userId ? "Start " : "Sign in to take ") + quiz.title}>
                    {userId ? "Start quiz" : "Sign in to take quiz"}<ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </li>)}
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
