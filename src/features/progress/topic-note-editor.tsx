"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { saveTopicNoteAction } from "@/features/progress/actions";

export function TopicNoteEditor({ topicId, initialContent }: { topicId: string; initialContent: string }) {
  const [content, setContent] = useState(initialContent);
  const [savedContent, setSavedContent] = useState(initialContent);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    try {
      const result = await saveTopicNoteAction({ topicId, content });
      if (!result.ok) setMessage(result.message);
      else {
        setSavedContent(content.trim());
        setMessage(content.trim() ? "Note saved." : "Note removed.");
      }
    } catch {
      setMessage("Note could not be saved. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="topic-note-editor" onSubmit={saveNote}>
      <label htmlFor={`topic-note-${topicId}`}>Your private note</label>
      <p>Only you can see this note. It is saved to your account.</p>
      <textarea
        id={`topic-note-${topicId}`}
        maxLength={10_000}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Capture a question, example, or reminder…"
        rows={5}
        value={content}
      />
      <div className="topic-note-footer">
        <span>{content.length.toLocaleString()} / 10,000</span>
        <button className="button-secondary" disabled={pending || content === savedContent} type="submit">
          {pending ? "Saving…" : content.trim() ? "Save note" : "Remove note"}
        </button>
      </div>
      {message && <p aria-live="polite" className="student-action-message" role="status">{message}</p>}
    </form>
  );
}
