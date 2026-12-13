"use client";

import { ArrowRight, StickyNote } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { noteDraftKey, readNoteDraft, subscribeToNoteDrafts } from "@/features/progress/note-drafts";
import { TopicNoteEditor } from "@/features/progress/topic-note-editor";

type Topic = { id: string; title: string };
type SavedNote = { topicId: string; title: string; content: string; updatedAt: string; updatedLabel: string };

export function NotesLibrary({ userId, topics, notes }: { userId: string; topics: Topic[]; notes: SavedNote[] }) {
  const savedIds = new Set(notes.map((note) => note.topicId));
  const draftTopics = useSyncExternalStore(subscribeToNoteDrafts, () => topics
    .filter((topic) => !savedIds.has(topic.id) && readNoteDraft(noteDraftKey(userId, topic.id))?.trim())
    .map((topic) => topic.id)
    .join(","), () => "");

  if (!notes.length && !draftTopics) {
    return (
      <section className="empty-state">
        <StickyNote aria-hidden="true" size={22} />
        <h2>No notes yet</h2>
        <p>Write a note from a lesson or topic page to keep a reminder with that topic.</p>
        <Link className="button-primary" href="/curriculum">Browse curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
      </section>
    );
  }

  const draftIds = new Set(draftTopics.split(","));
  const entries = [
    ...topics.filter((topic) => draftIds.has(topic.id)).map((topic) => ({ topicId: topic.id, title: topic.title, content: "", updatedAt: null, updatedLabel: null })),
    ...notes,
  ];

  return (
    <div className="student-notes-list">
      {entries.map((note) => (
        <article className="card student-note-card" key={note.topicId}>
          <div className="student-note-heading">
            <StickyNote aria-hidden="true" size={17} />
            <h2><Link href={`/topics/${note.topicId}`}>{note.title}<ArrowRight aria-hidden="true" size={14} /></Link></h2>
            {note.updatedAt
              ? <time dateTime={note.updatedAt}>Updated {note.updatedLabel}</time>
              : <span className="note-draft-label">Unsaved draft</span>}
          </div>
          <TopicNoteEditor userId={userId} initialContent={note.content} topicId={note.topicId} />
        </article>
      ))}
    </div>
  );
}
