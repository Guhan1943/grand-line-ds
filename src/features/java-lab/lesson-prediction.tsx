"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { JavaTrace } from "./trace";

type Prediction = {
  statement: string;
  variable: string;
  index?: number;
  question: string;
  choices: readonly string[];
  explanation: string;
};

const predictions: Partial<Record<string, Prediction>> = {
  "1.1": {
    statement: "count = count + 1;",
    variable: "count",
    question: "What value will count hold after the highlighted assignment?",
    choices: ["3", "4", "5"],
    explanation: "Java evaluates the right-hand side using the current count, then stores the result back in count. The variable's declared type stays the same.",
  },
  "1.2": {
    statement: "boolean ready = attempts > 0;",
    variable: "ready",
    question: "What boolean value will Java assign to ready on this line?",
    choices: ["true", "false"],
    explanation: "The comparison is evaluated before the assignment. Since attempts is 3, the expression attempts > 0 evaluates to true, which Java stores in ready.",
  },
  "3.4": {
    statement: "values[index] = previous + 1;",
    variable: "values",
    index: 2,
    question: "What value will be stored at index 2 after the highlighted line?",
    choices: ["7", "19", "20"],
    explanation: "The statement adds 1 to previous and writes the result into values at index 2. The array keeps the same length.",
  },
};

export function findLessonPrediction(lessonId: string, lines: string[], trace: JavaTrace) {
  const config = predictions[lessonId];
  if (!config || trace.status !== "complete") return null;
  const step = trace.steps.findIndex(({ line }) => lines[line - 1]?.trim() === config.statement);
  const before = trace.steps[step];
  const next = trace.steps[step + 1];
  if (!before || !next || next.thread !== before.thread || next.method !== before.method) return null;
  const local = next.locals.find(({ name }) => name === config.variable);
  const answer = config.index === undefined ? local?.value : local?.elements?.[config.index];
  return answer !== undefined && config.choices.includes(answer) ? { ...config, step, answer } : null;
}

export function LessonPrediction({ checkpoint, revealed, onReveal, onRetry, onSkip }: {
  checkpoint: NonNullable<ReturnType<typeof findLessonPrediction>>;
  revealed: boolean;
  onReveal: () => void;
  onRetry: () => void;
  onSkip: () => void;
}) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const [guess, setGuess] = useState("");

  useEffect(() => { panel.current?.focus({ preventScroll: true }); }, [revealed]);

  return (
    <div className="lesson-prediction" ref={panel} tabIndex={-1}>
      {revealed ? (
        <>
          <div role="status">
            <strong>{guess === checkpoint.answer ? "Correct prediction" : "Actual result"} · <code>{checkpoint.answer}</code></strong>
            <p>{checkpoint.explanation}</p>
          </div>
          <button type="button" className="button-secondary" onClick={() => { setGuess(""); onRetry(); }}>Try again</button>
        </>
      ) : (
        <fieldset>
          <legend>{checkpoint.question}</legend>
          <div className="lesson-prediction-choices">
            {checkpoint.choices.map((choice) => (
              <label key={choice}>
                <input type="radio" name={id} value={choice} checked={choice === guess} onChange={() => setGuess(choice)} />
                <code>{choice}</code>
              </label>
            ))}
          </div>
          <div className="lesson-prediction-choices">
            <button type="button" className="button-secondary" disabled={!guess} onClick={onReveal}>Reveal next step</button>
            <button type="button" className="button-secondary" onClick={onSkip}>Skip prediction</button>
          </div>
        </fieldset>
      )}
    </div>
  );
}
