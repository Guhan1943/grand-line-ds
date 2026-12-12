(function(){
"use strict";
const STORAGE_KEY = "grandLineDSA.bookProgress.v1";
const LEGACY_KEY = "grandLineDSA";
const curriculum = window.GRAND_LINE_CURRICULUM || window.GRAND_LINE_BOOK_CURRICULUM || [];
const sectionMap = new Map();
curriculum.forEach(function(chapter){
  chapter.sections.forEach(function(section){
    sectionMap.set(section[0],{chapter:chapter,section:section});
  });
});
const lessons = {
    "2.1":{
      trace: "<strong>Chapter path dry run</strong><p>Track how the chapter builds its ideas:</p><ol><li>Define a recursive call.</li><li>Identify a base case and recursive case.</li><li>Visualize active call frames.</li><li>Compare recursion with iteration.</li><li>Use recursion in examples, then extend the idea to backtracking choices.</li></ol>",
      html: "<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.1: Introduction</strong></p>\n<h3>1. Concept: Introduction</h3><p>This chapter introduces <strong>recursion</strong>, which appears throughout later topics, and its related technique, <strong>backtracking</strong>.</p>\n<h3>2. Intuition</h3><p>Recursion and backtracking both decompose a problem into smaller decisions. The chapter first establishes how a single call works, then builds toward exploring multiple choices.</p>\n<h3>3. Source-aligned explanation</h3><p>We will first study how a method solves a problem by calling itself on a smaller problem. Then we will see how a search can explore choices and return to an earlier decision when a choice cannot lead to a solution.</p><p><strong>Chapter path:</strong> recursion definition → motivation → function structure → memory visualization → recursion versus iteration → examples → recursive problems → backtracking → backtracking examples and problems.</p><p>The source chapter proceeds from recursion definition and motivation to recursive function structure, memory visualization, recursion versus iteration, examples, problems and backtracking.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Complexity is introduced through the example algorithms later in the chapter. For recursion, count the number of calls and the maximum number of simultaneously active calls.</p>\n<h3>6. Common mistakes</h3><ul><li>Treating a recursive call as if it replaces the current call rather than creating a new active frame.</li><li>Skipping the base case or progress argument.</li></ul>\n\n<h3>8. Practice</h3><p>Draw the chapter path as a dependency chain. Mark which sections define recursion, which explain its cost, and which introduce backtracking.</p>\n\n\n<h2>Worked example and practice</h2><p><strong>Worked example.</strong> A recursive sum on [4,7,2] reduces remaining length 3→2→1→0, then returns 0→2→9→13.</p><p><strong>Try it.</strong> State the base case and decreasing quantity if the input is split at a midpoint instead.</p>\n<h2>Chapter 2 learning lab: recursion and backtracking</h2><p>For every recursive method, identify three things before tracing: the state represented by the parameters, the base case, and the measure that strictly decreases toward that base case. A call is safe only if progress is guaranteed for every reachable recursive branch.</p><pre><code>sum([4, 7, 2], n=3)\n  = 4 + sum([4, 7, 2], n=2)\n      = 7 + sum([4, 7, 2], n=1)\n          = 2 + sum([4, 7, 2], n=0)\n              = 0</code></pre><p>Unwinding returns <code>2</code>, then <code>9</code>, then <code>13</code>. The active calls occupy separate stack frames; a return resumes the caller immediately after its recursive call.</p><p>For backtracking, separate <em>choose</em>, <em>explore</em>, and <em>undo</em>. If a path list is shared, omitting the undo step leaks one branch's choices into the next branch. If the branching factor is b and depth is d, the search tree can contain O(b<sup>d</sup>) nodes; the active recursion path is O(d), excluding stored answers.</p><p><strong>Practice:</strong> draw the call stack for factorial(4), then explain which condition guarantees termination and what happens if the recursive argument does not move toward it.</p>\n</section>",
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.1: Introduction</strong></p>\n<h3>1. Concept: Introduction</h3><p>This chapter introduces <strong>recursion</strong>, which appears throughout later topics, and its related technique, <strong>backtracking</strong>.</p>\n<h3>2. Intuition</h3><p>Recursion and backtracking both decompose a problem into smaller decisions. The chapter first establishes how a single call works, then builds toward exploring multiple choices.</p>\n<h3>3. Source-aligned explanation</h3><p>We will first study how a method solves a problem by calling itself on a smaller problem. Then we will see how a search can explore choices and return to an earlier decision when a choice cannot lead to a solution.</p><p><strong>Chapter path:</strong> recursion definition → motivation → function structure → memory visualization → recursion versus iteration → examples → recursive problems → backtracking → backtracking examples and problems.</p><p>The source chapter proceeds from recursion definition and motivation to recursive function structure, memory visualization, recursion versus iteration, examples, problems and backtracking.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Complexity is introduced through the example algorithms later in the chapter. For recursion, count the number of calls and the maximum number of simultaneously active calls.</p>\n<h3>6. Common mistakes</h3><ul><li>Treating a recursive call as if it replaces the current call rather than creating a new active frame.</li><li>Skipping the base case or progress argument.</li></ul>\n\n<h3>8. Practice</h3><p>Draw the chapter path as a dependency chain. Mark which sections define recursion, which explain its cost, and which introduce backtracking.</p>\n\n\n<h2>Worked example and practice</h2><p><strong>Worked example.</strong> A recursive sum on [4,7,2] reduces remaining length 3→2→1→0, then returns 0→2→9→13.</p><p><strong>Try it.</strong> State the base case and decreasing quantity if the input is split at a midpoint instead.</p>\n</section>",
      trace:"<strong>Chapter path dry run</strong><p>Track how the chapter builds its ideas:</p><ol><li>Define a recursive call.</li><li>Identify a base case and recursive case.</li><li>Visualize active call frames.</li><li>Compare recursion with iteration.</li><li>Use recursion in examples, then extend the idea to backtracking choices.</li></ol>"
    },
    "2.2":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.2: What is Recursion?</strong></p>\n<h3>1. Concept: What is Recursion?</h3><p><strong>Definition:</strong> a method is recursive when it calls itself. It solves a problem by calling a copy of itself to work on a smaller problem.</p>\n<h3>2. Intuition</h3><p>A recursive call delegates a smaller version of the same task. The input must move toward a base case so the calls eventually stop.</p>\n<h3>3. Source-aligned explanation</h3><p>The smaller inputs must move toward a stopping condition called the <strong>base case</strong>. Without progress toward a base case, calls may continue until Java throws <code>StackOverflowError</code>.</p><p>Example: printing n down to 1. Each call handles the current n and delegates n − 1 to the next call. The method rejects negative n, and zero produces no output. Use small inputs for this trace because a long chain of valid calls can still exceed Java’s stack limit.</p><p>A recursive function calls itself on a smaller input. The base case answers a smallest instance directly; the recursive case makes progress toward that base case.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>If each call decreases n by one until zero, there are Θ(n) calls and Θ(n) call-stack space. Different recursive branching patterns can have very different total call counts.</p>\n<h3>6. Common mistakes</h3><ul><li>Writing a recursive call that does not make the input smaller or otherwise move toward termination.</li><li>Using a base case that does not cover the smallest valid input.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>What is Recursion?</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Implement a method that prints n down to 1. State the base case, recursive argument and output for n = 3.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>What is Recursion?</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      code:"static void printDown(int n) {\n    if (n < 0) {\n        throw new IllegalArgumentException(\"n must be nonnegative\");\n    }\n    if (n == 0) {\n        return; // Base case: no smaller work remains.\n    }\n\n    System.out.println(n);\n    printDown(n - 1); // Recursive step: smaller input.\n}",
      trace:"<strong>Dry run: printDown(3)</strong><br>printDown(3): print 3, call printDown(2)<br>printDown(2): print 2, call printDown(1)<br>printDown(1): print 1, call printDown(0)<br>printDown(0): base case returns<br>Output: 3, 2, 1. Calls then finish in reverse order.<br>Boundary checks: printDown(0) prints nothing. printDown(-1) throws IllegalArgumentException before making a recursive call."
    },
    "2.3":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.3: Why Recursion?</strong></p>\n<h3>1. Concept: Why Recursion?</h3><p>The book motivates recursion because it can make code shorter and easier to express when a task consists of similar subtasks. Sorting, searching and traversal are examples.</p>\n<h3>2. Intuition</h3><p>Recursion is most natural when the problem contains repeated structure, such as subtrees or smaller ranges of the same array.</p>\n<h3>3. Source-aligned explanation</h3><p>Think about a tree: visiting a node and then processing its child subtrees repeats the same task on smaller structures. Recursion expresses that shape directly.</p><p>However, recursive calls have stack-frame overhead. We will choose recursion when it clarifies the structure, not merely because it is possible.</p><p>The book lists sorting, searching and traversal as contexts where similar subproblems appear repeatedly. Recursion is useful when it expresses that structure clearly, but it has call overhead.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Recursion is not automatically faster. Count total calls and depth separately; a method may have linear depth but exponential total calls.</p>\n<h3>6. Common mistakes</h3><ul><li>Choosing recursion only to make code shorter without checking call overhead and depth.</li><li>Using recursion where a simple loop expresses the repeated work more clearly.</li></ul>\n\n<h3>8. Practice</h3><p>Choose one problem with repeated smaller subtasks and explain why recursion expresses its structure. Then name one cost of that choice.</p>\n\n\n<h2>Worked example and practice</h2><p><strong>Worked example.</strong> For a file tree, each directory asks its children for totals and adds them. A file returns its own size immediately.</p><p><strong>Try it.</strong> Define what should happen on a symbolic link back to an ancestor; explain why a base case alone is not enough for cycles.</p>\n</section>",
      trace:"<strong>Illustrative recursive structure: tree traversal</strong><pre>      A\n     / \\\n    B   C</pre><p>Visit A, then apply the same traversal task to subtree B and subtree C. The repeated operation is the same; the input subtree becomes smaller at each recursive step.</p>"
    },
    "2.4":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.4: Format of a Recursive Function</strong></p>\n<h3>1. Concept: Format of a Recursive Function</h3><p>Every recursive method has two logical parts:</p>\n<h3>2. Intuition</h3><p>A recursive method needs a stopping condition and a step that makes progress toward it.</p>\n<h3>3. Source-aligned explanation</h3><ul><li><strong>Base case:</strong> a case that can be answered without another recursive call.</li><li><strong>Recursive case:</strong> reduces the original problem and calls the method again.</li></ul><p>Factorial follows the definition n! = n × (n − 1)! with 0! = 1. The input must be non-negative.</p><p>The Java example uses <code>long</code>, so it accepts 0 through 20. The value of 20! fits in a signed <code>long</code>, but 21! exceeds <code>Long.MAX_VALUE</code>. Reject larger inputs and negative inputs before recursing.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>The recursive factorial method performs Θ(n) multiplications and uses Θ(n) call-stack space. The base case stops one more recursive call.</p>\n<h3>6. Common mistakes</h3><ul><li>Forgetting a base case.</li><li>Using the wrong recursive argument, so the input does not approach the base case.</li><li>Not checking invalid inputs such as negative factorial arguments.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Format of a Recursive Function</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Trace factorial(4) and explain why the multiplication happens while calls return. Check the results for 0 and 20, and the errors for −1 and 21.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Format of a Recursive Function</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      code:"static long factorial(int n) {\n    if (n < 0 || n > 20) {\n        throw new IllegalArgumentException(\"n must be between 0 and 20\");\n    }\n    if (n <= 1) {\n        return 1; // Base case: 0! and 1! are 1.\n    }\n    return n * factorial(n - 1); // Smaller factorial.\n}",
      trace:"<strong>Dry run: factorial(4)</strong><br>factorial(4) = 4 × factorial(3)<br>factorial(3) = 3 × factorial(2)<br>factorial(2) = 2 × factorial(1)<br>factorial(1) = 1<br>Return: 2 × 1 = 2 → 3 × 2 = 6 → 4 × 6 = 24."
    },
    "2.5":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.5: Recursion and Memory (Visualization)</strong></p>\n<h3>1. Concept: Recursion and Memory (Visualization)</h3><p>Each active recursive call has its own stack frame containing its parameters and local variables. A new frame is placed on the call stack for each call. When a call returns, its frame is removed.</p>\n<h3>2. Intuition</h3><p>The call stack remembers unfinished work. The newest call must finish before its caller can continue.</p>\n<h3>3. Source-aligned explanation</h3><pre>CALLING (stack grows)       RETURNING\nfactorial(4)                factorial(1) = 1\n  factorial(3)                factorial(2) = 2 × 1\n    factorial(2)              factorial(3) = 3 × 2\n      factorial(1)            factorial(4) = 4 × 6\n</pre><p>This is last-in, first-out behavior. Deep recursion consumes stack space proportional to the maximum call depth.</p><p>Each active call owns a stack frame with its parameters and local variables. Returning removes the most recently created frame first.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>For factorial(n), maximum active frame count is Θ(n), so call-stack space is Θ(n). The stack grows with maximum depth, not simply with the total number of calls.</p>\n<h3>6. Common mistakes</h3><ul><li>Assuming local variables are shared across calls; each active frame has its own parameters and locals.</li><li>Confusing the deepest active call with the total number of calls.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Recursion and Memory (Visualization)</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Draw the active stack frames for factorial(4). Write each frame's parameter and the pending multiplication.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Recursion and Memory (Visualization)</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Worked trace: factorial(4) call stack</strong>\n<table><thead><tr><th>Call pushed</th><th>Pending operation</th><th>Stack (bottom → top)</th></tr></thead><tbody><tr><td>factorial(4)</td><td>4 × factorial(3)</td><td>[4]</td></tr><tr><td>factorial(3)</td><td>3 × factorial(2)</td><td>[4,3]</td></tr><tr><td>factorial(2)</td><td>2 × factorial(1)</td><td>[4,3,2]</td></tr><tr><td>factorial(1)</td><td>Base returns 1</td><td>[4,3,2,1]</td></tr><tr><td>Return to factorial(2)</td><td>2 × 1 = 2</td><td>[4,3]</td></tr><tr><td>Return to factorial(3)</td><td>3 × 2 = 6</td><td>[4]</td></tr><tr><td>Return to factorial(4)</td><td>4 × 6 = 24</td><td>[]</td></tr></tbody></table>\n<p>Each call has its own parameter value and pending multiplication. A frame is removed when that call returns.</p>",
    },
    "2.6":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.6: Recursion versus Iteration</strong></p>\n<h3>1. Concept: Recursion versus Iteration</h3><p>The book compares recursion and iteration. Recursion stops at a base case and uses a stack frame per active call. Iteration repeats while a condition remains true and does not create a new method frame per iteration.</p>\n<h3>2. Intuition</h3><p>Recursion and iteration can compute the same result, but they store progress differently: call frames versus loop variables.</p>\n<h3>3. Source-aligned explanation</h3><p>Recursive code can mirror the problem naturally, but function-call overhead and stack limits matter. Iterative code is often more memory-efficient for simple repetition. Some iterative solutions need an explicit stack to simulate recursive behavior.</p><p>In Java, an explicit <code>Deque</code> is commonly used when we want stack behavior without relying on the call stack.</p><p>Recursion requires one call frame per active call. Iteration repeats a loop without creating a new frame for every iteration; an explicit Deque can simulate stack behavior.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>The iterative factorial example performs Θ(n) multiplications with O(1) auxiliary space. Its recursive counterpart uses Θ(n) call-stack space.</p>\n<h3>6. Common mistakes</h3><ul><li>Comparing recursive and iterative code without comparing auxiliary space.</li><li>Assuming an iterative conversion is always simpler when an explicit stack is required.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Recursion versus Iteration</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Compare the recursive and iterative factorial methods on the same inputs. Both accept 0 through 20 to keep the result within Java’s signed <code>long</code>. Each returns 1 for zero and rejects −1 and 21. Explain why they use different amounts of auxiliary space.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Recursion versus Iteration</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      code:"static long factorialIterative(int n) {\n    if (n < 0 || n > 20) {\n        throw new IllegalArgumentException(\"n must be between 0 and 20\");\n    }\n    long result = 1;\n    for (int value = 2; value <= n; value++) {\n        result *= value;\n    }\n    return result;\n}",
      trace:"<strong>Worked comparison: factorial(4)</strong>\n<table><thead><tr><th>Recursive version</th><th>Iterative version</th></tr></thead><tbody><tr><td>factorial(4) waits for factorial(3)</td><td>result starts at 1</td></tr><tr><td>factorial(3) waits for factorial(2)</td><td>value = 2 → result = 2</td></tr><tr><td>factorial(2) waits for factorial(1)</td><td>value = 3 → result = 6</td></tr><tr><td>factorial(1) returns 1</td><td>value = 4 → result = 24</td></tr><tr><td>Unwind: 2, then 6, then 24</td><td>The loop ends and returns 24</td></tr></tbody></table>\n<p>Both take Θ(n) multiplications. The recursive version uses Θ(n) call-stack space; the iterative version uses O(1) auxiliary space.</p>",
    },
    "2.7":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.7: Notes on Recursion</strong></p>\n<h3>1. Concept: Notes on Recursion</h3><p>Key rules from the book:</p>\n<h3>2. Intuition</h3><p>The key safety question is whether every possible recursive path reaches a base case.</p>\n<h3>3. Source-aligned explanation</h3><ul><li>Recursive algorithms have recursive cases and base cases.</li><li>Every recursive path must eventually reach a base case.</li><li>Iterative solutions are generally more efficient because recursive calls have overhead.</li><li>A recursive algorithm can be simulated with an explicit stack.</li><li>Some problems are naturally expressed recursively; others are not.</li></ul><p>Interview habit: identify the base case, prove that every recursive call makes progress, and calculate maximum call depth.</p><p>Every recursive branch must reach a base case. A recursive call should reduce the problem, and a recursive process can often be simulated with an explicit stack.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Maximum recursion depth determines call-stack space. An explicit stack moves that storage from the runtime call stack to a data structure but does not remove the need to store pending work.</p>\n<h3>6. Common mistakes</h3><ul><li>Failing to prove that every recursive path terminates.</li><li>Ignoring worst-case call depth and possible StackOverflowError.</li></ul>\n\n<h3>8. Practice</h3><p>For a recursive function, identify the base case and show that each recursive call reduces a measure that cannot decrease forever.</p>\n\n\n<h2>Worked example and practice</h2><p><strong>Worked example.</strong> Calling f(n−1) terminates for positive n if f(0) stops. Passing n=-1 never reaches 0 under that recurrence.</p><p><strong>Try it.</strong> Write a domain guard and estimate maximum stack depth for 10,000 recursive calls.</p>\n</section>",
      trace:"<strong>Termination check: printDown(3)</strong><table><thead><tr><th>Call</th><th>Argument</th><th>Next action</th></tr></thead><tbody><tr><td>1</td><td>3</td><td>Print 3; call 2</td></tr><tr><td>2</td><td>2</td><td>Print 2; call 1</td></tr><tr><td>3</td><td>1</td><td>Print 1; call 0</td></tr><tr><td>4</td><td>0</td><td>Base case returns</td></tr></tbody></table><p>The argument decreases by one on each recursive step and reaches zero.</p>"
    },
    "2.8":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.8: Example Algorithms of Recursion</strong></p>\n<h3>1. Concept: Example Algorithms of Recursion</h3>\n<p>Recursive algorithms differ in how many calls they make and how quickly the input of each call shrinks. Factorial makes one call on <code>n−1</code>. Binary search makes at most one call on half of a sorted range. Merge sort recurses on both halves and merges their results. Towers of Hanoi makes two calls on <code>n−1</code> disks, with a move of the largest disk between the calls.</p><p>Choose between recursion and an explicit worklist by asking which pending work you need to process next. Depth-first search follows a branch before returning to earlier choices. Standard breadth-first search keeps a FIFO queue of discovered vertices, so it processes the frontier one distance at a time.</p>\n<h3>Worked example</h3>\n<p>Let A link to B and C, and B link to D. Recursively visiting neighbors in listed order gives depth-first order <code>A, B, D, C</code>. In breadth-first search, processing A queues B and C before anything else. Processing B queues D behind C. The resulting order is <code>A, B, C, D</code>. If the graph may have cycles, mark vertices when first discovered.</p>\n<h3>3. Source-aligned explanation</h3>\n<p>The book also surveys Fibonacci, quicksort, tree traversal, divide and conquer, dynamic programming and backtracking. Match the pattern to the task: recurse on each child subtree for depth-first tree traversal, combine independent sorted halves for merge sort, and reuse solved overlapping subproblems in memoized Fibonacci.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3>\n<p>Distinguish depth from total calls. With eight elements, merge sort splits through sizes 8, 4, 2 and 1. Its depth is logarithmic, but it has calls on both halves and linear combined merging work at each non-base level.</p>\n<h3>6. Common mistakes</h3><ul><li>Applying the same recurrence to unrelated recursive algorithms.</li><li>Forgetting that recursion examples can branch into multiple subproblems.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Example Algorithms of Recursion</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Choose two examples from this section and write their base case, recursive step and recurrence or call-depth measure.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Example Algorithms of Recursion</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Worked comparison: recursive call patterns</strong>\n<table><thead><tr><th>Algorithm</th><th>Recursive structure</th><th>Key observation</th></tr></thead><tbody><tr><td>Factorial</td><td>One call on n−1</td><td>Linear chain of calls</td></tr><tr><td>Binary search</td><td>One call on half the range</td><td>Logarithmic depth</td></tr><tr><td>Merge sort</td><td>Two calls on half-size ranges</td><td>Independent subproblems combined</td></tr><tr><td>Hanoi</td><td>Two calls on n−1 disks</td><td>Exponential number of moves</td></tr></tbody></table>",
    },
    "2.9":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.9: Recursion: Problems & Solutions</strong></p>\n<h3>1. Concept: Recursion: Problems & Solutions</h3><p>The book's recursion problem set contains two numbered questions: <strong>Towers of Hanoi</strong> and checking whether an array is sorted using recursion. Both are indexed below in the original order.</p>\n<h3>2. Intuition</h3><p>The problem set applies recursive definitions to a concrete process and to checking a property across an array.</p>\n<h3>3. Source-aligned explanation</h3><p><strong>Towers of Hanoi rules:</strong> move one disk at a time; only move the top disk of a rod; never place a larger disk on a smaller disk. To move n disks, move n − 1 to the auxiliary rod, move the largest disk to the destination, then move n − 1 onto it.</p><p>The source problem set contains Towers of Hanoi and recursive sorted-array checking. Hanoi moves n−1 disks aside, moves the largest disk, then moves n−1 disks onto the destination.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>Towers of Hanoi uses 2ⁿ−1 moves (Θ(2ⁿ)) and Θ(n) maximum recursion depth. Recursive sortedness checking uses Θ(n) time and Θ(n) call-stack space.</p>\n<h3>6. Common mistakes</h3><ul><li>Violating the one-disk-at-a-time or size-order rule in Hanoi.</li><li>Checking only one adjacent pair instead of verifying the whole sorted suffix.</li></ul>\n\n<h3>8. Practice</h3><p>Trace Towers of Hanoi for two disks, then write the recursive call order for three disks.</p>\n\n\n<h2>Worked example and practice</h2><p><strong>Worked example.</strong> For [1,4,4,2], adjacent tests at indices 0 and 1 pass, but 4≤2 fails at index 2. Nondecreasing order allows equal neighbors.</p><p><strong>Try it.</strong> Trace the recursive check on [], [9], and [9,8]. Compare its O(n) worst-case stack space with an iterative check.</p>\n</section>",
      code:"static void hanoi(int n, char from, char auxiliary, char to) {\n    if (n == 0) return;\n    hanoi(n - 1, from, to, auxiliary);\n    System.out.println(\"Move disk \" + n + \" from \" + from + \" to \" + to);\n    hanoi(n - 1, auxiliary, from, to);\n}",
      trace:"<strong>Complexity:</strong> T(n) = 2T(n − 1) + O(1), so the number of moves is 2ⁿ − 1 and time is Θ(2ⁿ). Maximum recursion depth is n, so auxiliary call-stack space is O(n)."
    },
    "2.10":{
      html:"<section>\n<h2>Concept</h2><p>Backtracking searches a tree of decisions. Each node represents a partial solution; a branch is abandoned once its choices cannot lead to a valid result.</p>\n<h2>Invariant</h2><p>At entry to a recursive call, the saved prefix has exactly depth chosen values and satisfies every constraint already testable. Undo a mutable choice after exploring it, including on failure.</p>\n<h2>Algorithm and Java</h2><p>Order the steps: check completion, enumerate candidates, reject invalid choices, record the candidate, recurse, then restore state. In N-Queens, rows are levels and occupied columns/diagonals prune branches. In the Java warmup, a bit mask is represented by a string prefix and a run of two 1s is pruned.</p>\n<h2>Complexity and edge cases</h2><p>Without pruning a branching factor b over d levels gives O(bᵈ) candidate nodes. The visited subset depends on constraints; the stack is O(d). Copying output costs the sum of its lengths. The example returns one empty string for length zero and rejects negative length.</p>\n<h2>Practice</h2><p>Draw the length-three search tree. Mark which prefixes are pruned and why. Then read the N-Queens implementation in lesson 2.11 and replace the prefix condition with column and diagonal tests.</p>\n</section>",
      trace:"<p>Generate length 3 without adjacent 1s. After prefix 1, trying another 1 is rejected before exploring any third bit. Left-to-right traversal yields 000, 001, 010, 100, 101.</p>",
      code:"import java.util.ArrayList;\nimport java.util.List;\n\npublic class ConstrainedBits {\n    public static List<String> generate(int length) {\n        if (length < 0) throw new IllegalArgumentException(\"negative length\");\n        List<String> results = new ArrayList<>();\n        explore(length, new StringBuilder(), results);\n        return results;\n    }\n\n    private static void explore(int length, StringBuilder prefix, List<String> results) {\n        int depth = prefix.length();\n        if (depth == length) { results.add(prefix.toString()); return; }\n        for (char choice = '0'; choice <= '1'; choice++) {\n            if (choice == '1' && depth > 0 && prefix.charAt(depth - 1) == '1') continue;\n            prefix.append(choice);\n            explore(length, prefix, results);\n            prefix.setLength(depth);\n        }\n    }\n}"
    },
    "2.12":{
      html:"<section>\n<h2>Source problems 3–6</h2><ul><li><strong>3. Binary strings:</strong> choose 0 or 1 at each position. Include the empty string at n = 0. Time Θ(n·2ⁿ) if printing strings; stack O(n).</li><li><strong>4. k-ary strings:</strong> generalize the candidate loop to 0 through k−1. Return arrays of digits so values ≥10 stay unambiguous. Θ(n·kⁿ) output work; O(n) stack.</li><li><strong>5. Largest region:</strong> scan for unvisited 1s, then traverse all eight neighboring directions. Mark before scheduling. O(rows·cols) time and worst-case auxiliary space.</li><li><strong>6. Recurrence:</strong> for <code>T(n) = 2T(n−1) + 2ⁿ</code> with constant positive base cost, each of the n nonbase levels contributes 2ⁱ·2ⁿ⁻ⁱ = 2ⁿ. The final level has 2ⁿ leaves. If T(0) = 1, the total is (n+1)·2ⁿ, which is Θ(n·2ⁿ).</li></ul>\n<h2>Compare the searches</h2><p>String enumeration restores a modified prefix and can revisit a position through other prefixes. Region traversal instead marks each cell permanently for that traversal. Undoing visited marks in flood fill can revisit cycles and overcount.</p>\n<h2>Practice</h2><p>Change the region search to four-neighbor connectivity and explain why a diagonal-only board changes result. In the generator, add a condition that forbids two adjacent copies of the largest digit.</p>\n</section>",
      code:"import java.util.ArrayDeque;\nimport java.util.Deque;\nimport java.util.function.Consumer;\n\npublic class BacktrackingProblems {\n    public static void strings(int length, int radix, Consumer<int[]> output) {\n        if (length < 0 || radix <= 0) throw new IllegalArgumentException();\n        generate(new int[length], 0, radix, output);\n    }\n\n    private static void generate(int[] digits, int index, int radix, Consumer<int[]> output) {\n        if (index == digits.length) { output.accept(digits.clone()); return; }\n        for (int digit = 0; digit < radix; digit++) {\n            digits[index] = digit;\n            generate(digits, index + 1, radix, output);\n        }\n    }\n\n    public static int largestRegion(int[][] grid) {\n        if (grid.length == 0) return 0;\n        int columns = grid[0].length, best = 0;\n        boolean[][] visited = new boolean[grid.length][columns];\n        for (int[] row : grid) if (row.length != columns) throw new IllegalArgumentException(\"ragged grid\");\n        for (int row = 0; row < grid.length; row++) {\n            for (int column = 0; column < columns; column++) {\n                if (grid[row][column] == 1 && !visited[row][column]) {\n                    best = Math.max(best, flood(grid, visited, row, column));\n                }\n            }\n        }\n        return best;\n    }\n\n    private static int flood(int[][] grid, boolean[][] visited, int row, int column) {\n        Deque<int[]> stack = new ArrayDeque<>();\n        visited[row][column] = true;\n        stack.push(new int[]{row, column});\n        int size = 0;\n        while (!stack.isEmpty()) {\n            int[] cell = stack.pop();\n            size++;\n            for (int dr = -1; dr <= 1; dr++) {\n                for (int dc = -1; dc <= 1; dc++) {\n                    int r = cell[0] + dr, c = cell[1] + dc;\n                    if (r < 0 || r >= grid.length || c < 0 || c >= grid[r].length\n                            || grid[r][c] != 1 || visited[r][c]) continue;\n                    visited[r][c] = true;\n                    stack.push(new int[]{r, c});\n                }\n            }\n        }\n        return size;\n    }\n}",
      trace:"<p>For the board below, the cells (0,0), (0,2), (1,1), (1,2) form one region. The cells (2,3), (3,2), (3,3) also touch that region diagonally through (1,2)→(2,3). The largest size is therefore 7; (3,0) is isolated.</p><pre>1 0 1 0\n0 1 1 0\n0 0 0 1\n1 0 1 1</pre>"
    },
    "2.11":{
      html:"<section>\n<h2>Backtracking applications</h2><p>In the reference, this section surveys search spaces including generated strings, N-Queens, knapsack, Hamiltonian cycles and graph coloring. In each case, define a partial solution, legal next choices, and a completion test before writing recursion.</p>\n<h2>N-Queens invariant</h2><p>Place one queen per row on an n × n board. When solve(row) starts, exactly the preceding rows are occupied and none of their queens attack each other. A column and the two diagonals are identified by c, row − c + n − 1, and row + c.</p>\n<h2>From exhaustive search to pruning</h2><p>A generator that tries all n column choices independently in every row examines nⁿ complete assignments. A backtracker checks column and diagonal occupancy before descending. Mark a legal choice, recurse, then clear the three marks. At row n, copy the chosen columns before the working array is reused.</p>\n<h2>Cost and boundaries</h2><p>The search has at most n! full column permutations before diagonal pruning. Scanning n candidate columns per legal prefix gives an O(n·n!) upper bound, plus Θ(n) to copy each of S results. Working memory is O(n) for the stack and occupancy arrays. Stored results occupy Θ(nS). The empty board has one empty arrangement; n = 1 has one, and n = 2 or 3 has none.</p>\n<h2>Practice</h2><p>For n = 4, justify why starting at column 0 fails. Then change the routine to count boards without storing them. Explain when symmetric branches may be counted twice and when a middle column needs separate treatment.</p>\n</section>",
      trace:"<strong>Search on a 4 × 4 board</strong>\n<table><thead><tr><th>Columns placed so far</th><th>Next action</th></tr></thead><tbody>\n<tr><td>[0, 2]</td><td>Row 2 has no legal column. Undo column 2 in row 1.</td></tr>\n<tr><td>[0, 3, 1]</td><td>Row 3 has no legal column. Undo back to row 0 and advance.</td></tr>\n<tr><td>[1, 3, 0, 2]</td><td>All rows filled. Copy this board, then continue searching.</td></tr>\n<tr><td>[2, 0, 3, 1]</td><td>The second and final board for n = 4.</td></tr>\n</tbody></table>",
      code:"import java.util.ArrayList;\nimport java.util.List;\n\npublic class NQueens {\n    public static List<List<Integer>> allBoards(int n) {\n        if (n < 0) throw new IllegalArgumentException(\"negative board size\");\n        if (n == 0) return List.of(List.of());\n        List<List<Integer>> boards = new ArrayList<>();\n        solve(0, new int[n], new boolean[n], new boolean[2 * n - 1],\n                new boolean[2 * n - 1], boards);\n        return boards;\n    }\n\n    private static void solve(int row, int[] placement, boolean[] columns,\n                              boolean[] down, boolean[] up, List<List<Integer>> boards) {\n        int n = placement.length;\n        if (row == n) {\n            List<Integer> board = new ArrayList<>(n);\n            for (int col : placement) board.add(col);\n            boards.add(board);\n            return;\n        }\n        for (int col = 0; col < n; col++) {\n            int downIndex = row - col + n - 1;\n            int upIndex = row + col;\n            if (columns[col] || down[downIndex] || up[upIndex]) continue;\n            placement[row] = col;\n            columns[col] = down[downIndex] = up[upIndex] = true;\n            solve(row + 1, placement, columns, down, up, boards);\n            columns[col] = down[downIndex] = up[upIndex] = false;\n        }\n    }\n}"
    }
  };

      // Source-audit additions for Chapter 2: explicit traces for the book's
      // memory, iteration and backtracking sections. These supplement the
      // existing section-specific explanations without changing section order.
      lessons["2.5"].trace = "<strong>Call-stack dry run: factorial(4)</strong><p>Each call waits for the smaller factorial to return. The active frames grow until the base case, then unwind in last-in, first-out order.</p><table><thead><tr><th>Phase</th><th>Active calls / action</th><th>Result</th></tr></thead><tbody><tr><td>Call</td><td>factorial(4) → factorial(3) → factorial(2) → factorial(1)</td><td>Four frames are active</td></tr><tr><td>Base</td><td>factorial(1) returns</td><td>1</td></tr><tr><td>Return</td><td>factorial(2) computes 2 × 1</td><td>2</td></tr><tr><td>Return</td><td>factorial(3) computes 3 × 2</td><td>6</td></tr><tr><td>Return</td><td>factorial(4) computes 4 × 6</td><td>24</td></tr></tbody></table><p>At the deepest point, four calls are active. For input n, this implementation uses O(n) call-stack space.</p>";
      lessons["2.6"].trace = "<strong>Compare factorial(4)</strong><table><thead><tr><th>Recursive version</th><th>Iterative version</th></tr></thead><tbody><tr><td>factorial(4) calls factorial(3)</td><td>result = 1</td></tr><tr><td>factorial(3) calls factorial(2)</td><td>value = 2; result = 2</td></tr><tr><td>factorial(2) calls factorial(1)</td><td>value = 3; result = 6</td></tr><tr><td>factorial(1) returns 1</td><td>value = 4; result = 24</td></tr><tr><td>Calls unwind to return 24</td><td>Loop ends and returns 24</td></tr></tbody></table><p>Both perform O(n) multiplications. The recursive version uses O(n) call-stack space; the loop uses O(1) auxiliary space. This is the book's general trade-off: recursion can express the structure naturally, while iteration often avoids per-call overhead.</p>";


      lessons["2.9"].html = lessons["2.9"].html.replace("<h3>5. Complexity analysis</h3>", "<h3>Java example: recursive sortedness check</h3><pre class=\"java-code\">static boolean isSorted(int[] a, int index) {\n    if (index >= a.length - 1) return true;\n    if (a[index] > a[index + 1]) return false;\n    return isSorted(a, index + 1);\n}</pre><p><strong>Source behavior:</strong> compare adjacent values and recursively verify the suffix. An empty or one-element array is sorted.</p><h3>5. Complexity analysis</h3>");

