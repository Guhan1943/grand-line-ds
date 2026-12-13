"use client";

import { ArrowUpRight, ChevronDown, Maximize2, Minimize2, Play, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useBrowserDraft } from "@/lib/use-browser-draft";
import { useEffect, useId, useRef, useState } from "react";
import { javaExamples, type JavaExampleId } from "@/features/java-lab/examples";
import type { LessonJavaExample } from "@/features/java-lab/lesson-example";
import { findLessonPrediction, LessonPrediction } from "@/features/java-lab/lesson-prediction";
import { explainSearchComparison, explainStep, javaTraceSchema, type JavaStep, type JavaTrace } from "@/features/java-lab/trace";

type ExampleChoice = JavaExampleId | "lesson";

export function JavaLab({ example = "search", lessonExample, embedded = false, userId = null }: {
  example?: JavaExampleId;
  lessonExample?: LessonJavaExample;
  embedded?: boolean;
  userId?: string | null;
}) {
  const id = useId();
  const [selected, setSelected] = useState<ExampleChoice>(lessonExample ? "lesson" : example);
  const [expanded, setExpanded] = useState(false);
  const [wide, setWide] = useState(false);
  const [prediction, setPrediction] = useState<"idle" | "guess" | "revealed">("idle");
  const [execution, setExecution] = useState<{ source: string; trace: JavaTrace } | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [showTrace, setShowTrace] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const activeRun = useRef<AbortController | null>(null);
  const codePane = useRef<HTMLOListElement>(null);
  const activeLine = useRef<HTMLLIElement>(null);
  const lineNumbers = useRef<HTMLPreElement>(null);

  const preset = exampleFor(selected);
  const draftId = selected === "lesson" ? "lesson:" + lessonExample?.lessonId : "example:" + selected;
  const [draft, saveDraft] = useBrowserDraft(userId, "lab", draftId);
  const source = draft ?? preset.source;
  const run = execution?.source === source ? execution.trace : null;
  const step = run?.steps[stepIndex];
  const previous = run?.steps[stepIndex - 1];
  const lines = source.split(/\r?\n/);
  const line = step ? lines[step.line - 1] ?? "" : "";
  const checkpoint = embedded && run && lessonExample?.source === source
    ? findLessonPrediction(lessonExample.lessonId, lines, run)
    : null;
  const predictionActive = Boolean(checkpoint && prediction !== "idle" && showTrace);
  const searchVariable = source === javaExamples.search.source ? line.match(/values\[(i|mid)\]/)?.[1] : undefined;
  const inspectedIndex = searchVariable ? Number(step?.locals.find(({ name }) => name === searchVariable)?.value) : undefined;

  useEffect(() => () => activeRun.current?.abort(), []);
  useEffect(() => {
    if (!embedded) return;
    const openLinkedLab = () => { if (window.location.hash === "#lesson-java-lab") setExpanded(true); };
    window.addEventListener("hashchange", openLinkedLab);
    const frame = window.requestAnimationFrame(openLinkedLab);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openLinkedLab);
    };
  }, [embedded]);
  useEffect(() => {
    if (!embedded || !expanded || window.location.hash !== "#lesson-java-lab") return;
    const frame = window.requestAnimationFrame(() => {
      const lab = document.getElementById("lesson-java-lab");
      lab?.scrollIntoView({ block: "start", behavior: "instant" });
      lab?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [embedded, expanded]);
  useEffect(() => {
    const pane = codePane.current;
    const active = activeLine.current;
    if (!pane || !active) return;
    if (active.offsetTop < pane.scrollTop || active.offsetTop + active.offsetHeight > pane.scrollTop + pane.clientHeight) {
      pane.scrollTop = Math.max(0, active.offsetTop - pane.clientHeight / 2);
    }
  }, [showTrace, stepIndex]);

  function exampleFor(choice: ExampleChoice) {
    return choice === "lesson" ? lessonExample ?? javaExamples[example] : javaExamples[choice];
  }

  function loadExample(next: ExampleChoice) {
    setSelected(next);
    setExecution(null);
    setMessage("");
    setShowTrace(false);
    setPrediction("idle");
  }

  async function start() {
    if (activeRun.current || !source.trim()) return;
    const controller = new AbortController();
    activeRun.current = controller;
    setPending(true);
    setExecution(null);
    setShowTrace(false);
    setPrediction("idle");
    setMessage("");
    try {
      const response = await fetch("/api/java-lab", {
        method: "POST",
        headers: { "Content-Type": "text/plain; charset=utf-8" },
        body: source,
        signal: controller.signal,
      });
      const payload = await response.json();
      if (!response.ok) {
        setMessage(typeof payload.message === "string" ? payload.message : "The Java run could not start.");
        return;
      }
      const result = javaTraceSchema.parse(payload);
      setExecution({ source, trace: result });
      setStepIndex(0);
      setShowTrace(result.steps.length > 0);
    } catch {
      if (!controller.signal.aborted) setMessage("Could not reach the Java runner. Try again.");
    } finally {
      activeRun.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  const viewingTrace = Boolean(showTrace && run && step);
  const status = pending ? "Compiling and tracing…" : message || (run && {
    complete: "Run complete.",
    "compile-error": "Compilation failed.",
    "runtime-error": "The program stopped with a runtime error.",
    limit: "The run stopped at the trace or time limit. The steps captured are available below.",
  }[run.status]);
  const outcome = pending ? "running" : message ? "error" : run?.status;
  const hasOutput = Boolean(run && (run.stdout || run.stderr));
  const PanelTitle = embedded ? "h3" : "h2";

  function goToStep(index: number) {
    setPrediction("idle");
    setStepIndex(index);
  }

  return (
    <section aria-label={embedded ? "Java lab" : "Java workspace"} className={embedded ? "java-lab java-lab-embedded" : "java-lab"}
      data-wide={embedded && expanded && wide ? "true" : undefined}>
      {embedded ? (
        <>
          <button aria-controls={id} aria-expanded={expanded} className="java-lab-toggle" onClick={() => setExpanded(!expanded)} type="button">
            <span>Java lab</span><ChevronDown aria-hidden="true" size={16} />
          </button>
        </>
      ) : null}
      <div className="java-lab-body" data-expanded={expanded} id={id}>
        <div className="java-lab-controls">
          <div className="java-lab-example">
            {embedded ? (
              <>
                <p>{preset.title}</p>
                <Link className="text-link" href={lessonExample ? `/visualizer?lesson=${lessonExample.lessonId}` : `/visualizer?example=${selected}`}>Open full lab<ArrowUpRight aria-hidden="true" size={14} /></Link>
                <button type="button" className="button-secondary java-lab-widen" aria-pressed={wide} onClick={() => setWide(!wide)}>
                  {wide ? <Minimize2 aria-hidden="true" size={14} /> : <Maximize2 aria-hidden="true" size={14} />}
                  {wide ? "Restore lesson layout" : "Expand workspace"}
                </button>
              </>
            ) : (
              <div className="java-lab-select">
                <label htmlFor={`${id}-example`}>Example</label>
                <select disabled={pending} id={`${id}-example`} value={selected} onChange={(event) => loadExample(event.target.value as ExampleChoice)}>
                  {lessonExample && <option value="lesson">{lessonExample.title}</option>}
                  {Object.entries(javaExamples).map(([key, item]) => <option key={key} value={key}>{item.title}</option>)}
                </select>
              </div>
            )}
          </div>

          <div className="java-lab-toolbar">
            <button className="button-primary" disabled={pending || !source.trim()} onClick={start} type="button">
              <Play aria-hidden="true" size={15} />{pending ? "Running…" : "Run & trace"}
            </button>
            {run?.steps.length ? (
              <button className="button-secondary" onClick={() => setShowTrace(!showTrace)} type="button">
                {viewingTrace ? "Edit code" : "View trace"}
              </button>
            ) : null}
            <button className="button-secondary java-lab-reset" disabled={pending || (source === preset.source && !run)} onClick={() => { saveDraft(null); loadExample(selected); }} type="button">
              <RotateCcw aria-hidden="true" size={14} />Reset example
            </button>
          </div>
        </div>
        <p className="java-lab-status" data-outcome={outcome} role="status">{status}</p>

        <div className="java-lab-workspace">
          <div className="java-lab-editor">
            <div className="java-lab-panel-heading">
              <PanelTitle>{viewingTrace ? "Java source" : <label htmlFor={`${id}-source`}>Java source</label>}</PanelTitle>
              <span>{lines.length} {lines.length === 1 ? "line" : "lines"}</span>
            </div>
            {viewingTrace && step ? (
              <ol aria-label="Java source lines" className="java-lab-code" ref={codePane} tabIndex={0}>
                {lines.map((text, index) => (
                  <li aria-current={step.line === index + 1 ? "step" : undefined} key={index}
                    ref={step.line === index + 1 ? activeLine : undefined}>
                    <span aria-hidden="true">{index + 1}</span><code>{text || " "}</code>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="java-lab-input">
                <pre aria-hidden="true" className="java-lab-line-numbers" ref={lineNumbers}>
                  {lines.map((_, index) => index + 1).join("\n")}
                </pre>
                <textarea autoCapitalize="off" id={`${id}-source`} maxLength={24000} readOnly={pending} rows={12}
                  onScroll={(event) => {
                    if (lineNumbers.current) lineNumbers.current.scrollTop = event.currentTarget.scrollTop;
                  }}
                  spellCheck={false} value={source} onChange={(event) => {
                    saveDraft(event.target.value === preset.source ? null : event.target.value);
                    setExecution(null);
                    setMessage("");
                  }} />
              </div>
            )}
          </div>

          <section aria-label="Execution trace" className="java-lab-trace" onKeyDown={(event) => {
            if (!run || !viewingTrace || event.target instanceof HTMLInputElement && event.target.type === "range") return;
            if (event.target instanceof HTMLTextAreaElement) return;
            const target = { ArrowLeft: stepIndex - 1, ArrowRight: stepIndex + 1, Home: 0, End: run.steps.length - 1 }[event.key];
            if (target === undefined || (event.key === "ArrowRight" && prediction === "guess")) return;
            event.preventDefault();
            goToStep(Math.min(run.steps.length - 1, Math.max(0, target)));
          }}>
            <div className="java-lab-panel-heading">
              <PanelTitle>Execution trace</PanelTitle>
              {viewingTrace && run && <span className="java-lab-step-count">Step {stepIndex + 1} of {run.steps.length}</span>}
            </div>
            {viewingTrace && step && run ? (
              <>
                <div className="java-lab-stepper">
                  <button className="button-secondary" disabled={stepIndex === 0} onClick={() => goToStep(stepIndex - 1)} type="button">Previous</button>
                  <input aria-label="Trace step" aria-valuetext={`Step ${stepIndex + 1} of ${run.steps.length}`} className="java-lab-range"
                    min={1} max={run.steps.length} type="range" value={stepIndex + 1}
                    onChange={(event) => goToStep(Number(event.target.value) - 1)} />
                  <button className="button-secondary" disabled={stepIndex === run.steps.length - 1 || prediction === "guess"} onClick={() => goToStep(stepIndex + 1)} type="button">Next</button>
                </div>
                <div className="java-lab-inspector">
                  <div aria-live="polite" className="java-lab-step-description">
                    <strong>Line {step.line} <span aria-hidden="true">·</span> {step.method}()</strong>
                    {line && <code className="java-lab-step-source">{line.trimStart()}</code>}
                    <p>{explainSearchComparison(step, inspectedIndex) ?? explainStep(step, previous)}</p>
                  </div>
                  {checkpoint && (predictionActive ? (
                    <LessonPrediction checkpoint={checkpoint} revealed={prediction === "revealed"}
                      onReveal={() => { setStepIndex(checkpoint.step + 1); setPrediction("revealed"); }}
                      onRetry={() => { setStepIndex(checkpoint.step); setPrediction("guess"); }}
                      onSkip={() => goToStep(checkpoint.step + 1)} />
                  ) : (
                    <button type="button" className="button-secondary java-lab-predict" onClick={() => { setStepIndex(checkpoint.step); setPrediction("guess"); }}>
                      Predict the next step
                    </button>
                  ))}
                  <TraceValues inspectedIndex={inspectedIndex} previous={previous} step={step} />
                </div>
              </>
            ) : (
              <div className="java-lab-trace-empty">
                {pending ? "Recording execution steps…" : run?.steps.length ? "Select View trace to return to the last run." :
                  run?.diagnostics.length ? "Fix the compiler diagnostics, then run again." :
                  "Run the example to see the values before each highlighted line executes."}
              </div>
            )}
          </section>
        </div>

        {run?.diagnostics.length ? (
          <ul aria-label="Compiler diagnostics" className="java-lab-diagnostics">
            {run.diagnostics.map((diagnostic, index) => <li key={index}>{diagnostic.line ? `Line ${diagnostic.line}. ` : ""}{diagnostic.message}</li>)}
          </ul>
        ) : null}
        {!(predictionActive && prediction === "guess") && <details className="java-lab-output" key={run ? "result" : "ready"} open={hasOutput}>
          <summary>Console output</summary>
          {run?.stdout && <pre aria-label="Program output">{run.stdout}</pre>}
          {run?.stderr && <pre aria-label="Program errors" className="java-lab-error-output">{run.stderr}</pre>}
          {!hasOutput && <p>No console output.</p>}
        </details>}
      </div>
    </section>
  );
}

function TraceValues({ step, previous, inspectedIndex }: { step: JavaStep; previous?: JavaStep; inspectedIndex?: number }) {
  const sameCall = previous?.thread === step.thread && previous.stack.join("/") === step.stack.join("/");
  const scalars = step.locals.filter((local) => !local.elements);
  const arrays = step.locals.filter((local) => local.elements);
  return (
    <div className="java-lab-values">
      <h3>Before this line runs</h3>
      {arrays.map(({ name, elements, length }) => {
        const earlier = sameCall ? previous.locals.find((local) => local.name === name)?.elements : undefined;
        const activeIndex = name === "values" && inspectedIndex !== undefined && elements?.[inspectedIndex] !== undefined
          ? inspectedIndex
          : undefined;
        return (
          <div key={name} className="java-lab-array">
            <p>
              <code>{name}</code>
              {activeIndex !== undefined && <span>Inspecting index {activeIndex}</span>}
              {length === 0 && <span>Empty array</span>}
              {length !== undefined && length > (elements?.length ?? 0) && <span>First {elements?.length} of {length} items</span>}
            </p>
            <ol aria-label={`${name} array cells`}>
              {elements?.map((value, index) => (
                <li data-active={index === activeIndex} data-changed={earlier?.[index] !== undefined && earlier[index] !== value}
                  key={index}><code>{value}</code><span>{index}</span></li>
              ))}
            </ol>
          </div>
        );
      })}
      {scalars.length > 0 && (
        <dl className="java-lab-locals">{scalars.map(({ name, type, value }) => {
          const earlier = sameCall ? previous.locals.find((local) => local.name === name) : undefined;
          return <div data-changed={earlier !== undefined && earlier.value !== value} key={name}>
            <dt><code>{name}</code><small>{type}</small></dt>
            <dd><code>{value}</code></dd>
          </div>;
        })}</dl>
      )}
      {!scalars.length && !arrays.length && <p>No local values to display at this line.</p>}
      <div className="java-lab-stack">
        <h3>Call stack</h3>
        <ol aria-label="Call stack, latest call first">{step.stack.map((method, index) => <li key={index}><code>{method}()</code></li>)}</ol>
      </div>
    </div>
  );
}
