import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

  return (
    <div className={`page-stack ${styles.page}`}>
      <header className="page-heading">
        <h1>Practice</h1>
        <p>Solve Java challenges and review feedback on your submissions.</p>
        <Link className="text-link" href="/visualizations">Explore visualizations</Link>
      </header>
      {summary ? (
        <dl className={styles.stats} aria-label="Challenge progress">
          <div><dt>Completed</dt><dd>{summary.completed} of {practiceChallenges.length}</dd></div>
          <div><dt>Mastered</dt><dd>{summary.mastered}</dd></div>
          <div><dt>Submissions</dt><dd>{summary.attempts}</dd></div>
        </dl>
      ) : userId ? <p className={styles.meta}>Saved challenge progress is temporarily unavailable.</p> : null}
      <form className={styles.filters} action="/practice" method="get" aria-label="Filter challenges">
        <label>Search challenges<input type="search" name="q" defaultValue={searchText} maxLength={100} /></label>
        {filters.map(({ key, name, entries }) => (
          <label key={key}>{name}<select name={key} defaultValue={value(query, key)}>
            <option value="">All</option>
            {entries.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
          </select></label>
        ))}
        <button className="button-primary" type="submit">Apply filters</button>
        {Object.values(query).some(Boolean) && <Link className="button-secondary" href="/practice">Clear</Link>}
      </form>
      <section aria-label="Challenge catalog">
        <p className={styles.meta}>{rows.length} {rows.length === 1 ? "challenge" : "challenges"}</p>
        {rows.length > 0 ? (
          <ul className={styles.list}>
            {rows.map((entry) => (
              <li key={entry.id}>
                <Link href={`/practice/${entry.id}`} className={styles.listLink}>
                  <span><strong>{entry.title}</strong>
                    <span className={styles.meta}>{getTopic(entry.topicId)?.title} · {entry.difficulty} · {entry.pattern}</span>
                  </span>
                  {summary && <span className={styles.meta}>{summary.byId[entry.id]?.status ?? "Not started"}</span>}
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </li>
            ))}
          </ul>
        ) : <p>No challenges match your filters. <Link className="text-link" href="/practice">Clear filters</Link></p>}
      </section>
    </div>
  );
}
