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
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.1: Introduction</strong></p>\n<h3>1. Concept: Introduction</h3><p>This chapter introduces <strong>recursion</strong>, which appears throughout later topics, and its related technique, <strong>backtracking</strong>.</p>\n<h3>2. Intuition</h3><p>Recursion and backtracking both decompose a problem into smaller decisions. The chapter first establishes how a single call works, then builds toward exploring multiple choices.</p>\n<h3>3. Source-aligned explanation</h3><p>We will first study how a method solves a problem by calling itself on a smaller problem. Then we will see how a search can explore choices and return to an earlier decision when a choice cannot lead to a solution.</p><p><strong>Chapter path:</strong> recursion definition → motivation → function structure → memory visualization → recursion versus iteration → examples → recursive problems → backtracking → backtracking examples and problems.</p><p>The source chapter proceeds from recursion definition and motivation to recursive function structure, memory visualization, recursion versus iteration, examples, problems and backtracking.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Complexity is introduced through the example algorithms later in the chapter. For recursion, count the number of calls and the maximum number of simultaneously active calls.</p>\n<h3>6. Common mistakes</h3><ul><li>Treating a recursive call as if it replaces the current call rather than creating a new active frame.</li><li>Skipping the base case or progress argument.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Introduction</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Draw the chapter path as a dependency chain. Mark which sections define recursion, which explain its cost, and which introduce backtracking.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Introduction</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Chapter path dry run</strong><p>Track how the chapter builds its ideas:</p><ol><li>Define a recursive call.</li><li>Identify a base case and recursive case.</li><li>Visualize active call frames.</li><li>Compare recursion with iteration.</li><li>Use recursion in examples, then extend the idea to backtracking choices.</li></ol>",
    },
    "2.2":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.2: What is Recursion?</strong></p>\n<h3>1. Concept: What is Recursion?</h3><p><strong>Definition:</strong> a method is recursive when it calls itself. It solves a problem by calling a copy of itself to work on a smaller problem.</p>\n<h3>2. Intuition</h3><p>A recursive call delegates a smaller version of the same task. The input must move toward a base case so the calls eventually stop.</p>\n<h3>3. Source-aligned explanation</h3><p>The smaller inputs must move toward a stopping condition called the <strong>base case</strong>. Without progress toward a base case, calls may continue until Java throws <code>StackOverflowError</code>.</p><p>Example: printing n down to 1. Each call handles the current n and delegates n − 1 to the next call.</p><p>A recursive function calls itself on a smaller input. The base case answers a smallest instance directly; the recursive case makes progress toward that base case.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>If each call decreases n by one until zero, there are Θ(n) calls and Θ(n) call-stack space. Different recursive branching patterns can have very different total call counts.</p>\n<h3>6. Common mistakes</h3><ul><li>Writing a recursive call that does not make the input smaller or otherwise move toward termination.</li><li>Using a base case that does not cover the smallest valid input.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>What is Recursion?</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Implement a method that prints n down to 1. State the base case, recursive argument and output for n = 3.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>What is Recursion?</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      code:"static void printDown(int n) {\n    if (n == 0) {\n        return; // Base case: no smaller work remains.\n    }\n\n    System.out.println(n);\n    printDown(n - 1); // Recursive step: smaller input.\n}",
      trace:"<strong>Dry run: printDown(3)</strong><br>printDown(3): print 3, call printDown(2)<br>printDown(2): print 2, call printDown(1)<br>printDown(1): print 1, call printDown(0)<br>printDown(0): base case returns<br>Output: 3, 2, 1. Calls then finish in reverse order."
    },
    "2.3":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.3: Why Recursion?</strong></p>\n<h3>1. Concept: Why Recursion?</h3><p>The book motivates recursion because it can make code shorter and easier to express when a task consists of similar subtasks. Sorting, searching and traversal are examples.</p>\n<h3>2. Intuition</h3><p>Recursion is most natural when the problem contains repeated structure, such as subtrees or smaller ranges of the same array.</p>\n<h3>3. Source-aligned explanation</h3><p>Think about a tree: visiting a node and then processing its child subtrees repeats the same task on smaller structures. Recursion expresses that shape directly.</p><p>However, recursive calls have stack-frame overhead. We will choose recursion when it clarifies the structure, not merely because it is possible.</p><p>The book lists sorting, searching and traversal as contexts where similar subproblems appear repeatedly. Recursion is useful when it expresses that structure clearly, but it has call overhead.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Recursion is not automatically faster. Count total calls and depth separately; a method may have linear depth but exponential total calls.</p>\n<h3>6. Common mistakes</h3><ul><li>Choosing recursion only to make code shorter without checking call overhead and depth.</li><li>Using recursion where a simple loop expresses the repeated work more clearly.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Why Recursion?</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Choose one problem with repeated smaller subtasks and explain why recursion expresses its structure. Then name one cost of that choice.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Why Recursion?</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Illustrative recursive structure: tree traversal</strong><pre>      A\n     / \\\n    B   C</pre><p>Visit A, then apply the same traversal task to subtree B and subtree C. The repeated operation is the same; the input subtree becomes smaller at each recursive step.</p>",
    },
    "2.4":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.4: Format of a Recursive Function</strong></p>\n<h3>1. Concept: Format of a Recursive Function</h3><p>Every recursive method has two logical parts:</p>\n<h3>2. Intuition</h3><p>A recursive method needs a stopping condition and a step that makes progress toward it.</p>\n<h3>3. Source-aligned explanation</h3><ul><li><strong>Base case:</strong> a case that can be answered without another recursive call.</li><li><strong>Recursive case:</strong> reduces the original problem and calls the method again.</li></ul><p>Factorial follows the definition n! = n × (n − 1)! with 0! = 1. The input must be non-negative.</p><p>The factorial example uses n! = n × (n−1)! with 0! = 1. For Java, reject negative n before recursing.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>The recursive factorial method performs Θ(n) multiplications and uses Θ(n) call-stack space. The base case stops one more recursive call.</p>\n<h3>6. Common mistakes</h3><ul><li>Forgetting a base case.</li><li>Using the wrong recursive argument, so the input does not approach the base case.</li><li>Not checking invalid inputs such as negative factorial arguments.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Format of a Recursive Function</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Implement factorial for non-negative n. Trace factorial(4) and explain why the multiplication happens while calls return.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Format of a Recursive Function</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      code:"static long factorial(int n) {\n    if (n < 0) {\n        throw new IllegalArgumentException(\"n must be non-negative\");\n    }\n    if (n <= 1) {\n        return 1; // Base case: 0! and 1! are 1.\n    }\n    return n * factorial(n - 1); // Smaller factorial.\n}",
      trace:"<strong>Dry run: factorial(4)</strong><br>factorial(4) = 4 × factorial(3)<br>factorial(3) = 3 × factorial(2)<br>factorial(2) = 2 × factorial(1)<br>factorial(1) = 1<br>Return: 2 × 1 = 2 → 3 × 2 = 6 → 4 × 6 = 24."
    },
    "2.5":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.5: Recursion and Memory (Visualization)</strong></p>\n<h3>1. Concept: Recursion and Memory (Visualization)</h3><p>Each active recursive call has its own stack frame containing its parameters and local variables. A new frame is placed on the call stack for each call. When a call returns, its frame is removed.</p>\n<h3>2. Intuition</h3><p>The call stack remembers unfinished work. The newest call must finish before its caller can continue.</p>\n<h3>3. Source-aligned explanation</h3><pre>CALLING (stack grows)       RETURNING\nfactorial(4)                factorial(1) = 1\n  factorial(3)                factorial(2) = 2 × 1\n    factorial(2)              factorial(3) = 3 × 2\n      factorial(1)            factorial(4) = 4 × 6\n</pre><p>This is last-in, first-out behavior. Deep recursion consumes stack space proportional to the maximum call depth.</p><p>Each active call owns a stack frame with its parameters and local variables. Returning removes the most recently created frame first.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>For factorial(n), maximum active frame count is Θ(n), so call-stack space is Θ(n). The stack grows with maximum depth, not simply with the total number of calls.</p>\n<h3>6. Common mistakes</h3><ul><li>Assuming local variables are shared across calls; each active frame has its own parameters and locals.</li><li>Confusing the deepest active call with the total number of calls.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Recursion and Memory (Visualization)</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Draw the active stack frames for factorial(4). Write each frame's parameter and the pending multiplication.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Recursion and Memory (Visualization)</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Worked trace: factorial(4) call stack</strong>\n<table><thead><tr><th>Call pushed</th><th>Pending operation</th><th>Stack (bottom → top)</th></tr></thead><tbody><tr><td>factorial(4)</td><td>4 × factorial(3)</td><td>[4]</td></tr><tr><td>factorial(3)</td><td>3 × factorial(2)</td><td>[4,3]</td></tr><tr><td>factorial(2)</td><td>2 × factorial(1)</td><td>[4,3,2]</td></tr><tr><td>factorial(1)</td><td>Base returns 1</td><td>[4,3,2,1]</td></tr><tr><td>Return to factorial(2)</td><td>2 × 1 = 2</td><td>[4,3]</td></tr><tr><td>Return to factorial(3)</td><td>3 × 2 = 6</td><td>[4]</td></tr><tr><td>Return to factorial(4)</td><td>4 × 6 = 24</td><td>[]</td></tr></tbody></table>\n<p>Each call has its own parameter value and pending multiplication. A frame is removed when that call returns.</p>",
    },
    "2.6":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.6: Recursion versus Iteration</strong></p>\n<h3>1. Concept: Recursion versus Iteration</h3><p>The book compares recursion and iteration. Recursion stops at a base case and uses a stack frame per active call. Iteration repeats while a condition remains true and does not create a new method frame per iteration.</p>\n<h3>2. Intuition</h3><p>Recursion and iteration can compute the same result, but they store progress differently: call frames versus loop variables.</p>\n<h3>3. Source-aligned explanation</h3><p>Recursive code can mirror the problem naturally, but function-call overhead and stack limits matter. Iterative code is often more memory-efficient for simple repetition. Some iterative solutions need an explicit stack to simulate recursive behavior.</p><p>In Java, an explicit <code>Deque</code> is commonly used when we want stack behavior without relying on the call stack.</p><p>Recursion requires one call frame per active call. Iteration repeats a loop without creating a new frame for every iteration; an explicit Deque can simulate stack behavior.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>The iterative factorial example performs Θ(n) multiplications with O(1) auxiliary space. Its recursive counterpart uses Θ(n) call-stack space.</p>\n<h3>6. Common mistakes</h3><ul><li>Comparing recursive and iterative code without comparing auxiliary space.</li><li>Assuming an iterative conversion is always simpler when an explicit stack is required.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Recursion versus Iteration</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Write recursive and iterative factorial methods. Compare their results, time and auxiliary space.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Recursion versus Iteration</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      code:"static long factorialIterative(int n) {\n    long result = 1;\n    for (int value = 2; value <= n; value++) {\n        result *= value;\n    }\n    return result;\n}",
      trace:"<strong>Worked comparison: factorial(4)</strong>\n<table><thead><tr><th>Recursive version</th><th>Iterative version</th></tr></thead><tbody><tr><td>factorial(4) waits for factorial(3)</td><td>result starts at 1</td></tr><tr><td>factorial(3) waits for factorial(2)</td><td>i=1 → result=1</td></tr><tr><td>factorial(2) waits for factorial(1)</td><td>i=2 → result=2</td></tr><tr><td>factorial(1) returns 1</td><td>i=3 → result=6</td></tr><tr><td>Unwind: 2, then 6, then 24</td><td>i=4 → result=24</td></tr></tbody></table>\n<p>Both take Θ(n) multiplications. The recursive version uses Θ(n) call-stack space; the iterative version uses O(1) auxiliary space.</p>",
    },
    "2.7":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.7: Notes on Recursion</strong></p>\n<h3>1. Concept: Notes on Recursion</h3><p>Key rules from the book:</p>\n<h3>2. Intuition</h3><p>The key safety question is whether every possible recursive path reaches a base case.</p>\n<h3>3. Source-aligned explanation</h3><ul><li>Recursive algorithms have recursive cases and base cases.</li><li>Every recursive path must eventually reach a base case.</li><li>Iterative solutions are generally more efficient because recursive calls have overhead.</li><li>A recursive algorithm can be simulated with an explicit stack.</li><li>Some problems are naturally expressed recursively; others are not.</li></ul><p>Interview habit: identify the base case, prove that every recursive call makes progress, and calculate maximum call depth.</p><p>Every recursive branch must reach a base case. A recursive call should reduce the problem, and a recursive process can often be simulated with an explicit stack.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Maximum recursion depth determines call-stack space. An explicit stack moves that storage from the runtime call stack to a data structure but does not remove the need to store pending work.</p>\n<h3>6. Common mistakes</h3><ul><li>Failing to prove that every recursive path terminates.</li><li>Ignoring worst-case call depth and possible StackOverflowError.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Notes on Recursion</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>For a recursive function, identify the base case and show that each recursive call reduces a measure that cannot decrease forever.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Notes on Recursion</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Termination check: printDown(3)</strong><table><thead><tr><th>Call</th><th>Argument</th><th>Next action</th></tr></thead><tbody><tr><td>1</td><td>3</td><td>Print 3; call 2</td></tr><tr><td>2</td><td>2</td><td>Print 2; call 1</td></tr><tr><td>3</td><td>1</td><td>Print 1; call 0</td></tr><tr><td>4</td><td>0</td><td>Base case returns</td></tr></tbody></table><p>The argument decreases by one on each recursive step and reaches zero.</p>",
    },
    "2.8":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.8: Example Algorithms of Recursion</strong></p>\n<h3>1. Concept: Example Algorithms of Recursion</h3><p>The book lists recurring uses of recursion that we will revisit in later chapters:</p>\n<h3>2. Intuition</h3><p>Many algorithms reuse a small set of recursive patterns: reduce the input, solve subproblems, and combine or return results.</p>\n<h3>3. Source-aligned explanation</h3><ul><li>Fibonacci series and factorial</li><li>Merge sort and quick sort</li><li>Binary search</li><li>Tree traversals: inorder, preorder and postorder</li><li>Graph traversals: DFS and BFS-related techniques</li><li>Dynamic programming examples</li><li>Divide and conquer algorithms</li><li>Towers of Hanoi</li><li>Backtracking algorithms</li></ul><p>These are not isolated tricks. They reuse the same base-case, smaller-subproblem and return-value reasoning.</p><p>The book lists Fibonacci, factorial, merge sort, quick sort, binary search, tree traversals, graph traversal techniques, dynamic programming, divide and conquer, Towers of Hanoi and backtracking.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Complexity depends on the recursive recurrence: a single chain, divide-and-conquer split, or branching search tree must be analyzed differently.</p>\n<h3>6. Common mistakes</h3><ul><li>Applying the same recurrence to unrelated recursive algorithms.</li><li>Forgetting that recursion examples can branch into multiple subproblems.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Example Algorithms of Recursion</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Choose two examples from this section and write their base case, recursive step and recurrence or call-depth measure.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Example Algorithms of Recursion</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Worked comparison: recursive call patterns</strong>\n<table><thead><tr><th>Algorithm</th><th>Recursive structure</th><th>Key observation</th></tr></thead><tbody><tr><td>Factorial</td><td>One call on n−1</td><td>Linear chain of calls</td></tr><tr><td>Binary search</td><td>One call on half the range</td><td>Logarithmic depth</td></tr><tr><td>Merge sort</td><td>Two calls on half-size ranges</td><td>Independent subproblems combined</td></tr><tr><td>Hanoi</td><td>Two calls on n−1 disks</td><td>Exponential number of moves</td></tr></tbody></table>",
    },
    "2.9":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.9: Recursion: Problems & Solutions</strong></p>\n<h3>1. Concept: Recursion: Problems & Solutions</h3><p>The book's recursion problem set contains two numbered questions: <strong>Towers of Hanoi</strong> and checking whether an array is sorted using recursion. Both are indexed below in the original order.</p>\n<h3>2. Intuition</h3><p>The problem set applies recursive definitions to a concrete process and to checking a property across an array.</p>\n<h3>3. Source-aligned explanation</h3><p><strong>Towers of Hanoi rules:</strong> move one disk at a time; only move the top disk of a rod; never place a larger disk on a smaller disk. To move n disks, move n − 1 to the auxiliary rod, move the largest disk to the destination, then move n − 1 onto it.</p><p>The source problem set contains Towers of Hanoi and recursive sorted-array checking. Hanoi moves n−1 disks aside, moves the largest disk, then moves n−1 disks onto the destination.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>Towers of Hanoi uses 2ⁿ−1 moves (Θ(2ⁿ)) and Θ(n) maximum recursion depth. Recursive sortedness checking uses Θ(n) time and Θ(n) call-stack space.</p>\n<h3>6. Common mistakes</h3><ul><li>Violating the one-disk-at-a-time or size-order rule in Hanoi.</li><li>Checking only one adjacent pair instead of verifying the whole sorted suffix.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Recursion: Problems & Solutions</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Trace Towers of Hanoi for two disks, then write the recursive call order for three disks.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Recursion: Problems & Solutions</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      code:"static void hanoi(int n, char from, char auxiliary, char to) {\n    if (n == 0) return;\n    hanoi(n - 1, from, to, auxiliary);\n    System.out.println(\"Move disk \" + n + \" from \" + from + \" to \" + to);\n    hanoi(n - 1, auxiliary, from, to);\n}",
      trace:"<strong>Complexity:</strong> T(n) = 2T(n − 1) + O(1), so the number of moves is 2ⁿ − 1 and time is Θ(2ⁿ). Maximum recursion depth is n, so auxiliary call-stack space is O(n)."
    },
    "2.10":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.10: What is Backtracking?</strong></p>\n<h3>1. Concept: What is Backtracking?</h3><p><strong>Backtracking</strong> is a refined form of brute-force search. We choose one option, explore the resulting state, and undo the choice when it cannot lead to a valid solution. Then we try another option.</p>\n<h3>2. Intuition</h3><p>Backtracking explores a decision tree. When a partial decision cannot produce a valid complete result, undo it and try another option.</p>\n<h3>3. Source-aligned explanation</h3><p>It can be visualized as a search tree: each node is a partial decision, each edge is a choice, and a leaf is a completed or failed candidate. <strong>Pruning</strong> means stopping exploration as soon as a partial choice is known to be invalid or unpromising.</p><p>Backtracking does not guarantee polynomial time. Its benefit is avoiding branches that cannot produce a solution.</p><p>Backtracking chooses one option, recursively explores the new state, and undoes the choice when returning. Pruning ends expal conflict</td></tr><tr><td>2</td><td>Try columns 0–3</td><td>All conflict; backtrack</td></tr><tr><td>1</td><td>Undo column 2; try column 3</td><td>Explore another branch</td></tr></tbody></table>\n<p>The algorithm explores choices recursively and undoes a placement when no valid continuation exists.</p>",
    },
    "2.12":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.12: Backtracking: Problems & Solutions</strong></p>\n<h3>1. Concept: Backtracking: Problems & Solutions</h3><p>The book's backtracking problem set contains four numbered questions: generating all n-bit strings, generating k-ary strings, finding the largest connected region of 1s using eight-neighbor connectivity, and solving a recurrence by a recursion-tree argument. All four are indexed below.</p>\n<h3>2. Intuition</h3><p>The problem set applies enumeration and constrained exploration to strings and a connected-region problem, then asks for recurrence reasoning.</p>\n<h3>3. Source-aligned explanation</h3><p>These problems demonstrate two patterns: enumerate all valid choices, and explore connected neighbors while marking visited cells so the same cell is not counted repeatedly.</p><p>The source problems include generating all n-bit strings, generating k-ary strings, finding the largest eight-neighbor connected region of 1s, and analyzing a recurrence tree.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>The Java code panel contains the example associated with this section. Identify the base case, recursive call or state update, and return path before running it.</p>\n<h3>5. Complexity analysis</h3><p>Generating all length-n k-ary strings takes Θ(nkⁿ) output time. An eight-neighbor region scan can visit each matrix cell once, O(rows×columns), with up to O(rows×columns) recursive depth.</p>\n<h3>6. Common mistakes</h3><ul><li>Counting 2ⁿ or kⁿ outputs but forgetting the length-n cost of printing them.</li><li>Visiting a matrix cell more than once because it was not marked before exploring neighbors.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Backtracking: Problems & Solutions</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Generate all binary strings of length two and trace a small eight-neighbor region. Mark each visited cell before exploring its neighbors.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Backtracking: Problems & Solutions</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      code:"import java.util.function.Consumer;\n\npublic class BacktrackingExamples {\n    static void generateKary(int[] current, int index, int k, Consumer<String> output) {\n        if (index == current.length) {\n            StringBuilder value = new StringBuilder();\n            for (int digit : current) value.append(digit);\n            output.accept(value.toString());\n            return;\n        }\n        for (int digit = 0; digit < k; digit++) {\n            current[index] = digit;\n            generateKary(current, index + 1, k, output);\n        }\n    }\n\n    static int largestRegion(int[][] matrix) {\n        if (matrix.length == 0 || matrix[0].length == 0) return 0;\n        boolean[][] visited = new boolean[matrix.length][matrix[0].length];\n        int largest = 0;\n        for (int row = 0; row < matrix.length; row++) {\n            for (int col = 0; col < matrix[0].length; col++) {\n                if (matrix[row][col] == 1 && !visited[row][col]) {\n                    largest = Math.max(largest, explore(matrix, visited, row, col));\n                }\n            }\n        }\n        return largest;\n    }\n\n    private static int explore(int[][] matrix, boolean[][] visited, int row, int col) {\n        if (row < 0 || row >= matrix.length || col < 0 || col >= matrix[0].length\n                || matrix[row][col] == 0 || visited[row][col]) return 0;\n        visited[row][col] = true;\n        int count = 1;\n        for (int dr = -1; dr <= 1; dr++) {\n            for (int dc = -1; dc <= 1; dc++) {\n                if (dr != 0 || dc != 0) {\n                    count += explore(matrix, visited, row + dr, col + dc);\n                }\n            }\n        }\n        return count;\n    }\n}",
      trace:"<strong>Worked trace: largest 8-neighbor region (Problem 5)</strong>\n<p>Matrix (1-cells are filled):</p>\n<pre>1 0 1 0\n0 1 1 0\n0 0 0 1\n1 0 1 1</pre>\n<p>Cells touching horizontally, vertically or diagonallloration once a partial state cannot lead to a valid answer.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Backtracking cost depends on branching factor, depth and pruning. The unpruned search tree may be exponential; pruning can reduce explored nodes but does not guarantee polynomial time.</p>\n<h3>6. Common mistakes</h3><ul><li>Undoing the wrong state after a recursive call.</li><li>Pruning a branch without proving it cannot contain a valid solution.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>What is Backtracking?</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Generate all binary strings of length two. Show where the algorithm backtracks and where a constraint would allow pruning.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>What is Backtracking?</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Worked trace: choose, explore, undo</strong>\n<p>Generate binary strings of length 2, but only keep strings that start with 0.</p>\n<pre>start\n├─ choose 0\n│  ├─ choose 0 → 00 (valid)\n│  └─ choose 1 → 01 (valid)\n└─ choose 1 → prune (prefix already violates constraint)</pre>\n<p>Backtracking avoids exploring the second character after the first choice is known to be invalid. This is pruning: discard a partial state that cannot lead to a valid answer.</p>",
    },
    "2.11":{
      html:"<section>\n<p><strong>Chapter 2 — Recursion and Backtracking · Section 2.11: Example Algorithms of Backtracking</strong></p>\n<h3>1. Concept: Example Algorithms of Backtracking</h3><p>The book names these backtracking applications:</p>\n<h3>2. Intuition</h3><p>Each backtracking application defines its own choices and constraints, but the choose → explore → undo pattern is shared.</p>\n<h3>3. Source-aligned explanation</h3><ul><li>Generating binary strings</li><li>Generating k-ary strings</li><li>N-Queens</li><li>Knapsack</li><li>Generalized strings</li><li>Hamiltonian cycles</li><li>Graph coloring</li></ul><p>We will model each as: choose → check constraints → recurse → undo choice. The constraint check is what allows invalid partial paths to be pruned.</p><p>The source examples include binary strings, k-ary strings, N-Queens, Knapsack, generalized strings, Hamiltonian cycles and graph coloring.</p>\n<h3>4. How this maps to Java</h3><p>In Java, write recursive helpers with explicit parameters for the current state. Keep the base case before the recursive call. For backtracking, mutate a working array/list, recurse, then undo the mutation before trying the next choice. Use Deque when an iterative version needs an explicit stack.</p><p>This section is explanatory or comparative. No additional Java implementation is invented here; use the source examples in this chapter when an executable example is needed.</p>\n<h3>5. Complexity analysis</h3><p>Generating binary strings has 2ⁿ outputs; generating k-ary strings has kⁿ outputs. Printing each length-n result adds Θ(n) work per result.</p>\n<h3>6. Common mistakes</h3><ul><li>Generating candidates but forgetting to check constraints.</li><li>Not restoring the working state before trying the next branch.</li></ul>\n<h3>7. Check your understanding</h3><ol><li>What does <strong>Example Algorithms of Backtracking</strong> explain?</li><li>Which base case, decreasing measure or constraint is essential?</li><li>How would you calculate total calls and maximum call-stack depth?</li></ol>\n<h3>8. Practice</h3><p>Choose one named backtracking application and state its choices, constraints, completed solution condition and pruning rule.</p>\n<h3>9. Mastery checkpoint</h3><p>Continue when you can explain <strong>Example Algorithms of Backtracking</strong>, identify its base case or choice rule, trace the state changes, and justify the time and auxiliary-space cost.</p>\n</section>",
      trace:"<strong>Worked example: N-Queens search tree</strong>\n<p>For a 4×4 board, place one queen per row. A candidate column is allowed only if no earlier queen shares its column or diagonal.</p>\n<table><thead><tr><th>Row</th><th>Choice</th><th>Result</th></tr></thead><tbody><tr><td>0</td><td>Column 0</td><td>Place queen</td></tr><tr><td>1</td><td>Column 2</td><td>Place queen; no column/diagony belong to the same region. The top-left cluster contains (0,0), (1,1), (0,2), (1,2): size 4. The lower-right cluster contains (2,3), (3,2), (3,3): size 3. The isolated (3,0) has size 1. Largest region = 4.</p>\n<p>Mark each cell visited before recursively exploring all eight neighbors so it is not counted twice.</p>"
    }
  };

      // Source-audit additions for Chapter 2: explicit traces for the book's
      // memory, iteration and backtracking sections. These supplement the
      // existing section-specific explanations without changing section order.
      lessons["2.5"].trace = "<strong>Call-stack dry run: factorial(4)</strong><p>Each call waits for the smaller factorial to return. The active frames grow until the base case, then unwind in last-in, first-out order.</p><table><thead><tr><th>Phase</th><th>Active calls / action</th><th>Result</th></tr></thead><tbody><tr><td>Call</td><td>factorial(4) → factorial(3) → factorial(2) → factorial(1)</td><td>Four frames are active</td></tr><tr><td>Base</td><td>factorial(1) returns</td><td>1</td></tr><tr><td>Return</td><td>factorial(2) computes 2 × 1</td><td>2</td></tr><tr><td>Return</td><td>factorial(3) computes 3 × 2</td><td>6</td></tr><tr><td>Return</td><td>factorial(4) computes 4 × 6</td><td>24</td></tr></tbody></table><p>At the deepest point, four calls are active. For input n, this implementation uses O(n) call-stack space.</p>";
      lessons["2.6"].trace = "<strong>Compare factorial(4)</strong><table><thead><tr><th>Recursive version</th><th>Iterative version</th></tr></thead><tbody><tr><td>factorial(4) calls factorial(3)</td><td>result = 1</td></tr><tr><td>factorial(3) calls factorial(2)</td><td>value = 2; result = 2</td></tr><tr><td>factorial(2) calls factorial(1)</td><td>value = 3; result = 6</td></tr><tr><td>factorial(1) returns 1</td><td>value = 4; result = 24</td></tr><tr><td>Calls unwind to return 24</td><td>Loop ends and returns 24</td></tr></tbody></table><p>Both perform O(n) multiplications. The recursive version uses O(n) call-stack space; the loop uses O(1) auxiliary space. This is the book's general trade-off: recursion can express the structure naturally, while iteration often avoids per-call overhead.</p>";
      lessons["2.10"].trace = "<strong>Backtracking trace: generate binary strings of length 2</strong><pre>start\n  choose 0 → 0\n    choose 0 → 00\n    choose 1 → 01\n  backtrack; choose 1 → 1\n    choose 0 → 10\n    choose 1 → 11</pre><p>At each position, choose 0 or 1 and recurse to the next position. When both choices below a position have been explored, return to the previous position and try its remaining choice. For this unconstrained example there is no branch to prune; in constrained problems, reject a partial choice as soon as it cannot lead to a valid solution.</p>";
      lessons["2.12"].trace += "<h3>Additional source-problem traces</h3><p><strong>k-ary strings (n = 2, k = 3):</strong> choose the first digit 0, then 0/1/2 to produce 00, 01, 02; backtrack and choose first digit 1 to produce 10, 11, 12; then first digit 2 to produce 20, 21, 22. There are kⁿ = 9 outputs. Printing every n-character result takes Θ(nkⁿ) total output time; the recursion depth is O(n).</p><p><strong>Eight-neighbor region:</strong> for each unvisited cell containing 1, recursively visit its horizontal, vertical and diagonal neighbors. Mark a cell before exploring its neighbors so it cannot be counted twice. Across the whole matrix, each cell is processed at most once: O(rows × columns) time and O(rows × columns) visited storage. Recursive depth can reach O(rows × columns) in a region containing that many connected cells.</p><p><strong>Recurrence tree:</strong> T(n) = 2T(n − 1) + 2ⁿ. At level i there are 2ⁱ subproblems, each with non-recursive work 2⁽ⁿ⁻ⁱ⁾, so the total work at that level is 2ⁱ · 2⁽ⁿ⁻ⁱ⁾ = 2ⁿ. There are n levels, so the total is Θ(n2ⁿ).</p>";

      lessons["2.9"].html = lessons["2.9"].html.replace("<h3>5. Complexity analysis</h3>", "<h3>Java example: recursive sortedness check</h3><pre class=\"java-code\">static boolean isSorted(int[] a, int index) {\n    if (index >= a.length - 1) return true;\n    if (a[index] > a[index + 1]) return false;\n    return isSorted(a, index + 1);\n}</pre><p><strong>Source behavior:</strong> compare adjacent values and recursively verify the suffix. An empty or one-element array is sorted.</p><h3>5. Complexity analysis</h3>");

      lessons["2.12"].html = lessons["2.12"].html.replace("<h3>5. Complexity analysis</h3>", "<h3>Java example: generate k-ary strings</h3><pre class=\"java-code\">static void generateKary(int index, int n, int k, int[] current) {\n    if (index == n) {\n        System.out.println(Arrays.toString(current));\n        return;\n    }\n    for (int value = 0; value < k; value++) {\n        current[index] = value;\n        generateKary(index + 1, n, k, current);\n    }\n}</pre><h3>Java example: largest connected region of 1s</h3><pre class=\"java-code\">static int largestRegion(int[][] grid) {\n    int best = 0;\n    boolean[][] visited = new boolean[grid.length][grid.length == 0 ? 0 : grid[0].length];\n    for (int r = 0; r < grid.length; r++) {\n        for (int c = 0; c < grid[r].length; c++) {\n            if (grid[r][c] == 1 && !visited[r][c]) {\n                best = Math.max(best, explore(grid, visited, r, c));\n            }\n        }\n    }\n    return best;\n}\nstatic int explore(int[][] grid, boolean[][] visited, int r, int c) {\n    if (r < 0 || r >= grid.length || c < 0 || c >= grid[r].length\n            || grid[r][c] != 1 || visited[r][c]) return 0;\n    visited[r][c] = true;\n    int count = 1;\n    for (int dr = -1; dr <= 1; dr++) {\n        for (int dc = -1; dc <= 1; dc++) {\n            if (dr != 0 || dc != 0) count += explore(grid, visited, r + dr, c + dc);\n        }\n    }\n    return count;\n}</pre><p>The region algorithm explores all eight neighboring cells and marks each 1-cell visited once. Its time is O(rows × columns); visited storage is O(rows × columns), and recursive depth can be O(rows × columns).</p><h3>5. Complexity analysis</h3>");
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
    if(window.GrandLineWorkspace&&window.GrandLineWorkspace.getCurrentPage()==="curriculum")window.GrandLineWorkspace.navigate("overview");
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
