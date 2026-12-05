/* Java-adapted lessons for Chapters 3–21, mapped to source ToC IDs. */
window.GRAND_LINE_REMAINING_LESSONS = {
  "3.1": {
    "html": "<section>\n  <h3>1. Concept: What is a linked list?</h3>\n  <p>A <strong>linked list</strong> is a linear data structure made of separate objects called <strong>nodes</strong>. Each node stores an element and a reference to another node. In a basic singly linked list, the reference is called <code>next</code>.</p>\n  <p>The list is accessed through a reference named <code>head</code>. The head refers to the first node. The final node has <code>next == null</code>, which marks the end of the list.</p>\n  <pre><code>head\n  |\n  v\n+------+------+    +------+------+    +------+------+\n|  10  | next |-->|  20  | next |-->|  30  | null |\n+------+------+   +------+------+   +------+------+\n   node 1             node 2             node 3</code></pre>\n\n  <h3>2. Intuition: a chain of connected boxes</h3>\n  <p>Imagine three people standing in a line. Each person knows who comes next, but does not need to know where that person is standing in memory. To reach the third person, start with the first and follow the links one at a time.</p>\n  <p>This is the key difference from an array: an array uses an index to calculate where an element is, while a linked list follows references from node to node.</p>\n\n  <h3>3. What does a node contain?</h3>\n  <p>For a singly linked list, a node has two parts:</p>\n  <ul>\n    <li><strong>data</strong> — the value stored in this node.</li>\n    <li><strong>next</strong> — a reference to the next node, or <code>null</code> if this is the final node.</li>\n  </ul>\n  <p><code>head</code> is not the first value itself. It is a reference to the first node. If <code>head == null</code>, the list is empty.</p>\n\n  <h3>4. How this maps to Java</h3>\n  <p>Java variables of class types hold object references. A <code>Node</code> object stores its value and a reference to another <code>Node</code>. Assigning <code>first.next = second</code> connects the first node to the second; it does not copy the second node.</p>\n  <p>Java manages object memory automatically. When a node is no longer reachable from any live reference, it can become eligible for garbage collection. Do not confuse this with manually freeing a node as in some lower-level languages.</p>\n\n  <h3>5. How traversal works</h3>\n  <p>Because a linked list has no direct index-based access, traversal begins at <code>head</code>. Keep a temporary reference, often named <code>current</code>. Process the current node, then move to <code>current.next</code>. Stop when <code>current</code> becomes <code>null</code>.</p>\n  <ol>\n    <li>Set <code>current = head</code>.</li>\n    <li>While <code>current != null</code>, read or process <code>current.data</code>.</li>\n    <li>Advance with <code>current = current.next</code>.</li>\n  </ol>\n  <p>Use a temporary reference for traversal. Moving <code>head</code> itself would lose the entry point to the list.</p>\n\n  <h3>6. Linked list versus array: the first comparison</h3>\n  <ul>\n    <li><strong>Array:</strong> elements occupy indexed positions in an array object; accessing a known index is constant time.</li>\n    <li><strong>Linked list:</strong> nodes are connected by references; reaching the node at position <em>i</em> requires following links from the head.</li>\n    <li><strong>Important:</strong> linked lists do not make every insertion or deletion constant time. Finding the required position may itself require traversal. The later sections compare these operations in detail.</li>\n  </ul>\n\n  <h3>7. Complexity preview</h3>\n  <p>For a singly linked list with <em>n</em> nodes:</p>\n  <ul>\n    <li><strong>Read the head:</strong> O(1), because the head reference is already available.</li>\n    <li><strong>Visit every node:</strong> O(n), because each node is visited once.</li>\n    <li><strong>Find a value (unsorted list):</strong> best O(1) if it is at the head; worst O(n) if it is at the end or absent. Under a uniformly distributed successful-search assumption, average O(n).</li>\n    <li><strong>Auxiliary space for iterative traversal:</strong> O(1), because only a fixed number of references are used.</li>\n  </ul>\n  <p>These are operation costs, not a claim that the entire data structure has one single time complexity.</p>\n\n  <h3>8. Common misconceptions</h3>\n  <ul>\n    <li>A node does not contain the next node itself; it contains a reference to that node.</li>\n    <li><code>head</code> is a reference, not an integer index.</li>\n    <li>The final node points to <code>null</code> in a normal, non-circular singly linked list.</li>\n    <li>A linked list is not automatically faster or more memory-efficient than an array. The choice depends on the operations and workload.</li>\n    <li>Changing a traversal variable is safe; overwriting the only head reference can make the list inaccessible.</li>\n  </ul>\n\n  <h3>9. Check your understanding</h3>\n  <ol>\n    <li>What exactly does <code>head</code> refer to?</li>\n    <li>Why can't a singly linked list access its tenth element as directly as an array accesses index 9?</li>\n    <li>What does <code>current = current.next</code> change: the node, the link stored in the node, or the local reference named <code>current</code>?</li>\n  </ol>\n\n  <h3>10. Practice</h3>\n  <p>Draw a three-node list containing <code>4</code>, <code>15</code> and <code>7</code>. Label <code>head</code>, each node's <code>data</code> and <code>next</code>, and the final <code>null</code>. Then explain aloud how a traversal reaches <code>7</code>.</p>\n  <p><strong>Mastery checkpoint:</strong> Continue when you can draw the node structure, explain Java references, trace traversal without losing <code>head</code>, and justify why a full traversal takes O(n).</p>\n</section>",
    "trace": "<strong>Dry run: traverse 10 → 20 → 30 → null</strong>\n<p>Start with <code>current = head</code>. At each iteration, read the current value and then follow its <code>next</code> reference.</p>\n<table>\n  <thead><tr><th>Step</th><th>current before visit</th><th>Value printed</th><th>current after advance</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>Node(10)</td><td>10</td><td>Node(20)</td></tr>\n    <tr><td>2</td><td>Node(20)</td><td>20</td><td>Node(30)</td></tr>\n    <tr><td>3</td><td>Node(30)</td><td>30</td><td>null</td></tr>\n    <tr><td>Stop</td><td>null</td><td>—</td><td>Loop condition is false</td></tr>\n  </tbody>\n</table>\n<p><strong>Pointer invariant:</strong> before each visit, <code>current</code> refers to the next node that has not yet been processed. <code>head</code> remains unchanged throughout.</p>\n<p><strong>Result:</strong> <code>10 20 30</code></p>\n<p><strong>Complexity derivation:</strong> if there are <em>n</em> nodes, the loop body runs exactly <em>n</em> times and then checks <code>null</code> once more: O(n) time. The algorithm stores only <code>current</code> (plus the input reference), regardless of list length: O(1) auxiliary space.</p>\n<p><strong>Boundary checks:</strong> for an empty list, <code>head == null</code>, so the loop runs zero times. For a one-node list, the value is processed once and then <code>current</code> becomes <code>null</code>.</p>",
    "code": "public class LinkedListTraversalDemo {\n    private static class Node {\n        int data;\n        Node next;\n\n        Node(int data) {\n            this.data = data;\n            this.next = null;\n        }\n    }\n\n    private static void printList(Node head) {\n        Node current = head;\n\n        while (current != null) {\n            System.out.print(current.data + \" \");\n            current = current.next;\n        }\n\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        Node head = new Node(10);\n        head.next = new Node(20);\n        head.next.next = new Node(30);\n\n        printList(head); // 10 20 30\n    }\n}"
  },
  "3.2": {
    "html": "<section>\n  <h3>1. Concept: What is a Linked List ADT?</h3>\n  <p><strong>ADT</strong> means <em>Abstract Data Type</em>. It describes a collection by the values it stores and the operations a user can perform, without requiring the user to know how those operations are implemented.</p>\n  <p>A <strong>List ADT</strong> describes an ordered sequence. A <strong>Linked List</strong> is one way to implement that sequence using nodes and references.</p>\n  <pre><code>                 LIST ADT\n       \"What can I do with this list?\"\n       insert · delete · count · ...\n                    |\n          implementation boundary\n                    |\n            LINKED LIST\n       head → [data | next] → ... → null</code></pre>\n  <p>Keep these two ideas separate:</p>\n  <ul>\n    <li><strong>ADT / contract:</strong> what an operation means, what inputs it accepts, what result it returns, and what happens at invalid boundaries.</li>\n    <li><strong>Data structure / implementation:</strong> how the operation is carried out using fields, nodes, references, arrays, or other storage.</li>\n  </ul>\n\n  <h3>2. Intuition: a remote-control analogy</h3>\n  <p>A remote control gives you buttons such as power and volume. You can use those buttons without knowing the circuitry inside the television. The buttons form the usable interface; the circuitry is the implementation.</p>\n  <p>A List ADT works in the same way. A caller asks to insert an item at a position. The caller should not need to know which node references are updated to make that happen.</p>\n\n  <h3>3. The operation contract used in this lesson</h3>\n  <p>The current Chapter 3 curriculum identifies these operations for this section. To make the Java examples unambiguous, this lesson adopts the following conventions:</p>\n  <table>\n    <thead><tr><th>Operation</th><th>Meaning and contract</th></tr></thead>\n    <tbody>\n      <tr><td><code>insert(index, value)</code></td><td>Insert before the element currently at <code>index</code>. Valid indexes are <code>0..count</code>. Index 0 inserts at the front; index <code>count</code> appends.</td></tr>\n      <tr><td><code>delete(index)</code></td><td>Remove and return the element at <code>index</code>. Valid indexes are <code>0..count-1</code>.</td></tr>\n      <tr><td><code>deleteList()</code></td><td>Make the list empty. Afterward, count is zero.</td></tr>\n      <tr><td><code>count()</code></td><td>Return the number of elements currently stored.</td></tr>\n      <tr><td><code>nthFromEnd(n)</code></td><td>Return the element <em>n</em> positions from the end, using one-based counting: 1 means the last element.</td></tr>\n    </tbody>\n  </table>\n  <p><strong>Indexing convention:</strong> insert and delete use zero-based indexes, like Java arrays and <code>List</code>. <code>nthFromEnd</code> is deliberately one-based because “1st from the end” naturally means the last element. Never mix these two conventions.</p>\n  <p><strong>Invalid input:</strong> this lesson's Java implementation throws <code>IndexOutOfBoundsException</code> for an invalid index or an <code>n</code> outside <code>1..count</code>. A different implementation could choose another error contract, but it must document it consistently.</p>\n\n  <h3>4. Why separate the ADT from its implementation?</h3>\n  <p>Imagine that the same List ADT is implemented in two different ways:</p>\n  <pre><code>Array-backed representation:\n+-----+-----+-----+-----+\n| 10  | 20  | 30  |     |\n+-----+-----+-----+-----+\n\nLinked representation:\nhead\n |\n v\n[10 | •] → [20 | •] → [30 | null]</code></pre>\n  <p>Both can provide the same logical operations. Their internal work and performance can differ. For example, accessing an array position is direct, while a linked implementation must follow references to reach a position. The caller can still use the same operation contract.</p>\n  <p>This is why an ADT is useful: code that depends on the contract can be separated from code that depends on a particular representation.</p>\n\n  <h3>5. Java: express the contract with an interface</h3>\n  <p>A Java interface is a natural way to describe the operations a type promises to provide. It declares method signatures without prescribing the node layout or pointer updates.</p>\n  <pre><code>interface ListADT&lt;E&gt; {\n    void insert(int index, E element);\n    E delete(int index);\n    void deleteList();\n    int count();\n    E nthFromEnd(int n);\n}</code></pre>\n  <p>The generic type <code>E</code> means the list can store values of a chosen reference type, rather than being restricted to integers. A class that implements this interface must define the declared operations.</p>\n\n  <h3>6. Read the implementation boundary correctly</h3>\n  <p>In the complete example in the code panel, client code uses a variable typed as <code>ListADT&lt;Integer&gt;</code>. The actual object is a <code>SinglyLinkedList&lt;Integer&gt;</code>. The client calls methods from the contract; it does not manipulate <code>head</code> or <code>next</code> directly.</p>\n  <p>Inside the implementation, the class maintains a <code>head</code> reference and a <code>size</code> counter. Those fields are representation choices, not part of the ADT contract.</p>\n\n  <h3>7. Trace the contract before looking at pointers</h3>\n  <p>Start with an empty list and perform these requests:</p>\n  <ol>\n    <li><code>insert(0, 10)</code></li>\n    <li><code>insert(1, 20)</code></li>\n    <li><code>insert(2, 30)</code></li>\n    <li><code>insert(1, 15)</code></li>\n  </ol>\n  <p>From the caller's point of view, the result is simply the ordered sequence <code>[10, 15, 20, 30]</code>. The contract tells the caller what each request means; the implementation takes care of preserving the links.</p>\n\n  <h3>8. Complexity depends on the representation</h3>\n  <p>For the singly linked implementation in the code panel, assume there is a <code>head</code> reference and a stored <code>size</code>, but no tail reference:</p>\n  <table>\n    <thead><tr><th>Operation</th><th>Best</th><th>Average</th><th>Worst</th></tr></thead>\n    <tbody>\n      <tr><td><code>insert(index, value)</code></td><td>O(1), at index 0</td><td>O(n), for a broadly distributed index</td><td>O(n), near the end</td></tr>\n      <tr><td><code>delete(index)</code></td><td>O(1), at index 0</td><td>O(n), for a broadly distributed index</td><td>O(n), near the end</td></tr>\n      <tr><td><code>deleteList()</code></td><td>O(1)</td><td>O(1)</td><td>O(1)</td></tr>\n      <tr><td><code>count()</code></td><td>O(1)</td><td>O(1)</td><td>O(1)</td></tr>\n      <tr><td><code>nthFromEnd(n)</code></td><td>O(n)</td><td>O(n)</td><td>O(n)</td></tr>\n    </tbody>\n  </table>\n  <p>Why is <code>count()</code> O(1) here? The implementation updates <code>size</code> whenever it inserts or deletes. If it had to walk from <code>head</code> and count every node on each call, count would take O(n) instead.</p>\n  <p><code>nthFromEnd</code> uses two references. One reference moves ahead by <code>n</code> nodes; then both move together until the leading reference reaches <code>null</code>. Exactly one full list-length of link advances is performed across those phases, so the time is O(n).</p>\n  <p><strong>Auxiliary space:</strong> each operation uses O(1) extra working space in this implementation. The list itself stores n nodes and therefore occupies O(n) structural space. Do not confuse total data-structure storage with the extra space used by one operation.</p>\n\n  <h3>9. Common mistakes</h3>\n  <ul>\n    <li>Confusing the ADT's method contract with the linked list's private node structure.</li>\n    <li>Using index <code>count</code> for deletion. That is a valid insertion position, but not a valid existing element position.</li>\n    <li>Assuming <code>nthFromEnd(0)</code> means the last element. This lesson defines <code>nthFromEnd</code> as one-based.</li>\n    <li>Assuming <code>count()</code> must always be O(n). Its cost depends on whether the implementation maintains a count.</li>\n    <li>Claiming every insertion is O(1). Finding the predecessor can require traversal first.</li>\n    <li>Exposing <code>head</code> or node references to callers, allowing them to bypass the contract and break list invariants.</li>\n  </ul>\n\n  <h3>10. Check your understanding</h3>\n  <ol>\n    <li>What does the ADT specify, and what does the linked-list implementation specify?</li>\n    <li>Why is index <code>count</code> valid for insertion but invalid for deletion?</li>\n    <li>Why can two implementations provide the same ADT but have different operation costs?</li>\n    <li>What extra information makes <code>count()</code> constant time in the implementation shown?</li>\n  </ol>\n\n  <h3>11. Practice</h3>\n  <p>Write the contract for one additional operation of your choice. State its input, return value, valid input range, and behavior when the list is empty. Do not write its pointer logic yet.</p>\n  <p><strong>Mastery checkpoint:</strong> You are ready to move on when you can explain the difference between an ADT and an implementation, state every operation's boundary rules, and explain why complexity belongs to an implementation rather than to the operation name alone.</p>\n</section>",
    "trace": "<strong>Dry run: applying the ADT contract</strong>\n<p>Start with an empty list. The table shows the logical list after each request; callers do not need to see the internal node references.</p>\n<table>\n  <thead><tr><th>Request</th><th>Result</th><th>List after operation</th><th>Count</th></tr></thead>\n  <tbody>\n    <tr><td>Initial state</td><td>—</td><td>[]</td><td>0</td></tr>\n    <tr><td><code>insert(0, 10)</code></td><td>Inserted</td><td>[10]</td><td>1</td></tr>\n    <tr><td><code>insert(1, 20)</code></td><td>Inserted at end</td><td>[10, 20]</td><td>2</td></tr>\n    <tr><td><code>insert(2, 30)</code></td><td>Inserted at end</td><td>[10, 20, 30]</td><td>3</td></tr>\n    <tr><td><code>insert(1, 15)</code></td><td>Inserted before old index 1</td><td>[10, 15, 20, 30]</td><td>4</td></tr>\n    <tr><td><code>nthFromEnd(2)</code></td><td>Returns 20</td><td>[10, 15, 20, 30]</td><td>4</td></tr>\n    <tr><td><code>delete(1)</code></td><td>Returns 15</td><td>[10, 20, 30]</td><td>3</td></tr>\n    <tr><td><code>deleteList()</code></td><td>List cleared</td><td>[]</td><td>0</td></tr>\n  </tbody>\n</table>\n<p><strong>Pointer trace for insert(1, 15):</strong> before insertion, the nodes are <code>10 → 20 → 30 → null</code>. The implementation finds the node at index 0 (value 10), makes the new node point to the old next node (20), and then makes 10 point to the new node.</p>\n<pre><code>Before: 10 → 20 → 30 → null\n         |\n         +-- predecessor at index 0\n\nAfter:  10 → 15 → 20 → 30 → null</code></pre>\n<p><strong>Two-reference trace for nthFromEnd(2):</strong> fast advances two links from 10 to 20. Then fast and slow advance together: fast goes to 30 while slow goes to 15; fast then reaches null while slow reaches 20. The answer is 20, the second element from the end.</p>\n<p><strong>Invariant:</strong> after each successful insert or delete, <code>size</code> equals the number of nodes reachable from <code>head</code>. The list's order matches the order promised by the operation contract.</p>\n<p><strong>Boundary checks:</strong> inserting into an empty list at index 0 is valid. Deleting from an empty list is invalid. For a list of size 3, insert indexes 0 through 3 are valid; delete indexes 0 through 2 are valid. <code>nthFromEnd(1)</code> returns the last element, while <code>nthFromEnd(4)</code> is invalid when count is 3.</p>",
    "code": "public class LinkedListADTExample {\n\n    // The contract: callers depend on these operations, not on nodes.\n    interface ListADT<E> {\n        void insert(int index, E element);\n        E delete(int index);\n        void deleteList();\n        int count();\n        E nthFromEnd(int n);\n    }\n\n    private static final class Node<E> {\n        private final E data;\n        private Node<E> next;\n\n        private Node(E data) {\n            this.data = data;\n        }\n    }\n\n    // One linked-node implementation of the List ADT.\n    static final class SinglyLinkedList<E> implements ListADT<E> {\n        private Node<E> head;\n        private int size;\n\n        @Override\n        public void insert(int index, E element) {\n            checkInsertIndex(index);\n            Node<E> newNode = new Node<>(element);\n\n            if (index == 0) {\n                newNode.next = head;\n                head = newNode;\n            } else {\n                Node<E> previous = head;\n                for (int i = 0; i < index - 1; i++) {\n                    previous = previous.next;\n                }\n\n                newNode.next = previous.next;\n                previous.next = newNode;\n            }\n\n            size++;\n        }\n\n        @Override\n        public E delete(int index) {\n            checkElementIndex(index);\n            Node<E> removed;\n\n            if (index == 0) {\n                removed = head;\n                head = head.next;\n            } else {\n                Node<E> previous = head;\n                for (int i = 0; i < index - 1; i++) {\n                    previous = previous.next;\n                }\n\n                removed = previous.next;\n                previous.next = removed.next;\n            }\n\n            removed.next = null;\n            size--;\n            return removed.data;\n        }\n\n        @Override\n        public void deleteList() {\n            head = null;\n            size = 0;\n        }\n\n        @Override\n        public int count() {\n            return size;\n        }\n\n        @Override\n        public E nthFromEnd(int n) {\n            if (n < 1 || n > size) {\n                throw new IndexOutOfBoundsException(\n                    \"n must be between 1 and \" + size\n                );\n            }\n\n            Node<E> fast = head;\n            Node<E> slow = head;\n\n            for (int i = 0; i < n; i++) {\n                fast = fast.next;\n            }\n\n            while (fast != null) {\n                fast = fast.next;\n                slow = slow.next;\n            }\n\n            return slow.data;\n        }\n\n        private void checkInsertIndex(int index) {\n            if (index < 0 || index > size) {\n                throw new IndexOutOfBoundsException(\n                    \"index: \" + index + \", size: \" + size\n                );\n            }\n        }\n\n        private void checkElementIndex(int index) {\n            if (index < 0 || index >= size) {\n                throw new IndexOutOfBoundsException(\n                    \"index: \" + index + \", size: \" + size\n                );\n            }\n        }\n\n        @Override\n        public String toString() {\n            StringBuilder result = new StringBuilder(\"[\");\n            Node<E> current = head;\n\n            while (current != null) {\n                if (result.length() > 1) {\n                    result.append(\", \");\n                }\n                result.append(current.data);\n                current = current.next;\n            }\n\n            return result.append(\"]\").toString();\n        }\n    }\n\n    public static void main(String[] args) {\n        ListADT<Integer> list = new SinglyLinkedList<>();\n\n        list.insert(0, 10);\n        list.insert(1, 20);\n        list.insert(2, 30);\n        list.insert(1, 15);\n\n        System.out.println(\"List: \" + list);\n        System.out.println(\"Count: \" + list.count());\n        System.out.println(\"2nd from end: \" + list.nthFromEnd(2));\n        System.out.println(\"Deleted value: \" + list.delete(1));\n        System.out.println(\"After delete: \" + list);\n\n        list.deleteList();\n        System.out.println(\"After deleteList, count: \" + list.count());\n    }\n}"
  },
  "3.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>Arrays give direct indexed access; linked lists can change links without shifting a suffix once the node is located.</p>",
    "trace": "<strong>Example:</strong> Front insertion shifts array elements but changes only a few list references.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "3.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>Arrays use contiguous storage; dynamic arrays resize by allocating a larger array and copying elements.</p>",
    "trace": "<strong>Example:</strong> Doubling capacity gives occasional O(n) resize and amortized O(1) append.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "3.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>Compare access, insertion, deletion, memory overhead, and locality for arrays, dynamic arrays, and linked lists.</p>",
    "trace": "<strong>Example:</strong> Array index access is O(1); reaching the nth list node is O(n).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "3.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>Singly linked nodes contain data and next. Insertion and deletion depend on the node before the target and may require updating head.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> For 4→15→7, insert 9 after 15 by linking 9 to 7, then 15 to 9.<br><br><strong>Dry run and analysis:</strong> Reverse 10→20→30→null: save next, reverse current.next, advance pointers, return previous. Time O(n), space O(1).",
    "code": "static final class Node {int value;Node next;Node(int v){value=v;}}\nstatic Node reverse(Node head){Node prev=null,cur=head;while(cur!=null){Node next=cur.next;cur.next=prev;prev=cur;cur=next;}return prev;}"
  },
  "3.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>Doubly linked nodes have previous and next links, enabling backward traversal and deletion with a node reference at extra memory cost.</p>",
    "trace": "<strong>Example:</strong> Remove B from A⇄B⇄C by connecting A.next to C and C.prev to A.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "3.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>Circular lists connect tail to head, so traversal ends when the start node is reached again.</p>",
    "trace": "<strong>Example:</strong> Use do-while and stop when current==head, not at null.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "3.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>The memory-efficient doubly linked representation reduces link storage while making navigation more complex.</p>",
    "trace": "<strong>Example:</strong> It is a specialized memory optimization; ordinary Java nodes are simpler.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "3.10": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>Unrolled lists store several elements per node to reduce reference overhead and improve locality.</p>",
    "trace": "<strong>Example:</strong> Split a full block and reconnect its neighboring blocks.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "3.11": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>Skip lists add multiple forward levels, providing expected logarithmic ordered operations.</p>",
    "trace": "<strong>Example:</strong> Move at a level while the next key is smaller, then descend a level.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "3.12": {
    "html": "<p><strong>Chapter context:</strong> This chapter moves from array indexing to reference-based sequences. Preserve links while changing nodes.</p><p>The problem set covers nth-from-end, cycles, cycle start/length, sorted insertion, reversal and intersection.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 56 numbered questions from Linked Lists are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Floyd slow/fast pointers detect cycles in O(n) time and O(1) extra space.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "4.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies LIFO behavior, Stack ADT, implementations and expression applications.</p><p>A stack is a Last-In First-Out ADT with insertion and removal at the top.</p>",
    "trace": "<strong>Example:</strong> Push 10,20,30; pop returns 30 first.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "4.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies LIFO behavior, Stack ADT, implementations and expression applications.</p><p>Stacks model nested calls, recursion, expression processing and latest-first work.</p>",
    "trace": "<strong>Example:</strong> A callee runs while its caller waits; return resumes the caller.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "4.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies LIFO behavior, Stack ADT, implementations and expression applications.</p><p>The Stack ADT includes push, pop, peek/top, isEmpty and size; define empty-stack behavior.</p>",
    "trace": "<strong>Example:</strong> Java Deque is preferred over the legacy Stack class for new code.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "4.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies LIFO behavior, Stack ADT, implementations and expression applications.</p><p>Applications include balanced symbols, expression conversion/evaluation, recursion and history-like operations.</p>",
    "trace": "<strong>Example:</strong> Push opening brackets; closing brackets must match and pop. Stack finishes empty.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "4.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies LIFO behavior, Stack ADT, implementations and expression applications.</p><p>Array stacks use a top index; linked stacks add/remove at the head.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Use top=-1 for empty; check underflow before pop.<br><br><strong>Dry run and analysis:</strong> Push 7 then 4; pop returns 4 then 7. Normal operations O(1); resize is occasional O(n), amortized push O(1).",
    "code": "static final class IntStack {private int[] a=new int[8];private int top=-1;\nvoid push(int x){if(top+1==a.length)a=Arrays.copyOf(a,a.length*2);a[++top]=x;}\nint pop(){if(top<0)throw new NoSuchElementException();return a[top--];}\nint peek(){if(top<0)throw new NoSuchElementException();return a[top];}}"
  },
  "4.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies LIFO behavior, Stack ADT, implementations and expression applications.</p><p>Compare array and linked implementations by speed, resizing, memory overhead and locality.</p>",
    "trace": "<strong>Example:</strong> Resizing can cost O(n) once; dynamic-array push is amortized O(1).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "4.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies LIFO behavior, Stack ADT, implementations and expression applications.</p><p>Problems include expression evaluation, two-stack infix evaluation, O(1) minimum, permutations and palindrome checking.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 31 numbered questions from Stacks are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Postfix 123*+5- evaluates to 2; source has more exercises.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "5.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies FIFO behavior, Queue ADT and implementations that avoid shifting.</p><p>A queue is a First-In First-Out ADT: enqueue at rear and dequeue at front.</p>",
    "trace": "<strong>Example:</strong> Enqueue A,B,C; dequeue returns A.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "5.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies FIFO behavior, Queue ADT and implementations that avoid shifting.</p><p>Queues model waiting lines, scheduling and shared-resource service.</p>",
    "trace": "<strong>Example:</strong> Printer jobs are processed in arrival order.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "5.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies FIFO behavior, Queue ADT and implementations that avoid shifting.</p><p>Queue operations include enqueue, dequeue, front/peek, isEmpty and size.</p>",
    "trace": "<strong>Example:</strong> [A,B,C] after dequeue A then enqueue D becomes [B,C,D].<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "5.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies FIFO behavior, Queue ADT and implementations that avoid shifting.</p><p>Queue exceptions include removal from empty and capacity errors.</p>",
    "trace": "<strong>Example:</strong> ArrayDeque.remove throws on empty; poll returns null.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "5.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies FIFO behavior, Queue ADT and implementations that avoid shifting.</p><p>Applications include BFS, scheduling, simulation and buffering.</p>",
    "trace": "<strong>Example:</strong> BFS dequeues a vertex and enqueues unvisited neighbors.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "5.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies FIFO behavior, Queue ADT and implementations that avoid shifting.</p><p>Circular-array queues reuse slots by wrapping indices modulo capacity.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> With capacity five, next index is (index+1)%5.<br><br><strong>Dry run and analysis:</strong> Capacity four: enqueue A,B,C; dequeue A; enqueue D then E. Rear wraps to slot zero. Operations O(1).",
    "code": "static final class CircularQueue {private final int[] a;private int front=0,size=0;\nCircularQueue(int n){if(n<=0)throw new IllegalArgumentException();a=new int[n];}\nvoid enqueue(int x){if(size==a.length)throw new IllegalStateException(\"full\");a[(front+size)%a.length]=x;size++;}\nint dequeue(){if(size==0)throw new NoSuchElementException();int x=a[front];front=(front+1)%a.length;size--;return x;}}"
  },
  "5.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies FIFO behavior, Queue ADT and implementations that avoid shifting.</p><p>Problems focus on FIFO implementation, circular arrays, scheduling and front/rear invariants.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 11 numbered questions from Queues are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Test empty, one item, wraparound and full-capacity states.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>A tree is hierarchical, with a root and parent-child edges; n nodes have n-1 edges.</p>",
    "trace": "<strong>Example:</strong> A leaf has no children.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>Terms include root, parent, child, sibling, ancestor, descendant, leaf, degree, depth, height and subtree.</p>",
    "trace": "<strong>Example:</strong> Depth counts downward from root; height is longest downward path. Check edge or level convention.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>A binary tree permits at most two children, called left and right.</p>",
    "trace": "<strong>Example:</strong> A binary tree is not automatically a BST; ordering is a separate invariant.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>Types include full, complete, perfect, skewed and extended binary trees.</p>",
    "trace": "<strong>Example:</strong> Complete fills last level left-to-right; perfect fills every child position.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>Properties relate height, levels, leaves and maximum nodes.</p>",
    "trace": "<strong>Example:</strong> A perfect tree with three levels contains 1+2+4=7 nodes.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>Traversals include inorder, preorder, postorder and level order.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p><p><strong>Source problem coverage:</strong> 35 numbered questions from Binary Trees (Problems 1–35) are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Root 2 with children 1,3: inorder 1,2,3; preorder 2,1,3; postorder 1,3,2; level order 2,1,3.<br><br><strong>Dry run and analysis:</strong> Root 2 with children 1,3 gives inorder 1,2,3 and level order 2,1,3. Time O(n); recursion O(height), queue O(width).",
    "code": "static void inorder(Node n){if(n==null)return;inorder(n.left);System.out.print(n.value+\" \");inorder(n.right);}\nstatic void levelOrder(Node root){if(root==null)return;Queue<Node> q=new ArrayDeque<>();q.add(root);\nwhile(!q.isEmpty()){Node n=q.remove();System.out.print(n.value+\" \");if(n.left!=null)q.add(n.left);if(n.right!=null)q.add(n.right);}}"
  },
  "6.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>N-ary trees allow any number of children, represented by a child collection or child-sibling links.</p><p><strong>Source problem coverage:</strong> 9 numbered questions from Generic Trees (Problems 36–44) are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> A folder visits all child folders and files.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>Threaded trees use null links as predecessor/successor threads for traversal with less auxiliary storage.</p><p><strong>Source problem coverage:</strong> 2 numbered questions from Threaded Binary Trees (Problems 45–46) are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Follow a successor thread only when the link is marked as a thread.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>Expression trees place operators internally and operands at leaves.</p>",
    "trace": "<strong>Example:</strong> For (a+b)*c, postorder is a b + c *.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.10": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>XOR trees use XOR's associative and self-inverse properties.</p>",
    "trace": "<strong>Example:</strong> x XOR x=0 and x XOR 0=x; prefix XORs isolate ranges.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.11": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>BST ordering sends smaller keys left and larger keys right under a duplicate policy.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p><p><strong>Source problem coverage:</strong> 26 numbered questions from Binary Search Trees (Problems 47–72) are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Search follows one root-to-leaf path and costs O(height).<br><br><strong>Dry run and analysis:</strong> Search 7 from root 8: go left to 3 then right. Cost O(height), balanced O(log n), skewed O(n).",
    "code": "static Node searchBst(Node root,int x){Node cur=root;while(cur!=null&&cur.value!=x)cur=x<cur.value?cur.left:cur.right;return cur;}"
  },
  "6.12": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>Balanced BSTs keep height logarithmic so search and updates stay efficient.</p>",
    "trace": "<strong>Example:</strong> Sorted insertion into a plain BST may create a chain.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.13": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>AVL trees keep left/right subtree heights within one; rotations restore the invariant.</p><p><strong>Source problem coverage:</strong> 21 numbered questions from AVL Trees and subsequent tree problems (Problems 73–93) are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Insert 30,20,10 then right-rotate at 30 to make 20 root.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "6.14": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops tree terminology, properties, traversals, search trees, balancing and variants.</p><p>The book surveys red-black, splay, B, augmented, interval/segment and scapegoat trees.</p>\n<h3>6.14.1 Red-Black Trees</h3>\n<p>A red-black tree is a BST whose nodes carry a red or black color. The book lists four rules: the root is black; external leaves are black; children of a red node are black; and all root-to-leaf paths have the same black depth. Rotations and recoloring preserve these rules. The book states worst-case O(log n) for insertion, deletion, predecessor, successor, minimum and maximum.</p>\n<h3>6.14.2 Splay Trees</h3>\n<p>A splay tree is a self-adjusting BST. Accesses cause rotations that move the accessed node toward the root, favoring recently accessed items. The book states that a sequence of K operations with at most n nodes takes O(K log n) in the worst case (amortized O(log n) per operation); one individual operation may still take O(n).</p>\n<h3>6.14.3 B-Trees</h3>\n<p>A B-tree node stores multiple ordered keys. For minimum degree t, each non-root node has at least t−1 keys and at most 2t−1 keys; a node with r keys has r+1 children. A non-empty root has at least one key. Splitting a full child promotes its median key to the parent; if the root splits, the tree gains a level. Deletion may replace an internal key with its predecessor or merge/borrow among child nodes to restore occupancy.</p>\n<p>The large branching factor reduces the number of node visits and disk accesses. The source explains choosing node size to align with storage-block size, making B-trees suitable when all data cannot reside in primary memory.</p>\n<h3>6.14.4 Augmented Trees</h3>\n<p>An augmented tree stores extra metadata in each node for a target query. For order-statistic selection in a balanced BST, store subtree size:</p>\n<pre>size(x) = size(x.left) + size(x.right) + 1</pre>\n<p>For kth-smallest, compare k with size(left)+1. If equal, return the current key; if smaller, descend left; if larger, descend right after subtracting size(left)+1. With a balanced tree, the book gives O(log n) time and O(log n) recursion stack.</p>\n<h3>6.14.5 Interval Trees and Segment Trees</h3>\n<p>Interval trees store intervals and support queries for an interval containing a point. Segment trees represent array ranges in a balanced, heap-like structure. Each node stores information for an interval, such as the sum, minimum or maximum. The book describes range query/update operations in logarithmic time and a linear-time build.</p>\n<p>The source contrasts a plain array (O(n) range scan, O(1) point update) with prefix sums (O(1) sum query, O(n) point update). Segment trees balance these operations for repeated interactive queries and updates. The interval-tree construction sorts the 2n endpoints and recursively chooses a median endpoint.</p>\n<h3>6.14.6 Scapegoat Trees</h3>\n<p>A scapegoat tree rebalances when a child's size exceeds an α fraction of its parent's size. The book gives 0.5&lt;α&lt;1. After an insertion, walk upward and rebuild a subtree at a scapegoat node when the balance threshold is violated. After deletions, rebuild the whole tree when its size drops below α times the maximum size reached since the last rebuild. The source states worst-case O(log n) search and amortized O(log n) insertion/deletion.</p>",
    "trace": "<strong>Example:</strong> Choose by ordering, disk indexing, access locality or interval-query needs.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "7.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter connects priority queues to heaps and heapsort.</p><p>A priority queue removes by priority rather than arrival order.</p>",
    "trace": "<strong>Example:</strong> Max priority among 5,2,8 removes 8 first.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "7.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter connects priority queues to heaps and heapsort.</p><p>The ADT supports insert, find-min/max, and delete-min/max; declare the convention.</p>",
    "trace": "<strong>Example:</strong> For a min-queue, peek returns the smallest key without removal.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "7.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter connects priority queues to heaps and heapsort.</p><p>Applications include scheduling, event simulation, Dijkstra and Prim.</p>",
    "trace": "<strong>Example:</strong> Dijkstra extracts the smallest tentative-distance vertex next.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "7.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter connects priority queues to heaps and heapsort.</p><p>Unsorted lists, sorted lists, trees and heaps trade insertion against extreme access.</p>",
    "trace": "<strong>Example:</strong> Unsorted list insert O(1), find-min O(n); heap insert/delete-min O(log n).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "7.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter connects priority queues to heaps and heapsort.</p><p>Binary heaps are complete trees with heap order; arrays encode parent/child indices.</p>",
    "trace": "<strong>Example:</strong> Zero-based parent=(i-1)/2, left=2i+1, right=2i+2.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "7.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter connects priority queues to heaps and heapsort.</p><p>Heap insertion bubbles up; delete-min swaps in the last key and sifts down.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Insert 1 into [2,5,3,9,7] to obtain [1,5,2,9,7,3].<br><br><strong>Dry run and analysis:</strong> Sift down [2,5,3,9,7,1]: swap root with 3 then with 1, giving [1,5,2,9,7,3].",
    "code": "static void siftDown(int[] h,int n,int i){while(true){int l=2*i+1,r=l+1,m=i;\nif(l<n&&h[l]<h[m])m=l;if(r<n&&h[r]<h[m])m=r;if(m==i)return;int t=h[i];h[i]=h[m];h[m]=t;i=m;}}"
  },
  "7.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter connects priority queues to heaps and heapsort.</p><p>Heapsort builds a heap and moves its root to the sorted suffix repeatedly.</p>",
    "trace": "<strong>Example:</strong> Max-heap gives ascending order in O(n log n), O(1) extra array space.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "7.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter connects priority queues to heaps and heapsort.</p><p>Problems apply heap construction, updates, representation, heapsort and priority-queue uses.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 36 numbered questions from Priority Queues and Heaps are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Show each array swap and verify both completeness and heap order.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "8.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>Disjoint sets maintain non-overlapping sets with make-set, find and union.</p>",
    "trace": "<strong>Example:</strong> union(1,2) merges {1} and {2}; both find calls return one representative.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "8.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>Equivalence relations are reflexive, symmetric and transitive, partitioning a universe into classes.</p>",
    "trace": "<strong>Example:</strong> Equal remainders modulo three define classes.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "8.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>The ADT exposes make-set, find and union; representative identity is implementation detail.</p>",
    "trace": "<strong>Example:</strong> Create one set per graph vertex and union connected endpoints.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "8.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>Applications include equivalence-class grouping and dynamic connectivity.</p>",
    "trace": "<strong>Example:</strong> After processing edges, equal representatives mean vertices are connected.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "8.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>Quick FIND and quick UNION have opposing costs; parent forests and balancing improve a sequence.</p>\n<h3>8.6 Fast FIND Implementation (Quick FIND)</h3>\n<p>The book uses an array in which each position stores the set name (representative label) for that element. For example, if element 0 stores label 3, then FIND(0) reads the array at index 0 and returns 3.</p>\n<p><strong>FIND:</strong> O(1), because it is one array access. <strong>UNION:</strong> if a belongs to set i and b belongs to set j, scan the complete array and replace every i with j. This takes O(n). A sequence of n−1 unions can therefore take O(n²). The book notes this can still be acceptable when there are many FIND operations relative to UNION operations.</p>\n<h3>8.7 Fast UNION Implementation (Quick UNION)</h3>\n<p>The next representation stores a parent for each element. A root is identified by parent[root] = root. MAKESET(x) sets parent[x]=x. FIND follows parent links until it reaches the root. UNION(x,y) finds both roots and makes one root point to the other.</p>\n<p><strong>UNION:</strong> O(1) once both roots are known (the parent of one root changes). <strong>FIND:</strong> O(h), where h is tree height. Repeated unions can create a skew tree of height n−1, so worst-case FIND is O(n), and m FINDs can cost O(mn).</p>\n<p><strong>8.8 Fast UNION (Slow FIND) — parent forests:</strong> The source illustrates linking roots rather than relabeling every item. This makes the union link constant-time, but finding a root remains proportional to depth. A skewed parent chain is the worst case.</p>\n<p><strong>8.9 Fast UNION implementations:</strong> The book then improves tree height using UNION by Size (also called Weight) or UNION by Height (also called Rank). Attach the smaller tree below the larger, or the shorter tree below the taller. The source stores a negative size or negative height at each root; non-root entries store parent indices. Path compression changes every traversed node on a FIND path to point directly to the root. The source warns that its described path-compression implementation is paired with union-by-size.</p>",
    "trace": "<strong>Example:</strong> Array labels give quick find but union may relabel many items.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "8.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>Fast union with slow find links roots cheaply but can create tall parent chains.</p>",
    "trace": "<strong>Example:</strong> A chain requires many hops to find its root.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "8.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>Weighted/rank union and path compression keep the parent forest shallow.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Find on 1→2→3→4 rewrites visited nodes to point to 4.<br><br><strong>Dry run and analysis:</strong> Union 0-1, 2-3, then 1-2; later find compresses links. Rank/size plus compression is near-constant amortized.",
    "code": "static final class DSU {int[] p,size;DSU(int n){p=new int[n];size=new int[n];for(int i=0;i<n;i++){p[i]=i;size[i]=1;}}\nint find(int x){if(p[x]!=x)p[x]=find(p[x]);return p[x];}\nboolean union(int a,int b){int x=find(a),y=find(b);if(x==y)return false;if(size[x]<size[y]){int t=x;x=y;y=t;}p[y]=x;size[x]+=size[y];return true;}}"
  },
  "8.10": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>The summary compares implementations and near-constant amortized operations with compression and rank.</p>\n<h3>Source comparison for m operations on n objects</h3>\n<table><thead><tr><th>Implementation</th><th>Worst-case time in the book</th></tr></thead><tbody>\n<tr><td>Quick-Find</td><td>mn</td></tr><tr><td>Quick-Union</td><td>mn</td></tr><tr><td>Quick-Union by Size/Height</td><td>n + m log n</td></tr><tr><td>Path compression</td><td>n + m log n</td></tr><tr><td>Quick-Union by Size/Height + Path Compression</td><td>(m+n) log n</td></tr>\n</tbody></table>\n<p>These are the bounds printed in the source's summary table. The final row is retained as printed rather than silently replaced with a different modern bound.</p>",
    "trace": "<strong>Example:</strong> Inverse Ackermann growth is extremely slow but not exactly constant.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "8.11": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies equivalence classes and FIND/UNION trade-offs.</p><p>Problems apply representatives and unions to connectivity and equivalence classes.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 8 numbered questions from Disjoint Sets are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Edges (1,2),(2,3),(4,5) yield {1,2,3} and {4,5}.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "9.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>Graphs contain vertices and edges and may be directed, undirected, weighted or unweighted.</p>",
    "trace": "<strong>Example:</strong> Undirected edges work both ways; u→v is directional.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "9.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>Terms include vertex, edge, degree, path, cycle, component, DAG, adjacency and weight.</p>",
    "trace": "<strong>Example:</strong> Indegree counts incoming directed edges; outdegree counts outgoing.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "9.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>Applications include networks, routing, dependencies, scheduling and connectivity.</p>",
    "trace": "<strong>Example:</strong> A prerequisite A→B requires A before B.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "9.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>Adjacency matrix uses O(V²) space and O(1) edge lookup; lists use O(V+E).</p>",
    "trace": "<strong>Example:</strong> Sparse graphs suit lists; dense graphs may suit matrices.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "9.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>BFS uses a queue for distance layers; DFS uses recursion or a stack.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> For A-B,A-C,B-D, BFS from A visits A,B,C,D given neighbor order.<br><br><strong>Dry run and analysis:</strong> For A-B,A-C,B-D, BFS queue [A]→[B,C]→[C,D]→[D]→[]. Order A,B,C,D; O(V+E).",
    "code": "static List<Integer> bfs(List<List<Integer>> g,int s){boolean[] seen=new boolean[g.size()];Queue<Integer> q=new ArrayDeque<>();List<Integer> out=new ArrayList<>();\nseen[s]=true;q.add(s);while(!q.isEmpty()){int u=q.remove();out.add(u);for(int v:g.get(u))if(!seen[v]){seen[v]=true;q.add(v);}}return out;}"
  },
  "9.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>Topological sort orders a DAG so every edge points forward; a cycle prevents valid ordering.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Kahn removes zero-indegree vertices; fewer than V outputs means a cycle.<br><br><strong>Dry run and analysis:</strong> For A→C,B→C, indegrees 0,0,2. Remove A then B; C reaches zero. O(V+E).",
    "code": "static List<Integer> topo(List<List<Integer>> g){int n=g.size();int[] in=new int[n];for(List<Integer> e:g)for(int v:e)in[v]++;\nQueue<Integer> q=new ArrayDeque<>();for(int i=0;i<n;i++)if(in[i]==0)q.add(i);List<Integer> out=new ArrayList<>();\nwhile(!q.isEmpty()){int u=q.remove();out.add(u);for(int v:g.get(u))if(--in[v]==0)q.add(v);}\nif(out.size()!=n)throw new IllegalArgumentException(\"cycle\");return out;}"
  },
  "9.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>Shortest paths depend on edge-weight assumptions; Dijkstra requires non-negative edges.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> S→A(4),S→B(1),B→A(2) improves A from 4 to 3.<br><br><strong>Dry run and analysis:</strong> S→A(4), S→B(1), B→A(2): process S then B; A improves from 4 to 3. Requires non-negative weights.",
    "code": "static int[] dijkstra(List<List<int[]>> g,int s){int[] d=new int[g.size()];Arrays.fill(d,Integer.MAX_VALUE);d[s]=0;\nPriorityQueue<int[]> q=new PriorityQueue<>(Comparator.comparingInt(x->x[1]));q.add(new int[]{s,0});\nwhile(!q.isEmpty()){int[] x=q.remove();int u=x[0],du=x[1];if(du!=d[u])continue;\nfor(int[] e:g.get(u)){int v=e[0],w=e[1];if(w<0)throw new IllegalArgumentException(\"negative edge\");if(du+w<d[v]){d[v]=du+w;q.add(new int[]{v,d[v]});}}}return d;}"
  },
  "9.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>An MST connects all vertices using V-1 edges with minimum total weight.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Kruskal adds light edges only when they join different components.<br><br><strong>Dry run and analysis:</strong> Sort edges by weight, add only when union succeeds, stop at V-1 accepted edges. Sorting dominates O(E log E).",
    "code": "static int kruskal(int n,List<int[]> edges){edges.sort(Comparator.comparingInt(e->e[2]));DSU d=new DSU(n);int sum=0,used=0;\nfor(int[] e:edges)if(d.union(e[0],e[1])){sum+=e[2];if(++used==n-1)break;}\nif(used!=n-1)throw new IllegalArgumentException(\"disconnected\");return sum;}"
  },
  "9.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter models relationships as graphs and develops traversal, ordering, shortest-path and spanning-tree algorithms.</p><p>Problems combine graph representation, traversal, topological sorting, shortest paths and MST.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 55 numbered questions from Graph Algorithms are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> Choose based on direction, weights and connectivity; avoid Dijkstra with negative weights.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Sorting orders records by key; stability and in-place behavior are separate properties.</p>",
    "trace": "<strong>Example:</strong> Stable sort preserves order among equal keys.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Sorting supports search, duplicate detection, merging and ordered reporting.</p>",
    "trace": "<strong>Example:</strong> Sort once if many later binary searches reuse the order.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Classification distinguishes comparison/non-comparison, stability, in-place and adaptive sorts.</p>",
    "trace": "<strong>Example:</strong> Comparison sorting has Ω(n log n) lower bound in the general model.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Other classifications include internal/external, stable/unstable and online/offline.</p>",
    "trace": "<strong>Example:</strong> Stable sorting preserves equal-key order.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Bubble sort swaps adjacent out-of-order values.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> [5,1,4]→[1,5,4]→[1,4,5]; early exit gives linear best case.<br><br><strong>Dry run and analysis:</strong> [5,1,4]→[1,5,4]→[1,4,5]. A no-swap pass stops. Best O(n), average/worst O(n²), space O(1).",
    "code": "static void bubbleSort(int[] a){for(int end=a.length-1;end>0;end--){boolean swapped=false;\nfor(int i=0;i<end;i++)if(a[i]>a[i+1]){int t=a[i];a[i]=a[i+1];a[i+1]=t;swapped=true;}if(!swapped)return;}}"
  },
  "10.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Selection sort selects the minimum of the unsorted suffix; comparisons remain quadratic.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> [4,2,3]→[2,4,3]→[2,3,4].<br><br><strong>Dry run and analysis:</strong> [4,2,3]→[2,4,3]→[2,3,4]. Comparisons Θ(n²) in all cases, extra space O(1).",
    "code": "static void selectionSort(int[] a){for(int i=0;i<a.length-1;i++){int min=i;for(int j=i+1;j<a.length;j++)if(a[j]<a[min])min=j;int t=a[i];a[i]=a[min];a[min]=t;}}"
  },
  "10.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Insertion sort shifts larger values right to grow a sorted prefix.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> [4,2,3]→[2,4,3]→[2,3,4]; best O(n), average/worst O(n²).<br><br><strong>Dry run and analysis:</strong> [4,2,3]→[2,4,3]→[2,3,4]. Best O(n), average/worst O(n²), space O(1).",
    "code": "static void insertionSort(int[] a){for(int i=1;i<a.length;i++){int key=a[i],j=i-1;while(j>=0&&a[j]>key){a[j+1]=a[j];j--;}a[j+1]=key;}}"
  },
  "10.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Shell sort applies insertion passes to gap-separated subsequences, reducing gap to one.</p>",
    "trace": "<strong>Example:</strong> Runtime depends on the selected gap sequence.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Merge sort recursively sorts halves and merges; time O(n log n), auxiliary array O(n).</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Merge [2,5] and [1,4] to [1,2,4,5].<br><br><strong>Dry run and analysis:</strong> Split [4,1,3,2], sort halves [1,4] and [2,3], merge [1,2,3,4]. O(n log n) time, O(n) space.",
    "code": "static void mergeSort(int[] a){if(a.length<2)return;int m=a.length/2;int[] l=Arrays.copyOfRange(a,0,m),r=Arrays.copyOfRange(a,m,a.length);\nmergeSort(l);mergeSort(r);int i=0,j=0,k=0;while(i<l.length&&j<r.length)a[k++]=l[i]<=r[j]?l[i++]:r[j++];\nwhile(i<l.length)a[k++]=l[i++];while(j<r.length)a[k++]=r[j++];}"
  },
  "10.10": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Heap sort repeatedly extracts a root; array form is in-place and O(n log n).</p>",
    "trace": "<strong>Example:</strong> Use max-heap for ascending order; sorted suffix grows from end.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.11": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Quicksort partitions around a pivot then sorts both sides; expected O(n log n), worst O(n²).</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Partition [4,2,5,1,3] around pivot 3 then recurse.<br><br><strong>Dry run and analysis:</strong> Partition [4,2,5,1,3] around 3 then recurse. Expected O(n log n), worst O(n²).",
    "code": "static void quickSort(int[] a,int lo,int hi){if(lo>=hi)return;int pivot=a[hi],p=lo;\nfor(int i=lo;i<hi;i++)if(a[i]<=pivot){int t=a[i];a[i]=a[p];a[p]=t;p++;}\nint t=a[p];a[p]=a[hi];a[hi]=t;quickSort(a,lo,p-1);quickSort(a,p+1,hi);}"
  },
  "10.12": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Tree sort inserts into a BST and emits inorder; cost depends on tree balance.</p>",
    "trace": "<strong>Example:</strong> Insert 3,1,4,2; inorder 1,2,3,4; skewed tree can cost O(n²).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.13": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Compare best/average/worst time, space, stability, in-place behavior and adaptiveness.</p>",
    "trace": "<strong>Example:</strong> Insertion fits nearly sorted input; merge sort guarantees O(n log n) but uses memory.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.14": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Linear sorts exploit key range, digits or buckets rather than comparisons alone.</p>",
    "trace": "<strong>Example:</strong> Counting sort costs O(n+k), where k is key range.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.15": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Counting sort counts keys and computes positions; stable placement preserves equal-key order.</p>",
    "trace": "<strong>Example:</strong> [2,1,2,0] sorts to [0,1,2,2].<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.16": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Bucket sort distributes values, sorts buckets and concatenates; performance depends on distribution.</p>",
    "trace": "<strong>Example:</strong> For values in [0,1), bucket index can be floor(k*x).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.17": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Radix sort stably sorts one digit at a time.</p>",
    "trace": "<strong>Example:</strong> [21,13,12] sorted by ones then tens becomes [12,13,21].<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.18": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Topological sorting orders DAG vertices by dependencies, not numeric comparison.</p>",
    "trace": "<strong>Example:</strong> For A→C,B→C, both A,B,C and B,A,C are valid.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.19": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>External sorting handles data larger than memory using sorted runs and merging.</p>",
    "trace": "<strong>Example:</strong> Sort chunks to disk and perform multiway merge.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "10.20": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares sorting families, assumptions, growth rates, stability and memory.</p><p>Problems apply comparison sorts, partitioning, stability, linear-sort assumptions and external sorting.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Java examples:</strong> The code panel includes three-way sorting, pair-sum search, backward array merge, linear wiggle arrangement, k-nearly-sorted heap sorting, base-n radix sorting, and K-way merge.</p><p><strong>Source problem coverage:</strong> 58 numbered questions from Sorting are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Example:</strong> State key-range, stability and memory assumptions before claiming linear time.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Searching locates a key or reports absence; the method depends on order and representation.</p>",
    "trace": "<strong>Example:</strong> Return target index or not-found.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Searching supports lookup, membership, retrieval and navigation.</p>",
    "trace": "<strong>Example:</strong> Unsorted lookup may inspect every entry; an index can reduce repeated work.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Methods include sequential, ordered, binary, interpolation, symbol-table, hashing and string search.</p>",
    "trace": "<strong>Example:</strong> Check if data is sorted before using binary or interpolation search.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Unordered linear search scans until match or end; best one comparison, worst n.</p>",
    "trace": "<strong>Example:</strong> Search 8 in [4,8,1]; absent target scans all.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Sorted linear search stops once current value exceeds target.</p>",
    "trace": "<strong>Example:</strong> Search 5 in [1,3,7,9]; stop at 7.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Binary search halves a sorted interval each step; requires sorted input and O(log n) time.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> [1,3,5,7,9], target 7: middle 5 sends right; next mid 7 matches.<br><br><strong>Dry run and analysis:</strong> [1,3,5,7,9], target 7: mid 5 sends right; next mid 7 matches. O(log n), O(1) iterative space.",
    "code": "static int binarySearch(int[] a,int target){int lo=0,hi=a.length-1;while(lo<=hi){int mid=lo+(hi-lo)/2;\nif(a[mid]==target)return mid;if(a[mid]<target)lo=mid+1;else hi=mid-1;}return -1;}"
  },
  "11.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Interpolation search estimates position from endpoint values; best for uniform sorted numeric data.</p>",
    "trace": "<strong>Example:</strong> Endpoints 10,90 at indices 0,8 estimate index 4 for target 50.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Compare preprocessing, distribution, best/average/worst and update frequency.</p>",
    "trace": "<strong>Example:</strong> Linear accepts unsorted data; binary requires order, which can make updates expensive.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Symbol tables map keys to values and support lookup, update and deletion.</p>",
    "trace": "<strong>Example:</strong> A compiler maps variable names to type and scope metadata.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.10": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>String search locates a pattern in text; specialized methods reuse comparisons.</p>",
    "trace": "<strong>Example:</strong> ABABA contains ABA at indices 0 and 2 with overlaps.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "11.11": {
    "html": "<p><strong>Chapter context:</strong> This chapter compares searching strategies and how order affects lookup cost.</p><p>Problems combine linear, ordered, binary, interpolation, symbol-table and string search.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Java examples:</strong> Code examples cover duplicate detection, first repeated value, missing/odd-occurrence XOR, pair/triplet sums, rotated-array search, binary-search boundaries, majority verification, local minimum, matrix search, partitioning, factorial trailing zeros, and maximum index distance.</p><p><strong>Source problem coverage:</strong> 80 numbered questions from Searching are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Chapter themes:</strong> duplicate detection, frequency counting, missing and repeating values, XOR, two-sum/three-sum, binary-search variants, majority elements, matrix search and in-place partitioning. <br>Distinguish average hash-table time from worst-case time, and verify any in-place method's value-range and mutability assumptions."
  },
  "12.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter finds elements by rank without sorting all input.</p><p>Selection finds an item by rank without sorting everything.</p>",
    "trace": "<strong>Example:</strong> For even n, clarify lower median, upper median or mean of middle pair.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "12.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter finds elements by rank without sorting all input.</p><p>Selection by sorting orders all values then retrieves the requested rank.</p>",
    "trace": "<strong>Example:</strong> Third smallest in [8,1,6,3,2] is index 2 after sorting.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "12.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter finds elements by rank without sorting all input.</p><p>Partition selection continues only in the side containing the rank; quickselect expected O(n), worst O(n²).</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> If pivot lands at k, return it; otherwise discard the opposite partition.<br><br><strong>Dry run and analysis:</strong> Partition around pivot; return if its rank is k, otherwise continue only in the side containing k. Expected O(n), worst O(n²).",
    "code": "static int quickSelect(int[] a,int k){if(k<0||k>=a.length)throw new IllegalArgumentException();int lo=0,hi=a.length-1;\nwhile(lo<=hi){int pivot=a[hi],p=lo;for(int i=lo;i<hi;i++)if(a[i]<=pivot){int t=a[i];a[i]=a[p];a[p]=t;p++;}\nint t=a[p];a[p]=a[hi];a[hi]=t;if(p==k)return a[p];if(p<k)lo=p+1;else hi=p-1;}throw new IllegalStateException();}"
  },
  "12.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter finds elements by rank without sorting all input.</p><p>Median of medians groups values, selects group medians and partitions around a pivot for worst-case linear selection.</p>",
    "trace": "<strong>Example:</strong> For 25 values, form five groups of five, then select median of their medians.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "12.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter finds elements by rank without sorting all input.</p><p>k-smallest can use selection plus sort or a size-k max heap.</p>",
    "trace": "<strong>Example:</strong> Maintain k smallest in a max heap; sort them at end if required.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "12.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter finds elements by rank without sorting all input.</p><p>Problems cover rank, sorting selection, partition selection, median of medians and k-smallest.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 23 numbered questions from Selection Algorithms are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "<strong>Chapter themes:</strong> extrema, comparison counts, second largest, k-smallest, quickselect, median-of-medians, medians of sorted arrays and median-based optimization. <br>For selection, state whether k is zero-based or one-based, whether output must be sorted, and whether a worst-case linear guarantee is required."
  },
  "13.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter treats key-value lookup as an ADT and compares implementations.</p><p>Symbol tables are an ADT for key-value associations.</p>",
    "trace": "<strong>Example:</strong> A contact table maps a name to a phone number.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "13.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter treats key-value lookup as an ADT and compares implementations.</p><p>Operations include put, get, delete, contains and key iteration; duplicate-key behavior belongs in the contract.</p>",
    "trace": "<strong>Example:</strong> Putting Ada→42 then Ada→43 normally updates Ada's value.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "13.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter treats key-value lookup as an ADT and compares implementations.</p><p>Implementations include lists, search trees, balanced trees and hash tables.</p>",
    "trace": "<strong>Example:</strong> Balanced trees support ordered iteration; hash tables expected O(1) lookup without order.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "13.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter treats key-value lookup as an ADT and compares implementations.</p><p>Compare implementations by operation cost, ordering and worst-case guarantees.</p>",
    "trace": "<strong>Example:</strong> Use hash maps for exact lookup; tree maps for ranges.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Hashing maps a key to a table index using a hash function.</p>",
    "trace": "<strong>Example:</strong> With capacity ten, 12 and 22 map to slot 2.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Hashing seeks fast dictionary operations without scanning all keys.</p>",
    "trace": "<strong>Example:</strong> Compute a bucket and inspect that bucket.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>HashTable ADT defines insert, search and delete; implementation defines collisions and resizing.</p>",
    "trace": "<strong>Example:</strong> Java HashMap's API is separate from a particular internal strategy.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Equal keys must hash equally; unequal keys can collide, so equality confirms a match.</p>",
    "trace": "<strong>Example:</strong> Different strings may share hashCode; still call equals.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Components include key, hash function, table size, index and collision policy.</p>",
    "trace": "<strong>Example:</strong> A function sending most keys to one bucket defeats expected speed.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>A hash table is an array of buckets or slots with capacity and collision policy.</p>",
    "trace": "<strong>Example:</strong> Chaining stores bucket collections; open addressing stores entries in the array.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Hash functions should be deterministic, cheap and distributed; composite hashing must agree with equality.</p>",
    "trace": "<strong>Example:</strong> If equals compares id and name, hashCode must use both.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Load factor is entries divided by capacity; high load usually increases collisions.</p>",
    "trace": "<strong>Example:</strong> 75 entries in 100 buckets gives 0.75.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>A collision occurs when keys map to the same index and must be resolved.</p>",
    "trace": "<strong>Example:</strong> 12 and 22 both map to slot 2 modulo ten.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.10": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Resolution includes chaining and open addressing with linear, quadratic or double hashing.</p>",
    "trace": "<strong>Example:</strong> Chaining uses bucket collections; probing checks candidate slots.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.11": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Separate chaining stores collisions in bucket collections.</p>",
    "trace": "<strong>Example:</strong> If 12,22,32 share bucket 2, search checks that bucket.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.12": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Open addressing probes for another slot; deletion often uses tombstones.</p>",
    "trace": "<strong>Example:</strong> Linear probing checks h(k), h(k)+1; search must pass tombstones.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.13": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Compare collision methods by memory, clustering, deletion, locality and load sensitivity.</p>",
    "trace": "<strong>Example:</strong> Open addressing needs empty slots; chaining can exceed load factor one.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.14": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Hash operations are expected O(1) with good distribution and controlled load, not worst-case O(1).</p>",
    "trace": "<strong>Example:</strong> If all keys collide, lookup in one chain is O(n).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.15": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Hash techniques convert numeric, string and composite keys into indices.</p>",
    "trace": "<strong>Example:</strong> Polynomial string hash combines character codes, multiplier and modulus; verify equality.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.16": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Hash tables are poor for ordered traversal, predecessor/successor and range queries.</p>",
    "trace": "<strong>Example:</strong> Balanced trees support ordered range scans.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.17": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Bloom filters are probabilistic membership structures with false positives but no false negatives under normal use.</p>",
    "trace": "<strong>Example:</strong> Any zero query bit means definitely absent; all set means possibly present.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "14.18": {
    "html": "<p><strong>Chapter context:</strong> This chapter explains hash functions, table design, load factor, collisions and Bloom filters.</p><p>Problems apply hash functions, collisions, load factor, resizing and Bloom filters.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Java examples:</strong> The code panel includes a chained hash table, duplicate-character removal, multiset comparison, symmetric pairs, identity-based cycle check, character filtering, first repeated/non-repeated characters, pair-sum enumeration, and a Bloom filter using double hashing.</p><p><strong>Source problem coverage:</strong> 21 numbered questions from Hashing are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "Use the numbered list below in the book's original order. For each problem, identify the input constraints, the book's proposed technique, its stated time/space cost, and any cross-reference. Where the source uses a figure or an unrecoverable formula, the catalog explicitly marks that limitation."
  },
  "15.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>The chapter introduces string processing, pattern matching and string storage.</p>",
    "trace": "<strong>Example:</strong> Report every starting position where the pattern occurs.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Matching algorithms differ by preprocessing and repeated-comparison avoidance.</p>",
    "trace": "<strong>Example:</strong> ABABA contains ABA at 0 and 2 when overlaps count.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Brute force aligns the pattern at each start and compares left-to-right; worst O(nm).</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> ABABA with ABA matches at 0 and 2; repeated prefixes repeat checks.<br><br><strong>Dry run and analysis:</strong> ABABA with ABA matches at indices 0 and 2. Worst O(nm) time, O(1) extra space excluding results.",
    "code": "static List<Integer> matches(String text,String p){List<Integer> out=new ArrayList<>();for(int s=0;s+p.length()<=text.length();s++){\nint j=0;while(j<p.length()&&text.charAt(s+j)==p.charAt(j))j++;if(j==p.length())out.add(s);}return out;}"
  },
  "15.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Rabin-Karp hashes the pattern and windows, verifying characters after a hash match.</p>",
    "trace": "<strong>Example:</strong> Hash matches are candidates because collisions occur.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Finite automata encode matched-prefix length as a state and consume characters by transitions.</p>",
    "trace": "<strong>Example:</strong> State is the longest pattern prefix that is a suffix of scanned text.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>KMP builds longest-prefix/suffix values and reuses them on mismatch.</p>",
    "trace": "<strong>Example:</strong> After j matches fail, set j=lps[j-1] without rewinding text.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Boyer-Moore compares right-to-left and uses bad-character/good-suffix shifts.</p>",
    "trace": "<strong>Example:</strong> Align the mismatched text character with a useful pattern occurrence.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>String structures differ in exact lookup, prefix search, substring search, order and memory.</p>",
    "trace": "<strong>Example:</strong> Trie shares prefixes; map may be smaller for unrelated words.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Hash tables give expected O(1) exact string lookup but not prefix enumeration.</p>",
    "trace": "<strong>Example:</strong> Hash set tests cat but cannot list all keys starting ca efficiently.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.10": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>BSTs store strings lexicographically and support ordered iteration when balanced.</p>",
    "trace": "<strong>Example:</strong> Balanced tree supports logarithmic exact lookup and ordered ranges.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.11": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Tries store strings character-by-character and share prefixes.</p>",
    "trace": "<strong>Example:</strong> Insert car and cat: share c→a then branch r/t.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.12": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Ternary search trees store one character with left, middle and right links.</p>",
    "trace": "<strong>Example:</strong> Smaller target goes left, larger right, equal advances through middle.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.13": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Compare BST, trie and TST by prefix support, memory and ordered queries.</p>",
    "trace": "<strong>Example:</strong> Tries suit prefix search; balanced BST suits ordered whole keys.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.14": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Suffix trees index all suffixes and support fast substring queries after complex preprocessing.</p>",
    "trace": "<strong>Example:</strong> A substring labels a path from the suffix-tree root.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "15.15": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies pattern matching and data structures for strings and prefixes.</p><p>Problems apply brute force, Rabin-Karp, automata, KMP, Boyer-Moore and string structures.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Java examples:</strong> The code panel covers in-place word reversal, permutations, combinations, recursive adjacent-pair removal, minimum window, 8-neighbor grid word search with backtracking, interleavings, %20 replacement, run-length encoding, and a supplementary DP/center-expansion implementation for common-substring/palindrome examples.</p><p><strong>Source problem coverage:</strong> 18 numbered questions from String Algorithms are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "Use the numbered list below in the book's original order. For each problem, identify the input constraints, the book's proposed technique, its stated time/space cost, and any cross-reference. Where the source uses a figure or an unrecoverable formula, the catalog explicitly marks that limitation."
  },
  "16.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter classifies algorithm implementation and design methods.</p><p>Algorithm design means understanding problem structure before coding.</p>",
    "trace": "<strong>Example:</strong> Look for repeated subproblems, greedy choices, decomposition, constraints and graph structure.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "16.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter classifies algorithm implementation and design methods.</p><p>Algorithms are classified by implementation and design; categories are not mutually exclusive.</p>",
    "trace": "<strong>Example:</strong> Binary search can be iterative or recursive and divide-and-conquer.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "16.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter classifies algorithm implementation and design methods.</p><p>Implementation classes include recursion, iteration and parallelism.</p>",
    "trace": "<strong>Example:</strong> An iterative traversal uses explicit stack to simulate recursion.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "16.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter classifies algorithm implementation and design methods.</p><p>Design methods include brute force, divide-and-conquer, greedy, DP and backtracking.</p>",
    "trace": "<strong>Example:</strong> Activity selection uses greedy; general 0/1 knapsack uses DP.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "16.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter classifies algorithm implementation and design methods.</p><p>Other classifications provide complementary labels for purpose and behavior.</p>",
    "trace": "<strong>Example:</strong> Name both design strategy and implementation form and justify them.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "17.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies when locally optimal choices can be proved globally optimal.</p><p>Greedy repeatedly chooses locally best options; global optimality requires proof.</p>",
    "trace": "<strong>Example:</strong> Coins 1,3,4 for amount 6: greedy 4+1+1 loses to 3+3.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "17.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies when locally optimal choices can be proved globally optimal.</p><p>Greedy commits to a best-looking choice when a safe-choice property is proved.</p>",
    "trace": "<strong>Example:</strong> Activity selection sorts by finish time and chooses compatible activities.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "17.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies when locally optimal choices can be proved globally optimal.</p><p>Elements include candidate set, selection, feasibility, objective and solution functions.</p>",
    "trace": "<strong>Example:</strong> For MST, candidates are edges and feasibility rejects cycles.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "17.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies when locally optimal choices can be proved globally optimal.</p><p>Greedy may fail when a local choice blocks a better global solution.</p>",
    "trace": "<strong>Example:</strong> Coins 1,3,4 for amount 6 takes three greedily but two optimally.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "17.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies when locally optimal choices can be proved globally optimal.</p><p>Greedy is simple and fast, but irreversible choices require proof.</p>",
    "trace": "<strong>Example:</strong> An exchange argument is stronger than testing examples.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "17.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies when locally optimal choices can be proved globally optimal.</p><p>Applications include scheduling and MST where choices can be justified.</p>",
    "trace": "<strong>Example:</strong> Prim adds the lightest outgoing edge; Kruskal adds light edges without cycles.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "17.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies when locally optimal choices can be proved globally optimal.</p><p>A greedy proof identifies choice, feasibility, progress and why an optimum can include the choice.</p>",
    "trace": "<strong>Example:</strong> Earliest-finish activity can replace the first activity in an optimal schedule.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "17.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter studies when locally optimal choices can be proved globally optimal.</p><p>Problems test safe choices and scheduling/graph optimization.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 19 numbered questions from Greedy Algorithms are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "Use the numbered list below in the book's original order. For each problem, identify the input constraints, the book's proposed technique, its stated time/space cost, and any cross-reference. Where the source uses a figure or an unrecoverable formula, the catalog explicitly marks that limitation."
  },
  "18.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>Divide-and-conquer splits into smaller subproblems, solves recursively and combines results.</p>",
    "trace": "<strong>Example:</strong> Merge sort divides, sorts halves and merges.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>Phases are divide, conquer and combine; recurrence counts calls and extra work.</p>",
    "trace": "<strong>Example:</strong> T(n)=2T(n/2)+n models two half-size calls plus merge.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>D&C may not improve cost if subproblems shrink poorly or combine work dominates.</p>",
    "trace": "<strong>Example:</strong> Nearly full-size recursive calls may not reduce total work.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>A recursion tree expands calls by level and sums work per level.</p>",
    "trace": "<strong>Example:</strong> T(n)=2T(n/2)+n has n work for log n levels.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>Analyze subproblem sizes, call count, base case and combine cost before solving.</p>",
    "trace": "<strong>Example:</strong> Binary search has T(n)=T(n/2)+1 and log n time.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>Benefits include clear recursion, independent subproblems and efficient sorting/searching.</p>",
    "trace": "<strong>Example:</strong> Recursive halves can run in parallel, but merge still costs time.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>Costs include call stack, temporary memory and unbalanced splits.</p>",
    "trace": "<strong>Example:</strong> Extreme quicksort pivots cause T(n)=T(n-1)+n and O(n²).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>Master Theorem compares f(n) with n^(log_b a) for aT(n/b)+f(n), under stated conditions.</p>",
    "trace": "<strong>Example:</strong> T(n)=2T(n/2)+n is Θ(n log n).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>Applications include binary search, merge sort, quicksort and selection.</p>",
    "trace": "<strong>Example:</strong> Derive the recurrence from the actual algorithm.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "18.10": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops divide, conquer, combine and recurrence analysis.</p><p>Problems apply recurrence building, recursion trees, Master Theorem and design.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 31 numbered questions from Divide and Conquer are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "Use the numbered list below in the book's original order. For each problem, identify the input constraints, the book's proposed technique, its stated time/space cost, and any cross-reference. Where the source uses a figure or an unrecoverable formula, the catalog explicitly marks that limitation."
  },
  "19.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>DP stores overlapping subproblem results to avoid recomputation.</p>",
    "trace": "<strong>Example:</strong> Naive Fibonacci repeats calls; caching avoids repeated work.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "19.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>DP reuses saved results through top-down memoization or bottom-up tabulation.</p>",
    "trace": "<strong>Example:</strong> Memoization visits needed states; tabulation follows dependency order.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "19.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>DP relies on overlapping subproblems and optimal substructure; state stores enough information.</p>",
    "trace": "<strong>Example:</strong> LCS dp[i][j] stores prefix length; match uses diagonal+1, mismatch max(top,left).<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "19.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>DP is not always efficient; state count and transitions must be manageable.</p>",
    "trace": "<strong>Example:</strong> Subset DP may have 2^n states, still exponential.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "19.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>Memoization uses recursion and cache; tabulation fills iteratively.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Fibonacci computes each value once from two previous values.<br><br><strong>Dry run and analysis:</strong> Fibonacci 5: start 0,1 and generate 1,2,3,5. O(n) time and O(1) extra space.",
    "code": "static int fib(int n){if(n<0)throw new IllegalArgumentException();if(n<2)return n;int a=0,b=1;for(int i=2;i<=n;i++){int c=a+b;a=b;b=c;}return b;}"
  },
  "19.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>Examples teach state, transition, base cases and evaluation order.</p>",
    "trace": "<strong>Example:</strong> For ways[i]=ways[i-1]+ways[i-2], initialize small states then fill forward.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "19.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>Derive DP by defining state, choices, recurrence, base cases and order.</p>",
    "trace": "<strong>Example:</strong> Test smallest inputs; unclear state meaning often causes wrong transitions.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "19.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>LCS finds an order-preserving subsequence, not necessarily contiguous.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p>",
    "trace": "<strong>Example:</strong> Match uses 1+diagonal; mismatch max(top,left); time/space O(mn).<br><br><strong>Dry run and analysis:</strong> LCS of ABC and AC is AC, length 2. DP time and table space O(mn).",
    "code": "static int lcs(String a,String b){int[][] dp=new int[a.length()+1][b.length()+1];\nfor(int i=1;i<=a.length();i++)for(int j=1;j<=b.length();j++)dp[i][j]=a.charAt(i-1)==b.charAt(j-1)?1+dp[i-1][j-1]:Math.max(dp[i-1][j],dp[i][j-1]);\nreturn dp[a.length()][b.length()];}"
  },
  "19.9": {
    "html": "<p><strong>Chapter context:</strong> This chapter develops DP through states and reuse of overlapping subproblems.</p><p>Problems apply state design, memoization, tabulation and reconstruction.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 48 numbered questions from Dynamic Programming are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "Use the numbered list below in the book's original order. For each problem, identify the input constraints, the book's proposed technique, its stated time/space cost, and any cross-reference. Where the source uses a figure or an unrecoverable formula, the catalog explicitly marks that limitation."
  },
  "20.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter shifts from algorithms to decision-problem classes and reductions.</p><p>Complexity classes group decision problems by resource bounds.</p>",
    "trace": "<strong>Example:</strong> A decision problem returns yes/no; complexity grows with input length.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "20.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter shifts from algorithms to decision-problem classes and reductions.</p><p>Polynomial growth contrasts with exponential; input size means encoded length.</p>",
    "trace": "<strong>Example:</strong> For an integer, input size is typically bit length, not numeric magnitude.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "20.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter shifts from algorithms to decision-problem classes and reductions.</p><p>Decision problems ask whether a property holds; optimization can be thresholded.</p>",
    "trace": "<strong>Example:</strong> Ask whether a path of length at most K exists.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "20.4": {
    "html": "<p><strong>Chapter context:</strong> This chapter shifts from algorithms to decision-problem classes and reductions.</p><p>A decision procedure always terminates with the correct yes/no answer.</p>",
    "trace": "<strong>Example:</strong> Binary search decides membership in a sorted array.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "20.5": {
    "html": "<p><strong>Chapter context:</strong> This chapter shifts from algorithms to decision-problem classes and reductions.</p><p>A complexity class is a family of decision problems sharing a resource bound.</p>",
    "trace": "<strong>Example:</strong> Membership asks whether an algorithm within that bound exists.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "20.6": {
    "html": "<p><strong>Chapter context:</strong> This chapter shifts from algorithms to decision-problem classes and reductions.</p><p>P, NP, NP-hard and NP-complete are key classes.</p>",
    "trace": "<strong>Example:</strong> NP means yes-certificates are polynomial-time verifiable, not efficiently solvable by known algorithms.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "20.7": {
    "html": "<p><strong>Chapter context:</strong> This chapter shifts from algorithms to decision-problem classes and reductions.</p><p>Reductions transform instances while preserving answers; direction matters.</p>",
    "trace": "<strong>Example:</strong> To prove X NP-hard, reduce known NP-hard Y to X in polynomial time.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "20.8": {
    "html": "<p><strong>Chapter context:</strong> This chapter shifts from algorithms to decision-problem classes and reductions.</p><p>Problems apply decision formulation, verification, class relationships and reductions.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 18 numbered questions from Complexity Classes are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p>",
    "trace": "Use the numbered list below in the book's original order. For each problem, identify the input constraints, the book's proposed technique, its stated time/space cost, and any cross-reference. Where the source uses a figure or an unrecoverable formula, the catalog explicitly marks that limitation."
  },
  "21.1": {
    "html": "<p><strong>Chapter context:</strong> This chapter collects bitwise techniques and other programming questions.</p><p>The chapter collects bitwise techniques and additional programming questions.</p>",
    "trace": "<strong>Example:</strong> Java int is 32-bit and long 64-bit two's complement.<br><br><strong>Study check:</strong> Trace by hand, state the invariant, test boundary cases, then derive time and auxiliary-space costs."
  },
  "21.2": {
    "html": "<p><strong>Chapter context:</strong> This chapter collects bitwise techniques and other programming questions.</p><p>Topics include AND, OR, XOR, shifts, complement, bit test/set/clear/toggle, rightmost-one/zero, powers of two, arithmetic by powers of two, modulo, bit reversal/counting, trailing-zero masks, odd/even bit swap and average without division.</p><p><strong>Java note:</strong> The code panel shows a method-level example. Add standard imports and any surrounding node or graph types named by the example when compiling it as a standalone program.</p><p><strong>Java coverage:</strong> The code panel implements AND, OR, XOR, complement, bit test/set/clear/toggle, rightmost-bit operations, power-of-two checks, shifts, modulo by a power of two, bit reversal/counting, odd/even bit swapping and safe midpoint calculation. Java signed and unsigned shifts are distinguished.</p>",
    "trace": "<strong>Example:</strong> For bit k use 1<<k: test x&mask, set x|mask, clear x&~mask, toggle x^mask. x&(x-1) clears rightmost one; positive powers of two satisfy x&(x-1)==0.<br><br><strong>Dry run and analysis:</strong> For 10 (1010), bit 1 is set; set bit 0 gives 1011; clear bit 3 gives 0011; toggle bit 1 gives 1001.",
    "code": "static boolean bitIsSet(int x,int k){if(k<0||k>=32)throw new IllegalArgumentException();return (x&(1<<k))!=0;}\nstatic int setBit(int x,int k){return x|(1<<k);} static int clearBit(int x,int k){return x&~(1<<k);}\nstatic int toggleBit(int x,int k){return x^(1<<k);} static boolean isPowerOfTwo(int x){return x>0&&(x&(x-1))==0;}"
  },
  "21.3": {
    "html": "<p><strong>Chapter context:</strong> This chapter collects bitwise techniques and other programming questions.</p><p>The final section collects programming questions reusing earlier techniques.</p><p><strong>Source coverage note:</strong> This page contains representative book-aligned problems and techniques, not a full transcription of every exercise, diagram, and printed solution. Use the corresponding PDF section for the complete original problem set.</p><p><strong>Source problem coverage:</strong> 15 numbered questions from Other Programming Questions are indexed below in the book's order, with the source approach and stated complexity or cross-reference where available. Figure-only formulas or code are marked where they could not be recovered reliably from the text layer.</p><p><strong>Java examples:</strong> The code panel includes spiral traversal, Fisher–Yates shuffle, reversal-based array rotation, anagram grouping, grid-path counting, in-place space movement, stable zero movement and stable negative/positive partitioning.</p>",
    "trace": "Use the numbered list below in the book's original order. For each problem, identify the input constraints, the book's proposed technique, its stated time/space cost, and any cross-reference. Where the source uses a figure or an unrecoverable formula, the catalog explicitly marks that limitation."
  }
};
