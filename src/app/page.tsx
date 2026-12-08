import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { curriculumManifest } from "@/lib/curriculum";

export default function HomePage() {
  return (
    <AppShell>
      <div className="page-stack home-page">
        <section className="home-intro">
          <p className="page-context">Structured DSA self-study in Java</p>
          <h1>Learn the idea.<br />Trace the algorithm.<br /><span>Build the skill.</span></h1>
          <p className="home-lede">A guided path through data structures and algorithms, with clear explanations, Java examples, and worked traces.</p>
          <div className="inline-actions">
            <Link className="button-primary" href="/curriculum">Explore the curriculum<ArrowRight aria-hidden="true" size={16} /></Link>
            <Link className="button-secondary" href="/dashboard">Open dashboard</Link>
          </div>
        </section>

        <section aria-labelledby="start-heading" className="home-start">
          <div>
            <h2 id="start-heading">Start with the foundations</h2>
            <p>Build the vocabulary and analysis tools that make later topics easier to reason about.</p>
          </div>
          <Link className="home-start-link" href="/topics/programming-basics">
            <span><small>First topic</small><strong>Programming Basics</strong></span>
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </section>

        <section aria-labelledby="path-heading" className="path-overview">
          <div className="section-heading-row">
            <div><h2 id="path-heading">A complete path through DSA</h2><p>Move in order, or go directly to a topic you want to understand.</p></div>
            <Link className="text-link" href="/curriculum">View all <ArrowRight aria-hidden="true" size={15} /></Link>
          </div>
          <ol className="path-list">
            {curriculumManifest.domains.map((domain, index) => (
              <li key={domain.id}>
                <span className="path-index">{String(index + 1).padStart(2, "0")}</span>
                <Link href={`/curriculum#domain-${domain.id}`}>{domain.title}</Link>
                <span>{curriculumManifest.topics.filter((topic) => topic.domainId === domain.id).length} topics</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </AppShell>
  );
}
