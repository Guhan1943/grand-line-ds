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
    <div className="page-stack page-wide">
      <header className="page-heading"><h1>Search</h1><p>Find topics, lessons, challenges, visualizations{userId && ", and your experiments and templates"}.</p></header>
      <div className="page-grid">
        <div className="page-main">
          <section aria-label="Search" className="card">
            <form action="/search" method="get" role="search" className={styles.filters}>
              <label htmlFor="workspace-search">Search the learning workspace<SearchInput key={query} query={query} /></label>
              <button className="button-primary" type="submit">Search</button>
            </form>
          </section>
          {query && (
            <section aria-labelledby="search-results" className="card">
              <header className="card-header">
                <h2 id="search-results">{total ? "Search results" : "No matches"}</h2>
                {total > 0 && <span className="count-pill">{total}</span>}
              </header>
              {privateUnavailable && <p className="card-note">Saved experiments and templates could not load. You can still search the curriculum.</p>}
              {results.length ? (
                <>
                  {total > results.length && <p className="card-note">Showing the first {results.length} matches. Refine your search to narrow the list.</p>}
                  <ul className="tile-list">
                    {results.map(({ href, title, type, hint }) => (
                      <li key={href}>
                        <Link href={href} className="tile">
                          <span className="tile-copy"><strong>{title}</strong>{hint && <small>{hint}</small>}</span>
                          <span className="soft-tag">{type}</span>
                          <span aria-hidden="true" className="tile-icon"><ArrowRight size={16} /></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : <p className="card-note">Try a lesson title, a topic, or an algorithm name.</p>}
            </section>
          )}
        </div>
        <aside aria-label="Browse" className="page-rail">
          <section aria-labelledby="browse-heading" className="card">
            <header className="card-header"><h2 id="browse-heading">Browse instead</h2></header>
            <ul className="tile-list">
              {[["/curriculum", "Curriculum", "Every phase, topic and lesson"], ["/practice", "Practice", "Java challenges with tests"], ["/quizzes", "Quizzes", "One knowledge check per topic"], ["/visualizations", "Visualizations", "Step through an algorithm"]].map(([href, title, hint]) => (
                <li key={href}>
                  <Link className="tile" href={href}>
                    <span className="tile-copy"><strong>{title}</strong><small>{hint}</small></span>
                    <span aria-hidden="true" className="tile-icon"><ArrowRight size={16} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
