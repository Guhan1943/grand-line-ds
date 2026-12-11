import Link from "next/link";
import { notFound } from "next/navigation";
import { builtinConfiguration } from "@/features/experiments/configuration";
import type { EditorArtifact } from "@/features/experiments/save-controls";
import { getExperiment, getTemplate } from "@/features/experiments/service";
import { isVisualizationId } from "@/features/visualizations/trace";
import { VisualizationWorkspace } from "@/features/visualizations/workspace";
import styles from "@/features/visualizations/visualization.module.css";
import { getPreferences } from "@/features/workspace-services/service";
import { playbackSpeed } from "@/features/workspace-services/preferences";
import { getCurrentUserId, requireCurrentUserId } from "@/lib/current-user";
import { curriculumManifest } from "@/lib/curriculum";

export const metadata = { title: "Visualizations · Grand Line DSA" };

type Parameters = Record<string, string | string[] | undefined>;

async function openArtifact(userId: string | null, { experiment, template, preset }: Parameters): Promise<EditorArtifact | null> {
  if (typeof experiment === "string") {
    const query = new URLSearchParams({ experiment });
    const owner = userId ?? await requireCurrentUserId("/visualizations?" + query);
    const artifact = await getExperiment(owner, experiment);
    if (!artifact) notFound();
    return { ...artifact, kind: "experiment" };
  }
  if (typeof template === "string") {
    const query = new URLSearchParams({ template });
    const owner = userId ?? await requireCurrentUserId("/visualizations?" + query);
    const artifact = await getTemplate(owner, template);
    if (!artifact) notFound();
    return { ...artifact, kind: "template" };
  }
  if (typeof preset !== "string") return null;
  const artifact = builtinConfiguration(preset);
  if (!artifact) notFound();
  return { ...artifact, kind: "builtin" };
}

export default async function VisualizationsPage({ searchParams }: { searchParams: Promise<Parameters> }) {
  const [query, userId] = await Promise.all([searchParams, getCurrentUserId()]);
  const [artifact, preferences] = await Promise.all([openArtifact(userId, query), userId ? getPreferences(userId) : null]);
  const { operation } = query;
  const initial = artifact?.configuration.operation
    ?? (typeof operation === "string" && isVisualizationId(operation) ? operation : "traverse");
  const topics = curriculumManifest.topics.map(({ id, title }) => ({ id, title }));
  const identity = artifact && "id" in artifact ? artifact.id : artifact?.name;

  return (
    <div className="page-stack">
      <header className="page-heading">
        <h1>{artifact?.name ?? "Visualizations"}</h1>
        <p>Build a trace, step through the algorithm, and inspect what changes.</p>
        <div className={styles.headingLinks}>
          <Link className="text-link" href="/visualizer">Open Java Lab</Link>
          <Link className="text-link" href="/experiments">{userId ? "Experiment library" : "Sign in to save experiments"}</Link>
        </div>
      </header>
      <VisualizationWorkspace key={identity ?? initial} initial={initial} artifact={artifact} signedIn={Boolean(userId)} topics={topics} initialSpeed={playbackSpeed(preferences?.playbackPercent ?? 100)} />
    </div>
  );
}
