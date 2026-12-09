"use client";

import { ChevronDown, StickyNote } from "lucide-react";
import { useState, type ReactNode } from "react";

export function LessonNotes({ topicTitle, children }: { topicTitle: string; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside aria-label="Topic notes" className="lesson-notes">
      <h2 className="lesson-notes-heading"><StickyNote aria-hidden="true" size={17} />Topic notes</h2>
      <button
        aria-controls="lesson-notes-content"
        aria-expanded={expanded}
        className="lesson-notes-toggle"
        onClick={() => setExpanded(!expanded)}
        type="button"
      >
        <StickyNote aria-hidden="true" size={17} />
        Topic notes
        <ChevronDown aria-hidden="true" size={16} />
      </button>
      <div className="lesson-notes-content" data-expanded={expanded} id="lesson-notes-content">
        <p className="lesson-notes-topic">{topicTitle}</p>
        {children}
      </div>
    </aside>
  );
}
