"use client";

import Link from "next/link";
import { useBrowserDraft } from "@/lib/use-browser-draft";
import { useEffect, useRef, useState, useTransition } from "react";
import { submitQuizAction, type QuizActionResult } from "@/features/quizzes/actions";
import type { QuizOption } from "@/features/quizzes/domain";

type QuizQuestion = { id: string; prompt: string; options: QuizOption[] };

function parseAnswers(draft: string | null, questions: QuizQuestion[]): Record<string, string> {
  if (!draft) return {};
  try {
    const saved: unknown = JSON.parse(draft);
    if (!saved || typeof saved !== "object") return {};
    return Object.fromEntries(questions.flatMap(({ id, options }) => {
      const choice = (saved as Record<string, unknown>)[id];
      return typeof choice === "string" && options.some(({ id: optionId }) => optionId === choice) ? [[id, choice]] : [];
    }));
  } catch {
    return {};
  }
}

export function QuizRunner({ userId, quizId, questions }: { userId: string; quizId: string; questions: QuizQuestion[] }) {
  const [draft, saveDraft] = useBrowserDraft(userId, "quiz", quizId);
  const answers = parseAnswers(draft, questions);
  const [result, setResult] = useState<Extract<QuizActionResult, { ok: true }> | null>(null);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const questionList = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (result) resultHeading.current?.focus();
  }, [result]);
  const answerById = new Map(result?.answers.map((answer) => [answer.questionId, answer]));

  function submit() {
    if (Object.keys(answers).length !== questions.length) {
      setMessage("Choose one answer for every question first.");
      return;
    }
    setMessage("");
    startTransition(async () => {
      try {
        const response = await submitQuizAction({
          quizId,
          answers: questions.map((question) => ({ questionId: question.id, selectedAnswer: answers[question.id] })),
        });
        if (!response.ok) setMessage(response.message);
        else {
          setResult(response);
          saveDraft(null, draft);
        }
      } catch {
        setMessage("Your answers are still in this browser. Try submitting again.");
      }
    });
  }

  function retry() {
    setResult(null);
    questionList.current?.focus();
  }

  return (
    <div className="quiz-runner">
      {result && (
        <section aria-labelledby="quiz-result-heading" className="quiz-result">
          <h2 id="quiz-result-heading" ref={resultHeading} tabIndex={-1}>{result.score} of {result.totalQuestions} correct</h2>
          <p>{Math.round((result.score / result.totalQuestions) * 100)}% · Attempt saved</p>
          <button className="button-secondary quiz-retry" onClick={retry} type="button">Try again</button>
        </section>
      )}
      <ol aria-label="Quiz questions" className="quiz-question-list" id="quiz-questions" ref={questionList} tabIndex={-1}>
        {questions.map((question, index) => {
          const reviewed = answerById.get(question.id);
          return (
            <li className="quiz-question" key={question.id}>
              <fieldset disabled={Boolean(result) || isPending}>
                <legend><span>Question {index + 1}</span>{question.prompt}</legend>
                <div className="quiz-options">
                  {question.options.map((option) => {
                    const isCorrect = reviewed?.correctAnswer === option.id;
                    const isSelectedIncorrect = reviewed?.selectedAnswer === option.id && !reviewed.isCorrect;
                    return (
                      <label className={`quiz-option${isCorrect ? " is-correct" : ""}${isSelectedIncorrect ? " is-incorrect" : ""}`} key={option.id}>
                        <input
                          checked={(reviewed?.selectedAnswer ?? answers[question.id]) === option.id}
                          name={question.id}
                          onChange={() => saveDraft(JSON.stringify({ ...answers, [question.id]: option.id }))}
                          type="radio"
                          value={option.id}
                        />
                        <span>{option.text}</span>
                        {reviewed && isCorrect && <strong>Correct</strong>}
                        {reviewed && isSelectedIncorrect && <strong>Your answer</strong>}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {reviewed?.explanation && <p className="quiz-explanation">{reviewed.explanation}</p>}
              {reviewed && !reviewed.isCorrect && reviewed.reviewLesson && (
                <Link className="text-link quiz-lesson-link" href={reviewed.reviewLesson.href}>Review {reviewed.reviewLesson.title}</Link>
              )}
            </li>
          );
        })}
      </ol>
      {!result && <button className="button-primary quiz-submit" disabled={isPending || questions.length === 0} onClick={submit} type="button">{isPending ? "Checking answers…" : "Submit answers"}</button>}
      {message && <p aria-live="polite" className="auth-alert">{message}</p>}
    </div>
  );
}
