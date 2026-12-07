"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("src/lesson-visualizations/lesson-visualizations.js", "utf8");
const css = fs.readFileSync("src/lesson-visualizations/lesson-visualizations.css", "utf8");
const index = fs.readFileSync("index.html", "utf8");
const handlers = {};
const root = {
  hidden: true,
  innerHTML: "",
  querySelector(selector) {
    if (selector === "#lessonVizPrediction") return predictionSelect;
    if (selector === "#lessonVizFeedback") return feedback;
    return null;
  }
};
const predictionSelect = { value: "" };
const feedback = { textContent: "" };
const document = {
  getElementById(id) { return id === "lessonVisualization" ? root : null; },
  addEventListener(type, handler) { handlers[type] = handler; }
};
const window = {};
vm.runInNewContext(source, { window, document }, { filename: "lesson-visualizations.js", timeout: 3000 });
const api = window.GrandLineLessonVisualizations;
assert.ok(api, "visualization API must initialize");

function click(selector) {
  handlers.click({ target: { closest(candidate) { return candidate === selector ? {} : null; } } });
}
function counter() {
  const match = root.innerHTML.match(/Step (\d+) of (\d+)/);
  assert.ok(match, "step counter must render");
  return { current: Number(match[1]), total: Number(match[2]) };
}

const ids = ["3.4","11.4","11.6","2.2","2.4","2.5","3.1","3.6","3.7","3.8","4.1","4.5","5.1","5.6","6.1","6.3","6.6","6.11","7.5","7.6","9.4","9.5"];
for (const id of ids) {
  assert.equal(api.has(id), true, "mapped lesson " + id + " must exist");
  api.show(id);
  const initial = counter();
  assert.equal(initial.current, 1, id + " must start at step 1");
  assert.ok(initial.total >= 2, id + " must have multiple steps");
  click("[data-lesson-viz-next]");
  assert.equal(counter().current, 2, id + " Next must advance");
  click("[data-lesson-viz-prev]");
  assert.equal(counter().current, 1, id + " Previous must go back");
  for (let step = 1; step < initial.total; step++) click("[data-lesson-viz-next]");
  assert.equal(counter().current, initial.total, id + " must reach final step");
  assert.match(root.innerHTML, /data-lesson-viz-next disabled/, id + " Next must disable at the end");
  click("[data-lesson-viz-reset]");
  assert.equal(counter().current, 1, id + " Reset must return to first step");
}
assert.equal(api.has("missing"), false, "unknown lesson must not be mapped");

api.show("3.7");
assert.ok(root.innerHTML.includes('lesson-node is-active"><strong>20</strong>'), "doubly linked list starts at 20");
click("[data-lesson-viz-next]");
assert.ok(root.innerHTML.includes('lesson-node is-active"><strong>10</strong>'), "doubly linked list moves highlight to 10");
click("[data-lesson-viz-next]");
assert.ok(root.innerHTML.includes('lesson-node is-active"><strong>20</strong>'), "doubly linked list moves back to 20");
click("[data-lesson-viz-next]");
assert.ok(root.innerHTML.includes('lesson-node is-active"><strong>30</strong>'), "doubly linked list moves highlight to 30");

api.show("5.6");
click("[data-lesson-viz-next]");
assert.ok(root.innerHTML.includes('lesson-queue-cell is-active"><strong>B</strong>'), "circular queue highlights its front slot, not array slot zero");

api.show("6.6");
assert.ok(root.innerHTML.includes('lesson-tree-node is-active">A</span>'), "traversal tree uses matching A-F nodes");
click("[data-lesson-viz-next]");
assert.ok(root.innerHTML.includes('lesson-tree-node is-active">B</span>'), "traversal tree moves highlight to B");

api.show("3.6");
click("[data-lesson-viz-next]");
assert.ok(root.innerHTML.includes("lesson-detached-node") && root.innerHTML.includes("newNode: 15") && root.innerHTML.includes("next → 20"), "insertion step shows detached new node pointing to successor");
assert.ok(root.innerHTML.includes('lesson-node is-active"><strong>10</strong>'), "insertion step highlights predecessor");
click("[data-lesson-viz-next]");
assert.ok(root.innerHTML.includes('lesson-node is-active is-inserted"><strong>15</strong>'), "completed insertion highlights inserted node");

api.show("3.7");
predictionSelect.value = "backward";
click("[data-lesson-viz-check]");
assert.ok(feedback.textContent.startsWith("Correct."), "prediction check must provide correct feedback");

assert.ok(css.includes(".lesson-detached-node"), "detached insertion node needs styling");
assert.ok(css.includes("@media(max-width:600px)"), "visualizations must define mobile layout");
assert.ok(index.includes("lesson-visualizations.js?v=20261207-2"), "visualization script must use cache-busted URL");
assert.ok(index.includes("lesson-visualizations.css?v=20261207-2"), "visualization stylesheet must use cache-busted URL");

console.log("Lesson visualization interaction audit passed: " + ids.length + " lessons; Next, Previous, Reset, end-state, active highlights, queue front, tree traversal, insertion state, prediction, and mobile CSS checks.");
