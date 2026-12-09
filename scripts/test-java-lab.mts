import assert from "node:assert/strict";
import { javaExamples } from "../src/features/java-lab/examples";
import { explainSearchComparison, javaTraceSchema } from "../src/features/java-lab/trace";

const base = process.argv[2] ?? "http://127.0.0.1:3001";

async function run(source: string) {
  const response = await fetch(new URL("/api/java-lab", base), {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: source,
    signal: AbortSignal.timeout(25_000),
  });
  const payload: unknown = await response.json();
  assert.equal(response.status, 200, JSON.stringify(payload));
  return javaTraceSchema.parse(payload);
}

const search = await run(javaExamples.search.source);
assert.equal(search.status, "complete");
assert.match(search.stdout, /Linear: SearchResult\[index=7, comparisons=8\]/);
assert.match(search.stdout, /Binary: SearchResult\[index=7, comparisons=4\]/);
const sourceLines = javaExamples.search.source.split("\n");
const binaryReads = search.steps.filter((step) => sourceLines[step.line - 1]?.includes("Integer.compare(values[mid]"));
assert.deepEqual(binaryReads.map((step) => step.locals.find(({ name }) => name === "mid")?.value), ["3", "5", "6", "7"]);
assert.match(explainSearchComparison(binaryReads[0], 3) ?? "", /values\[3\] \(8\).*target 16.*right/);

const array = await run(javaExamples.array.source);
assert.equal(array.status, "complete");
assert.match(array.stdout, /\[12, 7, 20, 4\]/);
const thirdCells = array.steps.flatMap((step) => step.locals.find(({ name }) => name === "values")?.elements?.[2] ?? []);
assert(thirdCells.includes("19") && thirdCells.includes("20"), "array trace exposes both values");

const recursion = await run(javaExamples.recursion.source);
assert.equal(recursion.status, "complete");
assert.equal(recursion.stdout, "3\n2\n1\n");
assert(recursion.steps.some((step) => step.stack.filter((method) => method === "countDown").length === 4));

const sorting = await run(javaExamples.sorting.source);
assert.equal(sorting.status, "complete");
assert.match(sorting.stdout, /\[1, 2, 4, 5\]/);

const broken = await run("class Main { public static void main(String[] args) { int a = ; } }");
assert.equal(broken.status, "compile-error");
assert.equal(broken.diagnostics[0]?.line, 1);
assert.equal(broken.steps.length, 0);
const runtimeError = await run('class Main { public static void main(String[] args) { throw new IllegalArgumentException("sample"); } }');
assert.equal(runtimeError.status, "runtime-error");
assert.match(runtimeError.stderr, /IllegalArgumentException: sample/);
const looping = await run("class Main { public static void main(String[] args) { while (true) { } } }");
assert.equal(looping.status, "limit");
assert(looping.steps.length <= 160);

console.log("Java lab checks passed for search, arrays, recursion, sorting, errors, and the trace limit.");
