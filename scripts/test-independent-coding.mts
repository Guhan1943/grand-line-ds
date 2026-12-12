import assert from "node:assert/strict";
import { independentCodingChecks } from "../src/features/challenges/independent-checks";
import { independentJudgeCases } from "../src/features/challenges/independent-judge-cases";
import { getChallengeGuidance } from "../src/features/challenges/guidance";
import { gradeChallenge, runPublicChallengeExample } from "../src/features/challenges/judge";

const programs: Record<string, { body: string; methods?: string }> = {
  "subset-sum-count": {
    body: `int n = in.nextInt(), target = in.nextInt();
    int[] numbers = new int[n];
    for (int i = 0; i < n; i++) numbers[i] = in.nextInt();
    System.out.println(count(numbers, 0, target));`,
    methods: `static int count(int[] numbers, int index, int remaining) {
        if (remaining < 0) return 0;
        if (index == numbers.length) return remaining == 0 ? 1 : 0;
        return count(numbers, index + 1, remaining) + count(numbers, index + 1, remaining - numbers[index]);
    }`,
  },
  "linked-list-remove-from-end": {
    body: `int n = in.nextInt(), k = in.nextInt();
    Node dummy = new Node(0), tail = dummy;
    for (int i = 0; i < n; i++) {
        tail.next = new Node(in.nextInt());
        tail = tail.next;
    }
    Node lead = dummy, previous = dummy;
    for (int i = 0; i < k; i++) lead = lead.next;
    while (lead.next != null) { lead = lead.next; previous = previous.next; }
    previous.next = previous.next.next;
    StringJoiner output = new StringJoiner(" ");
    for (Node node = dummy.next; node != null; node = node.next) output.add(String.valueOf(node.key));
    System.out.println(output.length() == 0 ? "EMPTY" : output.toString());`,
    methods: `static class Node {
        final int key;
        Node next;
        Node(int key) { this.key = key; }
    }`,
  },
  "bounded-fifo": {
    body: `int capacity = in.nextInt(), q = in.nextInt();
    int[] queue = new int[capacity];
    int front = 0, size = 0;
    for (int i = 0; i < q; i++) {
        String command = in.next();
        if (command.equals("+")) {
            int value = in.nextInt();
            if (size == capacity) System.out.println("FULL");
            else { queue[(front + size) % capacity] = value; size++; }
        } else if (size == 0) {
            System.out.println("EMPTY");
        } else {
            System.out.println(queue[front]);
            if (command.equals("-")) { front = (front + 1) % capacity; size--; }
        }
    }`,
  },
  "bst-delete-preorder": {
    body: `int n = in.nextInt(), q = in.nextInt();
    Node root = null;
    for (int i = 0; i < n; i++) root = insert(root, in.nextInt());
    for (int i = 0; i < q; i++) root = delete(root, in.nextInt());
    StringJoiner output = new StringJoiner(" ");
    preorder(root, output);
    System.out.println(output.length() == 0 ? "EMPTY" : output.toString());`,
    methods: `static class Node {
        int key; Node left, right;
        Node(int key) { this.key = key; }
    }
    static Node insert(Node root, int key) {
        if (root == null) return new Node(key);
        if (key < root.key) root.left = insert(root.left, key);
        if (key > root.key) root.right = insert(root.right, key);
        return root;
    }
    static Node delete(Node root, int key) {
        if (root == null) return null;
        if (key < root.key) root.left = delete(root.left, key);
        else if (key > root.key) root.right = delete(root.right, key);
        else {
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;
            Node successor = root.right;
            while (successor.left != null) successor = successor.left;
            root.key = successor.key;
            root.right = delete(root.right, successor.key);
        }
        return root;
    }
    static void preorder(Node root, StringJoiner output) {
        if (root == null) return;
        output.add(String.valueOf(root.key));
        preorder(root.left, output);
        preorder(root.right, output);
    }`,
  },
  "heap-kth-largest": {
    body: `int n = in.nextInt(), k = in.nextInt();
    PriorityQueue<Integer> largest = new PriorityQueue<>();
    for (int i = 0; i < n; i++) {
        int value = in.nextInt();
        if (largest.size() < k) largest.add(value);
        else if (value > largest.element()) { largest.remove(); largest.add(value); }
    }
    System.out.println(largest.element());`,
  },
  "connectivity-stream": {
    body: `int n = in.nextInt(), q = in.nextInt();
    DisjointSet components = new DisjointSet(n);
    for (int i = 0; i < q; i++) {
        String command = in.next();
        int a = in.nextInt(), b = in.nextInt();
        if (command.equals("U")) components.join(a, b);
        else System.out.println(components.find(a) == components.find(b) ? 1 : 0);
    }`,
  },
  "weighted-shortest-route": {
    body: `int n = in.nextInt(), m = in.nextInt(), start = in.nextInt(), finish = in.nextInt();
    List<List<Arc>> adjacency = new ArrayList<>();
    for (int i = 0; i < n; i++) adjacency.add(new ArrayList<>());
    for (int i = 0; i < m; i++) adjacency.get(in.nextInt()).add(new Arc(in.nextInt(), in.nextLong()));
    long[] distance = new long[n];
    Arrays.fill(distance, Long.MAX_VALUE);
    distance[start] = 0;
    PriorityQueue<Arc> queue = new PriorityQueue<>(Comparator.comparingLong(Arc::weight));
    queue.add(new Arc(start, 0));
    while (!queue.isEmpty()) {
        Arc current = queue.remove();
        if (current.weight() != distance[current.to()]) continue;
        for (Arc edge : adjacency.get(current.to())) {
            long candidate = current.weight() + edge.weight();
            if (candidate < distance[edge.to()]) {
                distance[edge.to()] = candidate;
                queue.add(new Arc(edge.to(), candidate));
            }
        }
    }
    System.out.println(distance[finish] == Long.MAX_VALUE ? -1 : distance[finish]);`,
    methods: "record Arc(int to, long weight) {}",
  },
  "minimum-forest-cost": {
    body: `int n = in.nextInt(), m = in.nextInt();
    Edge[] edges = new Edge[m];
    for (int i = 0; i < m; i++) edges[i] = new Edge(in.nextInt(), in.nextInt(), in.nextLong());
    Arrays.sort(edges, Comparator.comparingLong(Edge::weight));
    DisjointSet components = new DisjointSet(n);
    long total = 0;
    for (Edge edge : edges) if (components.join(edge.a(), edge.b())) total += edge.weight();
    System.out.println(total);`,
    methods: "record Edge(int a, int b, long weight) {}",
  },
  "probing-tombstone-queries": {
    body: `int capacity = in.nextInt(), q = in.nextInt();
    int[] values = new int[capacity], states = new int[capacity];
    for (int i = 0; i < q; i++) {
        String command = in.next();
        int key = in.nextInt(), firstDeleted = -1, found = -1, empty = -1;
        int home = Math.floorMod(key, capacity);
        for (int offset = 0; offset < capacity; offset++) {
            int slot = (home + offset) % capacity;
            if (states[slot] == 0) { empty = slot; break; }
            if (states[slot] == 1 && values[slot] == key) { found = slot; break; }
            if (states[slot] == 2 && firstDeleted < 0) firstDeleted = slot;
        }
        if (command.equals("Q")) System.out.println(found);
        if (command.equals("D") && found >= 0) states[found] = 2;
        if (command.equals("A") && found < 0) {
            int location = firstDeleted >= 0 ? firstDeleted : empty;
            if (location >= 0) { values[location] = key; states[location] = 1; }
        }
    }`,
  },
  "count-overlapping-pattern": {
    body: `String text = in.next(), pattern = in.next();
    int[] prefix = new int[pattern.length()];
    for (int i = 1, matched = 0; i < pattern.length(); i++) {
        while (matched > 0 && pattern.charAt(i) != pattern.charAt(matched)) matched = prefix[matched - 1];
        if (pattern.charAt(i) == pattern.charAt(matched)) matched++;
        prefix[i] = matched;
    }
    int count = 0;
    for (int i = 0, matched = 0; i < text.length(); i++) {
        while (matched > 0 && text.charAt(i) != pattern.charAt(matched)) matched = prefix[matched - 1];
        if (text.charAt(i) == pattern.charAt(matched)) matched++;
        if (matched == pattern.length()) { count++; matched = prefix[matched - 1]; }
    }
    System.out.println(count);`,
  },
  "maximum-compatible-meetings": {
    body: `int n = in.nextInt();
    int[][] intervals = new int[n][2];
    for (int i = 0; i < n; i++) { intervals[i][0] = in.nextInt(); intervals[i][1] = in.nextInt(); }
    Arrays.sort(intervals, Comparator.comparingInt(interval -> interval[1]));
    int last = Integer.MIN_VALUE, count = 0;
    for (int[] interval : intervals) if (interval[0] >= last) { last = interval[1]; count++; }
    System.out.println(count);`,
  },
  "knapsack-once": {
    body: `int n = in.nextInt(), capacity = in.nextInt();
    int[] best = new int[capacity + 1];
    for (int i = 0; i < n; i++) {
        int weight = in.nextInt(), value = in.nextInt();
        for (int c = capacity; c >= weight; c--) best[c] = Math.max(best[c], best[c - weight] + value);
    }
    System.out.println(best[capacity]);`,
  },
};
const disjointSet = `static class DisjointSet {
    final int[] parent, size;
    DisjointSet(int n) {
        parent = new int[n]; size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    }
    int find(int vertex) {
        if (vertex != parent[vertex]) parent[vertex] = find(parent[vertex]);
        return parent[vertex];
    }
    boolean join(int a, int b) {
        int root = find(a), other = find(b);
        if (root == other) return false;
        if (size[root] < size[other]) { int swap = root; root = other; other = swap; }
        parent[other] = root;
        size[root] += size[other];
        return true;
    }
}`;

