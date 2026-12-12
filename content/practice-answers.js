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
  "6.10": {
    practice: "The left field is 6 XOR 11 = 13 (0110 XOR 1011 = 1101). The absent right child is stored as 0, so the right field is 6 XOR 0 = 6. Decoding the right field with parent 6 gives 6 XOR 6 = 0, the reserved \"no child\" ID. To recover the parent from left child 11, XOR the left field with that child: 13 XOR 11 = 6.",
  },
  "11.5": {
    practice: "Ordered linear search on [1, 3, 3, 5, 8]. Target 0: the first element 1 is already greater, so it stops after inspecting 1 element and returns −1. Target 3: inspects 1 and then 3, returns index 1 after 2 elements. Target 4: inspects 1, 3, 3 and 5, then stops because 5 &gt; 4, so 4 elements and −1. Target 10: every element is smaller, so all 5 are inspected and the result is −1. An unsorted test: <code>search(new int[] {5, 1, 3}, 3)</code> stops at index 0 because 5 &gt; 3 and returns −1, even though 3 is present at index 2. The method is only correct when the array is sorted.",
  },
  "11.6": {
    practice: "Lower bound on [1, 3, 3, 8] with the half-open interval [low, high). Target 0: probes indices 2, 1, 0 (all values are at least 0) and returns 0. Target 3: probes 2, 1 (values 3, not smaller) then 0 (value 1 is smaller, so low becomes 1) and returns 1. Target 4: probes index 2 (3 is smaller, low becomes 3) then index 3 (8 is not smaller, high becomes 3) and returns 3. Target 9: probes 2 and 3, both smaller, so low reaches 4 and the result is 4, which equals n and means no element is large enough. For upper bound (the first index whose value is greater than the target), change the test to <code>a[mid] &lt;= target</code> and keep the rest; for target 3 it returns 3.",
  },
  "11.7": {
    practice: "[10, 20, 30, 40, 50, 60, 70] for target 60: pos = 0 + (60 − 10) × 6 / (70 − 10) = 5, and a[5] = 60, so interpolation finds it with 1 probe. Binary search probes index 3 (40, too small) and then index 5, so 2 probes. [1, 2, 3, 4, 1000] for target 4: the estimates are index 0, 1, 2 and then 3, so interpolation needs 4 probes because the large value 1000 skews the estimate. Binary search probes index 2 (3) and then index 3, so 2 probes. Interpolation wins on evenly spread values and loses on skewed ones.",
  },
  "11.8": {
    practice: "For a sorted array of one million values, a scan inspects about 500,000 elements on average when the target is present and up to 1,000,000 in the worst case. Binary search needs at most ⌈log₂ 1,000,000⌉ = 20 probes. Interpolation's O(log log n) expected cost assumes values are spread roughly evenly. For skewed sorted values (for example 1, 2, 3, …, 999,999, then a huge outlier) each estimate may advance only one position, so the worst case is Θ(n), and it offers no guarantee for arbitrary sorted data.",
  },
  "11.9": {
    practice: "put(A, 1) gives {A=1}. put(B, 2) gives {A=1, B=2}. put(A, 9) replaces the value for the existing key, giving {A=9, B=2}. get(A) returns 9. remove(B) leaves {A=9}. Two unequal keys can share a hash code (in Java, \"Aa\" and \"BB\" both hash to 2112). That is safe because the map uses the hash only to pick a bucket and then compares keys with <code>equals</code>, so both keys can sit in the same bucket and still be told apart.",
  },
  "11.10": {
    practice: "Overlapping matches of \"aa\" in \"aaaa\" start at 0, 1 and 2. Naive matching of \"aba\" in \"ababa\": at alignment 0 all three characters match, so there is a match at 0. At alignment 1 the first comparison (b against a) fails. At alignment 2 all three match, so there is a match at 2. The matches cover indices 0–2 and 2–4, so they overlap at index 2, the shared \"a\".",
  },
  "14.13": {
    practice: "Chaining deletes by unlinking a node, needs no special markers, and still works when there are more live keys than buckets: chains simply grow, so storage is one node per key plus the bucket array and expected probes stay near the load factor. Open addressing cannot hold more keys than slots, and each deletion must leave a tombstone so later probes continue past it. Tombstones accumulate, lengthen probe sequences and force periodic rehashing. For many deletions and occasional overload, chaining is the better fit.",
  },
  "14.14": {
    practice: "Keys 0, 8, 16, 24, 32, 40, 48 and 56 all map to bucket 0 at capacity 8. An unsuccessful lookup for 64 (also bucket 0) compares against all 8 keys in the chain, so 8 comparisons. An expected constant bound needs the assumption that the hash function spreads keys uniformly and the load factor is kept bounded by resizing, so the expected chain length is a constant.",
  },
  "14.15": {
    practice: "After the split, directory entries 00 and 10 point to separate buckets [0, 4] and [2], while 01 and 11 share the odd bucket [1]. Key 6 is 110 in binary, so its low two bits are 10, which routes it to bucket [2]. That bucket holds one record and its capacity is two, so it has room and becomes [2, 6].",
  },
  "14.16": {
    practice: "A plain hash table keeps no key order, so a time-interval query has to inspect every bucket and entry, O(buckets + n), and then sort the k matches in O(k log k). Use an ordered structure keyed by time, such as a balanced search tree (<code>TreeMap</code> with <code>subMap</code>) or a B-tree. It finds the start in O(log n) and returns the k keys in order in O(log n + k).",
  },
  "14.17": {
    practice: "The first key sets bits 0, 2 and 4 and the second sets 2, 3 and 5. They share bit 2. If you delete the first key by clearing 0, 2 and 4, bit 2 becomes 0. A lookup for the second key needs bits 2, 3 and 5 all set, so it finds bit 2 clear and answers \"definitely absent\" for a key that was added. That is a false negative, which a Bloom filter must never produce, so plain Bloom filters do not support deletion.",
  },
  "14.18": {
    practice: "[4, 1, 7, 3] with target 8. Index 0 (value 4): needs 4, the set is empty, so no; add 4, set {4}. Index 1 (value 1): needs 7, not present; set {4, 1}. Index 2 (value 7): needs 1, which is in the set, so the pair is (1, 7). Checking before inserting matters when the target is twice a value: for [4] with target 8, inserting 4 first would let 4 find itself and report a pair that uses one element twice.",
  },
  "15.1": {
    try: "Count code points when the function should treat a user-visible character as one unit, and UTF-16 units when it only walks the string. A distinguishing test is \"😀\": it has <code>length()</code> 2 but <code>codePointCount</code> 1.",
    practice: "Contract: return the start index of every match, overlapping matches allowed. The empty pattern is rejected with <code>IllegalArgumentException</code> (or documented as matching at every index). A distinguishing input: pattern \"aa\" in \"aaaa\" returns starts 0, 1, 2 with overlaps allowed and only 0 and 2 if overlaps were not allowed.",
  },
  "15.2": {
    try: "For \"abab\" and pattern \"ab\": a first-match contract returns 0, while an all-matches contract returns [0, 2]. For an empty pattern, either reject it with an exception or define it to match at index 0 as <code>String.indexOf(\"\")</code> does; document the choice.",
    practice: "For one search on a short string, naive matching in O(nm) is fine and preprocessing would not pay off. For repeated searches on a long unchanged text, build an index once (such as a suffix array or suffix tree) so each query costs about O(m) or O(m log n). In either workload, pattern preprocessing (a KMP table, a bad-character table or a pattern hash) can be reused when the same pattern is searched in many texts.",
  },
  "15.3": {
    practice: "Pattern ABA over ABABA has three alignments. Start 0: A=A, B=B, A=A, 3 comparisons, a match. Start 1: B against A fails at once, 1 comparison. Start 2: A=A, B=B, A=A, 3 comparisons, a match. Total 7 comparisons, with matches at start positions 0 and 2.",
  },
  "15.4": {
    practice: "If AB and BA have the same rolling-hash value, a window \"BA\" looks like a match for the pattern \"AB\" even though it is not. Before reporting a match the algorithm must compare the window with the pattern character by character. B against A fails, so the hit is rejected as a spurious collision. Only a successful character comparison proves a match.",
  },
  "15.6": {
    practice: "The prefix table (lps) for <code>ababaca</code> is [0, 0, 1, 2, 3, 0, 1]. A first-match search stops at the first full match. An all-occurrences variant continues: after a match of length m, set the matched length to lps[m − 1] so the overlap is kept. For \"aba\" in \"ababa\" (lps [0, 0, 1]) the match at 0 sets the length to lps[2] = 1, then b and a extend it to a second match starting at 2. Without the reset that overlapping match would be missed.",
  },
  "15.7": {
    practice: "Aligning CAT with the first window of DOGCAT: compare the last pattern character T with the text character G. They differ, and G does not occur in CAT, so no alignment that still covers that G can match. Shift the pattern past G by 3 positions, so it starts at index 3. There T, A and C match from the right, so CAT is found at index 3.",
  },
  "15.8": {
    try: "Spell-check membership: a hash set (expected O(L) per word) or a trie. Prefix suggestions: a trie or ternary search tree, where you walk to the prefix node and enumerate its subtree. The alphabet matters for memory: a trie node with an array of 26 child slots wastes the empty slots, and a Unicode alphabet makes that unaffordable, so use maps per node or a ternary search tree.",
    practice: "Words pot, pop and post. A whole-word index (hash set) answers membership in O(L) but a prefix query such as \"po\" has to scan every word. A shared-prefix trie stores p → o once, then t (end of pot), p (end of pop) and s → t (end of post). Prefix enumeration walks to the node for \"po\" and collects pot, pop and post, and common prefixes are stored only once.",
  },
  "15.9": {
    try: "A string's hash is not unique: \"Aa\" and \"BB\" both hash to 2112, so using a hash as a database key could merge distinct records. A lookup costs the O(L) time to hash the string plus O(L) to compare it against a candidate, so it is expected O(L), not O(1).",
    practice: "With a sum-of-characters hash, \"ab\" and \"ba\" both give 97 + 98 = 195, so <code>equals</code> must compare the characters in order to tell them apart. A hash of the whole key says nothing about its prefixes (the hash of \"ab\" is unrelated to that of \"abc\"), so a prefix query cannot use it; it needs an ordered structure such as a trie.",
  },
  "15.10": {
    practice: "Insert cat as the root, ant to its left (a &lt; c) and dog to its right (d &gt; c). Searching for cow: compare with cat, where c = c and then o &gt; a, so go right; compare with dog, where c &lt; d, so go left; that child is empty, so cow is absent after 2 node comparisons. Each string comparison can cost up to the length of the shared prefix plus one, so string length multiplies the cost: O(L log n) for a balanced tree.",
  },
  "15.11": {
    try: "Delete apple by clearing the terminal flag on its last e. The nodes for l and e now serve no key, so they can be freed, which removes the links p → l and l → e: 2 links. The walk stops at the second p because app is still stored.",
    practice: "Insert be, bee and bed: root → b → e (terminal for be), with children e (terminal for bee) and d (terminal for bed). Removing be only clears the terminal flag on the first e. No nodes can be freed, because that node and its two children are still needed for bee and bed.",
  },
  "15.12": {
    practice: "After cat and car, the node for a has t as its middle child and r as a left sibling of t. Inserting cab follows c, a, then compares b with t (go left), then with r (go left again), and creates a new node b as the left child of r. That left link of r is the one that changes. The path for ca already exists, but ca is not a stored key because the node for a is not marked as the end of a key.",
  },
  "15.13": {
    practice: "For a large alphabet with many shared prefixes, choose the ternary search tree: shared prefixes are stored once and each node keeps just three links, so it has no wasted slots. A standard trie keeps an array of child slots per node (up to 65,536 for Unicode), and most are unused in that version. A string-key BST stores whole keys and repeats the cost of comparing shared prefixes.",
  },
  "15.15": {
    practice: "The joined text is ABABA, and ABA starts at 0 and 2. The first match (indices 0–2) crosses the join between the chunks, and the second lies in the second chunk. A streaming matcher must retain its current matched-prefix length (the KMP state) and a running offset, or equivalently the last m − 1 characters, between chunks.",
  },
  "16.1": {
    try: "Example: find the maximum key. Objective: return the largest value. Inputs: an int array, possibly empty or with negatives. Constraints: n up to 10⁶ and no sorting required. Verification evidence: compare against a brute-force maximum on random small arrays and test empty, single-element and all-negative inputs.",
    practice: "Enumerating sorted permutations costs n! work, sorting once costs O(n log n), and a single scan costs O(n). The output is only one value, so no ordering of the other elements is needed; a single scan does exactly the necessary work and anything more is wasted.",
  },
  "16.2": {
    try: "Merge sort: divide and conquer by design, recursive by implementation, uses O(n) extra space. Insertion sort: incremental by design, iterative, in place. Iterative binary search: decrease and conquer (it discards half), iterative by implementation. Use at least two axes, for example design technique and implementation style, rather than one label.",
    practice: "By input rearrangement, merge sort is a sorting algorithm that rearranges the input into order (using an auxiliary array). By design technique it is divide and conquer. Both classifications describe the same implementation because each one answers a different question about it.",
  },
  "16.3": {
    practice: "The loop keeps one index and one accumulator, so it needs O(1) extra space. The recursive method <code>sum(i) = a[i] + sum(i + 1)</code> keeps each pending addition in its own stack frame, so it holds O(n) frames. Both take O(n) time, but the recursion saves one pending operation per call.",
  },
  "16.5": {
    practice: "Sorting on a memory-limited device: merge sort uses about n log n comparisons but needs O(n) extra space, while heap sort uses O(1) extra space with somewhat more comparisons (about 2n log n) and is not stable. If memory is the scarce resource, heap sort wins; if comparisons are expensive (for example, comparing long strings), merge sort wins.",
  },
  "17.1": {
    try: "Exchange argument: take any optimal schedule and let f be the interval that finishes earliest overall. Replace the optimal schedule's first interval with f. Because f finishes no later, it overlaps none of the later intervals, so the schedule stays valid with the same size. Define intervals as half-open [start, end) so touching endpoints are compatible.",
    practice: "Use earliest finish time. A counterexample for earliest start: meetings [0, 10), [1, 2) and [3, 4). Earliest start picks [0, 10) and blocks the other two, giving 1 meeting, while the two short ones fit together.",
  },
  "17.2": {
    try: "A greedy proof needs the greedy-choice property: for every amount, the largest coin that fits belongs to some optimal solution. That holds for systems like 1, 5, 10, 25 but fails for {1, 3, 4}, where amount 6 gives 4 + 1 + 1 (3 coins) against 3 + 3 (2 coins). State and prove the property for the actual coin system.",
    practice: "Sort by finish: [0,2), [1,3), [2,4), [4,5). Take [0,2). [1,3) starts at 1, before 2, so skip it. [2,4) starts at 2, which touches the end 2, so take it. [4,5) starts at 4, touching the end of [2,4), so take it. Result: [0,2), [2,4), [4,5), 3 intervals. This treats [start, end) as half-open, so touching endpoints do not overlap. If touching counted as overlap, only [0,2) and [4,5) would be selected.",
  },
  "17.3": {
    practice: "Let g be the interval with the earliest finish and let O be any optimal schedule, sorted by finish time, with first interval o₁. Since g finishes no later than o₁, replacing o₁ with g cannot overlap any later interval in O, because they all start at or after o₁'s finish. The new schedule has the same size, so it is optimal and contains g. Repeat the argument on the intervals that start after g ends.",
  },
  "17.4": {
    try: "With capacity 50 and items of weight 10 (value 60), weight 20 (value 100), weight 30 (value 120): the density rule (6, 5, 4 per unit) takes the first two, weight 30 and value 160, and the third does not fit as an indivisible item, so 160. The best pair is the second and third items: weight 50 and value 220. The density rule loses when items cannot be split.",
    practice: "Coins [1, 3, 4], amount 6: largest-first gives 4 + 1 + 1 = 3 coins, while the optimum is 3 + 3 = 2 coins. The broken assumption is the greedy-choice property: the largest coin is not part of any optimal solution for 6.",
  },
  "17.5": {
    try: "For coins {1, 3, 4} and amount 6, greedy returns 3 coins and dynamic programming returns 2. Greedy's failure is silent: it returns a valid but non-minimal answer, with no error. Dynamic programming considers every possible last coin, so it finds the optimum.",
    practice: "Taking the highest-value item first is not the right rule even for fractional knapsack: with capacity 10, item A (value 10, weight 10) and items B and C (value 9, weight 1 each), value-first takes A for 10 while the best is B, C and 0.8 of A for 26. The correct rule is value per unit weight. Divisibility changes the outcome with items (value, weight) = (60, 10), (100, 20), (120, 30) and capacity 50: fractional gives 240, but 0/1 gives only 220.",
  },
  "17.7": {
    practice: "Weights 1, 2, 4, 8. Merge the two smallest: 1 + 2 = 3 (cost 3). Now 3, 4, 8: merge 3 + 4 = 7 (cost 7). Now 7, 8: merge 7 + 8 = 15 (cost 15). The sum of merge weights is 3 + 7 + 15 = 25, which equals the weighted path cost 1·3 + 2·3 + 4·2 + 8·1 = 25.",
  },
  "17.8": {
    practice: "Appointments [0,4), [0,2), [2,4), [4,6). By earliest finish, take [0,2), then [2,4), then [4,6): 3 appointments, the maximum. A counterexample to taking the longest compatible appointment first: [0,4) is the longest, and choosing it leaves only [4,6), a total of 2.",
  },
  "18.1": {
    try: "Each subproblem returns the maximum of its half. The stopping conditions: an empty input has no maximum (throw or return a documented value), and a singleton returns its only element.",
    practice: "Split [4, 9, 1, 7] into [4, 9] and [1, 7]. The left half returns 9 and the right half returns 7. The combine step takes max(9, 7) = 9.",
  },
  "18.2": {
    try: "Binary search discards one half and has no merge stage, so T(n) = T(n/2) + 1. Merge sort solves both halves and merges them, so T(n) = 2T(n/2) + n.",
    practice: "<code>sum(lo, hi)</code>: base case, if <code>hi - lo == 1</code> return <code>a[lo]</code>. Divide: <code>mid = lo + (hi - lo) / 2</code>, solve <code>[lo, mid)</code> and <code>[mid, hi)</code>. Combine: add the two partial sums. For 8 values the depth is 3 and there are 7 additions.",
  },
  "18.3": {
    try: "Picking the half with the larger endpoint can miss the target: in sorted [1, 5, 9, 12] searching for 5, the right half [9, 12] has the larger endpoint, but 5 lives in the left half.",
    practice: "The recurrence is T(n) = 2T(n/2) + 5n. Dividing the input halves each subproblem, but each call still scans its whole input five times, so every level of the recursion costs 5n. With log n levels that is Θ(n log n). Splitting alone does not remove combine work.",
  },
  "18.4": {
    practice: "Merge sort on four keys: on the way down the root splits 4 keys into 2 + 2, then each pair splits into 1 + 1, which is 3 split events. On the way up, the two pairs of single keys are merged into two sorted pairs (2 merges), and those are merged into one sorted run of four (1 merge). That is 3 merge events in total.",
  },
  "18.5": {
    practice: "[3, 1, 7, 2]. Left half [3, 1] returns (min 1, max 3) using 1 comparison. Right half [7, 2] returns (min 2, max 7) using 1 comparison. The pairwise combine takes min(1, 2) = 1 and max(3, 7) = 7, which is 2 comparisons. In total 4 comparisons.",
  },
  "18.6": {
    try: "Sorted input with the first element as pivot puts nothing on the left and n − 1 on the right every time, so the recursion depth is n and the total cost is T(n) = T(n − 1) + n = Θ(n²).",
    practice: "At the second level of merge sort the two half-size sorts are independent, so they can run in parallel. The merge of the two sorted halves must wait until both halves are finished.",
  },
  "18.7": {
    try: "Buffered merge sort uses an O(n) auxiliary buffer plus O(log n) recursion stack. In-place partitioning (quicksort) needs no buffer and uses O(log n) expected stack, O(n) in the worst case.",
    practice: "Copying both halves at every call keeps copies of n + n/2 + n/4 + … ≈ 2n elements alive at the deepest point, on top of the caller's array. Passing index ranges with one reusable merge buffer needs only that n-element buffer plus O(log n) stack, so about half the memory and no repeated copying.",
  },
  "18.9": {
    try: "Compare elements in pairs first, which takes n/2 comparisons. The larger of each pair goes to the maximum candidates and the smaller to the minimum candidates. Finding the maximum among n/2 winners takes n/2 − 1 comparisons and the minimum among n/2 losers takes another n/2 − 1, so the total is 3n/2 − 2 for even n.",
    practice: "On a sorted 16-element array, binary search divides into one half and discards the other: 16 → 8 → 4 → 2 → 1, so 4 steps, T(n) = T(n/2) + 1. Merge sort divides into both halves and processes both: 4 levels with about 16 elements merged per level, T(n) = 2T(n/2) + n. Branching into one half gives a logarithmic recurrence, and branching into both halves with linear combine work gives n log n.",
  },
  "18.10": {
    practice: "[3, 1, 2, 0] has 5 inversions: (3,1), (3,2), (3,0), (1,0), (2,0). The left half [3, 1] has 1 and the right half [2, 0] has 1. Merging the sorted halves [1, 3] and [0, 2]: taking 0 from the right adds the 2 left elements still waiting (+2); taking 1, then taking 2 from the right with only 3 waiting adds +1; then 3 is taken. The crossing count is 3, and 1 + 1 + 3 = 5.",
  },
  "19.1": {
    try: "For fib(5), fib(3) is computed 2 times and fib(2) 3 times, so the plain recursion tree has 15 nodes while there are only 6 distinct states (fib(0) through fib(5)). Dynamic programming pays for the number of states, not the number of tree nodes.",
    practice: "Ways to climb with steps 1 or 2: ways(0) = 1, ways(1) = 1, ways(2) = 2, ways(3) = 3, ways(4) = 5. So there are 5 ways to climb four stairs. Plain recursion makes 5 calls for height 3 and 9 calls for height 4, because ways(4) calls ways(3) and ways(2), and ways(3) calls ways(2) again. The subproblems of height 3 are all reused inside height 4.",
  },
  "19.2": {
    practice: "Let <code>dp[a]</code> be the fewest coins that make exactly a. Base case: <code>dp[0] = 0</code>. For a = 6 with coins [1, 3, 4], <code>dp[6] = 1 + min(dp[5], dp[3], dp[2])</code>, one term per coin that fits. Since dp[5] = 2, dp[3] = 1 and dp[2] = 2, dp[6] = 2.",
  },
  "19.3": {
    practice: "When two routes enter the same cell, the cost of the rest of the path from that cell depends only on the cell and not on how you arrived, so the best suffix can be reused: that is optimal substructure. A rule that needs extra state: \"you may turn at most twice\" or \"never move right twice in a row\". Then the best suffix depends on the turns used or the last move, so the state must include them.",
  },
  "19.4": {
    try: "A one-dimensional prefix state (the best answer for the first i items or amount i) is enough when a decision depends only on position or amount, as in coin change. A visited-subset state is necessary when feasibility depends on which items have been used, as in the travelling salesman problem, where the set of visited cities must be remembered.",
    practice: "If the constraint depends on which colors have been used, the count alone cannot distinguish the sets {red, green} and {red, blue}: both have 2 colors used, but the colors still allowed differ. The state must record the set of used colors.",
  },
  "19.9": {
    practice: "Weights [2, 3, 4], values [4, 5, 7], capacity 5; one row per item over capacities 0–5. After item 1 (w 2, v 4): [0, 0, 4, 4, 4, 4]. After item 2 (w 3, v 5): [0, 0, 4, 5, 5, 9], where capacity 5 is dp[2] + 5 = 9. After item 3 (w 4, v 7): [0, 0, 4, 5, 7, 9], where capacity 5 gives max(9, dp[1] + 7 = 7) = 9. The best value is 9, from items 1 and 2 (weights 2 + 3 = 5). Each item is used at most once.",
  },
  "20.1": {
    try: "Take the independent-set problem on a graph. Decision: is there an independent set of size at least k? Search: produce such a set. Optimization: find the largest independent set. They are different questions, and a solver for one can be used to help answer the others, but this says nothing about how hard any of them is.",
    practice: "\"Find a shortest route\" asks for a route (or its length), so its output is a path or number: a search or optimization contract. \"Is a route of length at most ten possible?\" has a yes/no output, so it is the decision contract.",
  },
  "20.2": {
    try: "The capacity W is written with about log₂ W bits. A running time of O(W) is therefore O(2^b) for an encoding of b bits, which is exponential in the input length even though it is polynomial in the number W itself. This is called pseudo-polynomial time.",
    practice: "At n = 8, n³ = 512 and 2ⁿ = 256; at n = 32, n³ = 32,768 and 2ⁿ = 4,294,967,296. Increasing n by one multiplies 2ⁿ by 2, but only multiplies n³ by about (1 + 1/n)³, a tiny increase. At n = 8 the exponential is smaller, which is why tiny instances can mislead.",
  },
  "20.3": {
    try: "With integer edge weights up to a bound W, ask the decision question \"is there a solution of cost at most k?\" and binary search k between 0 and n·W. That takes O(log(nW)) decision calls and gives the optimum value. The solution itself can be recovered by testing edges one at a time.",
    practice: "Decision problem: given a graph G and an integer k, does G contain an independent set of at least k vertices? \"Yes\" means there are k vertices, no two of which are joined by an edge. \"No\" means no such set exists.",
  },
  "20.4": {
    try: "Enumerate every subset of the given size (at most 2ⁿ subsets) and test each one for the required property in polynomial time. It terminates because there are finitely many subsets. It answers yes as soon as one passes and answers no only after every subset has failed, so it is correct, though exponential in time.",
    practice: "Scan the list. If an element is less than 0, answer yes. If the scan ends without finding one, answer no. It terminates after at most n elements. For an empty list the loop body never runs, so the answer is no: there is no negative number.",
  },
  "20.5": {
    practice: "Graph reachability: given a graph and vertices s and t, run BFS from s and mark visited vertices; answer yes if t is marked. It runs in O(V + E) time. The graph's encoding has at least V + E symbols, so the time is polynomial in the actual input size, which puts the problem in P.",
  },
  "20.8": {
    practice: "To show A is NP-hard you must reduce a known NP-hard problem B to A, writing B ≤ₚ A: a polynomial-time transformation of B-instances into A-instances with the same answer, so a solver for A would solve B. The colleague's argument reduces A to B (A ≤ₚ B), which only shows A is no harder than B. The direction matters.",
  },
  "21.1": {
    try: "In Java, <code>1 &lt;&lt; 32</code> is 1, because an int shift count is masked to its low 5 bits and 32 &amp; 31 = 0. <code>1L &lt;&lt; 32</code> is 4,294,967,296. Check the bit index before shifting: 0 ≤ i &lt; 32 for an int (0 ≤ i &lt; 64 for a long).",
    practice: "Binary representation matters when you keep flags in a bitmask, test whether a number is a power of two, or count set bits. It does not matter when you sort names or add prices. Inspecting the bits of a mask lets you calculate how many options are on (the population count) and which ones.",
  },
  "21.2": {
    practice: "Positions are counted from the right, starting at 0, so 00101101 has bits 0, 2, 3 and 5 set. Test bit 3: <code>00101101 &amp; 00001000 = 00001000</code>, which is non-zero, so bit 3 is set; the value is unchanged. Clear bit 2: <code>00101101 &amp; 11111011 = 00101001</code>. Toggle bit 0: <code>00101001 ^ 00000001 = 00101000</code>.",
  },
  "21.3": {
    practice: "Take a = 2,000,000,000 and b = 2,000,000,000. The int sum is 4,000,000,000 − 4,294,967,296 = −294,967,296. Widen at an operand: <code>(long) a + b</code>. Casting the result, <code>(long) (a + b)</code>, is too late because the int addition has already overflowed before the cast happens.",
  },
};
