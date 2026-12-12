import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import manifest from "../content/dsa/manifest.json";
import { guidedPractice } from "../src/features/curriculum/guided-practice/content";
import { challengeDefinitions, isIndependentCheck } from "../src/features/challenges/catalog";
import { lessonReviews } from "../src/features/curriculum/lesson-review/content";
import { getLessonJavaExample } from "../src/features/java-lab/lesson-example";
import { starterQuizzes } from "../src/features/quizzes/content";
import { visualizations } from "../src/features/visualizations/trace";

const lessonIds = new Set(manifest.lessons.map(({ id }) => id));
const topicIds = new Set(manifest.topics.map(({ id }) => id));
const guidedIds = new Set(manifest.topics.flatMap(({ coreLessonIds }) => coreLessonIds));
const quizTopicIds = new Set(starterQuizzes.map(({ topicId }) => topicId));
const quizLessonIds = new Set(starterQuizzes.flatMap(({ questions }) => questions.map(({ lessonId }) => lessonId)));
const independentIds = new Set(challengeDefinitions.filter(isIndependentCheck).flatMap(({ relatedLessonIds }) => relatedLessonIds));
const interactiveIds = new Set(Object.values(visualizations).map(({ lessonId }) => lessonId));

assert.equal(lessonIds.size, manifest.lessons.length, "Duplicate lesson IDs");
assert.equal(topicIds.size, manifest.topics.length, "Duplicate topic IDs");
for (const topic of manifest.topics) {
  assert.equal(topic.coreLessonIds[0], topic.entryLessonId, topic.id);
  for (const id of [...topic.coreLessonIds, ...topic.relatedLessonIds, ...(topic.practiceLessonIds ?? [])]) {
    assert(lessonIds.has(id), id);
  }
}
for (const quiz of starterQuizzes) {
  assert(topicIds.has(quiz.topicId), quiz.id);
  for (const question of quiz.questions) {
    assert(lessonIds.has(question.lessonId), question.id);
    assert(question.options.some(({ id }) => id === question.correctAnswer), question.id);
  }
}

function prop(content: string, name: string): string {
  const literal = content.match(new RegExp(' ' + name + '=\\{("(?:[^"\\\\]|\\\\.)*")\\}'))?.[1];
  return literal ? JSON.parse(literal) : "";
}

function plain(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

const broken = new Set<string>();
const duplicatePrompts = new Map<string, string[]>();
const rows = manifest.lessons.map((lesson) => {
  const { id, title, chapterNumber, contentPath } = lesson;
  const file = readFileSync(contentPath, "utf8");
  const html = prop(file, "html");
  const trace = prop(file, "traceHtml");
  const problem = prop(file, "problemHtml");
  assert(html, id);
  for (const [, link] of (html + problem + trace).matchAll(/href="(\/(?:learn|topics)\/[^"#?]+)[^"]*"/g)) {
    const parts = link.split("/");
    if (!(parts[1] === "learn" ? lessonIds : topicIds).has(parts[2])) broken.add(id + " → " + link);
  }
  for (const [, paragraph] of html.matchAll(/<h[23][^>]*>[^<]*(?:Practice|Try it|Check yourself)[^<]*<\/h[23]>\s*<(?:p|li)[^>]*>(.*?)<\/(?:p|li)>/gi)) {
    const prompt = plain(paragraph);
    duplicatePrompts.set(prompt, [...(duplicatePrompts.get(prompt) ?? []), id]);
  }
  const text = plain(html);
  const prerequisites = Array.from(html.matchAll(/<h[23][^>]*>[^<]*(?:Prerequisites|Before you start)[^<]*<\/h[23]>([\s\S]*?)(?=<h[23]|<\/section>|$)/gi), ([, section]) =>
    Array.from(section.matchAll(/href="\/learn\/(\d+\.\d+)/g), ([, link]) => link)).flat();
  const exercises = Array.from(problem.matchAll(/data-practice-problem="\d+"/g)).length;
  const review = lessonReviews[id];
  if (review?.prerequisite) prerequisites.push(review.prerequisite);
  return {
    id, chapterNumber, title,
    lessonReview: Boolean(review),
    guided: guidedIds.has(id),
    snippet: Boolean(prop(file, "javaCode")),
    lab: Boolean(getLessonJavaExample(id)),
    inlineTrace: Boolean(plain(trace)),
    visualization: interactiveIds.has(id),
    exercise: exercises > 0 || /<h[23][^>]*>[^<]*(?:Practice|Try it)[^<]*<\/h[23]>/i.test(html),
    exercises,
    directQuiz: quizLessonIds.has(id),
    topicQuiz: lesson.topicIds.some((topicId) => quizTopicIds.has(topicId)),
    independent: independentIds.has(id),
    prerequisites: [...new Set([...prerequisites, ...(guidedPractice[id]?.prerequisites.map(({ id }) => id) ?? [])])],
    guidedPractice: Boolean(guidedPractice[id]),
    complexity: /(?:\b[OΘΩ]\s*\(|Θ\(|Ω\(|\bconstant (?:time|space)|\b(?:time|space) complexity)/i.test(text),
    edgeCase: /\b(?:edge cases?|empty (?:array|list|input|tree|queue|stack|string)|zero[- ]length|single (?:element|node|item)|null (?:input|root|reference)|out.of.bounds|overflow|duplicate (?:keys|values|elements))\b/i.test(text),
  };
});
const keys = ["guided", "guidedPractice", "lessonReview", "snippet", "lab", "inlineTrace", "visualization", "exercise", "directQuiz", "topicQuiz", "independent", "complexity", "edgeCase"] as const;
const metrics = Object.fromEntries(keys.map((key) => [key, rows.filter((row) => row[key]).length]));
const duplicates = Array.from(duplicatePrompts).filter(([, ids]) => ids.length > 1).map(([prompt, ids]) => ({ prompt, ids }));
const result = {
  chapters: manifest.chapters.length, lessons: rows.length, topics: topicIds.size, quizTopics: quizTopicIds.size, visualizations: Object.keys(visualizations).length,
  ...metrics, prerequisites: rows.filter((row) => row.prerequisites.length).length,
  anyVisual: rows.filter((row) => row.inlineTrace || row.visualization).length,
  casesInProblemSets: rows.reduce((sum, row) => sum + row.exercises, 0),
  problemSetLessons: rows.filter((row) => row.exercises > 0).length,
  broken: [...broken], duplicates,
};
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ ...result, rows }, null, 2));
} else {
  console.log(JSON.stringify(result, null, 2));
}
