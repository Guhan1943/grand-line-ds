import Link from "next/link";
import type { CSSProperties } from "react";
import { curriculumManifest } from "@/lib/curriculum";
import styles from "./phase-lanes.module.css";

type LaneTopic = { id: string; title: string; phaseId: string; lessonCount: number; completed: number; mastery: string };

/** One probe channel per phase; one segment per topic, filled by completed core lessons. */
export function PhaseLanes({ topics }: { topics: LaneTopic[] }) {
  const percent = (part: number, whole: number) => whole > 0 ? Math.round((100 * part) / whole) : 0;
  return (
    <ol className={styles.lanes}>
      {curriculumManifest.domains.map((phase, index) => {
        const phaseTopics = topics.filter(({ phaseId }) => phaseId === phase.id);
        const done = phaseTopics.reduce((sum, entry) => sum + entry.completed, 0);
        const total = phaseTopics.reduce((sum, entry) => sum + entry.lessonCount, 0);
        return (
          <li className={styles.lane} key={phase.id} style={{ "--lane": `var(--ch${index + 1})`, "--lane-index": index } as CSSProperties}>
            <Link className={styles.laneName} href={`/curriculum#domain-${phase.id}`}>
              <span className={styles.channel}>CH{index + 1}</span>{phase.title}
            </Link>
            <ol aria-label={`${phase.title} topics`} className={styles.segments}>
              {phaseTopics.map((entry) => (
                <li key={entry.id} style={{ flexGrow: Math.max(1, entry.lessonCount) }}>
                  <Link
                    aria-label={`${entry.title}: ${entry.completed} of ${entry.lessonCount} core lessons, ${entry.mastery}`}
                    data-mastered={entry.mastery === "Mastered" ? "true" : undefined}
                    data-tip={`${entry.title} · ${entry.completed}/${entry.lessonCount}`}
                    href={`/topics/${entry.id}`}
                  >
                    <span style={{ width: `${percent(entry.completed, entry.lessonCount)}%` }} />
                  </Link>
                </li>
              ))}
            </ol>
            <span className={`readout ${styles.laneReadout}`}>{done}/{total}</span>
          </li>
        );
      })}
    </ol>
  );
}
