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
    <div className="page-stack reading-stack">
      <header className="page-heading">
        <h1>Notes</h1>
        <p>Private reminders and examples attached to the topics you study.</p>
      </header>
      <NotesLibrary
        key={userId}
        userId={userId}
        notes={notes.map((note) => ({ ...note, updatedLabel: new Date(note.updatedAt).toLocaleDateString() }))}
        topics={topics}
      />
    </div>
  );
}