Object.assign(lessons, window.GRAND_LINE_CHAPTER1_LESSONS || {}, window.GRAND_LINE_REMAINING_LESSONS || {});
const STATUS_LABELS = {
  "not-started":"Not started",
  "in-progress":"In progress",
  "studied":"Studied",
  "mastered":"Mastered"
};
let progress = loadProgress();

function loadProgress(){
  let stored = null;
  try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch(e) {}
  if(stored && typeof stored === "object"){
    return {
      current: sectionMap.has(stored.current) ? stored.current : "1.1",
      statuses: stored.statuses && typeof stored.statuses === "object" ? stored.statuses : {}
    };
  }
  // Migrate the previous book-only markers without carrying over the old
  // dashboard, quest, XP, streak or cloud-sync data.
  let legacy = {};
  try { legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "{}"); } catch(e) {}
  const oldBook = legacy.bookProgress || {};
  const statuses = {};
  Object.keys(oldBook.studied || {}).forEach(function(id){
    if(oldBook.studied[id] && sectionMap.has(id)) statuses[id] = "studied";
  });
  return {
    current: sectionMap.has(oldBook.current) ? oldBook.current : "1.1",
    statuses: statuses
  };
}
function saveProgress(){
  localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));
  window.dispatchEvent(new CustomEvent("grand-line:learning-progress-updated"));
  document.dispatchEvent(new CustomEvent("grand-line:learning-progress-updated"));
}
function getStatus(id){
  return STATUS_LABELS[progress.statuses[id]] ? progress.statuses[id] : "not-started";
}
function countStatus(status){
  let total = 0;
  sectionMap.forEach(function(item,id){ if(getStatus(id) === status) total++; });
  return total;
}
function updateSummary(){
  document.getElementById("statChapters").textContent = (window.GRAND_LINE_DOMAINS || []).length;
  document.getElementById("statSections").textContent = (window.GRAND_LINE_TOPICS || []).length;
  document.getElementById("statStudied").textContent = countStatus("studied");
  document.getElementById("statMastered").textContent = countStatus("mastered");
}
function setStatus(id,status){
  if(!sectionMap.has(id) || !STATUS_LABELS[status]) return;
  progress.statuses[id] = status;
  saveProgress();
  updateSummary();
  renderRoadmap();
  if(progress.current === id) renderLesson();
}
function selectSection(id,scroll){
  if(!sectionMap.has(id)) return;
  progress.current = id;
  saveProgress();
  renderLesson();
  renderRoadmap();
  if(scroll){
    if(window.GrandLineWorkspace&&window.GrandLineWorkspace.getCurrentPage()==="curriculum")window.GrandLineWorkspace.navigate("lesson");
    window.setTimeout(function(){const panel=document.getElementById("lessonPanel");if(panel)panel.scrollIntoView({behavior:"smooth",block:"start"});},0);
  }
}
function renderLesson(){
  const item = sectionMap.get(progress.current) || sectionMap.get("1.1");
  if(!item) return;
  document.getElementById("lessonTitle").textContent = item.section[0] + " · " + item.section[1];
  document.getElementById("lessonChapter").textContent = "Module " + item.chapter.number + " · " + item.chapter.title;
  document.getElementById("currentStatus").value = getStatus(item.section[0]);
  const body = document.getElementById("lessonBody");
  const code = document.getElementById("lessonCode");
  const trace = document.getElementById("lessonTrace");
  code.hidden = true; trace.hidden = true; code.textContent = ""; trace.innerHTML = "";
  const lesson = lessons[item.section[0]];
  if(lesson){
    body.innerHTML = (lesson.html || "") + ((window.GRAND_LINE_PROBLEM_SETS || {})[item.section[0]] || "");
    body.querySelectorAll(".practice-start a").forEach((link) => link.addEventListener("click", (event) => {
      event.preventDefault();
      document.getElementById(link.hash.slice(1))?.scrollIntoView();
    }));
    body.querySelectorAll(".practice-prerequisite a").forEach((link) => link.addEventListener("click", (event) => {
      event.preventDefault();
      selectSection(link.pathname.split("/").pop(), true);
    }));
    const codeExample = [lesson.code, ((window.GRAND_LINE_PROBLEM_CODE || {})[item.section[0]])].filter(Boolean).join("\n\n");
    if(codeExample){code.textContent = codeExample;code.hidden = false;}
    if(lesson.trace){trace.innerHTML = lesson.trace;trace.hidden = false;}
  } else {
    body.innerHTML = '<div class="lesson-placeholder"><strong>Lesson content not added yet.</strong><br>This lesson is part of the learning path. Its explanation, Java examples, dry run, complexity analysis and practice exercises can be expanded as the curriculum grows.</div>';
  }
  document.dispatchEvent(new CustomEvent("grand-line:lesson-rendered", { detail: { sectionId: item.section[0], title: item.section[1] } }));
  document.getElementById("lessonSource").textContent = "Module " + item.chapter.number + " · " + item.chapter.title;
  const position = getSectionPosition(item.section[0]);
  const previous = adjacentSectionId(item.section[0], -1);
  const next = adjacentSectionId(item.section[0], 1);
  const progressTrack = document.querySelector(".lesson-sequence-track");
  const progressFill = document.getElementById("lessonSequenceProgress");
  const progressLabel = document.getElementById("lessonSequenceLabel");
  const progressPercent = document.getElementById("lessonSequencePercent");
  const percent = position.total ? Math.round(position.index / position.total * 100) : 0;
  if(progressFill) progressFill.style.width = percent + "%";
  if(progressTrack){
    progressTrack.setAttribute("aria-valuemax", String(position.total));
    progressTrack.setAttribute("aria-valuenow", String(position.index));
    progressTrack.setAttribute("aria-valuetext", "Lesson " + position.index + " of " + position.total);
  }
  if(progressLabel) progressLabel.textContent = "Lesson " + position.index + " of " + position.total;
  if(progressPercent) progressPercent.textContent = percent + "% through curriculum";
  const previousButton = document.getElementById("prevSection");
  previousButton.disabled = !previous;
  previousButton.onclick = function(){ if(previous) selectSection(previous,true); };
  const nextButton = document.getElementById("nextSection");
  nextButton.disabled = !next;
  nextButton.textContent = next ? "Next lesson →" : "End of learning path";
  nextButton.onclick = function(){ if(next) selectSection(next,true); };
}
function getSectionPosition(id){
  let index = 0;
  let total = 0;
  let found = 0;
  curriculum.forEach(function(chapter){
    chapter.sections.forEach(function(section){
      total++;
      if(section[0] === id) found = index + 1;
      index++;
    });
  });
  return { index: found, total: total };
}
function adjacentSectionId(id,direction){
  const sections = [];
  curriculum.forEach(function(chapter){
    chapter.sections.forEach(function(section){ sections.push(section[0]); });
  });
  const index = sections.indexOf(id);
  const target = index + direction;
  return index >= 0 && target >= 0 && target < sections.length ? sections[target] : null;
}
function setupTopicDomainFilter(){
  const select = document.getElementById("topicDomainFilter");
  if(select.options.length > 1) return;
  (window.GRAND_LINE_DOMAINS || []).forEach(function(domain){
    const option = document.createElement("option");
    option.value = domain.id;
    option.textContent = domain.title;
    select.append(option);
  });
}
function renderTopicRoadmap(root,search,filter){
  setupTopicDomainFilter();
  const domainFilter = document.getElementById("topicDomainFilter").value;
  const domains = window.GRAND_LINE_DOMAINS || [];
  const topics = window.GRAND_LINE_TOPICS || [];
  const conceptsByTopic = window.GRAND_LINE_CONCEPTS_BY_TOPIC || {};
  let shown = 0;
  domains.forEach(function(domain){
    if(domainFilter !== "all" && domainFilter !== domain.id) return;
    const domainTopics = topics.filter(function(topic){return topic.domainId === domain.id;});
    const visibleTopics = domainTopics.map(function(topic){
      const concepts = (conceptsByTopic[topic.id] || []).filter(function(concept){
        const status = getStatus(concept.sectionId);
        const item = sectionMap.get(concept.sectionId);
        const text = topic.title + " " + concept.sectionId + " " + (item ? item.section[1] + " " + item.chapter.title : "");
        return (!search || text.toLowerCase().includes(search) || domain.title.toLowerCase().includes(search))
          && (filter === "all" || status === filter);
      });
      return {topic:topic,concepts:concepts};
    }).filter(function(entry){return entry.concepts.length > 0;});
    if(!visibleTopics.length) return;
    const heading = document.createElement("h3");
    heading.className = "topic-domain-heading";
    heading.textContent = domain.title;
    root.append(heading);
    visibleTopics.forEach(function(entry){
      const topic = entry.topic;
      const concepts = entry.concepts;
      shown++;
      const details = document.createElement("details");
      details.className = "topic-card";
      const summary = document.createElement("summary");
      const title = document.createElement("span");
      title.textContent = topic.title;
      const meta = document.createElement("span");
      meta.className = "topic-meta";
      const mastered = concepts.filter(function(concept){return getStatus(concept.sectionId) === "mastered";}).length;
      meta.textContent = mastered + " / " + concepts.length + " mastered · " + concepts.length + " lessons";
      summary.append(title,meta);
      const list = document.createElement("div");
      list.className = "section-list";
      concepts.forEach(function(concept){
        const item = sectionMap.get(concept.sectionId);
        if(!item) return;
        const row = document.createElement("div");
        row.className = "section-row";
        const open = document.createElement("button");
        open.type = "button";
        open.className = "section-open";
        open.setAttribute("aria-current",String(progress.current === concept.sectionId));
        const id = document.createElement("span");
        id.className = "section-id";
        id.textContent = concept.sectionId;
        const name = document.createElement("span");
        name.className = "section-name";
        name.textContent = item.section[1] + " · Module " + item.chapter.number;
        open.append(id,name);
        open.onclick = function(){selectSection(concept.sectionId,true);};
        const status = document.createElement("select");
        status.className = "section-select";
        status.setAttribute("aria-label","Learning status for " + item.section[1]);
        Object.keys(STATUS_LABELS).forEach(function(value){
          const option = document.createElement("option");
          option.value = value;
          option.textContent = STATUS_LABELS[value];
          status.append(option);
        });
        status.value = getStatus(concept.sectionId);
        status.onchange = function(){setStatus(concept.sectionId,status.value);};
        row.append(open,status);
        list.append(row);
      });
      details.append(summary,list);
      root.append(details);
    });
  });
  if(!shown){
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No topics match the current search and status filter.";
    root.append(empty);
  }
}
function renderRoadmap(){
  const root = document.getElementById("topicList");
  const search = document.getElementById("sectionSearch").value.trim().toLowerCase();
  const filter = document.getElementById("statusFilter").value;
  const domainSelect = document.getElementById("topicDomainFilter");
  domainSelect.hidden = false;
  root.innerHTML = "";
  renderTopicRoadmap(root,search,filter);
  updateSummary();
}

document.getElementById("currentStatus").addEventListener("change",function(event){
  setStatus(progress.current,event.target.value);
});
document.getElementById("sectionSearch").addEventListener("input",renderRoadmap);
document.getElementById("topicDomainFilter").addEventListener("change",renderRoadmap);
document.getElementById("statusFilter").addEventListener("change",renderRoadmap);
document.getElementById("resetProgress").addEventListener("click",function(){
  if(!window.confirm("Reset all lesson statuses in this browser? This cannot be undone.")) return;
  progress.statuses = {};
  saveProgress();
  updateSummary();
  renderLesson();
  renderRoadmap();
});
if(!sectionMap.has(progress.current)) progress.current = "1.1";
renderLesson();
renderRoadmap();
updateSummary();
window.GrandLineLearning = {
  getCurrentSection:function(){return progress.current;},
  getStatus:getStatus,
  setStatus:setStatus,
  selectSection:selectSection,
  getCurriculum:function(){return curriculum.map(function(chapter){return {number:chapter.number,title:chapter.title,sections:chapter.sections.map(function(section){return section.slice();})};});}
};
window.GrandLineBook = window.GrandLineLearning; // Compatibility alias for existing integrations.
})();
