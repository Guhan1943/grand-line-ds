import assert from "node:assert/strict";
import { insertSolutions } from "./lib/problem-solutions.mjs";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import vm from "node:vm";
import { getLessonsForTopic, getRelatedLessonsForTopic, getTopic } from "../src/lib/curriculum";
import manifest from "../content/dsa/manifest.json";
import { getLessonJavaExample } from "../src/features/java-lab/lesson-example";

const entries = {
  recursion: "2.2", arrays: "3.4", "symbol-tables": "13.1", "hash-tables": "14.1",
  "string-data-structures": "15.1", searching: "11.1", sorting: "10.1", "graph-algorithms": "9.5",
  "string-matching": "15.2", backtracking: "2.10", greedy: "17.1", "divide-and-conquer": "18.1",
  "dynamic-programming": "19.1", "algorithm-design": "16.1", "bitwise-programming": "21.2",
};
const legacyEntries: Record<string, string> = { "string-data-structures": "15.8", "graph-algorithms": "9.1" };

const legacy = vm.createContext({ window: {} });
for (const file of ["curriculum", "topic-taxonomy", "concept-registry", "practice-walkthroughs", "problem-set-catalog", "problem-set-java-examples", "problem-java-solutions"]) {
  vm.runInContext(readFileSync(join("content", file + ".js"), "utf8"), legacy, { filename: file });
}
const source = legacy.window;
// The exporter adds each problem's Java solution to the catalog HTML, so compare against that result.
for (const [section, specs] of Object.entries(source.GRAND_LINE_PROBLEM_SOLUTIONS ?? {})) {
  source.GRAND_LINE_PROBLEM_SETS[section] = insertSolutions(source.GRAND_LINE_PROBLEM_SETS[section], section, specs as never, source.GRAND_LINE_PROBLEM_CODE[section]);
}
const mdx = new Map<string, string>();
const modules = readFileSync("src/lib/lesson-content.generated.ts", "utf8");
for (const lesson of manifest.lessons) {
  assert(!mdx.has(lesson.id), lesson.id);
  mdx.set(lesson.id, readFileSync(lesson.contentPath, "utf8"));
  assert(modules.includes('"../../' + lesson.contentPath + '"'), lesson.contentPath);
  assert(lesson.topicIds.every((topicId) => getTopic(topicId)));
}
assert.equal(mdx.size, 231);
for (const [topic, id] of Object.entries(entries)) {
  const [entry] = getLessonsForTopic(topic);
  assert.equal(entry.id, id, topic);
  assert.equal(getTopic(topic)?.contentPath, entry.contentPath);
  const legacyEntry = legacyEntries[topic] ?? id;
  assert.equal(source.GRAND_LINE_CONCEPTS_BY_TOPIC[topic][0], source.GRAND_LINE_CONCEPTS_BY_SECTION[legacyEntry]);
}

