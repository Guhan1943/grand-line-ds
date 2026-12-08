import sourceManifest from "../../content/dsa/manifest.json";

export const curriculumManifest = sourceManifest;

export function getLesson(lessonId: string) {
  return curriculumManifest.lessons.find((lesson) => lesson.id === lessonId);
}

export function getTopic(topicId: string) {
  return curriculumManifest.topics.find((topic) => topic.id === topicId);
}

export function getLessonsForTopic(topicId: string) {
  return curriculumManifest.lessons.filter((lesson) => lesson.topicIds.includes(topicId));
}

export function getLessonNeighbors(lessonId: string) {
  const index = curriculumManifest.lessons.findIndex((lesson) => lesson.id === lessonId);
  return {
    previous: index > 0 ? curriculumManifest.lessons[index - 1] : undefined,
    next: index >= 0 ? curriculumManifest.lessons[index + 1] : undefined,
  };
}
