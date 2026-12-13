import { ArrowLeft, Clock3 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuizRunner } from "@/features/quizzes/quiz-runner";
import { getQuizForTaking, getQuizHistory } from "@/features/quizzes/service";
import { requireCurrentUserId } from "@/lib/current-user";

type QuizPageProps = { params: Promise<{ quizId: string }> };

export const metadata = { title: "Knowledge Check · Grand Line DSA" };

export default async function QuizPage({ params }: QuizPageProps) {
  const { quizId } = await params;
  const userId = await requireCurrentUserId(`/quizzes/${quizId}`);
  const quiz = await getQuizForTaking(quizId);
  if (!quiz) notFound();
  const history = await getQuizHistory(userId, quiz.id);

  const bestScore = history.reduce((top, attempt) => Math.max(top, attempt.score ?? 0), 0);
  const total = quiz.questions.length;

  return (
    <div className="page-stack page-wide">
      <nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/quizzes">Quizzes</Link><span aria-hidden="true">/</span><Link href={`/topics/${quiz.topicId}`}>{quiz.topicTitle}</Link></nav>
      <header className="page-heading">
        <h1>{quiz.title}</h1><p>{quiz.description}</p>
      </header>
      <div className="page-grid">
        <div className="page-main">
          <QuizRunner userId={userId} quizId={quiz.id} questions={quiz.questions} />
        </div>
        <aside aria-label="About this check" className="page-rail">
          <section aria-labelledby="quiz-about-heading" className="card">
            <header className="card-header">
              <h2 id="quiz-about-heading">This check</h2>
              <Link aria-label={`Back to ${quiz.topicTitle}`} className="round-button" href={`/topics/${quiz.topicId}`}><ArrowLeft aria-hidden="true" size={16} /></Link>
            </header>
            <p className="big-figure">
              <span className="big-number">{history.length ? <>{bestScore}<small>/{total}</small></> : total}</span>
              <span className="big-label">{history.length ? <>best<br />score</> : <>questions<br />to answer</>}</span>
            </p>
            <dl className="meter-grid">
              <div className="meter-tile"><dt>Attempts</dt><dd className="readout">{history.length}</dd></div>
              <div className="meter-tile"><dt>Pass mark</dt><dd className="readout">80%</dd></div>
            </dl>
            <p className="card-note">Keys: 1–4 choose an answer, Enter moves on, ← goes back.</p>
          </section>
          <section className="card" aria-labelledby="quiz-history-heading">
            <header className="card-header"><h2 id="quiz-history-heading" tabIndex={-1}>Attempt history</h2><Clock3 aria-hidden="true" size={18} /></header>
            {history.length ? (
              <ol className="tile-list">
                {history.map((attempt) => {
                  const score = `${attempt.score} of ${attempt.totalQuestions} correct`;
                  const date = attempt.completedAt?.toLocaleString() ?? "";
                  const passed = attempt.totalQuestions > 0 && (attempt.score ?? 0) * 5 >= attempt.totalQuestions * 4;
                  return (
                    <li key={attempt.id}>
                      <Link aria-label={`Review answers for ${score}, ${date}`} className="tile" href={`/quizzes/${quiz.id}/attempts/${attempt.id}`} prefetch={false}>
                        <span className="tile-copy"><strong>{score}</strong><small><time dateTime={attempt.completedAt?.toISOString()}>{date}</time></small></span>
                        <span className="soft-tag" data-tone={passed ? "ok" : undefined}>{passed ? "Passed" : "Review"}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            ) : <p className="card-note">Your saved attempts will appear here.</p>}
          </section>
        </aside>
      </div>
    </div>
  );
}
