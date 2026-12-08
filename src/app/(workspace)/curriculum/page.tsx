import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { curriculumManifest, getLessonsForTopic } from "@/lib/curriculum";

export const metadata = { title: "Curriculum · Grand Line DSA" };

export default function CurriculumPage() {
  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="page-context">Learn in sequence or choose a topic</p>
        <h1>Curriculum</h1>
        <p>Follow a structured path through DSA, with Java explanations and worked examples in every chapter.</p>
      </header>

      <div className="curriculum-overview">
        <span>{curriculumManifest.domains.length} phases</span>
        <span>{curriculumManifest.topics.length} topics</span>
        <span>{curriculumManifest.lessons.length} lessons</span>
      </div>

      <div className="domain-list">
        {curriculumManifest.domains.map((domain, index) => {
          const topics = curriculumManifest.topics.filter((topic) => topic.domainId === domain.id);
          return (
            <section aria-labelledby={`domain-${domain.id}`} className="domain-section" key={domain.id}>
              <header className="domain-heading">
                <span className="domain-index">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2 id={`domain-${domain.id}`}>{domain.title}</h2>
                  <p>{domain.description}</p>
                </div>
                <span className="domain-count">{topics.length} topics</span>
              </header>
              <ul className="topic-list">
                {topics.map((topic) => {
                  const lessons = getLessonsForTopic(topic.id);
                  return (
                    <li key={topic.id}>
                      <Link className="topic-row" href={`/topics/${topic.id}`}>
                        <span>
                          <strong>{topic.title}</strong>
                          <small>{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}</small>
                        </span>
                        <ArrowRight aria-hidden="true" size={17} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
