"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import { saveTopicNoteAction } from "@/features/progress/actions";
import { noteDraftKey, readNoteDraft, subscribeToNoteDrafts, writeNoteDraft } from "@/features/progress/note-drafts";

export function TopicNoteEditor({ userId, topicId, initialContent }: { userId: string; topicId: string; initialContent: string }) {
  const key = noteDraftKey(userId, topicId);
  const localDraft = useSyncExternalStore(subscribeToNoteDrafts, () => readNoteDraft(key), () => null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const [unsavedInMemory, setUnsavedInMemory] = useState<string | null>(null);
  const [savedContent, setSavedContent] = useState(initialContent);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const content = unsavedInMemory ?? localDraft ?? savedContent;
  const note = content.trim();
  const hasChanges = note !== savedContent;
  const removingNote = Boolean(savedContent) && !note;

  useEffect(() => {
    if (localDraft !== null && localDraft.trim() === initialContent) writeNoteDraft(key, null, localDraft);
  }, [initialContent, key, localDraft]);

  function changeNote(value: string) {
    const matchesSaved = value.trim() === savedContent;
    const stored = matchesSaved ? writeNoteDraft(key, null, localDraft) : writeNoteDraft(key, value);
    setUnsavedInMemory(stored ? null : value);
    setMessage("");
  }

  function discardDraft() {
    const cleared = writeNoteDraft(key, null, localDraft);
    if (!cleared && localDraft !== null) {
      setMessage("This browser could not discard the draft. Try again.");
      return;
    }
    setUnsavedInMemory(null);
    setMessage("Draft discarded.");
    textarea.current?.focus();
  }

  async function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !hasChanges) return;
    setPending(true);
    setMessage("");
    try {
      const result = await saveTopicNoteAction({ topicId, content: note });
      if (!result.ok) setMessage(result.message);
      else {
        setSavedContent(note);
        setUnsavedInMemory(null);
        // Keep a new note in the Notes list until the server returns the saved row.
        if (!note || initialContent) writeNoteDraft(key, null, localDraft);
        setMessage(note ? "Note saved." : "Note removed.");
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
      <p id={`topic-note-help-${topicId}`}>Drafts stay in this browser. Saving a note adds it to your account.</p>
      <textarea
        aria-describedby={`topic-note-help-${topicId}`}
        readOnly={pending}
        ref={textarea}
        id={`topic-note-${topicId}`}
        maxLength={10_000}
        onChange={(event) => changeNote(event.target.value)}
        placeholder="Capture a question, example, or reminder…"
        rows={5}
        value={content}
      />
      <div className="topic-note-footer">
        <span>{content.length.toLocaleString()} / 10,000</span>
        <div className="topic-note-actions">
          {hasChanges && <button className="button-secondary" disabled={pending} onClick={discardDraft} type="button">Discard draft</button>}
          <button className="button-secondary" disabled={pending || !hasChanges} type="submit">
            {pending ? "Saving…" : removingNote ? "Remove note" : "Save note"}
          </button>
        </div>
      </div>
      <div className="note-draft-status" role="status">
        {message || (hasChanges
          ? (unsavedInMemory !== null ? "This browser could not keep the draft. Save your note before leaving." : "Draft kept in this browser.")
          : savedContent ? "Saved to your account." : "")}
      </div>
    </form>
  );
}
