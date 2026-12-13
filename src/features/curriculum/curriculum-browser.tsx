"use client";

import { getPhaseShortTitle } from "@/lib/curriculum";

import type { CSSProperties } from "react";
import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { getLessonKeywords, normalizeLearningQuery } from "./search-terms";

type CurriculumLesson = {
  id: string;
  title: string;
  href: string;
  related?: boolean;
  relatedLabel?: string;
};

type CurriculumTopic = {
  id: string;
  title: string;
  status?: "IN_PROGRESS" | "STUDIED" | "MASTERED";
  coreLessonCount: number;
  completed?: number;
  lessons: CurriculumLesson[];
};

type CurriculumPhase = {
  id: string;
  title: string;
  description: string;
  topics: CurriculumTopic[];
};

export function CurriculumBrowser({ phases }: { phases: CurriculumPhase[] }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const search = normalizeLearningQuery(query.trim());
  const terms = search.split(/\s+/).filter(Boolean);
  const searching = terms.length > 0;
  const searchingByNumber = /^\d+\.\d+$/.test(search);
  const best = searching ? phases.flatMap(({ topics }) => topics).flatMap(({ lessons }) => lessons)
    .find((lesson) => !lesson.related && (lesson.id === search || normalizeLearningQuery(lesson.title) === search)) : undefined;

  function matches(text: string) {
    const normalized = normalizeLearningQuery(text);
    return terms.every((term) => normalized.includes(term));
  }

  const visiblePhases = phases.map((phase, index) => ({
    ...phase,
    number: index + 1,
    topics: phase.topics.flatMap((topic) => {
      if (!searching || (!searchingByNumber && matches(topic.title))) {
        return [{ ...topic, matchedLessons: [] }];
      }

      const matchedLessons = topic.lessons.filter((lesson) => (
        lesson.id !== best?.id && (searchingByNumber ? lesson.id === search : matches(`${lesson.id} ${lesson.title} ${getLessonKeywords(lesson.id)}`))
      ));
      return matchedLessons.length ? [{ ...topic, matchedLessons }] : [];
    }),
  })).filter((phase) => phase.topics.length > 0);
  const topicCount = visiblePhases.reduce((count, phase) => count + phase.topics.length, 0);

  function clearSearch() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <div className="curriculum-browser">
      <div className="curriculum-tools">
        <div className="curriculum-search" role="search" aria-label="Curriculum">
          <label htmlFor="curriculum-search">Search curriculum</label>
          <div className="curriculum-search-field">
            <Search aria-hidden="true" size={18} />
            <input
              id="curriculum-search"
              ref={inputRef}
              type="search"
              placeholder="Topic, lesson, concept, or number"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button aria-label="Clear search" className="curriculum-clear" onClick={clearSearch} type="button">Clear</button>
            )}
          </div>
        </div>

        <nav aria-label="Jump to phase" className="phase-shortcuts">
          <h2>Jump to phase</h2>
          <ul className="segmented">
            {phases.map((phase, index) => (
              <li className="segmented-li" key={phase.id}>
                <a className="segmented-item" href={`#domain-${phase.id}`} onClick={() => {
                  // Restore the anchor target before the browser follows the fragment.
                  if (searching) flushSync(() => setQuery(""));
                }} style={{ "--lane": `var(--ch${index + 1})` } as CSSProperties} title={phase.title}>
                  <span aria-hidden="true" className="segmented-dot" />
                  <span aria-hidden="true">{getPhaseShortTitle(phase.id)}</span><span className="sr-only">{phase.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div aria-live="polite" aria-atomic="true" className="curriculum-search-status">
        {searching && (
          <p>{topicCount > 0
            ? `${topicCount} matching ${topicCount === 1 ? "topic" : "topics"}`
            : best ? "One matching lesson" : "No matching topics or lessons. Try another name or lesson number."}</p>
        )}
      </div>

      {best && (
        <section className="topic-lesson-section" aria-labelledby="curriculum-best-match">
          <h2 id="curriculum-best-match">Best match</h2>
          <Link className="lesson-row" href={best.href}>
            <span className="lesson-row-id">{best.id}</span>
            <strong className="lesson-row-copy">{best.title}</strong>
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </section>
      )}
      <div className="domain-list">
        {visiblePhases.map((phase) => (
          <section aria-labelledby={`domain-${phase.id}`} className="domain-section" key={phase.id}>
            <header className="domain-heading">
              <span aria-hidden="true" className="domain-index" style={{ "--lane": `var(--ch${phase.number})` } as CSSProperties}>CH{phase.number}</span>
              <div>
                <h2 id={`domain-${phase.id}`} tabIndex={-1}>{phase.title}</h2>
                <p>{phase.description}</p>
              </div>
              <span className="domain-count">{phase.topics.length} {phase.topics.length === 1 ? "topic" : "topics"}</span>
            </header>
            <ul className="topic-list">
              {phase.topics.map((topic) => (
                <li key={topic.id}>
                  <Link className="topic-row" href={`/topics/${topic.id}`}>
                    <span>
                      <strong>{topic.title}</strong>
                      <span className="topic-row-meta">
                        <small>{topic.coreLessonCount} {topic.coreLessonCount === 1 ? "core lesson" : "core lessons"}</small>
                      </span>
                    </span>
                    {topic.status && (
                      <span className="topic-stamp" data-status={topic.status}>{topic.status === "IN_PROGRESS" ? "In progress" : topic.status === "MASTERED" ? "Mastered" : "Studied"}</span>
                    )}
                    {topic.completed !== undefined && (
                      <span className="topic-readout">{topic.completed}/{topic.coreLessonCount}<span className="sr-only"> core lessons completed</span></span>
                    )}
                    <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                  {topic.matchedLessons.length > 0 && (
                    <ul aria-label={`Matching lessons in ${topic.title}`} className="curriculum-lesson-matches">
                      {topic.matchedLessons.map((lesson) => (
                        <li key={lesson.id}>
                          <Link className="lesson-row" href={lesson.href} prefetch={false}>
                            <span className="lesson-row-id">{lesson.id}</span>
                            <span className="lesson-row-copy">
                              <strong>{lesson.title}</strong>
                              {lesson.related && <small>{lesson.relatedLabel ?? "Related reading"}</small>}
                            </span>
                            <ArrowRight aria-hidden="true" size={16} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
