"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";

type Entry = { id: string; label: string; level: number };

export function LessonTableOfContents({ children }: { children: ReactNode }) {
  const toolsId = useId();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [toolsExpanded, setToolsExpanded] = useState(false);
  const [reading, setReading] = useState({ percentage: 0, activeId: "" });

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
      heading.tabIndex = -1;
      return { id, label, level: Number(heading.tagName.slice(1)) };
    });
    const header = document.querySelector(".app-header");
    let frame = 0;
    function schedule() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!content) return;
        const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
        const readingTop = headerBottom + 18;
        const { top, bottom, height } = content.getBoundingClientRect();
        const viewport = window.innerHeight;
        const travel = Math.max(1, height - (viewport - readingTop));
        const percentage = bottom <= viewport ? 100 : Math.round(Math.min(1, Math.max(0, (readingTop - top) / travel)) * 100);
        const visible = headings.filter((heading) => heading.getClientRects().length);
        const atPageEnd = window.scrollY > 0 && window.scrollY + viewport >= document.documentElement.scrollHeight - 2;
        const active = atPageEnd
          ? visible.at(-1)
          : visible.findLast((heading) => heading.getBoundingClientRect().top <= readingTop) ?? visible[0];
        const activeId = active?.id ?? "";
        setReading((current) => current.percentage === percentage && current.activeId === activeId ? current : { percentage, activeId });
      });
    }

    const observer = new IntersectionObserver(schedule);
    for (const heading of headings) observer.observe(heading);
    const resize = new ResizeObserver(schedule);
    resize.observe(content);
    if (header) resize.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const start = window.requestAnimationFrame(() => {
      setEntries(nextEntries);
      const section = headings.find((heading) => `#${heading.id}` === window.location.hash);
      section?.scrollIntoView();
      schedule();
    });
    return () => {
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(start);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="lesson-reading-progress">
        <div><h2 id="reading-progress-label">Reading progress</h2><span aria-hidden="true">{reading.percentage}%</span></div>
        <progress aria-labelledby="reading-progress-label" max={100} value={reading.percentage} />
      </div>
      <button type="button" className="lesson-disclosure lesson-companion-toggle" aria-controls={toolsId}
        aria-expanded={toolsExpanded} onClick={() => setToolsExpanded(!toolsExpanded)}>
        Lesson tools <ChevronDown aria-hidden="true" size={16} />
      </button>
      <div id={toolsId} className="lesson-companion-tools" data-expanded={toolsExpanded}>
        {entries.length > 0 && (
          <nav aria-label="On this page" className="lesson-toc">
            <h2 className="lesson-toc-label">On this page</h2>
            <button aria-controls="lesson-sections" aria-expanded={expanded} className="lesson-disclosure lesson-toc-toggle"
              onClick={() => setExpanded(!expanded)} type="button">
              On this page <ChevronDown aria-hidden="true" size={16} />
            </button>
            <ol data-expanded={expanded} id="lesson-sections">
              {entries.map((entry) => (
                <li className={`lesson-toc-level-${entry.level}`} key={entry.id}>
                  <a aria-current={reading.activeId === entry.id ? "location" : undefined} href={`#${entry.id}`}>{entry.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {children}
      </div>
    </>
  );
}
