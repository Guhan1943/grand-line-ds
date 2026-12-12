"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import Link from "next/link";
import { useBrowserDraft } from "@/lib/use-browser-draft";
import { useRouter } from "next/navigation";
import { revealChallengeHintAction, revealChallengeSolutionAction } from "./actions";
import { outcomeMessages, verdictLabels, type AttemptStatus } from "./presentation";
import type { ChallengeRef } from "./schemas";
import styles from "@/app/(workspace)/practice/practice.module.css";

const hintLabels = ["Observation", "Direction", "Technique", "Pseudocode"];

const starter = `import java.util.Scanner;

class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        // Read the input and print your answer.
    }
}
`;

export function ChallengeWorkspace({ reference, initialGuidance, hintCount, checkId, runnerEnabled, userId, exampleCount }: {
  reference: ChallengeRef;
  userId: string;
  exampleCount: number;
  initialGuidance: { hints: string[]; solution: string | null };
  hintCount: number;
  checkId?: string;
  runnerEnabled: boolean;
}) {
  const router = useRouter();
  const [draft, saveDraft] = useBrowserDraft(userId, "challenge", reference.challengeId + ":" + reference.revision);
  const source = draft ?? starter;
  const [guidance, setGuidance] = useState(initialGuidance);
  const [submitting, setSubmitting] = useState(false);
  const [revealing, startReveal] = useTransition();
  const [result, setResult] = useState<AttemptStatus | null>(null);
  const [message, setMessage] = useState("");
  const [exampleIndex, setExampleIndex] = useState(0);
  const [example, setExample] = useState<{ status: AttemptStatus; expected: string; output: string | null } | null>(null);
  const [checkingExample, setCheckingExample] = useState(false);
  const [exampleError, setExampleError] = useState("");
  const requestKey = useRef<string | null>(null);

  function reveal(next: number | "solution") {
    setMessage("");
    startReveal(async () => {
      try {
        const updated = next === "solution" ? await revealChallengeSolutionAction(reference)
          : await revealChallengeHintAction({ ...reference, level: next });
        if (updated.ok) setGuidance({ hints: updated.hints, solution: updated.solution });
        else setMessage(updated.message);
      } catch {
        setMessage("The guidance could not load. Try again.");
      }
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || checkingExample || !runnerEnabled || !source.trim()) return;
    requestKey.current ??= crypto.randomUUID();
    setSubmitting(true);
    setMessage("");
    setResult(null);
    try {
      const response = await fetch("/api/challenge-attempts", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...reference, source, requestKey: requestKey.current }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 409) requestKey.current = null;
        setMessage(data.message);
        return;
      }
      setResult(data.attempt.status);
      if (data.attempt.status !== "RUNNING") requestKey.current = null;
      router.refresh();
    } catch {
      setMessage("The connection was interrupted. Submit again to recover your attempt.");
    } finally {
      setSubmitting(false);
    }
  }

  async function runExample() {
    if (!runnerEnabled || submitting || checkingExample || !source.trim()) return;
    setCheckingExample(true);
    setExampleError("");
    setExample(null);
    try {
      const response = await fetch("/api/challenge-attempts?mode=example", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...reference, source, exampleIndex }),
      });
      const data = await response.json();
      if (response.ok) setExample(data.example);
      else setExampleError(data.message);
    } catch {
      setExampleError("The example could not run. Try again.");
    } finally {
      setCheckingExample(false);
    }
  }

  return (
    <div className={styles.stack}>
      <form className={styles.panel} onSubmit={submit}>
        <h2>Your solution</h2>
        <p className={styles.meta}>Use standard input and output with Java 21.</p>
        <label htmlFor="challenge-source">Java source</label>
        <textarea id="challenge-source" value={source} readOnly={submitting || checkingExample} maxLength={24000} rows={13}
          spellCheck={false} onChange={(event) => { requestKey.current = null; saveDraft(event.target.value === starter ? null : event.target.value); setExample(null); }} />
        <div className={styles.buttons}>
          {exampleCount > 1 && <label className={styles.filters}>Public case
            <select value={exampleIndex} disabled={checkingExample} onChange={(event) => {
              setExampleIndex(Number(event.target.value));
              setExample(null);
            }}>
              {Array.from({ length: exampleCount }, (_, index) => <option value={index} key={index}>Example {index + 1}</option>)}
            </select>
          </label>}
          <button className="button-secondary" type="button" onClick={runExample} disabled={!runnerEnabled || submitting || checkingExample || !source.trim()}>
            {checkingExample ? "Running example…" : "Run public example"}
          </button>
          <button className="button-primary" type="submit" disabled={!runnerEnabled || submitting || checkingExample || revealing || !source.trim()}>
            {submitting ? "Grading…" : "Submit solution"}
          </button>
        </div>
        {(example || exampleError || checkingExample) && (
          <div role="status" aria-live="polite">
            {checkingExample ? <p>Running example {exampleIndex + 1}…</p> : exampleError ? <p>{exampleError}</p> : example && (
              <>
                <strong>{example.status === "ACCEPTED" ? "Example matched" : example.status === "WRONG_ANSWER" ? "Example output differed" : verdictLabels[example.status]}</strong>
                {example.output === null ? <p>{outcomeMessages[example.status]}</p> : (
                  <dl className={styles.example}>
                    <div><dt>Expected output</dt><dd><pre>{example.expected}</pre></dd></div>
                    <div><dt>Your output</dt><dd><pre>{example.output || "(empty)"}</pre></dd></div>
                  </dl>
                )}
              </>
            )}
          </div>
        )}
        {!runnerEnabled && <p className={styles.meta}>Java submissions are unavailable on this deployment.</p>}
        <div role="status" aria-live="polite">
          {result && <><strong>{verdictLabels[result]}</strong><p>{outcomeMessages[result]}</p></>}
          {message && <p>{message}</p>}
        </div>
      </form>
      {hintCount > 0 && <section className={styles.panel} aria-labelledby="challenge-hints">
        <h2 id="challenge-hints">Hints and solution</h2>
        {checkId && (
          <>
            <p>A submission after opening guidance is marked assisted. The independent check measures the same skill on a new task.</p>
            <Link className="text-link" href={"/practice/" + checkId}>Take the independent check</Link>
          </>
        )}
        {guidance.hints.length > 0 && (
          <>
            <p className={styles.meta} role="status">{guidance.hints.length} of {hintCount} hints revealed</p>
            <ol className={styles.bullets}>{guidance.hints.map((hint, index) => (
              <li key={hint}><strong>{hintLabels[index]}</strong> · {hint}</li>
            ))}</ol>
          </>
        )}
        {guidance.solution && <p>{guidance.solution}</p>}
        <div className={styles.buttons}>
          {guidance.hints.length < hintCount && <button className="button-secondary" type="button"
            disabled={revealing || submitting} onClick={() => reveal(guidance.hints.length + 1)}>
            Reveal hint {guidance.hints.length + 1} of {hintCount}
          </button>}
          {!guidance.solution && <button className="button-secondary" type="button" disabled={revealing || submitting}
            onClick={() => reveal("solution")}>Review solution</button>}
        </div>
        {!guidance.solution && <p className={styles.meta}>Submit a program for grading before reviewing the full solution.</p>}
        {revealing && <p role="status">Loading guidance…</p>}
      </section>}
    </div>
  );
}
