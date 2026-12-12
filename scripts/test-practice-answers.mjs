// Re-computes the traces quoted in lesson practice answers and checks that every answer is exported.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const window = {};
vm.runInContext(readFileSync(path.join(root, "content/practice-answers.js"), "utf8"), vm.createContext({ window }));
const answers = window.GRAND_LINE_PRACTICE_ANSWERS;
const text = (id, key) => answers[id][key].replace(/<[^>]+>/g, "").replace(/&gt;/g, ">").replace(/&lt;/g, "<");
const has = (id, key, snippet) => assert(text(id, key).includes(snippet), `${id} ${key} should contain ${snippet}`);

// Exported lessons carry the reveals.
const manifest = JSON.parse(readFileSync(path.join(root, "content/dsa/manifest.json"), "utf8"));
for (const lesson of manifest.lessons) {
  const spec = answers[lesson.id];
  if (!spec) continue;
  const count = (readFileSync(path.join(root, lesson.contentPath), "utf8").match(/Check your answer/g) ?? []).length;
  assert(count >= Object.keys(spec).length, `${lesson.id} is missing exported answer reveals`);
}

// 2.4 factorial limits.
let f = 1n;
for (let i = 2n; i <= 21n; i++) { f *= i; if (i === 20n) has("2.4", "practice", f.toLocaleString("en-US")); if (i === 21n) { assert(f > 2n ** 63n - 1n); has("2.4", "practice", f.toLocaleString("en-US")); } }

// Heap sort traces (7.7 and 10.10).
const heapsort = (input) => {
  const a = [...input]; const trace = [];
  const down = (i, n) => { for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < n && a[c] > a[m]) m = c; if (m === i) return; [a[i], a[m]] = [a[m], a[i]]; i = m; } };
  for (let i = (a.length >> 1) - 1; i >= 0; i--) down(i, a.length);
  trace.push(`${a}`);
  for (let end = a.length - 1; end > 0; end--) { [a[0], a[end]] = [a[end], a[0]]; trace.push(`${a.slice(0, end)}|${a.slice(end)}`); down(0, end); }
  return { sorted: a, trace };
};
assert.deepEqual(heapsort([3, 1, 7, 2]).sorted, [1, 2, 3, 7]);
assert.equal(heapsort([3, 1, 7, 2]).trace[0], "7,2,3,1");
has("10.10", "practice", "[7, 2, 3, 1]");
assert.deepEqual(heapsort([9, 5, 7, 1]).sorted, [1, 5, 7, 9]);
has("7.7", "practice", "[1, 5, 7, 9]");

// 7.8 three largest through a min-heap of size three.
{ const heap = []; for (const v of [5, 1, 8, 4, 9, 2]) { if (heap.length < 3) heap.push(v); else if (v > Math.min(...heap)) heap[heap.indexOf(Math.min(...heap))] = v; }
  assert.deepEqual(heap.sort((x, y) => y - x), [9, 8, 5]); has("7.8", "practice", "9, 8 and 5"); }

// 10.8 gap-two pass.
{ const a = [9, 8, 7, 6, 5, 4]; for (const start of [0, 1]) { const idx = [start, start + 2, start + 4]; const v = idx.map((i) => a[i]).sort((x, y) => x - y); idx.forEach((i, k) => { a[i] = v[k]; }); }
  assert.deepEqual(a, [5, 4, 7, 6, 9, 8]); has("10.8", "practice", "[5, 4, 7, 6, 9, 8]"); }

// 10.17 least-significant-digit passes.
{ const pass = (arr, div) => [...arr].sort((x, y) => (Math.floor(x / div) % 10) - (Math.floor(y / div) % 10));
  const ones = pass([91, 12, 32, 11], 1); assert.deepEqual(ones, [91, 11, 12, 32]); assert.deepEqual(pass(ones, 10), [11, 12, 32, 91]);
  has("10.17", "practice", "[91, 11, 12, 32]"); has("10.17", "practice", "[11, 12, 32, 91]"); }

