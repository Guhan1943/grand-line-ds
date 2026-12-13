"use client";

import { useRef, useState } from "react";
import { maxBackupBytes } from "./limits";
import styles from "@/app/(workspace)/practice/practice.module.css";

const labels = {
  notes: "Notes", bookmarks: "Bookmarks", progress: "Topic progress records",
  experiments: "Experiments", templates: "Templates", lessons: "Verified lesson completions",
  studyIntervals: "Verified study intervals", quizzes: "Verified quiz attempts",
  challenges: "Verified challenge attempts", assistance: "Verified challenge assistance records",
} as const;

type Counts = Record<keyof typeof labels, number>;
type Preview = { token: string; counts: Counts; warnings: string[]; unverified: boolean; canReplace: boolean };

export function BackupControls() {
  const file = useRef<HTMLInputElement>(null);
  const [document, setDocument] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  async function request(mode: "preview" | "merge" | "replace") {
    setPending(true);
    setErrors([]);
    setSuccess("");
    try {
      let source = document;
      if (mode === "preview") {
        setPreview(null);
        setConfirming(false);
        const selected = file.current?.files?.[0];
        if (!selected || selected.size > maxBackupBytes) {
          setErrors(["Choose a JSON file up to 4 MB."]);
          return;
        }
        source = await selected.text();
      }
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (preview) headers["X-Backup-Preview"] = preview.token;
      if (mode === "replace") headers["X-Backup-Confirmation"] = confirmation;
      const result = await fetch("/api/data-portability?mode=" + mode, { method: "POST", headers, body: source });
      const feedback = await result.json();
      if (!result.ok) {
        setErrors(feedback.errors ?? ["The backup could not be processed. Try again."]);
        return;
      }
      if (mode === "preview") {
        setPreview(feedback as Preview);
        setDocument(source);
      } else {
        setPreview(null);
        setConfirming(false);
        setConfirmation("");
        setDocument("");
        if (file.current) file.current.value = "";
        setSuccess(mode === "merge" ? "Backup merged." : "Account collections restored.");
      }
    } catch {
      setErrors(["The backup could not be processed. Try again."]);
    } finally {
      setPending(false);
    }
  }

  return (
    <section className={`card ${styles.panel}`} aria-labelledby="restore-heading">
      <h2 id="restore-heading">Restore a backup</h2>
      <form className={styles.filters} onSubmit={(event) => { event.preventDefault(); void request("preview"); }}>
        <label>Backup file<input ref={file} name="backup" type="file" accept=".json,application/json" required disabled={pending}
          onChange={() => { setPreview(null); setDocument(""); setConfirming(false); setConfirmation(""); setErrors([]); setSuccess(""); }} /></label>
        <button className="button-secondary" type="submit" disabled={pending}>Preview import</button>
      </form>
      <p role="status">{pending ? "Checking backup…" : success}</p>
      {errors.length > 0 && <ul role="alert" className={styles.bullets}>{errors.map((error, index) => <li key={index}>{error}</li>)}</ul>}
      {preview && (
        <div className={styles.stack}>
          <h3>Import preview</h3>
          <dl className={styles.stats}>
            {Object.entries(labels).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{preview.counts[key as keyof Counts]}</dd></div>)}
          </dl>
          {preview.warnings.map((warning) => <p key={warning}>{warning}</p>)}
          {preview.unverified && <p>Grades and tracked evidence require a verified backup from this account. Personal collections can still be restored.</p>}
          <div className={styles.buttons}>
            <button className="button-primary" type="button" disabled={pending} onClick={() => void request("merge")}>Merge backup</button>
            {preview.canReplace && !confirming && <button className="button-secondary" type="button" disabled={pending} onClick={() => setConfirming(true)}>Replace collections</button>}
          </div>
          {confirming && (
            <div className={styles.stack}>
              <p>Replacement updates your profile name, preferences, topic progress, notes, bookmarks, experiments and templates. Existing verified learning evidence stays in your account.</p>
              <p>Download a backup before replacing your collections if you want to restore the current records later.</p>
              <div className={styles.filters}>
                <label>Type REPLACE to confirm<input value={confirmation} onChange={(event) => setConfirmation(event.target.value)} /></label>
                <button className="button-primary" type="button" disabled={pending || confirmation !== "REPLACE"} onClick={() => void request("replace")}>Confirm replacement</button>
                <button className="button-secondary" type="button" disabled={pending} onClick={() => { setConfirming(false); setConfirmation(""); }}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
