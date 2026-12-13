import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LiveFilterForm } from "@/components/live-filter-form";
import { practiceChallenges } from "@/features/challenges/catalog";
import { practiceStatuses } from "@/features/challenges/presentation";
import { getPracticeSummary } from "@/features/challenges/service";
import { getCurrentUserId } from "@/lib/current-user";
import { getTopic } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "./practice.module.css";

export const metadata = { title: "Practice · Grand Line DSA" };

type Parameters = Record<string, string | string[] | undefined>;
function value(search: Parameters, key: string) {
  const input = search[key];
  return typeof input === "string" ? input.trim().slice(0, 100) : "";
}

export default async function PracticePage({ searchParams }: { searchParams: Promise<Parameters> }) {
  const [query, userId] = await Promise.all([searchParams, getCurrentUserId()]);
  const summary = userId ? await readOptionalLearningData(() => getPracticeSummary(userId)) : null;
  const searchText = value(query, "q");
  const search = searchText.toLowerCase();
  const difficulties = [...new Set(practiceChallenges.map((entry) => entry.difficulty))];
  const filters = [
    { key: "topic", name: "Topic", entries: [...new Set(practiceChallenges.map((entry) => entry.topicId))]
      .map((id) => ({ value: id, label: getTopic(id)?.title ?? id })) },
    ...["difficulty", "operation", "pattern"].map((key) => ({
      key, name: key[0].toUpperCase() + key.slice(1),
      entries: [...new Set(practiceChallenges.map((entry) => entry[key as "difficulty" | "operation" | "pattern"]))]
        .map((label) => ({ value: label, label })),
    })),
    ...(summary ? [{ key: "status", name: "Learning status", entries: practiceStatuses.map((label) => ({ value: label, label })) }] : []),
  ];
  const rows = practiceChallenges.filter((entry) => {
    const matches = filters.every(({ key, entries }) => {
      const expected = value(query, key);
      const actual = key === "topic" ? entry.topicId : key === "status" ? summary?.byId[entry.id]?.status ?? "Not started"
        : entry[key as "difficulty" | "operation" | "pattern"];
      return !expected || !entries.some((choice) => choice.value === expected) || actual === expected;
    });
    return matches && [entry.title, entry.description, entry.pattern, entry.operation, getTopic(entry.topicId)?.title]
      .some((text) => text?.toLowerCase().includes(search));
  });

  const levels = { beginner: 1, intermediate: 2, interview: 3 } as const;
  const filtered = Object.values(query).some(Boolean);

  return (
    <div className="page-stack page-wide">
      <header className="page-heading">
        <h1>Practice</h1>
        <p>Write Java against real tests. Each challenge runs in the judge and shows which cases pass.</p>
      </header>
      <div className="page-grid">
      <div className="page-main">
      <section aria-label="Filters" className="card">
      <LiveFilterForm className={styles.filters} label="Filter challenges">
        <label className={styles.search}>Search<input type="search" name="q" defaultValue={searchText} maxLength={100} placeholder="Title, pattern or topic" /></label>
        <fieldset className={styles.segmentedField}>
          <legend>Difficulty</legend>
          <div className="segmented">
            <label className="segmented-item"><input defaultChecked={!value(query, "difficulty")} name="difficulty" type="radio" value="" />All</label>
            {difficulties.map((level) => (
              <label className="segmented-item" key={level}><input defaultChecked={value(query, "difficulty") === level} name="difficulty" type="radio" value={level} />{level[0].toUpperCase() + level.slice(1)}</label>
            ))}
          </div>
        </fieldset>
        {filters.filter(({ key }) => key !== "difficulty").map(({ key, name, entries }) => (
          <label key={key}>{name}<select name={key} defaultValue={value(query, key)}>
            <option value="">All</option>
            {entries.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
          </select></label>
        ))}
        <button className="button-secondary live-filter-submit" type="submit">Apply filters</button>
        {filtered && <Link className={styles.clear} href="/practice">Clear filters</Link>}
      </LiveFilterForm>
      </section>
      <section aria-labelledby="catalog-heading" className="card">
        <header className="card-header"><h2 id="catalog-heading">Challenges</h2></header>
        <p aria-live="polite" className="filter-count">{rows.length} of {practiceChallenges.length} {practiceChallenges.length === 1 ? "challenge" : "challenges"}</p>
        {rows.length > 0 ? (
          <ul className={styles.list}>
            {rows.map((entry) => {
              const status = summary?.byId[entry.id]?.status ?? "Not started";
              return (
                <li key={entry.id}>
                  <Link href={`/practice/${entry.id}`} className={styles.listLink}>
                    <span className={styles.level} data-level={levels[entry.difficulty]} title={entry.difficulty}>
                      <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
                    </span>
                    <span className={styles.listCopy}>
                      <strong>{entry.title}</strong>
                      <span className={styles.meta}>{getTopic(entry.topicId)?.title} · {entry.pattern} · <span className={styles.difficulty}>{entry.difficulty}</span></span>
                    </span>
                    {summary && (status === "Not started"
                      ? <span className={styles.dash} title="Not started"><span aria-hidden="true">—</span><span className="sr-only">Not started</span></span>
                      : <span className={styles.stamp} data-status={status}>{status}</span>)}
                    <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : <p className={styles.meta}>No challenges match these filters. <Link className="text-link" href="/practice">Clear filters</Link></p>}
      </section>
      </div>
      <aside aria-label="Practice progress" className="page-rail">
        <section aria-labelledby="practice-progress-heading" className="card">
          <header className="card-header"><h2 id="practice-progress-heading">Your progress</h2></header>
          {summary ? (
            <>
              <p className="big-figure">
                <span className="big-number">{summary.completed}<small>/{practiceChallenges.length}</small></span>
                <span className="big-label">challenges<br />completed</span>
              </p>
              <dl className="meter-grid">
                <div className="meter-tile"><dt>Mastered</dt><dd className="readout">{summary.mastered}</dd></div>
                <div className="meter-tile"><dt>Submissions</dt><dd className="readout">{summary.attempts}</dd></div>
              </dl>
            </>
          ) : userId ? <p className="card-note">Saved challenge progress is temporarily unavailable.</p> : (
            <p className="card-note"><Link className="text-link" href="/login?callbackUrl=%2Fpractice">Sign in</Link> to save submissions and track which challenges you have mastered.</p>
          )}
        </section>
        <section aria-labelledby="difficulty-heading" className="card">
          <header className="card-header"><h2 id="difficulty-heading">By difficulty</h2></header>
          <ul className="tile-list">
            {difficulties.map((level) => {
              const all = practiceChallenges.filter((entry) => entry.difficulty === level);
              const done = all.filter((entry) => summary?.byId[entry.id] && summary.byId[entry.id].status !== "Not started").length;
              return (
                <li key={level}>
                  <Link className="tile" href={`/practice?difficulty=${level}`}>
                    <span className="tile-copy"><strong>{level[0].toUpperCase() + level.slice(1)}</strong><small>{all.length} {all.length === 1 ? "challenge" : "challenges"}</small></span>
                    {summary && <span className="count-pill">{done}/{all.length}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <section aria-labelledby="viz-heading" className="card">
          <header className="card-header">
            <div><h2 id="viz-heading">Visualizations</h2><p>See the patterns behind these challenges step by step.</p></div>
            <Link aria-label="Explore visualizations" className="round-button" href="/visualizations"><ArrowRight aria-hidden="true" size={16} /></Link>
          </header>
        </section>
      </aside>
      </div>
    </div>
  );
}
