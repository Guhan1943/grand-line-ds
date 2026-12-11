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

  return (
    <div className="page-stack reading-stack">
      <nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/quizzes">Quizzes</Link><span aria-hidden="true">/</span><Link href={`/topics/${quiz.topicId}`}>{quiz.topicTitle}</Link></nav>
      <header className="page-heading">
        <p className="page-context">{quiz.topicTitle}</p><h1>{quiz.title}</h1><p>{quiz.description}</p>
        <div className="quiz-meta">
          <span>{quiz.questions.length} questions</span>
          {history.length > 0 && <a href="#quiz-history-heading">View attempt history</a>}
        </div>
      </header>
      <QuizRunner userId={userId} quizId={quiz.id} questions={quiz.questions} />
      <section className="quiz-history" aria-labelledby="quiz-history-heading">
        <h2 id="quiz-history-heading" tabIndex={-1}><Clock3 aria-hidden="true" size={17} />Attempt history</h2>
        {history.length ? (
          <ol>
            {history.map((attempt) => {
              const score = `${attempt.score} of ${attempt.totalQuestions} correct`;
              const date = attempt.completedAt?.toLocaleString() ?? "";
              return (
                <li key={attempt.id}>
                  <div className="quiz-history-entry">
                    <strong>{score}</strong>
                    <time dateTime={attempt.completedAt?.toISOString()}>{date}</time>
                  </div>
                  <Link
                    aria-label={`Review answers for ${score}, ${date}`}
                    className="button-secondary"
                    href={`/quizzes/${quiz.id}/attempts/${attempt.id}`}
                    prefetch={false}
                  >
                    Review answers
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : <p>Your saved attempts will appear here.</p>}
      </section>
      <Link className="text-link" href={`/topics/${quiz.topicId}`}><ArrowLeft aria-hidden="true" size={15} />Back to {quiz.topicTitle}</Link>
    </div>
  );
}
