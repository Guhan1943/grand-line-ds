import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { HeroTrace } from "@/features/home/hero-trace";
import { curriculumManifest, getLessonHref } from "@/lib/curriculum";
import { getDashboardLearningData } from "@/features/progress/service";
import { getCurrentUserId } from "@/lib/current-user";
import { readOptionalLearningData } from "@/lib/prisma";

export default async function HomePage() {
  const userId = await getCurrentUserId();
  const learning = userId ? await readOptionalLearningData(() => getDashboardLearningData(userId)) : null;
  const resume = learning?.resume;
  const firstLesson = curriculumManifest.lessons[0];
  const lessonHref = getLessonHref(resume?.id ?? firstLesson.id, resume?.topicId);
  const firstTopic = curriculumManifest.topics[0];
  return (
    <AppShell>
      <div className="page-stack home-page">
        <section className="home-intro">
          <div className="home-intro-copy">
          <h1>Learn the idea.<br />Trace the algorithm.<br />Build the skill.</h1>
          <p className="home-lede">A guided path through data structures and algorithms in Java: short lessons, code you can step through line by line, and checks that tell you what stuck.</p>
          <div className="inline-actions">
            <Link className="button-primary" href={lessonHref}>
              {resume ? `Resume lesson: ${resume.title}` : "Start first lesson"}<ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link className="button-secondary" href="/curriculum">Explore the curriculum</Link>
          </div>
          </div>
          <HeroTrace />
        </section>

        <section aria-labelledby="start-heading" className="home-start">
          <div>
            <h2 id="start-heading">Start with the foundations</h2>
            <p>Build the vocabulary and analysis tools that make later topics easier to reason about.</p>
          </div>
          <Link className="home-start-link" href={`/topics/${firstTopic.id}`}>
            <strong>{firstTopic.title}</strong>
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
                <span className="path-index" style={{ borderColor: `var(--ch${index + 1})` }}>CH{index + 1}</span>
                <Link href={`/curriculum#domain-${domain.id}`}>{domain.title}</Link>
                <span>{((count) => `${count} ${count === 1 ? "topic" : "topics"}`)(curriculumManifest.topics.filter((topic) => topic.domainId === domain.id).length)}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </AppShell>
  );
}
