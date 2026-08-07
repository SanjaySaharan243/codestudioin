import type { CourseModule } from "./courseModuleTypes";

export const dsaFreeModules: CourseModule[] = [
  {
    id: "dsa-free-m1",
    number: 1,
    title: "Module 1 – Algorithm and Complexity Fundamentals · Arrays",
    emoji: "📘",
    summary: "Covers Algorithm and Complexity Fundamentals, Arrays, Strings.",
    content: `## Module 1 – Algorithm and Complexity Fundamentals

### Algorithm and Complexity Fundamentals

- An algorithm is a finite, step-by-step procedure for solving a problem.
- A correct algorithm should:
- Accept valid input.
- Produce the required output.
- Terminate after finite steps.
- Be logically correct.
- Use reasonable resources.
- Input size, usually represented by nnn, determines how an algorithm’s running time grows.
- Time complexity measures how the number of operations grows with input size.
- Space complexity measures additional memory required by an algorithm.
- Auxiliary space means extra memory used apart from the input storage.
- Big-O notation, O(g(n)), gives an asymptotic upper bound.
- Big-Omega notation, Ω(g(n))(g(n))Ω(g(n)), gives an asymptotic lower bound.
- Big-Theta notation, Θ(g(n))(g(n))Θ(g(n)), gives a tight asymptotic bound.
- Constant factors are ignored in asymptotic analysis.
- For example:
3n2+5n+10=Θ(n2)3n^2+5n+10 = (n^2)3n2+5n+10=Θ(n2)
- Common complexity order from faster to slower:
O(1)<O(log⁡n)<O(nlog⁡n)<O(n2)<O(n3)<O(2n)<O(n!)O(1) < O( n) < O(n) < O(n n) < O(n^2) < O(n^3) < O(2^n) < O(n!)O(1)<O(logn)<O(nlogn)<O(n2)<O(n3)<O(2n)<O(n!)
- A single loop from 0 to n-1 normally has O(n) complexity.
- Two nested loops each running nnn times normally have O(n2)O(n^2)O(n2) complexity.
- If the input is repeatedly divided by two, the complexity is usually O(log⁡n)O( n)O(logn).
- Binary search has O(log⁡n)O( n)O(logn) time complexity.
- Merge sort has O(nlog⁡n)O(n n)O(nlogn) time complexity.
- The worst-case time complexity of ordinary quicksort is O(n2)O(n^2)O(n2).
- A recursive algorithm must have a base case.
- Without a valid base case, recursion may continue indefinitely or cause stack overflow.
- Best-case complexity describes the most favorable input arrangement.
- Worst-case complexity describes the least favorable input arrangement.
- Average-case complexity describes expected performance over input distributions.
- A stable sorting algorithm preserves the relative order of equal elements.
- An in-place algorithm uses O(1) or limited extra memory apart from the input.
- A recursive algorithm solves a problem using calls to itself.
- An iterative algorithm uses loops to repeat operations.
- Divide and conquer has three stages:
- Divide.
- Conquer.
- Combine.
- Merge sort and binary search use divide and conquer.
- Dynamic programming is useful when a problem has overlapping subproblems and optimal substructure.
The booklet emphasizes asymptotic notation, recurrence analysis, Master Theorem, divide and conquer, dynamic programming, greedy algorithms, and graph algorithms as core algorithm topics.

### Arrays

- An array stores elements of the same type in contiguous memory.
- Array indexing generally starts from 0 in C++.
- Accessing an array element by index takes O(1) time.
- Searching an unsorted array takes O(n) time in the worst case.
- Inserting at the beginning of an array takes O(n) because elements must shift.
- Inserting at the end takes O(1) if space is available.
- Deleting from the beginning takes O(n).
- A static array has fixed size.
- A dynamic array can grow or shrink during execution.
- C++ vector is a dynamic array.
- A two-dimensional array is commonly stored in row-major order in C++.
- A prefix sum stores cumulative sums to answer range-sum queries efficiently.
- A sliding window maintains a changing range of elements.
- The two-pointer technique uses two indexes to solve array or string problems efficiently.
- Kadane’s algorithm finds the maximum subarray sum in O(n).
- The Dutch National Flag algorithm sorts 0, 1, and 2 in O(n).
- A majority element appears more than n/2 times.
- Moore’s Voting Algorithm finds a majority element in O(n) time and O(1) extra space.
- Hashing can solve Two Sum in O(n) average time.
- Sorting an array before solving a problem may enable binary search or two-pointer techniques.

Array Code: Maximum Subarray Sum
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int maxSubarraySum(const vector<int>& a) {
    int current = a[0];
    int best = a[0];

    for (int i = 1; i < a.size(); i++) {
        current = max(a[i], current + a[i]);
        best = max(best, current);
    }

    return best;
}

int main() {
    vector<int> a = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << maxSubarraySum(a);
}
Dry Run
\`\`\`

**Array**
\`\`\`text
-2, 1, -3, 4, -1, 2, 1, -5, 4
Element
	current
	best
	-2
	-2
	-2
	1
	1
	1
	-3
	-2
	1
	4
	4
	4
	-1
	3
	4
	2
	5
	5
	1
	6
	6
	-5
	1
	6
	4
	5
	6
\`\`\`

**Output**
\`\`\`text
6
The maximum subarray is:
\`\`\`
\`\`\`text
4, -1, 2, 1
Complexity:
* Time: O(n)O(n)O(n).
* Extra space: O(1)O(1)O(1).

Array Code: Move Zeroes to the End
\`\`\`
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

void moveZeroes(vector<int>& a) {
    int position = 0;

    for (int x : a) {
        if (x != 0) {
            a[position++] = x;
        }
    }

    while (position < a.size()) {
        a[position++] = 0;
    }
}

int main() {
    vector<int> a = {0, 1, 0, 3, 12};

    moveZeroes(a);

    for (int x : a)
        cout << x << " ";
}
Dry Run
\`\`\`

**Initial array**
\`\`\`text
0 1 0 3 12
Non-zero values are copied forward:
\`\`\`
\`\`\`text
1 3 12 _ _
Remaining positions are filled with zero:
\`\`\`
\`\`\`text
1 3 12 0 0
Complexity:
* Time: O(n)O(n)O(n).
* Extra space: O(1)O(1)O(1).
\`\`\`

### Strings

- A string is a sequence of characters.
- A C-style string ends with the null character '\\0'.
- C++ string manages memory automatically.
- String indexing is generally O(1).
- A substring is a contiguous part of a string.
- A subsequence maintains order but does not require contiguity.
- A palindrome reads the same forward and backward.
- Two strings are anagrams if they contain the same characters with the same frequencies.
- A frequency array is useful when characters belong to a small known range.
- A hash map is useful for arbitrary or Unicode characters.
- A sliding window solves many longest-substring problems.
- The longest substring without repeated characters can be solved using a set or frequency map.
- A prefix begins at the first character.
- A suffix ends at the last character.
- A lexicographical comparison compares strings dictionary-wise.
- String concatenation may be expensive when repeated many times.
- s.find(t) returns the starting index of substring t, or string::npos if absent.
- A pangram contains every letter of the alphabet at least once.
- A string can be compressed using character-frequency counts.
- The two-pointer technique can check a palindrome in O(n).

String Code: Palindrome Check
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(const string& s) {
    int left = 0;
    int right = s.size() - 1;

    while (left < right) {
        if (s[left] != s[right])
            return false;

        left++;
        right--;
    }

    return true;
}

int main() {
    cout << boolalpha << isPalindrome("level");
}
Dry Run
\`\`\`

**String**
\`\`\`text
l e v e l
left
	right
	Comparison
	0
	4
	l == l
	1
	3
	e == e
	2
	2
	Stop
\`\`\`

**Output**
\`\`\`text
true
Complexity:
* Time: O(n)O(n)O(n).
* Extra space: O(1)O(1)O(1).

String Code: First Non-Repeating Character
\`\`\`
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

char firstNonRepeating(const string& s) {
    unordered_map<char, int> frequency;

    for (char c : s)
        frequency[c]++;

    for (char c : s) {
        if (frequency[c] == 1)
            return c;
    }

    return '#';
}

int main() {
    cout << firstNonRepeating("swiss");
}
Dry Run
\`\`\`

**String**
\`\`\`text
s w i s s
Frequencies:
\`\`\`
\`\`\`text
s = 3
w = 1
i = 1
\`\`\`

**Scan again**
- s: repeated.
- w: frequency is 1.

**Output**
\`\`\`text
w
Complexity:
* Average time: O(n)O(n)O(n).
* Extra space: O(k)O(k)O(k), where kkk is the number of distinct characters.
\`\`\``,
    quiz: [
      {
            "q": "What is the time complexity of array access by index?",
            "options": [
                  "O(V2)O(V^2)O(V2)",
                  "Top-down dynamic programming using stored results",
                  "O(1)",
                  "Optimal substructure and overlapping subproblems"
            ],
            "answer": 2,
            "explanation": "Correct answer: O(1)."
      },
      {
            "q": "Which data structure follows LIFO?",
            "options": [
                  "Stack",
                  "O(n)",
                  "Inorder traversal",
                  "Stack or recursion"
            ],
            "answer": 0,
            "explanation": "Correct answer: Stack."
      },
      {
            "q": "Which data structure follows FIFO?",
            "options": [
                  "Inorder traversal",
                  "Optimal substructure and overlapping subproblems",
                  "The condition that stops recursive calls",
                  "Queue"
            ],
            "answer": 3,
            "explanation": "Correct answer: Queue."
      },
      {
            "q": "Which traversal of a BST gives sorted order?",
            "options": [
                  "Approximately O(log⁡n)O( n)O(logn)",
                  "Inorder traversal",
                  "Prim’s and Kruskal’s algorithms",
                  "Merge sort"
            ],
            "answer": 1,
            "explanation": "Correct answer: Inorder traversal."
      },
      {
            "q": "Which data structure is used by BFS?",
            "options": [
                  "O(1)",
                  "When two keys map to the same table index",
                  "The condition that stops recursive calls",
                  "Queue"
            ],
            "answer": 3,
            "explanation": "Correct answer: Queue."
      }
],
    drill: [
      "Revise: Algorithm and Complexity Fundamentals",
      "Revise: Arrays",
      "Revise: Strings",
      "Answer from memory: What is the time complexity of array access by index?",
      "Answer from memory: Which data structure follows LIFO?",
      "Answer from memory: Which data structure follows FIFO?"
],
  },
  {
    id: "dsa-free-m2",
    number: 2,
    title: "Module 2 – Linked Lists · Stacks",
    emoji: "⚡",
    summary: "Covers Linked Lists, Stacks.",
    content: `## Module 2 – Linked Lists

### Linked Lists

- A linked list is a linear data structure made of nodes.
- Each singly linked-list node contains:
- Data.
- Pointer to the next node.
- Linked-list nodes need not be stored contiguously.
- A head pointer points to the first node.
- A nullptr next pointer indicates the end of a singly linked list.
- In a doubly linked list, each node stores:
- Previous pointer.
- Data.
- Next pointer.
- A circular linked list connects the last node back to the first.
- Accessing the iii-th linked-list element takes O(n).
- Inserting at the head takes O(1).
- Deleting the head takes O(1).
- Searching a linked list takes O(n).
- A linked list supports efficient insertion when the position pointer is already known.
- A linked list requires extra memory for pointers.
- The slow-fast pointer technique finds the middle node.
- Floyd’s algorithm detects a cycle using slow and fast pointers.
- Reversing a linked list uses previous, current, and next.
- A dummy node simplifies insertion and deletion near the head.
- Two sorted linked lists can be merged in O(n+m).
- A linked list is useful when frequent insertions and deletions are required.
- An array is generally better for random access.

Linked List Code: Reverse a Singly Linked List
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

struct Node {
    int data;
    Node* next;

    Node(int value) {
        data = value;
        next = nullptr;
    }
};

Node* reverseList(Node* head) {
    Node* previous = nullptr;
    Node* current = head;

    while (current != nullptr) {
        Node* nextNode = current->next;
        current->next = previous;
        previous = current;
        current = nextNode;
    }

    return previous;
}

void printList(Node* head) {
    while (head != nullptr) {
        cout << head->data << " ";
        head = head->next;
    }
}

int main() {
    Node* head = new Node(1);
    head->next = new Node(2);
    head->next->next = new Node(3);

    head = reverseList(head);
    printList(head);
}
Dry Run
\`\`\`

**Initial list**
\`\`\`text
1 -> 2 -> 3 -> NULL
Iteration 1
\`\`\`
\`\`\`text
previous = NULL
current = 1
Reverse link:
\`\`\`
\`\`\`text
1 -> NULL
Move pointers:
\`\`\`
\`\`\`text
previous = 1
current = 2
Iteration 2
\`\`\`
\`\`\`text
2 -> 1 -> NULL
Iteration 3
\`\`\`
\`\`\`text
3 -> 2 -> 1 -> NULL
Output:
\`\`\`
\`\`\`text
3 2 1
Complexity:
* Time: O(n)O(n)O(n).
* Extra space: O(1)O(1)O(1).

Linked List Code: Detect Cycle
\`\`\`
\`\`\`cpp
bool hasCycle(Node* head) {
    Node* slow = head;
    Node* fast = head;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;

        if (slow == fast)
            return true;
    }

    return false;
}
Principle
* Slow moves one step.
* Fast moves two steps.
* If a cycle exists, they eventually meet.
* If fast reaches nullptr, no cycle exists.
\`\`\`

**Complexity**
- Time: O(n).
- Extra space: O(1).

### Stacks

- A stack follows LIFO: Last In, First Out.
- Main stack operations:
- push.
- pop.
- top or peek.
- empty.
- Stack overflow occurs when pushing into a full fixed-size stack.
- Stack underflow occurs when popping from an empty stack.
- A stack can be implemented using:
- Array.
- Vector.
- Linked list.
- Function calls use the call stack.
- Recursion uses stack memory.
- Stacks are used for:
- Balanced parentheses.
- Undo operations.
- Expression evaluation.
- Infix-to-postfix conversion.
- Depth-first search.
- Backtracking.
- Infix expression places operators between operands.
- Postfix expression places operators after operands.
- Prefix expression places operators before operands.
- A monotonic stack solves next-greater-element problems efficiently.

Stack Code: Balanced Parentheses
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

bool balanced(const string& s) {
    stack<char> st;

    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            st.push(c);
        } else {
            if (st.empty())
                return false;

            char top = st.top();
            st.pop();

            if ((c == ')' && top != '(') ||
                (c == ']' && top != '[') ||
                (c == '}' && top != '{')) {
                return false;
            }
        }
    }

    return st.empty();
}

int main() {
    cout << boolalpha << balanced("{[()]}");
}
Dry Run
\`\`\`

**Input**
\`\`\`text
{ [ ( ) ] }
Character
	Stack
	{
	{
	[
	{ [
	(
	{ [ (
	)
	{ [
	]
	{
	}
	empty
	Stack is empty at the end, so the expression is balanced.
\`\`\`

**Complexity**
- Time: O(n).
- Extra space: O(n).`,
    quiz: [
      {
            "q": "Which data structure is used by DFS?",
            "options": [
                  "When two keys map to the same table index",
                  "O(1)",
                  "Stack or recursion",
                  "Insertion sort"
            ],
            "answer": 2,
            "explanation": "Correct answer: Stack or recursion."
      },
      {
            "q": "What is the worst-case complexity of binary search?",
            "options": [
                  "O(log⁡n)O( n)O(logn)",
                  "Inorder traversal",
                  "Queue",
                  "Prim’s and Kruskal’s algorithms"
            ],
            "answer": 0,
            "explanation": "Correct answer: O(log⁡n)O( n)O(logn)."
      },
      {
            "q": "What is the worst-case complexity of quicksort?",
            "options": [
                  "O(V+E)",
                  "O(n2)O(n^2)O(n2)",
                  "When two keys map to the same table index",
                  "O(n)"
            ],
            "answer": 1,
            "explanation": "Correct answer: O(n2)O(n^2)O(n2)."
      },
      {
            "q": "Which sorting algorithm is stable and O(nlog⁡n)O(n n)O(nlogn)?",
            "options": [
                  "Insertion sort",
                  "Merge sort",
                  "Approximately O(log⁡n)O( n)O(logn)",
                  "Optimal substructure and overlapping subproblems"
            ],
            "answer": 1,
            "explanation": "Correct answer: Merge sort."
      },
      {
            "q": "Which sorting algorithm is usually in-place and stable?",
            "options": [
                  "Approximately O(log⁡n)O( n)O(logn)",
                  "Floyd-Warshall",
                  "Insertion sort",
                  "Stack or recursion"
            ],
            "answer": 2,
            "explanation": "Correct answer: Insertion sort."
      }
],
    drill: [
      "Revise: Linked Lists",
      "Revise: Stacks",
      "Answer from memory: Which data structure is used by DFS?",
      "Answer from memory: What is the worst-case complexity of binary search?",
      "Answer from memory: What is the worst-case complexity of quicksort?"
],
  },
  {
    id: "dsa-free-m3",
    number: 3,
    title: "Module 3 – Queues and Deques · Trees",
    emoji: "🧠",
    summary: "Covers Queues and Deques, Trees, Heaps.",
    content: `## Module 3 – Queues and Deques

### Queues and Deques

- A queue follows FIFO: First In, First Out.
- Main queue operations:
- enqueue.
- dequeue.
- front.
- rear.
- A queue can be implemented using an array, linked list, or queue container.
- A circular queue reuses positions freed at the front.
- A deque allows insertion and deletion from both ends.
- A priority queue removes the highest- or lowest-priority element first.
- A heap commonly implements a priority queue.
- Queues are used in:
- Breadth-first search.
- CPU scheduling.
- Printer scheduling.
- Buffer management.
- Level-order tree traversal.
- BFS uses a queue.
- DFS uses recursion or a stack.
- A queue can be implemented using two stacks.
- A stack can be implemented using two queues.

### Trees

- A tree is a hierarchical, non-linear data structure.
- A tree contains nodes and edges.
- A tree with nnn nodes has n−1n-1n−1 edges.
- The top node is called the root.
- A node connected below another node is its child.
- A node connected above another node is its parent.
- A node with no children is a leaf.
- The degree of a node is the number of its children.
- The depth of the root is generally 0.
- The height of a tree is the maximum depth of any node.
- A binary tree has at most two children per node.
- The children are called left and right children.
- A full binary tree has either zero or two children at every node.
- A complete binary tree is filled level by level from left to right.
- A perfect binary tree has all internal nodes with two children and all leaves at the same level.
- A balanced tree has height approximately O(log⁡n)O( n)O(logn).
- A skewed binary tree may have height O(n).
- A Binary Search Tree, or BST, satisfies:
left subtree<root<right subtree{left subtree} < {root} < {right subtree}left subtree<root<right subtree
- Inorder traversal of a BST produces sorted order.
- BST search has average O(log⁡n)O( n)O(logn) time if balanced.
- BST search has worst-case O(n) time if skewed.
- Tree traversals include:
- Preorder.
- Inorder.
- Postorder.
- Level order.
- Preorder is:
\`\`\`text
Root -> Left -> Right
138. Inorder is:
\`\`\`
\`\`\`text
Left -> Root -> Right
139. Postorder is:
\`\`\`
\`\`\`text
Left -> Right -> Root
140. Level order uses BFS and a queue.

Tree Code: Traversals
\`\`\`
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;

    Node(int value) {
        data = value;
        left = nullptr;
        right = nullptr;
    }
};

void preorder(Node* root) {
    if (root == nullptr)
        return;

    cout << root->data << " ";
    preorder(root->left);
    preorder(root->right);
}

void inorder(Node* root) {
    if (root == nullptr)
        return;

    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

void postorder(Node* root) {
    if (root == nullptr)
        return;

    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";
}

int main() {
    Node* root = new Node(4);
    root->left = new Node(2);
    root->right = new Node(6);
    root->left->left = new Node(1);
    root->left->right = new Node(3);

    cout << "Preorder: ";
    preorder(root);

    cout << "\\nInorder: ";
    inorder(root);

    cout << "\\nPostorder: ";
    postorder(root);
}
\`\`\`

**Tree**
\`\`\`text
       4
       / \\
      2   6
     / \\
    1   3
\`\`\`

**Dry run**
- Preorder: 4 2 1 3 6
- Inorder: 1 2 3 4 6
- Postorder: 1 3 2 6 4
For this BST, the inorder output is sorted.

**Complexity of each traversal**
- Time: O(n).
- Recursive auxiliary space: O(h), where hhh is tree height.

### Heaps

- A heap is a complete binary tree satisfying a heap property.
- In a max-heap, every parent is greater than or equal to its children.
- In a min-heap, every parent is less than or equal to its children.
- A heap is commonly stored in an array.
- For zero-based indexing:
- Parent of i: (i - 1) / 2.
- Left child: 2*i + 1.
- Right child: 2*i + 2.
- Inserting into a heap takes O(log⁡n)O( n)O(logn).
- Removing the root takes O(log⁡n)O( n)O(logn).
- Accessing the root takes O(1).
- Building a heap from an array takes O(n).
- Heap sort takes O(nlog⁡n)O(n n)O(nlogn).
- A priority queue is commonly implemented using a heap.
- A heap is not the same as a BST.
- A heap provides priority access, while a BST provides ordered searching.`,
    quiz: [
      {
            "q": "Which algorithm finds shortest paths with non-negative weights?",
            "options": [
                  "Bellman-Ford",
                  "It permanently finalizes a distance that may later be improved by a negative edge",
                  "O(V+E)",
                  "Dijkstra’s algorithm"
            ],
            "answer": 3,
            "explanation": "Correct answer: Dijkstra’s algorithm."
      },
      {
            "q": "Which algorithm supports negative edge weights?",
            "options": [
                  "O(log⁡n)O( n)O(logn)",
                  "Inorder traversal",
                  "Bellman-Ford",
                  "Approximately O(log⁡n)O( n)O(logn)"
            ],
            "answer": 2,
            "explanation": "Correct answer: Bellman-Ford."
      },
      {
            "q": "Which algorithm finds all-pairs shortest paths?",
            "options": [
                  "Stack or recursion",
                  "O(1)",
                  "When two keys map to the same table index",
                  "Floyd-Warshall"
            ],
            "answer": 3,
            "explanation": "Correct answer: Floyd-Warshall."
      },
      {
            "q": "Which algorithms find a minimum spanning tree?",
            "options": [
                  "Insertion sort",
                  "Inorder traversal",
                  "Prim’s and Kruskal’s algorithms",
                  "O(V2)O(V^2)O(V2)"
            ],
            "answer": 2,
            "explanation": "Correct answer: Prim’s and Kruskal’s algorithms."
      },
      {
            "q": "Which algorithm is used for topological ordering?",
            "options": [
                  "The condition that stops recursive calls",
                  "Bottom-up dynamic programming using a table",
                  "DFS-based or Kahn’s algorithm",
                  "Approximately O(log⁡n)O( n)O(logn)"
            ],
            "answer": 2,
            "explanation": "Correct answer: DFS-based or Kahn’s algorithm."
      }
],
    drill: [
      "Revise: Queues and Deques",
      "Revise: Trees",
      "Revise: Heaps",
      "Answer from memory: Which algorithm finds shortest paths with non-negative weights?",
      "Answer from memory: Which algorithm supports negative edge weights?",
      "Answer from memory: Which algorithm finds all-pairs shortest paths?"
],
  },
  {
    id: "dsa-free-m4",
    number: 4,
    title: "Module 4 – Graphs · Hashing",
    emoji: "🔧",
    summary: "Covers Graphs, Hashing.",
    content: `## Module 4 – Graphs

### Graphs

- A graph consists of vertices and edges.
- A vertex is also called a node.
- An edge connects two vertices.
- A graph may be:
- Directed.
- Undirected.
- Weighted.
- Unweighted.
- Connected.
- Disconnected.
- Cyclic.
- Acyclic.
- In a directed graph, edges have direction.
- In an undirected graph, edges have no direction.
- A weighted graph assigns a cost or weight to each edge.
- An adjacency matrix uses O(V2)O(V^2)O(V2) space.
- An adjacency list uses O(V+E) space.
- Adjacency lists are generally better for sparse graphs.
- Adjacency matrices provide O(1) edge-existence checks.
- BFS traverses level by level.
- DFS explores as deeply as possible before backtracking.
- BFS uses a queue.
- DFS uses recursion or a stack.
- BFS finds shortest paths in unweighted graphs.
- Dijkstra’s algorithm finds shortest paths with non-negative edge weights.
- Bellman-Ford supports negative edge weights.
- Bellman-Ford can detect negative-weight cycles.
- Floyd-Warshall finds shortest paths between all pairs of vertices.
- Prim’s and Kruskal’s algorithms find minimum spanning trees.
- Topological sorting applies only to directed acyclic graphs.
- A graph is bipartite if its vertices can be divided into two sets such that no edge connects vertices within the same set.
- A cycle in an undirected graph can be detected using DFS and parent tracking.
- A cycle in a directed graph can be detected using DFS and a recursion-stack array.
- A connected component is a maximal connected subgraph.
- Strongly connected components apply to directed graphs.
The booklet lists BFS, DFS, Dijkstra, Bellman-Ford, Floyd-Warshall, Prim, Kruskal, topological sorting, Tarjan’s algorithm, and biconnected components among the important graph algorithms.

Graph Code: BFS
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

vector<int> bfs(int vertices, vector<vector<int>>& graph, int start) {
    vector<int> visited(vertices, false);
    vector<int> order;
    queue<int> q;

    visited[start] = true;
    q.push(start);

    while (!q.empty()) {
        int node = q.front();
        q.pop();

        order.push_back(node);

        for (int neighbor : graph[node]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }

    return order;
}

int main() {
    int vertices = 5;
    vector<vector<int>> graph(vertices);

    graph[0] = {1, 2};
    graph[1] = {0, 3};
    graph[2] = {0, 4};
    graph[3] = {1};
    graph[4] = {2};

    vector<int> result = bfs(vertices, graph, 0);

    for (int x : result)
        cout << x << " ";
}
\`\`\`

**Graph**
\`\`\`text
     0
     / \\
    1   2
    |   |
    3   4
Dry Run
\`\`\`

**Initial**
\`\`\`text
Queue: 0
Visited: 0
Remove 0:
\`\`\`
\`\`\`text
Order: 0
Queue: 1, 2
Remove 1:
\`\`\`
\`\`\`text
Order: 0, 1
Queue: 2, 3
Remove 2:
\`\`\`
\`\`\`text
Order: 0, 1, 2
Queue: 3, 4
Remove 3 and 4:
\`\`\`
\`\`\`text
BFS: 0 1 2 3 4
Complexity with adjacency list:
O(V+E)O(V+E)O(V+E)

Graph Code: DFS
\`\`\`
\`\`\`cpp
void dfs(int node,
         vector<vector<int>>& graph,
         vector<bool>& visited) {
    visited[node] = true;
    cout << node << " ";

    for (int neighbor : graph[node]) {
        if (!visited[neighbor]) {
            dfs(neighbor, graph, visited);
        }
    }
}
DFS Principle
For the graph above and start node 0:
\`\`\`
\`\`\`text
0 -> 1 -> 3 -> backtrack -> 2 -> 4
Possible DFS order:
\`\`\`
\`\`\`text
0 1 3 2 4
Complexity:
* Time: O(V+E)O(V+E)O(V+E).
* Extra space: O(V)O(V)O(V).
\`\`\`

### Hashing

- Hashing maps a key to an index using a hash function.
- A hash table stores key-value pairs.
- Average insertion, deletion, and search are O(1).
- Worst-case hash-table operations can be O(n).
- A collision occurs when two keys map to the same index.
- Separate chaining stores multiple values in a bucket, commonly using a linked list.
- Open addressing stores all elements inside the table itself.
- Linear probing checks the next available slot.
- Quadratic probing uses quadratic gaps.
- Double hashing uses a second hash function.
- Load factor is:
Load Factor=Number of Stored ElementsTable Capacity{Load Factor} = {{Number of Stored Elements}} {{Table Capacity}}Load Factor=Table CapacityNumber of Stored Elements​
- A high load factor increases collision probability.
- Resizing increases table capacity and rehashes elements.
- Hashing is useful for:
- Frequency counting.
- Duplicate detection.
- Two Sum.
- Prefix-sum problems.
- Membership testing.
- Hash sets store unique values.
- Hash maps store key-value pairs.

Hashing Code: Two Sum
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

pair<int, int> twoSum(const vector<int>& a, int target) {
    unordered_map<int, int> index;

    for (int i = 0; i < a.size(); i++) {
        int needed = target - a[i];

        if (index.count(needed)) {
            return {index[needed], i};
        }

        index[a[i]] = i;
    }

    return {-1, -1};
}

int main() {
    vector<int> a = {2, 7, 11, 15};
    auto answer = twoSum(a, 9);

    cout << answer.first << " " << answer.second;
}
Dry Run
\`\`\`

**Target**
\`\`\`text
9
Index
	Value
	Needed
	Map
	0
	2
	7
	{2:0}
	1
	7
	2
	Found 2
\`\`\`

**Answer**
\`\`\`text
Indices 0 and 1
Complexity:
* Average time: O(n)O(n)O(n).
* Extra space: O(n)O(n)O(n).
\`\`\``,
    quiz: [
      {
            "q": "What is the space complexity of an adjacency matrix?",
            "options": [
                  "O(n2)O(n^2)O(n2)",
                  "Floyd-Warshall",
                  "O(V2)O(V^2)O(V2)",
                  "When two keys map to the same table index"
            ],
            "answer": 2,
            "explanation": "Correct answer: O(V2)O(V^2)O(V2)."
      },
      {
            "q": "What is the space complexity of an adjacency list?",
            "options": [
                  "Prim’s and Kruskal’s algorithms",
                  "Floyd-Warshall",
                  "Fractional knapsack",
                  "O(V+E)"
            ],
            "answer": 3,
            "explanation": "Correct answer: O(V+E)."
      },
      {
            "q": "What is a collision in hashing?",
            "options": [
                  "Queue",
                  "When two keys map to the same table index",
                  "O(n)",
                  "Dijkstra’s algorithm"
            ],
            "answer": 1,
            "explanation": "Correct answer: When two keys map to the same table index."
      },
      {
            "q": "What is the average complexity of hash-table lookup?",
            "options": [
                  "DFS-based or Kahn’s algorithm",
                  "Optimal substructure and overlapping subproblems",
                  "O(1)",
                  "It permanently finalizes a distance that may later be improved by a negative edge"
            ],
            "answer": 2,
            "explanation": "Correct answer: O(1)."
      },
      {
            "q": "What is the height of a balanced BST?",
            "options": [
                  "O(n)",
                  "Merge sort",
                  "Approximately O(log⁡n)O( n)O(logn)",
                  "Bellman-Ford"
            ],
            "answer": 2,
            "explanation": "Correct answer: Approximately O(log⁡n)O( n)O(logn)."
      }
],
    drill: [
      "Revise: Graphs",
      "Revise: Hashing",
      "Answer from memory: What is the space complexity of an adjacency matrix?",
      "Answer from memory: What is the space complexity of an adjacency list?",
      "Answer from memory: What is a collision in hashing?"
],
  },
  {
    id: "dsa-free-m5",
    number: 5,
    title: "Module 5 – Searching · Sorting",
    emoji: "🎯",
    summary: "Covers Searching, Sorting, Recursion and Backtracking.",
    content: `## Module 5 – Searching

### Searching

- Linear search checks elements one by one.
- Linear search works on sorted and unsorted data.
- Linear search has O(n) worst-case time.
- Binary search requires sorted data.
- Binary search repeatedly divides the search range in half.
- Binary search has O(log⁡n)O( n)O(logn) time complexity.
- Binary search can find:
- An exact element.
- First occurrence.
- Last occurrence.
- Lower bound.
- Upper bound.
- A peak.
- An answer satisfying a monotonic condition.
- Lower bound is the first position containing a value greater than or equal to the target.
- Upper bound is the first position containing a value greater than the target.

**Binary Search Code**
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int binarySearch(const vector<int>& a, int target) {
    int left = 0;
    int right = a.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (a[mid] == target)
            return mid;
        else if (a[mid] < target)
            left = mid + 1;
        else
            right = mid - 1;
    }

    return -1;
}

int main() {
    vector<int> a = {2, 4, 6, 8, 10, 12};
    cout << binarySearch(a, 10);
}
Dry Run
\`\`\`

**Target**
\`\`\`text
10
left
	right
	mid
	a[mid]
	0
	5
	2
	6
	3
	5
	4
	10
\`\`\`

**Output**
\`\`\`text
4
Complexity:
* Time: O(log⁡n)O(\\log n)O(logn).
* Extra space: O(1)O(1)O(1).
\`\`\`

### Sorting

- Sorting arranges elements according to an order.
- Bubble sort repeatedly swaps adjacent elements in the wrong order.
- Bubble sort is stable and in-place.
- Bubble sort worst-case complexity is O(n2)O(n^2)O(n2).
- Selection sort repeatedly selects the minimum element.
- Selection sort uses O(n2)O(n^2)O(n2) comparisons.
- Selection sort is generally not stable.
- Insertion sort inserts each element into its correct position among earlier elements.
- Insertion sort is stable and in-place.
- Insertion sort performs well for small or nearly sorted arrays.
- Merge sort divides the array and merges sorted halves.
- Merge sort has O(nlog⁡n)O(n n)O(nlogn) time complexity.
- Merge sort is stable.
- Merge sort requires O(n) auxiliary space for arrays.
- Quick sort partitions around a pivot.
- Quick sort has average O(nlog⁡n)O(n n)O(nlogn) complexity.
- Quick sort has worst-case O(n2)O(n^2)O(n2) complexity.
- Poor pivot choices cause quicksort’s worst case.
- Heap sort uses a heap.
- Heap sort has O(nlog⁡n)O(n n)O(nlogn) worst-case time.
- Heap sort is generally not stable.
- Counting sort is not comparison-based.
- Counting sort is useful when the value range is small.
- Radix sort processes digits or positions.
- Radix sort commonly uses a stable sorting method for each digit.
- The Dutch National Flag algorithm sorts 0, 1, and 2 in linear time.
The booklet provides time-complexity comparisons for linear search, binary search, BFS, DFS, bubble sort, selection sort, insertion sort, merge sort, quicksort, heap sort, radix sort, and bucket sort.

**Merge Sort Code**
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

void mergeParts(vector<int>& a, int left, int mid, int right) {
    vector<int> temp;

    int i = left;
    int j = mid + 1;

    while (i <= mid && j <= right) {
        if (a[i] <= a[j])
            temp.push_back(a[i++]);
        else
            temp.push_back(a[j++]);
    }

    while (i <= mid)
        temp.push_back(a[i++]);

    while (j <= right)
        temp.push_back(a[j++]);

    for (int k = 0; k < temp.size(); k++)
        a[left + k] = temp[k];
}

void mergeSort(vector<int>& a, int left, int right) {
    if (left >= right)
        return;

    int mid = left + (right - left) / 2;

    mergeSort(a, left, mid);
    mergeSort(a, mid + 1, right);

    mergeParts(a, left, mid, right);
}

int main() {
    vector<int> a = {2, 8, 7, 1, 3, 5, 6, 4};

    mergeSort(a, 0, a.size() - 1);

    for (int x : a)
        cout << x << " ";
}
Dry Run
\`\`\`

**Initial**
\`\`\`text
2 8 7 1 3 5 6 4
Divide:
\`\`\`
\`\`\`text
[2 8 7 1] [3 5 6 4]
Further divide:
\`\`\`
\`\`\`text
[2 8] [7 1] [3 5] [6 4]
Sort small groups:
\`\`\`
\`\`\`text
[2 8] [1 7] [3 5] [4 6]
Merge:
\`\`\`
\`\`\`text
[1 2 7 8] [3 4 5 6]
Final merge:
\`\`\`
\`\`\`text
1 2 3 4 5 6 7 8
Complexity:
* Time: O(nlog⁡n)O(n\\log n)O(nlogn).
* Extra space: O(n)O(n)O(n).
* Stable: Yes.

Quick Sort Code
\`\`\`
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int partitionArray(vector<int>& a, int low, int high) {
    int pivot = a[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (a[j] <= pivot) {
            i++;
            swap(a[i], a[j]);
        }
    }

    swap(a[i + 1], a[high]);
    return i + 1;
}

void quickSort(vector<int>& a, int low, int high) {
    if (low >= high)
        return;

    int pivotIndex = partitionArray(a, low, high);

    quickSort(a, low, pivotIndex - 1);
    quickSort(a, pivotIndex + 1, high);
}

int main() {
    vector<int> a = {2, 8, 7, 1, 3, 5, 6, 4};

    quickSort(a, 0, a.size() - 1);

    for (int x : a)
        cout << x << " ";
}
Dry Run: First Partition
\`\`\`

**Array**
\`\`\`text
2 8 7 1 3 5 6 4
Pivot:
\`\`\`
\`\`\`text
4
Elements less than or equal to 4 move left:
\`\`\`
\`\`\`text
2 1 3 4 8 5 6 7
Pivot index:
\`\`\`
\`\`\`text
3
Recursively sort:
\`\`\`
\`\`\`text
Left: 2 1 3
Right: 8 5 6 7
Final result:
\`\`\`
\`\`\`text
1 2 3 4 5 6 7 8
Complexity:
* Best/average: O(nlog⁡n)O(n\\log n)O(nlogn).
* Worst: O(n2)O(n^2)O(n2).
* Extra recursion space: O(log⁡n)O(\\log n)O(logn) average.
\`\`\`

### Recursion and Backtracking

- Recursion solves a problem through smaller versions of itself.
- Every recursion must have:
- Base case.
- Recursive case.
- The function-call stack stores recursive calls.
- Too many recursive calls can cause stack overflow.
- Recursion is useful for:
- Tree traversal.
- Divide and conquer.
- Backtracking.
- DFS.
- Mathematical definitions.
- Backtracking explores a choice, undoes it, and tries another choice.
- Backtracking is used in:
- Permutations.
- Subsets.
- N-Queens.
- Sudoku.
- Combination sum.
- The number of recursive calls may grow exponentially.
- Tail recursion performs the recursive call as the final operation, although C++ does not guarantee tail-call optimization.

Recursion Code: Factorial
\`\`\`cpp
long long factorial(int n) {
    if (n == 0 || n == 1)
        return 1;

    return n * factorial(n - 1);
}
Dry Run: factorial(4)
\`\`\`
\`\`\`text
factorial(4)
= 4 * factorial(3)
= 4 * 3 * factorial(2)
= 4 * 3 * 2 * factorial(1)
= 4 * 3 * 2 * 1
= 24
\`\`\`

**Complexity**
- Time: O(n).
- Stack space: O(n).

Recursion Code: Generate Subsets
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

void generateSubsets(const vector<int>& a,
                     int index,
                     vector<int>& current) {
    if (index == a.size()) {
        cout << "{ ";

        for (int x : current)
            cout << x << " ";

        cout << "}\\n";
        return;
    }

    // Exclude current element
    generateSubsets(a, index + 1, current);

    // Include current element
    current.push_back(a[index]);
    generateSubsets(a, index + 1, current);
    current.pop_back();
}

int main() {
    vector<int> a = {1, 2};
    vector<int> current;

    generateSubsets(a, 0, current);
}
Dry Run
For {1, 2}:
\`\`\`
\`\`\`text
{}
{2}
{1}
{1, 2}
\`\`\`

**Number of subsets**
2n2^n2n

**Complexity**
- Time: O(2n)O(2^n)O(2n).
- Recursion space: O(n), excluding output storage.`,
    quiz: [
      {
            "q": "What is the worst-case height of a skewed BST?",
            "options": [
                  "O(n)",
                  "Dijkstra’s algorithm",
                  "Bellman-Ford",
                  "Stack"
            ],
            "answer": 0,
            "explanation": "Correct answer: O(n)."
      },
      {
            "q": "What is the base case in recursion?",
            "options": [
                  "Inorder traversal",
                  "The condition that stops recursive calls",
                  "Bottom-up dynamic programming using a table",
                  "Merge sort"
            ],
            "answer": 1,
            "explanation": "Correct answer: The condition that stops recursive calls."
      },
      {
            "q": "What are the two properties required for dynamic programming?",
            "options": [
                  "Optimal substructure and overlapping subproblems",
                  "O(log⁡n)O( n)O(logn)",
                  "Top-down dynamic programming using stored results",
                  "Bellman-Ford"
            ],
            "answer": 0,
            "explanation": "Correct answer: Optimal substructure and overlapping subproblems."
      },
      {
            "q": "What is memoization?",
            "options": [
                  "Top-down dynamic programming using stored results",
                  "When two keys map to the same table index",
                  "Merge sort",
                  "O(V+E)"
            ],
            "answer": 0,
            "explanation": "Correct answer: Top-down dynamic programming using stored results."
      },
      {
            "q": "What is tabulation?",
            "options": [
                  "Bottom-up dynamic programming using a table",
                  "Inorder traversal",
                  "O(1)",
                  "Top-down dynamic programming using stored results"
            ],
            "answer": 0,
            "explanation": "Correct answer: Bottom-up dynamic programming using a table."
      }
],
    drill: [
      "Revise: Searching",
      "Revise: Sorting",
      "Revise: Recursion and Backtracking",
      "Answer from memory: What is the worst-case height of a skewed BST?",
      "Answer from memory: What is the base case in recursion?",
      "Answer from memory: What are the two properties required for dynamic programming?"
],
  },
  {
    id: "dsa-free-m6",
    number: 6,
    title: "Module 6 – Greedy Algorithms · Dynamic Programming",
    emoji: "🚀",
    summary: "Covers Greedy Algorithms, Dynamic Programming.",
    content: `## Module 6 – Greedy Algorithms

### Greedy Algorithms

- A greedy algorithm chooses the locally best option at each step.
- Greedy algorithms do not always produce an optimal answer.
- A greedy approach is correct when the problem has the greedy-choice property.
- It should also have optimal substructure.
- Examples include:
- Fractional knapsack.
- Activity selection.
- Huffman coding.
- Prim’s algorithm.
- Kruskal’s algorithm.
- Dijkstra’s algorithm with non-negative weights.
- Job sequencing with deadlines.
- Greedy is not correct for ordinary 0/1 knapsack in general.
- Fractional knapsack sorts items by value-to-weight ratio.
- Huffman coding repeatedly combines the two least-frequent symbols.
- Prim’s algorithm grows one minimum spanning tree.
- Kruskal’s algorithm chooses the smallest edges while avoiding cycles.
- A disjoint-set union structure efficiently detects cycles in Kruskal’s algorithm.
- Greedy algorithms are often simpler and faster than dynamic programming.
- Greedy correctness must be proved rather than assumed.

### Dynamic Programming

- Dynamic programming solves problems by reusing results of overlapping subproblems.
- DP requires:
- Optimal substructure.
- Overlapping subproblems.
- Memoization is top-down DP.
- Memoization uses recursion and stores computed answers.
- Tabulation is bottom-up DP.
- Tabulation fills a table from smaller cases to larger cases.
- Memoization may calculate only reachable states.
- Tabulation may be easier to convert into iterative code.
- DP often changes exponential recursion into polynomial time.
- Common DP problems include:
- Fibonacci.
- 0/1 knapsack.
- Coin change.
- LCS.
- Edit distance.
- LIS.
- Matrix-chain multiplication.
- Subset sum.
- Maximum subarray.
- Floyd-Warshall.
- A DP state should represent a clearly defined subproblem.
- A recurrence relates a state to smaller states.
- Base cases initialize the smallest subproblems.

DP Code: Fibonacci with Memoization
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int fibonacci(int n, vector<int>& dp) {
    if (n <= 1)
        return n;

    if (dp[n] != -1)
        return dp[n];

    return dp[n] =
        fibonacci(n - 1, dp) +
        fibonacci(n - 2, dp);
}

int main() {
    int n = 6;
    vector<int> dp(n + 1, -1);

    cout << fibonacci(n, dp);
}
Dry Run
For F(6):
\`\`\`
\`\`\`text
F(0) = 0
F(1) = 1
F(2) = 1
F(3) = 2
F(4) = 3
F(5) = 5
F(6) = 8
Without memoization, repeated values such as F(3) and F(2) are recalculated many times.
\`\`\`

**Complexity with memoization**
- Time: O(n).
- Space: O(n).

DP Code: 0/1 Knapsack
\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int knapsack(int capacity,
             const vector<int>& weight,
             const vector<int>& value) {
    int n = weight.size();
    vector<vector<int>> dp(n + 1,
                           vector<int>(capacity + 1, 0));

    for (int i = 1; i <= n; i++) {
        for (int w = 0; w <= capacity; w++) {
            dp[i][w] = dp[i - 1][w];

            if (weight[i - 1] <= w) {
                dp[i][w] = max(
                    dp[i][w],
                    value[i - 1] +
                    dp[i - 1][w - weight[i - 1]]
                );
            }
        }
    }

    return dp[n][capacity];
}

int main() {
    vector<int> weight = {2, 3, 4};
    vector<int> value = {4, 5, 7};

    cout << knapsack(5, weight, value);
}
Dry Run
\`\`\`

**Capacity**
\`\`\`text
5
Items:
Item
	Weight
	Value
	1
	2
	4
	2
	3
	5
	3
	4
	7
\`\`\`

**Possible selections**
- Item 1: value 4.
- Item 2: value 5.
- Item 3: value 7.
- Items 1 + 2: weight 5, value 9.

**Maximum value**
\`\`\`text
9
Complexity:
* Time: O(nW)O(nW)O(nW), where WWW is capacity.
* Space: O(nW)O(nW)O(nW).
\`\`\``,
    quiz: [
      {
            "q": "Does greedy always produce the optimal answer?",
            "options": [
                  "O(V2)O(V^2)O(V2)",
                  "DFS-based or Kahn’s algorithm",
                  "Stack",
                  "No"
            ],
            "answer": 3,
            "explanation": "Correct answer: No."
      },
      {
            "q": "Which knapsack version is solved optimally by a simple value-to-weight greedy method?",
            "options": [
                  "Fractional knapsack",
                  "Prim’s and Kruskal’s algorithms",
                  "Optimal substructure and overlapping subproblems",
                  "Bottom-up dynamic programming using a table"
            ],
            "answer": 0,
            "explanation": "Correct answer: Fractional knapsack."
      },
      {
            "q": "Why does Dijkstra fail with negative edges?",
            "options": [
                  "It permanently finalizes a distance that may later be improved by a negative edge",
                  "Bellman-Ford",
                  "Stack",
                  "O(1)"
            ],
            "answer": 0,
            "explanation": "Correct answer: It permanently finalizes a distance that may later be improved by a negative edge."
      },
      {
            "q": "Which sorting algorithm is based on a heap?",
            "options": [
                  "The condition that stops recursive calls",
                  "Top-down dynamic programming using stored results",
                  "Heap sort",
                  "Inorder traversal"
            ],
            "answer": 2,
            "explanation": "Correct answer: Heap sort."
      },
      {
            "q": "What is the complexity of building a heap?",
            "options": [
                  "Approximately O(log⁡n)O( n)O(logn)",
                  "O(n)",
                  "Insertion sort",
                  "Optimal substructure and overlapping subproblems"
            ],
            "answer": 1,
            "explanation": "Correct answer: O(n)."
      }
],
    drill: [
      "Revise: Greedy Algorithms",
      "Revise: Dynamic Programming",
      "Answer from memory: Does greedy always produce the optimal answer?",
      "Answer from memory: Which knapsack version is solved optimally by a simple value-to-weight greedy method?",
      "Answer from memory: Why does Dijkstra fail with negative edges?"
],
  },
  {
    id: "dsa-free-m7",
    number: 7,
    title: "Module 7 – Important Algorithm Complexities · High-Yield DSA MCQs",
    emoji: "📈",
    summary: "Covers Important Algorithm Complexities, High-Yield DSA MCQs, Tricky DSA Concepts.",
    content: `## Module 7 – Important Algorithm Complexities

### Important Algorithm Complexities

**Algorithm**

**Best**

**Average**

**Worst**

**Extra Space**

**Linear search**

**O(1)**

**O(n)**

**O(n)**

**O(1)**

**Binary search**

**O(1)**
O(log⁡n)O( n)O(logn)
O(log⁡n)O( n)O(logn)

**O(1)**

**Bubble sort**

**O(n)**
O(n2)O(n^2)O(n2)
O(n2)O(n^2)O(n2)

**O(1)**

**Selection sort**
O(n2)O(n^2)O(n2)
O(n2)O(n^2)O(n2)
O(n2)O(n^2)O(n2)

**O(1)**

**Insertion sort**

**O(n)**
O(n2)O(n^2)O(n2)
O(n2)O(n^2)O(n2)

**O(1)**

**Merge sort**
O(nlog⁡n)O(n n)O(nlogn)
O(nlog⁡n)O(n n)O(nlogn)
O(nlog⁡n)O(n n)O(nlogn)

**O(n)**

**Quick sort**
O(nlog⁡n)O(n n)O(nlogn)
O(nlog⁡n)O(n n)O(nlogn)
O(n2)O(n^2)O(n2)
O(log⁡n)O( n)O(logn) average

**Heap sort**
O(nlog⁡n)O(n n)O(nlogn)
O(nlog⁡n)O(n n)O(nlogn)
O(nlog⁡n)O(n n)O(nlogn)

**O(1)**

**BFS**
O(V+E)
O(V+E)
O(V+E)

**O(V)**

**DFS**
O(V+E)
O(V+E)
O(V+E)

**O(V)**

**Dijkstra with binary heap**
—
O((V+E)log⁡V)O((V+E) V)O((V+E)logV)
O((V+E)log⁡V)O((V+E) V)O((V+E)logV)

**O(V)**

**Bellman-Ford**
—

**O(VE)**

**O(VE)**

**O(V)**

**Floyd-Warshall**
—
O(V3)O(V^3)O(V3)
O(V3)O(V^3)O(V3)
O(V2)O(V^2)O(V2)

**Kruskal**
—
O(Elog⁡E)O(E E)O(ElogE)
O(Elog⁡E)O(E E)O(ElogE)

**O(V)**

**Prim with binary heap**
—
O((V+E)log⁡V)O((V+E) V)O((V+E)logV)
O((V+E)log⁡V)O((V+E) V)O((V+E)logV)

**O(V)**
The booklet’s complexity tables identify BFS and DFS as O(V+E), Floyd-Warshall as O(V3)O(V^3)O(V3), Bellman-Ford as O(VE), and Kruskal’s complexity as dominated by edge sorting.

### High-Yield DSA MCQs

Q1. What is the time complexity of array access by index?
Answer: O(1).
Q2. Which data structure follows LIFO?
Answer: Stack.
Q3. Which data structure follows FIFO?
Answer: Queue.
Q4. Which traversal of a BST gives sorted order?
Answer: Inorder traversal.
Q5. Which data structure is used by BFS?
Answer: Queue.
Q6. Which data structure is used by DFS?
Answer: Stack or recursion.
Q7. What is the worst-case complexity of binary search?
Answer: O(log⁡n)O( n)O(logn).
Q8. What is the worst-case complexity of quicksort?
Answer: O(n2)O(n^2)O(n2).
Q9. Which sorting algorithm is stable and O(nlog⁡n)O(n n)O(nlogn)?
Answer: Merge sort.
Q10. Which sorting algorithm is usually in-place and stable?
Answer: Insertion sort.
Q11. Which algorithm finds shortest paths with non-negative weights?
Answer: Dijkstra’s algorithm.
Q12. Which algorithm supports negative edge weights?
Answer: Bellman-Ford.
Q13. Which algorithm finds all-pairs shortest paths?
Answer: Floyd-Warshall.
Q14. Which algorithms find a minimum spanning tree?
Answer: Prim’s and Kruskal’s algorithms.
Q15. Which algorithm is used for topological ordering?
Answer: DFS-based or Kahn’s algorithm.
Q16. What is the space complexity of an adjacency matrix?
Answer: O(V2)O(V^2)O(V2).
Q17. What is the space complexity of an adjacency list?
Answer: O(V+E).
Q18. What is a collision in hashing?
Answer: When two keys map to the same table index.
Q19. What is the average complexity of hash-table lookup?
Answer: O(1).
Q20. What is the height of a balanced BST?
Answer: Approximately O(log⁡n)O( n)O(logn).
Q21. What is the worst-case height of a skewed BST?
Answer: O(n).
Q22. What is the base case in recursion?
Answer: The condition that stops recursive calls.
Q23. What are the two properties required for dynamic programming?
Answer: Optimal substructure and overlapping subproblems.
Q24. What is memoization?
Answer: Top-down dynamic programming using stored results.
Q25. What is tabulation?
Answer: Bottom-up dynamic programming using a table.
Q26. Does greedy always produce the optimal answer?
Answer: No.
Q27. Which knapsack version is solved optimally by a simple value-to-weight greedy method?
Answer: Fractional knapsack.
Q28. Why does Dijkstra fail with negative edges?
Answer: It permanently finalizes a distance that may later be improved by a negative edge.
Q29. Which sorting algorithm is based on a heap?
Answer: Heap sort.
Q30. What is the complexity of building a heap?
Answer: O(n).

### Tricky DSA Concepts

Trick 1: Array vs Linked List
Arrays provide O(1) random access but costly middle insertion. Linked lists provide efficient insertion with a known node but O(n) access.

Trick 2: Stack vs Heap Memory
A stack data structure is an abstract LIFO structure. Heap memory is a memory-management area. They are not the same concept.

Trick 3: BFS vs DFS
BFS is preferable for shortest paths in unweighted graphs. DFS is useful for recursion, cycle detection, topological sorting, and connected components.

Trick 4: Heap vs BST
A heap gives quick access to the minimum or maximum. A BST maintains ordering and supports ordered search.

Trick 5: Full vs Complete Binary Tree
A full binary tree allows every node to have either zero or two children. A complete binary tree fills levels from left to right.

Trick 6: Stable Sorting
Stability matters when records have multiple fields and equal-key records must retain their previous order.

Trick 7: Merge Sort Space
Merge sort has O(nlog⁡n)O(n n)O(nlogn) time but typically requires O(n) extra array space.

Trick 8: Quicksort Worst Case
Quicksort becomes O(n2)O(n^2)O(n2) when partitioning is highly unbalanced, such as repeatedly choosing the smallest or largest element as pivot.

Trick 9: Dijkstra
Dijkstra works with non-negative edge weights. Use Bellman-Ford when negative edges are possible.

Trick 10: MST vs Shortest Path
A minimum spanning tree minimizes total edge weight connecting all vertices. A shortest-path algorithm minimizes distance from a source to destinations. They solve different problems.

Trick 11: Substring vs Subsequence
A substring must be contiguous. A subsequence only needs to preserve relative order.

Trick 12: Greedy vs Dynamic Programming
Greedy commits to a local decision and does not generally revisit it. DP considers states and stores results to guarantee an optimum when the problem has the required properties.

Trick 13: Hashing Worst Case
Hashing is O(1) on average, not guaranteed. Excessive collisions can make operations O(n).

Trick 14: Recursion Space
Even if an algorithm performs O(n) operations, recursive calls may also use O(n) stack space.

Trick 15: Binary Search Requirement
Binary search requires a sorted or otherwise monotonic search space. Applying it directly to unsorted arbitrary data is incorrect.`,
    quiz: [
      {
            "q": "What is the time complexity of array access by index?",
            "options": [
                  "It permanently finalizes a distance that may later be improved by a negative edge",
                  "Queue",
                  "O(1)",
                  "Heap sort"
            ],
            "answer": 2,
            "explanation": "Correct answer: O(1)."
      },
      {
            "q": "Which data structure follows LIFO?",
            "options": [
                  "It permanently finalizes a distance that may later be improved by a negative edge",
                  "Stack",
                  "Approximately O(log⁡n)O( n)O(logn)",
                  "No"
            ],
            "answer": 1,
            "explanation": "Correct answer: Stack."
      },
      {
            "q": "Which data structure follows FIFO?",
            "options": [
                  "Queue",
                  "O(V+E)",
                  "Top-down dynamic programming using stored results",
                  "Stack or recursion"
            ],
            "answer": 0,
            "explanation": "Correct answer: Queue."
      },
      {
            "q": "Which traversal of a BST gives sorted order?",
            "options": [
                  "Prim’s and Kruskal’s algorithms",
                  "Stack or recursion",
                  "Inorder traversal",
                  "O(1)"
            ],
            "answer": 2,
            "explanation": "Correct answer: Inorder traversal."
      }
],
    drill: [
      "Revise: Important Algorithm Complexities",
      "Revise: High-Yield DSA MCQs",
      "Revise: Tricky DSA Concepts"
],
  },
  {
    id: "dsa-free-m8",
    number: 8,
    title: "Module 8 – Virtusa-Focused DSA Practice Order · Minimum Practice Set",
    emoji: "🔍",
    summary: "Covers Virtusa-Focused DSA Practice Order, Minimum Practice Set.",
    content: `## Module 8 – Virtusa-Focused DSA Practice Order

### Virtusa-Focused DSA Practice Order

For the Regular Coder assessment, study in this order:
- Arrays and strings.
- Sorting and searching.
- Hashing and frequency counting.
- Recursion and pseudocode tracing.
- Linked lists.
- Stacks and queues.
- Basic trees and BSTs.
- BFS and DFS.
- Two pointers and sliding window.
- Prefix sums and Kadane’s algorithm.
- Greedy basics.
- Introductory dynamic programming.
The booklet’s worksheets particularly emphasize BST insertion/deletion, BFS traversal, hashing collisions, quicksort, merge sort, graph algorithms, greedy algorithms, Dijkstra, minimum spanning trees, Huffman coding, and dynamic programming.

### Minimum Practice Set

Before the Virtusa test, solve these problems in C++:

**Arrays**
- Reverse an array.
- Find the largest and second-largest element.
- Move zeroes to the end.
- Remove duplicates from a sorted array.
- Rotate an array by kkk.
- Find the missing number.
- Find a duplicate number.
- Solve Two Sum.
- Find maximum subarray sum.
- Sort 0, 1, and 2.

**Strings**
- Check palindrome.
- Check anagram.
- Remove duplicate characters.
- Find first non-repeating character.
- Check pangram.
- Find longest common prefix.
- Find longest substring without repetition.
- Count vowels and consonants.
- Check whether one string is a substring of another.
- Compress a string.

**Linked Lists**
- Reverse a linked list.
- Find the middle node.
- Detect a cycle.
- Remove duplicates.
- Merge two sorted linked lists.

**Stack and Queue**
- Balanced parentheses.
- Next greater element.
- Implement stack using queues.
- Implement queue using stacks.
- Evaluate postfix expression.

**Trees and Graphs**
- Tree preorder, inorder, and postorder.
- Level-order traversal.
- Search in a BST.
- Find tree height.
- BFS.
- DFS.
- Count connected components.
- Detect an undirected cycle.
- Detect a directed cycle.
- Find shortest path in an unweighted graph.

**Algorithms**
- Binary search.
- Merge sort.
- Quick sort.
- Heap sort.
- Fractional knapsack.
- Activity selection.
- Fibonacci using DP.
- 0/1 knapsack.
- Longest Common Subsequence.
- Coin-change minimum coins.`,
    quiz: [
      {
            "q": "What is the time complexity of array access by index?",
            "options": [
                  "Bottom-up dynamic programming using a table",
                  "DFS-based or Kahn’s algorithm",
                  "O(1)",
                  "No"
            ],
            "answer": 2,
            "explanation": "Correct answer: O(1)."
      },
      {
            "q": "Which data structure follows LIFO?",
            "options": [
                  "O(n2)O(n^2)O(n2)",
                  "Approximately O(log⁡n)O( n)O(logn)",
                  "Queue",
                  "Stack"
            ],
            "answer": 3,
            "explanation": "Correct answer: Stack."
      },
      {
            "q": "Which data structure follows FIFO?",
            "options": [
                  "Queue",
                  "O(log⁡n)O( n)O(logn)",
                  "Bellman-Ford",
                  "Top-down dynamic programming using stored results"
            ],
            "answer": 0,
            "explanation": "Correct answer: Queue."
      },
      {
            "q": "Which traversal of a BST gives sorted order?",
            "options": [
                  "No",
                  "Inorder traversal",
                  "It permanently finalizes a distance that may later be improved by a negative edge",
                  "Top-down dynamic programming using stored results"
            ],
            "answer": 1,
            "explanation": "Correct answer: Inorder traversal."
      }
],
    drill: [
      "Revise: Virtusa-Focused DSA Practice Order",
      "Revise: Minimum Practice Set"
],
  },
];
