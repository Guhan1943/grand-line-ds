import "server-only";

import { getLessonKeywords, normalizeLearningQuery } from "@/features/curriculum/search-terms";
import { practiceChallenges } from "@/features/challenges/catalog";
import { visualizations } from "@/features/visualizations/trace";
import { curriculumManifest, getLessonHref, getTopic } from "@/lib/curriculum";
import { getPrisma, readOptionalLearningData } from "@/lib/prisma";

type Result = { type: string; title: string; hint?: string; href: string; keywords?: string; lessonId?: string };

const publicEntries: Result[] = [
  ...curriculumManifest.topics.map(({ id, title, domainId }) => ({
    type: "Topic", title, hint: curriculumManifest.domains.find((domain) => domain.id === domainId)?.title, href: "/topics/" + id,
  })),
  ...curriculumManifest.lessons.map(({ id, title, topicIds }) => ({
    type: "Lesson", title, keywords: getLessonKeywords(id), lessonId: id, hint: [id, ...topicIds.map((topic) => getTopic(topic)?.title)].join(" · "), href: getLessonHref(id),
  })),
  ...practiceChallenges.map(({ id, title, pattern, topicId }) => ({
    type: "Challenge", title, hint: [pattern, getTopic(topicId)?.title].join(" · "), href: "/practice/" + id,
  })),
  ...Object.entries(visualizations).map(([id, entry]) => ({
    type: "Visualization", title: entry.title, href: "/visualizations?operation=" + id,
  })),
];

function match(entries: Result[], phrase: string, terms: string[]) {
  return entries.flatMap((entry) => {
    const title = normalizeLearningQuery(entry.title);
    const keywords = entry.keywords ?? "";
    const haystack = normalizeLearningQuery([title, keywords, entry.hint, entry.type].join(" "));
    if (!terms.every((term) => haystack.includes(term))) return [];
    const matchesLesson = entry.type === "Lesson" && (title === phrase || entry.lessonId === phrase);
    const rank = matchesLesson ? 0 : title === phrase ? 1 : title.startsWith(phrase) ? 2 : title.includes(phrase) ? 3
      : keywords.includes(phrase) ? 4 : 5;
    return [{ entry, rank }];
  }).sort((a, b) => a.rank - b.rank || a.entry.title.localeCompare(b.entry.title));
}

export async function searchWorkspace(q: string, userId: string | null) {
  const phrase = normalizeLearningQuery(q).slice(0, 100);
  const terms = phrase.split(/\s+/).filter(Boolean).slice(0, 8);
  if (!terms.length) return { results: [], total: 0, privateUnavailable: false };
  const privateEntries = userId ? await readOptionalLearningData(async () => {
    const prisma = getPrisma();
    const fields = (term: string) => ({ contains: term, mode: "insensitive" as const });
    const [experiments, templates] = await Promise.all([
      prisma.experiment.findMany({
        where: { userId, archivedAt: null, AND: terms.filter((term) => term !== "experiment").map((term) => ({ name: fields(term) })) },
        orderBy: { updatedAt: "desc" }, take: 40, select: { id: true, name: true },
      }),
      prisma.experimentTemplate.findMany({
        where: { userId, AND: terms.filter((term) => term !== "template").map((term) => ({ OR: [{ name: fields(term) }, { category: fields(term) }] })) },
        orderBy: { updatedAt: "desc" }, take: 40, select: { id: true, name: true, category: true },
      }),
    ]);
    return [
      ...experiments.map(({ id, name }) => ({ type: "Experiment", title: name, href: "/visualizations?experiment=" + id })),
      ...templates.map(({ id, name, category }) => ({ type: "Template", title: name, hint: category, href: "/visualizations?template=" + id })),
    ];
  }) : [];
  const matches = match([...publicEntries, ...(privateEntries ?? [])], phrase, terms);
  return { results: matches.slice(0, 40).map(({ entry }) => entry), total: matches.length, privateUnavailable: privateEntries === null };
}
