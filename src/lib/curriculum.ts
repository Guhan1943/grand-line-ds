import sourceManifest from "../../content/dsa/manifest.json";

export const curriculumManifest = sourceManifest;
const lessonsById = new Map(curriculumManifest.lessons.map((lesson) => [lesson.id, lesson]));
const coreTopicIds = new Map(curriculumManifest.topics.flatMap(({ id, coreLessonIds }) => (
  coreLessonIds.map((lessonId) => [lessonId, id] as const)
)));

export function getLesson(lessonId: string) {
  return lessonsById.get(lessonId);
}

const phaseShortTitles: Record<string, string> = {
  "design-paradigms": "Design Paradigms",
  "complexity-theory": "Complexity",
  "programming-techniques": "Techniques",
};

/** A compact phase label for tabs and chips; use the full title as the accessible name. */
export function getPhaseShortTitle(phaseId: string) {
  return phaseShortTitles[phaseId] ?? curriculumManifest.domains.find(({ id }) => id === phaseId)?.title ?? phaseId;
}

export function getTopic(topicId: string) {
  return curriculumManifest.topics.find((topic) => topic.id === topicId);
}

export function getLessonsForTopic(topicId: string) {
  return (getTopic(topicId)?.coreLessonIds ?? []).map(getLesson).filter((lesson) => lesson !== undefined);
}

export function getRelatedLessonsForTopic(topicId: string) {
  return (getTopic(topicId)?.relatedLessonIds ?? []).map(getLesson).filter((lesson) => lesson !== undefined);
}

/** Why a lesson appears as related reading in a topic: taught as core elsewhere, or an optional deep dive. */
export function describeRelatedLesson(lessonId: string, contextTopicId: string) {
  const ownerId = coreTopicIds.get(lessonId);
  const owner = ownerId && ownerId !== contextTopicId ? getTopic(ownerId) : undefined;
  return owner
    ? { kind: "taught-elsewhere" as const, label: `Core lesson in ${owner.title}`, owner }
    : { kind: "optional" as const, label: "Optional deep dive", owner: undefined };
}

export function getPracticeLessonsForTopic(topicId: string) {
  return (getTopic(topicId)?.practiceLessonIds ?? []).map(getLesson).filter((lesson) => lesson !== undefined);
}

export function getLessonTopicId(lessonId: string) {
  return coreTopicIds.get(lessonId) ?? getLesson(lessonId)?.topicIds[0];
}

export function getNextTopic(topicId: string) {
  const index = curriculumManifest.topics.findIndex((topic) => topic.id === topicId);
  return index >= 0 ? curriculumManifest.topics[index + 1] : undefined;
}

export function getLessonHref(lessonId: string, topicId?: string | null) {
  const lesson = getLesson(lessonId);
  const path = `/learn/${lessonId}`;
  return topicId && lesson?.topicIds.includes(topicId) && getLessonTopicId(lessonId) !== topicId
    ? `${path}?topic=${encodeURIComponent(topicId)}`
    : path;
}

export function getLessonNeighbors(lessonId: string) {
  const index = curriculumManifest.lessons.findIndex((lesson) => lesson.id === lessonId);
  return {
    previous: index > 0 ? curriculumManifest.lessons[index - 1] : undefined,
    next: index >= 0 ? curriculumManifest.lessons[index + 1] : undefined,
  };
}
