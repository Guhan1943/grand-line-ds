#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const context = { window: {} };

for (const file of [
  "content/curriculum.js",
  "content/chapter-1-lessons.js",
  "content/remaining-book-lessons.js",
  "content/practice-walkthroughs.js",
  "content/problem-set-catalog.js",
  "content/problem-set-java-examples.js",
]) {
  vm.runInNewContext(read(file), context, { filename: file, timeout: 3000 });
}

const curriculum = context.window.GRAND_LINE_BOOK_CURRICULUM;
const chapter1 = context.window.GRAND_LINE_CHAPTER1_LESSONS;
const remaining = context.window.GRAND_LINE_REMAINING_LESSONS;
const problemSets = context.window.GRAND_LINE_PROBLEM_SETS;
const problemCode = context.window.GRAND_LINE_PROBLEM_CODE;
const practiceWalkthroughs = context.window.GRAND_LINE_PRACTICE_WALKTHROUGHS;

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

check(Array.isArray(curriculum), "curriculum.js must define an array");
check(chapter1 && typeof chapter1 === "object", "chapter-1-lessons.js must define a lesson map");
check(remaining && typeof remaining === "object", "remaining-book-lessons.js must define a lesson map");
check(problemSets && typeof problemSets === "object", "problem-set-catalog.js must define a problem catalog");
check(problemCode && typeof problemCode === "object", "problem-set-java-examples.js must define a Java code map");

