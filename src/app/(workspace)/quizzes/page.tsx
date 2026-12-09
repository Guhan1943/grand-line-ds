import { ArrowRight, CircleHelp } from "lucide-react";
import Link from "next/link";
import { getQuizCatalog } from "@/features/quizzes/service";
import { readOptionalLearningData } from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/current-user";

export const metadata = { title: "Knowledge Checks · Grand Line DSA" };
export const dynamic = "force-dynamic";

export default async function QuizzesPage() {
  const [quizzes, userId] = await Promise.all([readOptionalLearningData(getQuizCatalog), getCurrentUserId()]);
  return (
    <div className="page-stack">
      <header className="page-heading">
        <h1>Quizzes</h1>
        <p>{userId ? "Test what you remember and get feedback on each answer." : "Sign in to take knowledge checks and save your scores."}</p>
      </header>
      {quizzes?.length ? <ol className="quiz-catalog">
        {quizzes.map((quiz) => <li className="quiz-catalog-card" key={quiz.id}>
          <div><p className="page-context">{quiz.topicTitle}</p><h2>{quiz.title}</h2><p>{quiz.description}</p><small>{quiz.questionCount} questions</small></div>
          <Link className="button-secondary" href={`/quizzes/${quiz.id}`}>{userId ? "Start check" : "Sign in to take check"}<ArrowRight aria-hidden="true" size={16} /></Link>
        </li>)}
      </ol> : <section className="empty-state">
        <CircleHelp aria-hidden="true" size={22} /><h2>{quizzes ? "Knowledge checks are being prepared" : "Knowledge checks are temporarily unavailable"}</h2>
        <p>{quizzes ? "New quizzes will appear here as they are added." : "You can keep studying lessons and check back later."}</p>
        <Link className="button-primary" href="/curriculum">Explore the curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
      </section>}
    </div>
  );
}
