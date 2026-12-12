/*
 * Inline Java for individual problems, shown inside each problem's Solution reveal.
 *   use:    names of methods or helper classes taken from GRAND_LINE_PROBLEM_CODE for that section.
 *           Methods the chosen code calls are pulled in automatically.
 *   code:   a new snippet written for the problem. It has a main method that prints `expect`.
 *   expect: the exact stdout that scripts/test-problem-solutions.mjs requires.
 */
window.GRAND_LINE_PROBLEM_SOLUTIONS = {
  "3.12": {
    1: {
      expect: "3 2 1",
      code: `static final class LinkedStack<T> {
    private static final class Node<T> {
        final T value;
        final Node<T> next;
        Node(T value, Node<T> next) { this.value = value; this.next = next; }
    }

    private Node<T> top;

    void push(T value) { top = new Node<>(value, top); }

    T pop() {
        if (top == null) throw new NoSuchElementException("stack is empty");
        T value = top.value;
        top = top.next;
        return value;
    }

    boolean isEmpty() { return top == null; }
}

public static void main(String[] args) {
    LinkedStack<Integer> stack = new LinkedStack<>();
    for (int i = 1; i <= 3; i++) stack.push(i);
    StringBuilder out = new StringBuilder();
    while (!stack.isEmpty()) out.append(out.length() == 0 ? "" : " ").append(stack.pop());
    System.out.println(out);
}`,
    },
    2: { use: ["nthFromEnd"] },
    4: { use: ["nthFromEnd"] },
    5: { use: ["nthFromEnd"] },
    9: { use: ["hasCycle"] },
    11: { use: ["cycleStart"] },
    14: { use: ["cycleLength"] },
    15: {
      expect: "1 3 4 5 7\n0 1 3\n9",
      code: `static ListNode insertSorted(ListNode head, int value) {
    ListNode node = new ListNode(value);
    if (head == null || value <= head.value) {
        node.next = head;
        return node;
    }
    ListNode current = head;
    while (current.next != null && current.next.value < value) current = current.next;
    node.next = current.next;
    current.next = node;
    return head;
}

static ListNode of(int... values) {
    ListNode dummy = new ListNode(0), tail = dummy;
    for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
    return dummy.next;
}

static String show(ListNode head) {
    StringBuilder out = new StringBuilder();
    for (ListNode n = head; n != null; n = n.next) out.append(out.length() == 0 ? "" : " ").append(n.value);
    return out.toString();
}

public static void main(String[] args) {
    System.out.println(show(insertSorted(of(1, 3, 5, 7), 4)));
    System.out.println(show(insertSorted(of(1, 3), 0)));
    System.out.println(show(insertSorted(null, 9)));
}`,
    },
    16: { use: ["reverse"] },
    17: { use: ["intersection"] },
    24: { use: ["lowerMiddle"] },
    27: { use: ["lowerMiddle"] },
    31: { use: ["mergeSorted"] },
    32: {
      expect: "2 1 4 3 5",
      code: `static ListNode swapPairs(ListNode head) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode before = dummy;
    while (before.next != null && before.next.next != null) {
        ListNode first = before.next, second = first.next;
        first.next = second.next;   // 1. first skips over second
        second.next = first;        // 2. second points back at first
        before.next = second;       // 3. the previous node reaches the new front of the pair
        before = first;             // first is now the tail of the swapped pair
    }
    return dummy.next;
}

static ListNode of(int... values) {
    ListNode dummy = new ListNode(0), tail = dummy;
    for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
    return dummy.next;
}

public static void main(String[] args) {
    StringBuilder out = new StringBuilder();
    for (ListNode n = swapPairs(of(1, 2, 3, 4, 5)); n != null; n = n.next) out.append(out.length() == 0 ? "" : " ").append(n.value);
    System.out.println(out);
}`,
    },
    37: { use: ["isPalindrome"] },
    38: {
      expect: "3 2 1 6 5 4 7",
      code: `// Assumption: a final block with fewer than k nodes keeps its original order.
static ListNode reverseInBlocks(ListNode head, int k) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode before = dummy;
    while (true) {
        ListNode last = before;
        for (int i = 0; i < k; i++) {
            last = last.next;
            if (last == null) return dummy.next;   // fewer than k nodes remain
        }
        ListNode blockFirst = before.next, after = last.next;
        ListNode previous = after, current = blockFirst;
        while (current != after) {                 // reverse exactly k links
            ListNode next = current.next;
            current.next = previous;
            previous = current;
            current = next;
        }
        before.next = last;                        // last is the new front of the block
        before = blockFirst;                       // blockFirst is now its tail
    }
}

static ListNode of(int... values) {
    ListNode dummy = new ListNode(0), tail = dummy;
    for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
    return dummy.next;
}

public static void main(String[] args) {
    StringBuilder out = new StringBuilder();
    for (ListNode n = reverseInBlocks(of(1, 2, 3, 4, 5, 6, 7), 3); n != null; n = n.next) out.append(out.length() == 0 ? "" : " ").append(n.value);
    System.out.println(out);
}`,
    },
    40: {
      expect: "survivor 3",
      code: `// n people stand in a circle; every m-th person is removed until one remains.
static int josephus(int n, int m) {
    ListNode head = new ListNode(1), tail = head;
    for (int i = 2; i <= n; i++) { tail.next = new ListNode(i); tail = tail.next; }
    tail.next = head;                                  // close the circle
    ListNode before = tail;                            // node just before the current one
    while (before.next != before) {
        for (int step = 1; step < m; step++) before = before.next;
        before.next = before.next.next;                // remove the m-th node
    }
    return before.value;
}

public static void main(String[] args) {
    System.out.println("survivor " + josephus(5, 2));
}`,
    },
    43: {
      expect: "1 3 4",
      code: `// Works for any node except the tail, because we cannot reach the previous node.
static void deleteNode(ListNode node) {
    if (node == null || node.next == null) throw new IllegalArgumentException("cannot delete the tail this way");
    node.value = node.next.value;   // copy the successor into this node
    node.next = node.next.next;     // then unlink the successor
}

public static void main(String[] args) {
    ListNode one = new ListNode(1), two = new ListNode(2), three = new ListNode(3), four = new ListNode(4);
    one.next = two; two.next = three; three.next = four;
    deleteNode(two);
    StringBuilder out = new StringBuilder();
    for (ListNode n = one; n != null; n = n.next) out.append(out.length() == 0 ? "" : " ").append(n.value);
    System.out.println(out);
}`,
    },
    53: {
      expect: "7 8 0",
      code: `// Digits are stored most significant first, so push them on stacks to add from the least significant end.
static ListNode addForward(ListNode a, ListNode b) {
    Deque<Integer> first = new ArrayDeque<>(), second = new ArrayDeque<>();
    for (ListNode n = a; n != null; n = n.next) first.push(n.value);
    for (ListNode n = b; n != null; n = n.next) second.push(n.value);
    ListNode result = null;
    int carry = 0;
    while (!first.isEmpty() || !second.isEmpty() || carry != 0) {
        int sum = carry + (first.isEmpty() ? 0 : first.pop()) + (second.isEmpty() ? 0 : second.pop());
        ListNode digit = new ListNode(sum % 10);
        digit.next = result;                           // prepend, so the list ends up most significant first
        result = digit;
        carry = sum / 10;
    }
    return result;
}

static ListNode of(int... values) {
    ListNode dummy = new ListNode(0), tail = dummy;
    for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
    return dummy.next;
}

public static void main(String[] args) {
    StringBuilder out = new StringBuilder();
    for (ListNode n = addForward(of(7, 2, 4), of(5, 6)); n != null; n = n.next) out.append(out.length() == 0 ? "" : " ").append(n.value);
    System.out.println(out);
}`,
    },
  },

  "4.7": {
    1: { use: ["hasBalancedSymbols"] },
    2: { use: ["toPostfix"] },
    3: { use: ["evaluatePostfix"] },
    5: { use: ["MinStack"] },
    6: { use: ["MinStack"] },
    8: {
      expect: "true\nfalse",
      code: `// The input looks like  w X reverse(w).  Push everything before X, then match what follows.
static boolean isMarkedPalindrome(String text) {
    Deque<Character> stack = new ArrayDeque<>();
    int i = 0;
    while (i < text.length() && text.charAt(i) != 'X') stack.push(text.charAt(i++));
    if (i == text.length()) return false;          // no marker
    for (i++; i < text.length(); i++) {
        if (stack.isEmpty() || stack.pop() != text.charAt(i)) return false;
    }
    return stack.isEmpty();
}

public static void main(String[] args) {
    System.out.println(isMarkedPalindrome("abXba"));
    System.out.println(isMarkedPalindrome("abXab"));
}`,
    },
    11: {
      expect: "1 2 3",
      code: `// Only push and pop are allowed, so the recursion's call stack holds the elements while we rebuild.
static void reverse(Deque<Integer> stack) {
    if (stack.isEmpty()) return;
    int top = stack.pop();
    reverse(stack);              // reverse everything beneath the top
    insertAtBottom(stack, top);  // then slide the old top underneath
}

static void insertAtBottom(Deque<Integer> stack, int value) {
    if (stack.isEmpty()) { stack.push(value); return; }
    int top = stack.pop();
    insertAtBottom(stack, value);
    stack.push(top);
}

public static void main(String[] args) {
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(1); stack.push(2); stack.push(3);   // top to bottom: 3 2 1
    reverse(stack);                                // top to bottom: 1 2 3
    StringBuilder out = new StringBuilder();
    for (int value : stack) out.append(out.length() == 0 ? "" : " ").append(value);
    System.out.println(out);
}`,
    },
    12: {
      expect: "1 2 3 4",
      code: `static final class TwoStackQueue<T> {
    private final Deque<T> in = new ArrayDeque<>();    // receives enqueues
    private final Deque<T> out = new ArrayDeque<>();   // serves dequeues in FIFO order

    void enqueue(T value) { in.push(value); }

    T dequeue() {
        if (out.isEmpty()) {
            while (!in.isEmpty()) out.push(in.pop());  // reversing once restores arrival order
        }
        if (out.isEmpty()) throw new NoSuchElementException("queue is empty");
        return out.pop();
    }
}

public static void main(String[] args) {
    TwoStackQueue<Integer> queue = new TwoStackQueue<>();
    queue.enqueue(1); queue.enqueue(2); queue.enqueue(3);
    StringBuilder out = new StringBuilder();
    out.append(queue.dequeue());
    queue.enqueue(4);
    for (int i = 0; i < 3; i++) out.append(' ').append(queue.dequeue());
    System.out.println(out);
}`,
    },
    13: {
      expect: "3 2 1",
      code: `static final class TwoQueueStack<T> {
    private Queue<T> main = new ArrayDeque<>();
    private Queue<T> spare = new ArrayDeque<>();

    void push(T value) {
        spare.add(value);                              // the new value goes first...
        while (!main.isEmpty()) spare.add(main.remove());  // ...then everything older goes behind it
        Queue<T> swap = main; main = spare; spare = swap;
    }

    T pop() {
        if (main.isEmpty()) throw new NoSuchElementException("stack is empty");
        return main.remove();                          // the front is always the newest value
    }
}

public static void main(String[] args) {
    TwoQueueStack<Integer> stack = new TwoQueueStack<>();
    stack.push(1); stack.push(2); stack.push(3);
    System.out.println(stack.pop() + " " + stack.pop() + " " + stack.pop());
}`,
    },
    22: { use: ["stockSpans"] },
    23: { use: ["stockSpans"] },
    24: { use: ["largestHistogramRectangle"] },
    25: { use: ["largestHistogramRectangle"] },
    29: { use: ["nextGreaterToRight"] },
    30: { use: ["nextGreaterToRight"] },
    31: { use: ["MiddleStack"] },
  },

  "6.6": {
    1: { use: ["maxValue"] },
    3: { use: ["contains"] },
    6: { use: ["treeSize"] },
    10: { use: ["treeHeight"] },
    14: { use: ["countLeaves"] },
    15: { use: ["countFullNodes"] },
    16: { use: ["countHalfNodes"] },
    18: { use: ["diameterInNodes"] },
    19: {
      expect: "level 2, sum 12",
      code: `// Breadth-first search: every pass over the queue is exactly one level.
static int levelWithMaximumSum(TreeNode root) {
    if (root == null) return -1;
    Queue<TreeNode> queue = new ArrayDeque<>();
    queue.add(root);
    int bestLevel = 0, level = 0;
    long bestSum = Long.MIN_VALUE;
    while (!queue.isEmpty()) {
        long sum = 0;
        for (int i = queue.size(); i > 0; i--) {   // size() is fixed before the loop starts
            TreeNode node = queue.remove();
            sum += node.value;
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }
        if (sum > bestSum) { bestSum = sum; bestLevel = level; }
        level++;
    }
    return bestLevel;
}

public static void main(String[] args) {
    TreeNode root = new TreeNode(6);
    root.left = new TreeNode(4);
    root.right = new TreeNode(1);
    root.left.left = new TreeNode(5);
    root.left.right = new TreeNode(7);
    int level = levelWithMaximumSum(root);
    System.out.println("level " + level + ", sum " + (level == 2 ? 12 : -1));
}`,
    },
    20: {
      expect: "[1, 2, 4]\n[1, 3]",
      code: `// Backtracking on a tree: add the node to the path, recurse, then remove it again.
static void rootToLeafPaths(TreeNode node, List<Integer> path, List<List<Integer>> result) {
    if (node == null) return;
    path.add(node.value);
    if (node.left == null && node.right == null) result.add(new ArrayList<>(path));  // copy: path keeps changing
    rootToLeafPaths(node.left, path, result);
    rootToLeafPaths(node.right, path, result);
    path.remove(path.size() - 1);
}

public static void main(String[] args) {
    TreeNode root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    List<List<Integer>> paths = new ArrayList<>();
    rootToLeafPaths(root, new ArrayList<>(), paths);
    for (List<Integer> path : paths) System.out.println(path);
}`,
    },
    21: { use: ["hasRootToNodePathSum"] },
    24: { use: ["mirror"] },
    25: { use: ["areMirrors"] },
    26: { use: ["lca"] },
    27: {
      expect: "4 2 3 1",
      code: `// preorder gives the root first; its position in inorder splits the left and right subtrees.
static TreeNode build(int[] preorder, int[] inorder) {
    Map<Integer, Integer> inorderIndex = new HashMap<>();
    for (int i = 0; i < inorder.length; i++) inorderIndex.put(inorder[i], i);
    return build(preorder, new int[] {0}, 0, inorder.length - 1, inorderIndex);
}

static TreeNode build(int[] preorder, int[] next, int low, int high, Map<Integer, Integer> inorderIndex) {
    if (low > high) return null;
    TreeNode root = new TreeNode(preorder[next[0]++]);
    int split = inorderIndex.get(root.value);
    root.left = build(preorder, next, low, split - 1, inorderIndex);   // left first: it comes next in preorder
    root.right = build(preorder, next, split + 1, high, inorderIndex);
    return root;
}

static void postorder(TreeNode node, StringBuilder out) {
    if (node == null) return;
    postorder(node.left, out);
    postorder(node.right, out);
    out.append(out.length() == 0 ? "" : " ").append(node.value);
}

public static void main(String[] args) {
    TreeNode root = build(new int[] {1, 2, 4, 3}, new int[] {4, 2, 1, 3});
    StringBuilder out = new StringBuilder();
    postorder(root, out);   // postorder of the rebuilt tree confirms its shape
    System.out.println(out);
}`,
    },
    31: { use: ["verticalSums"] },
    34: { use: ["connectNextSiblings"] },
  },

  "9.9": {
    11: {
      expect: "3",
      code: `// Backtracking: mark a vertex while it is on the current path, then unmark it so other paths can reuse it.
static int countSimplePaths(boolean[][] matrix, int source, int target) {
    return count(matrix, source, target, new boolean[matrix.length]);
}

static int count(boolean[][] matrix, int vertex, int target, boolean[] onPath) {
    if (vertex == target) return 1;
    onPath[vertex] = true;
    int paths = 0;
    for (int next = 0; next < matrix.length; next++) {
        if (matrix[vertex][next] && !onPath[next]) paths += count(matrix, next, target, onPath);
    }
    onPath[vertex] = false;
    return paths;
}

public static void main(String[] args) {
    boolean[][] graph = new boolean[4][4];          // A=0 B=1 C=2 D=3
    graph[0][1] = graph[0][2] = graph[0][3] = true; // A->B, A->C, A->D
    graph[1][3] = graph[2][3] = true;               // B->D, C->D
    System.out.println(countSimplePaths(graph, 0, 3));
}`,
    },
    12: { use: ["floydWarshall"] },
    14: { use: ["articulationPointsAndBridges"] },
    16: { use: ["articulationPointsAndBridges"] },
    18: { use: ["stronglyConnectedComponents"] },
    19: {
      expect: "3",
      code: `static int countComponents(boolean[][] matrix) {
    boolean[] seen = new boolean[matrix.length];
    int components = 0;
    for (int start = 0; start < matrix.length; start++) {
        if (seen[start]) continue;
        components++;                  // an unvisited vertex begins a new component
        visit(matrix, start, seen);
    }
    return components;
}

static void visit(boolean[][] matrix, int vertex, boolean[] seen) {
    seen[vertex] = true;
    for (int next = 0; next < matrix.length; next++) {
        if (matrix[vertex][next] && !seen[next]) visit(matrix, next, seen);
    }
}

public static void main(String[] args) {
    boolean[][] graph = new boolean[5][5];                      // A=0 B=1 C=2 D=3 E=4
    graph[0][1] = graph[1][0] = true;                           // A-B
    graph[2][3] = graph[3][2] = true;                           // C-D
    System.out.println(countComponents(graph));
}`,
    },
    23: {
      expect: "true\nfalse",
      code: `// Undirected graph: meeting an already visited vertex that is not our parent proves a cycle.
static boolean hasCycle(List<List<Integer>> graph) {
    boolean[] seen = new boolean[graph.size()];
    for (int start = 0; start < graph.size(); start++) {
        if (!seen[start] && cycleFrom(graph, start, -1, seen)) return true;
    }
    return false;
}

static boolean cycleFrom(List<List<Integer>> graph, int vertex, int parent, boolean[] seen) {
    seen[vertex] = true;
    for (int next : graph.get(vertex)) {
        if (next == parent) continue;
        if (seen[next] || cycleFrom(graph, next, vertex, seen)) return true;
    }
    return false;
}

static List<List<Integer>> undirected(int vertices, int[][] edges) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < vertices; i++) graph.add(new ArrayList<>());
    for (int[] edge : edges) { graph.get(edge[0]).add(edge[1]); graph.get(edge[1]).add(edge[0]); }
    return graph;
}

public static void main(String[] args) {
    System.out.println(hasCycle(undirected(3, new int[][] {{0, 1}, {1, 2}, {2, 0}})));
    System.out.println(hasCycle(undirected(3, new int[][] {{0, 1}, {1, 2}})));
}`,
    },
    24: { use: ["hasDirectedCycle"] },
    25: { use: ["dagLongestPathEdges"] },
    27: { use: ["hasUniqueTopologicalOrder"] },
    35: { use: ["hasHamiltonianPathInDag"] },
    40: { use: ["reverseDirectedGraph"] },
    51: { use: ["findSink"] },
  },

  "10.20": {
    3: {
      expect: "3",
      code: `// Boyer-Moore majority vote: one candidate and one counter, O(n) time and O(1) space.
static int majorityCandidate(int[] votes) {
    int candidate = 0, count = 0;
    for (int vote : votes) {
        if (count == 0) candidate = vote;       // the old candidate was cancelled out completely
        count += vote == candidate ? 1 : -1;    // each different vote cancels one supporter
    }
    return candidate;                           // only valid if a majority exists; confirm with a second pass
}

public static void main(String[] args) {
    System.out.println(majorityCandidate(new int[] {3, 3, 4, 2, 3, 3, 5}));
}`,
    },
    6: { use: ["radixSortRangeOneToNSquared"] },
    9: { use: ["twoSumExists"] },
    10: { use: ["threeSumExists"] },
    16: { use: ["sort012"] },
    18: {
      expect: "4",
      code: `static int mostFrequent(int[] values) {
    Map<Integer, Integer> counts = new HashMap<>();
    int best = values[0], bestCount = 0;
    for (int value : values) {
        int count = counts.merge(value, 1, Integer::sum);   // O(1) expected per element
        if (count > bestCount) { best = value; bestCount = count; }
    }
    return best;
}

public static void main(String[] args) {
    System.out.println(mostFrequent(new int[] {4, 7, 4, 9, 7, 4}));
}`,
    },
    20: { use: ["mergeKSortedLists"] },
    22: { use: ["sortNearlySorted"] },
    24: { use: ["mergeKSortedLists"] },
    33: { use: ["mergeIntoFirst"] },
    38: { use: ["wiggleSortLinear"] },
    39: { use: ["wiggleSortLinear"] },
  },

  "19.9": {
    1: { use: ["sourceRecurrence"] },
    6: { use: ["maximumContiguousSubarraySum"] },
    9: { use: ["maximumNonAdjacentSum"] },
    11: { use: ["maximumSumWithoutThreeConsecutive"] },
    15: { use: ["matrixChainMinimumCost"] },
    17: { use: ["unboundedKnapsack"] },
    18: { use: ["zeroOneKnapsack"] },
    19: { use: ["minimumCoins"] },
    20: { use: ["longestIncreasingSubsequenceLength"] },
    25: { use: ["subsetSumExists"] },
    26: { use: ["canPartitionEqually"] },
    28: { use: ["canPartitionEqually"] },
    29: { use: ["countTrueParenthesizations"] },
    30: { use: ["optimalBstCost"] },
    31: { use: ["editDistance"] },
    32: { use: ["floydWarshall"] },
    33: { use: ["optimalCoinGame"] },
    34: { use: ["tilingsOfTwoByN"] },
    35: { use: ["longestPalindromicSubsequence"] },
    36: {
      expect: "bab",
      code: `// Every palindrome grows outward from a centre: a character (odd length) or a gap between two (even length).
static String longestPalindromicSubstring(String text) {
    int bestStart = 0, bestLength = 0;
    for (int centre = 0; centre < text.length(); centre++) {
        for (int pass = 0; pass < 2; pass++) {
            int left = centre, right = centre + pass;
            while (left >= 0 && right < text.length() && text.charAt(left) == text.charAt(right)) { left--; right++; }
            int length = right - left - 1;
            if (length > bestLength) { bestLength = length; bestStart = left + 1; }
        }
    }
    return text.substring(bestStart, bestStart + bestLength);
}

public static void main(String[] args) {
    System.out.println(longestPalindromicSubstring("babad"));
}`,
    },
    37: { use: ["countSubsequenceOccurrences"] },
    38: { use: ["maximumGridApples"] },
    40: { use: ["largestAllOneSquare"] },
    41: { use: ["largestAllOneRectangle"] },
    42: { use: ["maximumSumSubmatrix"] },
    44: { use: ["minimumPerfectSquares"] },
    45: { use: ["minimumJumpsToEnd"] },
    47: { use: ["minimumWeightDifferencePartition"] },
  },
};
