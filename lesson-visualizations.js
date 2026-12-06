(function (global) {
  "use strict";

  const examples = {
    "3.4": {
      type: "array",
      title: "Array memory and index access",
      intro: "An array stores elements in indexed positions. The example shows how an index identifies one value.",
      values: [12, 7, 19, 4],
      steps: [
        { active: 0, explanation: "Start at index 0. The first element is 12.", prediction: "inspect" },
        { active: 1, explanation: "Index 1 refers directly to the second element: 7.", prediction: "inspect" },
        { active: 2, explanation: "Index 2 refers to 19. No traversal through earlier elements is required.", prediction: "inspect" },
        { active: 3, explanation: "Index 3 refers to 4. The array keeps each value at its indexed position.", prediction: "finish" }
      ]
    },
    "11.4": {
      type: "search",
      title: "Linear search",
      intro: "Linear search checks elements from left to right until it finds the target or reaches the end.",
      values: [4, 7, 9, 12],
      target: 9,
      steps: [
        { active: 0, explanation: "Compare 4 with target 9. They are different, so continue to the next index.", prediction: "continue" },
        { active: 1, explanation: "Compare 7 with target 9. They are different, so continue.", prediction: "continue" },
        { active: 2, explanation: "Compare 9 with target 9. The target is found at index 2.", prediction: "found" }
      ]
    },
    "11.6": {
      type: "binary",
      title: "Binary search",
      intro: "Binary search requires sorted data. Each comparison removes the half that cannot contain the target.",
      values: [1, 3, 5, 7, 9],
      target: 7,
      steps: [
        { low: 0, high: 4, mid: 2, active: 2, eliminated: [], explanation: "low = 0, high = 4. mid = 2, so array[mid] is 5. Since 7 is greater than 5, discard indices 0 through 2.", prediction: "right" },
        { low: 3, high: 4, mid: 3, active: 3, eliminated: [0,1,2], explanation: "Search the remaining right half. mid = 3 and array[3] is 7, so the target is found.", prediction: "found" }
      ]
    },
    "2.2": {
      type: "recursion",
      title: "Recursive calls and the base case",
      intro: "Each call works with its own parameter. The call stack keeps unfinished calls until the base case returns.",
      steps: [
        { stack: ["printDown(3)"], explanation: "printDown(3) prints 3, then calls printDown(2).", prediction: "call" },
        { stack: ["printDown(3)", "printDown(2)"], explanation: "A new frame is added for printDown(2). It prints 2 and calls printDown(1).", prediction: "call" },
        { stack: ["printDown(3)", "printDown(2)", "printDown(1)"], explanation: "printDown(1) prints 1 and calls printDown(0).", prediction: "call" },
        { stack: ["printDown(3)", "printDown(2)", "printDown(1)", "printDown(0)"], explanation: "printDown(0) reaches the base case and returns without another recursive call.", prediction: "return" },
        { stack: ["printDown(3)", "printDown(2)", "printDown(1)"], explanation: "The printDown(0) frame is removed. Control returns to printDown(1).", prediction: "return" },
        { stack: ["printDown(3)", "printDown(2)"], explanation: "printDown(1) finishes and its frame is removed. The caller printDown(2) resumes.", prediction: "return" },
        { stack: ["printDown(3)"], explanation: "printDown(2) finishes. The final active frame is printDown(3).", prediction: "return" },
        { stack: [], explanation: "printDown(3) finishes. The call stack is empty. Output was 3, 2, 1.", prediction: "finish" }
      ]
    },
    "2.4": {
      type: "recursion",
      title: "Base case and recursive case",
      intro: "A recursive method needs a stopping condition and a recursive step that makes progress toward it.",
      steps: [
        { stack: ["factorial(4)"], explanation: "factorial(4) is not the base case. It delegates to factorial(3).", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)"], explanation: "factorial(3) delegates to factorial(2).", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)"], explanation: "factorial(2) delegates to factorial(1).", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)", "factorial(1)"], explanation: "factorial(1) matches the base case and returns 1.", prediction: "return" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)"], explanation: "factorial(2) resumes and returns 2 × 1 = 2.", prediction: "return" },
        { stack: ["factorial(4)", "factorial(3)"], explanation: "factorial(3) resumes and returns 3 × 2 = 6.", prediction: "return" },
        { stack: ["factorial(4)"], explanation: "factorial(4) resumes and returns 4 × 6 = 24.", prediction: "finish" }
      ]
    },
    "2.5": {
      type: "recursion",
      title: "Recursion and call-stack memory",
      intro: "Every active recursive call owns a separate stack frame. Frames are removed in last-in, first-out order.",
      steps: [
        { stack: ["factorial(4)"], explanation: "The first call creates a frame for factorial(4).", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)"], explanation: "factorial(3) gets its own frame. factorial(4) remains active.", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)"], explanation: "factorial(2) is added above the earlier frames.", prediction: "call" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)", "factorial(1)"], explanation: "factorial(1) is the top frame and reaches the base case.", prediction: "return" },
        { stack: ["factorial(4)", "factorial(3)", "factorial(2)"], explanation: "factorial(1) returns and its frame is removed first.", prediction: "return" },
        { stack: ["factorial(4)", "factorial(3)"], explanation: "factorial(2) returns next. The stack shrinks from the top.", prediction: "return" },
        { stack: ["factorial(4)"], explanation: "factorial(3) returns. Only factorial(4) remains.", prediction: "return" },
        { stack: [], explanation: "factorial(4) returns. All frames have been removed.", prediction: "finish" }
      ]
    },
