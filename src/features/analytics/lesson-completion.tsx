"use client";

import { useState, useTransition } from "react";
import { Check } from "lucide-react";
import { completeLessonAction } from "./actions";

export function LessonCompletion({ topicId, lessonId, initialCompleted }: {
  topicId: string;
  lessonId: string;
  initialCompleted: boolean;
}) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  return (
    <div className="lesson-completion">
      {completed ? <p><Check size={16} aria-hidden="true" /> Lesson completed</p> : (
        <button className="button-secondary" disabled={pending} type="button" onClick={() => {
          setMessage("");
          startTransition(async () => {
            try {
              const result = await completeLessonAction(topicId, lessonId);
              if (result.ok) { setCompleted(true); setMessage("Lesson completion saved."); }
              else setMessage(result.message);
            } catch {
              setMessage("Could not save completion. Try again.");
            }
          });
        }}>{pending ? "Saving…" : "Mark lesson complete"}</button>
      )}
      <span className={completed ? "sr-only" : undefined} role="status">{message}</span>
    </div>
  );
}
