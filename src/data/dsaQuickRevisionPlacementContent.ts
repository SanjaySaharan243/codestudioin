// DSA Quick Revision — Premium Course Content
// Structured per-module markdown for the premium DSA Quick Revision course.

export interface QRQuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface QRModule {
  id: string;
  number: number;
  title: string;
  emoji: string;
  summary: string;
  content: string; // markdown
  quiz: QRQuizQuestion[];
  drill: string[]; // practice drill checklist items
}

export const dsaQRModules: QRModule[] = [
  {
    id: "qr-m1",
    number: 1,
    title: "Complexity & Foundations Cheatsheet",
    emoji: "⏱️",
    summary:
      "Judge solutions fast, explain time & space in one line, spot recursion and divide-and-conquer instantly.",
    content: `## Module 1 — Complexity & Foundations Cheatsheet

Your fast revision base. Use it to judge whether a solution is acceptable, explain time/space complexity in interviews, and recognize when recursion or divide-and-conquer is being used.

---

### 1. Big-O Cheatsheet

Big-O notation describes how runtime grows as input size \`n\` increases. It compares algorithms by scalability, not exact execution time.

| Complexity  | Meaning            | Example use                     |
|-------------|--------------------|---------------------------------|
| O(1)        | Constant time      | Accessing \`arr[i]\`            |
| O(log n)    | Logarithmic time   | Binary search                   |
| O(n)        | Linear time        | Single pass over array          |
| O(n log n)  | Linearithmic time  | Merge sort                      |
| O(n²)       | Quadratic time     | Nested loops                    |
| O(2ⁿ)       | Exponential time   | Subset generation brute force   |

**Interview point:** Always mention both time and space complexity when comparing solutions.

---

### 2. When O(n log n) beats O(n²)

As \`n\` grows, O(n log n) becomes much better than O(n²), even with larger constants.

| n     | n log₂ n approx. | n²                 |
|-------|------------------|--------------------|
| 10³   | ~10,000          | 1,000,000          |
| 10⁴   | ~140,000         | 100,000,000        |
| 10⁶   | ~20,000,000      | 1,000,000,000,000  |

**Rule of thumb:** For coding rounds, O(n²) is usually too slow for large \`n\`, while O(n log n) is often safe.

---

### 3. Space Complexity

Measures extra memory an algorithm uses as input size grows.

- **Auxiliary space:** extra memory used, excluding input.
- **Total space:** input + auxiliary memory.

Examples:
- In-place array reversal → O(1) auxiliary.
- Recursive DFS → recursion stack space.
- Merge sort → typically O(n) extra space.

**Interview point:** If recursion is used, always account for stack space.

---

### 4. Master Theorem Quick Reference

For recurrences of the form \`T(n) = a·T(n/b) + f(n)\`:

- **Case 1:** if \`f(n)\` is smaller than \`n^log_b(a)\` → \`T(n) = Θ(n^log_b(a))\`
- **Case 2:** if \`f(n)\` matches \`n^log_b(a)\` → \`T(n) = Θ(n^log_b(a) · log n)\`
- **Case 3:** if \`f(n)\` is larger than \`n^log_b(a)\` → \`T(n) = Θ(f(n))\`

Solved examples:
- Merge sort: \`T(n) = 2T(n/2) + O(n)\` → **O(n log n)**
- Binary search: \`T(n) = T(n/2) + O(1)\` → **O(log n)**

**Interview point:** Apply Master Theorem only when the recurrence fits the standard form.

---

### 5. Complexity Quick-Fire Drill

Use these as a 5-minute self-check:

1. Time complexity of array access?
2. Time complexity of binary search?
3. Time complexity of a single loop over \`n\` elements?
4. Time complexity of two nested loops?
5. Space complexity of in-place reversal?
6. Recurrence for merge sort?
7. Master Theorem case when \`f(n) = n log n\` vs \`n^log_b(a)\`?
8. What is auxiliary space?
9. Why is O(n log n) better than O(n²) for large \`n\`?
10. What extra cost does recursion add?

---

### Short Answer Templates

- **Time complexity:** "This algorithm runs in O(n log n) time because it divides input recursively and does linear work per level."
- **Space complexity:** "It uses O(1) auxiliary space because it modifies the array in place."
- **Master Theorem:** "The recurrence matches divide-and-conquer form, so Master Theorem gives the final complexity."

---

### Module 1 Revision Sheet

- Big-O tells how runtime grows with input size.
- Know classes: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ).
- Compare O(n log n) vs O(n²) for large inputs.
- Space complexity includes auxiliary memory and recursion stack.
- Master Theorem is for divide-and-conquer recurrences.
- Be ready to explain complexity in one crisp sentence.`,
    drill: [
      "State the complexity of binary search",
      "State the complexity of merge sort",
      "Explain the difference between auxiliary and total space",
      "Solve T(n) = 2T(n/2) + n",
      "Decide whether O(n²) is acceptable for n = 10⁶",
    ],
    quiz: [
      {
        q: "What is the time complexity of binary search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: 1,
        explanation: "Binary search halves the search space each step.",
      },
      {
        q: "Which case of the Master Theorem applies to merge sort's T(n) = 2T(n/2) + O(n)?",
        options: ["Case 1", "Case 2", "Case 3", "None"],
        answer: 1,
        explanation: "f(n) = O(n) matches n^log_b(a) = n, so Case 2 gives O(n log n).",
      },
      {
        q: "What is the auxiliary space of in-place array reversal?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: 0,
        explanation: "Reversal swaps in place using constant extra memory.",
      },
    ],
  },

  {
    id: "qr-m2",
    number: 2,
    title: "Arrays, Strings & Two Pointers Rapid Review",
    emoji: "🔡",
    summary:
      "Recognize prefix sum, sliding window, two pointers, binary-search variants, and KMP-style tricks at a glance.",
    content: `## Module 2 — Arrays, Strings & Two Pointers Rapid Review

Arrays and strings dominate coding rounds. The goal is fast pattern recognition under time pressure.

---

### 1. Must-Know Array Patterns

**Prefix sum** — repeated range sum queries.
\`\`\`
prefix[r] - prefix[l-1]   // O(1) range sum after O(n) preprocessing
\`\`\`

**Sliding window** — contiguous subarray/substring with a running condition (max sum subarray of size k, longest substring with k distinct chars).

**Two pointers** — sorted arrays, pairs, partitions (pair sum, remove duplicates, palindrome check).

**In-place reversal** — reverse subarray in O(n) / O(1) space.

**Interview point:** "Subarray" = contiguous. "Subset" = usually different logic.

---

### 2. Binary Search Variants

Binary search works whenever the search condition is **monotonic**.

- **Standard:** find exact target in sorted array.
- **Lower bound:** first position where value fits without breaking order.
- **Upper bound:** first position strictly greater than target.
- **Search on answer:** monotonic solution space (min ship capacity, min eating speed).
- **Rotated sorted array:** at least one half is always sorted — pick it.

**Interview point:** Binary search may apply even when data isn't directly sorted.

---

### 3. String Patterns

- **Sliding window for substrings:** longest substring without repeating chars, minimum window substring.
- **KMP idea:** build LPS array → skip repeated comparisons → linear-time matching.
- **Character frequency tracking:** anagrams, permutation checks, all anagram positions.

**Interview point:** For strings, think **frequency map + window boundaries + order matters?**

---

### 4. Key Problems Recap

- **Maximum Subarray** → Kadane's: extend or restart at each index.
- **Trapping Rain Water** → two pointers / prefix-suffix max.
- **3Sum** → sort + fix one + two pointers.
- **Longest Substring Without Repeating Characters** → sliding window + last-seen map.

---

### Code Templates

**Prefix Sum**
\`\`\`python
prefix = [0]*len(arr)
prefix[0] = arr[0]
for i in range(1, len(arr)):
    prefix[i] = prefix[i-1] + arr[i]
# Time: O(n), Space: O(n)
\`\`\`

**Sliding Window (fixed size k)**
\`\`\`python
def max_sum_subarray_k(arr, k):
    window_sum = sum(arr[:k])
    best = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i-k]
        best = max(best, window_sum)
    return best
# Time: O(n), Space: O(1)
\`\`\`

**Two Pointers**
\`\`\`python
def has_pair_sum(arr, target):
    l, r = 0, len(arr)-1
    while l < r:
        s = arr[l] + arr[r]
        if s == target: return True
        elif s < target: l += 1
        else: r -= 1
    return False
# Time: O(n), Space: O(1)
\`\`\`

**Binary Search**
\`\`\`python
def binary_search(arr, target):
    l, r = 0, len(arr)-1
    while l <= r:
        mid = l + (r-l)//2
        if arr[mid] == target: return mid
        elif arr[mid] < target: l = mid+1
        else: r = mid-1
    return -1
# Time: O(log n), Space: O(1)
\`\`\`

---

### Quick Revision Table

| Pattern         | When to use                       | Complexity                   |
|-----------------|-----------------------------------|------------------------------|
| Prefix sum      | Range sum queries                 | O(n) prep, O(1) query        |
| Sliding window  | Contiguous segment conditions     | O(n)                         |
| Two pointers    | Sorted arrays, pair/triplet logic | O(n)                         |
| Binary search   | Sorted or monotonic answer        | O(log n)                     |
| KMP             | String pattern matching           | O(n + m)                     |
| Frequency map   | Anagrams, repeats, window checks  | O(n)                         |`,
    drill: [
      "Find the maximum subarray sum",
      "Find longest substring without repeating characters",
      "Solve pair sum in a sorted array",
      "Explain lower bound vs upper bound",
      "State the time complexity of KMP",
      "Solve 3Sum efficiently",
    ],
    quiz: [
      {
        q: "Which pattern best fits: longest substring with at most k distinct characters?",
        options: ["Two pointers on sorted array", "Sliding window + freq map", "Binary search", "DP"],
        answer: 1,
        explanation: "Contiguous + character constraint → sliding window with a frequency map.",
      },
      {
        q: "What is Kadane's algorithm's time complexity?",
        options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"],
        answer: 1,
        explanation: "A single pass updates 'current best' vs 'restart at i'.",
      },
      {
        q: "3Sum on sorted array uses which core trick?",
        options: ["Hash map only", "Fix one + two pointers", "Binary search only", "Divide & conquer"],
        answer: 1,
        explanation: "After sorting, fix one element and use two pointers on the remaining range.",
      },
    ],
  },

  {
    id: "qr-m3",
    number: 3,
    title: "Linked Lists, Stacks & Queues Rapid Review",
    emoji: "🔗",
    summary:
      "Pointer logic, LIFO/FIFO decisions, monotonic stacks, sliding-window deques, and classic combined designs.",
    content: `## Module 3 — Linked Lists, Stacks & Queues Rapid Review

Pointer logic, recursion-like thinking, and picking the right structure quickly.

---

### 1. Linked List Must-Knows

- **Reverse** — track \`prev, curr, next\`; rewire pointers.
- **Cycle detection** — Floyd's slow/fast pointers.
- **Merge sorted lists** — repeatedly attach the smaller head.
- **Find middle** — slow/fast pointers.

**Interview point:** Most bugs come from losing the \`next\` pointer.

---

### 2. Stack Patterns

- **Monotonic stack** — next greater/smaller, stock span, largest rectangle in histogram.
- **Valid parentheses** — push opening, match on closing.
- **Nearest greater/smaller** → monotonic stack is the tool.

---

### 3. Queue Patterns

- **BFS queue** — level-by-level traversal.
- **Sliding window maximum** — deque of useful candidates only.

**Interview point:** "Maximum in every window" → deque solution.

---

### 4. Key Problems Recap

- **LRU Cache** → hash map + doubly linked list.
- **Min Stack** → helper stack tracking running min.
- **Largest Rectangle in Histogram** → monotonic stack.

---

### Code Templates

**Reverse Linked List**
\`\`\`python
def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    return prev
# Time: O(n), Space: O(1)
\`\`\`

**Cycle Detection**
\`\`\`python
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: return True
    return False
# Time: O(n), Space: O(1)
\`\`\`

**Valid Parentheses**
\`\`\`python
def is_valid(s):
    stack = []
    match = {')':'(', ']':'[', '}':'{'}
    for ch in s:
        if ch in match:
            if not stack or stack.pop() != match[ch]:
                return False
        else:
            stack.append(ch)
    return not stack
# Time: O(n), Space: O(n)
\`\`\`

**BFS with Queue**
\`\`\`python
from collections import deque
def bfs(graph, start):
    q, visited, order = deque([start]), {start}, []
    while q:
        node = q.popleft()
        order.append(node)
        for nei in graph[node]:
            if nei not in visited:
                visited.add(nei); q.append(nei)
    return order
# Time: O(V+E), Space: O(V)
\`\`\`

---

### Quick Revision Table

| Pattern             | Use case                          | Core idea                    |
|---------------------|-----------------------------------|------------------------------|
| Reverse LL          | Pointer manipulation              | Rewire next pointers         |
| Floyd cycle         | Detect loops                      | Slow + fast pointers         |
| Monotonic stack     | Next greater/smaller, histogram   | Maintain ordered stack       |
| BFS queue           | Tree/graph level order            | Process in arrival order     |
| Deque sliding max   | Window maximum                    | Remove useless candidates    |
| LRU Cache           | Cache design                      | Hash map + doubly linked list|`,
    drill: [
      "Reverse a linked list",
      "Detect a cycle in a linked list",
      "Merge two sorted linked lists",
      "Validate parentheses",
      "Find next greater element",
      "Solve sliding window maximum",
      "Design Min Stack",
      "Explain how LRU Cache works",
    ],
    quiz: [
      {
        q: "Which pair detects a cycle in a linked list in O(1) extra space?",
        options: ["Two heaps", "Slow & fast pointers", "Hash set", "Stack"],
        answer: 1,
        explanation: "Floyd's algorithm uses slow (step 1) and fast (step 2) pointers.",
      },
      {
        q: "Which structure best solves 'next greater element'?",
        options: ["Queue", "Heap", "Monotonic stack", "Trie"],
        answer: 2,
        explanation: "A decreasing monotonic stack finds the next greater in O(n).",
      },
      {
        q: "LRU Cache uses which combination?",
        options: ["Array + heap", "Hash map + doubly linked list", "Stack + queue", "Trie + hash"],
        answer: 1,
        explanation: "Hash map for O(1) lookup + doubly linked list for O(1) removal/insertion.",
      },
    ],
  },

  {
    id: "qr-m4",
    number: 4,
    title: "Trees, Heaps & Graphs Rapid Review",
    emoji: "🌲",
    summary:
      "Traversal orders, BST logic, heap top-K, BFS vs DFS, topological sort, and Dijkstra decision-making.",
    content: `## Module 4 — Trees, Heaps & Graphs Rapid Review

Traversal, ordering, priority handling, and graph exploration. Pattern recognition is 80% of the speed.

---

### 1. Tree Traversal Cheatsheet

- **Preorder** (root → L → R) — copy tree, serialize, root-first.
- **Inorder** (L → root → R) — BST gives sorted order.
- **Postorder** (L → R → root) — deletion, expression trees, bottom-up.

Iterative traversal uses an explicit stack — useful when recursion depth is large.

---

### 2. BST Operations Recap

- **Insert / Delete / Validate** with range constraints.
- **K-th smallest** → inorder traversal.
- **LCA** → compare current with both target values.

---

### 3. Heap Quick Reference

- **Min heap / Max heap**
- Insert / Extract top: **O(log n)**; Peek: **O(1)**.
- **Top-K, K closest, running median** → heap.
- **Heap sort** — build heap → extract repeatedly.

---

### 4. Graph Patterns

- **BFS** — shortest path in unweighted graphs, level order.
- **DFS** — cycle detection, components, path exploration.
- **Cycle detection** — parent tracking (undirected) / recursion stack (directed).
- **Topological sort** — DAG dependency ordering.
- **Dijkstra** — shortest path with non-negative weights.

**Interview point:** Identify directed/undirected, weighted/unweighted, DAG/general before picking an algorithm.

---

### 5. Key Problems Recap

- **Level Order Traversal** → BFS + queue.
- **Diameter of Binary Tree** → height + best path per node.
- **Number of Islands** → grid DFS/BFS.
- **Course Schedule** → topological sort / cycle detection.

---

### Code Templates

**Recursive Inorder**
\`\`\`python
def inorder(root):
    if not root: return
    inorder(root.left)
    print(root.val)
    inorder(root.right)
# Time: O(n), Space: O(h)
\`\`\`

**BFS Level Order**
\`\`\`python
from collections import deque
def level_order(root):
    if not root: return []
    q, result = deque([root]), []
    while q:
        node = q.popleft()
        result.append(node.val)
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
    return result
# Time: O(n), Space: O(n)
\`\`\`

**Top-K with Heap**
\`\`\`python
import heapq
def top_k_largest(arr, k):
    heap = []
    for x in arr:
        heapq.heappush(heap, x)
        if len(heap) > k: heapq.heappop(heap)
    return heap
# Time: O(n log k), Space: O(k)
\`\`\`

**DFS on Graph**
\`\`\`python
def dfs(graph, node, visited):
    visited.add(node)
    for nei in graph[node]:
        if nei not in visited:
            dfs(graph, nei, visited)
# Time: O(V+E), Space: O(V)
\`\`\`

---

### Quick Revision Table

| Pattern           | Use case                    | Core idea             |
|-------------------|-----------------------------|-----------------------|
| Preorder          | Root-first                  | root → L → R          |
| Inorder           | BST sorted order            | L → root → R          |
| Postorder         | Bottom-up                   | L → R → root          |
| BFS               | Level order, shortest path  | Queue                 |
| DFS               | Components, cycles          | Recursion / stack     |
| Heap              | Top K, min/max retrieval    | Priority ordering     |
| Topological sort  | DAG dependency ordering     | Kahn's / DFS finish   |
| Dijkstra          | Weighted shortest path      | Greedy + min-heap     |`,
    drill: [
      "Write preorder, inorder, and postorder traversals",
      "Validate a BST",
      "Find the K-th smallest element in a BST",
      "Find the diameter of a binary tree",
      "Solve Number of Islands",
      "Solve Course Schedule",
      "Explain when to use BFS vs DFS",
      "Use a heap to find top K largest values",
    ],
    quiz: [
      {
        q: "Which traversal yields sorted output for a BST?",
        options: ["Preorder", "Inorder", "Postorder", "Level order"],
        answer: 1,
        explanation: "Inorder on a BST visits nodes in ascending order.",
      },
      {
        q: "Best algorithm for shortest path in an unweighted graph?",
        options: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"],
        answer: 1,
        explanation: "BFS explores by depth level — first-touch distance is optimal.",
      },
      {
        q: "Dijkstra requires which edge-weight condition?",
        options: ["Any weights", "Non-negative weights", "Only integer weights", "Only unit weights"],
        answer: 1,
        explanation: "Dijkstra assumes non-negative weights; otherwise, use Bellman-Ford.",
      },
    ],
  },

  {
    id: "qr-m5",
    number: 5,
    title: "Backtracking & Divide-Conquer Rapid Review",
    emoji: "🧩",
    summary:
      "Choose → explore → unchoose. Distinguish subsets, permutations, combinations, and classic divide-and-conquer.",
    content: `## Module 5 — Backtracking & Divide-Conquer Rapid Review

Two recursion-heavy families: exhaustive-but-pruned search, and split-solve-combine.

---

### 1. Backtracking Template

**Choose → Explore → Unchoose.**

Visualize as a **state-space tree** with each level being one decision.

**Interview point:** All combinations / permutations / subsets / valid configurations → backtracking.

---

### 2. Subsets, Permutations, Combinations

- **Subsets** — include or exclude each element (order-irrelevant, no duplicates in path).
- **Permutations** — pick an unused element at each step; order matters.
- **Combinations** — use a start index to avoid revisiting earlier choices.

**Rule:** Subsets → include/exclude; Permutations → order matters; Combinations → order does not matter.

---

### 3. Divide & Conquer Recap

Split → solve recursively → combine.

Classic examples: **Merge sort, Quick sort, Binary search recursion tree.**

---

### 4. Key Problems Recap

- **N-Queens** — try rows, check column/diagonal safety, backtrack.
- **Combination Sum** — pick a number, reduce target, recurse.
- **Word Search** — DFS + backtracking with visited marking.
- **Generate Parentheses** — add \`(\` if allowed; add \`)\` only if valid.

---

### Code Templates

**Backtracking Skeleton**
\`\`\`python
def backtrack(path, choices, result):
    if is_valid(path):
        result.append(path[:])
        return
    for choice in choices:
        path.append(choice)
        if is_promising(path):
            backtrack(path, choices, result)
        path.pop()
\`\`\`

**Subsets**
\`\`\`python
def subsets(nums):
    result, path = [], []
    def dfs(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i+1)
            path.pop()
    dfs(0)
    return result
# Time: O(2^n), Space: O(n)
\`\`\`

**Permutations**
\`\`\`python
def permute(nums):
    result, path, used = [], [], [False]*len(nums)
    def dfs():
        if len(path) == len(nums):
            result.append(path[:]); return
        for i in range(len(nums)):
            if used[i]: continue
            used[i] = True; path.append(nums[i])
            dfs()
            path.pop(); used[i] = False
    dfs()
    return result
# Time: O(n!), Space: O(n)
\`\`\`

**Merge Sort**
\`\`\`python
def merge_sort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr)//2
    left, right = merge_sort(arr[:mid]), merge_sort(arr[mid:])
    return merge(left, right)

def merge(a, b):
    i = j = 0; merged = []
    while i < len(a) and j < len(b):
        if a[i] < b[j]: merged.append(a[i]); i += 1
        else: merged.append(b[j]); j += 1
    merged.extend(a[i:]); merged.extend(b[j:])
    return merged
# Time: O(n log n), Space: O(n)
\`\`\`

---

### Quick Revision Table

| Pattern        | Use case                | Core idea                  |
|----------------|-------------------------|----------------------------|
| Backtracking   | All valid solutions     | choose → explore → unchoose|
| Subsets        | Power set               | include / exclude          |
| Permutations   | Order matters           | use unused elements        |
| Combinations   | Order doesn't matter    | use start index            |
| Merge sort     | Sorting via splitting   | divide & combine           |
| Quick sort     | Partition-based sort    | divide by pivot            |`,
    drill: [
      "Generate all subsets of an array",
      "Generate all permutations of an array",
      "Solve Combination Sum",
      "Solve N-Queens",
      "Solve Word Search",
      "Explain backtracking in one sentence",
      "Explain merge sort using divide and conquer",
      "State the complexity of permutations generation",
    ],
    quiz: [
      {
        q: "Which pattern generates all subsets of size 2^n?",
        options: ["Divide & conquer", "Backtracking include/exclude", "Sliding window", "Two pointers"],
        answer: 1,
        explanation: "Each element is either included or excluded, giving 2^n subsets.",
      },
      {
        q: "What is the time complexity of generating all permutations of n elements?",
        options: ["O(2^n)", "O(n²)", "O(n!)", "O(n log n)"],
        answer: 2,
        explanation: "There are n! permutations, each requiring O(n) time to build.",
      },
      {
        q: "Merge sort follows which paradigm?",
        options: ["Greedy", "Divide & Conquer", "DP", "Backtracking"],
        answer: 1,
        explanation: "Split into halves, sort recursively, then merge.",
      },
    ],
  },

  {
    id: "qr-m6",
    number: 6,
    title: "Dynamic Programming Rapid Review",
    emoji: "🧠",
    summary:
      "Spot DP fast, define state/transition/base, and optimize space with rolling arrays.",
    content: `## Module 6 — Dynamic Programming Rapid Review

Identify DP quickly, define state/transition, and optimize.

---

### 1. When DP Fits

- Asked for **minimum / maximum / count of ways**.
- Choices at each step + brute force repeats work.
- Overlapping subproblems + optimal substructure.

**Interview point:** Recursion feels natural but repeats itself → DP.

---

### 2. 1D DP Quick Patterns

State depends on one dimension.

- **Climbing Stairs** — 1 or 2 steps.
- **Coin Change** — min coins / number of ways.
- **House Robber** — no two adjacent.
- **Jump Game** — reachable end?

---

### 3. 2D DP Quick Patterns

Two indices / two sequences / index + capacity.

- **Longest Common Subsequence**
- **Edit Distance**
- **Unique Paths**
- **0/1 Knapsack**

---

### 4. DP Optimisation

- **Rolling array** — keep only previous row(s).
- **State compression** — store only necessary values (Fibonacci needs only last 2).

**Interview point:** A great DP answer is correct **and** memory-aware.

---

### 5. Key Problems Recap

- **Longest Increasing Subsequence** — DP on previous smaller elements (O(n²)) or patience sorting (O(n log n)).
- **Word Break** — DP over prefixes + dictionary lookup.
- **Partition Equal Subset Sum** — reduce to subset sum equal to total/2.

---

### Code Templates

**Climbing Stairs**
\`\`\`python
def climb_stairs(n):
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n+1):
        a, b = b, a + b
    return b
# Time: O(n), Space: O(1)
\`\`\`

**Coin Change (min coins)**
\`\`\`python
def coin_change(coins, amount):
    dp = [amount+1]*(amount+1); dp[0] = 0
    for x in range(1, amount+1):
        for c in coins:
            if x - c >= 0:
                dp[x] = min(dp[x], dp[x-c] + 1)
    return dp[amount] if dp[amount] != amount+1 else -1
# Time: O(amount · |coins|), Space: O(amount)
\`\`\`

**Longest Common Subsequence**
\`\`\`python
def lcs(a, b):
    n, m = len(a), len(b)
    dp = [[0]*(m+1) for _ in range(n+1)]
    for i in range(1, n+1):
        for j in range(1, m+1):
            if a[i-1] == b[j-1]:
                dp[i][j] = 1 + dp[i-1][j-1]
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[n][m]
# Time: O(nm), Space: O(nm)
\`\`\`

**0/1 Knapsack (space-optimised)**
\`\`\`python
def knapsack(weights, values, capacity):
    dp = [0]*(capacity+1)
    for i in range(len(weights)):
        for w in range(capacity, weights[i]-1, -1):
            dp[w] = max(dp[w], values[i] + dp[w-weights[i]])
    return dp[capacity]
# Time: O(n · capacity), Space: O(capacity)
\`\`\`

---

### Quick Revision Table

| Pattern            | Use case                    | Core idea                     |
|--------------------|-----------------------------|-------------------------------|
| 1D DP              | Stairs, coin change, robber | one-dimension state           |
| 2D DP              | Strings, grids, knapsack    | two-dimension state           |
| Memoization        | Recursive repeats           | cache answers                 |
| Tabulation         | Bottom-up fill              | iterative                     |
| Rolling array      | Memory optimization         | keep recent rows only         |`,
    drill: [
      "Explain when DP should be used",
      "Solve climbing stairs",
      "Solve coin change",
      "Write the recurrence for LCS",
      "Explain 0/1 knapsack state and transition",
      "Describe rolling array optimization",
      "Solve word break",
      "State the time complexity of 2D DP over strings of length n and m",
    ],
    quiz: [
      {
        q: "Which of these signals a DP problem?",
        options: [
          "Sorted input only",
          "Overlapping subproblems + optimal substructure",
          "Cycles in a graph",
          "Fixed-size input",
        ],
        answer: 1,
        explanation: "DP requires reusable subproblems and an optimal-substructure property.",
      },
      {
        q: "Space-optimised 0/1 Knapsack DP loops capacity in which direction?",
        options: ["Ascending", "Descending", "Random", "Only even indices"],
        answer: 1,
        explanation: "Looping capacity descending avoids reusing the same item twice.",
      },
      {
        q: "Best complexity for LCS of two strings length n and m?",
        options: ["O(n + m)", "O(nm)", "O(n log m)", "O(2^n)"],
        answer: 1,
        explanation: "Fill an (n+1)×(m+1) DP table.",
      },
    ],
  },

  {
    id: "qr-m7",
    number: 7,
    title: "Final Exam Strategy & Speed Drills",
    emoji: "🏁",
    summary:
      "Time-boxing, pattern-recognition triggers, avoidable bugs, and a 48-hour revision plan.",
    content: `## Module 7 — Final Exam Strategy & Speed Drills

Execution under pressure. Maximize score by improving speed, accuracy, and problem selection.

---

### 1. Problem-Solving in 30 Minutes

Suggested split:
- **First 5 min** — read all problems, mark easy wins.
- **Next 10–12 min** — fully solve the easiest.
- **Next 10–12 min** — attack the medium with a clear approach.
- **Last minutes** — clean up + edge cases.

**Interview point:** Don't burn all time on one hard problem.

---

### 2. Pattern Recognition Quick Reference

| Phrase in problem                | Likely pattern             |
|----------------------------------|----------------------------|
| "subarray" / "substring"         | Sliding window / prefix sum|
| "sorted array" / "pair"          | Two pointers / binary search|
| "next greater / smaller"         | Monotonic stack            |
| "level order" / "shortest unweighted" | BFS                   |
| "all combinations / permutations"| Backtracking               |
| "min / max ways" (overlapping)   | DP                         |
| "dependency ordering"            | Topological sort           |
| "top K"                          | Heap                       |

---

### 3. Common Mistakes Under Pressure

- **Off-by-one** at loop boundaries and subarray ranges.
- **Missing edge cases** — empty input, single element, all-same values, negatives, duplicates.
- **Integer overflow / precision.**
- **Wrong base case in recursion.**
- **Incorrect complexity estimate.**

**Interview point:** Most lost marks are boundary mistakes, not logic errors.

---

### 4. What to Do When Stuck

1. Write the brute-force idea first.
2. Look for repeated work.
3. Identify structure: array / tree / graph / DP.
4. Reduce to a known pattern.
5. Test with a tiny example.
6. If needed, move on and come back.

**A clear partial solution > a blank screen.**

---

### 5. Last 48 Hours Checklist

**Review:**
- Complexity basics
- Arrays & strings patterns
- Linked list / stack templates
- Tree traversals + BFS/DFS
- Backtracking templates
- DP state/transition patterns
- Graph basics + topological sort

**Skip:** obscure edge cases, rare proofs, unfamiliar hard problems.

**Mental prep:** sleep, short timed sets, revise patterns, keep templates ready.

---

### 6. Full Timed Set Drill

**20 problems in 40 minutes.** ~2 min per problem to classify, then solve easies first.

Purpose: build recognition speed, reduce fear, train yourself to move on.

---

### Final Strategy Framework

1. **Recognize** the pattern.
2. **Choose** the simplest correct approach.
3. **Check** complexity.
4. **Test** with a small example before submitting.

---

### Quick Revision Table

| Situation           | Best action                              |
|---------------------|------------------------------------------|
| Easy problem        | Solve immediately                        |
| Medium problem      | Write approach, then code carefully      |
| Hard problem        | Reduce to a known pattern                |
| Stuck too long      | Switch, return later                     |
| Time left at end    | Test edge cases and clean code           |`,
    drill: [
      "Identify the pattern for each of 10 sample problem statements",
      "Solve 5 easy problems in 10 minutes",
      "Solve 10 mixed problems in 20 minutes",
      "Spend 10 minutes on review and correction",
      "Write down your most common mistake types",
      "Revise all templates once without looking",
      "Explain your approach out loud for one problem",
      "Simulate a full timed coding round",
    ],
    quiz: [
      {
        q: "Best first step in a 30-minute coding round?",
        options: [
          "Solve the hardest first",
          "Read all problems and mark easy wins",
          "Skip reading and start coding",
          "Only solve two problems",
        ],
        answer: 1,
        explanation: "Scan first so easy points are never missed.",
      },
      {
        q: "Which trigger phrase suggests topological sort?",
        options: [
          "Contiguous subarray",
          "Dependency ordering",
          "Top K largest",
          "Shortest unweighted path",
        ],
        answer: 1,
        explanation: "Course-schedule-style dependency ordering → topological sort.",
      },
      {
        q: "When completely stuck, what should you write first?",
        options: [
          "The optimized solution",
          "The brute-force idea",
          "Nothing — think silently",
          "The final answer",
        ],
        answer: 1,
        explanation: "Brute force reveals repeated work and unlocks optimizations.",
      },
    ],
  },
];
