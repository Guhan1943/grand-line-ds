import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const base = process.argv[2];
if (!base) throw new Error("Usage: node scripts/smoke-curriculum.mjs <application URL>");

const manifest = JSON.parse(await readFile(new URL("../content/dsa/manifest.json", import.meta.url), "utf8"));
const context = { window: {} };
runInNewContext(await readFile(new URL("../content/practice-walkthroughs.js", import.meta.url), "utf8"), context);
const walkthroughs = context.window.GRAND_LINE_PRACTICE_WALKTHROUGHS;
const lessonRoutes = manifest.lessons.map(({ id, title }) => ({
  path: "/learn/" + id,
  title,
  lesson: true,
  practice: Object.keys(walkthroughs[id] ?? {}),
}));
const topicRoutes = manifest.topics.map(({ id, title, entryLessonId }) => ({
  path: "/topics/" + id,
  title,
  entry: entryLessonId,
}));
const routes = [...lessonRoutes, ...topicRoutes, { path: "/curriculum", title: "Curriculum" }];

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
}

const failures = [];
await Promise.all(Array.from({ length: 6 }, async (_, worker) => {
  for (let i = worker; i < routes.length; i += 6) {
    const route = routes[i];
    try {
      const html = await loadPage(route.path);
      const heading = /<h1(?: [^>]*)?>(.*?)<\/h1>/s.exec(html)?.[1];
      assert.equal(heading, escapeHtml(route.title));
      if (route.lesson) {
        assert.match(html, /id="lesson-body"/);
        assert.match(html, /id="(?:lesson-reasoning-check|guided-practice-title)"/);
        assert.match(html, /aria-label="Java lab"/);
        assert(html.includes(`href="/visualizer?lesson=${route.path.slice("/learn/".length)}"`));
      }
      if (route.practice?.length) {
        const exercises = Array.from(html.matchAll(/<article id="practice-problem-(\d+)" data-practice-problem="\1">/g), (match) => match[1]);
        assert.deepEqual(exercises, route.practice);
        assert.equal(Array.from(html.matchAll(/<dl class="practice-example">/g)).length, route.practice.length);
      }
      if (route.entry) {
        const firstLessonLink = /<a\b[^>]*\bhref="\/learn\/([\d.]+)(?:[?"#])/.exec(html)?.[1];
        assert.equal(firstLessonLink, route.entry);
      }
    } catch (error) {
      failures.push(route.path + " " + error.message);
    }
  }
}));

if (failures.length) throw new Error(failures.join("\n"));
const practiceCount = lessonRoutes.reduce((count, route) => count + route.practice.length, 0);
console.log(`Rendered ${lessonRoutes.length} lessons, ${practiceCount} practice examples, ${topicRoutes.length} topics, and the curriculum page at ${base}`);

async function loadPage(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(15_000) });
  assert.equal(response.status, 200, path);
  return response.text();
}

function linkTo(page, label) {
  for (const [, attributes, body] of page.matchAll(/<a\b([^>]*)>(.*?)<\/a>/gs)) {
    if (label.test(body.replace(/<[^>]*>/g, "").trim())) {
      const href = /\bhref="([^"]+)"/.exec(attributes)?.[1];
      if (href) return href.replaceAll("&amp;", "&");
    }
  }
}

function hasSectionHeading(page, name) {
  return Array.from(page.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/gs), ([, body]) => body.replace(/<[^>]*>/g, "").trim()).includes(name);
}

const arraysPage = await loadPage("/topics/arrays");
const arraysCore = /<section\b[^>]*aria-labelledby="core-lessons-heading"[^>]*>(.*?)<\/section>/s.exec(arraysPage)?.[1];
const arraysReading = /<section\b[^>]*aria-labelledby="related-reading-heading"[^>]*>(.*?)<\/section>/s.exec(arraysPage)?.[1];
assert(arraysCore && arraysReading, "Arrays has separate core and related sections");
const arraysEntry = linkTo(arraysCore, /Arrays Overview/);
assert.equal(arraysEntry, "/learn/3.4");
assert.equal(linkTo(arraysCore, /Why Linked Lists\?|Comparison of Linked Lists/), undefined);
const arrayLesson = await loadPage(arraysEntry);
assert(hasSectionHeading(arrayLesson, "Finish Arrays and Dynamic Arrays"), "Arrays ends after its core lesson");
assert.equal(linkTo(arrayLesson, /^Next lesson/), undefined);
const linkedListsTopic = linkTo(arrayLesson, /^Next topic:\s*Linked Lists$/);
assert.equal(linkedListsTopic, "/topics/linked-lists");
const linkedListsPage = await loadPage(linkedListsTopic);
assert.equal(linkTo(linkedListsPage, /Why Linked Lists\?/), "/learn/3.3");

