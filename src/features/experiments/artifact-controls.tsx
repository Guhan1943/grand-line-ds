"use client";

import { useState, useTransition } from "react";
import { changeArtifactAction } from "./actions";
import styles from "@/app/(workspace)/practice/practice.module.css";

export function ArtifactControls({ id, revision, kind, archived }: {
  id: string;
  revision: number;
  kind: "experiment" | "template";
  archived?: boolean;
}) {
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  function change(operation: "archive" | "restore" | "duplicate" | "delete") {
    setError("");
    startTransition(async () => {
      try {
        const result = await changeArtifactAction({ id, revision, kind, operation });
        if (!result.ok) setError(result.message);
        setConfirm(false);
      } catch {
        setError("This change could not be saved. Try again.");
      }
    });
  }
  return (
    <>
      <div className={styles.buttons}>
        {kind === "experiment" && <button className="button-secondary" type="button" disabled={pending}
          onClick={() => change(archived ? "restore" : "archive")}>{archived ? "Restore" : "Archive"}</button>}
        <button className="button-secondary" type="button" disabled={pending} onClick={() => change("duplicate")}>Duplicate</button>
        {confirm ? (
          <>
            <button className="button-primary" type="button" disabled={pending} onClick={() => change("delete")}>Confirm delete</button>
            <button className="button-secondary" type="button" disabled={pending} onClick={() => setConfirm(false)}>Cancel</button>
          </>
        ) : <button className="button-secondary" type="button" disabled={pending} onClick={() => setConfirm(true)}>Delete</button>}
      </div>
      {(pending || error) && <p role="status">{pending ? "Updating…" : error}</p>}
    </>
  );
}
