"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

type Entry = { id: string; label: string; level: number };

export function LessonTableOfContents() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const content = document.getElementById("lesson-body");
    if (!content) return;
    const headings = Array.from(content.querySelectorAll<HTMLElement>("h2, h3, h4"))
      .filter((heading) => !heading.closest("[data-practice-problem]"));
    const nextEntries = headings.map((heading, index) => {
      const label = heading.textContent?.trim() ?? "Section";
      const slug = label.toLowerCase().normalize("NFKD").replace(/[^\p{Letter}\p{Number}]+/gu, "-").replace(/^-|-$/g, "");
      const id = `lesson-section-${index + 1}-${slug || "section"}`;
      heading.id = id;
      return { id, label, level: Number(heading.tagName.slice(1)) };
    });
    const frame = window.requestAnimationFrame(() => {
      setEntries(nextEntries);
      const section = headings.find((heading) => `#${heading.id}` === window.location.hash);
      section?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!entries.length) return null;

  return (
    <nav aria-label="On this page" className="lesson-toc">
      <p className="lesson-toc-label">On this page</p>
      <button
        aria-controls="lesson-sections"
        aria-expanded={expanded}
        className="lesson-toc-toggle"
        onClick={() => setExpanded(!expanded)}
        type="button"
      >
        On this page <ChevronDown aria-hidden="true" size={16} />
      </button>
      <ol data-expanded={expanded} id="lesson-sections">
        {entries.map((entry) => <li className={`lesson-toc-level-${entry.level}`} key={entry.id}><a href={`#${entry.id}`}>{entry.label}</a></li>)}
      </ol>
    </nav>
  );
}