const availableLessons = new Set<string>();
for (const topic of manifest.topics) {
  const core = getLessonsForTopic(topic.id).map((lesson) => lesson.id);
  const related = getRelatedLessonsForTopic(topic.id).map((lesson) => lesson.id);
  assert.deepEqual(core, topic.coreLessonIds, `${topic.id} core sequence`);
  assert.deepEqual(related, topic.relatedLessonIds, `${topic.id} related reading`);
  assert(core.length > 0, `${topic.id} needs a core entry`);
  const listed = new Set([...core, ...related]);
  assert.equal(listed.size, core.length + related.length, `${topic.id} cannot repeat a lesson`);
  for (const id of listed) availableLessons.add(id);
}
assert.equal(availableLessons.size, manifest.lessons.length, "every lesson remains available");
assert.deepEqual(getLessonsForTopic("arrays").map((lesson) => lesson.id), ["3.4"]);
assert(getRelatedLessonsForTopic("arrays").some((lesson) => lesson.id === "3.3"));
assert(getRelatedLessonsForTopic("arrays").some((lesson) => lesson.id === "3.5"));
assert(getLessonsForTopic("linked-lists").some((lesson) => lesson.id === "3.3"));
assert.deepEqual(getLessonsForTopic("graphs").map((lesson) => lesson.id), ["9.1", "9.2", "9.3", "9.4"]);
assert.deepEqual(getLessonsForTopic("graph-algorithms").map((lesson) => lesson.id), ["9.5", "9.6", "9.7", "9.8", "9.9"]);
assert(!getLessonsForTopic("sorting").some((lesson) => lesson.id === "10.18" || lesson.id === "9.6"));
let problemCount = 0;
for (const [id, html] of Object.entries(source.GRAND_LINE_PROBLEM_SETS) as [string, string][]) {
  assert(mdx.get(id)?.includes("problemHtml={" + JSON.stringify(html) + "}"), id);
  const numbers = Array.from(html.matchAll(/<article id="practice-problem-(\d+)" data-practice-problem="\1">/g), (match) => Number(match[1]));
  numbers.forEach((number, index) => assert.equal(number, numbers[0] + index, id));
  problemCount += numbers.length;
}
assert.equal(problemCount, 692);
const linkedListExercises: string = source.GRAND_LINE_PROBLEM_SETS["3.12"];
assert.deepEqual(Array.from(linkedListExercises.matchAll(/href="#practice-problem-(\d+)"/g), ([, id]) => id), ["4", "16", "9", "31"]);
const firstLinkedListProblems = linkedListExercises.split("</article>");
assert.match(firstLinkedListProblems[0], /<article id="practice-problem-1"[^>]*>.*?href="\/learn\/4\.1"/);
assert.match(firstLinkedListProblems[2], /<article id="practice-problem-3"[^>]*>.*?href="\/learn\/14\.3"/);
for (const [id, code] of Object.entries(source.GRAND_LINE_PROBLEM_CODE)) {
  assert(mdx.get(id)?.includes("problemJavaCode={" + JSON.stringify(code) + "}"), id);
}
console.log("Verified 231 lesson files, core and related lesson order, 15 topic entries, and 692 numbered problems.");

function lessonProperty(id: string, attribute: "traceHtml" | "javaCode") {
  const value = mdx.get(id)?.match(new RegExp(String.raw` ${attribute}=\{("(?:[^"\\]|\\.)*")\}`))?.[1];
  assert(value, `${id} needs ${attribute}`);
  return JSON.parse(value) as string;
}

function traceRows(id: string) {
  const trace = lessonProperty(id, "traceHtml");
  return Array.from(trace.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g), ([, row]) =>
    Array.from(row.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g), ([, cell]) => cell.replace(/<[^>]*>/g, "").trim()));
}

assert.deepEqual(traceRows("1.6").slice(1), [
  ["Linear scan", "0, 1, 2, 3, 4, 5, 6, 7", "8"],
  ["Binary search", "3, 5, 6, 7", "4"],
]);
assert.deepEqual(traceRows("19.8"), [
  ["Prefix of a", "0 (empty)", "1 (A)", "2 (AC)"],
  ["0 (empty)", "0", "0", "0"],
  ["1 (A)", "0", "1", "1"],
  ["2 (AB)", "0", "1", "1"],
  ["3 (ABC)", "0", "1", "2"],
]);

function snippet(id: string) {
  return lessonProperty(id, "javaCode").replace(/^import [^;]+;\s*$/gm, "").replace(/^public class /m, "static class ");
}

const practiceWalkthroughs = source.GRAND_LINE_PRACTICE_WALKTHROUGHS;
const windowExample = practiceWalkthroughs["5.7"][4];
const expectedWindow = JSON.stringify(windowExample[2]);
const expectedRecurrence = Number(practiceWalkthroughs["19.9"][2][2]);

