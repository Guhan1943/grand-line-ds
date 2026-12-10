import { ArrowLeft, Check, X } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuizAttemptFeedback } from "@/features/quizzes/service";
import { requireCurrentUserId } from "@/lib/current-user";

type AttemptPageProps = { params: Promise<{ quizId: string; attemptId: string }> };

export const metadata = { title: "Quiz feedback · Grand Line DSA" };

export default async function AttemptPage({ params }: AttemptPageProps) {
  const { quizId, attemptId } = await params;
  const quizHref = `/quizzes/${encodeURIComponent(quizId)}`;
  const userId = await requireCurrentUserId(`${quizHref}/attempts/${encodeURIComponent(attemptId)}`);
  const attempt = await getQuizAttemptFeedback(userId, quizId, attemptId);
  if (!attempt) notFound();

  return (
    <div className="page-stack reading-stack">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/quizzes">Quizzes</Link><span aria-hidden="true">/</span><Link href={quizHref}>{attempt.quizTitle}</Link>
      </nav>
      <header className="page-heading">
        <h1>{attempt.quizTitle} feedback</h1>
        <p>Completed <time dateTime={attempt.completedAt.toISOString()}>{attempt.completedAt.toLocaleString()}</time></p>
      </header>
      <section aria-labelledby="quiz-result-heading" className="quiz-result">
        <h2 id="quiz-result-heading">{attempt.score} of {attempt.totalQuestions} correct</h2>
        {!attempt.fromOriginalAttempt && attempt.questions.length > 0 && (
          <p>This earlier attempt shows the current question text alongside your original grade.</p>
        )}
        <Link className="button-secondary quiz-retry" href={`${quizHref}#quiz-questions`}>Try again</Link>
      </section>
      {attempt.questions.length > 0 ? (
        <ol aria-label="Question feedback" className="quiz-question-list">
          {attempt.questions.map((answer, index) => (
            <li className="quiz-question quiz-reviewed-question" key={answer.questionId}>
              <h2><span className="quiz-review-number">{index + 1}.</span> {answer.prompt}</h2>
              <p className={answer.isCorrect ? "quiz-review-correct" : "quiz-review-incorrect"}>
                {answer.isCorrect ? <Check aria-hidden="true" size={16} /> : <X aria-hidden="true" size={16} />}
                {answer.isCorrect ? "Correct" : "Incorrect"}
              </p>
              <dl className="quiz-review-answers">
                <div><dt>Your answer</dt><dd>{answer.selectedAnswer ?? "Unavailable"}</dd></div>
                {!answer.isCorrect && <div><dt>Correct answer</dt><dd>{answer.correctAnswer ?? "Unavailable"}</dd></div>}
              </dl>
              {answer.explanation && <p className="quiz-explanation">{answer.explanation}</p>}
              {!answer.isCorrect && answer.reviewLesson && (
                <Link className="text-link quiz-lesson-link" href={answer.reviewLesson.href}>Review {answer.reviewLesson.title}</Link>
              )}
            </li>
          ))}
        </ol>
      ) : <p className="student-feature-prompt">Answer feedback is unavailable for this attempt.</p>}
      <Link className="text-link" href={`${quizHref}#quiz-history-heading`}>
        <ArrowLeft aria-hidden="true" size={16} />Back to attempt history
      </Link>
    </div>
  );
}
