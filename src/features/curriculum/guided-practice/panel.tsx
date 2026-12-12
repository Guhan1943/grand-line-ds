"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { GuidedPractice } from "./content";
import styles from "./panel.module.css";

const hintLabels = ["Observation", "Direction", "Technique", "Pseudocode"];

type Props = {
  practice: GuidedPractice;
  prerequisites: { href: string; title: string; skill: string }[];
  quiz?: { href: string; title: string };
  independent?: { href: string; title: string };
};

export function GuidedPracticePanel({ practice, prerequisites, quiz, independent }: Props) {
  const [response, setResponse] = useState("");
  const [hintCount, setHintCount] = useState(0);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [traceIndex, setTraceIndex] = useState(0);
  const answer = useRef<HTMLTextAreaElement>(null);
  const walkthrough = useRef<HTMLDetailsElement>(null);

  function revealWalkthrough(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!response.trim()) {
      answer.current?.setCustomValidity("Write a prediction or an approach before reviewing the walkthrough.");
      answer.current?.reportValidity();
      return;
    }
    setShowWalkthrough(true);
    requestAnimationFrame(() => walkthrough.current?.querySelector("summary")?.focus());
  }

  return (
    <section className={styles.panel} aria-labelledby="guided-practice-title">
      <h2 id="guided-practice-title">{practice.title}</h2>
      <p>{practice.problem}</p>
      <details className={styles.prerequisites}>
        <summary>Review prerequisites</summary>
        <ul>
          {prerequisites.map(({ href, title, skill }) => (
            <li key={href}><Link href={href}>{title}</Link><span>{skill}</span></li>
          ))}
        </ul>
      </details>
      <form className={styles.form} onSubmit={revealWalkthrough}>
        <label htmlFor="guided-practice-answer">{practice.attempt}</label>
        <textarea
          ref={answer}
          id="guided-practice-answer"
          value={response}
          onChange={(event) => {
            event.currentTarget.setCustomValidity("");
            setResponse(event.currentTarget.value);
          }}
          readOnly={showWalkthrough}
          rows={3}
          maxLength={4000}
          required
        />
        {!showWalkthrough && (
          <div className={styles.actions}>
            <button className="button-primary" type="submit">Review walkthrough</button>
            <button className="button-secondary" type="button"
              disabled={hintCount === hintLabels.length}
              onClick={() => setHintCount((count) => Math.min(count + 1, hintLabels.length))}
            >
              {hintCount < hintLabels.length ? "Reveal " + hintLabels[hintCount].toLowerCase() : "All hints revealed"}
            </button>
          </div>
        )}
      </form>
      {hintCount > 0 && (
        <>
          <p className={styles.hintCount} role="status">{hintCount} of {hintLabels.length} hints revealed</p>
          <ol className={styles.hints}>
            {practice.hints.slice(0, hintCount).map((hint, index) => (
              <li key={hintLabels[index]}><strong>{hintLabels[index]}</strong><p>{hint}</p></li>
            ))}
          </ol>
        </>
      )}
      {showWalkthrough && (
        <details className={styles.walkthrough} ref={walkthrough} open>
          <summary>Complete walkthrough</summary>
          <h3>First approach</h3>
          <p>{practice.baseline}</p>
          <h3>Dry run</h3>
          <div className={styles.trace}>
            <div aria-live="polite" aria-atomic="true">
              <p className={styles.hintCount}>Step {traceIndex + 1} of {practice.trace.length}</p>
              <p>{practice.trace[traceIndex]}</p>
            </div>
            <div className={styles.actions}>
              <button className="button-secondary" type="button" disabled={traceIndex === 0}
                onClick={() => setTraceIndex((index) => Math.max(0, index - 1))}>
                <ArrowLeft size={15} aria-hidden="true" /> Previous step
              </button>
              <button className="button-secondary" type="button" disabled={traceIndex === practice.trace.length - 1}
                onClick={() => setTraceIndex((index) => Math.min(practice.trace.length - 1, index + 1))}>
                Next step <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
          <h3>Why it works</h3>
          <p>{practice.reasoning}</p>
          <h3>Read the <a href="#lesson-java-lab">Java Lab</a></h3>
          <p>{practice.java}</p>
          {practice.cost && <><h3>Derive the cost</h3><p>{practice.cost}</p></>}
          <h3>Boundary cases and common mistakes</h3>
          <p>{practice.boundaries}</p>
        </details>
      )}
      <div className={styles.transfer}>
        <h3>Try on your own</h3>
        <p>{practice.transfer}</p>
        <p className={styles.hintCount}>This is a self-check. Take a scored assessment to demonstrate what you learned.</p>
        {(quiz || independent) && (
          <ul className={styles.assessments}>
            {quiz && <li><Link href={quiz.href}>{quiz.title}</Link></li>}
            {independent && <li><Link href={independent.href}>{independent.title} (independent coding)</Link></li>}
          </ul>
        )}
      </div>
    </section>
  );
}
