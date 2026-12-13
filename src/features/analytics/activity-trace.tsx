"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import styles from "./activity-trace.module.css";

export type TraceDay = { date: string; studySeconds: number; lessons: number; quizzes: number };

const H = 150;
const TOP = 22;
const BOTTOM = 18;
const dayLabel = new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const monthLabel = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

function minutes(day: TraceDay) {
  return Math.round(day.studySeconds / 60);
}

function describe(day: TraceDay) {
  const parts = [`${minutes(day)} min studied`];
  if (day.lessons) parts.push(`${day.lessons} ${day.lessons === 1 ? "lesson" : "lessons"} completed`);
  if (day.quizzes) parts.push(`${day.quizzes} ${day.quizzes === 1 ? "quiz" : "quizzes"} submitted`);
  return parts.join(" · ");
}

/** A 12-week logic-analyser style trace: study minutes as a step signal, lessons and quizzes as event marks. */
export function ActivityTrace({ days }: { days: TraceDay[] }) {
  const [cursor, setCursor] = useState(days.length - 1);
  // The viewBox follows the rendered width so the plot keeps a fixed pixel height and its marks never stretch.
  const [W, setW] = useState(840);
  const screen = useRef<HTMLDivElement>(null);
  const labelId = useId();
  useEffect(() => {
    const element = screen.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setW(Math.max(240, Math.round(entry.contentRect.width))));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const step = W / days.length;
  const peak = Math.max(30, ...days.map(minutes));
  const scale = Math.ceil(peak / 30) * 30;
  const plotHeight = H - TOP - BOTTOM;
  const y = (value: number) => TOP + plotHeight - (value / scale) * plotHeight;
  const path = days.map((day, index) => `${index === 0 ? "M" : "L"}${index * step},${y(minutes(day))} H${(index + 1) * step}`).join(" ");
  const area = `${path} V${y(0)} H0 Z`;
  const active = days[cursor];
  const totals = days.reduce((sum, day) => ({
    minutes: sum.minutes + day.studySeconds / 60, lessons: sum.lessons + day.lessons, quizzes: sum.quizzes + day.quizzes,
  }), { minutes: 0, lessons: 0, quizzes: 0 });
  const empty = totals.minutes === 0 && totals.lessons === 0 && totals.quizzes === 0;
  const months = days.flatMap((day, index) => day.date.endsWith("-01") || index === 0 ? [{ index, label: monthLabel.format(new Date(day.date)) }] : []);

  function move(event: KeyboardEvent<HTMLDivElement>) {
    const next = { ArrowLeft: cursor - 1, ArrowRight: cursor + 1, Home: 0, End: days.length - 1, PageUp: cursor - 7, PageDown: cursor + 7 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setCursor(Math.min(days.length - 1, Math.max(0, next)));
  }

  function point(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.floor(((event.clientX - box.left) / box.width) * days.length);
    setCursor(Math.min(days.length - 1, Math.max(0, index)));
  }

  return (
    <div className={styles.trace}>
      {empty && <p className={styles.empty}>No study time recorded yet. Time you spend in a lesson draws a trace here.</p>}
      <div
        ref={screen}
        aria-describedby={labelId}
        aria-label="Daily activity for the last 12 weeks. Use the arrow keys to move between days."
        className={`display-window ${styles.screen}`}
        onKeyDown={move}
        role="group"
        tabIndex={0}
      >
        <svg aria-hidden="true" className={styles.svg} onPointerMove={point} viewBox={`0 0 ${W} ${H}`}>
          <line className={styles.baseline} x1="0" x2={W} y1={y(0)} y2={y(0)} />
          <line className={styles.grid} x1="0" x2={W} y1={y(scale)} y2={y(scale)} />
          <line className={styles.grid} x1="0" x2={W} y1={y(scale / 2)} y2={y(scale / 2)} />
          <g className={styles.signal}>
            <path className={styles.area} d={area} />
            <path className={styles.line} d={path} vectorEffect="non-scaling-stroke" />
          </g>
          {days.map((day, index) => day.lessons > 0 && (
            <rect className={styles.lesson} height="7" key={"l" + day.date} transform={`rotate(45 ${index * step + step / 2} 9)`} width="7" x={index * step + step / 2 - 3.5} y="5.5" />
          ))}
          {days.map((day, index) => day.quizzes > 0 && (
            <path className={styles.quiz} d={`M${index * step + step / 2 - 4},${y(0) + 13} l4,-7 l4,7 Z`} key={"q" + day.date} />
          ))}
          <line className={styles.cursor} x1={cursor * step + step / 2} x2={cursor * step + step / 2} y1={TOP - 6} y2={y(0)} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={styles.scale}>{scale} min</span>
        <ol aria-hidden="true" className={styles.months}>
          {months.map(({ index, label }) => <li key={label + index} style={{ insetInlineStart: `${(index / days.length) * 100}%` }}>{label}</li>)}
        </ol>
      </div>
      <div className={styles.readout} id={labelId}>
        <p aria-live="polite"><time dateTime={active.date}>{dayLabel.format(new Date(active.date))}</time> <span>{describe(active)}</span></p>
        <ul className={styles.key}>
          <li><span className={styles.keyLine} aria-hidden="true" />Study minutes</li>
          <li><span className={styles.keyLesson} aria-hidden="true" />Lesson completed</li>
          <li><span className={styles.keyQuiz} aria-hidden="true" />Quiz submitted</li>
        </ul>
      </div>
      <details className={styles.table}>
        <summary>Show active days as a table</summary>
        {empty ? <p>No activity in the last 12 weeks.</p> : (
          <table>
            <thead><tr><th scope="col">Day</th><th scope="col">Minutes</th><th scope="col">Lessons</th><th scope="col">Quizzes</th></tr></thead>
            <tbody>
              {days.filter((day) => day.studySeconds || day.lessons || day.quizzes).reverse().map((day) => (
                <tr key={day.date}><th scope="row">{dayLabel.format(new Date(day.date))}</th><td>{minutes(day)}</td><td>{day.lessons}</td><td>{day.quizzes}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </details>
    </div>
  );
}
