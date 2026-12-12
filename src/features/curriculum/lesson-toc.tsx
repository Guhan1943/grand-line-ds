"use client";

import { BookOpen, ChevronDown, ListTree } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import styles from "./lesson-toc.module.css";

type Entry = { id: string; label: string; level: number };

type LessonWorkspaceProps = {
  heading: ReactNode;
  metadata: ReactNode;
  curriculum: ReactNode;
  tools: ReactNode;
  children: ReactNode;
  hasJavaLab: boolean;
};

export function LessonWorkspace({ heading, metadata, curriculum, tools, children, hasJavaLab }: LessonWorkspaceProps) {
  const workspaceRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLElement>(null);
  const readingRef = useRef<HTMLElement>(null);
  const toolsId = useId();
  const positionId = useId();
  const outlineId = useId();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [toolsExpanded, setToolsExpanded] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const workspace = workspaceRef.current;
    const lessonHeading = headingRef.current;
    const reader = readingRef.current;
    const content = reader?.querySelector("#lesson-body");
    if (!workspace || !lessonHeading || !reader || !content) return;

    const headings = Array.from(content.querySelectorAll<HTMLElement>("h2, h3, h4"))
      .filter((heading) => !heading.closest("[data-practice-problem]"));
    const nextEntries = headings.map((heading, index) => {
      const label = heading.textContent?.trim() || "Section";
      const slug = label.toLowerCase().normalize("NFKD").replace(/[^\p{Letter}\p{Number}]+/gu, "-").replace(/^-|-$/g, "");
      const id = heading.id || `lesson-section-${index + 1}-${slug || "section"}`;
      heading.id = id;
      heading.tabIndex = -1;
      return { id, label, level: Number(heading.tagName.slice(1)) };
    });
    const guideHeading = reader.querySelector<HTMLElement>("#guided-practice-title");
    if (guideHeading) {
      guideHeading.tabIndex = -1;
      headings.unshift(guideHeading);
      nextEntries.unshift({ id: guideHeading.id, label: "Guided practice", level: 2 });
    }
    const appHeader = document.querySelector(".app-header");
    const documentScroller = document.scrollingElement ?? document.documentElement;
    let frame = 0;
    let anchorFrame = 0;

    const findHashTarget = () => {
      const fragment = window.location.hash.slice(1);
      if (!fragment) return null;
      let id = fragment;
      try {
        id = decodeURIComponent(fragment);
      } catch {
        // A literal percent sign can be part of a manually entered fragment.
      }
      const target = document.getElementById(id);
      return target && reader.contains(target) ? target : null;
    };

    const getScrollport = () => {
      const overflow = getComputedStyle(reader).overflowY;
      return overflow === "auto" || overflow === "scroll" ? reader : documentScroller;
    };

    const updateHeadingOffset = () => {
      const position = getComputedStyle(lessonHeading).position;
      const offset = getScrollport() !== reader && position === "sticky"
        ? lessonHeading.getBoundingClientRect().height
        : 0;
      workspace.style.setProperty("--lesson-heading-height", `${offset}px`);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrollport = getScrollport();
        const scrollPadding = Number.parseFloat(getComputedStyle(scrollport).scrollPaddingBlockStart) || 0;
        const pane = scrollport === reader;
        const readerRect = reader.getBoundingClientRect();
        const lessonRect = lessonHeading.getBoundingClientRect();
        const appBottom = appHeader?.getBoundingClientRect().bottom ?? 0;
        const headingOffset = pane || getComputedStyle(lessonHeading).position !== "sticky" ? 0 : lessonRect.height;
        const readingTop = (pane
          ? readerRect.top + reader.clientTop + scrollPadding
          : Math.max(appBottom, lessonRect.bottom, scrollPadding + headingOffset)) + 8;

        const visible = headings.filter((heading) => heading.getClientRects().length);
        const atEnd = scrollport.scrollTop + scrollport.clientHeight >= scrollport.scrollHeight - 2;
        const anchor = atEnd ? findHashTarget() : null;
        const anchorTop = anchor?.getBoundingClientRect().top;
        const viewportBottom = pane ? readerRect.bottom : window.innerHeight;
        const anchoredHeading = anchor && visible.includes(anchor) && anchorTop !== undefined && anchorTop <= viewportBottom && anchorTop >= readingTop - 8;
        const active = anchoredHeading
          ? anchor
          : atEnd && scrollport.scrollTop > 0
            ? visible.at(-1)
            : visible.findLast((heading) => heading.getBoundingClientRect().top <= readingTop) ?? visible[0];
        setActiveId(active?.id ?? "");
      });
    };

    const resize = new ResizeObserver(() => {
      updateHeadingOffset();
      schedule();
    });
    resize.observe(content);
    if (guideHeading?.parentElement) resize.observe(guideHeading.parentElement);
    resize.observe(lessonHeading);
    resize.observe(reader);
    if (appHeader) resize.observe(appHeader);
    reader.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    const start = window.requestAnimationFrame(() => {
      setEntries(nextEntries);
      anchorFrame = window.requestAnimationFrame(() => {
        updateHeadingOffset();
        findHashTarget()?.scrollIntoView();
        schedule();
      });
    });

    return () => {
      resize.disconnect();
      reader.removeEventListener("scroll", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.cancelAnimationFrame(start);
      window.cancelAnimationFrame(anchorFrame);
      window.cancelAnimationFrame(frame);
      workspace.style.removeProperty("--lesson-heading-height");
    };
  }, []);

  const section = Math.max(1, entries.findIndex((entry) => entry.id === activeId) + 1);
  const position = `Section ${section} of ${entries.length}`;

  return (
    <article className="lesson-layout" data-java-lab={hasJavaLab || undefined} ref={workspaceRef}>
      <header className="lesson-heading" ref={headingRef}>
        {heading}
        <div className="lesson-heading-footer">
          {metadata}
          {entries.length > 0 && (
            <div className={`lesson-reading-progress ${styles.position}`}>
              <h2 id={positionId}><BookOpen aria-hidden="true" size={16} />Reading position</h2>
              <progress aria-labelledby={positionId} aria-valuetext={position} max={entries.length} value={section} />
              <span aria-hidden="true">{position}</span>
            </div>
          )}
        </div>
      </header>
      {curriculum}
      <aside aria-label="Lesson companion" className="lesson-rail">
        <button type="button" className="lesson-disclosure lesson-companion-toggle" aria-controls={toolsId}
          aria-expanded={toolsExpanded} onClick={() => setToolsExpanded((open) => !open)}>
          Lesson tools <ChevronDown aria-hidden="true" size={16} />
        </button>
        <div id={toolsId} className="lesson-companion-tools" data-expanded={toolsExpanded}>
          {entries.length > 0 && (
            <nav aria-label="On this page" className={`lesson-toc ${styles.outline}`}>
              <h2 className="lesson-toc-label"><ListTree aria-hidden="true" size={16} />On this page</h2>
              <button aria-controls={outlineId} aria-expanded={expanded} className="lesson-disclosure lesson-toc-toggle"
                onClick={() => setExpanded((open) => !open)} type="button">
                On this page <ChevronDown aria-hidden="true" size={16} />
              </button>
              <ol data-expanded={expanded} id={outlineId}>
                {entries.map((entry) => (
                  <li className={`lesson-toc-level-${entry.level}`} key={entry.id}>
                    <a aria-current={activeId === entry.id ? "location" : undefined} href={`#${entry.id}`}>{entry.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {tools}
        </div>
      </aside>
      <section aria-label="Lesson content" className="lesson-reading" id="lesson-reading" ref={readingRef} tabIndex={0}>
        {children}
      </section>
    </article>
  );
}
