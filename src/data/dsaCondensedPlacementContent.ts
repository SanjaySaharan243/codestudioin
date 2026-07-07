// DSA — Condensed Placement Preparation
// Structured, cleanly-formatted markdown modules mirroring the DSA Quick Revision style.

export interface DSACPQuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface DSACPModule {
  id: string;
  number: number;
  title: string;
  emoji: string;
  summary: string;
  content: string; // markdown
  quiz: DSACPQuizQuestion[];
  drill: string[];
}

export const dsaCondensedModules: DSACPModule[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "dsa-cp-m1",
    number: 1,
    title: "Foundations & Linear Data Structures",
    emoji: "🧱",
    summary:
      "Complexity intuition plus the core linear toolkit: arrays, strings, linked lists, stacks, queues and deques.",
    content: `## Module 1 — Foundations & Linear Data Structures

Your base layer for every interview question. Get complexity, arrays, strings and pointer-based structures rock solid before touching trees or DP.

---

### 1. Time & Space Complexity — Fast Intuition

Big-O describes how running time (or memory) grows with input size \`n\`, not exact seconds. In interviews Big-O always means **worst case** unless stated otherwise.

| Complexity  | Meaning            | Typical example                 |
|-------------|--------------------|---------------------------------|
| O(1)        | Constant           | \`arr[i]\`, hash lookup         |
| O(log n)    | Logarithmic        | Binary search                   |
| O(n)        | Linear             | Single pass                     |
| O(n log n)  | Linearithmic       | Merge sort, heap sort           |
| O(n²)       | Quadratic          | Nested loops, bubble/insertion  |
| O(2ⁿ), O(n!)| Exponential        | Brute-force subsets, permutations |

**Interview point:** Always state both **time and space**. Justify with the loop / recursion tree, not by guessing.

---

### 2. Arrays — Must-Know Techniques

Arrays are the most tested topic. Master these four patterns and 60% of easy/medium array problems fall.

**Prefix sum** — O(n) preprocessing then O(1) range queries.

\`\`\`python
prefix = [0] * (n + 1)
for i in range(n):
    prefix[i + 1] = prefix[i] + arr[i]

# sum of arr[l..r] (inclusive):
range_sum = prefix[r + 1] - prefix[l]
\`\`\`

**Sliding window (fixed size k)** — maintain a running aggregate as the window slides.

\`\`\`python
def max_sum_k(arr, k):
    s = sum(arr[:k])
    best = s
    for i in range(k, len(arr)):
        s += arr[i] - arr[i - k]
        best = max(best, s)
    return best
# Time O(n), Space O(1)
\`\`\`

**Two pointers (sorted array pair sum).**

\`\`\`python
def has_pair(arr, target):
    l, r = 0, len(arr) - 1
    while l < r:
        s = arr[l] + arr[r]
        if s == target: return True
        elif s < target: l += 1
        else: r -= 1
    return False
\`\`\`

**Kadane's algorithm** — maximum subarray sum in O(n).

\`\`\`python
def max_subarray(arr):
    cur = best = arr[0]
    for x in arr[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best
\`\`\`

**Interview point:** *Subarray* = contiguous. *Subset* / *subsequence* = usually a different algorithm (DP or backtracking).

---

### 3. Strings — Core Patterns

- **Frequency map + sliding window** — anagrams, longest substring without repeats, minimum window substring.
- **Two pointers** — palindrome check, reverse in place, compare from both ends.
- **KMP failure function** — linear-time pattern matching by skipping known prefixes.

\`\`\`python
def longest_unique_substring(s):
    last = {}
    l = best = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= l:
            l = last[ch] + 1
        last[ch] = r
        best = max(best, r - l + 1)
    return best
# Time O(n), Space O(k)  where k = charset size
\`\`\`

---

### 4. Linked Lists — Pointer Tricks

- **Fast / slow pointers** — detect cycle, find middle, k-th from end.
- **Reverse in place** — iterate with \`prev, cur, next\` pointers.
- **Dummy head node** — simplifies insert / delete at the head.

\`\`\`python
def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev
\`\`\`

**Cycle detection (Floyd):** slow moves 1, fast moves 2. They meet inside the cycle iff one exists.

---

### 5. Stacks, Queues & Deques

| Structure     | When to use                                       |
|---------------|---------------------------------------------------|
| Stack         | Balanced brackets, next greater element, DFS      |
| Queue         | BFS, level-order traversal, scheduling            |
| Deque         | Sliding-window max/min in O(n)                    |
| Monotonic stack | Histogram, stock span, next greater / smaller   |

**Balanced brackets template:**

\`\`\`python
def is_balanced(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    st = []
    for ch in s:
        if ch in "([{":
            st.append(ch)
        elif not st or st.pop() != pairs[ch]:
            return False
    return not st
\`\`\`

---

### Quick Recap

- Prove complexity from loops / recursion, don't memorise it.
- Prefix sum, sliding window, two pointers, Kadane cover most array problems.
- Frequency map + window handles most substring problems.
- Fast/slow, in-place reverse and dummy head cover most linked-list problems.
- Monotonic stack turns many O(n²) brute forces into O(n).
`,
    drill: [
      "Solve maximum subarray sum with Kadane's in under 5 minutes.",
      "Find longest substring without repeating characters using a sliding window.",
      "Reverse a linked list iteratively without extra memory.",
      "Detect a cycle in a linked list and return the cycle start node.",
      "Implement balanced-brackets validation using a stack.",
      "Use a monotonic deque to solve sliding-window maximum in O(n).",
    ],
    quiz: [
      {
        q: "What is the time complexity of computing k range sums after building a prefix-sum array on n elements?",
        options: ["O(n·k)", "O(n + k)", "O(n log k)", "O(k²)"],
        answer: 1,
        explanation: "Prefix sum takes O(n) to build and each range query is O(1), so total O(n + k).",
      },
      {
        q: "Which technique best solves \"longest substring with at most k distinct characters\"?",
        options: ["Binary search on the answer", "Sliding window + frequency map", "Segment tree", "Dynamic programming"],
        answer: 1,
        explanation: "A window that expands and shrinks based on the distinct-character count solves it in O(n).",
      },
      {
        q: "Floyd's cycle-detection algorithm relies on which invariant?",
        options: [
          "Slow pointer visits every node twice",
          "Fast pointer resets on each hop",
          "Fast moves 2 steps, slow moves 1; they must meet inside a cycle",
          "Recursion depth equals cycle length",
        ],
        answer: 2,
        explanation: "The relative speed of 1 guarantees the fast pointer laps the slow one inside any cycle.",
      },
      {
        q: "Which structure gives O(n) sliding-window maximum?",
        options: ["Min-heap", "Monotonic deque", "Balanced BST", "Two stacks"],
        answer: 1,
        explanation: "A monotonic decreasing deque keeps window candidates so each element is pushed/popped once.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "dsa-cp-m2",
    number: 2,
    title: "Searching, Sorting & Hashing",
    emoji: "🔍",
    summary:
      "Binary search variants, comparison-sort trade-offs, and hash-map patterns for O(1) lookups and grouping.",
    content: `## Module 2 — Searching, Sorting & Hashing

Every second interview question boils down to *search faster* or *group cleverly*. This module locks in the tools.

---

### 1. Binary Search — Variants

Binary search works whenever the search space is **monotonic** — not only sorted arrays.

- **Exact match** — classic \`arr[mid] == target\`.
- **Lower bound** — first index whose value is ≥ target.
- **Upper bound** — first index strictly greater than target.
- **Rotated sorted array** — at least one half is always sorted; recurse into that half.
- **Binary search on answer** — min ship capacity, min eating speed, min pages to allocate.

\`\`\`python
def binary_search(arr, target):
    l, r = 0, len(arr) - 1
    while l <= r:
        mid = (l + r) // 2
        if arr[mid] == target: return mid
        if arr[mid] < target:  l = mid + 1
        else:                  r = mid - 1
    return -1
# Time O(log n)
\`\`\`

**Lower bound template:**

\`\`\`python
def lower_bound(arr, target):
    l, r = 0, len(arr)          # note: r = n
    while l < r:
        mid = (l + r) // 2
        if arr[mid] < target: l = mid + 1
        else:                 r = mid
    return l
\`\`\`

**Interview point:** Whenever you see "minimum X such that condition holds", think **binary search on the answer**.

---

### 2. Sorting — Which & Why

| Algorithm     | Time (avg)   | Space  | Stable | Notes                                   |
|---------------|--------------|--------|--------|-----------------------------------------|
| Bubble        | O(n²)        | O(1)   | Yes    | Only for teaching                       |
| Insertion     | O(n²)        | O(1)   | Yes    | Fast on nearly-sorted / small n         |
| Merge sort    | O(n log n)   | O(n)   | Yes    | Guaranteed n log n, external sorting    |
| Quick sort    | O(n log n)   | O(log n) | No  | Fastest in practice, worst O(n²)        |
| Heap sort     | O(n log n)   | O(1)   | No     | In-place, no worst-case blow-up         |
| Counting sort | O(n + k)     | O(k)   | Yes    | Small integer range                     |

**Choose merge sort** when you need stability, linked lists, or external sort.
**Choose quicksort** for in-memory average performance.
**Choose counting/radix** when values are small integers.

---

### 3. Hashing — O(1) Lookups & Grouping

Use hash maps / sets to trade space for time. Classic wins:

- **Two-sum in O(n)** — store seen values with their indices.
- **Longest consecutive sequence** — put all numbers into a set, only start counting from sequence starts.
- **Group anagrams** — key by sorted characters or 26-length count tuple.
- **Subarray sum equals k** — prefix sum + hash map of prefix counts.

\`\`\`python
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
# Time O(n), Space O(n)
\`\`\`

**Subarray sum equals k:**

\`\`\`python
def subarray_sum(nums, k):
    count = 0
    prefix = 0
    freq = {0: 1}
    for x in nums:
        prefix += x
        count += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return count
\`\`\`

---

### 4. Common Interview Trap

Hash keys must be **immutable**. In Python use tuples, not lists. In Java override both \`equals\` **and** \`hashCode\`.

---

### Quick Recap

- Binary search = monotonic search space, not only sorted arrays.
- Know when merge, quick, heap, or counting sort is the right call.
- Hash map + prefix sum = many O(n) counting problems.
- Always mention hash-collision worst case (O(n)) when asked.
`,
    drill: [
      "Implement lower_bound and upper_bound from scratch.",
      "Search a target in a rotated sorted array in O(log n).",
      "Solve two-sum in O(n) using a hash map.",
      "Count subarrays with sum equal to k using prefix + hash.",
      "Group a list of strings into anagram buckets.",
      "Explain when quicksort degrades to O(n²) and how to prevent it.",
    ],
    quiz: [
      {
        q: "Which problem is a classic \"binary search on the answer\"?",
        options: [
          "Detect cycle in linked list",
          "Minimum eating speed to finish bananas in H hours",
          "Level-order tree traversal",
          "Topological sort",
        ],
        answer: 1,
        explanation: "The feasibility function is monotonic in speed, so binary search over speed works.",
      },
      {
        q: "Which sort is guaranteed O(n log n) and stable?",
        options: ["Quick sort", "Merge sort", "Heap sort", "Selection sort"],
        answer: 1,
        explanation: "Merge sort is both stable and guaranteed n log n, at the cost of O(n) extra space.",
      },
      {
        q: "Worst-case time complexity of hash-map lookups?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: 2,
        explanation: "With many collisions all keys can land in one bucket, making lookup O(n).",
      },
      {
        q: "Subarray sum equals k in O(n) uses…",
        options: [
          "Two pointers on the raw array",
          "Prefix sum + hash map of prefix counts",
          "Segment tree",
          "Binary indexed tree",
        ],
        answer: 1,
        explanation: "For each prefix p, the number of earlier prefixes equal to p - k gives the count.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "dsa-cp-m3",
    number: 3,
    title: "Recursion, Backtracking & Divide-and-Conquer",
    emoji: "🌀",
    summary:
      "Recursion tree intuition, backtracking template for combinatorics, and divide-and-conquer patterns.",
    content: `## Module 3 — Recursion, Backtracking & Divide-and-Conquer

Almost every hard problem is recursion in disguise. Master the templates once — reuse them everywhere.

---

### 1. Recursion Mental Model

Every recursive function needs three parts:

1. **Base case** — the smallest input we answer directly.
2. **Recursive case** — how the answer for size \`n\` reduces to smaller sub-problems.
3. **Combine step** — how sub-answers make the final answer.

\`\`\`python
def factorial(n):
    if n <= 1: return 1
    return n * factorial(n - 1)
# Time O(n), Space O(n) recursion stack
\`\`\`

**Complexity from a recurrence tree:**

- \`T(n) = 2·T(n/2) + O(n)\` → O(n log n)   *(merge sort)*
- \`T(n) = T(n/2) + O(1)\`   → O(log n)      *(binary search)*
- \`T(n) = T(n-1) + O(1)\`   → O(n)          *(linear recursion)*
- \`T(n) = 2·T(n-1) + O(1)\` → O(2ⁿ)         *(subsets brute force)*

---

### 2. Backtracking Template

Backtracking = DFS on a decision tree + undo the choice on the way back.

\`\`\`python
def backtrack(state, choices, result):
    if is_solution(state):
        result.append(list(state))
        return
    for c in choices(state):
        state.append(c)          # choose
        backtrack(state, choices, result)
        state.pop()              # un-choose
\`\`\`

**Subsets (power set):**

\`\`\`python
def subsets(nums):
    res = []
    def dfs(i, path):
        if i == len(nums):
            res.append(path[:])
            return
        dfs(i + 1, path)                 # skip
        path.append(nums[i])
        dfs(i + 1, path)                 # take
        path.pop()
    dfs(0, [])
    return res
# Time O(n · 2ⁿ), Space O(n) recursion
\`\`\`

**Permutations, N-Queens, word search, sudoku** all reuse the same skeleton — pick a choice, recurse, undo.

---

### 3. Divide-and-Conquer

Split the problem into equal-ish halves, solve recursively, combine. Textbook examples:

- **Merge sort** — split, sort halves, merge.
- **Quick sort** — pick a pivot, partition, recurse.
- **Binary search** — throw away half each step.
- **Maximum subarray (D&C variant)** — left, right, or crossing middle.

**Merge helper:**

\`\`\`python
def merge(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    out.extend(a[i:]); out.extend(b[j:])
    return out
\`\`\`

---

### 4. Recursion → Iteration & Tail Calls

- Convert deep recursion to an **explicit stack** if the language lacks tail-call optimisation (Python, Java).
- Add **memoisation** whenever the same sub-problem recurs — that's the bridge to dynamic programming.

---

### Quick Recap

- Always name your base case first, then reduce the problem.
- Backtracking = choose → recurse → un-choose.
- Use the recurrence tree to derive complexity, don't guess.
- Recognise D&C: independent sub-problems + O(f(n)) merge step.
`,
    drill: [
      "Write factorial and Fibonacci both recursively and iteratively.",
      "Enumerate all subsets of a set of length n using backtracking.",
      "Generate all permutations of a string without duplicates.",
      "Solve N-Queens for n = 4 by hand, then in code.",
      "Explain the recurrence T(n) = 2T(n/2) + n and derive its complexity.",
      "Convert a recursive tree traversal into an iterative one using an explicit stack.",
    ],
    quiz: [
      {
        q: "Merge sort recurrence T(n) = 2T(n/2) + O(n) resolves to…",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        answer: 1,
        explanation: "Master theorem case 2 (a = b^k) gives O(n log n).",
      },
      {
        q: "Backtracking is fundamentally which traversal on the state-space tree?",
        options: ["BFS", "DFS with un-choose step", "Iterative deepening", "Best-first search"],
        answer: 1,
        explanation: "Backtracking explores depth-first and rolls back the choice on the way up.",
      },
      {
        q: "Generating all 2ⁿ subsets of n items runs in…",
        options: ["O(n²)", "O(n log n)", "O(n · 2ⁿ)", "O(n!)"],
        answer: 2,
        explanation: "2ⁿ subsets, each up to length n to copy into the result.",
      },
      {
        q: "Which recurrence corresponds to binary search?",
        options: [
          "T(n) = 2T(n/2) + O(n)",
          "T(n) = T(n/2) + O(1)",
          "T(n) = T(n-1) + O(n)",
          "T(n) = 2T(n-1) + O(1)",
        ],
        answer: 1,
        explanation: "Binary search discards one half then recurses on the other in constant work.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "dsa-cp-m4",
    number: 4,
    title: "Trees & Binary Search Trees",
    emoji: "🌳",
    summary:
      "Traversals, BST invariants, height/diameter, LCA, and the tree-DP mindset.",
    content: `## Module 4 — Trees & Binary Search Trees

Trees appear in nearly every interview. Two ideas repeat: **recursion over the tree** and **traversal order matters**.

---

### 1. Traversals

| Traversal      | Order                           | Common use                              |
|----------------|---------------------------------|-----------------------------------------|
| Inorder        | Left → Root → Right             | BST → sorted output                     |
| Preorder       | Root → Left → Right             | Copy / serialize tree                   |
| Postorder      | Left → Right → Root             | Delete tree, tree-DP                    |
| Level order    | BFS layer by layer              | Shortest path in unweighted tree        |

\`\`\`python
def inorder(node, out):
    if not node: return
    inorder(node.left, out)
    out.append(node.val)
    inorder(node.right, out)
# Time O(n), Space O(h) recursion stack
\`\`\`

**Level order (BFS):**

\`\`\`python
from collections import deque
def level_order(root):
    if not root: return []
    q, out = deque([root]), []
    while q:
        level = []
        for _ in range(len(q)):
            n = q.popleft()
            level.append(n.val)
            if n.left:  q.append(n.left)
            if n.right: q.append(n.right)
        out.append(level)
    return out
\`\`\`

---

### 2. Height, Depth, Diameter

- **Height** of a node = longest path from it to a leaf.
- **Diameter** = longest path between any two nodes (may or may not pass through the root).

\`\`\`python
def height(node):
    if not node: return 0
    return 1 + max(height(node.left), height(node.right))

def diameter(root):
    best = [0]
    def h(n):
        if not n: return 0
        l, r = h(n.left), h(n.right)
        best[0] = max(best[0], l + r)
        return 1 + max(l, r)
    h(root)
    return best[0]
\`\`\`

**Pattern:** Post-order return values from children, combine into an answer at each node — this is **tree DP**.

---

### 3. Binary Search Tree (BST)

Invariant: **left < root < right** for every node (no duplicates by default).

- **Search / insert / delete** — O(h). Balanced h = O(log n), skewed h = O(n).
- **Inorder traversal of a BST yields sorted keys.**
- **Validate a BST** — pass down (min, max) bounds, not just compare with parent.

\`\`\`python
def is_bst(node, low=float('-inf'), high=float('inf')):
    if not node: return True
    if not (low < node.val < high): return False
    return (is_bst(node.left,  low, node.val) and
            is_bst(node.right, node.val, high))
\`\`\`

---

### 4. Lowest Common Ancestor (LCA)

**Binary tree LCA** — recursive:

\`\`\`python
def lca(root, p, q):
    if not root or root is p or root is q:
        return root
    L = lca(root.left,  p, q)
    R = lca(root.right, p, q)
    if L and R: return root
    return L or R
\`\`\`

**BST LCA** — walk down using values: descend left if both smaller, right if both greater, else current node is the LCA.

---

### 5. Common Interview Traps

- **Balanced tree** ≠ complete tree ≠ full tree. Know the definitions.
- Recursion stack costs O(h) space — mention it.
- Don't validate BST by comparing to parent only; use (min, max) bounds.

---

### Quick Recap

- 4 traversals; each unlocks different problems.
- Tree DP = post-order combine.
- BST inorder = sorted. Validate with bounds.
- LCA of two nodes = pattern for many "path" problems.
`,
    drill: [
      "Do preorder, inorder, postorder and level-order traversal on the same tree in your head.",
      "Compute height and diameter of a binary tree recursively.",
      "Validate whether a tree is a BST using min/max bounds.",
      "Find LCA of two nodes in a binary tree and in a BST.",
      "Convert a sorted array into a balanced BST.",
      "Serialize and deserialize a binary tree using preorder + null markers.",
    ],
    quiz: [
      {
        q: "Inorder traversal of a valid BST produces…",
        options: ["A random order", "Values sorted ascending", "Values sorted descending", "Level-order"],
        answer: 1,
        explanation: "Left < root < right visited in that order emits sorted keys.",
      },
      {
        q: "Diameter of a binary tree is computed via which pattern?",
        options: [
          "Level-order BFS",
          "Post-order returning height and updating a global max",
          "Two DFS from any leaf (only correct for general graphs)",
          "Union-Find",
        ],
        answer: 1,
        explanation: "At each node combine left/right heights while returning height upward.",
      },
      {
        q: "Space complexity of a recursive traversal on a balanced tree with n nodes?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: 1,
        explanation: "Recursion depth equals tree height, which is O(log n) when balanced.",
      },
      {
        q: "Correct way to validate a BST?",
        options: [
          "Compare each node with its parent only",
          "In-order traversal and check strictly increasing",
          "Compare root with min and max leaf",
          "Check heights of both subtrees",
        ],
        answer: 1,
        explanation: "Inorder produces sorted output; strict increase confirms BST. Bounds-DFS also works.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "dsa-cp-m5",
    number: 5,
    title: "Graphs — Representation, Traversal & Shortest Paths",
    emoji: "🕸️",
    summary:
      "Adjacency lists, BFS/DFS, cycle detection, topological sort, and Dijkstra basics.",
    content: `## Module 5 — Graphs

Graphs feel scary because notation varies. Fix the representation first, then reuse a small set of algorithms.

---

### 1. Representations

| Representation      | Space   | Edge lookup    | Best for                        |
|---------------------|---------|----------------|---------------------------------|
| Adjacency list      | O(V+E)  | O(deg(v))      | Sparse graphs (most interviews) |
| Adjacency matrix    | O(V²)   | O(1)           | Dense graphs, quick edge checks |
| Edge list           | O(E)    | —              | Kruskal / union-find            |

\`\`\`python
from collections import defaultdict
g = defaultdict(list)
for u, v in edges:
    g[u].append(v)
    g[v].append(u)      # for undirected
\`\`\`

---

### 2. BFS & DFS Templates

**BFS** — shortest path in an unweighted graph.

\`\`\`python
from collections import deque
def bfs(g, src):
    dist = {src: 0}
    q = deque([src])
    while q:
        u = q.popleft()
        for v in g[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist
# Time O(V + E)
\`\`\`

**DFS** — connectivity, cycle detection, topological sort.

\`\`\`python
def dfs(g, u, seen):
    seen.add(u)
    for v in g[u]:
        if v not in seen:
            dfs(g, v, seen)
\`\`\`

---

### 3. Cycle Detection

- **Undirected graph** — DFS and if we hit a visited neighbour that is **not the parent**, cycle exists. Union-Find also detects cycles when adding an edge whose endpoints share a root.
- **Directed graph** — DFS with three colours (\`WHITE / GRAY / BLACK\`). A back edge to a GRAY node = cycle.

---

### 4. Topological Sort

Only defined for **DAGs**. Two approaches:

**Kahn's algorithm (BFS on in-degrees):**

\`\`\`python
from collections import deque, defaultdict
def topo(V, edges):
    g = defaultdict(list)
    indeg = [0] * V
    for u, v in edges:
        g[u].append(v)
        indeg[v] += 1
    q = deque([i for i in range(V) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == V else []   # empty = cycle
\`\`\`

**DFS-based** — postorder push to a stack; reverse it.

---

### 5. Dijkstra (Non-Negative Weights)

\`\`\`python
import heapq
def dijkstra(g, src, n):
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in g[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist
# Time O((V + E) log V)
\`\`\`

**Notes**
- Dijkstra fails with negative edges — use **Bellman-Ford** (O(V·E)) instead.
- All-pairs shortest paths on small graphs → **Floyd-Warshall** (O(V³)).

---

### Quick Recap

- Pick adjacency list for sparse graphs; matrix only when V is small.
- BFS = shortest hops. DFS = connectivity, cycles, ordering.
- Kahn's topological sort also tells you if the graph has a cycle.
- Dijkstra = non-negative weights only. Otherwise Bellman-Ford.
`,
    drill: [
      "Build an adjacency list from an edge list in under a minute.",
      "Solve number of islands with DFS or BFS.",
      "Detect a cycle in a directed graph using 3-colour DFS.",
      "Produce a topological order of course prerequisites (Kahn's algo).",
      "Implement Dijkstra with a min-heap and explain each step.",
      "Contrast Dijkstra, Bellman-Ford, and Floyd-Warshall by use case.",
    ],
    quiz: [
      {
        q: "For sparse graphs the standard representation is…",
        options: ["Adjacency matrix", "Adjacency list", "2D array", "Edge list only"],
        answer: 1,
        explanation: "Adjacency list uses O(V + E) space and iterates neighbours in O(deg(v)).",
      },
      {
        q: "BFS on an unweighted graph gives you…",
        options: [
          "Longest path from source",
          "Shortest path (in edges) from source",
          "A spanning tree of maximum weight",
          "Topological ordering",
        ],
        answer: 1,
        explanation: "BFS layers correspond to increasing shortest-path length.",
      },
      {
        q: "Dijkstra fails when the graph has…",
        options: [
          "More than 1,000 nodes",
          "Any cycles",
          "Negative edge weights",
          "Undirected edges",
        ],
        answer: 2,
        explanation: "Its greedy invariant breaks in the presence of negative edges.",
      },
      {
        q: "Kahn's algorithm produces an empty order when…",
        options: [
          "The graph is disconnected",
          "The graph contains a cycle",
          "There are self-loops",
          "The source vertex has in-degree > 0",
        ],
        answer: 1,
        explanation: "A cycle prevents in-degree from ever hitting 0 for those nodes.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "dsa-cp-m6",
    number: 6,
    title: "Dynamic Programming",
    emoji: "🧮",
    summary:
      "Overlapping sub-problems + optimal substructure — the memoisation to tabulation to space-optimised path.",
    content: `## Module 6 — Dynamic Programming

DP feels magical only when you skip the derivation. Follow the same 4 steps every time.

---

### The DP Recipe

1. **Define the state** — what does \`dp[i][j]\` mean *in English*?
2. **Write the recurrence** — how \`dp[i][j]\` uses smaller states.
3. **Base cases** — the smallest sub-problems.
4. **Compute order** — memoise (top-down) or tabulate (bottom-up).

If two ingredients hold — **overlapping sub-problems** and **optimal substructure** — DP applies.

---

### 1. Fibonacci — From Naive to Optimal

\`\`\`python
# Top-down memoisation
def fib(n, memo={}):
    if n < 2: return n
    if n in memo: return memo[n]
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

# Bottom-up tabulation, O(n) time, O(1) space
def fib_iter(n):
    if n < 2: return n
    a, b = 0, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b
\`\`\`

---

### 2. 1D DP Templates

**Climb stairs / house robber / decode ways** all share the shape:

\`\`\`python
dp[i] = combine(dp[i - 1], dp[i - 2], ...)
\`\`\`

**House Robber:**

\`\`\`python
def rob(nums):
    prev, cur = 0, 0
    for x in nums:
        prev, cur = cur, max(cur, prev + x)
    return cur
# Time O(n), Space O(1)
\`\`\`

---

### 3. 2D DP Classics

**0/1 Knapsack** — pick items to maximise value under weight W.

\`\`\`python
def knapsack(wt, val, W):
    n = len(wt)
    dp = [[0] * (W + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for w in range(W + 1):
            dp[i][w] = dp[i - 1][w]
            if wt[i - 1] <= w:
                dp[i][w] = max(dp[i][w],
                               dp[i - 1][w - wt[i - 1]] + val[i - 1])
    return dp[n][W]
# Time O(n · W), Space O(n · W)  → can drop to O(W)
\`\`\`

**Longest Common Subsequence (LCS):**

\`\`\`python
def lcs(a, b):
    n, m = len(a), len(b)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[n][m]
# Time O(n·m), Space O(n·m)
\`\`\`

---

### 4. Popular DP Patterns

| Pattern                  | Signature problem                   |
|--------------------------|-------------------------------------|
| Linear DP                | House robber, climb stairs          |
| Knapsack (0/1, unbounded)| Subset sum, coin change             |
| LCS / Edit distance      | Longest common subsequence          |
| Interval DP              | Matrix chain, burst balloons        |
| DP on trees              | Diameter, robber on tree            |
| DP on bitmask            | Travelling salesman for small n     |

---

### 5. Space Optimisation

Whenever \`dp[i]\` only depends on \`dp[i - 1]\` (or last \`k\`), keep those rows only. Cuts memory from O(n·m) to O(m).

---

### Quick Recap

- Define state → recurrence → base → order.
- Prefer bottom-up in interviews; it makes complexity obvious.
- Space optimisation is a plus, mention it after correctness.
`,
    drill: [
      "Solve Fibonacci with memoisation and with O(1) space iteratively.",
      "Solve house robber and explain the recurrence.",
      "Fill the LCS DP table by hand for two 4-letter strings.",
      "Solve 0/1 knapsack and reduce it to a 1D array.",
      "Solve coin change (min coins) with bottom-up DP.",
      "Explain the difference between 0/1 and unbounded knapsack.",
    ],
    quiz: [
      {
        q: "Two conditions that identify a DP problem?",
        options: [
          "Sortability + monotonicity",
          "Overlapping sub-problems + optimal substructure",
          "Greedy choice + exchange argument",
          "Divide & conquer + combine step",
        ],
        answer: 1,
        explanation: "These two together justify memoising and reusing sub-answers.",
      },
      {
        q: "0/1 knapsack time complexity?",
        options: ["O(n log n)", "O(n · W)", "O(2ⁿ)", "O(n²)"],
        answer: 1,
        explanation: "n items × W capacities = O(n·W). Not polynomial in bit-length of W (pseudo-polynomial).",
      },
      {
        q: "In LCS DP, the transition when a[i] == b[j] is…",
        options: [
          "dp[i][j] = dp[i-1][j-1] + 1",
          "dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
          "dp[i][j] = dp[i-1][j-1]",
          "dp[i][j] = dp[i-1][j] + dp[i][j-1]",
        ],
        answer: 0,
        explanation: "Matching chars extend the previous LCS by one.",
      },
      {
        q: "Which DP pattern fits the Travelling Salesman problem for small n?",
        options: ["Interval DP", "Bitmask DP", "Tree DP", "Linear DP"],
        answer: 1,
        explanation: "State (subset of visited cities, current city) is encoded in a bitmask.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "dsa-cp-m7",
    number: 7,
    title: "Interview Strategy & Mixed Practice",
    emoji: "🎯",
    summary:
      "How to think out loud, pattern-match the problem, and squeeze in one final mock sprint before the round.",
    content: `## Module 7 — Interview Strategy & Mixed Practice

Solving is only half the battle. The other half is communicating clearly and picking the right tool fast.

---

### 1. The 6-Step Interview Loop

1. **Restate the problem** in your own words. Confirm constraints.
2. **Ask about inputs** — size, ranges, duplicates, sorted, negative?
3. **Start with a brute force**, state its complexity.
4. **Spot the pattern** → propose an optimised approach.
5. **Dry-run** on a tiny example before coding.
6. **Test edge cases** — empty, single element, all equal, overflow.

---

### 2. Pattern Cheat-Sheet

| Signal in the prompt                            | Likely pattern                |
|-------------------------------------------------|-------------------------------|
| "Sorted array" / "monotonic"                    | Binary search / two pointers  |
| "Contiguous subarray" + running condition       | Sliding window                |
| "K largest / smallest / top-k"                  | Heap                          |
| "Shortest path" in unweighted graph             | BFS                           |
| "Ways / count / min-max"                        | Dynamic programming           |
| "All combinations / permutations / subsets"     | Backtracking                  |
| "Group things by property"                      | Hash map                      |
| "Range sum / range update"                      | Prefix sum / segment tree     |

---

### 3. Common Mistakes to Avoid

- Coding before dry-running the algorithm.
- Confusing subarray / subsequence / subset.
- Forgetting recursion-stack space in the space complexity.
- Off-by-one errors in binary search (\`l <= r\` vs \`l < r\`).
- Using \`==\` on floating-point equality.

---

### 4. Final 48-Hour Plan

- **Day −2:** Redo one problem per pattern (arrays, string, tree, graph, DP).
- **Day −1:** One 90-minute mock in a language you actually use.
- **Night before:** Sleep. Do not learn new algorithms.
- **Morning of:** Warm up with an easy problem; review templates.

---

### 5. Speed Drill (30 minutes)

Try this end-to-end mock:

1. Identify the pattern for each problem statement.
2. Solve 5 easy problems in 10 minutes.
3. Solve 10 mixed problems in 20 minutes.
4. Spend the last 10 minutes on review and correction.
5. Write down your most common mistake types.
6. Revise all templates once without looking.
7. Explain your approach out loud for one problem.
8. Simulate a full timed coding round.

---

### Quick Recap

- Talk through the loop; the interviewer scores your thinking, not just the code.
- Pattern-match with the signal table above.
- The final 48 hours are for revision and rest, not new topics.
`,
    drill: [
      "Explain a problem back to your interviewer before coding.",
      "State brute-force complexity, then propose an optimisation.",
      "Dry-run every algorithm on a size-3 input before submitting.",
      "Cover empty / single-element / duplicate edge cases.",
      "Sleep well the night before — no new algorithms after Day −1.",
      "Do one 90-minute mock in the language you will use in the round.",
    ],
    quiz: [
      {
        q: "\"Find the k largest elements\" strongly suggests…",
        options: ["Binary search", "Min-heap of size k", "Backtracking", "Segment tree"],
        answer: 1,
        explanation: "Maintain a min-heap of size k, popping the smallest as new elements arrive.",
      },
      {
        q: "\"Number of ways to reach the target\" typically maps to…",
        options: ["Greedy", "Dynamic programming", "DFS without memo", "Union-Find"],
        answer: 1,
        explanation: "Counting problems with overlapping sub-answers = DP.",
      },
      {
        q: "During the interview loop you should code…",
        options: [
          "Immediately, to save time",
          "Only after restating the problem, discussing complexity and dry-running",
          "After writing complete tests first",
          "Only after writing pseudocode in full sentences",
        ],
        answer: 1,
        explanation: "Restate → clarify → brute force → optimise → dry-run → code → test.",
      },
      {
        q: "Best plan for the night before a coding interview?",
        options: [
          "Learn a new advanced algorithm",
          "Do 3 hard problems back-to-back",
          "Sleep well and lightly review your templates",
          "Skip preparation entirely",
        ],
        answer: 2,
        explanation: "Rest and review beat cramming — you already have the skills.",
      },
    ],
  },
];
