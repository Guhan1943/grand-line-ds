// These excerpts use the same trusted HTML as the main lesson.
function lessonSections(html: string) {
  const headings = [...html.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi)];
  return headings.map((heading, index) => ({
    title: heading[1].replace(/<[^>]*>/g, "").trim(),
    body: html.slice(heading.index + heading[0].length, headings[index + 1]?.index),
  }));
}

export function LessonLabDescription({ html }: { html: string }) {
  const sections = lessonSections(html);
  const concept = sections.find(({ title }) => /^(?:\d+\.\s*)?Concept\b/i.test(title));
  const introduction = sections.find(({ body }) => /<p\b/i.test(body));
  const point = (concept ?? introduction)?.body.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1];
  return point && point.length <= 360
    ? <p className="java-workspace-description" dangerouslySetInnerHTML={{ __html: point }} />
    : null;
}

export function LessonLabReference({ html }: { html: string }) {
  const sections = lessonSections(html);
  const intuition = sections.find(({ title }) => /^(?:\d+\.\s*)?Intuition$/i.test(title));
  const observation = intuition?.body.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1];
  const complexity = sections.find(({ title }) => /^(?:\d+\.\s*)?Complexity\b/i.test(title));
  const costs = [...(complexity?.body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi) ?? [])]
    .map(([, paragraph]) => paragraph)
    .find((paragraph) => /\bO\s*\(|[ΘΩ]\s*\(|&(?:Theta|Omega);\s*\(/.test(paragraph));
  const practice = sections.find(({ title }) => /^(?:\d+\.\s*)?Practice$/i.test(title));
  const exercise = practice?.body.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1];
  const mistakes = sections.find(({ title }) => /\bCommon mistakes\b/i.test(title));
  const firstMistake = mistakes?.body.match(/<li\b[^>]*>([\s\S]*?)<\/li>/i)?.[1];

  return (
    <>
      {observation && observation.length <= 400 && (
        <section>
          <h3>Intuition</h3>
          <p dangerouslySetInnerHTML={{ __html: observation }} />
        </section>
      )}
      {costs && costs.length <= 420 && (
        <section>
          <h3>Complexity</h3>
          <p dangerouslySetInnerHTML={{ __html: costs }} />
        </section>
      )}
      {firstMistake && firstMistake.length <= 350 && (
        <section>
          <h3>Common mistake</h3>
          <p dangerouslySetInnerHTML={{ __html: firstMistake }} />
        </section>
      )}
      {exercise && exercise.length <= 500 && (
        <section>
          <h3>Practice</h3>
          <p dangerouslySetInnerHTML={{ __html: exercise }} />
        </section>
      )}
    </>
  );
}
