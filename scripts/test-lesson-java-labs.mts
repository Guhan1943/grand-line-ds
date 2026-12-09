import assert from "node:assert/strict";
import manifest from "../content/dsa/manifest.json";
import { getLessonJavaExample } from "../src/features/java-lab/lesson-example";
import { javaTraceSchema } from "../src/features/java-lab/trace";

const base = process.argv[2] ?? "http://127.0.0.1:3001";
const examples = manifest.lessons.map(({ id }) => {
  const example = getLessonJavaExample(id);
  assert(example, `Missing Java lab for ${id}`);
  assert(example.title.trim() && example.source.includes("main("), id);
  assert(Buffer.byteLength(example.source) <= 24000, `Source exceeds the runner limit for ${id}`);
  return example;
});
assert.equal(new Set(examples.map(({ source }) => source)).size, examples.length, "Every lesson needs a distinct source example");
const selected = process.argv.slice(3);
const queue = selected.length ? examples.filter(({ lessonId }) => selected.includes(lessonId)) : examples;
assert(queue.length > 0 && (!selected.length || selected.length === queue.length), "Unknown lesson to test");

const failures: string[] = [];
let completed = 0;
await Promise.all([0, 1].map(async (worker) => {
  for (let index = worker; index < queue.length; index += 2) {
    const example = queue[index];
    try {
      const response = await fetch(new URL("/api/java-lab", base), {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: example.source,
        signal: AbortSignal.timeout(30_000),
      });
      const payload = await response.json();
      assert.equal(response.status, 200, JSON.stringify(payload));
      const result = javaTraceSchema.parse(payload);
      assert.equal(result.status, "complete", JSON.stringify(result.diagnostics) + " " + result.stderr);
      assert(result.stdout.trim(), "example produced no output");
      assert(result.steps.length > 0, "example produced no steps");
      const lines = example.source.split("\n").length;
      assert(result.steps.every(({ line }) => line <= lines), "a trace step points outside the submitted source");
    } catch (error) {
      failures.push(`${example.lessonId} ${example.title} — ${error instanceof Error ? error.message : String(error)}`);
      console.error(failures.at(-1));
    }
    completed++;
    if (completed % 25 === 0) console.log(`Ran ${completed} of ${queue.length} lesson labs`);
  }
}));
assert.equal(failures.length, 0, failures.join("\n"));
console.log(`All ${completed} selected lesson labs compiled, completed, printed output, and produced in-range trace steps.`);
