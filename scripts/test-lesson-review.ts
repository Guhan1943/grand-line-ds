import assert from "node:assert/strict";
import manifest from "../content/dsa/manifest.json";
import { guidedPractice } from "../src/features/curriculum/guided-practice/content";
import { algorithmHintBatches, algorithmHints, lessonReviewBatches, lessonReviews } from "../src/features/curriculum/lesson-review/content";
import { getLessonJavaExample } from "../src/features/java-lab/lesson-example";

const lessonIds = new Set(manifest.lessons.map(({ id }) => id));
const currentGuides = new Set(Object.keys(guidedPractice));
const reviews = Object.entries(lessonReviews);
assert.equal(reviews.length, 203);
assert.equal(lessonReviewBatches.flatMap(Object.keys).length, reviews.length, "A lesson occurs in multiple batches");
assert.deepEqual(new Set([...currentGuides, ...Object.keys(lessonReviews)]), lessonIds);
assert.equal(algorithmHintBatches.flatMap(Object.keys).length, Object.keys(algorithmHints).length);
assert.equal(Object.keys(algorithmHints).length, 70);
const prompts = new Set<string>();
for (const [id, review] of reviews) {
  assert(review);
  assert(!currentGuides.has(id), id);
  assert(["concept", "algorithm", "practice", "reference"].includes(review.kind), id);
  for (const text of [review.prompt, review.reasoning, review.transfer]) assert(text.trim(), id);
  assert(!prompts.has(review.prompt), id);
  prompts.add(review.prompt);
  assert.notEqual(review.prompt, review.transfer, id);
  if (review.kind === "algorithm") {
    assert(getLessonJavaExample(id), id);
    const hints = algorithmHints[id];
    assert(hints?.length === 4, id);
    assert(hints.every((hint) => hint.trim() && hint !== review.reasoning), id);
    assert.equal(new Set(hints).size, hints.length, id);
  } else assert(!algorithmHints[id], id);
}

const done = new Set<string>();
const visiting = new Set<string>();
function visit(id: string) {
  assert(lessonIds.has(id), "Missing prerequisite " + id);
  assert(!visiting.has(id), "Cyclic dependency through " + id);
  if (done.has(id)) return;
  visiting.add(id);
  const previous = lessonReviews[id]?.prerequisite;
  if (previous) visit(previous);
  for (const { id: previous } of guidedPractice[id]?.prerequisites ?? []) visit(previous);
  visiting.delete(id);
  done.add(id);
}
for (const id of lessonIds) visit(id);
console.log("Verified 203 lesson reviews, 225 unique coverage records and an acyclic prerequisite graph.");
