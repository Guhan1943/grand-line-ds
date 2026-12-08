import { mkdir, readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";
import path from "node:path";

const root = process.cwd();
const window = {};
const context = vm.createContext({ window });

for (const file of [
  "content/curriculum.js",
  "content/topic-taxonomy.js",
  "content/chapter-1-lessons.js",
  "content/remaining-book-lessons.js",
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
const chapterTwo = vm.runInContext(`(${renderer.slice(objectStart, objectEnd)})`, context);

const chapters = window.GRAND_LINE_CURRICULUM;
const records = {
  ...window.GRAND_LINE_CHAPTER1_LESSONS,
  ...chapterTwo,
  ...window.GRAND_LINE_REMAINING_LESSONS,
};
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
    const topicIds = getTopicIds(id, chapter.number);
    const contentPath = `chapters/${String(chapter.number).padStart(2, "0")}/${id}.mdx`;
    const filePath = path.join(outDir, contentPath);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(
      filePath,
      `<LegacyHtml html={${JSON.stringify(record.html)}} traceHtml={${JSON.stringify(record.trace ?? null)}} javaCode={${JSON.stringify(record.code ?? null)}} />\n`,
    );
    lessonList.push({
      id,
      title,
      chapterNumber: chapter.number,
      chapterTitle: chapter.title,
      order: index + 1,
      contentPath: `content/dsa/${contentPath}`,
      topicIds,
      html: record.html,
      trace: record.trace ?? null,
      javaCode: record.code ?? null,
    });
  }
}

const knownTopicIds = new Set(topics.map(({ id }) => id));
const topicContentPaths = new Map();
for (const lesson of lessonList) {
  for (const id of lesson.topicIds) {
    if (!knownTopicIds.has(id)) throw new Error(`Unknown topic ${id} on lesson ${lesson.id}`);
    if (!topicContentPaths.has(id)) topicContentPaths.set(id, lesson.contentPath);
  }
}

const topicList = topics.map((topic) => ({
  ...topic,
  contentPath: topicContentPaths.get(topic.id) ?? null,
}));

const manifest = {
  formatVersion: 1,
  source: "legacy curriculum and topic taxonomy",
  domains,
  topics: topicList,
  chapters: chapters.map(({ number, title, sections }) => ({ number, title, lessonCount: sections.length })),
  lessons: lessonList.map(({ html, trace, javaCode, ...metadata }) => metadata),
};
await writeFile(path.join(outDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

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
