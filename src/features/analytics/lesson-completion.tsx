"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import { Check, CircleCheck } from "lucide-react";
import { completeLessonAction } from "./actions";

// Shared between the rail key and the end-of-lesson bar so that marking one updates both.
const completed = new Set<string>();
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
function markCompleted(key: string) {
  completed.add(key);
  listeners.forEach((listener) => listener());
}

export function LessonCompletion({ topicId, lessonId, initialCompleted, topicTitle, variant = "end" }: {
  topicId: string;
  lessonId: string;
  initialCompleted: boolean;
  topicTitle?: string;
  variant?: "end" | "rail";
}) {
  const key = topicId + ":" + lessonId;
  const shared = useSyncExternalStore(subscribe, () => completed.has(key), () => false);
  const done = initialCompleted || shared;
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function complete() {
    setMessage("");
    startTransition(async () => {
      try {
        const result = await completeLessonAction(topicId, lessonId);
        if (result.ok) { markCompleted(key); setMessage("Lesson completion saved."); }
        else setMessage(result.message);
      } catch {
        setMessage("Could not save completion. Try again.");
      }
    });
  }

  const control = done ? (
    <p className="lesson-completion-done"><CircleCheck size={17} aria-hidden="true" /> Completed</p>
  ) : (
    <button className={variant === "end" ? "button-primary" : "button-secondary"} disabled={pending} type="button" onClick={complete}>
      <Check size={16} aria-hidden="true" />{pending ? "Saving…" : "Mark lesson complete"}
    </button>
  );

  if (variant === "rail") {
    return (
      <div className="lesson-completion" data-variant="rail" data-done={done || undefined}>
        {control}
        <span className="sr-only" role="status">{message}</span>
      </div>
    );
  }
  return (
    <section aria-label="Lesson completion" className="lesson-completion" data-variant="end" data-done={done || undefined}>
      <p className="lesson-completion-copy">
        {done ? `This lesson counts toward ${topicTitle ?? "this topic"}.` : `Finished reading? Mark it complete to count it toward ${topicTitle ?? "this topic"}.`}
      </p>
      {control}
      <span className="sr-only" role="status">{message}</span>
    </section>
  );
}