"3.1": {
      type: "list", title: "Singly linked list structure",
      intro: "Each node stores a value and a reference to the next node. Start at head and follow links; the last link is null.",
      steps: [
        { nodes: [10,20,30], active: 0, explanation: "head refers to the first node, which stores 10. It does not store the value directly.", prediction: "follow" },
        { nodes: [10,20,30], active: 1, explanation: "Follow node 10's next reference to reach node 20. There is no direct index jump.", prediction: "follow" },
        { nodes: [10,20,30], active: 2, explanation: "Follow node 20's next reference to reach node 30.", prediction: "null" },
        { nodes: [10,20,30], active: 2, terminal: true, explanation: "Node 30 has next = null, so traversal stops here.", prediction: "finish" }
      ]
    },
    "3.6": {
      type: "list", title: "Insert into a singly linked list",
      intro: "When the predecessor is known, insertion needs two reference updates. Finding that predecessor is a separate traversal cost.",
      steps: [
        { nodes: [10,20,30], active: 0, explanation: "We already have a reference to node 10 and want to insert 15 after it.", prediction: "save" },
        { nodes: [10,20,30], active: 0, inserted: 15, linkStage: 1, explanation: "First set newNode.next = node10.next. The detached new node now points to 20; the original list remains 10 → 20 → 30.", prediction: "relink" },
        { nodes: [10,15,20,30], active: 1, inserted: 15, linkStage: 2, explanation: "Then set node10.next = newNode. The list is now 10 → 15 → 20 → 30.", prediction: "finish" }
      ]
    },
    "3.7": {
      type: "doubly", title: "Doubly linked list",
      intro: "Each node has both prev and next references, so traversal can move in either direction.",
      steps: [
        { nodes: [10,20,30], active: 1, explanation: "Node 20 has a previous node (10) and a next node (30).", prediction: "backward" },
        { nodes: [10,20,30], active: 0, direction: "backward", explanation: "Follow prev from 20 to reach 10. The current node is now 10.", prediction: "forward" },
        { nodes: [10,20,30], active: 1, direction: "forward", explanation: "Follow next from 10 to return to 20.", prediction: "forward" },
        { nodes: [10,20,30], active: 2, direction: "forward", explanation: "Follow next from 20 to reach 30. Both links remain available for traversal.", prediction: "finish" }
      ]
    },
    "3.8": {
      type: "circular", title: "Circular linked list traversal",
      intro: "The tail points back to head instead of null. Stop when traversal returns to the starting node.",
      steps: [
        { nodes: ["A","B","C"], active: 0, explanation: "Start at head (A). Remember this starting node so you know when one full cycle is complete.", prediction: "next" },
        { nodes: ["A","B","C"], active: 1, explanation: "Move from A to B using next.", prediction: "next" },
        { nodes: ["A","B","C"], active: 2, explanation: "Move from B to C using next.", prediction: "head" },
        { nodes: ["A","B","C"], active: 0, returned: true, explanation: "C.next points back to A. We have returned to head, so stop before visiting A twice.", prediction: "finish" }
      ]
    },
    "4.1": {
      type: "stack", title: "Stack: last in, first out",
      intro: "A stack exposes one end called top. Push and pop both operate at that end.",
      steps: [
        { items: [10], action: "push", explanation: "Push 10. It becomes the top element.", prediction: "push" },
        { items: [10,20], action: "push", explanation: "Push 20 on top of 10. The newest item is now at the top.", prediction: "push" },
        { items: [10,20,30], action: "push", explanation: "Push 30. It is now the first item that a pop will remove.", prediction: "pop" },
        { items: [10,20], action: "pop", removed: 30, explanation: "Pop removes 30, the most recently pushed item. The stack returns to [10, 20].", prediction: "finish" }
      ]
    },
    "4.5": {
      type: "stack", title: "Stack operations in Java",
      intro: "Java Deque with ArrayDeque supports stack behavior through push, pop and peek at the same end.",
      steps: [
        { items: [], action: "empty", explanation: "The stack is empty. Calling pop or peek now must be handled according to the API contract.", prediction: "push" },
        { items: [5], action: "push", explanation: "push(5) adds 5 at the top.", prediction: "push" },
        { items: [5,8], action: "push", explanation: "push(8) places 8 above 5.", prediction: "peek" },
        { items: [5,8], action: "peek", explanation: "peek() observes 8 but does not remove it. The stack is unchanged.", prediction: "pop" },
        { items: [5], action: "pop", removed: 8, explanation: "pop() removes and returns 8. The next top is 5.", prediction: "finish" }
      ]
    },
    "5.1": {
      type: "queue", title: "Queue: first in, first out",
      intro: "New elements join at the rear. Removal happens at the front, preserving arrival order.",
      steps: [
        { items: ["A"], action: "enqueue", explanation: "A arrives and is placed at the rear. A is also the front because the queue was empty.", prediction: "enqueue" },
        { items: ["A","B"], action: "enqueue", explanation: "B joins at the rear. A remains at the front.", prediction: "enqueue" },
        { items: ["A","B","C"], action: "enqueue", explanation: "C joins behind B. The oldest waiting item is still A.", prediction: "dequeue" },
        { items: ["B","C"], action: "dequeue", removed: "A", explanation: "Dequeue removes A from the front, not C from the rear.", prediction: "finish" }
      ]
    },
    "5.6": {
      type: "queue", title: "Circular array queue",
      intro: "A circular array reuses freed slots by wrapping the rear index to the beginning of the array.",
      steps: [
        { items: [null,"B","C","D"], front: 1, rear: 0, action: "wrapped", explanation: "The queue occupies slots 1, 2 and 3. The next rear position wraps around to slot 0.", prediction: "enqueue" },
        { items: ["E","B","C","D"], front: 1, rear: 0, action: "enqueue", explanation: "Enqueue E at slot 0. Logical order starts at front 1 and wraps: B, C, D, E.", prediction: "dequeue" },
        { items: [null,"C","D","E"], front: 1, rear: 0, action: "dequeue", explanation: "Dequeue removes B at the front. Front advances circularly to slot 2.", prediction: "finish" }
      ]
    },
    "6.1": {
      type: "tree", title: "Tree structure and relationships",
      intro: "A tree is hierarchical: one root connects to child subtrees. A tree has no cycles.",
      steps: [
        { active: "A", explanation: "A is the root. It has no parent.", prediction: "children" },
        { active: "B", explanation: "B is a child of A and A is its parent.", prediction: "children" },
        { active: "D", explanation: "D is a leaf: it has no children. The subtree rooted at B is itself a tree.", prediction: "finish" }
      ]
    },
    "6.3": {
      type: "tree", title: "Binary tree",
      intro: "Each node can have at most two children: a left child and a right child. The values do not need to be sorted.",
      steps: [
        { active: "8", explanation: "The root is 8. A binary tree node may have zero, one or two children.", prediction: "left" },
        { active: "4", explanation: "4 is the left child of 8. The left/right positions are structural, not a sorting rule.", prediction: "right" },
        { active: "12", explanation: "12 is the right child of 8. A binary tree does not automatically satisfy BST ordering.", prediction: "finish" }
      ]
    },
    "6.6": {
      type: "tree-traversal", title: "Binary tree traversal orders",
      intro: "The same tree produces different visit orders depending on when each node is processed.",
      steps: [
        { order: ["A","B","D","E","C","F"], active: "A", mode: "Preorder", explanation: "Preorder processes the node before its left and right subtrees.", prediction: "left" },
        { order: ["D","B","E","A","F","C"], active: "B", mode: "Inorder", explanation: "Inorder processes the left subtree, then the node, then the right subtree.", prediction: "right" },
        { order: ["D","E","B","F","C","A"], active: "D", mode: "Postorder", explanation: "Postorder processes both subtrees before the node.", prediction: "level" },
        { order: ["A","B","C","D","E","F"], active: "A", mode: "Level order", explanation: "Level order visits breadth-wise using a queue.", prediction: "finish" }
      ]
    },
    "6.11": {
      type: "bst", title: "Binary search tree search",
      intro: "At each node, compare the target and follow only the subtree that can contain it.",
      steps: [
        { active: 8, path: [], explanation: "Start at root 8. The target 6 is smaller, so search the left subtree.", prediction: "left" },
        { active: 4, path: [8], explanation: "At 4, target 6 is greater, so search the right subtree.", prediction: "right" },
        { active: 6, path: [8,4], explanation: "The current node equals the target. Search stops; the visited path is 8 → 4 → 6.", prediction: "found" }
      ]
    },
    "7.5": {
      type: "heap", title: "Min-heap property",
      intro: "A min-heap is a complete binary tree where every parent is less than or equal to its children. It is not fully sorted.",
      steps: [
        { values: [4,9,7,15,12,10,8], active: 0, explanation: "The root 4 is the minimum because it is no greater than its children.", prediction: "child" },
        { values: [4,9,7,15,12,10,8], active: 1, explanation: "Node 9 is greater than its parent 4, so the min-heap order is satisfied here.", prediction: "child" },
        { values: [4,9,7,15,12,10,8], active: 2, explanation: "The heap does not require 9 to be smaller than 7. Only parent-child order matters.", prediction: "finish" }
      ]
    },
    "7.6": {
      type: "heap", title: "Insert into a binary min-heap",
      intro: "Append the new value at the next open position, then sift it upward while it is smaller than its parent.",
      steps: [
        { values: [4,9,7,15,12,10,8,3], active: 7, candidate: 3, explanation: "Append 3 at the next open array index, 7. The complete-tree shape is preserved.", prediction: "parent" },
        { values: [4,9,7,3,12,10,8,15], active: 3, candidate: 3, explanation: "The inserted 3 is smaller than its parent 15, so swap them.", prediction: "swap" },
        { values: [4,3,7,9,12,10,8,15], active: 1, candidate: 3, explanation: "Now 3 is at index 1. It is smaller than parent 4, so swap again.", prediction: "swap" },
        { values: [3,4,7,9,12,10,8,15], active: 0, candidate: 3, explanation: "3 reaches the root. No parent remains, so sift-up is complete.", prediction: "finish" }
      ]
    },
    "9.4": {
      type: "graph", title: "Graph representation",
      intro: "A graph contains vertices and edges. An adjacency list stores each vertex's neighbors.",
      steps: [
        { active: "A", visited: ["A"], explanation: "Vertex A has neighbors B and C. The adjacency list records those outgoing connections.", prediction: "neighbor" },
        { active: "B", visited: ["A","B"], explanation: "A connects to B. Mark B as visited so it is not processed repeatedly.", prediction: "neighbor" },
        { active: "C", visited: ["A","B","C"], explanation: "A also connects to C. The graph may contain multiple paths and cycles.", prediction: "finish" }
      ]
    },
    "9.5": {
      type: "graph", title: "Breadth-first search (BFS)",
      intro: "BFS uses a queue and explores the graph one distance layer at a time.",
      steps: [
        { active: "A", visited: ["A"], frontier: ["B","C"], explanation: "Start at A, mark it visited and enqueue its unvisited neighbors B and C.", prediction: "dequeue" },
        { active: "B", visited: ["A","B"], frontier: ["C","D"], explanation: "Dequeue B. Visit its unvisited neighbor D and enqueue it behind C.", prediction: "dequeue" },
        { active: "C", visited: ["A","B","C"], frontier: ["D","E"], explanation: "Dequeue C. Add its unvisited neighbor E behind D.", prediction: "dequeue" },
        { active: "D", visited: ["A","B","C","D"], frontier: ["E"], explanation: "Dequeue D. Its neighbors are already visited or discovered.", prediction: "dequeue" },
        { active: "E", visited: ["A","B","C","D","E"], frontier: [], explanation: "Dequeue E. The frontier is empty, so BFS is complete.", prediction: "finish" }
      ]
    },
  };

  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  let current = null;
  let stepIndex = 0;

  function visualMarkup(config, step) {
    if (config.type === "recursion") {
      return '<div class="lesson-stack" aria-label="Call stack, top to bottom">' +
        (step.stack.length ? step.stack.slice().reverse().map((frame, index) => '<div class="lesson-stack-frame"><span>Frame ' + (index + 1) + '</span><strong>' + escapeHtml(frame) + '</strong></div>').join("") : '<p class="lesson-viz-empty">The call stack is empty.</p>') +
        '</div><p class="lesson-viz-note">Top of stack: ' + (step.stack.length ? escapeHtml(step.stack[step.stack.length - 1]) : "none") + '</p>';
    }
    if (config.type === "list" || config.type === "doubly" || config.type === "circular") {
      const nodes = step.nodes.map((value, index) => {
        const active = step.active === index;
        const inserted = value === step.inserted;
        return '<div class="lesson-node-wrap"><div class="lesson-node' + (active ? ' is-active' : '') + (inserted ? ' is-inserted' : '') + '"><strong>' + escapeHtml(value) + '</strong><span>data</span></div><small>' + (index === 0 ? 'head' : 'node') + '</small></div>';
      }).join('<span class="lesson-link-arrow">' + (config.type === "doubly" ? '⇄' : '→') + '</span>');
      const end = config.type === "circular" ? '<span class="lesson-link-return">↶ tail.next → head</span>' : '<span class="lesson-null">' + (step.terminal ? 'next = null · stop' : 'next') + '</span>';
      const direction = config.type === "doubly" ? '<p class="lesson-viz-note">prev ← current → next · ' + (step.direction || 'forward') + ' traversal</p>' : '';
      const detached = config.type === "list" && step.linkStage === 1 ? '<div class="lesson-detached-node"><strong>newNode: 15</strong><span>next → 20</span></div>' : '';
      return '<div class="lesson-linked-list" aria-label="Linked list nodes">' + nodes + end + '</div>' + detached + direction;
    }
    if (config.type === "stack") {
      return '<div class="lesson-stack-structure" aria-label="Stack with top at the top"><div class="lesson-structure-label">TOP ↓</div>' +
        (step.items.length ? step.items.slice().reverse().map((value,index) => '<div class="lesson-stack-item' + (index === 0 ? ' is-active' : '') + '"><strong>' + escapeHtml(value) + '</strong><span>' + (index === 0 ? 'top' : 'item') + '</span></div>').join('') : '<p class="lesson-viz-empty">Stack is empty</p>') +
        '<div class="lesson-structure-label">BOTTOM</div></div><p class="lesson-viz-note">Operation: ' + escapeHtml(step.action) + (step.removed !== undefined ? ' · removed ' + escapeHtml(step.removed) : '') + '</p>';
    }
    if (config.type === "queue") {
      const frontIndex = step.front !== undefined ? step.front : 0;
      const cells = step.items.map((value,index) => '<div class="lesson-queue-cell' + (value === null ? ' is-empty' : '') + (index === frontIndex && value !== null ? ' is-active' : '') + '"><strong>' + (value === null ? '—' : escapeHtml(value)) + '</strong><span>slot ' + index + '</span></div>').join('');
      return '<div class="lesson-queue-structure"><div class="lesson-queue-labels"><span>FRONT</span><span>REAR</span></div><div class="lesson-array-visual">' + cells + '</div></div><p class="lesson-viz-note">Operation: ' + escapeHtml(step.action) + (step.removed !== undefined ? ' · removed ' + escapeHtml(step.removed) : '') + (step.front !== undefined ? ' · front index ' + step.front + ' · rear index ' + step.rear : '') + '</p>';
    }
    if (config.type === "tree" || config.type === "bst" || config.type === "tree-traversal") {
      const tree = (config.type === "tree" || config.type === "tree-traversal") ? [['A'],['B','C'],['D','E','F']] : [['8'],['4','12'],['2','6','10','14']];
      const active = String(step.active);
      const levels = tree.map(level => '<div class="lesson-tree-level">' + level.map(value => '<span class="lesson-tree-node' + (active === value ? ' is-active' : '') + '">' + value + '</span>').join('') + '</div>').join('');
      const note = config.type === "tree-traversal" ? '<p class="lesson-viz-note">' + step.mode + ' · visit order: ' + step.order.join(' → ') + '</p>' : config.type === "bst" ? '<p class="lesson-viz-note">Search path: ' + step.path.concat([step.active]).join(' → ') + '</p>' : '<p class="lesson-viz-note">Root · parent/child relationships · leaf nodes</p>';
      return '<div class="lesson-tree-structure" aria-label="Tree diagram">' + levels + '</div>' + note;
    }
    if (config.type === "heap") {
      const values = step.values;
      const cells = values.map((value,index) => '<div class="lesson-array-cell' + (step.active === index ? ' is-active' : '') + '"><strong>' + value + '</strong><span>index ' + index + (index === 0 ? ' · root' : '') + '</span></div>').join('');
      return '<div class="lesson-array-visual" aria-label="Heap array representation">' + cells + '</div><p class="lesson-viz-note">parent(i) = floor((i − 1) / 2) · left(i) = 2i + 1 · right(i) = 2i + 2</p>';
    }
    if (config.type === "graph") {
      const vertices = ["A","B","C","D","E"];
      const visited = step.visited || [];
      const nodes = vertices.map(value => '<span class="lesson-graph-node' + (step.active === value ? ' is-active' : '') + (visited.includes(value) ? ' is-visited' : '') + '">' + value + '</span>').join('');
      const edges = '<div class="lesson-graph-edges">A — B · A — C · B — D · C — E</div>';
      return '<div class="lesson-graph-structure" aria-label="Graph vertices and edges">' + edges + '<div class="lesson-graph-nodes">' + nodes + '</div></div><p class="lesson-viz-note">Visited: ' + visited.join(', ') + (step.frontier ? ' · queue: ' + step.frontier.join(', ') : '') + '</p>';
    }
    const cells = config.values.map((value, index) => {
      const active = step.active === index || step.mid === index;
      const eliminated = (step.eliminated || []).includes(index);
      return '<div class="lesson-array-cell' + (active ? ' is-active' : '') + (eliminated ? ' is-eliminated' : '') + '"><strong>' + value + '</strong><span>index ' + index + '</span></div>';
    }).join("");
    let note = "";
    if (config.type === "binary") note = '<p class="lesson-viz-note">low = ' + step.low + ' · mid = ' + step.mid + ' · high = ' + step.high + ' · target = ' + config.target + '</p>';
    else if (config.type === "search") note = '<p class="lesson-viz-note">Target = ' + config.target + ' · current index = ' + step.active + '</p>';
    else note = '<p class="lesson-viz-note">Direct access: array[' + step.active + '] = ' + config.values[step.active] + '</p>';
    return '<div class="lesson-array-visual" aria-label="Array values by index">' + cells + '</div>' + note;
  }

  const predictionLabels = {
    call: "Another recursive call is added",
    return: "The most recent call returns",
    inspect: "The next array index is inspected",
    continue: "Continue to the next element",
    right: "Search the right half",
    found: "The target is found",
    finish: "The operation finishes"
  };

  Object.assign(predictionLabels, {
    follow: "Follow the next reference", null: "Reach a null link", save: "Connect the new node first",
    relink: "Update the predecessor link", backward: "Follow the previous reference",
    forward: "Follow the next reference", next: "Move to the next node", head: "Return to head",
    push: "Push another item", pop: "Pop the top item", peek: "Observe the top without removing",
    enqueue: "Add an item at the rear", dequeue: "Remove the front item", children: "Inspect a child node",
    left: "Move to the left child", right: "Move to the right child", found: "The target is found",
    level: "Visit nodes level by level", child: "Check a child against its parent",
    parent: "Compare with the parent", swap: "Swap with the parent", neighbor: "Visit a neighboring vertex"
  });

  function predictionChoices(config) {
    const choicesByType = {
      array: ["inspect", "finish"], search: ["continue", "found"], binary: ["right", "found"],
      recursion: ["call", "return", "finish"], list: ["follow", "null", "save", "relink", "finish"],
      doubly: ["backward", "forward", "finish"], circular: ["next", "head", "finish"],
      stack: ["push", "peek", "pop", "finish"], queue: ["enqueue", "dequeue", "finish"],
      tree: ["children", "left", "right", "finish"], bst: ["left", "right", "found"],
      "tree-traversal": ["left", "right", "level", "finish"], heap: ["child", "parent", "swap", "finish"],
      graph: ["neighbor", "dequeue", "finish"]
    };
    return (choicesByType[config.type] || ["finish"]).map(value => '<option value="' + value + '">' + predictionLabels[value] + '</option>').join("");
  }

  function render() {
    const root = document.getElementById("lessonVisualization");
    if (!root || !current) return;
    const step = current.steps[stepIndex];
    root.hidden = false;
    root.innerHTML = '<div class="lesson-viz-heading"><div><div class="eyebrow">Concept visualization</div><h3>' + escapeHtml(current.title) + '</h3><p>' + escapeHtml(current.intro) + '</p></div><span class="lesson-viz-counter">Step ' + (stepIndex + 1) + ' of ' + current.steps.length + '</span></div>' +
      '<div class="lesson-viz-stage">' + visualMarkup(current, step) + '</div>' +
      '<p class="lesson-viz-explanation" aria-live="polite">' + escapeHtml(step.explanation) + '</p>' +
      '<details class="lesson-viz-predict" ' + (stepIndex === current.steps.length - 1 ? 'hidden' : '') + '><summary>Pause and predict the next step</summary><div class="lesson-viz-predict-body"><label for="lessonVizPrediction">What do you expect next?</label><select id="lessonVizPrediction"><option value="">Choose a prediction</option>' + predictionChoices(current) + '</select><button type="button" class="subtle-button" data-lesson-viz-check>Check prediction</button><p id="lessonVizFeedback" role="status" aria-live="polite"></p></div></details>' +
      '<div class="lesson-viz-controls"><button type="button" class="subtle-button" data-lesson-viz-reset>Reset</button><div><button type="button" class="subtle-button" data-lesson-viz-prev ' + (stepIndex === 0 ? 'disabled' : '') + '>← Previous</button> <button type="button" class="workspace-action workspace-action-primary" data-lesson-viz-next ' + (stepIndex === current.steps.length - 1 ? 'disabled' : '') + '>Next step →</button></div></div>';
  }

  function show(sectionId) {
    const root = document.getElementById("lessonVisualization");
    const config = examples[sectionId];
    current = config || null;
    stepIndex = 0;
    if (!root) return;
    if (!config) { root.hidden = true; root.innerHTML = ""; return; }
    render();
  }

  document.addEventListener("grand-line:lesson-rendered", event => show(event.detail && event.detail.sectionId));
  document.addEventListener("click", event => {
    const root = document.getElementById("lessonVisualization");
    if (!root || !current) return;
    if (event.target.closest("[data-lesson-viz-reset]")) { stepIndex = 0; render(); return; }
    if (event.target.closest("[data-lesson-viz-prev]") && stepIndex > 0) { stepIndex--; render(); return; }
    if (event.target.closest("[data-lesson-viz-next]") && stepIndex < current.steps.length - 1) { stepIndex++; render(); return; }
    if (event.target.closest("[data-lesson-viz-check]")) {
      const select = root.querySelector("#lessonVizPrediction");
      const feedback = root.querySelector("#lessonVizFeedback");
      if (!select || !feedback || !select.value) { if (feedback) feedback.textContent = "Choose a prediction first."; return; }
      const expected = current.steps[stepIndex].prediction;
      feedback.textContent = select.value === expected
        ? "Correct. " + current.steps[Math.min(stepIndex + 1, current.steps.length - 1)].explanation
        : "Not quite. Think about the current state and the next operation, then try again.";
    }
  });

  global.GrandLineLessonVisualizations = { show: show, has: sectionId => Boolean(examples[sectionId]) };
})(window);
