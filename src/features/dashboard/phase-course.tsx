"use client";

import { ArrowRight, BookOpenText, Check, CircleDashed, Maximize2, Play } from "lucide-react";
import Link from "next/link";
import { useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import styles from "@/app/(workspace)/dashboard/dashboard.module.css";

export type PhaseTopic = {
  id: string;
  title: string;
  completed: number;
  lessonCount: number;
  mastery: string;
  quizPassed: boolean;
  hasQuiz: boolean;
  challenges: number;
  masteredChallenges: number;
  href: string;
};

export type PhaseSummary = {
  id: string;
  title: string;
  /** A shorter tab label for long phase names; the full title stays the accessible name. */
  shortTitle: string;
  index: number;
  topics: PhaseTopic[];
  nextCheck: { title: string; href: string } | null;
};

const percent = (part: number, whole: number) => (whole > 0 ? Math.round((100 * part) / whole) : 0);

function topicState(topic: PhaseTopic) {
  if (topic.mastery === "Mastered") return "Mastered";
  if (topic.completed >= topic.lessonCount && topic.lessonCount > 0) return "Check due";
  if (topic.completed > 0) return "In progress";
  return "Up next";
}

function Meter({ label, value, total }: { label: string; value: number; total: number }) {
  return (
    <div className={styles.meter}>
      <p><span>{label}</span><span className="readout">{value}<small>/{total}</small></span></p>
      <span aria-hidden="true" className={styles.meterBar}><span style={{ width: `${percent(value, total)}%` }} /></span>
    </div>
  );
}

/** Phase tabs plus the two cards they drive: the current course in that phase and its mastery. */
export function PhaseCourse({ phases, initialPhaseId }: { phases: PhaseSummary[]; initialPhaseId: string }) {
  const [selected, setSelected] = useState(initialPhaseId);
  const baseId = useId();
  const phase = phases.find(({ id }) => id === selected) ?? phases[0];
  const lane = { "--lane": `var(--ch${phase.index + 1})` } as CSSProperties;
  // The highlighted topic: the one under way, else the first not yet mastered, else the last.
  const inProgressAt = phase.topics.findIndex((topic) => topic.completed > 0 && topic.completed < topic.lessonCount);
  const openAt = phase.topics.findIndex((topic) => topic.mastery !== "Mastered");
  const heroAt = inProgressAt >= 0 ? inProgressAt : openAt >= 0 ? openAt : phase.topics.length - 1;
  const hero = phase.topics[heroAt];
  const following = phase.topics.slice(heroAt + 1, heroAt + 4);
  const lessons = phase.topics.reduce((sum, topic) => sum + topic.completed, 0);
  const lessonTotal = phase.topics.reduce((sum, topic) => sum + topic.lessonCount, 0);
  const checks = phase.topics.filter((topic) => topic.hasQuiz);
  const passed = checks.filter((topic) => topic.quizPassed).length;
  const challenges = phase.topics.reduce((sum, topic) => sum + topic.challenges, 0);
  const challengesDone = phase.topics.reduce((sum, topic) => sum + topic.masteredChallenges, 0);
  const mastered = phase.topics.filter((topic) => topic.mastery === "Mastered").length;

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = phases.findIndex(({ id }) => id === selected);
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: phases.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = phases[(next + phases.length) % phases.length];
    setSelected(target.id);
    document.getElementById(`${baseId}-tab-${target.id}`)?.focus();
  }

  return (
    <>
      <div aria-label="Phase" className={`segmented ${styles.phaseTabs}`} onKeyDown={onKey} role="tablist">
        {phases.map((entry) => (
          <button
            aria-controls={`${baseId}-panel`}
            aria-selected={entry.id === phase.id}
            className="segmented-item"
            id={`${baseId}-tab-${entry.id}`}
            key={entry.id}
            onClick={() => setSelected(entry.id)}
            role="tab"
            style={{ "--lane": `var(--ch${entry.index + 1})` } as CSSProperties}
            tabIndex={entry.id === phase.id ? 0 : -1}
            type="button"
          >
            <span aria-hidden="true" className="segmented-dot" />
            <span aria-hidden="true">{entry.shortTitle}</span>
            <span className="sr-only">{entry.title}</span>
          </button>
        ))}
      </div>

      <section aria-labelledby={`${baseId}-tab-${phase.id}`} className={`${styles.card} ${styles.courseCard}`} id={`${baseId}-panel`} key={"course-" + phase.id} role="tabpanel" style={lane}>
        <header className={styles.cardHeader}>
          <h2>Your course</h2>
          <Link aria-label={`Open ${phase.title} in the curriculum`} className={styles.roundButton} href={`/curriculum#domain-${phase.id}`}>
            <Maximize2 aria-hidden="true" size={16} />
          </Link>
        </header>
        {hero ? (
          <Link className={styles.heroTile} href={hero.href}>
            <span className={styles.badge}>{topicState(hero)}</span>
            <span className={styles.heroIcon} aria-hidden="true"><BookOpenText size={18} /></span>
            <strong>{hero.title}</strong>
            <span className={styles.heroProgress}>
              <span aria-hidden="true" className={styles.meterBar}><span style={{ width: `${percent(hero.completed, hero.lessonCount)}%` }} /></span>
              <span className={styles.heroCaption}><span>Progress</span><span className="readout">{hero.completed}<small>/{hero.lessonCount}</small></span></span>
            </span>
          </Link>
        ) : <p className={styles.empty}>This phase has no topics yet.</p>}
        {following.length > 0 && (
          <ol className={styles.tileList}>
            {following.map((topic) => {
              const state = topicState(topic);
              return (
                <li key={topic.id}>
                  <Link className={styles.tile} href={topic.href}>
                    <span>{topic.title}</span>
                    <span aria-label={state} className={styles.tileIcon} data-state={state} role="img">
                      {state === "Mastered" ? <Check aria-hidden="true" size={15} /> : state === "Up next" ? <CircleDashed aria-hidden="true" size={15} /> : <ArrowRight aria-hidden="true" size={15} />}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section aria-label={`${phase.title} mastery`} className={`${styles.card} ${styles.masteryCard}`} key={"mastery-" + phase.id} style={lane}>
        <header className={styles.cardHeader}>
          <h2>Mastery</h2>
          {phase.nextCheck && (
            <Link className={styles.pillButton} href={phase.nextCheck.href}><Play aria-hidden="true" size={14} /> Take a check</Link>
          )}
        </header>
        <p className={styles.bigFigure}>
          <span className={styles.bigNumber}>{mastered}<small>/{phase.topics.length}</small></span>
          <span className={styles.bigLabel}>topics<br />mastered</span>
        </p>
        <div className={styles.meters}>
          <Meter label="Core lessons" total={lessonTotal} value={lessons} />
          <Meter label="Knowledge checks" total={checks.length} value={passed} />
          <Meter label="Challenges" total={challenges} value={challengesDone} />
          {phase.nextCheck ? (
            <Link className={styles.dashedTile} href={phase.nextCheck.href}>
              <small>Next check</small>
              <span>{phase.nextCheck.title}</span>
            </Link>
          ) : (
            <p className={styles.dashedTile}><small>Next check</small><span>{checks.length ? "All checks passed" : "No checks in this phase"}</span></p>
          )}
        </div>
      </section>
    </>
  );
}
