"use client";

import { useRef, useState, type FormEvent } from "react";
import styles from "../guided-practice/panel.module.css";

const stages = ["Observation", "Direction", "Technique", "Steps"];

export function AlgorithmReview({ hints, reasoning }: { hints: readonly string[]; reasoning: string }) {
  const [hintCount, setHintCount] = useState(0);
  const [answer, setAnswer] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const solution = useRef<HTMLDetailsElement>(null);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answer.trim()) {
      const input = event.currentTarget.querySelector("textarea");
      input?.setCustomValidity("Write a prediction or an approach before reviewing.");
      input?.reportValidity();
      return;
    }
    setReviewing(true);
    requestAnimationFrame(() => solution.current?.querySelector("summary")?.focus());
  }

  return (
    <>
      <form className={styles.form} onSubmit={review}>
        <label htmlFor="lesson-review-answer">Your prediction or approach</label>
        <textarea id="lesson-review-answer" aria-describedby="lesson-review-prompt" rows={3}
          required maxLength={4000} readOnly={reviewing} value={answer} onChange={(event) => {
            event.currentTarget.setCustomValidity("");
            setAnswer(event.currentTarget.value);
          }} />
        {!reviewing && (
          <div className={styles.actions}>
            <button type="submit" className="button-primary">Review the reasoning</button>
            <button type="button" className="button-secondary" disabled={hintCount >= hints.length}
              onClick={() => setHintCount((count) => Math.min(count + 1, hints.length))}>
              {hintCount < hints.length ? "Reveal " + stages[hintCount].toLowerCase() : "All hints revealed"}
            </button>
          </div>
        )}
      </form>
      {hintCount > 0 && (
        <>
          <p className={styles.hintCount} role="status">{hintCount} of {hints.length} hints revealed</p>
          <ol className={styles.hints}>
            {hints.slice(0, hintCount).map((hint, index) => (
              <li key={stages[index]}><strong>{stages[index]}</strong><p>{hint}</p></li>
            ))}
          </ol>
        </>
      )}
      {reviewing && (
        <details ref={solution} className={styles.walkthrough} open>
          <summary>Worked reasoning</summary>
          <p>{reasoning}</p>
          <p><a href="#lesson-java-lab">Open the Java Lab</a></p>
        </details>
      )}
    </>
  );
}
