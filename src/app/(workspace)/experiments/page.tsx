import { ArrowRight, Plus } from "lucide-react";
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
    <div className="page-stack page-wide">
      <header className="page-heading">
        <h1>Experiments</h1>
        <p>Pick up a saved trace or start with a reusable template.</p>
      </header>
      <div className="page-grid">
        <div className="page-main">
          <section aria-label="Filters" className="card">
            <LiveFilterForm className={styles.filters} label="Filter experiments">
              <label className={styles.search}>Search experiments and templates<input name="q" type="search" defaultValue={q} maxLength={100} /></label>
              <fieldset className={styles.segmentedField}>
                <legend>Experiment status</legend>
                <div className="segmented">
                  <label className="segmented-item"><input defaultChecked={!archived} name="view" type="radio" value="active" />Active</label>
                  <label className="segmented-item"><input defaultChecked={archived} name="view" type="radio" value="archived" />Archived</label>
                </div>
              </fieldset>
              <button className="button-secondary live-filter-submit" type="submit">Apply filters</button>
            </LiveFilterForm>
          </section>
          <section className="card" aria-labelledby="saved-experiments">
            <header className="card-header">
              <h2 id="saved-experiments">{archived ? "Archived experiments" : "Saved experiments"}</h2>
              <Link aria-label="New experiment" className="round-button" href="/visualizations"><Plus aria-hidden="true" size={16} /></Link>
            </header>
            {experiments.length === 0 && <p className="card-note">{q ? "No experiments match your search." : archived ? "Archived experiments will appear here." : "Save a visualization to reopen it at the same step."}</p>}
            <ul className="tile-list">
              {experiments.map((item) => (
                <li className={`tile ${styles.artifactTile}`} key={item.id}>
                  <span className="tile-copy">
                    <strong>{archived ? item.name : <Link className="text-link" href={href("experiment", item.id)}>{item.name}</Link>}</strong>
                    <small>Step {item.cursor + 1}{item.topicId && " · " + (getTopic(item.topicId)?.title ?? item.topicId)}</small>
                  </span>
                  <ArtifactControls key={item.revision} id={item.id} revision={item.revision} kind="experiment" archived={archived} />
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside aria-label="Templates" className="page-rail">
          <section className="card" aria-labelledby="saved-templates">
            <header className="card-header"><h2 id="saved-templates">My templates</h2><span className="count-pill">{templates.length}</span></header>
            {templates.length === 0 && <p className="card-note">{q ? "No saved templates match your search." : "Save a configuration as a template to reuse its inputs."}</p>}
            <ul className="tile-list">
              {templates.map((item) => (
                <li className={`tile ${styles.artifactTile}`} key={item.id}>
                  <span className="tile-copy"><strong><Link className="text-link" href={href("template", item.id)}>{item.name}</Link></strong><small>{item.category}</small></span>
                  <ArtifactControls key={item.revision} id={item.id} revision={item.revision} kind="template" />
                </li>
              ))}
            </ul>
          </section>
          <section className="card" aria-labelledby="starter-templates">
            <header className="card-header"><h2 id="starter-templates">Starter templates</h2></header>
            {builtins.length === 0 && <p className="card-note">No starter templates match your search.</p>}
            <ul className="tile-list">
              {builtins.map((item) => (
                <li key={item.id}>
                  <Link className="tile" href={href("preset", item.id)}>
                    <span className="tile-copy"><strong>{item.name}</strong><small>{item.category}</small></span>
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
