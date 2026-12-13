import Link from "next/link";
import { LiveFilterForm } from "@/components/live-filter-form";
import { ArtifactControls } from "@/features/experiments/artifact-controls";
import { builtinTemplates } from "@/features/experiments/configuration";
import { listExperiments, listTemplates } from "@/features/experiments/service";
import { requireCurrentUserId } from "@/lib/current-user";
import { getTopic } from "@/lib/curriculum";
import styles from "../practice/practice.module.css";

export const metadata = { title: "Experiments · Grand Line DSA" };

type Parameters = Record<string, string | string[] | undefined>;
const href = (key: string, value: string) => "/visualizations?" + new URLSearchParams({ [key]: value });

export default async function ExperimentsPage({ searchParams }: { searchParams: Promise<Parameters> }) {
  const [userId, query] = await Promise.all([requireCurrentUserId("/experiments"), searchParams]);
  const q = typeof query.q === "string" ? query.q.trim().slice(0, 100) : "";
  const archived = query.view === "archived";
  const [experiments, templates] = await Promise.all([listExperiments(userId, q, archived), listTemplates(userId, q)]);
  const builtins = builtinTemplates.filter(({ name, category }) => (name + " " + category).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className={"page-stack " + styles.page}>
      <header className="page-heading">
        <h1>Experiments</h1>
        <p>Pick up a saved trace or start with a reusable template.</p>
        <div className="inline-actions"><Link className="button-primary" href="/visualizations">New experiment</Link></div>
      </header>
      <LiveFilterForm className={styles.filters} label="Filter experiments">
        <label className={styles.search}>Search experiments and templates<input name="q" type="search" defaultValue={q} maxLength={100} /></label>
        <label>Experiment status<select aria-label="Experiment status" name="view" defaultValue={archived ? "archived" : "active"}>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </select></label>
        <button className="button-secondary live-filter-submit" type="submit">Apply filters</button>
      </LiveFilterForm>
      <div className={styles.workspace}>
        <section className={styles.stack} aria-labelledby="saved-experiments">
          <h2 className={styles.groupHeading} id="saved-experiments">{archived ? "Archived experiments" : "Saved experiments"}</h2>
          {experiments.length === 0 && <p>{q ? "No experiments match your search." : archived ? "Archived experiments will appear here." : "Save a visualization to reopen it at the same step."}</p>}
          {experiments.map((item) => (
            <article key={item.id} className={styles.panel}>
              <h3>{archived ? item.name : <Link className="text-link" href={href("experiment", item.id)}>{item.name}</Link>}</h3>
              <p className={styles.meta}>Step {item.cursor + 1}{item.topicId && " · " + (getTopic(item.topicId)?.title ?? item.topicId)}</p>
              <ArtifactControls key={item.revision} id={item.id} revision={item.revision} kind="experiment" archived={archived} />
            </article>
          ))}
        </section>
        <div className={styles.stack}>
          <section className={styles.stack} aria-labelledby="saved-templates">
            <h2 className={styles.groupHeading} id="saved-templates">My templates</h2>
            {templates.length === 0 && <p>{q ? "No saved templates match your search." : "Save a configuration as a template to reuse its inputs."}</p>}
            {templates.map((item) => (
              <article key={item.id} className={styles.panel}>
                <h3><Link className="text-link" href={href("template", item.id)}>{item.name}</Link></h3>
                <p className={styles.meta}>{item.category}</p>
                <ArtifactControls key={item.revision} id={item.id} revision={item.revision} kind="template" />
              </article>
            ))}
          </section>
          <section className={styles.stack} aria-labelledby="starter-templates">
            <h2 className={styles.groupHeading} id="starter-templates">Starter templates</h2>
            {builtins.length === 0 && <p>No starter templates match your search.</p>}
            {builtins.map((item) => (
              <article key={item.id} className={styles.panel}>
                <h3><Link className="text-link" href={href("preset", item.id)}>{item.name}</Link></h3>
                <p className={styles.meta}>{item.category}</p>
              </article>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