if (!errors.length) {
  const expected = [];
  for (const chapter of curriculum) {
    for (const section of chapter.sections || []) {
      const [id] = section;
      if (!id.startsWith("2.")) expected.push(id);
    }
  }

  const available = new Set([
    ...Object.keys(chapter1),
    ...Object.keys(remaining),
  ]);

  for (const id of expected) {
    check(available.has(id), `Missing lesson entry for curriculum section ${id}`);
  }

  for (const [id, lesson] of Object.entries(chapter1)) {
    check(id.startsWith("1."), `Unexpected Chapter 1 lesson key: ${id}`);
    check(lesson && typeof lesson.html === "string" && lesson.html.trim(), `Lesson ${id} needs non-empty html`);
  }

  for (const [id, lesson] of Object.entries(remaining)) {
    check(!id.startsWith("1.") && !id.startsWith("2."), `Unexpected lesson key in remaining-book-lessons.js: ${id}`);
    check(lesson && typeof lesson.html === "string" && lesson.html.trim(), `Lesson ${id} needs non-empty html`);
    if (lesson?.trace !== undefined) {
      check(typeof lesson.trace === "string" && lesson.trace.trim(), `Lesson ${id} has an empty or non-string trace`);
    }
    if (lesson?.code !== undefined) {
      check(typeof lesson.code === "string" && lesson.code.trim(), `Lesson ${id} has an empty or non-string code sample`);
      check(hasBalancedJavaDelimiters(lesson.code), `Lesson ${id} code has unbalanced delimiters`);
    }
  }

  const catalogKeys = new Set(Object.keys(problemSets));
  const curriculumKeys = new Set(expected);
  let practiceCount = 0;
  for (const [id, html] of Object.entries(problemSets)) {
    check(typeof html === "string" && html.trim(), `Problem catalog ${id} must be a non-empty HTML string`);
    check(/<li\b/i.test(html), `Problem catalog ${id} has no list entries`);
    const records = Object.entries(practiceWalkthroughs[id]);
    const rendered = Array.from(html.matchAll(/<article id="practice-problem-(\d+)" data-practice-problem="\1">(.*?)<\/article>/gs));
    check(rendered.length === records.length, `Practice set ${id} has a mismatch between records and exercises`);
    const byNumber = new Map(rendered.map(([, number, body]) => [number, body]));
    for (const [number, [level, input, output, baseline]] of records) {
      const key = `${id} #${number}`;
      const body = byNumber.get(number) ?? "";
      check(/^[IMAima]$/.test(level), `Practice ${key} has an invalid difficulty`);
      check([input, output, baseline].every((field) => typeof field === "string" && field.trim()), `Practice ${key} needs an input, output, and starting approach`);
      check(/class="practice-difficulty">(?:Introductory|Intermediate|Advanced)<\/span>/.test(body), `Practice ${key} does not show a difficulty`);
      check(/<dt>Input<\/dt><dd>.+?<\/dd><dt>(?:Output|Result)<\/dt><dd>.+?<\/dd>/s.test(body), `Practice ${key} does not show a complete example`);
      check(/<\/dl>(?:<details class="practice-reveal"><summary>Hint \d+ of \d+ — [^<]+<\/summary><p>[^<]+<\/p><\/details>)+<details class="practice-reveal"><summary>Solution<\/summary>.+?<\/details>$/s.test(body), `Practice ${key} needs separate, closed hint and solution disclosures after the example`);
      const hintTotals = Array.from(body.matchAll(/Hint (\d+) of (\d+) —/g));
      check(hintTotals.length > 0 && hintTotals.every(([, index, total], position) => Number(index) === position + 1 && Number(total) === hintTotals.length), `Practice ${key} has hints that are not numbered in order`);
      const hintTexts = Array.from(body.matchAll(/<summary>Hint \d+ of \d+ — [^<]+<\/summary><p>([^<]+)<\/p>/g), ([, text]) => text);
      check(new Set(hintTexts).size === hintTexts.length, `Practice ${key} repeats a hint`);
      check(/<strong>(?:Brute force and improvement|First principles)<\/strong> .+?<\/p>.*<strong>(?:Solution walkthrough|Derivation)<\/strong> .+?<\/p>/s.test(body), `Practice ${key} does not show both solution stages`);
    }
    practiceCount += rendered.length;
  }
  check(Object.keys(practiceWalkthroughs).length === catalogKeys.size, "Practice data includes a section outside the problem catalogs");
  check(practiceCount === 692, "All 692 numbered problems must render with a walkthrough");

  for (const [id, code] of Object.entries(problemCode)) {
    check(catalogKeys.has(id) || curriculumKeys.has(id), `Java code ${id} has no matching curriculum or problem-catalog section`);
    check(typeof code === "string" && code.trim(), `Problem Java code ${id} must be a non-empty string`);
    check(hasBalancedJavaDelimiters(code), `Problem Java code ${id} has unbalanced delimiters`);
  }

  console.log(`Curriculum sections checked (excluding separately-rendered Chapter 2): ${expected.length}`);
  console.log(`Chapter 1 lessons: ${Object.keys(chapter1).length}`);
  console.log(`Remaining lessons: ${Object.keys(remaining).length}`);
  console.log(`Problem catalogs: ${Object.keys(problemSets).length}`);
  console.log(`Practice walkthroughs checked: ${practiceCount}`);
  console.log(`Problem Java examples: ${Object.keys(problemCode).length}`);
  console.log(`Lesson Java examples: ${Object.values(remaining).filter((lesson) => typeof lesson.code === "string").length}`);
}

function hasBalancedJavaDelimiters(source) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };
  let state = "code";
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    const next = source[i + 1];

    if (state === "line-comment") {
      if (ch === "\n") state = "code";
      continue;
    }
    if (state === "block-comment") {
      if (ch === "*" && next === "/") {
        state = "code";
        i += 1;
      }
      continue;
    }
    if (state === "string" || state === "char") {
      if (ch === "\\") {
        i += 1;
      } else if ((state === "string" && ch === '"') || (state === "char" && ch === "'")) {
        state = "code";
      }
      continue;
    }

    if (ch === "/" && next === "/") {
      state = "line-comment";
      i += 1;
    } else if (ch === "/" && next === "*") {
      state = "block-comment";
      i += 1;
    } else if (ch === '"') {
      state = "string";
    } else if (ch === "'") {
      state = "char";
    } else if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else if (Object.hasOwn(pairs, ch)) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0 && state !== "string" && state !== "char" && state !== "block-comment";
}

if (errors.length) {
  console.error(`Lesson validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("Lesson validation passed.");
}
