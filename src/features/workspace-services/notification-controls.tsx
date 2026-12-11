"use client";

import { useState, useTransition } from "react";
import { notificationAction } from "./actions";
import styles from "@/app/(workspace)/practice/practice.module.css";

export function NotificationControls({ id, unread }: { id?: string; unread?: boolean }) {
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function change(operation: "readAll" | "read" | "delete") {
    setMessage("");
    startTransition(async () => {
      try {
        const result = await notificationAction(operation === "readAll" ? { operation } : { id, operation });
        if (!result.ok) setMessage(result.message);
      } catch {
        setMessage("The change could not be saved. Try again.");
      }
    });
  }

  return (
    <div className={styles.buttons}>
      {id ? (
        <>
          {unread && <button className="button-secondary" type="button" disabled={pending} onClick={() => change("read")}>Mark read</button>}
          <button className="button-secondary" type="button" disabled={pending} onClick={() => change("delete")}>Delete</button>
        </>
      ) : <button className="button-secondary" type="button" disabled={pending} onClick={() => change("readAll")}>Mark all read</button>}
      {message && <span role="status">{message}</span>}
    </div>
  );
}