// 5.6 circular queue positions.
{ const cap = 4; const rear = (3 + 2) % cap; assert.equal(rear, 1); assert.equal((3 + 1) % cap, 0); has("5.6", "practice", "(3 + 2) mod 4 = 1"); }

// 8.2 floorMod groups.
{ const g = {}; for (const x of [-2, -1, 0, 1, 2, 3, 4]) (g[((x % 3) + 3) % 3] ??= []).push(x); assert.deepEqual(g, { 0: [0, 3], 1: [-2, 1, 4], 2: [-1, 2] }); has("8.2", "practice", "{−2, 1, 4}".replace("−", "−")); }

// 8.6 Quick Find labels.
{ const label = [0, 1, 2, 3, 4]; const unite = (a, b) => { const from = label[b], to = label[a]; if (from === to) return false; for (let i = 0; i < label.length; i++) if (label[i] === from) label[i] = to; return true; };
  assert(unite(0, 2)); assert.deepEqual(label, [0, 1, 0, 3, 4]); assert(unite(2, 4)); assert.deepEqual(label, [0, 1, 0, 3, 0]); assert(!unite(0, 4)); has("8.6", "practice", "[0,1,0,3,0]"); }

// 8.7 unweighted Quick Union, first root under second.
{ const p = [0, 1, 2, 3]; const find = (x) => { while (p[x] !== x) x = p[x]; return x; }; for (const [a, b] of [[0, 1], [1, 2], [2, 3]]) p[find(a)] = find(b);
  const walk = []; let x = 0; while (p[x] !== x) { x = p[x]; walk.push(x); } assert.deepEqual(walk, [1, 2, 3]); has("8.7", "practice", "1, 2, 3"); }

// 8.9 weighted union, ties attach the second root under the first.
{ const p = [0, 0, 2, 2, 4, 4]; const size = [2, 0, 2, 0, 2, 0]; const find = (x) => { while (p[x] !== x) x = p[x]; return x; };
  const unite = (a, b) => { let ra = find(a), rb = find(b); if (size[ra] < size[rb]) [ra, rb] = [rb, ra]; p[rb] = ra; size[ra] += size[rb]; };
  unite(1, 3); assert.equal(p[2], 0); assert.equal(size[0], 4); unite(3, 5); assert.equal(p[4], 0); assert.equal(size[0], 6); has("8.9", "practice", "size[0] = 6"); }

// 9.6 Kahn's algorithm with and without D→B.
{ const run = (edges) => { const nodes = "ABCD"; const indeg = Object.fromEntries([...nodes].map((n) => [n, 0])); for (const [, to] of edges) indeg[to]++;
    const order = []; const ready = [...nodes].filter((n) => indeg[n] === 0); while (ready.length) { const n = ready.shift(); order.push(n); for (const [from, to] of edges) if (from === n && --indeg[to] === 0) ready.push(to); } return order.join(""); };
  assert.equal(run([["A", "C"], ["B", "C"], ["C", "D"]]), "ABCD"); assert.equal(run([["A", "C"], ["B", "C"], ["C", "D"], ["D", "B"]]), "A"); has("9.6", "practice", "A, B, C, D"); }

// 10.15 / 10.16 / 14.7 / 14.10 small arithmetic.
assert.deepEqual([0.05, 0.9, 0.8, 0.22, 0.21].map((v) => Math.floor(v * 4)), [0, 3, 3, 0, 0]);
assert.deepEqual([2, 4, 6, 8].map((k) => k % 4), [2, 0, 2, 0]);
assert.deepEqual([2, 4, 6, 8].map((k) => Math.floor(k / 2) % 4), [1, 2, 3, 0]);
assert.deepEqual([1, 6, 11, 16].map((k) => k % 5), [1, 1, 1, 1]);
assert.equal("ab".charCodeAt(0) + "ab".charCodeAt(1), "ba".charCodeAt(0) + "ba".charCodeAt(1));

console.log(`Practice answers: ${Object.keys(answers).length} lessons exported; traces recomputed.`);
