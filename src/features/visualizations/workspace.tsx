"use client";

import { isTypingTarget } from "@/lib/keyboard";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Pause, Play, RotateCcw, SkipBack, StepBack, StepForward } from "lucide-react";
import { buildVisualization, defaultVisualizationInput, isVisualizationId, visualizations, type VisualizationId } from "./trace";
import { SaveExperimentControls, type EditorArtifact } from "@/features/experiments/save-controls";
import { GraphDiagram } from "./graph-diagram";
import styles from "./visualization.module.css";

const speeds = [0.5, 1, 2];

export function VisualizationWorkspace({ initial, artifact, topics, signedIn, initialSpeed }: {
  initial: VisualizationId;
  artifact: EditorArtifact | null;
  topics: { id: string; title: string }[];
  signedIn: boolean;
  initialSpeed: number;
}) {
  const [operation, setOperation] = useState(initial);
  const [input, setInput] = useState(() => artifact?.configuration.input ?? defaultVisualizationInput(initial));
  const [appliedInput, setAppliedInput] = useState(input);
  const [trace, setTrace] = useState(() => buildVisualization(initial, input));
  const [index, setIndex] = useState(artifact?.kind === "experiment" ? Math.min(artifact.cursor, trace.frames.length - 1) : 0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const spec = visualizations[operation];
  const last = trace.frames.length - 1;
  const frame = trace.frames[index];
  const grid = trace.grid;
  const nextFrame = trace.frames[index + 1];
  const autoplay = playing && index < last;
  const expectedChange = frame.graph && nextFrame?.graph
    ? frame.graph.visited.length !== nextFrame.graph.visited.length
    : Boolean(nextFrame?.changed.length);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setInterval(() => {
      setIndex((current) => Math.min(current + 1, last));
      setGuess(null);
    }, 900 / speed);
    return () => window.clearInterval(timer);
  }, [autoplay, speed, last]);

  function seek(position: number) {
    setPlaying(false);
    setIndex(position);
    setGuess(null);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(event.target)) return;
      if (event.target instanceof HTMLButtonElement && (event.key === " " || event.key === "Enter")) return;
      const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }[event.key];
      if (target !== undefined) {
        event.preventDefault();
        seek(Math.min(last, Math.max(0, target)));
      } else if (event.key === " " && last > 0) {
        event.preventDefault();
        if (autoplay) setPlaying(false);
        else { if (index === last) seek(0); setPlaying(true); }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function build(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const next = buildVisualization(operation, input);
      setTrace(next);
      setAppliedInput(input);
      setError("");
      seek(0);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Check the operation inputs.");
    }
  }

  function changeOperation(next: string) {
    if (!isVisualizationId(next)) return;
    const defaults = defaultVisualizationInput(next);
    setOperation(next);
    setInput(defaults);
    setAppliedInput(defaults);
    setTrace(buildVisualization(next, defaults));
    setError("");
    seek(0);
  }

  const hasChanges = input.values !== appliedInput.values || input.argument !== appliedInput.argument || input.value !== appliedInput.value;

  return (
    <div className={styles.workspace}>
      <label className={styles.field}>Operation
        <select aria-label="Operation" value={operation} onChange={(event) => changeOperation(event.target.value)}>
          {Object.entries(visualizations).map(([id, data]) => <option key={id} value={id}>{data.title}</option>)}
        </select>
      </label>
      <form className={styles.inputs} onSubmit={build}>
        <label className={styles.field}>{"valuesLabel" in spec ? spec.valuesLabel : "Values"}
          <input value={input.values} maxLength={220} onChange={(event) => setInput({ ...input, values: event.target.value })} />
        </label>
        {"argumentLabel" in spec && <label className={styles.field}>{spec.argumentLabel}
          <input value={input.argument} maxLength={16} onChange={(event) => setInput({ ...input, argument: event.target.value })} />
        </label>}
        {"value" in spec && <label className={styles.field}>New value
          <input value={input.value} maxLength={16} onChange={(event) => setInput({ ...input, value: event.target.value })} />
        </label>}
        <button className="button-primary" type="submit">Build steps</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <div className={styles.columns}>
        <div className={styles.stack}>
          <section className={styles.panel} aria-labelledby="current-step">
            <div className={styles.heading}>
              <h2 id="current-step">Execution state</h2>
              <span className={styles.meta}>Step {index + 1} of {trace.frames.length}</span>
            </div>
            {grid ? (
              <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Scrollable prefix table">
                <table className={styles.stateTable}>
                  <caption>Longest common subsequence length by prefix</caption>
                  <thead>
                    <tr>
                      <th scope="col">A / B</th>
                      {grid.columns.map((letter, column) => <th scope="col" key={column}>{column} ({letter})</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {grid.rows.map((letter, row) => (
                      <tr key={row}>
                        <th scope="row">{row} ({letter})</th>
                        {grid.columns.map((_, column) => {
                          const cell = row * grid.columns.length + column;
                          const active = frame.active.includes(cell);
                          const changed = frame.changed.includes(cell);
                          return (
                            <td key={column} data-active={active} data-changed={changed}>
                              {frame.values[cell] ?? "—"}
                              {(active || changed) && <span className="sr-only"> {changed ? "updated" : "referenced"}</span>}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : frame.graph ? <GraphDiagram graph={frame.graph} nodes={frame.values} active={frame.active} /> : frame.values.length ? (
              <ol className={`display-window ${styles.cells}`} role="list" aria-label="Current state">
                {frame.values.map((value, cell) => <li key={cell} data-active={frame.active.includes(cell)} data-changed={frame.changed.includes(cell)}>
                  <span className={styles.meta}>{cell}</span>
                  <strong>{value ?? "—"}</strong>
                  <span className={styles.meta}>{frame.changed.includes(cell) ? "Changed" : frame.active.includes(cell) ? "Active" : ""}</span>
                </li>)}
              </ol>
            ) : <p className={styles.meta}>The state is empty.</p>}
            <p aria-live={autoplay ? "off" : "polite"}>{frame.explanation}</p>
            {frame.details && <p className={styles.meta}>{frame.details}</p>}
            <div className="step-keys">
              <button aria-label="Previous step" className="step-key" type="button" disabled={index === 0} onClick={() => seek(index - 1)}>
                <StepBack size={16} aria-hidden="true" />
              </button>
              <button className="step-key step-key-run" type="button" disabled={last === 0} onClick={() => {
                if (autoplay) setPlaying(false);
                else { if (index === last) seek(0); setPlaying(true); }
              }}>{autoplay ? <Pause size={16} aria-hidden="true" /> : index === last ? <RotateCcw size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                {autoplay ? "Pause" : index === last ? "Replay" : "Run"}
              </button>
              <button aria-label="Next step" className="step-key" type="button" disabled={index === last} onClick={() => seek(index + 1)}>
                <StepForward size={16} aria-hidden="true" />
              </button>
              <button aria-label="Back to the first step" className="step-key" type="button" disabled={index === 0} onClick={() => seek(0)}>
                <SkipBack size={16} aria-hidden="true" />
              </button>
              <label className="step-speed">Speed
                <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
                  {speeds.map((rate) => <option key={rate} value={rate}>{rate}×</option>)}
                </select>
              </label>
            </div>
            <p className={styles.keysHint}>Keys: <kbd>←</kbd><kbd>→</kbd> step · <kbd>Space</kbd> run · <kbd>Home</kbd> start</p>
          </section>
          <section className={styles.panel} aria-labelledby="visualization-code">
            <h2 id="visualization-code">Pseudocode</h2>
            <ol className={styles.code}>
              {trace.code.map((line, current) => <li key={current} aria-current={frame.line === current ? "step" : undefined}><code>{line}</code></li>)}
            </ol>
          </section>
        </div>
        <div className={styles.stack}>
          {nextFrame && <section className={styles.panel} aria-labelledby="prediction">
            <h2 id="prediction">Predict the next step</h2>
            <p>{frame.graph ? "Will another vertex be visited next?" : "Will the values change?"}</p>
            <div className={styles.buttons}>
              <button className="button-secondary" aria-pressed={guess === true} type="button" onClick={() => { setPlaying(false); setGuess(true); }}>Yes</button>
              <button className="button-secondary" aria-pressed={guess === false} type="button" onClick={() => { setPlaying(false); setGuess(false); }}>No</button>
            </div>
            {guess !== null && <p role="status">{guess === expectedChange ? "Correct." : "Try the next step and compare the states."}</p>}
          </section>}
          <section className={styles.panel} aria-labelledby="visualization-history">
            <h2 id="visualization-history">Execution history</h2>
            <ol className={styles.history}>
              {trace.frames.map((entry, current) => (
                <li key={entry.id}>
                  <button aria-current={index === current ? "step" : undefined} type="button" onClick={() => seek(current)}>
                    <span>{current + 1}</span>{entry.explanation}
                  </button>
                </li>
              ))}
            </ol>
          </section>
          {signedIn && <SaveExperimentControls artifact={artifact} topics={topics}
            configuration={{ schemaVersion: 1, operation, input: appliedInput }} cursor={index} hasChanges={hasChanges} />}
          <Link className="text-link" href={`/learn/${spec.lessonId}`}>Review the lesson</Link>
        </div>
      </div>
    </div>
  );
}
