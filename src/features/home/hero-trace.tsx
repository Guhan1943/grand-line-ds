"use client";

import { Pause, Play, RotateCcw, StepBack, StepForward } from "lucide-react";
import { useEffect, useState, type KeyboardEvent } from "react";
import styles from "./hero-trace.module.css";

const values = [3, 8, 12, 17, 21, 26, 30, 35, 41];
const target = 26;

type Step = { lo: number; hi: number; mid: number | null; found: boolean; note: string };

function traceBinarySearch(): Step[] {
  const steps: Step[] = [{ lo: 0, hi: values.length - 1, mid: null, found: false, note: `Search for ${target}. The window is the whole array.` }];
  let lo = 0;
  let hi = values.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (values[mid] === target) {
      steps.push({ lo, hi, mid, found: true, note: `a[${mid}] = ${values[mid]} equals ${target}. Found at index ${mid}.` });
      break;
    }
    const lower = values[mid] < target;
    steps.push({ lo, hi, mid, found: false, note: `a[${mid}] = ${values[mid]} ${lower ? "<" : ">"} ${target}, so ${lower ? `lo = ${mid + 1}` : `hi = ${mid - 1}`}.` });
    if (lower) lo = mid + 1; else hi = mid - 1;
  }
  return steps;
}

const steps = traceBinarySearch();

/** A small binary-search trace on the home page: it runs once, then the learner steps it by hand. */
export function HeroTrace() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = steps[index];
  const last = steps.length - 1;
  const running = playing && index < last;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = window.setTimeout(() => setPlaying(true), 700);
    return () => window.clearTimeout(start);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((current) => Math.min(current + 1, last)), 1100);
    return () => window.clearTimeout(timer);
  }, [running, index, last]);

  function seek(next: number) {
    setPlaying(false);
    setIndex(Math.min(last, Math.max(0, next)));
  }

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    seek(next);
  }

  return (
    <div className={`display-window ${styles.trace}`} onKeyDown={onKey} role="group" aria-label="Binary search trace. Use the arrow keys to step.">
      <p className={styles.header}>
        <span>binarySearch(a, {target})</span>
        <span className="readout">step {index + 1}/{steps.length}</span>
      </p>
      <ol className={styles.cells} aria-label="Array a">
        {values.map((value, position) => {
          const inWindow = position >= step.lo && position <= step.hi && !(step.found && position !== step.mid);
          return (
            <li data-mid={position === step.mid || undefined} data-found={(step.found && position === step.mid) || undefined} data-out={!inWindow || undefined} key={position}>
              <span className={styles.index}>{position}</span>
              <strong>{value}</strong>
              <span className={styles.marks} aria-hidden="true">
                {position === step.lo && "lo"}{position === step.lo && position === step.hi && " "}{position === step.hi && "hi"}
              </span>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className={styles.note}>{step.note}</p>
      <div className="step-keys">
        <button aria-label="Previous step" className="step-key" disabled={index === 0} onClick={() => seek(index - 1)} type="button"><StepBack aria-hidden="true" size={16} /></button>
        <button aria-label={running ? "Pause" : index === last ? "Replay" : "Run"} className="step-key step-key-run" onClick={() => {
          if (running) setPlaying(false);
          else { if (index === last) setIndex(0); setPlaying(true); }
        }} type="button">
          {running ? <Pause aria-hidden="true" size={16} /> : index === last ? <RotateCcw aria-hidden="true" size={16} /> : <Play aria-hidden="true" size={16} />}
          {running ? "Pause" : index === last ? "Replay" : "Run"}
        </button>
        <button aria-label="Next step" className="step-key" disabled={index === last} onClick={() => seek(index + 1)} type="button"><StepForward aria-hidden="true" size={16} /></button>
      </div>
    </div>
  );
}
