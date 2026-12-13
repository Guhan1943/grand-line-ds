"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, RotateCcw, StepBack, X } from "lucide-react";
import { CountUp } from "@/components/count-up";
import { isTypingTarget } from "@/lib/keyboard";
import { useBrowserDraft } from "@/lib/use-browser-draft";
import { useEffect, useRef, useState, useTransition, type CSSProperties } from "react";
import { submitQuizAction, type QuizActionResult } from "@/features/quizzes/actions";
import type { QuizOption } from "@/features/quizzes/domain";

type QuizQuestion = { id: string; prompt: string; options: QuizOption[] };
type Result = Extract<QuizActionResult, { ok: true }>;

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

/**
 * One question at a time: number keys choose, arrows and Enter move, a review screen checks every answer,
 * then the server grades the attempt. Correct answers only arrive with the graded result.
 */
export function QuizRunner({ userId, quizId, questions }: { userId: string; quizId: string; questions: QuizQuestion[] }) {
  const [draft, saveDraft] = useBrowserDraft(userId, "quiz", quizId);
  const answers = parseAnswers(draft, questions);
  const answered = questions.filter(({ id }) => answers[id]).length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [reviewing, setReviewing] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const stage = useRef<HTMLHeadingElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const question = questions[index];

  useEffect(() => {
    if (result) resultHeading.current?.focus();
  }, [result]);
  useEffect(() => {
    if (moved.current) stage.current?.focus({ preventScroll: true });
    moved.current = true;
  }, [index, reviewing]);

  function choose(questionId: string, optionId: string) {
    saveDraft(JSON.stringify({ ...answers, [questionId]: optionId }));
    setMessage("");
  }

  function go(next: number) {
    setDirection(reviewing || next < index ? "back" : "forward");
    if (next >= questions.length) { setDirection("forward"); setReviewing(true); return; }
    setReviewing(false);
    setIndex(Math.max(0, next));
  }

  function submit() {
    const missing = questions.findIndex(({ id }) => !answers[id]);
    if (missing >= 0) {
      setMessage(`Question ${missing + 1} has no answer yet.`);
      go(missing);
      return;
    }
    setMessage("");
    startTransition(async () => {
      try {
        const response = await submitQuizAction({
          quizId,
          answers: questions.map(({ id }) => ({ questionId: id, selectedAnswer: answers[id] })),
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
    setReviewing(false);
    setIndex(0);
  }

  useEffect(() => {
    if (result || isPending) return;
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(event.target)) return;
      if (reviewing) {
        if (event.key === "ArrowLeft") { event.preventDefault(); go(questions.length - 1); }
        return;
      }
      const number = Number(event.key);
      if (Number.isInteger(number) && number >= 1 && number <= question.options.length) {
        event.preventDefault();
        choose(question.id, question.options[number - 1].id);
      } else if (event.key === "ArrowRight" || (event.key === "Enter" && answers[question.id] && !(event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement))) {
        event.preventDefault();
        go(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(index - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (questions.length === 0) return <p className="quiz-empty">This quiz has no questions yet.</p>;

  if (result) {
    const byId = new Map(result.answers.map((answer) => [answer.questionId, answer]));
    const percent = Math.round((result.score / result.totalQuestions) * 100);
    const passed = result.score * 5 >= result.totalQuestions * 4;
    return (
      <div className="quiz-runner">
        <section aria-labelledby="quiz-result-heading" className="display-window quiz-result">
          <div>
            <h2 id="quiz-result-heading" ref={resultHeading} tabIndex={-1}><CountUp duration={600} value={result.score} /> of {result.totalQuestions} correct</h2>
            <p>{percent}% · {passed ? "Passed: 80% or more counts toward mastery." : "Not passed yet: mastery needs 80%."} Attempt saved.</p>
          </div>
          <span className="quiz-stamp" data-pass={passed}>{passed ? "Pass" : "Retry"}</span>
          <ol aria-label="Results by question" className="quiz-tape">
            {questions.map(({ id }, position) => (
              <li data-correct={byId.get(id)?.isCorrect ? "true" : "false"} key={id} style={{ "--i": position } as CSSProperties}>
                <a href={`#reviewed-${id}`}>{position + 1}<span className="sr-only">{byId.get(id)?.isCorrect ? " correct" : " incorrect"}</span></a>
              </li>
            ))}
          </ol>
          <button className="button-primary" onClick={retry} type="button"><RotateCcw aria-hidden="true" size={16} />Try again</button>
        </section>
        <ol aria-label="Answer feedback" className="quiz-question-list">
          {questions.map((entry, position) => {
            const reviewed = byId.get(entry.id);
            return (
              <li className="quiz-question" id={`reviewed-${entry.id}`} key={entry.id}>
                <h3 className="quiz-reviewed-title">
                  <span className={reviewed?.isCorrect ? "quiz-review-correct" : "quiz-review-incorrect"}>
                    {reviewed?.isCorrect ? <Check aria-hidden="true" size={15} /> : <X aria-hidden="true" size={15} />}
                    {reviewed?.isCorrect ? "Correct" : "Incorrect"}
                  </span>
                  <span className="quiz-review-number">Question {position + 1}</span>
                </h3>
                <p className="quiz-prompt">{entry.prompt}</p>
                <ul className="quiz-options">
                  {entry.options.map((option) => {
                    const isCorrect = reviewed?.correctAnswer === option.id;
                    const isSelectedIncorrect = reviewed?.selectedAnswer === option.id && !reviewed.isCorrect;
                    return (
                      <li className={`quiz-option${isCorrect ? " is-correct" : ""}${isSelectedIncorrect ? " is-incorrect" : ""}`} key={option.id}>
                        <span>{option.text}</span>
                        {isCorrect && <strong>Correct answer</strong>}
                        {isSelectedIncorrect && <strong>Your answer</strong>}
                      </li>
                    );
                  })}
                </ul>
                {reviewed?.explanation && <p className="quiz-explanation">{reviewed.explanation}</p>}
                {reviewed && !reviewed.isCorrect && reviewed.reviewLesson && (
                  <Link className="text-link quiz-lesson-link" href={reviewed.reviewLesson.href}>Review {reviewed.reviewLesson.title}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  return (
    <div className="quiz-runner">
      <nav aria-label="Questions" className="quiz-progress">
        <ol>
          {questions.map(({ id }, position) => (
            <li key={id}>
              <button
                aria-current={!reviewing && position === index ? "step" : undefined}
                aria-label={`Question ${position + 1}${answers[id] ? ", answered" : ""}`}
                data-answered={answers[id] ? "true" : undefined}
                disabled={isPending}
                onClick={() => go(position)}
                type="button"
              >{position + 1}</button>
            </li>
          ))}
          <li>
            <button aria-current={reviewing ? "step" : undefined} className="quiz-progress-review" disabled={isPending} onClick={() => setReviewing(true)} type="button">Review</button>
          </li>
        </ol>
        <p className="readout">{answered}/{questions.length} answered</p>
      </nav>

      {reviewing ? (
        <section aria-labelledby="quiz-review-heading" className="quiz-stage" data-direction="forward">
          <h2 className="quiz-stage-title" id="quiz-review-heading" ref={stage} tabIndex={-1}>Check your answers</h2>
          <ol className="quiz-summary">
            {questions.map((entry, position) => {
              const choice = entry.options.find(({ id }) => id === answers[entry.id]);
              return (
                <li key={entry.id}>
                  <button onClick={() => go(position)} type="button">
                    <span className="quiz-summary-number">{position + 1}</span>
                    <span className="quiz-summary-prompt">{entry.prompt}</span>
                    <span className="quiz-summary-choice" data-missing={choice ? undefined : "true"}>{choice?.text ?? "No answer yet"}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="quiz-stage-keys">
            <button className="button-secondary" disabled={isPending} onClick={() => go(questions.length - 1)} type="button"><ArrowLeft aria-hidden="true" size={16} />Back</button>
            <button className="button-primary quiz-submit" disabled={isPending} onClick={submit} type="button">
              {isPending ? "Grading…" : answered === questions.length ? "Submit for grading" : `Submit (${questions.length - answered} unanswered)`}
            </button>
          </div>
        </section>
      ) : (
        <section aria-labelledby="quiz-stage-heading" className="quiz-stage" data-direction={direction} key={index}>
          <fieldset disabled={isPending}>
            <legend className="sr-only">Question {index + 1} of {questions.length}</legend>
            <h2 className="quiz-stage-title" id="quiz-stage-heading" ref={stage} tabIndex={-1}>
              <span className="quiz-stage-count readout">{String(index + 1).padStart(2, "0")}<small>/{String(questions.length).padStart(2, "0")}</small></span>
              {question.prompt}
            </h2>
            <div className="quiz-options">
              {question.options.map((option, position) => (
                <label className="quiz-option" key={option.id}>
                  <input
                    aria-keyshortcuts={String(position + 1)}
                    checked={answers[question.id] === option.id}
                    name={question.id}
                    onChange={() => choose(question.id, option.id)}
                    type="radio"
                    value={option.id}
                  />
                  <kbd aria-hidden="true">{position + 1}</kbd>
                  <span>{option.text}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="quiz-stage-keys step-keys">
            <button aria-label="Previous question" className="step-key" disabled={index === 0 || isPending} onClick={() => go(index - 1)} type="button"><StepBack aria-hidden="true" size={16} /></button>
            <button className={answers[question.id] ? "step-key step-key-run" : "step-key"} disabled={isPending} onClick={() => go(index + 1)} type="button">
              {index === questions.length - 1 ? "Review answers" : answers[question.id] ? "Next question" : "Skip for now"}<ArrowRight aria-hidden="true" size={16} />
            </button>
            <p className="quiz-hint">Keys: <kbd>1</kbd>–<kbd>{question.options.length}</kbd> choose · <kbd>Enter</kbd> next · <kbd>←</kbd><kbd>→</kbd> move</p>
          </div>
        </section>
      )}
      {message && <p aria-live="polite" className="auth-alert" role="alert">{message}</p>}
    </div>
  );
}
