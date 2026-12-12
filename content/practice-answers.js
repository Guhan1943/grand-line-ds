/*
 * Model answers for the "Try it" and "Practice" prompts inside lessons.
 *   try:       shown after the lesson's "Try it." paragraph.
 *   practice:  shown at the end of the lesson's numbered "Practice" section.
 * Values are HTML. The exporter fails if a prompt that an answer belongs to is missing, so
 * an answer can never drift away from its question. Numeric traces here are checked by
 * scripts/test-practice-answers.mjs.
 */
window.GRAND_LINE_PRACTICE_ANSWERS = {
  "1.1": {
    try: "<code>int temp = a; a = b; b = temp;</code> keeps the old <code>a</code> in <code>temp</code>. With <code>a = b; b = a;</code> the first line overwrites <code>a</code>, so both variables hold the old <code>b</code> and the original <code>a</code> is lost.",
    practice: "<code>int a = 2; int b = 5;</code> gives a: int = 2 and b: int = 5. <code>b = a + b;</code> reads 2 and 5 and stores 7, so b: int = 7 and a is unchanged. <code>a = 10;</code> stores 10 without reading anything, so the final state is a = 10, b = 7. Name and type never change; only the stored value does.",
  },
  "1.2": {
    try: "For threshold 7 the method checks index 0 (4 is below 7) and index 1 (7 is at least 7), then returns 1. For threshold 10 it checks indices 0, 1 and 2, finds nothing at least 10, and returns −1.",
    practice: "<code>-7/2</code> is integer division, which truncates toward zero, so it is −3. <code>-7/2.0</code> is floating-point division, so it is −3.5. <code>int x = 3.5;</code> does not compile because it would lose information; <code>(int) 3.5</code> compiles and truncates to 3.",
  },
  "1.3": {
    practice: "Frequent reads by position: an array or <code>ArrayList</code>, because indexing is O(1). Frequent insertions after a node you already hold: a linked list, because relinking is O(1) while an array must shift O(n) elements. The caveat is the reverse cost: a linked list needs O(n) to reach position <em>i</em>.",
  },
  "1.4": {
    try: "One test through the <code>StackADT</code> interface runs against both implementations: a new stack is empty; after push 1 and push 2, peek returns 2 and the size is unchanged; pop returns 2, then 1; the stack is empty again; and pop on an empty stack follows the documented behavior (for example, throws).",
    practice: "Example ADT: a Counter with <code>increment()</code> and <code>value()</code>. Contract: a new Counter has value 0; <code>increment()</code> raises the value by exactly 1; <code>value()</code> returns the current count and changes nothing. Nothing mentions an array or a node, so any representation that keeps these promises is valid.",
  },
  "1.5": {
    try: "Contract: an empty input throws <code>IllegalArgumentException</code> (or returns an empty <code>OptionalInt</code>). Starting from the first element is required because starting from 0 would return 0 for <code>{-7, -3}</code>, which is not in the array.",
    practice: "Precondition: the array is non-empty. Output: the largest value. Steps: set <code>best = a[0]</code>; for each later index <code>i</code>, if <code>a[i] &gt; best</code> set <code>best = a[i]</code>; return <code>best</code>.",
  },
  "1.7": {
    practice: "Example: does an array contain a duplicate? Nested loops are correct, O(n²) time and O(1) extra space. A <code>HashSet</code> is correct, O(n) expected time and O(n) space. Sorting first is correct, O(n log n) time. Choose by input size and memory: for small <em>n</em> the nested loops are fine, for large <em>n</em> prefer the set when memory allows.",
  },
  "1.8": {
    practice: "Array: <em>n</em> = its length. Matrix: <em>r</em> rows and <em>c</em> columns, with <em>r × c</em> cells. Graph: <em>V</em> vertices and <em>E</em> edges.",
  },
  "1.9": {
    practice: "Let f(n) = 100n and g(n) = n². At n = 10, f = 1,000 and g = 100. At n = 100 they tie. At n = 1,000, f = 100,000 and g = 1,000,000. For large n, n² grows faster even though it starts smaller.",
  },
  "1.10": {
    practice: "For 3n² + 5n + 7 the dominant term is 3n². Dropping the constant factor gives n², so the function is Θ(n²). At n = 1,000 the full value is 3,005,007 and the dominant term alone is 3,000,000, which is already within 0.2%.",
  },
  "1.11": {
    practice: "Slowest to fastest: log n, n, n log n, n², 2ⁿ. Adjacent checks: n/log n grows without bound (1,024 against 10 at n = 1,024); n log n is n times log n; n² / (n log n) = n / log n grows without bound; at n = 20, n² is 400 and 2ⁿ is 1,048,576.",
  },
  "1.12": {
    practice: "Search <code>{2, 4, 7, 9}</code>. Best case: the target is first, 1 comparison. Worst case: it is last or absent, 4 comparisons. Average, if the target is present and each position is equally likely: (1+2+3+4)/4 = 2.5, which is (n+1)/2.",
  },
  "1.13": {
    practice: "To show f(n) = O(g(n)) you must find constants c and n₀ with f(n) ≤ c·g(n) for all n ≥ n₀. For Ω you need f(n) ≥ c·g(n). For Θ you need both. For f(n) = 3n + 2: 3n ≤ f(n) ≤ 5n for all n ≥ 1, so f is Θ(n).",
  },
  "1.14": {
    practice: "3n + 8 ≤ 4n exactly when n ≥ 8. Choose c = 4 and n₀ = 8: at n = 8 both sides are 32, and for larger n the inequality keeps holding. So 3n + 8 = O(n).",
  },
  "1.15": {
    practice: "Ω(n²) needs 5n² ≥ c·n² for all n ≥ n₀. Take c = 5 and n₀ = 1, since both sides are equal. (c = 1 also works.)",
  },
  "1.16": {
    practice: "For n ≥ 1: 3n² ≤ 3n² + 4n + 1, and 4n ≤ 4n² and 1 ≤ n², so 3n² + 4n + 1 ≤ 8n². Take c₁ = 3, c₂ = 8 and n₀ = 1. Both bounds hold, so the function is Θ(n²).",
  },
  "1.17": {
    practice: "Linear search. Worst case: f(n) = n comparisons, which is O(n) and Ω(n), so Θ(n). Best case: f(n) = 1 comparison, which is Θ(1). The two cases are bounded separately and are never combined into one bound.",
  },
  "1.18": {
    practice: "Take f(n) = n² + 100n and the approximation n². At n = 10: 1,100 against 100, a ratio of 11. At n = 1,000: 1,100,000 against 1,000,000, a ratio of 1.1. At n = 100,000 the ratio is 1.001. The approximation is poor for small n and excellent for large n.",
  },
  "1.19": {
    practice: "Single loop <code>for (i = 0; i &lt; n; i++)</code>: n iterations, Θ(n). Nested <code>for i, for j</code> to n: n² iterations, Θ(n²). Doubling <code>for (i = 1; i &lt; n; i *= 2)</code>: ⌈log₂ n⌉ iterations, Θ(log n).",
  },
  "1.20": {
    practice: "n² + n = Θ(n²) because the smaller term is dropped. The product (3n)(n + 1) = 3n² + 3n = Θ(n²). The product n · log n stays Θ(n log n): factors multiply, so neither disappears.",
  },
  "1.21": {
    practice: "Arithmetic: <code>for i &lt; n, for j &lt; i</code> runs 0 + 1 + … + (n−1) = n(n−1)/2 times, Θ(n²). Geometric: <code>for (i = 1; i &lt; n; i *= 2) for (j = 0; j &lt; i; j++)</code> runs 1 + 2 + 4 + … + n/2 &lt; n times, Θ(n). Harmonic: <code>for i = 1..n, for (j = i; j &lt;= n; j += i)</code> runs n/i times for each i, about n·ln n in total, Θ(n log n).",
  },
  "1.22": {
    practice: "Merge sort splits into 2 halves and merges in linear time: T(n) = 2T(n/2) + n, so a = 2, b = 2 and f(n) = n. Since n^(log₂ 2) = n matches f(n), every level costs n and there are log n levels: T(n) = Θ(n log n).",
  },
  "1.23": {
    practice: "First confirm a ≥ 1, b &gt; 1 and a polynomial f(n). (1) T(n) = 4T(n/2) + n: n² beats n, so Θ(n²). (2) T(n) = 2T(n/2) + n²: n² beats n, so the root dominates, Θ(n²). (3) T(n) = 2T(n/2) + n: they tie, Θ(n log n).",
  },
  "1.24": {
    practice: "With T(0) = 1: T(n) = n + T(n−1) = n + (n−1) + T(n−2) = … = n + (n−1) + … + 1 + T(0) = n(n+1)/2 + 1, which is Θ(n²).",
  },
  "1.25": {
    practice: "For T(n) = T(n/3) + T(2n/3) + n: the root costs n. Level 1 costs n/3 + 2n/3 = n. Level 2 costs n/9 + 2n/9 + 2n/9 + 4n/9 = n. Every full level costs n, and the deepest path shrinks by 2/3 each step, so there are about log base 3/2 of n levels: Θ(n log n).",
  },
  "1.26": {
    practice: "For T(n) = 2T(n/2) + n, guess T(n) ≤ c·n. Induction gives 2·c·(n/2) + n = c·n + n, which exceeds c·n, so the guess fails. Revise to T(n) ≤ c·n·log n: 2·c·(n/2)·log(n/2) + n = c·n·log n − c·n + n ≤ c·n·log n whenever c ≥ 1. So T(n) = O(n log n).",
  },
  "1.27": {
    practice: "Eight appends to a dynamic array that starts at capacity 1 and doubles. Resizes happen before appends 2, 3 and 5, copying 1, 2 and 4 elements: 7 copies in total. Counting 8 writes, that is 15 operations for 8 appends, under 2 per append. The occasional O(n) resize is paid for by the many cheap appends, so the amortized cost is O(1).",
  },
  "1.28": {
    practice: "Example choices: a nested loop whose inner counter doubles needs loop counting and a sum, giving n log n; T(n) = 2T(n/2) + n needs the Master Theorem; a dynamic array that sometimes resizes needs amortized analysis. Match each problem to the tool by its shape: loops to sums, recursion to recurrences, occasional expensive steps to amortization.",
  },
  "2.1": {
    try: "Base case: a segment of length 0 or 1 is answered directly. The decreasing quantity is the segment length, which roughly halves each call (n → n/2), so recursion depth is about log₂ n. Without the length-1 base case a segment of length 1 would split into itself and recurse forever.",
    practice: "Dependency chain: 2.2 definition → 2.3 motivation → 2.4 function format → 2.5 memory → 2.6 recursion versus iteration → 2.7 notes → 2.8 examples → 2.9 problems → 2.10–2.12 backtracking. Sections 2.2–2.4 define recursion, 2.5–2.7 explain its cost, and 2.10–2.12 introduce backtracking.",
  },
  "2.2": {
    practice: "<code>void printDown(int n) { if (n &lt;= 0) return; System.out.println(n); printDown(n - 1); }</code> Base case: <code>n &lt;= 0</code>. Recursive argument: <code>n - 1</code>. For n = 3 the output is 3, 2, 1.",
  },
  "2.3": {
    try: "A link back to an ancestor makes the structure a cycle, so a base case of \"no children\" is never reached. Keep a set of visited directories (by real path) and skip any directory already seen. The base case stops finite chains; only a visited set stops cycles.",
    practice: "Computing the size of a directory: each subdirectory is a smaller instance of the same problem, so size(dir) = files in dir + sum of size(subdir). One cost: the call stack grows with the directory depth, so a very deep tree can overflow the stack.",
  },
  "2.4": {
    practice: "factorial(4) calls factorial(3), factorial(2), factorial(1), factorial(0). The base case returns 1. On the way back the pending multiplications run: 1×1 = 1, 2×1 = 2, 3×2 = 6, 4×6 = 24. The multiplication happens as calls return, not when they are made. factorial(0) = 1 and factorial(20) = 2,432,902,008,176,640,000. −1 is rejected as undefined, and 21 is rejected because 21! = 51,090,942,171,709,440,000 exceeds <code>Long.MAX_VALUE</code> (9,223,372,036,854,775,807).",
  },
  "2.5": {
    practice: "Frames from the top of the stack: factorial(0) returns 1; factorial(1) waits to compute 1 × result; factorial(2) waits for 2 × result; factorial(3) waits for 3 × result; factorial(4) waits for 4 × result; <code>main</code> is at the bottom. Five factorial frames are active at the deepest point.",
  },
  "2.6": {
    practice: "Both are O(n) time. The recursive version holds one frame per pending call, so it uses O(n) auxiliary stack space. The iterative version keeps just a loop counter and an accumulator, so it uses O(1) auxiliary space.",
  },
  "2.7": {
    try: "Guard: <code>if (n &lt; 0 || n &gt; limit) throw new IllegalArgumentException(...)</code> before recursing. A chain of 10,000 recursive calls keeps about 10,000 frames active at once, plus <code>main</code>. That is near the limit of a default Java stack, so prefer a loop or a larger bound check.",
    practice: "Take <code>sum(n) = n + sum(n - 1)</code> with base case <code>n == 0</code>. Each recursive call lowers n by 1, and n is a non-negative integer, so it can reach 0 but cannot decrease forever.",
  },
  "2.8": {
    practice: "Factorial: base case n = 0 returns 1; step n × factorial(n−1); depth n + 1. Naive Fibonacci: base cases n ≤ 1; step fib(n−1) + fib(n−2); the call count satisfies T(n) = T(n−1) + T(n−2) + 1, which grows exponentially.",
  },
  "2.9": {
    try: "The recursive sortedness check treats length 0 or 1 as sorted. [] returns true, [9] returns true, and for [9,8] it compares 9 ≤ 8, which is false, so it returns false. The recursion holds O(n) frames in the worst case, while an iterative loop needs O(1) extra space.",
    practice: "Two disks from A to C using B: move disk 1 A→B, move disk 2 A→C, move disk 1 B→C (3 moves). Three disks: hanoi(2, A, B, C): 1 A→C, 2 A→B, 1 C→B; then move disk 3 A→C; then hanoi(2, B, C, A): 1 B→A, 2 B→C, 1 A→C. That is 7 moves, 2³ − 1.",
  },
  "3.1": {
    practice: "head → [4 | next] → [15 | next] → [7 | next = null]. A traversal sets <code>current = head</code> (4), moves to <code>current.next</code> (15), then to 7, and stops when <code>current == null</code>. Keep <code>head</code> unchanged so the list is not lost.",
  },
  "3.2": {
    practice: "Example: <code>insertAt(index, value)</code>. Input: an index and an element. Valid range: 0 through size inclusive. Return: nothing; the size increases by 1. On an empty list only index 0 is valid. Any other index throws <code>IndexOutOfBoundsException</code>.",
  },
  "3.7": {
    try: "Insert at the head: the new node's <code>next</code> becomes the old head, the old head's <code>prev</code> becomes the new node, and the <code>head</code> reference changes. Insert at the tail: the new node's <code>prev</code> becomes the old tail, the old tail's <code>next</code> becomes the new node, and the <code>tail</code> reference changes. In an empty list both <code>head</code> and <code>tail</code> change.",
  },
  "3.8": {
    try: "With <code>tail</code> kept: <code>d.next = tail.next</code> (the head), <code>tail.next = d</code>, then <code>tail = d</code>. The cycle is now A → B → C → D → A. Stopping when the value equals the start value is wrong because two nodes can hold the same value; compare node references instead.",
  },
  "4.1": {
    try: "Popping an empty stack should throw (for example <code>NoSuchElementException</code>) or follow a documented alternative. A distinguishing test: with the stack [1], <code>peek()</code> returns 1 and the size stays 1; <code>pop()</code> returns 1 and the size becomes 0.",
    practice: "push(A) gives [A]. push(B) gives [A, B]. pop() returns B and leaves [A]. push(C) gives [A, C]. peek() returns C and leaves [A, C]. The elements are listed from bottom to top.",
  },
  "4.2": {
    try: "Undo stack after the three edits, bottom to top: insert A, delete A, insert B. Undo pops insert B and pushes it on the redo stack. A new edit clears the redo stack, because the old redo history no longer follows from the current state.",
    practice: "Say the last three actions are X, Y, Z with Z on top. Undo removes Z. When the learner then types a new action W, W is pushed on top, giving X, Y, W. The next undo removes W, the most recent action, and the redo entry for Z is discarded.",
  },
  "4.3": {
    try: "Because 0 is valid data, no int sentinel is safe. Use a documented exception for <code>peek</code> on an empty stack (such as <code>NoSuchElementException</code>), or return <code>OptionalInt</code>. Document the choice in the contract.",
    practice: "Contract: <code>pop</code> and <code>peek</code> on an empty stack throw <code>NoSuchElementException</code> (or return an empty <code>OptionalInt</code>). A caller checks <code>isEmpty()</code> first. A stack holding the value 0 returns 0 normally, and <code>isEmpty()</code> is false, so the two cases cannot be confused.",
  },
  "4.4": {
    practice: "<code>([)]</code>: push (, push [, then ) arrives but the top is [, so it mismatches at the third character. Postfix <code>8 2 / 1 −</code>: push 8, push 2; <code>/</code> pops 2 first (the right operand) and then 8, giving 8/2 = 4; push 4, push 1; <code>−</code> pops 1 first and then 4, giving 4 − 1 = 3.",
  },
  "4.6": {
    try: "Bounded array: fixed memory, O(1) push, overflow when full. Geometrically growing array: amortized O(1) push with an occasional O(n) copy, and up to about twice the needed memory. Linked: O(1) worst-case push, with one object and reference overhead per element.",
    practice: "Resizing array with capacity two: push 1 stores at index 0; push 2 stores at index 1 and fills the array; push 3 must allocate a larger array (capacity 4), copy two elements, and then store. The linked stack allocates one node per push with no copying. The extra work at the boundary is the allocation and copy.",
  },
  "4.7": {
    practice: "Undo only ever needs the most recent action, which is the top of a stack, so each undo is O(1). Rescanning a list for the last action would cost O(n) for no benefit. Underflow test: call undo on an empty history and check that it throws or returns the documented result and leaves the state unchanged.",
  },
  "5.1": {
    try: "Empty <code>dequeue</code> and <code>peek</code> should throw <code>NoSuchElementException</code>, or return an <code>Optional</code>. Avoid a sentinel such as −1 when −1 can be a valid payload.",
    practice: "Arrival order A, B, C. Serve once: A leaves. Append D, so the queue is B, C, D. Serve twice: B, then C. Served: A, B, C. Still waiting: D.",
  },
  "5.2": {
    try: "Example: an emergency ticket should be served before routine tickets regardless of arrival. Starvation: low-priority items may wait forever if higher-priority items keep arriving. A fix is aging, which gradually raises the priority of items that have waited.",
    practice: "FIFO guarantees that jobs start in arrival order. If job 1 takes longer than job 2 and both run on separate workers, job 2 can finish first, so FIFO leaves the finish order unspecified.",
  },
  "5.3": {
    try: "A reusable contract test takes any queue implementation: enqueue 1, 2, 3; front is 1; dequeue returns 1, 2, 3 in that order; the queue is then empty; dequeue on an empty queue behaves as documented. Run it against both the circular-array and linked versions.",
    practice: "enqueue(5) adds 5. front() returns 5. front() returns 5 again, because front does not remove. dequeue() returns 5 and the queue is empty. front() on the now-empty queue: the contract should say it throws <code>NoSuchElementException</code> (or returns an empty <code>Optional</code>).",
  },
  "5.4": {
    try: "An exception-based <code>add</code> throws <code>IllegalStateException</code> when the queue is full, so each producer must catch it. <code>offer</code> returns false instead, so each producer can retry, wait or drop the item without exception handling.",
    practice: "On an empty <code>Deque</code>, <code>pollFirst()</code> returns <code>null</code> and <code>removeFirst()</code> throws <code>NoSuchElementException</code>. With <code>removeFirst</code>, test <code>isEmpty()</code> first. With <code>pollFirst</code>, test the result for <code>null</code>, which is safe only if <code>null</code> is never a valid element.",
  },
  "5.5": {
    try: "Take edges A–B, A–C, C–D. With a stack, start at A, push B and C, and pop C first. C then pushes D, and D pops before B. D is two edges from A but B is one, so a farther vertex appears before a nearer one, which breaks the shortest-distance property of BFS.",
    practice: "Use a priority queue ordered by urgency and, for ties, by an arrival counter, so emergencies come first and equal-urgency requests stay in arrival order. Alternatively keep two FIFO queues and always serve the emergency queue first.",
  },
  "5.6": {
    practice: "With capacity 4, front = 3 and size 2, the occupied indices are 3 and 0 (the queue wraps). Enqueue writes at (front + size) mod 4 = (3 + 2) mod 4 = 1, so the occupied indices are 3, 0, 1 and size is 3. Dequeue removes index 3 and sets front = (3 + 1) mod 4 = 0, so size is 2 and indices 0 and 1 are occupied. No data moved.",
  },
  "5.7": {
    practice: "Capacity 3: enqueue a, b, c (full, indices 0, 1, 2). Dequeue a (front moves to 1). Enqueue d, which wraps to index 0. Dequeue b, dequeue c, dequeue d. The queue is empty again and front has wrapped to index 1.",
  },
  "6.1": {
    try: "In a tree with A–B and A–C, adding B–C creates the cycle A–B–C–A. A tree on n nodes has exactly n − 1 edges; now there are n, and a graph with a cycle is no longer a tree even though it is still connected.",
    practice: "Root R has children A, B and C (three children). A has one child D. Leaf B is at depth 1 and leaf D is at depth 2, so the leaves have different depths. Six nodes means 5 edges, which is n − 1. Adding an edge between two existing nodes joins two nodes that are already connected by a path, so it creates a cycle.",
  },
  "6.2": {
    practice: "Ancestors of E: D, B and A. Degree of B as a rooted node (number of children): 1. Depth of C: 1. Depth of E: 3 (A → B → D → E).",
  },
  "6.3": {
    try: "A picture with two leaves says nothing about keys. A BST also requires every key in the left subtree to be smaller than the node and every key in the right subtree to be larger, so the shape alone cannot prove it is a BST.",
    practice: "Take values {1, 2}. Node 2 with left child 1 and node 2 with right child 1 have the same values but are different binary trees. Left and right positions matter because they decide traversal order and, in a BST, which side the smaller key lies.",
  },
  "6.4": {
    practice: "Root with children L and R; R has two children. Full: every node has 0 or 2 children, so yes. Perfect: not all leaves share a depth (L is at depth 1, R's children at depth 2), so no. Complete: level 2 must fill left to right, but the left child L has no children while R does, so there is a gap before an occupied position and the tree is not complete. The gap matters for completeness directly.",
  },
  "6.5": {
    practice: "Height 3 measured in edges. Minimum nodes: a chain, h + 1 = 4. Maximum: a perfect tree, 2^(h+1) − 1 = 15. Draw a straight chain of 4 nodes for the minimum and a perfect tree with levels of 1, 2, 4 and 8 nodes for the maximum.",
  },
  "6.7": {
    practice: "A node has <code>String name</code> and <code>List&lt;Node&gt; children</code>. Root has children d1, d2 and d3, and a file node is added to <code>d3.children</code>. The preorder visit order is root, d1, d2, d3, file.",
  },
  "6.8": {
    practice: "The tree has root 4, left child 2 and right child 6. Leaf 2's right thread points to its inorder successor, 4. Traversal must tell a child link from a thread, because following a child link means descending while following a thread means moving back up to the successor. Treating a thread as a child would loop or revisit nodes.",
  },
  "6.9": {
    practice: "The root is ×, with left child − (leaves 7 and 2) and right child + (leaves 3 and 1). Postfix: <code>7 2 − 3 1 + ×</code>. The − node receives 7 and 2 and gives 5, the + node receives 3 and 1 and gives 4, and the × node receives 5 and 4 and gives 20.",
  },
  "6.12": {
    practice: "Ascending inserts 1 to 7 give a right-leaning chain of height 6, so searching for 7 takes 7 comparisons. A height-balanced tree has root 4, children 2 and 6, and leaves 1, 3, 5 and 7. Searching for 7 goes 4 → 6 → 7, which is 3 comparisons.",
  },
  "6.14": {
    practice: "A B-tree (or B+ tree) suits disk pages. Each node is one page holding many keys, so the tree is very wide and shallow. Reading a page from disk costs far more than comparing keys already in memory, so fewer page visits matter more than the number of comparisons within a page.",
  },
  "7.1": {
    try: "Store each item as the pair (priority, sequence number) and compare priority first, then sequence number. Equal-priority items then leave in insertion order, and the priority itself is unchanged.",
    practice: "Min-priority queue with A (1), B (3), C (1). With a FIFO tie policy, A is extracted before C because it arrived first. Extraction order: A, C, B.",
  },
  "7.2": {
    try: "Empty extraction should throw <code>NoSuchElementException</code> (or return an empty <code>Optional</code>). For identical priorities the order is unspecified unless a tie-breaker is documented, so write that down in the contract.",
    practice: "Insert 5, 2, 8. Call <code>peek()</code> and check it returns 2 and the size is still 3. Call <code>extract()</code> and check it returns 2 and the size is now 2. Then empty the queue and call both on it; the API promises a documented result, such as <code>NoSuchElementException</code>.",
  },
  "7.3": {
    try: "Min-heap of timestamps [10, 2, 7]. The first extraction returns 2. Insert 3. The remaining extractions return 3, 7, 10.",
    practice: "Suppose a routine job (priority 5) is running and an urgent job (priority 1) arrives. The priority queue puts the urgent job at the front of the waiting jobs, but it does not stop the job that is already running. Preemption is a scheduler policy on top of the queue; if it preempts, it pauses the routine job and reinserts it.",
  },
  "7.4": {
    try: "For 1,000 inserts and 10 removals, roughly: unsorted array: 1,000 inserts at O(1) plus 10 removals at O(n), about 11,000 steps. Sorted array: each insert shifts about n/2 elements, about 500,000 steps for the inserts. Heap: about 1,000 × log₂ 1,000 ≈ 10,000 for inserts and 100 for removals, about 10,100. Heap and unsorted array are cheap here; the sorted array is not.",
    practice: "Sorted array: the linear work is the insertion, because it has to shift elements to keep order, while extracting the minimum is O(1). Unsorted array: insertion is O(1), and the linear work is extracting the minimum, which needs a scan.",
  },
  "7.5": {
    try: "In a 0-based array, index 1 has children at indices 3 and 4 and its parent at index 0. A heap only orders each parent against its children, not left against right, so a key such as 5 could be in any subtree and searching may examine all n elements, O(n).",
    practice: "[1, 4, 2, 8, 6, 5]: index 0 (1) against children 4 and 2: fine. Index 1 (4) against children 8 and 6: fine. Index 2 (2) against child 5: fine. It is a valid min-heap. It is not sorted, because 4 sits before 2, and heap order only requires parent ≤ child.",
  },
  "7.7": {
    practice: "Max-heap [9, 5, 7, 1]. Swap the root with the last live element: [1, 5, 7 | 9], then sift 1 down: [7, 5, 1 | 9]. Next: [1, 5 | 7, 9], then sift: [5, 1 | 7, 9]. Next: [1 | 5, 7, 9]. The result is [1, 5, 7, 9]. The bar separates the live heap prefix from the sorted suffix.",
  },
  "7.8": {
    practice: "Keep a min-heap of size 3. 5: heap {5}. 1: {1, 5}. 8: {1, 5, 8}, now full. 4: the minimum is 1 and 4 is larger, so 4 replaces it: {4, 5, 8}. 9: the minimum is 4, so 9 replaces it: {5, 8, 9}. 2: the minimum is 5 and 2 is smaller, so 2 is ignored. The three largest are 9, 8 and 5.",
  },
  "8.1": {
    try: "A disjoint-set structure can answer whether two islands are connected by some chain of bridges and how many separate groups exist, without storing or recovering the actual route.",
    practice: "0–1 gives {0,1}. 2–3 gives {2,3}. 1–3 merges them into {0,1,2,3}. So 0 and 2 first become connected after the third link, 1–3.",
  },
  "8.2": {
    try: "Take vertices a and b with only the directed relation a → b. Then a is related to b but b is not related to a, so the relation is not symmetric and does not define a partition into equal groups.",
    practice: "With floorMod 3: −2 → 1, −1 → 2, 0 → 0, 1 → 1, 2 → 2, 3 → 0, 4 → 1. Groups: remainder 0 is {0, 3}; remainder 1 is {−2, 1, 4}; remainder 2 is {−1, 2}. \"Same remainder\" is reflexive (every number has the same remainder as itself), symmetric, and transitive (equal remainders chain together).",
  },
  "8.4": {
    try: "The edges (0,1) and (1,2) join separate groups. The edge (0,2) joins vertices that are already connected through 1, so (0,2) closes the cycle.",
    practice: "A–B joins A and B. B–C joins C to them. A–C then finds A and C already in the same set, so it closes a cycle: there is already a path A–B–C.",
  },
  "8.5": {
    try: "Many finds and rare unions: Quick Find, where find is O(1). Many of both: weighted Quick Union with path compression, which keeps both operations near constant amortized time.",
    practice: "Ten thousand finds and one union: Quick Find costs 10,000 × O(1) plus one O(n) union, so find speed matters and Quick Find wins. One find and ten thousand unions: Quick Find would do 10,000 × O(n) work, so cheap unions matter and Quick Union is better.",
  },
  "8.6": {
    try: "Quick Find relies on every member of a set sharing the same label. If only slot 1 is relabeled, the other members of its old set keep the old label, so one element appears in the new set while its former set members do not. The partition invariant is broken. All slots with the old label must change.",
    practice: "Labels start as [0,1,2,3,4]. union(0,2) scans the array and relabels slot 2: [0,1,0,3,4]. union(2,4) scans and relabels slot 4: [0,1,0,3,0]. union(0,4) compares labels 0 and 0, finds them equal and returns immediately. The first two calls scan the array; the third returns immediately.",
  },
  "8.7": {
    try: "Unite in the order (0,1), (1,2), (2,3) while always attaching the first root under the second: 0 → 1, then 1 → 2, then 2 → 3, which builds the chain 0 → 1 → 2 → 3 of depth 3. Union by size would attach the single-node trees under the larger tree, keeping the tree shallow.",
    practice: "union(0,1) sets parent[0] = 1. union(1,2) sets parent[1] = 2. union(2,3) sets parent[2] = 3. find(0) walks the parents 1, 2, 3 and returns root 3.",
  },
  "8.8": {
    practice: "On [1,2,3,3]: find(0) follows 0 → 1 → 2 → 3, which is 3 hops. find(2) follows 2 → 3, which is 1 hop. Total 4 hops. Both roots are 3, so the elements are already in the same set and union needs no root write.",
  },
  "8.9": {
    practice: "Parent array [0,0,2,2,4,4], roots 0, 2, 4, each with size 2. union(1,3): roots 0 and 2 tie, so (assuming ties attach the second root under the first) attach 2 under 0: parent[2] = 0 and size[0] = 4. union(3,5): find(3) goes 3 → 2 → 0 (root 0, size 4); find(5) goes 5 → 4 (root 4, size 2); attach the smaller, so parent[4] = 0 and size[0] = 6. Before compression, 3 reaches the root through 2 and 5 through 4. After <code>find(3)</code> with path compression, parent[3] and parent[2] both point at 0.",
  },
  "8.10": {
    try: "Size and rank are only maintained at representatives. When a root is linked under another, its stored value stops being updated, so on a nonroot it is stale and must not be trusted.",
    practice: "For a stream of mixed connectivity queries and unions, choose weighted Quick Union with path compression: its amortized cost per operation is nearly constant. Quick Find makes every union O(n), and unweighted Quick Union can make finds O(n) on a chain.",
  },
  "8.11": {
    practice: "Five vertices start with 5 components. (0,1) gives 4. (2,3) gives 3. (1,2) gives 2. (0,3) joins vertices already connected through 0–1–2–3, so the count stays at 2. The edge (0,3) leaves it unchanged.",
  },
  "9.1": {
    try: "Sites A → B → C with one-way links. The query that needs reachability rather than weighted distance is: \"Can data from A reach C?\" The answer is yes or no and does not depend on edge weights.",
    practice: "Junctions A, B, C, D with one-way streets A → B, B → C, C → D. D is reachable from A but A is not reachable from D. An edge u → v means one can drive directly from u to v, and the reverse is not implied.",
  },
  "9.2": {
    practice: "Triangle A, B, C with D attached to A. Degrees: A = 3, B = 2, C = 2, D = 1. A simple cycle: A–B–C–A. A path from D to the farthest vertex: D–A–B (or D–A–C), two edges.",
  },
  "9.3": {
    practice: "Course prerequisites as edges: a cycle (A needs B and B needs A) means the courses can never be completed, so it is an error. In a road network a cycle is normal and often useful, because it gives alternative routes.",
  },
  "9.4": {
    try: "10,000 vertices: a matrix stores 10,000 × 10,000 = 100,000,000 entries. Adjacency lists store 10,000 list headers plus 10 edge entries (20 if undirected), about 10,010. A matrix helps for dense graphs or when you need O(1) edge lookup.",
    practice: "Matrix rows: 0: [0,0,1], 1: [0,0,0], 2: [0,1,0]. Lists: 0: [2], 1: [], 2: [1]. To check 2→0: matrix[2][0] is 0, so no edge; in the list, scan 2's list for 0 and find nothing. To list 2's outgoing neighbours: scan row 2 for 1s and find vertex 1, or read list 2.",
  },
  "9.6": {
    practice: "Edges A→C, B→C, C→D. Zero-indegree vertices at the start: A and B. Remove A: C's indegree drops from 2 to 1, so the choices are B only. Remove B: C reaches 0, so C is available. Remove C: D is available. One order is A, B, C, D (B, A, C, D also works). Now add D→B: B has indegree 1, so initially only A is available. Remove A: C's indegree is 1 (from B), so no vertex has indegree 0. Only 1 of 4 vertices was processed, so Kahn's algorithm is stuck on the cycle B → C → D → B.",
  },
  "9.9": {
    practice: "One BFS from the source reports only the vertices reachable from it, which is the source's component, along with their distances. Unreachable vertices stay unvisited. To count components in an undirected graph, loop over all vertices, start a BFS or DFS from each unvisited vertex, and add 1 to the count each time you start one.",
  },
  "10.1": {
    try: "Sort with a comparator that compares price first and title second. A stable sort keeps records that are equal on both fields in their original input order.",
    practice: "Sorting by the numeric key gives Ari (1) first. Kim (3) and Lee (3) tie, so two valid orders are [Ari, Kim, Lee] and [Ari, Lee, Kim]. A stable sort produces the first one, because Kim came before Lee in the original data.",
  },
  "10.2": {
    try: "If you need only one minimum, a single O(n) scan is enough and sorting is wasted work. For repeated range queries, sort once in O(n log n) and answer each query with binary search.",
    practice: "One lookup: scanning costs O(n) and sorting first costs O(n log n) plus a search, so scanning wins. One million lookups: scanning costs 10⁶ × n in total, while sorting once costs O(n log n) and each lookup then costs O(log n), so sorting wins.",
  },
  "10.3": {
    try: "One million 8-bit readings have only 256 possible values, so a counting-style (non-comparison) sort is a good fit. Arbitrary Java strings have no small fixed range, so use a comparison sort such as merge sort or quicksort.",
    practice: "Merging two sorted runs compares the front elements of the two runs and needs O(n) auxiliary storage for the merged output. Adjacent exchanges (bubble sort) compare neighbours within the array and need only O(1) extra space.",
  },
  "10.4": {
    try: "20 records with room for 5 give 4 initial runs of 5 records. A two-way merge can combine runs 1 and 2 and runs 3 and 4 in its first pass, producing 2 runs of 10, and a second pass merges those into 1 run of 20.",
    practice: "A 5 GB log with 1 GB of memory: read about 1 GB at a time, sort it in memory, and write 5 sorted runs to disk. Then merge the runs: with enough buffers a 5-way merge reads each run sequentially and writes the output stream. This classification tracks whether the data fits in main memory.",
  },
  "10.5": {
    practice: "[2, 1, 3, 4]. Pass 1: compare 2 and 1 and swap to [1, 2, 3, 4]; 2 and 3, no swap; 3 and 4, no swap. A swap occurred, so another pass is needed. Pass 2: no swaps, so the loop stops after pass 2.",
  },
  "10.6": {
    practice: "[2a, 2b, 1]. The first pass finds the minimum 1 at index 2 and swaps it with index 0: [1, 2b, 2a]. The two equal 2s have changed their relative order (2a was before 2b), so selection sort is not stable.",
  },
  "10.7": {
    practice: "Sorted prefix [1, 3a, 3b, 5], inserting 2. Shift 5, 3b and 3a one place right and place 2 after 1: [1, 2, 3a, 3b, 5]. To keep equal keys in order, shift only while the prefix element is strictly greater than the key (<code>&gt;</code>, not <code>&gt;=</code>), so an equal element is never jumped over.",
  },
  "10.8": {
    practice: "Gap 2 on [9, 8, 7, 6, 5, 4]. Group 1 is indices 0, 2, 4 with 9, 7, 5, which sorts to 5, 7, 9. Group 2 is indices 1, 3, 5 with 8, 6, 4, which sorts to 4, 6, 8. The array after the pass is [5, 4, 7, 6, 9, 8].",
  },
  "10.9": {
    practice: "Merge [1, 4a, 6] and [2, 4b, 9]: 1 comes from the left run, 2 from the right, 4a from the left, 4b from the right, 6 from the left, 9 from the right. When keys tie, take the element from the left run first. Result: [1, 2, 4a, 4b, 6, 9].",
  },
  "10.10": {
    practice: "Build the max-heap from [3, 1, 7, 2]: [7, 2, 3, 1]. Swap the top with the last live element: [1, 2, 3 | 7], sift down: [3, 2, 1 | 7]. Swap: [1, 2 | 3, 7], sift: [2, 1 | 3, 7]. Swap: [1 | 2, 3, 7]. Result [1, 2, 3, 7]. The bar is the boundary between the live heap and the sorted suffix.",
  },
  "10.11": {
    practice: "Partition [4, 1, 4, 3, 4] around 4: less than the pivot is [1, 3], equal is [4, 4, 4], greater is empty. Three-way quicksort recurses on the less group and the greater group only. The equal group is already in place.",
  },
  "10.12": {
    practice: "Policy: send equal keys to the right subtree. Insert 4 (root), 2 (left), 6 (right), and then the second 2: it is less than 4 so it goes left, and equal to 2 so it goes right of the first 2. Inorder output: 2, 2, 4, 6. Every input value is kept.",
  },
  "10.13": {
    try: "Almost sorted records with stable ties: insertion sort (or Timsort), which is near O(n) when few elements are out of place. Worst-case guarantee with constant extra space: heap sort, which is O(n log n) in place but not stable.",
    practice: "Nearly sorted in-memory data: insertion sort, because its cost is about n plus the number of inversions. Records that must keep the order of equal keys: merge sort (or Java's object sort, which is stable), which is O(n log n) and stable.",
  },
  "10.14": {
    try: "Keys ranging over 0 to 10⁹ need about 10⁹ + 1 counters (roughly 4 GB as ints) for counting sort. Use radix sort (a few digit passes) or a comparison sort, which do not allocate by key range.",
    practice: "Take [3, 0, 2, 3, 1, 0]. Counts for 0, 1, 2, 3 are [2, 1, 1, 2]. Reading the counts in order gives 0, 0, 1, 2, 3, 3 without comparing any pair of records. A known small key range lets you count instead of compare.",
  },
  "10.15": {
    practice: "For [−2, 1, −2, 0] the minimum key is −2, so index = key + 2. Counts: index 0 (key −2) = 2, index 1 (key −1) = 0, index 2 (key 0) = 1, index 3 (key 1) = 1. Reading the counts in order reconstructs −2, −2, 0, 1.",
  },
  "10.16": {
    practice: "Bucket = floor(4 × value). 0.05 goes to bucket 0, 0.9 to 3, 0.8 to 3, 0.22 to 0, 0.21 to 0. Bucket 0 has 3 values (0.05, 0.22, 0.21), bucket 3 has 2, and buckets 1 and 2 are empty. The largest bucket has 3 values. If every value lands in one bucket, bucket sort degenerates into sorting that single bucket with its inner sort.",
  },
  "10.17": {
    practice: "[91, 12, 32, 11]. Ones digits are 1, 2, 2, 1, so the stable ones pass gives [91, 11, 12, 32]. Tens digits are 9, 1, 1, 3, so the stable tens pass gives [11, 12, 32, 91]. Stability matters in the tens pass: 11 and 12 tie on the tens digit and keep the order from the ones pass.",
  },
  "10.18": {
    practice: "Tasks A and B both come before C: A → C and B → C. Both A, B, C and B, A, C are valid orders, although no two tasks have equal names. A partial order only constrains pairs that are related.",
  },
  "10.19": {
    try: "With one input buffer per run plus one output buffer, a single pass can merge at most (buffers − 1) runs. If there are more runs than that, you need more than one merge pass.",
    practice: "Memory holds three records. Run 1: [8, 2, 7] sorted is [2, 7, 8]. Run 2: [1, 5, 3] sorted is [1, 3, 5]. A two-way merge reads each run sequentially, comparing the current front of each: output 1, 2, 3, 5, 7, 8.",
  },
  "11.1": {
    practice: "Exists(12): returns a boolean. First 12: returns its index, or −1 (or an empty Optional) if absent. Count of 12s in sorted data: returns the count, computed as upper bound minus lower bound. Insertion position for 12: returns the first index whose value is at least 12, in the range 0 to n.",
  },
  "11.2": {
    practice: "20 records and one lookup: a linear scan, since sorting or building a table would cost more than the single scan. 1,000,000 records and 50,000 lookups: scanning would cost about 5 × 10¹⁰ comparisons. Sorting once (about 2 × 10⁷ steps) and binary searching (about 20 probes each) or building a hash table both win. Assumptions: the data does not change between lookups.",
  },
  "11.3": {
    practice: "One scan of unsorted records: linear search. Many exact ID lookups: a hash map. The first value at least x in a sorted array: binary search for the lower bound. All occurrences of a pattern in text: a string-matching algorithm such as KMP, not a lookup structure.",
  },
  "12.1": {
    try: "For the second distinct value, duplicates must be skipped, so after sorting or scanning you count only the first occurrence of each value; the answer differs from the second element whenever the smallest value repeats.",
    practice: "Sorted: [1, 2, 4, 4, 7, 9]. If repeated values count separately, the fourth smallest is 4. If only distinct values count (1, 2, 4, 7), the fourth smallest distinct value is 7. State the rule first.",
  },
  "12.2": {
    try: "For k = 1, scan once keeping the smallest value in O(n). Handle empty input and k greater than n by throwing an exception or returning an empty Optional.",
    practice: "For ten unsorted values and three ranks, sorting once costs O(n log n) and answers every rank by index; three separate selections cost about 3 × O(n). Reusing the sorted order is better when many ranks are requested, or when the same data is queried repeatedly.",
  },
  "12.3": {
    practice: "Partition [8, 3, 5, 1, 5, 7] around pivot 5: less than is [3, 1], equal is [5, 5], greater than is [8, 7]. Zero-based ranks 0–1 are in the less group, 2–3 in the equal group, and 4–5 in the greater group. Rank 4 is in the greater group, where it is rank 0 of [8, 7], so the answer is 7.",
  },
  "12.4": {
    practice: "Groups of five: [1–5] median 3, [6–10] median 8, [11–15] median 13. The median of medians is 8. At least 6 items are proven no larger than 8 (6, 7, 8 and 1, 2, 3) and at least 6 are proven no smaller (8, 9, 10 and 11, 12, 13).",
  },
  "12.5": {
    practice: "Keep a max-heap of size 4. Read 8, 2, 7, 1: heap {8, 2, 7, 1}. 5: smaller than the max 8, so replace it: {5, 2, 7, 1}. 3: smaller than the max 7, so replace it: {5, 2, 3, 1}. The four smallest are 1, 2, 3, 5. For sorted output, remove the max repeatedly and fill the result from the back, or sort the 4 kept values.",
  },
  "12.6": {
    practice: "[7, 7, 4, 9, 9, 2]. Distinct values in descending order are 9, 7, 4, 2, so the second largest distinct value is 7. If duplicates count toward rank, the descending order is 9, 9, 7, 7, 4, 2, so the second largest element is 9.",
  },
  "13.1": {
    practice: "Table: put(P1, 10); a second update put(P1, 7) replaces the value, leaving one entry for P1 with stock 7. A list of feed events keeps both events, because it is an append-only history, while the table holds one current value per key.",
  },
  "13.2": {
    practice: "Lookup, insert and delete all work by key. If null can be a stored value, a null result from get is ambiguous, so give absence its own outcome: use <code>containsKey</code>, return an <code>Optional</code>, or throw for an absent key.",
  },
  "13.3": {
    practice: "Sorted array: binary search finds the position in O(log n), then the elements after it shift, O(n) in total. Hash table: compute the hash and add to the bucket, O(1) expected. The sorted array pays on insertion to keep its order.",
  },
  "13.4": {
    practice: "For frequent ordered key-range queries use a balanced search tree or sorted structure (such as Java's <code>TreeMap</code>). A hash table has O(1) expected exact lookup but no key order, so a range query would have to scan every bucket.",
  },
  "14.1": {
    practice: "floorMod(8, 7) = 1, floorMod(15, 7) = 1 and floorMod(22, 7) = 1, so all three start in slot 1. The table tells them apart by storing the full key with each entry and comparing keys, not just slots.",
  },
  "14.3": {
    practice: "put(a, 5) and put(b, 5) store the same value under different keys. put(a, 9) replaces a's value, so get(a) returns 9 and get(b) still returns 5. remove(b) removes only b's entry. A key identifies an entry; the value does not.",
  },
  "14.4": {
    practice: "Capacity 5: 2 → 2, 7 → 2, 12 → 2, so bucket 2 holds [2, 7, 12]. Searching for 17: 17 mod 5 = 2, so look in bucket 2 and compare 17 with 2, 7 and 12. None equals 17, so it is absent. Landing in the bucket is a hash match; only an equal key is a key match.",
  },
  "14.5": {
    practice: "Steps: compute the hash, convert it to an index with floorMod, compare keys in that slot, and resolve collisions if needed. For capacity 4, keys −1 and 3 both map to index 3 (floorMod(−1, 4) = 3), so they collide, and comparing keys tells them apart.",
  },
  "14.6": {
    practice: "Capacity 8, hashes 1, 9 and 18, so the starting slots are 1, 1 and 2. With linear probing, 1 goes to slot 1, 9 finds slot 1 full and goes to slot 2, and 18 finds slot 2 full and goes to slot 3. Each slot needs the key, the value and a state (empty, occupied or deleted). With chaining each bucket needs a list head instead.",
  },
  "14.7": {
    practice: "Key mod 4 for 2, 4, 6, 8 gives 2, 0, 2, 0, which occupies 2 buckets. (key / 2) mod 4 gives 1, 2, 3, 0, which occupies 4 buckets. The first function loses the low bit: all identifiers are even, so half the buckets are never used.",
  },
  "14.8": {
    practice: "Load factor 12 / 16 = 0.75. Doubling to 32 slots drops it to 0.375 immediately. The existing entries must be reinserted because a key's index is hash mod capacity, and the modulus has changed.",
  },
  "14.9": {
    practice: "\"ab\" and \"ba\" are unequal strings, but their character codes sum to 97 + 98 = 195 either way, so they have equal hashes. A Java map must check <code>equals</code> after finding a matching hash, because equal hashes do not imply equal keys.",
  },
  "14.10": {
    practice: "Keys 1, 6, 11 in five slots all start at slot 1. Chaining: slot 1 holds [1, 6, 11]. Linear probing: 1 in slot 1, 6 in slot 2, 11 in slot 3. Searching for the missing 16 (slot 1): chaining scans the chain 1, 6, 11 and finds nothing; probing checks slots 1, 2 and 3, compares keys, then reaches empty slot 4 and stops: not found.",
  },
};