const cases = `
    static void check(boolean condition, String label) {
      if (!condition) throw new AssertionError(label);
    }
    public static void main(String[] args) {
      check(NQueens.allBoards(4).equals(List.of(List.of(1, 3, 0, 2), List.of(2, 0, 3, 1))), "N-Queens trace");
      check(NQueens.allBoards(0).equals(List.of(List.of())) && NQueens.allBoards(3).isEmpty(), "N-Queens edge cases");
      check(NQueens.allBoards(8).size() == 92, "N-Queens count");

      int[] trace = {3, 1, 4, 1};
      check(DuplicateDetection.hasDuplicate(trace) && Arrays.equals(trace, new int[]{3, 1, 4, 1}), "sorting trace and copy");
      check(DuplicateDetection.hasDuplicateInPlace(trace) && Arrays.equals(trace, new int[]{1, 1, 3, 4}), "sorting practice trace in place");
      check(!DuplicateDetection.hasDuplicate(new int[]{Integer.MIN_VALUE, Integer.MAX_VALUE}), "distinct extremes");
      var random = new Random(43);
      for (int length = 0; length < 50; length++) {
        int[] values = random.ints(length, -80, 80).toArray();
        check(DuplicateDetection.hasDuplicate(values) == (Arrays.stream(values).distinct().count() < length), "duplicate oracle");
      }

      var array = new ArrayOverview(4);
      for (int value : new int[]{8, 6, 4}) array.append(value);
      array.insert(1, 5);
      check(array.size() == 4 && array.capacity() == 4, "array fills its backing storage");
      array.append(2);
      check(array.size() == 5 && array.capacity() == 8, "array doubles its capacity");
      var arrayContents = IntStream.range(0, array.size()).map(array::get).boxed().toList();
      check(arrayContents.equals(List.of(8, 5, 6, 4, 2)), "array shift and copy preserve the lesson trace");
      var emptyArray = new ArrayOverview(0);
      emptyArray.append(7);
      check(emptyArray.size() == 1 && emptyArray.capacity() == 1 && emptyArray.get(0) == 7, "array grows from zero capacity");
      try {
        array.get(array.size());
        throw new AssertionError("spare capacity cannot be read as a live element");
      } catch (IndexOutOfBoundsException expected) {}

      check(LongestCommonSubsequence.length("ABC", "AC") == 2, "LCS prefix table example");
      check(LongestCommonSubsequence.length("", "AC") == 0, "LCS empty prefix base case");

      check(AutomatonSearch.allMatches("ababa", "aba").equals(List.of(0, 2)), "DFA overlap");
      check(AutomatonSearch.allMatches("aaaa", "aa").equals(List.of(0, 1, 2)), "DFA repeated overlap");
      check(AutomatonSearch.allMatches("ba", "bab").isEmpty(), "DFA shorter text");
      try {
        AutomatonSearch.allMatches("abc", "");
        throw new AssertionError("DFA empty pattern");
      } catch (IllegalArgumentException expected) {}

      var root = new TreeTraversals.Node(2, new TreeTraversals.Node(1, null, null), new TreeTraversals.Node(3, null, null));
      check(TreeTraversals.preorder(root).equals(List.of(2, 1, 3)), "preorder");
      check(TreeTraversals.inorder(root).equals(List.of(1, 2, 3)), "inorder");
      check(TreeTraversals.postorder(root).equals(List.of(1, 3, 2)), "postorder");
      check(TreeTraversals.recursive(root, TreeTraversals.Order.PRE).equals(TreeTraversals.preorder(root)), "recursive preorder");
      check(TreeTraversals.recursive(root, TreeTraversals.Order.IN).equals(TreeTraversals.inorder(root)), "recursive inorder");
      check(TreeTraversals.recursive(root, TreeTraversals.Order.POST).equals(TreeTraversals.postorder(root)), "recursive postorder");
      check(TreeTraversals.levelOrder(root).equals(List.of(2, 1, 3)), "level order");
      check(TreeTraversals.levelOrderRecursive(root).equals(TreeTraversals.levelOrder(root)), "recursive level order");

      var bst = new BinarySearchTree();
      for (int key : new int[]{5, 3, 8, 6, 10, 7, 7}) bst.add(key);
      bst.remove(5); bst.remove(10); bst.remove(8);
      check(bst.inorder().equals(List.of(3, 6, 7)) && bst.min().orElseThrow() == 3
          && bst.max().orElseThrow() == 7, "BST delete and duplicates");

      for (int[] order : new int[][]{{3,2,1}, {1,2,3}, {3,1,2}, {1,3,2}}) {
        var avl = new AvlTree();
        for (int key : order) avl.add(key);
        check(avl.height() == 2 && avl.contains(2), "AVL rotation");
      }
      var avl = new AvlTree();
      for (int i = 0; i < 512; i++) avl.add(i);
      for (int i = 0; i < 512; i += 2) avl.remove(i);
      check(avl.height() <= 12, "AVL height after deletions");
      for (int i = 0; i < 512; i++) check(avl.contains(i) == (i % 2 != 0), "AVL after deletions");

      var heap = new IntMinHeap(new int[]{3, 5, 1});
      heap.add(-1);
      check(heap.extractMin() == -1 && heap.peek() == 1, "heap insert and extract");
      heap.update(0, 6);
      check(heap.extractMin() == 3, "heap update");

      var graph = List.of(List.of(0, 1, 2), List.of(2), List.of(0), List.of(3));
      check(GraphSearch.bfs(graph, 0).equals(List.of(0, 1, 2)), "BFS cycle");
      check(GraphSearch.dfsRecursive(graph, 0).equals(GraphSearch.dfsIterative(graph, 0)), "DFS order");
      check(GraphSearch.dfsForest(graph).equals(List.of(0, 1, 2, 3)), "DFS forest");

      List<List<ShortestPaths.Edge>> weighted = List.of(List.of(new ShortestPaths.Edge(1, Integer.MAX_VALUE)),
          List.of(new ShortestPaths.Edge(2, Integer.MAX_VALUE)), List.of(), List.of());
      check(ShortestPaths.bfs(weighted, 0)[2] == 2, "unweighted hops");
      check(ShortestPaths.dijkstra(weighted, 0)[2] == 2L * Integer.MAX_VALUE, "long distance");
      List<List<ShortestPaths.Edge>> negative = List.of(List.of(new ShortestPaths.Edge(1, -2)), List.of());
      check(ShortestPaths.bellmanFord(negative, 0)[1] == -2, "negative edge");
      try {
        ShortestPaths.dijkstra(negative, 0);
        throw new AssertionError("Dijkstra negative edge guard");
      } catch (IllegalArgumentException expected) {}
      var cycle = List.of(List.of(new ShortestPaths.Edge(1, -2)), List.of(new ShortestPaths.Edge(0, 0)));
      try {
        ShortestPaths.bellmanFord(cycle, 0);
        throw new AssertionError("Bellman–Ford negative cycle guard");
      } catch (IllegalArgumentException expected) {}

      var edges = List.of(new SpanningForest.Edge(0, 1, 3), new SpanningForest.Edge(1, 2, 3),
          new SpanningForest.Edge(0, 2, 9), new SpanningForest.Edge(3, 4, -1));
      check(SpanningForest.prim(6, edges).total() == 5 && SpanningForest.kruskal(6, edges).total() == 5
          && SpanningForest.prim(6, edges).edges().size() == 3, "minimum spanning forest");

      var table = new ChainedIntMap(1);
      for (int i = 0; i < 128; i++) table.put(i * 17, i);
      table.put(0, -3);
      check(table.size() == 128 && table.get(0).orElseThrow() == -3, "hash replacement");
      check(table.remove(17) && !table.containsKey(17) && table.containsKey(34), "chain removal");
      var probing = new LinearProbingSet(4);
      check(probing.add(3) && probing.add(7) && probing.add(11), "wraparound");
      check(probing.remove(7) && probing.contains(11) && !probing.add(11), "search across tombstone");
      check(probing.add(15) && probing.add(19) && !probing.contains(23), "reuse tombstone and full miss");

      var suffixes = new SuffixTree("banana", '$');
      check(suffixes.contains("ana") && suffixes.contains("nan") && !suffixes.contains("anna"), "suffix tree queries");
      check(new SuffixTree("", '$').contains(""), "empty suffix tree pattern");

      var postfix = Practice47.toPostfix(new String[]{"8", "-", "6", "/", "2", "-", "1"});
      check(postfix.equals(List.of("8", "6", "2", "/", "-", "1", "-")), "infix trace");
      check(Practice47.evaluatePostfix(postfix.toArray(String[]::new)) == 4, "postfix result");
      var queue = new Practice57.QueueWithStacks<Integer>();
      queue.add(1); queue.add(2);
      check(queue.remove() == 1, "queue first transfer");
      queue.add(3);
      check(queue.remove() == 2 && queue.remove() == 3, "queue interleaved enqueue");
      var stack = new Practice57.StackWithQueues<Integer>();
      stack.push(1); stack.push(2); stack.push(3);
      check(stack.pop() == 3 && stack.pop() == 2 && stack.pop() == 1, "two-queue stack");
      check(Arrays.toString(Practice57.slidingWindowMaximum(new int[]{7, 1, 5, 3, 4}, 3))
          .replace(" ", "").equals(${expectedWindow}), "sliding window practice output");
      check(Practice1418.sameMultiset(new int[]{4, 4, 1}, new int[]{4, 1, 4}), "hash multiplicities");
      check(!Practice1418.sameMultiset(new int[]{4, 4, 1}, new int[]{4, 1, 1}), "unequal multiplicities");
      check(Practice1418.crossArrayPairSumsTo(new int[]{Integer.MAX_VALUE}, new int[]{Integer.MAX_VALUE},
          2L * Integer.MAX_VALUE), "long pair sum");
      check(Practice1515.distinctPermutations("aba").equals(List.of("aab", "aba", "baa")), "distinct permutations");
      check(Practice1515.nonemptyCombinations("aa").equals(List.of("a", "aa")), "distinct combinations");
      check(Practice1515.longestPalindromicSubstring("xabbay").equals("abba"), "even palindrome");
      check(Practice199.sourceRecurrence(3).equals(BigInteger.valueOf(40)), "DP recurrence trace");
      check(Practice199.sourceRecurrence(4).equals(BigInteger.valueOf(${expectedRecurrence})), "DP practice output");
      for (int n = 0; n < 12; n++) {
        check(Practice199.sourceRecurrence(n).equals(Practice199.sourceRecurrenceRolling(n)), "DP memo versus rolling");
      }
      check(Practice199.increasingSubsequence(new int[]{3, 1, 2, 2, 5}).equals(List.of(1, 2, 5)), "LIS reconstruction");
    }
`;
const ids = ["2.11", "3.4", "6.6", "6.11", "6.13", "7.6", "9.5", "9.7", "9.8", "10.20", "14.11", "14.12", "15.5", "15.14", "19.8"];
const practice = ["4.7", "5.7", "14.18", "15.15", "19.9"].map((id) => {
  const code: string = source.GRAND_LINE_PROBLEM_CODE[id];
  return `static class Practice${id.replace(".", "")} {\n${code.replace(/^import [^;]+;\s*$/gm, "")}\n}`;
});
const java = ["import java.util.*;", "import java.util.stream.IntStream;", "import java.math.*;", "class CurriculumAudit {",
  ...ids.map(snippet), ...practice, cases, "}"].join("\n");
const temporary = mkdtempSync(join(tmpdir(), "curriculum-audit-"));
try {
  const file = join(temporary, "CurriculumAudit.java");
  writeFileSync(file, java);
  execFileSync("javac", ["-encoding", "UTF-8", "-d", temporary, file], { stdio: "inherit", timeout: 30_000 });
  execFileSync("java", ["-cp", temporary, "CurriculumAudit"], { stdio: "inherit", timeout: 30_000 });
  const unevenSplit = getLessonJavaExample("1.25");
  assert(unevenSplit);
  const labFile = join(temporary, "LessonLab.java");
  writeFileSync(labFile, unevenSplit.source);
  const output = execFileSync("java", [labFile], { encoding: "utf8", timeout: 30_000 }).trim();
  assert.deepEqual(output.split(/\r?\n/), [
    "Depth 0: [64], total=64",
    "Depth 1: [16, 48], total=64",
    "Depth 2: [4, 12, 12, 36], total=64",
  ]);
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
console.log("Executed the corrected Arrays and LCS examples, the three P0 examples, ten core algorithm examples, examples from five practice sets, and the unequal-split Java Lab.");
