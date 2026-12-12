import assert from "node:assert/strict";
import manifest from "../content/dsa/manifest.json";
import { guidedPractice } from "../src/features/curriculum/guided-practice/content";
import { getLessonJavaExample } from "../src/features/java-lab/lesson-example";
import { javaTraceSchema } from "../src/features/java-lab/trace";

const ids = new Set(manifest.lessons.map(({ id }) => id));
const checking = new Set<string>();
const checked = new Set<string>();
const expectedOutput: Readonly<Record<string, string>> = {
  "1.6": "Linear: SearchResult[index=7, comparisons=8]\nBinary: SearchResult[index=7, comparisons=4]",
  "2.5": "enter 3\nenter 2\nenter 1\nreturn 1\nreturn 2\nreturn 3",
  "2.11": "[]",
  "3.6": "[10, 20, 30]\nremoved 20",
  "4.4": "true\nfalse",
  "5.6": "[9, 0, 7]",
  "6.6": "[5, 2, 9]\n[2, 5, 9]",
  "7.6": "1\n3",
  "8.9": "true",
  "9.5": "[0, 1, 2, 3]\n[0, 1, 3, 2]",
  "10.6": "[1, 2, 4, 5]",
  "11.6": "3: lower bound 1, exact index 1\n4: lower bound 3, exact index -1\n9: lower bound 4, exact index -1",
  "12.3": "4",
  "13.2": "old=1, current=2\nfalse",
  "14.12": "true",
  "15.6": "2",
  "16.4": "greedy=2, best pair count=2",
  "17.7": "A: 00\nB: 01\nC: 1",
  "18.8": "internal level work=8\ninternal level work=16\ninternal level work=32\nleaf count=64",
  "19.8": "2",
  "20.6": "certificate accepted: true",
  "21.2": "true\n8",
};

function visit(id: string) {
  assert(ids.has(id), "Unknown prerequisite " + id);
  if (checked.has(id)) return;
  assert(!checking.has(id), "Cyclic prerequisite " + id);
  checking.add(id);
  const guide = guidedPractice[id];
  if (guide) {
    assert(getLessonJavaExample(id), "Missing runnable example for " + id);
    assert(guide.prerequisites.length > 0, "Missing prerequisites for " + id);
    assert.equal(new Set(guide.prerequisites.map(({ id }) => id)).size, guide.prerequisites.length);
    assert(guide.prerequisites.every(({ skill }) => skill.trim()));
    assert.deepEqual(guide.hints.length, 4);
    assert(guide.trace.length >= 3, "Missing significant states for " + id);
    assert([guide.title, guide.problem, guide.attempt, guide.baseline, guide.reasoning, guide.java,
      guide.boundaries, guide.transfer, ...guide.hints, ...guide.trace].every((value) => value.trim()));
    assert.notEqual(guide.problem, guide.transfer);
    guide.prerequisites.forEach(({ id }) => visit(id));
  }
  checking.delete(id);
  checked.add(id);
}

Object.keys(guidedPractice).forEach(visit);
assert.deepEqual(Object.keys(guidedPractice).sort(), Object.keys(expectedOutput).sort());
console.log("Validated guided lesson contracts, prerequisite IDs and dependency cycles for " + Object.keys(guidedPractice).length + " lessons.");

const base = process.argv[2];
if (base) {
  for (const [id, expected] of Object.entries(expectedOutput)) {
    const example = getLessonJavaExample(id);
    assert(example);
    const response = await fetch(new URL("/api/java-lab", base), {
      method: "POST", body: example.source, headers: { "Content-Type": "text/plain" }, signal: AbortSignal.timeout(30_000),
    });
    assert.equal(response.status, 200, id);
    const trace = javaTraceSchema.parse(await response.json());
    assert.equal(trace.status, "complete", id + " " + trace.stderr);
    assert.equal(trace.stdout.trim().replace(/\r\n/g, "\n"), expected, id);
  }
  console.log("Verified the walkthrough outputs against the running Java Lab.");
}
