import { ArrowRight, CircleHelp } from "lucide-react";
import Link from "next/link";
import { getQuizCatalog } from "@/features/quizzes/service";

export const metadata = { title: "Knowledge Checks · Grand Line DSA" };
export const dynamic = "force-dynamic";

export default async function QuizzesPage() {
  const quizzes = await getQuizCatalog();
  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="page-context">Knowledge checks</p>
        <h1>Quizzes</h1>
        <p>Practice key ideas from the curriculum. Sign in to save each attempt and review your answers.</p>
      </header>
      {quizzes.length ? <ol className="quiz-catalog">
        {quizzes.map((quiz) => <li className="quiz-catalog-card" key={quiz.id}>
          <div><p className="page-context">{quiz.topicTitle}</p><h2>{quiz.title}</h2><p>{quiz.description}</p><small>{quiz.questionCount} questions</small></div>
          <Link className="button-secondary" href={`/quizzes/${quiz.id}`}>Start check<ArrowRight aria-hidden="true" size={16} /></Link>
        </li>)}
      </ol> : <section className="empty-state">
        <CircleHelp aria-hidden="true" size={22} /><h2>Knowledge checks are being prepared</h2>
        <p>As quizzes are added to topics, they’ll appear here.</p><Link className="button-primary" href="/curriculum">Explore the curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
      </section>}
    </div>
  );
}
