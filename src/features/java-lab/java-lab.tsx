"use client";

import { ArrowUpRight, ChevronDown, Play, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { javaExamples, type JavaExampleId } from "@/features/java-lab/examples";
import type { LessonJavaExample } from "@/features/java-lab/lesson-example";
import { explainSearchComparison, explainStep, javaTraceSchema, type JavaStep, type JavaTrace } from "@/features/java-lab/trace";

type ExampleChoice = JavaExampleId | "lesson";

export function JavaLab({ example = "search", lessonExample, embedded = false }: {
  example?: JavaExampleId;
  lessonExample?: LessonJavaExample;
  embedded?: boolean;
}) {
  const id = useId();
  const [selected, setSelected] = useState<ExampleChoice>(lessonExample ? "lesson" : example);
  const [source, setSource] = useState<string>(lessonExample?.source ?? javaExamples[example].source);
  const [expanded, setExpanded] = useState(false);
  const [run, setRun] = useState<JavaTrace | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [showTrace, setShowTrace] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const activeRun = useRef<AbortController | null>(null);
  const codePane = useRef<HTMLOListElement>(null);
  const activeLine = useRef<HTMLLIElement>(null);

  const preset = exampleFor(selected);
  const step = run?.steps[stepIndex];
  const previous = run?.steps[stepIndex - 1];
  const lines = source.split(/\r?\n/);
  const line = step ? lines[step.line - 1] ?? "" : "";
  const searchVariable = source === javaExamples.search.source ? line.match(/values\[(i|mid)\]/)?.[1] : undefined;
  const inspectedIndex = searchVariable ? Number(step?.locals.find(({ name }) => name === searchVariable)?.value) : undefined;

  useEffect(() => () => activeRun.current?.abort(), []);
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
    setSource(exampleFor(next).source);
    setRun(null);
    setMessage("");
    setShowTrace(false);
  }

  async function start() {
    if (activeRun.current || !source.trim()) return;
    const controller = new AbortController();
    activeRun.current = controller;
    setPending(true);
    setRun(null);
    setShowTrace(false);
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
      setRun(result);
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

  return (
    <section aria-label={embedded ? "Java lab" : "Java workspace"} className={embedded ? "java-lab java-lab-embedded" : "java-lab"}>
      {embedded ? (
        <>
          <h2 className="java-lab-heading">Java lab</h2>
          <button aria-controls={id} aria-expanded={expanded} className="java-lab-toggle" onClick={() => setExpanded(!expanded)} type="button">
            <span>Java lab</span><ChevronDown aria-hidden="true" size={16} />
          </button>
        </>
      ) : null}
      <div className="java-lab-body" data-expanded={expanded} id={id}>
        <div className="java-lab-example">
          {embedded ? (
            <>
              <p>{preset.title}</p>
              <Link className="text-link" href={lessonExample ? `/visualizer?lesson=${lessonExample.lessonId}` : `/visualizer?example=${selected}`}>Open full lab<ArrowUpRight aria-hidden="true" size={14} /></Link>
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
          <button className="button-secondary java-lab-reset" disabled={pending || (source === preset.source && !run)} onClick={() => loadExample(selected)} type="button">
            <RotateCcw aria-hidden="true" size={14} />Reset example
          </button>
        </div>
        <p className="java-lab-status" role="status">{status}</p>

        <div className="java-lab-workspace">
          <div className="java-lab-editor">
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
              <>
                <label htmlFor={`${id}-source`}>Java source</label>
                <textarea autoCapitalize="off" id={`${id}-source`} maxLength={24000} readOnly={pending} rows={12}
                  spellCheck={false} value={source} onChange={(event) => {
                    setSource(event.target.value);
                    setRun(null);
                    setMessage("");
                  }} />
              </>
            )}
          </div>

          {viewingTrace && step && run ? (
            <div className="java-lab-trace">
              <div className="java-lab-stepper">
                <button className="button-secondary" disabled={stepIndex === 0} onClick={() => setStepIndex(stepIndex - 1)} type="button">Previous</button>
                <span>Step {stepIndex + 1} of {run.steps.length}</span>
                <button className="button-secondary" disabled={stepIndex === run.steps.length - 1} onClick={() => setStepIndex(stepIndex + 1)} type="button">Next</button>
              </div>
              <input aria-label="Trace step" className="java-lab-range" min={1} max={run.steps.length} type="range"
                value={stepIndex + 1} onChange={(event) => setStepIndex(Number(event.target.value) - 1)} />
              <div aria-live="polite" className="java-lab-step-description">
                <strong>Line {step.line} · {step.method}()</strong>
                <p>{explainSearchComparison(step, inspectedIndex) ?? explainStep(step, previous)}</p>
              </div>
              <TraceValues inspectedIndex={inspectedIndex} previous={previous} step={step} />
            </div>
          ) : null}
        </div>

        {run?.diagnostics.length ? (
          <ul aria-label="Compiler diagnostics" className="java-lab-diagnostics">
            {run.diagnostics.map((diagnostic, index) => <li key={index}>{diagnostic.line ? `Line ${diagnostic.line}. ` : ""}{diagnostic.message}</li>)}
          </ul>
        ) : null}
        {run && run.status !== "compile-error" && (
          <details className="java-lab-output" open={Boolean(run.stdout || run.stderr)}>
            <summary>Console output</summary>
            {run.stdout && <pre aria-label="Program output">{run.stdout}</pre>}
            {run.stderr && <pre aria-label="Program errors" className="java-lab-error-output">{run.stderr}</pre>}
            {!run.stdout && !run.stderr && <p>No console output.</p>}
          </details>
        )}
      </div>
    </section>
  );
}

function TraceValues({ step, previous, inspectedIndex }: { step: JavaStep; previous?: JavaStep; inspectedIndex?: number }) {
  const sameCall = previous?.thread === step.thread && previous.stack.join("/") === step.stack.join("/");
  const scalars = step.locals.filter((local) => !local.elements);
  const arrays = step.locals.filter((local) => local.elements?.length);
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
              {length !== elements?.length && <span>First {elements?.length} of {length} items</span>}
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
        <dl className="java-lab-locals">{scalars.map(({ name, type, value }) => (
          <div key={name}><dt title={type}><code>{name}</code></dt><dd><code>{value}</code></dd></div>
        ))}</dl>
      )}
      {!scalars.length && !arrays.length && <p>No local values to display at this line.</p>}
      <div className="java-lab-stack">
        <h3>Call stack</h3>
        <ol aria-label="Call stack, latest call first">{step.stack.map((method, index) => <li key={index}><code>{method}()</code></li>)}</ol>
      </div>
    </div>
  );
}
