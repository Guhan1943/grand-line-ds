import { ArrowRight, StickyNote } from "lucide-react";
import Link from "next/link";
import { TopicNoteEditor } from "@/features/progress/topic-note-editor";
import { getUserNotes } from "@/features/progress/service";
import { requireCurrentUserId } from "@/lib/current-user";

export const metadata = { title: "Notes · Grand Line DSA" };

export default async function NotesPage() {
  const userId = await requireCurrentUserId("/notes");
  const notes = await getUserNotes(userId);

  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="page-context">Your study library</p>
        <h1>Notes</h1>
        <p>Private reminders and examples attached to the topics you study.</p>
      </header>
      {notes.length ? <div className="student-notes-list">
        {notes.map((note) => <article className="student-note-card" key={note.topicId}>
          <div className="student-note-heading">
            <StickyNote aria-hidden="true" size={17} />
            <h2><Link href={`/topics/${note.topicId}`}>{note.title}<ArrowRight aria-hidden="true" size={14} /></Link></h2>
            <time dateTime={note.updatedAt}>Updated {new Date(note.updatedAt).toLocaleDateString()}</time>
          </div>
          <TopicNoteEditor initialContent={note.content} topicId={note.topicId} />
        </article>)}
      </div> : <section className="empty-state">
        <StickyNote aria-hidden="true" size={22} />
        <h2>No notes yet</h2>
        <p>Write a note from any topic page to keep a reminder with that part of the curriculum.</p>
        <Link className="button-primary" href="/curriculum">Browse curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
      </section>}
    </div>
  );
}
