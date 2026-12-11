import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { searchWorkspace } from "@/features/workspace-services/search";
import { SearchInput } from "@/features/workspace-services/search-navigation";
import { getCurrentUserId } from "@/lib/current-user";
import styles from "../practice/practice.module.css";

export const metadata = { title: "Search · Grand Line DSA" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const [{ q }, userId] = await Promise.all([searchParams, getCurrentUserId()]);
  const query = typeof q === "string" ? q.trim().slice(0, 100) : "";
  const { results, total, privateUnavailable } = await searchWorkspace(query, userId);

  return (
    <div className={"page-stack " + styles.page}>
      <header className="page-heading"><h1>Search</h1></header>
      <form action="/search" method="get" role="search" className={styles.filters}>
        <label htmlFor="workspace-search">Search the learning workspace<SearchInput key={query} query={query} /></label>
        <button className="button-primary" type="submit">Search</button>
      </form>
      {query ? (
        <section aria-labelledby="search-results" className={styles.stack}>
          <h2 id="search-results">{total ? "Search results" : "No matches"}</h2>
          {privateUnavailable && <p className={styles.meta}>Saved experiments and templates could not load. You can still search the curriculum.</p>}
          {results.length ? (
            <>
              {total > results.length && <p className={styles.meta}>Showing the first {results.length} matches. Refine your search to narrow the list.</p>}
              <ul className={styles.list}>
                {results.map(({ href, title, type, hint }) => (
                  <li key={href}>
                    <Link href={href} className={styles.listLink}>
                      <span><strong>{title}</strong>{hint && <span className={styles.meta}>{hint}</span>}</span>
                      <span className={styles.meta}>{type}</span><ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : <p>Try a lesson title, a topic, or an algorithm name.</p>}
        </section>
      ) : <p className={styles.meta}>Find topics, lessons, challenges, visualizations{userId && ", and your experiments and templates"}.</p>}
    </div>
  );
}
