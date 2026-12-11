"use client";

import { useState, useTransition, type FormEvent } from "react";
import Link from "next/link";
import { saveExperimentAction, saveTemplateAction } from "./actions";
import type { ExperimentConfiguration } from "./configuration";
import styles from "@/app/(workspace)/practice/practice.module.css";

type Item = { id: string; revision: number; name: string };
export type EditorArtifact =
  | (Item & { kind: "experiment"; topicId: string | null; cursor: number; configuration: ExperimentConfiguration })
  | (Item & { kind: "template"; category: string; configuration: ExperimentConfiguration })
  | { kind: "builtin"; name: string; configuration: ExperimentConfiguration };

export function SaveExperimentControls({ artifact, configuration, cursor, hasChanges, topics }: {
  artifact: EditorArtifact | null;
  configuration: ExperimentConfiguration;
  cursor: number;
  hasChanges: boolean;
  topics: { id: string; title: string }[];
}) {
  const [experiment, setExperiment] = useState(artifact?.kind === "experiment" ? { id: artifact.id, revision: artifact.revision } : undefined);
  const [template, setTemplate] = useState(artifact?.kind === "template" ? { id: artifact.id, revision: artifact.revision } : undefined);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function save(event: FormEvent<HTMLFormElement>, kind: "experiment" | "template") {
    event.preventDefault();
    if (pending || hasChanges) return;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    setMessage("");
    startTransition(async () => {
      try {
        const result = kind === "experiment"
          ? await saveExperimentAction({ name, configuration, cursor, topicId: form.get("topic") || null, existing: experiment })
          : await saveTemplateAction({ name, category: String(form.get("category") ?? ""), configuration, existing: template });
        if (!result.ok) { setMessage(result.message); return; }
        const metadata = { id: result.id, revision: result.revision };
        if (kind === "experiment") setExperiment(metadata);
        else setTemplate(metadata);
        setMessage(kind === "experiment" ? "Experiment saved." : "Template saved.");
      } catch {
        setMessage("Changes could not be saved. Try again.");
      }
    });
  }

  return (
    <section className={styles.panel} aria-labelledby="save-visualization">
      <h2 id="save-visualization">Save your work</h2>
      {hasChanges && <p>Build steps to apply your input edits before saving.</p>}
      <details>
        <summary>{experiment ? "Update experiment" : "Save experiment"}</summary>
        <form className={styles.filters} onSubmit={(event) => save(event, "experiment")}>
          <label>Name<input name="name" maxLength={100} required defaultValue={artifact?.name} /></label>
          <label>Topic<select name="topic" defaultValue={artifact?.kind === "experiment" ? artifact.topicId ?? "" : ""}>
            <option value="">No topic</option>
            {topics.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select></label>
          <button className="button-primary" type="submit" disabled={pending || hasChanges}>Save experiment</button>
        </form>
      </details>
      <details>
        <summary>{template ? "Edit template" : "Save as template"}</summary>
        <form className={styles.filters} onSubmit={(event) => save(event, "template")}>
          <label>Template name<input name="name" maxLength={100} required defaultValue={artifact?.name} /></label>
          <label>Category<input name="category" maxLength={50} required defaultValue={artifact?.kind === "template" ? artifact.category : ""} /></label>
          <button className="button-primary" type="submit" disabled={pending || hasChanges}>Save template</button>
        </form>
      </details>
      <p role="status">{pending ? "Saving…" : message}</p>
      <Link className="text-link" href="/experiments">Open experiment library</Link>
    </section>
  );
}
