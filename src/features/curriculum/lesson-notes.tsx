import { ChevronDown, StickyNote } from "lucide-react";
import type { ReactNode } from "react";

export function LessonNotes({ topicTitle, children }: { topicTitle: string; children: ReactNode }) {
  return (
    <details className="lesson-notes">
      <summary className="lesson-disclosure">
        <StickyNote aria-hidden="true" size={16} />Personal notes<ChevronDown aria-hidden="true" size={16} />
      </summary>
      <div className="lesson-notes-content">
        <p className="lesson-notes-topic">{topicTitle}</p>
        {children}
      </div>
    </details>
  );
}
