import { mkdir, readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";
import path from "node:path";
import { stripBoilerplate } from "./lib/strip-boilerplate.mjs";
import { insertSolutions } from "./lib/problem-solutions.mjs";
import { applyPracticeAnswers } from "./lib/practice-answers.mjs";

const root = process.cwd();
const window = {};
const context = vm.createContext({ window });

for (const file of [
  "content/curriculum.js",
  "content/topic-taxonomy.js",
  "content/chapter-1-lessons.js",
  "content/remaining-book-lessons.js",
  "content/practice-walkthroughs.js",
  "content/problem-set-catalog.js",
  "content/problem-set-java-examples.js",
  "content/lesson-enrichments.js",
  "content/problem-java-solutions.js",
  "content/practice-answers.js",
]) {
  vm.runInContext(await readFile(path.join(root, file), "utf8"), context, { filename: file });
}

const renderer = await readFile(path.join(root, "src/learning/book-renderer.js"), "utf8");
const declaration = "const lessons = ";
const start = renderer.indexOf(declaration);
if (start < 0) throw new Error("Could not find the Chapter 2 lesson map.");
const objectStart = renderer.indexOf("{", start + declaration.length);
let depth = 0;
let quote = null;
let escaped = false;
let objectEnd = -1;
for (let i = objectStart; i < renderer.length; i += 1) {
  const char = renderer[i];
  if (quote) {
    if (escaped) escaped = false;
    else if (char === "\\") escaped = true;
    else if (char === quote) quote = null;
    continue;
  }
  if (char === '"' || char === "'" || char === "`") quote = char;
  else if (char === "{") depth += 1;
  else if (char === "}" && --depth === 0) {
    objectEnd = i + 1;
    break;
  }
}
if (objectEnd < 0) throw new Error("Could not parse the Chapter 2 lesson map.");
const chapterTwoEnd = renderer.indexOf("Object.assign(lessons,", objectEnd);
if (chapterTwoEnd < 0) throw new Error("Could not find the end of Chapter 2 lesson initialization.");
const chapterTwo = vm.runInContext(`${renderer.slice(start, chapterTwoEnd)}\nlessons`, context);

const chapters = window.GRAND_LINE_CURRICULUM;
const records = {
  ...window.GRAND_LINE_CHAPTER1_LESSONS,
  ...chapterTwo,
  ...window.GRAND_LINE_REMAINING_LESSONS,
};
for (const [id, overlay] of Object.entries(window.GRAND_LINE_LESSON_ENRICHMENTS ?? {})) {
  if (!records[id]) throw new Error(`Lesson overlay for unknown lesson ${id}`);
  records[id] = { ...records[id], ...overlay };
}
for (const [section, specs] of Object.entries(window.GRAND_LINE_PROBLEM_SOLUTIONS ?? {})) {
  const html = window.GRAND_LINE_PROBLEM_SETS[section];
  if (!html) throw new Error(`Java solutions for unknown problem set ${section}`);
  window.GRAND_LINE_PROBLEM_SETS[section] = insertSolutions(html, section, specs, window.GRAND_LINE_PROBLEM_CODE[section]);
}
for (const id of Object.keys(window.GRAND_LINE_PRACTICE_ANSWERS ?? {})) {
  if (!records[id]) throw new Error(`Practice answers for unknown lesson ${id}`);
}
const topics = window.GRAND_LINE_TOPICS;
const domains = window.GRAND_LINE_DOMAINS;
const getTopicIds = window.GRAND_LINE_GET_TOPIC_IDS;
const lessonList = [];
const outDir = path.join(root, "content/dsa");
await mkdir(outDir, { recursive: true });

for (const chapter of chapters) {
  for (const [index, [id, title]] of chapter.sections.entries()) {
    const record = records[id];
    if (!record?.html) throw new Error(`Missing lesson HTML for ${id}`);
    const answers = window.GRAND_LINE_PRACTICE_ANSWERS?.[id];
    const lessonHtml = answers ? applyPracticeAnswers(stripBoilerplate(record.html), id, answers) : stripBoilerplate(record.html);
    const topicIds = getTopicIds(id, chapter.number);
    const contentPath = `chapters/${String(chapter.number).padStart(2, "0")}/${id}.mdx`;
    const problemHtml = window.GRAND_LINE_PROBLEM_SETS[id] ?? null;
    const problemJava = window.GRAND_LINE_PROBLEM_CODE[id] ?? null;
    const filePath = path.join(outDir, contentPath);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(
      filePath,
      `<LegacyHtml html={${JSON.stringify(lessonHtml)}} traceHtml={${JSON.stringify(record.trace ?? null)}} javaCode={${JSON.stringify(record.code ?? null)}}${problemHtml ? ` problemHtml={${JSON.stringify(problemHtml)}}` : ""}${problemJava ? ` problemJavaCode={${JSON.stringify(problemJava)}}` : ""} />\n`,
    );
    lessonList.push({
      id,
      title,
      chapterNumber: chapter.number,
      chapterTitle: chapter.title,
      order: index + 1,
      contentPath: `content/dsa/${contentPath}`,
      topicIds,
      html: lessonHtml,
      trace: record.trace ?? null,
      javaCode: record.code ?? null,
    });
  }
}

const knownTopicIds = new Set(topics.map(({ id }) => id));
for (const lesson of lessonList) {
  if (!lesson.topicIds.length) throw new Error(`Lesson ${lesson.id} has no topic`);
  for (const id of lesson.topicIds) {
    if (!knownTopicIds.has(id)) throw new Error(`Unknown topic ${id} on lesson ${lesson.id}`);
  }
}

const lessonsById = new Map(lessonList.map((lesson) => [lesson.id, lesson]));
const coreLessonTopics = new Map();
const coreLessons = window.GRAND_LINE_CORE_LESSONS;
for (const topicId of Object.keys(coreLessons)) {
  if (!knownTopicIds.has(topicId)) throw new Error(`Unknown core path topic ${topicId}`);
}
const topicList = topics.map((topic) => {
  const coreLessonIds = coreLessons[topic.id];
  if (!coreLessonIds?.length) throw new Error(`Missing core path for ${topic.id}`);
  for (const lessonId of coreLessonIds) {
    if (!lessonsById.get(lessonId)?.topicIds.includes(topic.id)) {
      throw new Error(`Lesson ${lessonId} is not tagged for its core topic ${topic.id}`);
    }
    if (coreLessonTopics.has(lessonId)) {
      throw new Error(`Lesson ${lessonId} is core in both ${coreLessonTopics.get(lessonId)} and ${topic.id}`);
    }
    coreLessonTopics.set(lessonId, topic.id);
  }
  const relatedLessonIds = lessonList
    .filter((lesson) => lesson.topicIds.includes(topic.id) && !coreLessonIds.includes(lesson.id))
    .map((lesson) => lesson.id);
  for (const id of topic.practiceLessonIds ?? []) {
    if (!relatedLessonIds.includes(id) || !window.GRAND_LINE_PROBLEM_SETS[id]) {
      throw new Error(`Invalid related practice lesson ${id} for ${topic.id}`);
    }
  }
  const entry = lessonsById.get(coreLessonIds[0]);
  return { ...topic, entryLessonId: entry.id, contentPath: entry.contentPath, coreLessonIds, relatedLessonIds };
});

const manifest = {
  formatVersion: 1,
  source: "legacy curriculum and topic taxonomy",
  domains,
  topics: topicList,
  chapters: chapters.map(({ number, title, sections }) => ({ number, title, lessonCount: sections.length })),
  lessons: lessonList.map(({ html, trace, javaCode, ...metadata }) => metadata),
};
await writeFile(path.join(outDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

const javaSources = Object.fromEntries(lessonList.flatMap(({ id, javaCode }) => {
  const practice = window.GRAND_LINE_PROBLEM_CODE[id];
  return javaCode || practice ? [[id, { lesson: javaCode ?? null, practice: practice ?? null }]] : [];
}));
await writeFile(path.join(outDir, "java-sources.generated.json"), `${JSON.stringify(javaSources, null, 2)}\n`);

const moduleEntries = lessonList.map((lesson, index) => ({
  id: lesson.id,
  name: `LessonContent${index + 1}`,
  importPath: `../../${lesson.contentPath.replaceAll("\\", "/")}`,
}));
const moduleSource = [
  'import type { ComponentType } from "react";',
  ...moduleEntries.map(({ name, importPath }) => `import ${name} from ${JSON.stringify(importPath)};`),
  "",
  "export const lessonContentModules: Record<string, ComponentType> = {",
  ...moduleEntries.map(({ id, name }) => `  ${JSON.stringify(id)}: ${name},`),
  "};",
  "",
].join("\n");
await writeFile(path.join(root, "src/lib/lesson-content.generated.ts"), moduleSource);
console.log(`Exported ${lessonList.length} lessons, ${chapters.length} chapters, ${topics.length} topics and ${domains.length} domains.`);