assert.equal(independentCodingChecks.length, 12);
assert.deepEqual(new Set(Object.keys(programs)), new Set(independentCodingChecks.map(({ id }) => id)));
for (const check of independentCodingChecks) {
  const reference = { challengeId: check.id, revision: check.revision };
  assert.equal(getChallengeGuidance(reference), undefined, check.id + " must not disclose guidance");
  const fixtures = independentJudgeCases[check.id + ":" + check.revision];
  assert(fixtures?.length >= 3, check.id);
  assert(fixtures.every(([input]) => !check.examples.some((example) => example.input === input.trimEnd())), check.id);
  if (process.argv.includes("--catalog-only")) continue;
  const { body, methods = "" } = programs[check.id];
  const helper = ["connectivity-stream", "minimum-forest-cost"].includes(check.id) ? disjointSet : "";
  const source = `import java.util.*; class Main {
    public static void main(String[] args) { Scanner in = new Scanner(System.in); ${body} }
    ${methods} ${helper}
  }`;
  const signal = new AbortController().signal;
  for (const [index, sample] of check.examples.entries()) {
    const example = await runPublicChallengeExample("independent-fixture", reference, source, index, signal);
    assert.equal(example.outcome, "ran");
    if (example.outcome !== "ran") throw new Error("Example could not run");
    assert.equal(example.status, "ACCEPTED", `${check.id}: expected ${sample.output}, received ${example.output}`);
  }
  assert.equal(await gradeChallenge(reference, source, signal), "ACCEPTED", check.id);
  console.log("Independent check passed " + check.id);
}
console.log("Independent coding checks verified: " + independentCodingChecks.length);