const arraysRelated = linkTo(arraysReading, /Why Linked Lists\?/);
assert.equal(arraysRelated, "/learn/3.3?topic=arrays");
const relatedLesson = await loadPage(arraysRelated);
assert.match(relatedLesson, /aria-label="Related reading navigation"/);
assert.doesNotMatch(relatedLesson, /id="finish-topic"/);
assert.equal(linkTo(relatedLesson, /^Next lesson/), undefined);
assert.equal(linkTo(relatedLesson, /^Next topic/), undefined);
assert.equal(linkTo(relatedLesson, /^Back to Arrays and Dynamic Arrays$/), "/topics/arrays");

const graphBasicsPage = await loadPage("/topics/graphs");
let graphPath = linkTo(graphBasicsPage, /^9\.1/);
const graphLessons = ["9.1", "9.2", "9.3", "9.4", "9.5", "9.6", "9.7", "9.8", "9.9"];
for (const [index, id] of graphLessons.entries()) {
  assert.equal(graphPath, `/learn/${id}`, `graph flow at ${id}`);
  const lesson = await loadPage(graphPath);
  assert.match(lesson, /id="lesson-body"/);
  const hasPrevious = index > 0 && id !== "9.5";
  assert.equal(linkTo(lesson, /^Previous lesson/), hasPrevious ? `/learn/${graphLessons[index - 1]}` : undefined);
  if (id === "9.4") {
    assert.equal(linkTo(lesson, /^Next lesson/), undefined);
    const graphAlgorithmsTopic = linkTo(lesson, /^Next topic:\s*Graph Algorithms$/);
    assert.equal(graphAlgorithmsTopic, "/topics/graph-algorithms");
    const graphAlgorithmsPage = await loadPage(graphAlgorithmsTopic);
    graphPath = linkTo(graphAlgorithmsPage, /Graph Traversals/);
    continue;
  }
  if (id === "9.9") {
    assert(hasSectionHeading(lesson, "Finish Graph Algorithms"), "Graph Algorithms ends after its last core lesson");
    assert.equal(linkTo(lesson, /^Next lesson/), undefined);
    continue;
  }
  graphPath = linkTo(lesson, /^Next lesson/);
}

console.log("Followed Arrays into Linked Lists and Graph Basics into Graph Algorithms, including the related-reading return path.");


const guidedPracticeCases = [
  ["algorithm-analysis", "/learn/1.28#practice-problems"],
  ["recurrence-analysis", "/learn/1.23#practice-problems"],
  ["trees", "/learn/6.8#practice-problems"],
  ["string-data-structures", "/learn/15.15?topic=string-data-structures#practice-problems"],
  ["string-matching", "/learn/15.15#practice-problems"],
];

function practiceLink(page) {
  const section = /<section\b[^>]*aria-labelledby="guided-practice-heading"[^>]*>(.*?)<\/section>/s.exec(page)?.[1];
  assert(section, "guided practice section");
  return linkTo(section, /./);
}

for (const [topicId, expectedHref] of guidedPracticeCases) {
  const topicPath = "/topics/" + topicId;
  const topic = manifest.topics.find(({ id }) => id === topicId);
  assert(topic);
  const topicPage = await loadPage(topicPath);
  const lastCoreLesson = await loadPage("/learn/" + topic.coreLessonIds.at(-1));
  assert.equal(practiceLink(topicPage), expectedHref, topicPath);
  assert.equal(practiceLink(lastCoreLesson), expectedHref, topicId + " guided finish");

  const exercisePage = await loadPage(expectedHref);
  assert.match(exercisePage, /id="practice-problems"/);
  assert.match(exercisePage, /data-practice-problem=/);
  assert.match(exercisePage, /aria-label="Related reading navigation"/);
  assert.doesNotMatch(exercisePage, /id="finish-topic"/);
  assert.equal(linkTo(exercisePage, /^Back to /), topicPath);
}

console.log("Verified all five guided practice links, including their exercise anchors and topic return paths.");
