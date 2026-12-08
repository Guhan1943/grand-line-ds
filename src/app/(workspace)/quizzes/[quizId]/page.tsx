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
    <div className="page-stack">
      <nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/quizzes">Quizzes</Link><span aria-hidden="true">/</span><Link href={`/topics/${quiz.topicId}`}>{quiz.topicTitle}</Link></nav>
      <header className="page-heading">
        <p className="page-context">{quiz.topicTitle}</p><h1>{quiz.title}</h1><p>{quiz.description}</p>
        <div className="quiz-meta"><span>{quiz.questions.length} questions</span><span>One attempt at a time</span></div>
      </header>
      <QuizRunner quizId={quiz.id} questions={quiz.questions} />
      <section className="quiz-history" aria-labelledby="quiz-history-heading">
        <h2 id="quiz-history-heading"><Clock3 aria-hidden="true" size={17} />Recent attempts</h2>
        {history.length ? <ol>{history.map((attempt) => <li key={attempt.id}><span>{attempt.score} of {attempt.totalQuestions} correct</span><time dateTime={attempt.completedAt?.toISOString()}>{attempt.completedAt?.toLocaleString()}</time></li>)}</ol> : <p>Your saved attempts will appear here.</p>}
      </section>
      <Link className="text-link" href={`/topics/${quiz.topicId}`}><ArrowLeft aria-hidden="true" size={15} />Back to {quiz.topicTitle}</Link>
    </div>
  );
}
