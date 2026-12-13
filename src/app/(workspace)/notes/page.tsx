import { Plus } from "lucide-react";
import Link from "next/link";
import { NotesLibrary } from "@/features/progress/notes-library";
import { getUserNotes } from "@/features/progress/service";
import { requireCurrentUserId } from "@/lib/current-user";
import { curriculumManifest } from "@/lib/curriculum";

export const metadata = { title: "Notes · Grand Line DSA" };

export default async function NotesPage() {
  const userId = await requireCurrentUserId("/notes");
  const notes = await getUserNotes(userId);
  const topics = curriculumManifest.topics.map(({ id, title }) => ({ id, title }));

  return (
    <div className="page-stack page-wide">
      <header className="page-heading">
        <h1>Notes</h1>
        <p>Private reminders and examples attached to the topics you study.</p>
      </header>
      <div className="page-grid">
        <div className="page-main">
          <NotesLibrary
            key={userId}
            userId={userId}
            notes={notes.map((note) => ({ ...note, updatedLabel: new Date(note.updatedAt).toLocaleDateString() }))}
            topics={topics}
          />
        </div>
        <aside aria-label="Notes summary" className="page-rail">
          <section aria-labelledby="notes-count" className="card">
            <header className="card-header">
              <h2 id="notes-count">Your notes</h2>
              <Link aria-label="Browse curriculum" className="round-button" href="/curriculum"><Plus aria-hidden="true" size={16} /></Link>
            </header>
            <p className="big-figure"><span className="big-number">{notes.length}</span><span className="big-label">{notes.length === 1 ? "topic" : "topics"}<br />with notes</span></p>
            <p className="card-note">Notes save as you type. Add one from any topic or lesson page.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
