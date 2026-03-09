// @ts-nocheck
interface RawQuizQuestion { q: string; options: string[]; answer: number; explanation: string; }
interface RawTopic { id: string; title: string; difficulty: "Easy" | "Medium" | "Hard"; readTime: number; content: string; resources: { label: string; url: string; type: "video" | "article" | "practice" }[]; quiz: RawQuizQuestion[]; }
interface RawModule { id: string; title: string; emoji: string; topics: RawTopic[]; }

export const rawDsaQRModules: RawModule[] = [
  // ============================
  // MODULE 1: TIME & SPACE COMPLEXITY RAPID RECALL
  // ============================
  {
    id: "qr1", title: "Time & Space Complexity Rapid Recall", emoji: "⏱️",
    topics: [
      {
        id: "qr1_1", title: "Big-O Cheat Sheet", difficulty: "Easy", readTime: 6,
        content: `## Big-O Notation at a Glance

The **Big-O notation** describes the upper bound of an algorithm's growth rate. Here's your quick-reference card:

### Complexity Hierarchy (Best → Worst)

\`\`\`
O(1)       → Constant      → Array access, hash lookup
O(log n)   → Logarithmic   → Binary search, balanced BST lookup
O(n)       → Linear        → Single loop, linear search
O(n log n) → Linearithmic  → Merge sort, heap sort, quicksort avg
O(n²)      → Quadratic     → Nested loops, bubble sort
O(2ⁿ)      → Exponential   → Recursive subsets, brute-force TSP
O(n!)      → Factorial     → Permutations, brute-force
\`\`\`

### Quick Decision Table

| n ≤        | Max Complexity | Example                    |
|------------|---------------|----------------------------|
| 10         | O(n!)         | Permutations OK            |
| 20-25      | O(2ⁿ)         | Bitmask DP OK              |
| 100        | O(n³)         | 3 nested loops OK          |
| 1,000      | O(n²)         | 2 nested loops OK          |
| 100,000    | O(n log n)    | Sorting-based approach     |
| 10,000,000 | O(n)          | Single pass only           |

### Key Rules

- **Drop constants**: O(3n) → O(n)
- **Drop lower order terms**: O(n² + n) → O(n²)
- **Different inputs**: O(a + b) not O(n) if two arrays
- **Multiplication rule**: Nested operations multiply — O(n) inside O(m) = O(n·m)

\`\`\`java
// O(1) — constant
int x = arr[0];

// O(log n) — binary search
while (lo <= hi) { int mid = (lo+hi)/2; ... }

// O(n) — single loop
for (int i = 0; i < n; i++) { ... }

// O(n log n) — sort
Arrays.sort(arr);

// O(n²) — nested loops
for (int i = 0; i < n; i++)
  for (int j = 0; j < n; j++) { ... }
\`\`\`

### Cheatsheet Box

- **Space**: O(1) = in-place, O(n) = extra array, O(n²) = matrix
- **Amortized**: ArrayList add is O(1) amortized despite occasional O(n) resize
- **Log bases don't matter** in Big-O: O(log₂n) = O(log₁₀n) = O(ln n)`,
        resources: [
          { label: "Big-O Cheat Sheet Visual", url: "https://www.bigocheatsheet.com", type: "article" },
          { label: "Complexity Analysis - NeetCode", url: "https://youtube.com", type: "video" },
          { label: "Practice: Analyse 15 Snippets", url: "https://leetcode.com", type: "practice" },
        ],
        quiz: [
          { q: "What is the time complexity of accessing an element by index in an array?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: 0, explanation: "Array access by index is O(1) — direct memory address calculation." },
          { q: "O(n² + 3n + 1000) simplifies to?", options: ["O(n² + 3n)", "O(n²)", "O(n)", "O(1000)"], answer: 1, explanation: "Drop lower order terms and constants. The dominant term is n²." },
          { q: "If n ≤ 10⁵, what's the maximum acceptable complexity?", options: ["O(n²)", "O(n log n)", "O(n³)", "O(2ⁿ)"], answer: 1, explanation: "For n = 10⁵, O(n log n) ≈ 1.7 million operations, which fits in time limits. O(n²) = 10¹⁰, too slow." },
        ],
      },
      {
        id: "qr1_2", title: "Common Complexity Patterns", difficulty: "Easy", readTime: 7,
        content: `## Common Complexity Patterns

Recognizing patterns in code helps you instantly determine complexity without deep analysis.

### Pattern 1: Simple Loop → O(n)

\`\`\`java
for (int i = 0; i < n; i++) {
    // O(1) work
}
// Total: O(n)
\`\`\`

### Pattern 2: Nested Loops → O(n²)

\`\`\`java
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        // O(1) work
// Total: O(n²)
\`\`\`

### Pattern 3: Loop with Halving → O(log n)

\`\`\`java
while (n > 0) {
    n = n / 2;  // or n >>= 1
}
// Total: O(log n)
\`\`\`

### Pattern 4: Outer × Inner with Different Bounds

\`\`\`java
for (int i = 0; i < n; i++)      // n times
    for (int j = 0; j < m; j++)  // m times
        // O(1) work
// Total: O(n × m) — NOT O(n²) unless n == m
\`\`\`

### Pattern 5: Loop Running to i

\`\`\`java
for (int i = 0; i < n; i++)
    for (int j = 0; j < i; j++)
        // work
// Total: 0 + 1 + 2 + ... + (n-1) = n(n-1)/2 = O(n²)
\`\`\`

### Pattern 6: Divide and Conquer

\`\`\`java
void solve(int[] arr, int lo, int hi) {
    if (lo >= hi) return;
    int mid = (lo + hi) / 2;
    solve(arr, lo, mid);      // T(n/2)
    solve(arr, mid+1, hi);    // T(n/2)
    merge(arr, lo, mid, hi);  // O(n)
}
// T(n) = 2T(n/2) + O(n) → O(n log n)
\`\`\`

### Pattern 7: Two Pointer → O(n)

\`\`\`java
int left = 0, right = n - 1;
while (left < right) {
    // Each pointer moves at most n steps total
    left++;  // or right--;
}
// Total: O(n)
\`\`\`

### Quick Identification Table

| Code Pattern | Complexity |
|---|---|
| Single for loop | O(n) |
| Two nested for loops | O(n²) |
| While dividing by 2 | O(log n) |
| Sort + scan | O(n log n) |
| Two pointers | O(n) |
| BFS/DFS on graph | O(V + E) |
| Subset generation | O(2ⁿ) |`,
        resources: [
          { label: "Complexity Patterns — Video Guide", url: "https://youtube.com", type: "video" },
          { label: "Time Complexity Practice", url: "https://leetcode.com", type: "practice" },
        ],
        quiz: [
          { q: "What is the complexity of a loop where i starts at n and halves each iteration?", options: ["O(n)", "O(log n)", "O(n²)", "O(√n)"], answer: 1, explanation: "Halving n each step means log₂(n) iterations → O(log n)." },
          { q: "Two nested loops, outer runs n times, inner runs to i. Complexity?", options: ["O(n)", "O(n log n)", "O(n²)", "O(n³)"], answer: 2, explanation: "Sum 0+1+2+...+(n-1) = n(n-1)/2 = O(n²)." },
        ],
      },
      {
        id: "qr1_3", title: "Recursion Complexity Tricks", difficulty: "Medium", readTime: 6,
        content: `## Recursion Complexity Tricks

### Tree Recursion vs Linear Recursion

**Linear recursion** makes ONE recursive call → O(n) calls total.
\`\`\`java
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);  // 1 call → O(n) total
}
\`\`\`

**Tree recursion** makes TWO+ recursive calls → exponential.
\`\`\`java
int fib(int n) {
    if (n <= 1) return n;
    return fib(n-1) + fib(n-2);  // 2 calls → O(2ⁿ) total
}
\`\`\`

### Master Theorem Quick Reference

For recurrences of the form **T(n) = aT(n/b) + O(nᵈ)**:

\`\`\`
If d > log_b(a) → T(n) = O(nᵈ)
If d = log_b(a) → T(n) = O(nᵈ · log n)
If d < log_b(a) → T(n) = O(n^(log_b(a)))
\`\`\`

### Common Recurrences

| Recurrence | Result | Example |
|---|---|---|
| T(n) = T(n-1) + O(1) | O(n) | Linear search |
| T(n) = T(n-1) + O(n) | O(n²) | Selection sort |
| T(n) = 2T(n/2) + O(n) | O(n log n) | Merge sort |
| T(n) = T(n/2) + O(1) | O(log n) | Binary search |
| T(n) = 2T(n-1) + O(1) | O(2ⁿ) | Fibonacci naive |

### Space Complexity of Recursion

- Call stack depth = space used
- Linear recursion: O(n) stack space
- Binary recursion: O(n) stack space (depth of tree, not total nodes)
- Tail recursion: O(1) if compiler optimizes`,
        resources: [
          { label: "Recursion Complexity — Abdul Bari", url: "https://youtube.com", type: "video" },
          { label: "Master Theorem Guide", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "What is the time complexity of naive recursive Fibonacci?", options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n log n)"], answer: 2, explanation: "Each call branches into 2 calls, creating 2ⁿ total calls." },
          { q: "T(n) = 2T(n/2) + O(n) solves to?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], answer: 1, explanation: "By Master Theorem: a=2, b=2, d=1 → d = log₂(2) = 1 → O(n log n)." },
        ],
      },
      {
        id: "qr1_4", title: "Logarithmic Patterns", difficulty: "Medium", readTime: 5,
        content: `## Logarithmic Patterns

### When Does O(log n) Appear?

Log n appears when the **problem size is halved** at each step:

- **Binary Search**: Halving the search space
- **Balanced BST**: Each level halves candidates
- **Exponentiation by squaring**: x^n in O(log n)
- **Segment Tree queries**: O(log n) per query

### Binary Exponentiation

\`\`\`java
long power(long base, long exp, long mod) {
    long result = 1;
    base %= mod;
    while (exp > 0) {
        if ((exp & 1) == 1) result = result * base % mod;
        exp >>= 1;           // halve exponent
        base = base * base % mod;
    }
    return result;
}
// O(log n) — halving exp each iteration
\`\`\`

### Why Balanced Trees Give O(log n)

A balanced BST with n nodes has height ≈ log₂(n). Each comparison eliminates half the tree:
- n = 1,000 → ~10 comparisons
- n = 1,000,000 → ~20 comparisons
- n = 1,000,000,000 → ~30 comparisons

### O(n log n) Comes From

- **Sorting** (merge sort, heap sort): O(n) work at each of O(log n) levels
- **Divide and conquer**: Split into halves + merge
- **Binary search on each element**: n elements × O(log n) per search`,
        resources: [
          { label: "Logarithms in CS — Video", url: "https://youtube.com", type: "video" },
          { label: "Binary Exponentiation", url: "https://cp-algorithms.com", type: "article" },
        ],
        quiz: [
          { q: "How many times can you halve 1,000,000 before reaching 1?", options: ["~10", "~20", "~100", "~1000"], answer: 1, explanation: "log₂(1,000,000) ≈ 20. Each halving reduces by 2x." },
          { q: "Binary exponentiation computes x^n in what time?", options: ["O(n)", "O(√n)", "O(log n)", "O(1)"], answer: 2, explanation: "By squaring the base and halving the exponent, it takes O(log n) multiplications." },
        ],
      },
      {
        id: "qr1_5", title: "Sorting Complexity Comparison", difficulty: "Easy", readTime: 5,
        content: `## Sorting Algorithms Comparison Table

### Complete Comparison

\`\`\`
Algorithm        | Best    | Average  | Worst    | Space | Stable?
-----------------+---------+----------+----------+-------+--------
Bubble Sort      | O(n)    | O(n²)    | O(n²)    | O(1)  | Yes
Selection Sort   | O(n²)   | O(n²)    | O(n²)    | O(1)  | No
Insertion Sort   | O(n)    | O(n²)    | O(n²)    | O(1)  | Yes
Merge Sort       | O(nlogn)| O(nlogn) | O(nlogn) | O(n)  | Yes
Quick Sort       | O(nlogn)| O(nlogn) | O(n²)    | O(logn)| No
Heap Sort        | O(nlogn)| O(nlogn) | O(nlogn) | O(1)  | No
Counting Sort    | O(n+k)  | O(n+k)   | O(n+k)   | O(k)  | Yes
Radix Sort       | O(nk)   | O(nk)    | O(nk)    | O(n+k)| Yes
\`\`\`

### When to Use Which

- **Nearly sorted data** → Insertion Sort O(n) best case
- **General purpose** → Merge Sort (guaranteed O(n log n), stable)
- **In-place needed** → Quick Sort (O(log n) space, fast in practice)
- **Small integers** → Counting Sort (linear time!)
- **Linked list** → Merge Sort (no random access needed)
- **K-th element only** → Quick Select O(n) average

### Key Interview Facts

1. **No comparison-based sort** can beat O(n log n) in the worst case
2. **Counting/Radix** break this barrier by not comparing elements
3. **Java Arrays.sort()** uses dual-pivot quicksort for primitives, TimSort for objects
4. **Python sorted()** uses TimSort — hybrid of merge + insertion sort`,
        resources: [
          { label: "Sorting Visualizations", url: "https://visualgo.net/en/sorting", type: "article" },
          { label: "Sorting Algorithms Explained", url: "https://youtube.com", type: "video" },
        ],
        quiz: [
          { q: "Which sort is best for nearly-sorted data?", options: ["Quick Sort", "Insertion Sort", "Merge Sort", "Heap Sort"], answer: 1, explanation: "Insertion sort is O(n) on nearly sorted data due to its adaptive nature." },
          { q: "Which sorting algorithm is NOT stable?", options: ["Merge Sort", "Bubble Sort", "Quick Sort", "Insertion Sort"], answer: 2, explanation: "Quick Sort is not stable — equal elements may be reordered during partitioning." },
        ],
      },
      {
        id: "qr1_6", title: "Amortized Analysis Quick Notes", difficulty: "Hard", readTime: 5,
        content: `## Amortized Analysis Quick Notes

**Amortized analysis** gives the average cost per operation over a sequence of operations, even if some individual operations are expensive.

### Dynamic Array (ArrayList) Resizing

\`\`\`
Insert 1: cost 1  (size 1 → capacity 1)
Insert 2: cost 2  (copy 1 + insert 1, capacity doubles to 2)
Insert 3: cost 3  (copy 2 + insert 1, capacity doubles to 4)
Insert 4: cost 1  (space available)
Insert 5: cost 5  (copy 4 + insert 1, capacity doubles to 8)
...
\`\`\`

Total cost for n inserts: n + 1 + 2 + 4 + ... + n ≈ **3n**
Amortized cost per insert: **O(1)**

### Stack with MultiPop

- Push: O(1)
- Pop: O(1)
- MultiPop(k): O(min(k, stack_size))

For n operations: each element is pushed at most once and popped at most once → total work = O(n) → **amortized O(1)** per operation.

### Key Takeaway

If expensive operations happen rarely enough, the **average** per-operation cost stays low. This is NOT the same as average-case analysis (which assumes random inputs). Amortized analysis holds for **any** sequence of operations.`,
        resources: [
          { label: "Amortized Analysis — MIT OCW", url: "https://youtube.com", type: "video" },
          { label: "Amortized Analysis Guide", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "What is the amortized cost of inserting into a dynamic array?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2, explanation: "Although occasional resizing costs O(n), the amortized cost per insertion is O(1)." },
          { q: "Amortized analysis is the same as average-case analysis.", options: ["True", "False", "Only for arrays", "Only for trees"], answer: 1, explanation: "False. Amortized analysis guarantees cost over ANY sequence, while average-case assumes random input." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 2: ARRAY PATTERN REVISION
  // ============================
  {
    id: "qr2", title: "Array Pattern Revision", emoji: "📊",
    topics: [
      {
        id: "qr2_1", title: "Two Pointer Pattern", difficulty: "Easy", readTime: 7,
        content: `## Two Pointer Pattern

The two pointer technique uses two indices that move towards each other or in the same direction to solve problems in **O(n)** time.

### Variant 1: Opposite Ends

Used when the array is **sorted** and you need to find pairs.

\`\`\`java
// Two Sum on sorted array
int left = 0, right = n - 1;
while (left < right) {
    int sum = arr[left] + arr[right];
    if (sum == target) return new int[]{left, right};
    else if (sum < target) left++;
    else right--;
}
// O(n) time, O(1) space
\`\`\`

**Use cases**: Two Sum (sorted), Container With Most Water, 3Sum, Trapping Rain Water.

### Variant 2: Same Direction (Fast & Slow)

Used for removing duplicates, partitioning, or finding middle.

\`\`\`java
// Remove duplicates from sorted array
int slow = 0;
for (int fast = 1; fast < n; fast++) {
    if (arr[fast] != arr[slow]) {
        slow++;
        arr[slow] = arr[fast];
    }
}
return slow + 1; // new length
\`\`\`

**Use cases**: Remove Duplicates, Move Zeroes, Sort Colors, Partition.

### Pattern Recognition

- "Find a pair with sum X" → Two pointers (sort first if unsorted)
- "Remove duplicates in-place" → Slow/fast pointer
- "Partition array" → Two pointers from same end
- "Maximum area/water" → Opposite ends, shrink the smaller side`,
        resources: [
          { label: "Two Pointer Pattern — NeetCode", url: "https://youtube.com", type: "video" },
          { label: "Two Sum II - LeetCode", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", type: "practice" },
          { label: "Container With Most Water", url: "https://leetcode.com/problems/container-with-most-water/", type: "practice" },
        ],
        quiz: [
          { q: "Two pointer on sorted array for pair sum runs in?", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], answer: 2, explanation: "Each pointer moves at most n times total → O(n)." },
          { q: "Which variant is used for 'Remove Duplicates from Sorted Array'?", options: ["Opposite ends", "Same direction (slow/fast)", "Binary search", "Sliding window"], answer: 1, explanation: "Slow pointer marks the write position, fast pointer scans ahead." },
        ],
      },
      {
        id: "qr2_2", title: "Sliding Window Pattern", difficulty: "Medium", readTime: 7,
        content: `## Sliding Window Pattern

Sliding window maintains a **contiguous subarray/substring** and expands or contracts it to find optimal answers.

### Fixed Size Window

\`\`\`java
// Maximum sum of subarray of size k
int maxSum = 0, windowSum = 0;
for (int i = 0; i < n; i++) {
    windowSum += arr[i];
    if (i >= k) windowSum -= arr[i - k]; // remove leftmost
    if (i >= k - 1) maxSum = Math.max(maxSum, windowSum);
}
\`\`\`

### Variable Size Window

\`\`\`java
// Smallest subarray with sum ≥ target
int left = 0, sum = 0, minLen = Integer.MAX_VALUE;
for (int right = 0; right < n; right++) {
    sum += arr[right];
    while (sum >= target) {
        minLen = Math.min(minLen, right - left + 1);
        sum -= arr[left++];  // shrink from left
    }
}
\`\`\`

### Template

\`\`\`
1. Initialize left = 0, variables for window state
2. Expand right pointer
3. Update window state
4. While window is invalid → shrink from left
5. Update answer
\`\`\`

### Pattern Recognition

- "Maximum/minimum subarray of size k" → Fixed window
- "Smallest subarray with condition" → Variable window (shrink left)
- "Longest substring without repeating" → Variable window + hash set
- "At most K distinct characters" → Variable window + hash map`,
        resources: [
          { label: "Sliding Window — Striver", url: "https://youtube.com", type: "video" },
          { label: "Minimum Size Subarray Sum", url: "https://leetcode.com/problems/minimum-size-subarray-sum/", type: "practice" },
          { label: "Longest Substring Without Repeating", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", type: "practice" },
        ],
        quiz: [
          { q: "What is the time complexity of the sliding window approach?", options: ["O(n²)", "O(n)", "O(n log n)", "O(n³)"], answer: 1, explanation: "Each element is added and removed from the window at most once → O(n)." },
          { q: "For 'Longest Substring Without Repeating Characters', which window type?", options: ["Fixed size", "Variable size", "Both", "Neither"], answer: 1, explanation: "Variable size — expand right, shrink left when a duplicate is found." },
        ],
      },
      {
        id: "qr2_3", title: "Prefix Sum & Kadane's Algorithm", difficulty: "Medium", readTime: 7,
        content: `## Prefix Sum Pattern

### Prefix Sum Array

Build a cumulative sum array for **O(1) range sum queries**:

\`\`\`java
int[] prefix = new int[n + 1];
for (int i = 0; i < n; i++)
    prefix[i + 1] = prefix[i] + arr[i];

// Sum of arr[l..r] = prefix[r+1] - prefix[l]
\`\`\`

### Difference Array (Range Updates)

For multiple range updates, use a difference array:
\`\`\`java
// Add val to all elements in [l, r]
diff[l] += val;
diff[r + 1] -= val;
// Reconstruct with prefix sum
\`\`\`

---

## Kadane's Algorithm

**Maximum Subarray Sum** in O(n):

\`\`\`java
int maxSum = arr[0], current = arr[0];
for (int i = 1; i < n; i++) {
    current = Math.max(arr[i], current + arr[i]);
    maxSum = Math.max(maxSum, current);
}
return maxSum;
\`\`\`

### Intuition

At each element, decide: **extend the current subarray** or **start fresh**. If current sum goes negative, starting fresh is better.

### Variations

- **Minimum subarray sum**: Flip signs, run Kadane's
- **Maximum circular subarray**: max(Kadane's, totalSum - minSubarraySum)
- **Maximum product subarray**: Track both max AND min (negatives flip)

\`\`\`java
// Maximum Product Subarray
int maxProd = arr[0], curMax = arr[0], curMin = arr[0];
for (int i = 1; i < n; i++) {
    if (arr[i] < 0) { int tmp = curMax; curMax = curMin; curMin = tmp; }
    curMax = Math.max(arr[i], curMax * arr[i]);
    curMin = Math.min(arr[i], curMin * arr[i]);
    maxProd = Math.max(maxProd, curMax);
}
\`\`\``,
        resources: [
          { label: "Kadane's Algorithm — Striver", url: "https://youtube.com", type: "video" },
          { label: "Maximum Subarray - LeetCode", url: "https://leetcode.com/problems/maximum-subarray/", type: "practice" },
          { label: "Prefix Sum Technique", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "Kadane's algorithm finds maximum subarray sum in?", options: ["O(n²)", "O(n)", "O(n log n)", "O(1)"], answer: 1, explanation: "Single pass through the array, maintaining running sum → O(n)." },
          { q: "Prefix sum allows range sum queries in?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2, explanation: "After O(n) preprocessing, each range sum query is O(1): prefix[r+1] - prefix[l]." },
        ],
      },
      {
        id: "qr2_4", title: "Dutch National Flag & Majority Element", difficulty: "Medium", readTime: 6,
        content: `## Dutch National Flag Problem

Sort an array of 0s, 1s, and 2s in **O(n) time, O(1) space** using three pointers:

\`\`\`java
int lo = 0, mid = 0, hi = n - 1;
while (mid <= hi) {
    if (arr[mid] == 0) { swap(arr, lo++, mid++); }
    else if (arr[mid] == 1) { mid++; }
    else { swap(arr, mid, hi--); }
}
\`\`\`

### Key Insight
- Everything before \`lo\` is 0
- Everything between \`lo\` and \`mid\` is 1
- Everything after \`hi\` is 2
- Between \`mid\` and \`hi\` is unexplored

---

## Boyer-Moore Voting Algorithm

Find the **majority element** (appears > n/2 times) in O(n) time, O(1) space:

\`\`\`java
int candidate = arr[0], count = 1;
for (int i = 1; i < n; i++) {
    if (count == 0) { candidate = arr[i]; count = 1; }
    else if (arr[i] == candidate) count++;
    else count--;
}
return candidate; // verify with second pass if not guaranteed
\`\`\`

### Why It Works

The majority element has > n/2 occurrences. Every time we "cancel" a majority element with a non-majority, there are still more majority elements remaining.

### Extension: Majority Element II (> n/3)

Use **two candidates** with two counters — at most 2 elements can appear > n/3 times.`,
        resources: [
          { label: "Sort Colors - LeetCode", url: "https://leetcode.com/problems/sort-colors/", type: "practice" },
          { label: "Majority Element - LeetCode", url: "https://leetcode.com/problems/majority-element/", type: "practice" },
          { label: "Boyer-Moore Voting", url: "https://youtube.com", type: "video" },
        ],
        quiz: [
          { q: "Dutch National Flag sorts 0s, 1s, 2s in what time?", options: ["O(n log n)", "O(n²)", "O(n)", "O(1)"], answer: 2, explanation: "Single pass with three pointers → O(n) time, O(1) space." },
          { q: "Boyer-Moore Voting Algorithm uses how much extra space?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2, explanation: "Only needs a candidate variable and a counter → O(1) space." },
        ],
      },
      {
        id: "qr2_5", title: "Subarray & Interval Patterns", difficulty: "Medium", readTime: 6,
        content: `## Subarray Sum Patterns

### Count Subarrays with Sum = K

\`\`\`java
// Prefix sum + HashMap approach — O(n)
Map<Integer, Integer> map = new HashMap<>();
map.put(0, 1);
int sum = 0, count = 0;
for (int x : arr) {
    sum += x;
    count += map.getOrDefault(sum - k, 0);
    map.merge(sum, 1, Integer::sum);
}
return count;
\`\`\`

### Why This Works

If \`prefix[j] - prefix[i] = k\`, then subarray \`[i+1..j]\` sums to k. We count how many previous prefix sums equal \`current - k\`.

---

## Interval Merge Pattern

### Merge Overlapping Intervals

\`\`\`java
Arrays.sort(intervals, (a, b) -> a[0] - b[0]); // sort by start
List<int[]> merged = new ArrayList<>();
for (int[] interval : intervals) {
    if (merged.isEmpty() || merged.get(merged.size()-1)[1] < interval[0]) {
        merged.add(interval);
    } else {
        merged.get(merged.size()-1)[1] = 
            Math.max(merged.get(merged.size()-1)[1], interval[1]);
    }
}
\`\`\`

### Interval Pattern Recognition

- "Merge overlapping intervals" → Sort by start, merge adjacent
- "Insert interval" → Find position, merge overlaps
- "Meeting rooms" → Sort by start, check overlaps
- "Minimum meeting rooms" → Min heap on end times`,
        resources: [
          { label: "Subarray Sum Equals K", url: "https://leetcode.com/problems/subarray-sum-equals-k/", type: "practice" },
          { label: "Merge Intervals", url: "https://leetcode.com/problems/merge-intervals/", type: "practice" },
          { label: "Interval Problems Guide", url: "https://youtube.com", type: "video" },
        ],
        quiz: [
          { q: "Count subarrays with sum K uses what technique?", options: ["Two pointers", "Sliding window", "Prefix sum + HashMap", "Binary search"], answer: 2, explanation: "Prefix sum with hash map counts how many previous sums equal current - k." },
          { q: "The first step in merging intervals is?", options: ["Remove duplicates", "Sort by start time", "Sort by end time", "Binary search"], answer: 1, explanation: "Sort by start time so overlapping intervals are adjacent." },
        ],
      },
      {
        id: "qr2_6", title: "Binary Search on Array & Top 20 Problems", difficulty: "Medium", readTime: 6,
        content: `## Binary Search on Array

### Search in Rotated Sorted Array

\`\`\`java
int left = 0, right = n - 1;
while (left <= right) {
    int mid = left + (right - left) / 2;
    if (arr[mid] == target) return mid;
    
    if (arr[left] <= arr[mid]) { // left half sorted
        if (arr[left] <= target && target < arr[mid]) right = mid - 1;
        else left = mid + 1;
    } else { // right half sorted
        if (arr[mid] < target && target <= arr[right]) left = mid + 1;
        else right = mid - 1;
    }
}
\`\`\`

### Find Peak Element

\`\`\`java
int left = 0, right = n - 1;
while (left < right) {
    int mid = left + (right - left) / 2;
    if (arr[mid] < arr[mid + 1]) left = mid + 1;
    else right = mid;
}
return left;
\`\`\`

---

## Top 20 Most Asked Array Problems

| # | Problem | Pattern | Difficulty |
|---|---------|---------|------------|
| 1 | Two Sum | HashMap | Easy |
| 2 | Best Time Buy/Sell Stock | Kadane's variant | Easy |
| 3 | Container With Most Water | Two Pointer | Medium |
| 4 | 3Sum | Sort + Two Pointer | Medium |
| 5 | Maximum Subarray | Kadane's | Medium |
| 6 | Product of Array Except Self | Prefix/Suffix | Medium |
| 7 | Maximum Product Subarray | DP | Medium |
| 8 | Search in Rotated Array | Binary Search | Medium |
| 9 | Find Min in Rotated Array | Binary Search | Medium |
| 10 | Merge Intervals | Sort + Merge | Medium |
| 11 | Sort Colors | Dutch National Flag | Medium |
| 12 | Next Permutation | Two Pointer | Medium |
| 13 | Trapping Rain Water | Two Pointer / Stack | Hard |
| 14 | Subarray Sum Equals K | Prefix Sum | Medium |
| 15 | Majority Element | Boyer-Moore | Easy |
| 16 | Rotate Array | Reverse trick | Medium |
| 17 | Move Zeroes | Two Pointer | Easy |
| 18 | Minimum Size Subarray Sum | Sliding Window | Medium |
| 19 | 4Sum | Sort + Two Pointer | Medium |
| 20 | First Missing Positive | Index marking | Hard |`,
        resources: [
          { label: "Search in Rotated Array", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", type: "practice" },
          { label: "Find Peak Element", url: "https://leetcode.com/problems/find-peak-element/", type: "practice" },
          { label: "Array Patterns — NeetCode", url: "https://youtube.com", type: "video" },
        ],
        quiz: [
          { q: "In 'Search in Rotated Array', what's the key first step at each iteration?", options: ["Find the pivot", "Identify which half is sorted", "Sort the array", "Use two pointers"], answer: 1, explanation: "Compare arr[left] with arr[mid] to determine which half is sorted." },
          { q: "Find Peak Element works on unsorted arrays because?", options: ["It uses linear scan", "Any direction going up leads to a peak", "It sorts first", "Uses hash map"], answer: 1, explanation: "If arr[mid] < arr[mid+1], a peak must exist to the right (or at the boundary)." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 3: STRING PATTERN REVISION
  // ============================
  {
    id: "qr3", title: "String Pattern Revision", emoji: "✏️",
    topics: [
      {
        id: "qr3_1", title: "Anagram & Palindrome Patterns", difficulty: "Easy", readTime: 6,
        content: `## Anagram Pattern

Two strings are anagrams if they have the **same character frequencies**.

### Method 1: Sorting — O(n log n)
\`\`\`java
boolean isAnagram(String s, String t) {
    char[] a = s.toCharArray(), b = t.toCharArray();
    Arrays.sort(a); Arrays.sort(b);
    return Arrays.equals(a, b);
}
\`\`\`

### Method 2: Frequency Count — O(n)
\`\`\`java
boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (char c : s.toCharArray()) count[c - 'a']++;
    for (char c : t.toCharArray()) count[c - 'a']--;
    for (int c : count) if (c != 0) return false;
    return true;
}
\`\`\`

### Group Anagrams
Sort each word as key → HashMap<String, List<String>>

---

## Palindrome Pattern

### Two Pointer Check
\`\`\`java
boolean isPalindrome(String s, int lo, int hi) {
    while (lo < hi) {
        if (s.charAt(lo++) != s.charAt(hi--)) return false;
    }
    return true;
}
\`\`\`

### Expand Around Center (Longest Palindromic Substring)
\`\`\`java
String longestPalindrome(String s) {
    int start = 0, maxLen = 0;
    for (int i = 0; i < s.length(); i++) {
        int len1 = expand(s, i, i);     // odd length
        int len2 = expand(s, i, i + 1); // even length
        int len = Math.max(len1, len2);
        if (len > maxLen) {
            maxLen = len;
            start = i - (len - 1) / 2;
        }
    }
    return s.substring(start, start + maxLen);
}

int expand(String s, int l, int r) {
    while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
    return r - l - 1;
}
\`\`\``,
        resources: [
          { label: "Valid Anagram - LeetCode", url: "https://leetcode.com/problems/valid-anagram/", type: "practice" },
          { label: "Longest Palindromic Substring", url: "https://leetcode.com/problems/longest-palindromic-substring/", type: "practice" },
          { label: "String Patterns — NeetCode", url: "https://youtube.com", type: "video" },
        ],
        quiz: [
          { q: "Fastest way to check if two strings are anagrams?", options: ["Sort both O(n log n)", "Frequency count O(n)", "Compare all permutations", "Hash both strings"], answer: 1, explanation: "Counting character frequencies is O(n) time, O(1) space (26 letters)." },
          { q: "Expand-around-center for longest palindrome runs in?", options: ["O(n)", "O(n²)", "O(n³)", "O(n log n)"], answer: 1, explanation: "O(n) centers × O(n) expansion per center = O(n²)." },
        ],
      },
      {
        id: "qr3_2", title: "Frequency Map & Two Pointer on Strings", difficulty: "Easy", readTime: 6,
        content: `## Frequency Map Technique

### Character Counting
\`\`\`java
// Using array (lowercase only) — faster
int[] freq = new int[26];
for (char c : s.toCharArray()) freq[c - 'a']++;

// Using HashMap (any character)
Map<Character, Integer> freq = new HashMap<>();
for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);
\`\`\`

### First Non-Repeating Character
\`\`\`java
int[] freq = new int[26];
for (char c : s.toCharArray()) freq[c - 'a']++;
for (int i = 0; i < s.length(); i++)
    if (freq[s.charAt(i) - 'a'] == 1) return i;
return -1;
\`\`\`

---

## Two Pointer on Strings

### Reverse String In-Place
\`\`\`java
int l = 0, r = s.length - 1;
while (l < r) { char tmp = s[l]; s[l++] = s[r]; s[r--] = tmp; }
\`\`\`

### Valid Palindrome (alphanumeric only)
\`\`\`java
int l = 0, r = s.length() - 1;
while (l < r) {
    while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
    while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
    if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r)))
        return false;
    l++; r--;
}
return true;
\`\`\``,
        resources: [
          { label: "First Unique Character", url: "https://leetcode.com/problems/first-unique-character-in-a-string/", type: "practice" },
          { label: "Valid Palindrome", url: "https://leetcode.com/problems/valid-palindrome/", type: "practice" },
        ],
        quiz: [
          { q: "Using int[26] vs HashMap for frequency counting — which is faster?", options: ["HashMap", "int[26] array", "Same speed", "Depends on input"], answer: 1, explanation: "Array access is O(1) with no hashing overhead, making it faster for lowercase-only strings." },
          { q: "Reverse string in-place uses what approach?", options: ["Stack", "Two pointers", "Recursion", "StringBuilder"], answer: 1, explanation: "Two pointers from both ends, swapping characters, O(n) time O(1) space." },
        ],
      },
      {
        id: "qr3_3", title: "Sliding Window on Strings", difficulty: "Medium", readTime: 6,
        content: `## Longest Substring Without Repeating Characters

\`\`\`java
int lengthOfLongestSubstring(String s) {
    Set<Character> set = new HashSet<>();
    int left = 0, maxLen = 0;
    for (int right = 0; right < s.length(); right++) {
        while (set.contains(s.charAt(right))) {
            set.remove(s.charAt(left++));
        }
        set.add(s.charAt(right));
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
\`\`\`

### Optimized with HashMap (jump left pointer)
\`\`\`java
Map<Character, Integer> lastSeen = new HashMap<>();
int left = 0, maxLen = 0;
for (int right = 0; right < s.length(); right++) {
    char c = s.charAt(right);
    if (lastSeen.containsKey(c) && lastSeen.get(c) >= left) {
        left = lastSeen.get(c) + 1;
    }
    lastSeen.put(c, right);
    maxLen = Math.max(maxLen, right - left + 1);
}
\`\`\`

## Minimum Window Substring

Find smallest window in s containing all characters of t:
\`\`\`java
int[] need = new int[128], have = new int[128];
for (char c : t.toCharArray()) need[c]++;
int required = 0;
for (int x : need) if (x > 0) required++;

int left = 0, formed = 0, minLen = Integer.MAX_VALUE, start = 0;
for (int right = 0; right < s.length(); right++) {
    char c = s.charAt(right);
    have[c]++;
    if (have[c] == need[c]) formed++;
    while (formed == required) {
        if (right - left + 1 < minLen) { minLen = right - left + 1; start = left; }
        char lc = s.charAt(left++);
        if (have[lc] == need[lc]) formed--;
        have[lc]--;
    }
}
\`\`\``,
        resources: [
          { label: "Longest Substring Without Repeating", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", type: "practice" },
          { label: "Minimum Window Substring", url: "https://leetcode.com/problems/minimum-window-substring/", type: "practice" },
        ],
        quiz: [
          { q: "Longest Substring Without Repeating Characters uses what technique?", options: ["Two pointers", "Sliding window + HashSet", "DP", "Sort"], answer: 1, explanation: "Expand right pointer, shrink left when duplicates found — classic variable-size sliding window." },
          { q: "Minimum Window Substring has what time complexity?", options: ["O(n²)", "O(n)", "O(n log n)", "O(n³)"], answer: 1, explanation: "Each character is visited at most twice (once by right, once by left) → O(n)." },
        ],
      },
      {
        id: "qr3_4", title: "Pattern Matching: Rabin-Karp & KMP", difficulty: "Hard", readTime: 7,
        content: `## Rabin-Karp Algorithm

**Rolling hash** for O(n) average pattern matching:

\`\`\`java
// Concept: Hash the pattern, slide window over text
long patHash = hash(pattern);
long winHash = hash(text.substring(0, m));
for (int i = 0; i <= n - m; i++) {
    if (winHash == patHash && text.substring(i, i+m).equals(pattern))
        return i;  // match found
    // Roll the hash: remove first char, add next char
    if (i < n - m) winHash = rollHash(winHash, text, i, m);
}
\`\`\`

**Key idea**: Compare hashes (O(1)) instead of strings (O(m)). Only do full comparison on hash match.

### Time Complexity
- Average: O(n + m)
- Worst (many hash collisions): O(nm)

---

## KMP Algorithm

**Failure function** enables O(n + m) worst-case matching:

\`\`\`java
// Build failure function (longest prefix-suffix)
int[] lps = new int[m];
int len = 0, i = 1;
while (i < m) {
    if (pattern[i] == pattern[len]) { lps[i++] = ++len; }
    else if (len > 0) { len = lps[len - 1]; }
    else { lps[i++] = 0; }
}

// Search
int i = 0, j = 0;
while (i < n) {
    if (text[i] == pattern[j]) { i++; j++; }
    if (j == m) { found at i - j; j = lps[j - 1]; }
    else if (i < n && text[i] != pattern[j]) {
        if (j > 0) j = lps[j - 1];
        else i++;
    }
}
\`\`\`

### When to Use
- **Rabin-Karp**: Multiple pattern search, plagiarism detection
- **KMP**: Single pattern, guaranteed O(n+m), no hash collisions`,
        resources: [
          { label: "KMP Algorithm — Abdul Bari", url: "https://youtube.com", type: "video" },
          { label: "Rabin-Karp Explained", url: "https://geeksforgeeks.org", type: "article" },
          { label: "Implement strStr()", url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", type: "practice" },
        ],
        quiz: [
          { q: "Rabin-Karp's average time complexity is?", options: ["O(nm)", "O(n + m)", "O(n log m)", "O(n²)"], answer: 1, explanation: "With a good hash function, collisions are rare → O(n + m) average." },
          { q: "KMP's failure function (LPS array) stores?", options: ["Character frequencies", "Longest prefix which is also suffix", "Hash values", "Character positions"], answer: 1, explanation: "LPS[i] = length of longest proper prefix of pattern[0..i] that is also a suffix." },
        ],
      },
      {
        id: "qr3_5", title: "Top 20 String Interview Problems", difficulty: "Medium", readTime: 5,
        content: `## Top 20 String Interview Problems

| # | Problem | Pattern | Difficulty |
|---|---------|---------|------------|
| 1 | Valid Anagram | Frequency Count | Easy |
| 2 | Group Anagrams | Sort + HashMap | Medium |
| 3 | Valid Palindrome | Two Pointer | Easy |
| 4 | Longest Palindromic Substring | Expand Around Center | Medium |
| 5 | Longest Substring Without Repeating | Sliding Window | Medium |
| 6 | Minimum Window Substring | Sliding Window + Map | Hard |
| 7 | String to Integer (atoi) | Parsing | Medium |
| 8 | Longest Common Prefix | Vertical scan | Easy |
| 9 | Implement strStr() | KMP / Rabin-Karp | Medium |
| 10 | Count and Say | Simulation | Medium |
| 11 | Word Break | DP | Medium |
| 12 | Palindrome Partitioning | Backtracking + DP | Medium |
| 13 | Reverse Words in a String | Two Pointer | Medium |
| 14 | Decode String | Stack | Medium |
| 15 | Valid Parentheses | Stack | Easy |
| 16 | Generate Parentheses | Backtracking | Medium |
| 17 | Multiply Strings | Math + String | Medium |
| 18 | Repeated Substring Pattern | KMP / String trick | Easy |
| 19 | Encode and Decode Strings | Delimiter | Medium |
| 20 | Zigzag Conversion | Simulation | Medium |

### Pattern Quick Map

- **Frequency/Anagram** → int[26] or HashMap
- **Palindrome** → Two pointer or expand-around-center
- **Substring** → Sliding window
- **Pattern match** → KMP or Rabin-Karp
- **Decode/Parse** → Stack
- **Word problems** → DP or Backtracking`,
        resources: [
          { label: "String Problems Playlist", url: "https://youtube.com", type: "video" },
          { label: "LeetCode String Tag", url: "https://leetcode.com/tag/string/", type: "practice" },
        ],
        quiz: [
          { q: "Which technique is best for 'Minimum Window Substring'?", options: ["DP", "Sliding Window + HashMap", "Two Pointer", "Binary Search"], answer: 1, explanation: "Variable-size sliding window tracking character counts with a hash map." },
          { q: "'Decode String' like '3[a2[c]]' is best solved with?", options: ["Recursion", "Stack", "Two Pointers", "Sorting"], answer: 1, explanation: "Stack handles nested brackets — push characters, pop and repeat on ']'." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 4: LINKED LIST RAPID REVIEW
  // ============================
  {
    id: "qr4", title: "Linked List Rapid Review", emoji: "🔗",
    topics: [
      {
        id: "qr4_1", title: "Reverse Linked List", difficulty: "Easy", readTime: 5,
        content: `## Reverse Linked List

### Iterative — O(n) time, O(1) space

\`\`\`java
ListNode reverse(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}
\`\`\`

### Recursive — O(n) time, O(n) space (call stack)

\`\`\`java
ListNode reverse(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode newHead = reverse(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
}
\`\`\`

### Reverse K Nodes (Reverse in Groups)

\`\`\`java
ListNode reverseKGroup(ListNode head, int k) {
    ListNode curr = head;
    int count = 0;
    while (curr != null && count < k) { curr = curr.next; count++; }
    if (count < k) return head; // not enough nodes
    
    ListNode prev = reverseKGroup(curr, k); // reverse rest
    while (count-- > 0) {
        ListNode next = head.next;
        head.next = prev;
        prev = head;
        head = next;
    }
    return prev;
}
\`\`\`

### Key Template
The iterative 3-pointer technique (prev, curr, next) is the foundation for many linked list problems.`,
        resources: [
          { label: "Reverse Linked List", url: "https://leetcode.com/problems/reverse-linked-list/", type: "practice" },
          { label: "Reverse Nodes in k-Group", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/", type: "practice" },
        ],
        quiz: [
          { q: "Space complexity of iterative reverse?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: 1, explanation: "Only 3 pointers used (prev, curr, next) → O(1) space." },
          { q: "In recursive reverse, what's the base case?", options: ["head == null", "head.next == null", "Both A and B", "head.val == 0"], answer: 2, explanation: "Return when head is null (empty list) or head.next is null (single node)." },
        ],
      },
      {
        id: "qr4_2", title: "Cycle Detection & Middle Node", difficulty: "Easy", readTime: 5,
        content: `## Floyd's Cycle Detection (Tortoise & Hare)

\`\`\`java
boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}
\`\`\`

### Find Cycle Start

\`\`\`java
ListNode detectCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            slow = head;  // reset slow to head
            while (slow != fast) { slow = slow.next; fast = fast.next; }
            return slow;  // cycle start
        }
    }
    return null;
}
\`\`\`

**Why it works**: When slow and fast meet, the distance from head to cycle start equals the distance from meeting point to cycle start.

---

## Middle of Linked List

\`\`\`java
ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow; // slow is at middle
}
\`\`\`

When fast reaches the end, slow is at the middle. For even-length lists, this returns the second middle node.`,
        resources: [
          { label: "Linked List Cycle", url: "https://leetcode.com/problems/linked-list-cycle/", type: "practice" },
          { label: "Linked List Cycle II", url: "https://leetcode.com/problems/linked-list-cycle-ii/", type: "practice" },
          { label: "Middle of Linked List", url: "https://leetcode.com/problems/middle-of-the-linked-list/", type: "practice" },
        ],
        quiz: [
          { q: "Floyd's algorithm uses what pointer speeds?", options: ["Both move 1 step", "Slow=1, Fast=2", "Slow=1, Fast=3", "Both move 2 steps"], answer: 1, explanation: "Slow moves 1 step, fast moves 2 steps. They meet if a cycle exists." },
          { q: "Finding the middle of a linked list takes?", options: ["Two passes", "One pass with slow/fast pointers", "Requires knowing length", "O(n²) time"], answer: 1, explanation: "Single pass: when fast reaches end, slow is at middle." },
        ],
      },
      {
        id: "qr4_3", title: "Merge, Remove & Intersection", difficulty: "Medium", readTime: 6,
        content: `## Merge Two Sorted Lists

\`\`\`java
ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0), curr = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
        else { curr.next = l2; l2 = l2.next; }
        curr = curr.next;
    }
    curr.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}
\`\`\`

## Remove Nth Node From End

\`\`\`java
ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0, head);
    ListNode fast = dummy, slow = dummy;
    for (int i = 0; i <= n; i++) fast = fast.next;  // advance fast n+1 steps
    while (fast != null) { fast = fast.next; slow = slow.next; }
    slow.next = slow.next.next;  // skip the nth node
    return dummy.next;
}
\`\`\`

## Intersection of Two Lists

\`\`\`java
ListNode getIntersectionNode(ListNode headA, ListNode headB) {
    ListNode a = headA, b = headB;
    while (a != b) {
        a = (a != null) ? a.next : headB;
        b = (b != null) ? b.next : headA;
    }
    return a;  // null if no intersection
}
\`\`\`

**Why it works**: Both pointers traverse lenA + lenB total. If they intersect, they'll meet at the intersection node. If not, both become null.`,
        resources: [
          { label: "Merge Two Sorted Lists", url: "https://leetcode.com/problems/merge-two-sorted-lists/", type: "practice" },
          { label: "Remove Nth Node From End", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", type: "practice" },
          { label: "Intersection of Two Lists", url: "https://leetcode.com/problems/intersection-of-two-linked-lists/", type: "practice" },
        ],
        quiz: [
          { q: "Why use a dummy node when merging sorted lists?", options: ["Saves space", "Avoids special-casing the head", "Makes it faster", "Required by Java"], answer: 1, explanation: "Dummy node eliminates the need to handle the first node differently." },
          { q: "The intersection detection trick works because?", options: ["It uses a hash set", "Both pointers travel the same total distance", "It sorts the lists", "It reverses one list"], answer: 1, explanation: "Each pointer travels lenA + lenB, so they synchronize at the intersection." },
        ],
      },
      {
        id: "qr4_4", title: "LRU Cache & Top 15 Problems", difficulty: "Hard", readTime: 6,
        content: `## LRU Cache Design

**Doubly Linked List + HashMap** for O(1) get and put:

\`\`\`java
class LRUCache {
    int capacity;
    Map<Integer, Node> map = new HashMap<>();
    Node head = new Node(0, 0), tail = new Node(0, 0);
    
    LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }
    
    int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        remove(node);
        insertAtHead(node);
        return node.val;
    }
    
    void put(int key, int value) {
        if (map.containsKey(key)) remove(map.get(key));
        if (map.size() == capacity) {
            remove(tail.prev);  // remove LRU
        }
        Node node = new Node(key, value);
        insertAtHead(node);
    }
    
    void remove(Node node) {
        map.remove(node.key);
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    void insertAtHead(Node node) {
        map.put(node.key, node);
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }
}
\`\`\`

## Top 15 Linked List Problems

| # | Problem | Pattern |
|---|---------|---------|
| 1 | Reverse Linked List | 3-pointer |
| 2 | Merge Two Sorted Lists | Dummy + compare |
| 3 | Linked List Cycle | Floyd's |
| 4 | Linked List Cycle II | Floyd's + reset |
| 5 | Middle of Linked List | Slow/Fast |
| 6 | Remove Nth From End | Two pointer gap |
| 7 | Intersection of Two Lists | Length equalization |
| 8 | Palindrome Linked List | Reverse second half |
| 9 | Reverse Nodes in k-Group | Recursive reverse |
| 10 | Copy List with Random Pointer | HashMap clone |
| 11 | Add Two Numbers | Carry simulation |
| 12 | Sort List | Merge sort |
| 13 | Flatten Multilevel List | DFS/Stack |
| 14 | Rotate List | Count + reconnect |
| 15 | LRU Cache | DLL + HashMap |`,
        resources: [
          { label: "LRU Cache - LeetCode", url: "https://leetcode.com/problems/lru-cache/", type: "practice" },
          { label: "LRU Cache Design — NeetCode", url: "https://youtube.com", type: "video" },
          { label: "Linked List Problems Guide", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "LRU Cache achieves O(1) operations using?", options: ["Array + Binary Search", "Doubly Linked List + HashMap", "BST + Queue", "Stack + Array"], answer: 1, explanation: "HashMap gives O(1) lookup, DLL gives O(1) insert/remove at any position." },
          { q: "Which node gets evicted in LRU Cache when capacity is full?", options: ["Head (most recent)", "Tail (least recent)", "Random node", "Middle node"], answer: 1, explanation: "The least recently used node (at the tail) is removed to make room." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 5: STACK & QUEUE PATTERNS
  // ============================
  {
    id: "qr5", title: "Stack & Queue Patterns", emoji: "📚",
    topics: [
      {
        id: "qr5_1", title: "Monotonic Stack Pattern", difficulty: "Medium", readTime: 7,
        content: `## Next Greater Element — Monotonic Stack

\`\`\`java
int[] nextGreaterElement(int[] arr) {
    int n = arr.length;
    int[] result = new int[n];
    Arrays.fill(result, -1);
    Deque<Integer> stack = new ArrayDeque<>(); // stores indices
    
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && arr[stack.peek()] < arr[i]) {
            result[stack.pop()] = arr[i];
        }
        stack.push(i);
    }
    return result;
}
\`\`\`

### Monotonic Stack Variants

- **Decreasing stack** (for Next Greater): Pop when current > top
- **Increasing stack** (for Next Smaller): Pop when current < top

### Classic Problems

| Problem | Stack Type | Direction |
|---------|-----------|-----------|
| Next Greater Element | Decreasing | Left to Right |
| Next Smaller Element | Increasing | Left to Right |
| Previous Greater Element | Decreasing | Left to Right |
| Largest Rectangle in Histogram | Increasing | Both |
| Daily Temperatures | Decreasing | Left to Right |
| Trapping Rain Water | Can use stack | Left to Right |

### Largest Rectangle in Histogram

\`\`\`java
int largestRectangleArea(int[] heights) {
    Deque<Integer> stack = new ArrayDeque<>();
    int maxArea = 0, n = heights.length;
    for (int i = 0; i <= n; i++) {
        int h = (i == n) ? 0 : heights[i];
        while (!stack.isEmpty() && h < heights[stack.peek()]) {
            int height = heights[stack.pop()];
            int width = stack.isEmpty() ? i : i - stack.peek() - 1;
            maxArea = Math.max(maxArea, height * width);
        }
        stack.push(i);
    }
    return maxArea;
}
\`\`\``,
        resources: [
          { label: "Monotonic Stack — Striver", url: "https://youtube.com", type: "video" },
          { label: "Next Greater Element I", url: "https://leetcode.com/problems/next-greater-element-i/", type: "practice" },
          { label: "Largest Rectangle in Histogram", url: "https://leetcode.com/problems/largest-rectangle-in-histogram/", type: "practice" },
        ],
        quiz: [
          { q: "A decreasing monotonic stack is used for?", options: ["Next Smaller Element", "Next Greater Element", "Sorting", "BFS"], answer: 1, explanation: "When current element > stack top, the current is the 'next greater' for the top." },
          { q: "Largest Rectangle in Histogram has what complexity?", options: ["O(n²)", "O(n)", "O(n log n)", "O(n³)"], answer: 1, explanation: "Each bar is pushed and popped at most once → O(n)." },
        ],
      },
      {
        id: "qr5_2", title: "Valid Parentheses & Min Stack", difficulty: "Easy", readTime: 5,
        content: `## Valid Parentheses

\`\`\`java
boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(')');
        else if (c == '{') stack.push('}');
        else if (c == '[') stack.push(']');
        else if (stack.isEmpty() || stack.pop() != c) return false;
    }
    return stack.isEmpty();
}
\`\`\`

**Trick**: Push the expected closing bracket instead of the opening one. This simplifies the matching check.

---

## Min Stack — O(1) getMin

\`\`\`java
class MinStack {
    Deque<int[]> stack = new ArrayDeque<>(); // [value, currentMin]
    
    void push(int val) {
        int min = stack.isEmpty() ? val : Math.min(val, stack.peek()[1]);
        stack.push(new int[]{val, min});
    }
    
    void pop() { stack.pop(); }
    int top() { return stack.peek()[0]; }
    int getMin() { return stack.peek()[1]; }
}
\`\`\`

### Alternative: Two Stacks
\`\`\`java
Deque<Integer> mainStack = new ArrayDeque<>();
Deque<Integer> minStack = new ArrayDeque<>();

void push(int val) {
    mainStack.push(val);
    if (minStack.isEmpty() || val <= minStack.peek())
        minStack.push(val);
}
\`\`\``,
        resources: [
          { label: "Valid Parentheses - LeetCode", url: "https://leetcode.com/problems/valid-parentheses/", type: "practice" },
          { label: "Min Stack - LeetCode", url: "https://leetcode.com/problems/min-stack/", type: "practice" },
        ],
        quiz: [
          { q: "The trick in Valid Parentheses is to push?", options: ["The opening bracket", "The closing bracket", "Both brackets", "The index"], answer: 1, explanation: "Push the expected closing bracket so you can directly compare when you encounter one." },
          { q: "Min Stack achieves O(1) getMin by?", options: ["Sorting the stack", "Storing current min with each element", "Using a heap", "Binary search"], answer: 1, explanation: "Each stack entry stores [value, currentMinimum] for O(1) min retrieval." },
        ],
      },
      {
        id: "qr5_3", title: "Sliding Window Maximum & Queue Tricks", difficulty: "Hard", readTime: 6,
        content: `## Sliding Window Maximum — O(n)

\`\`\`java
int[] maxSlidingWindow(int[] nums, int k) {
    Deque<Integer> deque = new ArrayDeque<>(); // stores indices
    int[] result = new int[nums.length - k + 1];
    
    for (int i = 0; i < nums.length; i++) {
        // Remove elements outside window
        while (!deque.isEmpty() && deque.peekFirst() < i - k + 1)
            deque.pollFirst();
        // Remove smaller elements (they'll never be max)
        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i])
            deque.pollLast();
        deque.addLast(i);
        if (i >= k - 1) result[i - k + 1] = nums[deque.peekFirst()];
    }
    return result;
}
\`\`\`

**Key insight**: Maintain a monotonically decreasing deque. Front always has the window's maximum.

---

## Queue Using Two Stacks

\`\`\`java
Deque<Integer> inStack = new ArrayDeque<>();
Deque<Integer> outStack = new ArrayDeque<>();

void push(int x) { inStack.push(x); }

int pop() {
    if (outStack.isEmpty())
        while (!inStack.isEmpty()) outStack.push(inStack.pop());
    return outStack.pop();
}
\`\`\`

**Amortized O(1)**: Each element is moved between stacks at most once.

## Stack Using Single Queue

\`\`\`java
Queue<Integer> queue = new LinkedList<>();

void push(int x) {
    queue.add(x);
    for (int i = 1; i < queue.size(); i++)
        queue.add(queue.poll()); // rotate to bring new element to front
}

int pop() { return queue.poll(); }
\`\`\``,
        resources: [
          { label: "Sliding Window Maximum", url: "https://leetcode.com/problems/sliding-window-maximum/", type: "practice" },
          { label: "Implement Queue Using Stacks", url: "https://leetcode.com/problems/implement-queue-using-stacks/", type: "practice" },
        ],
        quiz: [
          { q: "Sliding Window Maximum uses what data structure?", options: ["Stack", "Priority Queue", "Monotonic Deque", "HashMap"], answer: 2, explanation: "A deque maintaining decreasing order, with front always being the current window max." },
          { q: "Queue using two stacks has what amortized time per operation?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: 1, explanation: "Each element is pushed and popped from each stack at most once → amortized O(1)." },
        ],
      },
      {
        id: "qr5_4", title: "Top 15 Stack & Queue Problems", difficulty: "Medium", readTime: 4,
        content: `## Top 15 Stack & Queue Problems

| # | Problem | Key Technique | Difficulty |
|---|---------|--------------|------------|
| 1 | Valid Parentheses | Stack matching | Easy |
| 2 | Min Stack | Store min with value | Medium |
| 3 | Daily Temperatures | Monotonic stack | Medium |
| 4 | Next Greater Element I | HashMap + Stack | Easy |
| 5 | Next Greater Element II | Circular + Stack | Medium |
| 6 | Largest Rectangle in Histogram | Increasing stack | Hard |
| 7 | Trapping Rain Water | Stack or Two Pointer | Hard |
| 8 | Sliding Window Maximum | Monotonic deque | Hard |
| 9 | Implement Queue using Stacks | Two stacks | Easy |
| 10 | Implement Stack using Queues | Queue rotation | Easy |
| 11 | Evaluate Reverse Polish Notation | Stack eval | Medium |
| 12 | Decode String | Stack with counts | Medium |
| 13 | Basic Calculator II | Stack with operators | Medium |
| 14 | Asteroid Collision | Stack simulation | Medium |
| 15 | Online Stock Span | Monotonic stack | Medium |

### Pattern Quick Reference

- **Matching/Nesting** → Stack (parentheses, HTML tags, decode string)
- **Next Greater/Smaller** → Monotonic Stack
- **Window Maximum/Minimum** → Monotonic Deque
- **Expression Evaluation** → Stack (operand + operator stacks)
- **Simulation** → Stack (asteroid collision, browser history)`,
        resources: [
          { label: "Stack & Queue Playlist", url: "https://youtube.com", type: "video" },
          { label: "LeetCode Stack Tag", url: "https://leetcode.com/tag/stack/", type: "practice" },
        ],
        quiz: [
          { q: "Which pattern does 'Daily Temperatures' use?", options: ["Two Pointer", "Monotonic Stack", "BFS", "DP"], answer: 1, explanation: "Decreasing monotonic stack — pop when current temp > stack top, the gap is the answer." },
          { q: "'Decode String' like '3[a2[c]]' uses?", options: ["Queue", "Stack", "Recursion only", "Two Pointers"], answer: 1, explanation: "Stack handles nested brackets by pushing current string and count, popping on ']'." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 6: HASHING RAPID REVISION
  // ============================
  {
    id: "qr6", title: "Hashing Rapid Revision", emoji: "🔑",
    topics: [
      {
        id: "qr6_1", title: "Two Sum & Prefix Sum + HashMap", difficulty: "Easy", readTime: 6,
        content: `## Two Sum — O(n) with HashMap

\`\`\`java
int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (map.containsKey(complement))
            return new int[]{map.get(complement), i};
        map.put(nums[i], i);
    }
    return new int[]{};
}
\`\`\`

---

## Prefix Sum + HashMap: Subarray Sum Equals K

\`\`\`java
int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0, 1); // empty subarray
    int sum = 0, count = 0;
    for (int num : nums) {
        sum += num;
        count += prefixCount.getOrDefault(sum - k, 0);
        prefixCount.merge(sum, 1, Integer::sum);
    }
    return count;
}
\`\`\`

### Why This Works
- \`prefix[j] - prefix[i] = k\` means subarray \`(i, j]\` has sum k
- We count how many previous prefix sums equal \`currentSum - k\`

### Longest Subarray with Sum K

\`\`\`java
int longestSubarray(int[] arr, int k) {
    Map<Integer, Integer> firstOccurrence = new HashMap<>();
    firstOccurrence.put(0, -1);
    int sum = 0, maxLen = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        if (firstOccurrence.containsKey(sum - k))
            maxLen = Math.max(maxLen, i - firstOccurrence.get(sum - k));
        firstOccurrence.putIfAbsent(sum, i); // only store first occurrence
    }
    return maxLen;
}
\`\`\``,
        resources: [
          { label: "Two Sum - LeetCode", url: "https://leetcode.com/problems/two-sum/", type: "practice" },
          { label: "Subarray Sum Equals K", url: "https://leetcode.com/problems/subarray-sum-equals-k/", type: "practice" },
          { label: "Hashing Patterns — Striver", url: "https://youtube.com", type: "video" },
        ],
        quiz: [
          { q: "Two Sum with HashMap runs in?", options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], answer: 2, explanation: "Single pass with O(1) lookup per element → O(n) total." },
          { q: "In prefix sum + HashMap, we initialize map with?", options: ["{0: -1}", "{0: 0}", "{0: 1}", "Empty map"], answer: 2, explanation: "For counting subarrays: put(0, 1) handles cases where the subarray starts from index 0." },
        ],
      },
      {
        id: "qr6_2", title: "Frequency Counting & Subarray XOR", difficulty: "Medium", readTime: 6,
        content: `## Frequency Counting Patterns

### Sliding Window + Frequency Map

\`\`\`java
// Longest substring with at most K distinct characters
int longestKDistinct(String s, int k) {
    Map<Character, Integer> freq = new HashMap<>();
    int left = 0, maxLen = 0;
    for (int right = 0; right < s.length(); right++) {
        freq.merge(s.charAt(right), 1, Integer::sum);
        while (freq.size() > k) {
            char lc = s.charAt(left++);
            freq.merge(lc, -1, Integer::sum);
            if (freq.get(lc) == 0) freq.remove(lc);
        }
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
\`\`\`

---

## Longest Consecutive Sequence — O(n)

\`\`\`java
int longestConsecutive(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int num : nums) set.add(num);
    int maxLen = 0;
    for (int num : set) {
        if (!set.contains(num - 1)) { // only start from sequence beginning
            int len = 1;
            while (set.contains(num + len)) len++;
            maxLen = Math.max(maxLen, len);
        }
    }
    return maxLen;
}
\`\`\`

### Subarray XOR Equals K

\`\`\`java
int countXorSubarrays(int[] arr, int k) {
    Map<Integer, Integer> map = new HashMap<>();
    map.put(0, 1);
    int xor = 0, count = 0;
    for (int num : arr) {
        xor ^= num;
        count += map.getOrDefault(xor ^ k, 0);
        map.merge(xor, 1, Integer::sum);
    }
    return count;
}
// Uses property: if prefixXOR[j] ^ prefixXOR[i] = k, then prefixXOR[j] ^ k = prefixXOR[i]
\`\`\``,
        resources: [
          { label: "Longest Consecutive Sequence", url: "https://leetcode.com/problems/longest-consecutive-sequence/", type: "practice" },
          { label: "Top K Frequent Elements", url: "https://leetcode.com/problems/top-k-frequent-elements/", type: "practice" },
        ],
        quiz: [
          { q: "Longest Consecutive Sequence achieves O(n) by?", options: ["Sorting first", "Starting sequences only from their beginning", "Using a BST", "Brute force"], answer: 1, explanation: "Only begin counting from numbers where num-1 is not in the set — each element visited once." },
          { q: "Subarray XOR uses what property?", options: ["XOR is commutative", "prefixXOR[j] ^ prefixXOR[i] gives subarray XOR", "XOR cancels itself", "All of the above"], answer: 3, explanation: "All properties are used: commutativity, prefix XOR difference, and self-cancellation (a^a=0)." },
        ],
      },
      {
        id: "qr6_3", title: "Top 15 Hashing Problems", difficulty: "Medium", readTime: 4,
        content: `## Top 15 Hashing Interview Problems

| # | Problem | Key Technique | Difficulty |
|---|---------|--------------|------------|
| 1 | Two Sum | Complement lookup | Easy |
| 2 | Group Anagrams | Sort as key | Medium |
| 3 | Top K Frequent Elements | Freq map + heap/bucket | Medium |
| 4 | Valid Anagram | Character count | Easy |
| 5 | Subarray Sum Equals K | Prefix sum + map | Medium |
| 6 | Longest Consecutive Sequence | HashSet | Medium |
| 7 | Longest Subarray Sum K | First occurrence map | Medium |
| 8 | 4Sum II | Two-pair hashing | Medium |
| 9 | Contains Duplicate | HashSet | Easy |
| 10 | First Non-Repeating Char | Frequency array | Easy |
| 11 | Isomorphic Strings | Two-way mapping | Easy |
| 12 | Longest Substring K Distinct | Sliding window + map | Medium |
| 13 | Contiguous Array (0s and 1s) | Prefix sum (0→-1) | Medium |
| 14 | Encode and Decode TinyURL | Hash function design | Medium |
| 15 | Design HashMap | Chaining/probing | Easy |

### Hash Map Usage Patterns

- **Complement lookup**: Store value→index, check for target-value
- **Frequency counting**: Count occurrences, find top-K, check anagrams
- **Prefix sum + map**: Count/find subarrays with specific sum/XOR
- **Seen tracking**: Detect duplicates, first occurrence, cycle detection`,
        resources: [
          { label: "Hashing Problems Playlist", url: "https://youtube.com", type: "video" },
          { label: "LeetCode Hash Table Tag", url: "https://leetcode.com/tag/hash-table/", type: "practice" },
        ],
        quiz: [
          { q: "For 'Contiguous Array' (equal 0s and 1s), what's the trick?", options: ["Sliding window", "Replace 0 with -1, use prefix sum", "Sort the array", "Two pointers"], answer: 1, explanation: "Replace 0 with -1, then equal 0s and 1s means subarray sum = 0 → prefix sum + map." },
          { q: "Group Anagrams uses what as the HashMap key?", options: ["First character", "String length", "Sorted string", "Hash code"], answer: 2, explanation: "Sorting each word gives the same key for all anagrams → group them together." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 7: BINARY SEARCH MASTER REVISION
  // ============================
  {
    id: "qr7", title: "Binary Search Master Revision", emoji: "🔍",
    topics: [
      {
        id: "qr7_1", title: "Binary Search Templates", difficulty: "Easy", readTime: 6,
        content: `## Binary Search Templates

### Template 1: Standard (lo <= hi)

\`\`\`java
int binarySearch(int[] arr, int target) {
    int lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1; // not found
}
\`\`\`

### Template 2: Lower Bound (First occurrence)

\`\`\`java
int lowerBound(int[] arr, int target) {
    int lo = 0, hi = arr.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo; // first position where arr[lo] >= target
}
\`\`\`

### Template 3: Upper Bound (After last occurrence)

\`\`\`java
int upperBound(int[] arr, int target) {
    int lo = 0, hi = arr.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] <= target) lo = mid + 1;
        else hi = mid;
    }
    return lo; // first position where arr[lo] > target
}
\`\`\`

### First and Last Position

\`\`\`
First position: lowerBound(arr, target)
Last position:  upperBound(arr, target) - 1
Count:          upperBound - lowerBound
\`\`\`

### Common Mistakes
- Integer overflow: Use \`lo + (hi - lo) / 2\` instead of \`(lo + hi) / 2\`
- Off-by-one: Choose \`lo <= hi\` vs \`lo < hi\` carefully
- Infinite loop: Ensure lo or hi always changes`,
        resources: [
          { label: "Binary Search — Striver", url: "https://youtube.com", type: "video" },
          { label: "Binary Search - LeetCode", url: "https://leetcode.com/problems/binary-search/", type: "practice" },
          { label: "First and Last Position", url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", type: "practice" },
        ],
        quiz: [
          { q: "Why use lo + (hi - lo) / 2 instead of (lo + hi) / 2?", options: ["Faster", "Prevents integer overflow", "More readable", "Compiler requirement"], answer: 1, explanation: "When lo + hi exceeds Integer.MAX_VALUE, it overflows. lo + (hi-lo)/2 avoids this." },
          { q: "Lower bound returns?", options: ["Last occurrence of target", "First position where arr[i] >= target", "Exact match only", "Random position"], answer: 1, explanation: "Lower bound finds the first position where the element is >= target." },
        ],
      },
      {
        id: "qr7_2", title: "Rotated Array & Peak Element", difficulty: "Medium", readTime: 5,
        content: `## Search in Rotated Sorted Array

\`\`\`java
int search(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        
        if (nums[lo] <= nums[mid]) { // left half sorted
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else { // right half sorted
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}
\`\`\`

### Find Minimum in Rotated Array

\`\`\`java
int findMin(int[] nums) {
    int lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] > nums[hi]) lo = mid + 1;
        else hi = mid;
    }
    return nums[lo];
}
\`\`\`

## Find Peak Element

\`\`\`java
int findPeakElement(int[] nums) {
    int lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < nums[mid + 1]) lo = mid + 1; // peak is right
        else hi = mid; // peak is left or at mid
    }
    return lo;
}
\`\`\`

### Key Insight
You don't need the array to be sorted! If nums[mid] < nums[mid+1], there MUST be a peak to the right (or at the boundary).`,
        resources: [
          { label: "Search in Rotated Array", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", type: "practice" },
          { label: "Find Minimum in Rotated", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", type: "practice" },
          { label: "Find Peak Element", url: "https://leetcode.com/problems/find-peak-element/", type: "practice" },
        ],
        quiz: [
          { q: "In rotated array search, the key decision at each step is?", options: ["Compare mid with target", "Identify which half is sorted", "Find the pivot first", "Use two pointers"], answer: 1, explanation: "Compare nums[lo] with nums[mid] to determine which half is sorted, then decide where target could be." },
          { q: "Find minimum in rotated array compares mid with?", options: ["lo", "hi", "target", "mid-1"], answer: 1, explanation: "If nums[mid] > nums[hi], minimum is in the right half. Otherwise, it's in the left half or at mid." },
        ],
      },
      {
        id: "qr7_3", title: "Binary Search on Answer Pattern", difficulty: "Hard", readTime: 7,
        content: `## Binary Search on Answer

When the answer itself is in a **monotonic search space**, binary search the answer directly.

### Template

\`\`\`java
int lo = minPossibleAnswer, hi = maxPossibleAnswer;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (isPossible(mid)) hi = mid;      // try smaller answer
    else lo = mid + 1;                   // need bigger answer
}
return lo;
\`\`\`

### Aggressive Cows (Maximize Minimum Distance)

\`\`\`java
// Can we place k cows with minimum distance >= mid?
boolean canPlace(int[] stalls, int k, int minDist) {
    int count = 1, lastPos = stalls[0];
    for (int i = 1; i < stalls.length; i++) {
        if (stalls[i] - lastPos >= minDist) {
            count++;
            lastPos = stalls[i];
        }
    }
    return count >= k;
}
// Binary search: lo=1, hi=max-min, check canPlace(mid)
\`\`\`

### Allocate Books (Minimize Maximum Pages)

\`\`\`java
// Can we allocate books to k students with max pages <= mid?
boolean canAllocate(int[] pages, int k, int maxPages) {
    int students = 1, currentPages = 0;
    for (int p : pages) {
        if (currentPages + p > maxPages) {
            students++;
            currentPages = p;
            if (p > maxPages) return false;
        } else {
            currentPages += p;
        }
    }
    return students <= k;
}
// Binary search: lo=max(pages), hi=sum(pages)
\`\`\`

### Pattern Recognition

| Keyword | Type | Search Space |
|---------|------|-------------|
| "Maximize minimum" | Max-Min | lo=0, hi=max possible |
| "Minimize maximum" | Min-Max | lo=max element, hi=sum |
| "Minimum speed/capacity" | Minimize | lo=1, hi=max possible |
| "Maximum distance" | Maximize | lo=1, hi=range |`,
        resources: [
          { label: "Binary Search on Answer — Striver", url: "https://youtube.com", type: "video" },
          { label: "Koko Eating Bananas", url: "https://leetcode.com/problems/koko-eating-bananas/", type: "practice" },
          { label: "Split Array Largest Sum", url: "https://leetcode.com/problems/split-array-largest-sum/", type: "practice" },
        ],
        quiz: [
          { q: "Binary search on answer works when the answer space is?", options: ["Random", "Monotonic (feasible/not feasible boundary)", "Sorted array", "Circular"], answer: 1, explanation: "If answers below X are infeasible and above X are feasible (or vice versa), binary search works." },
          { q: "For 'Allocate Books', the search space is?", options: ["[0, n]", "[1, max_pages]", "[max_page, total_pages]", "[0, total_pages]"], answer: 2, explanation: "Minimum possible max = largest single book. Maximum possible max = sum of all books." },
        ],
      },
      {
        id: "qr7_4", title: "Top 15 Binary Search Problems", difficulty: "Medium", readTime: 4,
        content: `## Top 15 Binary Search Problems

| # | Problem | Variant | Difficulty |
|---|---------|---------|------------|
| 1 | Binary Search | Standard | Easy |
| 2 | First & Last Position | Lower/Upper bound | Medium |
| 3 | Search in Rotated Array | Rotated | Medium |
| 4 | Find Min in Rotated Array | Rotated | Medium |
| 5 | Find Peak Element | Non-sorted BS | Medium |
| 6 | Search 2D Matrix | Flattened BS | Medium |
| 7 | Koko Eating Bananas | BS on Answer | Medium |
| 8 | Capacity to Ship Packages | BS on Answer | Medium |
| 9 | Split Array Largest Sum | BS on Answer | Hard |
| 10 | Aggressive Cows | BS on Answer | Hard |
| 11 | Allocate Books | BS on Answer | Hard |
| 12 | Median of Two Sorted Arrays | Partition BS | Hard |
| 13 | Find Smallest Divisor | BS on Answer | Medium |
| 14 | Magnetic Force Between Balls | BS on Answer | Medium |
| 15 | Minimum Days to Make Bouquets | BS on Answer | Medium |

### Decision Framework

\`\`\`
Is the array sorted? → Standard Binary Search
Is it rotated? → Find sorted half, decide direction
Is the "answer" searchable? → Binary Search on Answer
Is it a matrix? → Treat as flattened sorted array
\`\`\``,
        resources: [
          { label: "Binary Search Playlist", url: "https://youtube.com", type: "video" },
          { label: "LeetCode Binary Search Tag", url: "https://leetcode.com/tag/binary-search/", type: "practice" },
        ],
        quiz: [
          { q: "Median of Two Sorted Arrays uses what BS variant?", options: ["Standard", "Rotated", "Partition-based", "BS on Answer"], answer: 2, explanation: "Binary search on partition position in the smaller array to find the correct median split." },
          { q: "Search 2D Matrix treats the matrix as?", options: ["Graph", "Flattened sorted array", "BST", "Heap"], answer: 1, explanation: "Row-major flattening gives a sorted array. Use mid/cols for row, mid%cols for column." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 8: TREE & BST QUICK REVISION
  // ============================
  {
    id: "qr8", title: "Tree & BST Quick Revision", emoji: "🌳",
    topics: [
      {
        id: "qr8_1", title: "DFS & BFS Templates", difficulty: "Easy", readTime: 6,
        content: `## Tree Traversal Templates

### DFS — Recursive

\`\`\`java
// Inorder (Left, Root, Right) — gives sorted order for BST
void inorder(TreeNode root) {
    if (root == null) return;
    inorder(root.left);
    process(root.val);
    inorder(root.right);
}

// Preorder (Root, Left, Right) — used for serialization
void preorder(TreeNode root) {
    if (root == null) return;
    process(root.val);
    preorder(root.left);
    preorder(root.right);
}

// Postorder (Left, Right, Root) — used for deletion, bottom-up
void postorder(TreeNode root) {
    if (root == null) return;
    postorder(root.left);
    postorder(root.right);
    process(root.val);
}
\`\`\`

### BFS — Level Order

\`\`\`java
List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        int size = queue.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }
        result.add(level);
    }
    return result;
}
\`\`\`

### When to Use Which

| Traversal | Use Case |
|-----------|----------|
| Inorder | Sorted order in BST |
| Preorder | Serialize tree, copy tree |
| Postorder | Delete tree, calculate height |
| Level Order | Level-by-level processing, shortest path |`,
        resources: [
          { label: "Tree Traversals — Striver", url: "https://youtube.com", type: "video" },
          { label: "Binary Tree Level Order", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", type: "practice" },
        ],
        quiz: [
          { q: "Which traversal gives sorted output for a BST?", options: ["Preorder", "Inorder", "Postorder", "Level Order"], answer: 1, explanation: "Inorder (Left, Root, Right) visits BST nodes in ascending order." },
          { q: "BFS uses what data structure?", options: ["Stack", "Queue", "Heap", "Array"], answer: 1, explanation: "BFS uses a queue to process nodes level by level (FIFO)." },
        ],
      },
      {
        id: "qr8_2", title: "Diameter, LCA & Path Sum", difficulty: "Medium", readTime: 7,
        content: `## Diameter of Binary Tree

Longest path between ANY two nodes (may not pass through root):

\`\`\`java
int diameter = 0;
int height(TreeNode root) {
    if (root == null) return 0;
    int left = height(root.left);
    int right = height(root.right);
    diameter = Math.max(diameter, left + right); // update diameter
    return 1 + Math.max(left, right);
}
\`\`\`

---

## Lowest Common Ancestor (LCA)

\`\`\`java
TreeNode lca(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null || root == p || root == q) return root;
    TreeNode left = lca(root.left, p, q);
    TreeNode right = lca(root.right, p, q);
    if (left != null && right != null) return root;  // split point
    return left != null ? left : right;
}
\`\`\`

### LCA in BST — O(log n)

\`\`\`java
TreeNode lcaBST(TreeNode root, TreeNode p, TreeNode q) {
    while (root != null) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else return root;
    }
    return null;
}
\`\`\`

---

## Path Sum Patterns

### Has Path Sum (Root to Leaf)
\`\`\`java
boolean hasPathSum(TreeNode root, int target) {
    if (root == null) return false;
    if (root.left == null && root.right == null) return root.val == target;
    return hasPathSum(root.left, target - root.val)
        || hasPathSum(root.right, target - root.val);
}
\`\`\`

### All Paths with Sum
\`\`\`java
void findPaths(TreeNode root, int target, List<Integer> path, List<List<Integer>> result) {
    if (root == null) return;
    path.add(root.val);
    if (root.left == null && root.right == null && root.val == target)
        result.add(new ArrayList<>(path));
    findPaths(root.left, target - root.val, path, result);
    findPaths(root.right, target - root.val, path, result);
    path.remove(path.size() - 1); // backtrack
}
\`\`\``,
        resources: [
          { label: "Diameter of Binary Tree", url: "https://leetcode.com/problems/diameter-of-binary-tree/", type: "practice" },
          { label: "Lowest Common Ancestor", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", type: "practice" },
          { label: "Path Sum II", url: "https://leetcode.com/problems/path-sum-ii/", type: "practice" },
        ],
        quiz: [
          { q: "Diameter of a tree is the longest path between?", options: ["Root and a leaf", "Any two nodes", "Two leaves only", "Root and deepest node"], answer: 1, explanation: "Diameter is the longest path between ANY two nodes, not necessarily through the root." },
          { q: "LCA in a general binary tree uses what approach?", options: ["BFS", "Iterative with parent pointers", "Recursive — check left and right subtrees", "Binary search"], answer: 2, explanation: "Recursively search both subtrees. If both return non-null, current node is the LCA." },
        ],
      },
      {
        id: "qr8_3", title: "Validate BST & Kth Smallest", difficulty: "Medium", readTime: 5,
        content: `## Validate BST

\`\`\`java
boolean isValidBST(TreeNode root) {
    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
boolean validate(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.val <= min || node.val >= max) return false;
    return validate(node.left, min, node.val)
        && validate(node.right, node.val, max);
}
\`\`\`

**Key**: Pass valid range [min, max] down. Left child must be < current, right must be > current.

---

## Kth Smallest in BST

\`\`\`java
int count = 0, result = 0;
void kthSmallest(TreeNode root, int k) {
    if (root == null) return;
    kthSmallest(root.left, k);
    count++;
    if (count == k) { result = root.val; return; }
    kthSmallest(root.right, k);
}
\`\`\`

**Key insight**: Inorder traversal of BST gives sorted order. The k-th element visited is the k-th smallest.

---

## Level Order Variations

### Zigzag Level Order
\`\`\`java
// Even levels: left→right, Odd levels: right→left
// Use a flag to alternate direction, or use deque
boolean leftToRight = true;
// In BFS loop:
if (!leftToRight) Collections.reverse(level);
leftToRight = !leftToRight;
\`\`\`

### Right Side View
\`\`\`java
// Last node at each BFS level
// In BFS loop: if (i == size - 1) result.add(node.val);
\`\`\``,
        resources: [
          { label: "Validate BST", url: "https://leetcode.com/problems/validate-binary-search-tree/", type: "practice" },
          { label: "Kth Smallest in BST", url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", type: "practice" },
          { label: "Binary Tree Right Side View", url: "https://leetcode.com/problems/binary-tree-right-side-view/", type: "practice" },
        ],
        quiz: [
          { q: "Validate BST passes what information down the tree?", options: ["Parent node", "Valid [min, max] range", "Depth count", "Sum of ancestors"], answer: 1, explanation: "Each node must be within a valid range: left child < parent, right child > parent." },
          { q: "Kth smallest in BST uses what traversal?", options: ["Preorder", "Inorder", "Postorder", "Level order"], answer: 1, explanation: "Inorder traversal of BST gives sorted order. Count to k during traversal." },
        ],
      },
      {
        id: "qr8_4", title: "Top 25 Tree Problems", difficulty: "Medium", readTime: 5,
        content: `## Top 25 Tree Problems (Binary Tree + BST)

| # | Problem | Pattern | Difficulty |
|---|---------|---------|------------|
| 1 | Maximum Depth | Recursion | Easy |
| 2 | Same Tree | Recursion | Easy |
| 3 | Invert Binary Tree | Recursion | Easy |
| 4 | Symmetric Tree | Mirror check | Easy |
| 5 | Level Order Traversal | BFS | Medium |
| 6 | Zigzag Level Order | BFS + flag | Medium |
| 7 | Right Side View | BFS (last each level) | Medium |
| 8 | Diameter of Binary Tree | DFS + height | Easy |
| 9 | Balanced Binary Tree | Height check | Easy |
| 10 | Path Sum I & II | DFS backtrack | Easy/Med |
| 11 | LCA of Binary Tree | Recursive | Medium |
| 12 | Serialize & Deserialize | BFS/Preorder | Hard |
| 13 | Maximum Path Sum | DFS | Hard |
| 14 | Vertical Order Traversal | BFS + column map | Hard |
| 15 | Boundary Traversal | Left + Leaves + Right | Medium |
| 16 | Validate BST | Min/Max range | Medium |
| 17 | Kth Smallest in BST | Inorder count | Medium |
| 18 | LCA in BST | BST property | Medium |
| 19 | Convert Sorted Array to BST | Divide & Conquer | Easy |
| 20 | BST Iterator | Controlled inorder | Medium |
| 21 | Recover BST | Inorder + swap detect | Medium |
| 22 | Two Sum in BST | Inorder + two pointer | Easy |
| 23 | Flatten BT to Linked List | Preorder + reconnect | Medium |
| 24 | Count Complete Tree Nodes | Binary search on last level | Medium |
| 25 | Construct BT from Inorder + Preorder | Recursive split | Medium |

### Decision Tree for Tree Problems

\`\`\`
Need level-by-level? → BFS
Need root-to-leaf paths? → DFS with backtracking
Need sorted order? → Inorder (BST)
Need bottom-up calculation? → Postorder
Need to check structure? → Recursion with return values
\`\`\``,
        resources: [
          { label: "Tree Problems Playlist", url: "https://youtube.com", type: "video" },
          { label: "LeetCode Tree Tag", url: "https://leetcode.com/tag/tree/", type: "practice" },
        ],
        quiz: [
          { q: "Maximum Path Sum in a binary tree can be?", options: ["Only root-to-leaf", "Any node to any node", "Only between leaves", "Only through root"], answer: 1, explanation: "The path can go from any node to any node, potentially through an ancestor." },
          { q: "Construct Binary Tree from Inorder + Preorder works because?", options: ["They're always unique", "Preorder gives root, inorder splits left/right", "They're sorted", "They have same length"], answer: 1, explanation: "Preorder's first element is root. Find it in inorder to determine left and right subtree sizes." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 9: HEAP & GREEDY RAPID RECALL
  // ============================
  {
    id: "qr9", title: "Heap & Greedy Rapid Recall", emoji: "⚡",
    topics: [
      {
        id: "qr9_1", title: "Heap Templates & Kth Patterns", difficulty: "Medium", readTime: 6,
        content: `## Heap Template

\`\`\`java
// Min Heap (default in Java)
PriorityQueue<Integer> minHeap = new PriorityQueue<>();

// Max Heap
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());

// Custom comparator
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
\`\`\`

### Operations & Complexity

| Operation | Time |
|-----------|------|
| Insert (add) | O(log n) |
| Remove top (poll) | O(log n) |
| Peek top | O(1) |
| Build heap from n elements | O(n) |

---

## Kth Largest Element — Min Heap of Size K

\`\`\`java
int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int num : nums) {
        minHeap.add(num);
        if (minHeap.size() > k) minHeap.poll();
    }
    return minHeap.peek(); // smallest among top k = kth largest
}
\`\`\`

### Top K Frequent Elements

\`\`\`java
List<Integer> topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) freq.merge(n, 1, Integer::sum);
    
    PriorityQueue<Integer> minHeap = new PriorityQueue<>((a, b) -> freq.get(a) - freq.get(b));
    for (int key : freq.keySet()) {
        minHeap.add(key);
        if (minHeap.size() > k) minHeap.poll();
    }
    return new ArrayList<>(minHeap);
}
\`\`\`

### Merge K Sorted Lists

\`\`\`java
ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);
    for (ListNode l : lists) if (l != null) pq.add(l);
    ListNode dummy = new ListNode(0), curr = dummy;
    while (!pq.isEmpty()) {
        ListNode node = pq.poll();
        curr.next = node;
        curr = curr.next;
        if (node.next != null) pq.add(node.next);
    }
    return dummy.next;
}
// O(n log k) where n = total elements, k = number of lists
\`\`\``,
        resources: [
          { label: "Kth Largest Element", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", type: "practice" },
          { label: "Top K Frequent Elements", url: "https://leetcode.com/problems/top-k-frequent-elements/", type: "practice" },
          { label: "Merge K Sorted Lists", url: "https://leetcode.com/problems/merge-k-sorted-lists/", type: "practice" },
        ],
        quiz: [
          { q: "Kth largest with min heap of size k — why min heap?", options: ["Min heap is faster", "Top of min heap is the kth largest", "Max heap doesn't work", "Historical reasons"], answer: 1, explanation: "Keep the k largest elements. The smallest among them (min heap top) is the kth largest overall." },
          { q: "Merge K sorted lists uses a heap of size?", options: ["n (total elements)", "k (number of lists)", "n/k", "1"], answer: 1, explanation: "Heap holds one node from each list → size k. Extract min, add that node's next." },
        ],
      },
      {
        id: "qr9_2", title: "Greedy Patterns", difficulty: "Medium", readTime: 6,
        content: `## Greedy Algorithm Patterns

### Activity Selection (Maximum Non-Overlapping)

\`\`\`java
// Sort by END time, greedily pick earliest-ending non-overlapping
Arrays.sort(intervals, (a, b) -> a[1] - b[1]);
int count = 1, lastEnd = intervals[0][1];
for (int i = 1; i < intervals.length; i++) {
    if (intervals[i][0] >= lastEnd) {
        count++;
        lastEnd = intervals[i][1];
    }
}
\`\`\`

### Fractional Knapsack

\`\`\`java
// Sort by value/weight ratio (descending)
// Take as much as possible of highest ratio items
Arrays.sort(items, (a, b) -> Double.compare(b.value/b.weight, a.value/a.weight));
double totalValue = 0;
for (Item item : items) {
    if (capacity >= item.weight) {
        totalValue += item.value;
        capacity -= item.weight;
    } else {
        totalValue += item.value * ((double)capacity / item.weight);
        break;
    }
}
\`\`\`

### When Greedy Works

Greedy works when:
1. **Greedy choice property**: Local optimal leads to global optimal
2. **Optimal substructure**: Optimal solution contains optimal sub-solutions

### When Greedy FAILS

- 0/1 Knapsack (must take whole item or nothing) → Use DP
- Longest Increasing Subsequence → Use DP
- Coin Change (arbitrary denominations) → Use DP

### Common Greedy Problems

| Problem | Greedy Strategy |
|---------|----------------|
| Activity Selection | Sort by end, pick non-overlapping |
| Fractional Knapsack | Sort by value/weight ratio |
| Jump Game | Track farthest reachable |
| Gas Station | Track running surplus |
| Candy | Two-pass: left-right, right-left |
| Assign Cookies | Sort both, match greedily |`,
        resources: [
          { label: "Greedy Algorithms — NeetCode", url: "https://youtube.com", type: "video" },
          { label: "Jump Game - LeetCode", url: "https://leetcode.com/problems/jump-game/", type: "practice" },
          { label: "Non-overlapping Intervals", url: "https://leetcode.com/problems/non-overlapping-intervals/", type: "practice" },
        ],
        quiz: [
          { q: "Activity Selection sorts intervals by?", options: ["Start time", "End time", "Duration", "Value"], answer: 1, explanation: "Sorting by end time and greedily picking the earliest-ending maximizes non-overlapping intervals." },
          { q: "Greedy fails for 0/1 Knapsack because?", options: ["Can't sort items", "Must take whole item, local optimal ≠ global optimal", "Items have no value", "Too many items"], answer: 1, explanation: "Taking the best ratio item fully may block a combination that gives better total value." },
        ],
      },
      {
        id: "qr9_3", title: "Top 15 Heap & Greedy Problems", difficulty: "Medium", readTime: 4,
        content: `## Top 15 Heap & Greedy Problems

| # | Problem | Type | Key Technique |
|---|---------|------|--------------|
| 1 | Kth Largest Element | Heap | Min heap of size k |
| 2 | Top K Frequent Elements | Heap | Freq map + min heap |
| 3 | Merge K Sorted Lists | Heap | K-way merge |
| 4 | Median from Data Stream | Heap | Two heaps (max+min) |
| 5 | K Closest Points | Heap | Max heap of size k |
| 6 | Task Scheduler | Greedy | Max freq first + cooldown |
| 7 | Reorganize String | Greedy | Max heap + alternate |
| 8 | Jump Game I & II | Greedy | Farthest reachable |
| 9 | Gas Station | Greedy | Running surplus |
| 10 | Candy | Greedy | Two-pass |
| 11 | Non-overlapping Intervals | Greedy | Sort by end |
| 12 | Merge Intervals | Greedy | Sort by start |
| 13 | Minimum Arrows | Greedy | Sort by end |
| 14 | Partition Labels | Greedy | Last occurrence |
| 15 | Assign Cookies | Greedy | Sort + match |

### Median from Data Stream (Two Heaps)

\`\`\`java
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder()); // lower half
PriorityQueue<Integer> minHeap = new PriorityQueue<>(); // upper half

void addNum(int num) {
    maxHeap.add(num);
    minHeap.add(maxHeap.poll());
    if (minHeap.size() > maxHeap.size())
        maxHeap.add(minHeap.poll());
}

double findMedian() {
    return maxHeap.size() > minHeap.size()
        ? maxHeap.peek()
        : (maxHeap.peek() + minHeap.peek()) / 2.0;
}
\`\`\``,
        resources: [
          { label: "Heap & Greedy Playlist", url: "https://youtube.com", type: "video" },
          { label: "Median from Data Stream", url: "https://leetcode.com/problems/find-median-from-data-stream/", type: "practice" },
        ],
        quiz: [
          { q: "Median from Data Stream uses?", options: ["One sorted array", "Two heaps (max + min)", "BST", "Queue"], answer: 1, explanation: "Max heap holds lower half, min heap holds upper half. Median is at the tops." },
          { q: "Task Scheduler's greedy approach is?", options: ["Sort tasks alphabetically", "Schedule most frequent task first", "Random order", "Shortest task first"], answer: 1, explanation: "Always schedule the most frequent task to minimize idle time between same-task executions." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 10: GRAPH QUICK REVISION
  // ============================
  {
    id: "qr10", title: "Graph Quick Revision", emoji: "🕸️",
    topics: [
      {
        id: "qr10_1", title: "BFS & DFS Templates", difficulty: "Easy", readTime: 6,
        content: `## Graph Representation

\`\`\`java
// Adjacency List (most common)
List<List<Integer>> adj = new ArrayList<>();
for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
// Add edge: adj.get(u).add(v); adj.get(v).add(u); // undirected

// Adjacency Matrix (dense graphs)
int[][] matrix = new int[n][n];
matrix[u][v] = 1; // or weight
\`\`\`

### When to Use Which
- **Adjacency List**: Sparse graphs (E << V²), most problems
- **Adjacency Matrix**: Dense graphs, quick edge existence check

---

## BFS Template

\`\`\`java
void bfs(List<List<Integer>> adj, int start) {
    boolean[] visited = new boolean[n];
    Queue<Integer> queue = new LinkedList<>();
    visited[start] = true;
    queue.add(start);
    
    while (!queue.isEmpty()) {
        int node = queue.poll();
        for (int neighbor : adj.get(node)) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.add(neighbor);
            }
        }
    }
}
\`\`\`

## DFS Template

\`\`\`java
void dfs(List<List<Integer>> adj, int node, boolean[] visited) {
    visited[node] = true;
    for (int neighbor : adj.get(node)) {
        if (!visited[neighbor]) {
            dfs(adj, neighbor, visited);
        }
    }
}
\`\`\`

### BFS vs DFS Use Cases

| Use Case | Best Choice |
|----------|------------|
| Shortest path (unweighted) | BFS |
| Connected components | Either |
| Cycle detection | DFS |
| Topological sort | DFS or BFS (Kahn's) |
| Level-wise processing | BFS |
| Path finding / backtracking | DFS |`,
        resources: [
          { label: "Graph BFS DFS — Striver", url: "https://youtube.com", type: "video" },
          { label: "Number of Islands", url: "https://leetcode.com/problems/number-of-islands/", type: "practice" },
        ],
        quiz: [
          { q: "BFS gives shortest path in?", options: ["Weighted graphs", "Unweighted graphs", "All graphs", "DAGs only"], answer: 1, explanation: "BFS explores level by level, so the first time a node is reached is the shortest path in unweighted graphs." },
          { q: "Time complexity of BFS/DFS on adjacency list?", options: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], answer: 2, explanation: "Visit every vertex once and every edge once → O(V + E)." },
        ],
      },
      {
        id: "qr10_2", title: "Cycle Detection & Topological Sort", difficulty: "Medium", readTime: 7,
        content: `## Cycle Detection

### Undirected Graph (DFS with parent)

\`\`\`java
boolean hasCycleUndirected(int node, int parent, List<List<Integer>> adj, boolean[] visited) {
    visited[node] = true;
    for (int neighbor : adj.get(node)) {
        if (!visited[neighbor]) {
            if (hasCycleUndirected(neighbor, node, adj, visited)) return true;
        } else if (neighbor != parent) {
            return true; // back edge found
        }
    }
    return false;
}
\`\`\`

### Directed Graph (DFS with colors)

\`\`\`java
// 0 = white (unvisited), 1 = gray (in progress), 2 = black (done)
boolean hasCycleDirected(int node, List<List<Integer>> adj, int[] color) {
    color[node] = 1; // gray
    for (int neighbor : adj.get(node)) {
        if (color[neighbor] == 1) return true;  // back edge = cycle
        if (color[neighbor] == 0 && hasCycleDirected(neighbor, adj, color)) return true;
    }
    color[node] = 2; // black
    return false;
}
\`\`\`

---

## Topological Sort

### Kahn's Algorithm (BFS)

\`\`\`java
List<Integer> topologicalSort(int n, List<List<Integer>> adj) {
    int[] indegree = new int[n];
    for (int u = 0; u < n; u++)
        for (int v : adj.get(u)) indegree[v]++;
    
    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < n; i++)
        if (indegree[i] == 0) queue.add(i);
    
    List<Integer> order = new ArrayList<>();
    while (!queue.isEmpty()) {
        int node = queue.poll();
        order.add(node);
        for (int neighbor : adj.get(node)) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) queue.add(neighbor);
        }
    }
    return order.size() == n ? order : Collections.emptyList(); // empty = cycle
}
\`\`\`

**Key**: If result has fewer than n nodes → cycle exists in directed graph.

### Use Cases for Topological Sort
- Course prerequisites (Course Schedule)
- Build order / dependency resolution
- Alien Dictionary`,
        resources: [
          { label: "Cycle Detection — Striver", url: "https://youtube.com", type: "video" },
          { label: "Course Schedule", url: "https://leetcode.com/problems/course-schedule/", type: "practice" },
          { label: "Course Schedule II", url: "https://leetcode.com/problems/course-schedule-ii/", type: "practice" },
        ],
        quiz: [
          { q: "In undirected graph cycle detection, a cycle is found when?", options: ["A visited neighbor is the parent", "A visited neighbor is NOT the parent", "All neighbors are visited", "No neighbors are visited"], answer: 1, explanation: "If we visit a neighbor that's already visited and it's not our parent → back edge → cycle." },
          { q: "Kahn's algorithm detects a cycle when?", options: ["Queue becomes empty too early", "Result has fewer than n nodes", "Indegree is always 0", "All nodes have same indegree"], answer: 1, explanation: "If we can't process all n nodes, remaining nodes form a cycle (indegrees never reach 0)." },
        ],
      },
      {
        id: "qr10_3", title: "Shortest Path & MST", difficulty: "Hard", readTime: 7,
        content: `## Dijkstra's Algorithm

Shortest path from source to all nodes (non-negative weights):

\`\`\`java
int[] dijkstra(List<List<int[]>> adj, int src, int n) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    // Min heap: [distance, node]
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.add(new int[]{0, src});
    
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int d = curr[0], u = curr[1];
        if (d > dist[u]) continue; // skip outdated entries
        for (int[] edge : adj.get(u)) {
            int v = edge[0], w = edge[1];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.add(new int[]{dist[v], v});
            }
        }
    }
    return dist;
}
// O((V + E) log V)
\`\`\`

---

## Union-Find (DSU)

\`\`\`java
int[] parent, rank;
int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]); // path compression
    return parent[x];
}
boolean union(int x, int y) {
    int px = find(x), py = find(y);
    if (px == py) return false; // already connected
    if (rank[px] < rank[py]) { parent[px] = py; }
    else if (rank[px] > rank[py]) { parent[py] = px; }
    else { parent[py] = px; rank[px]++; }
    return true;
}
\`\`\`

---

## Kruskal's MST

\`\`\`java
// Sort edges by weight, add if doesn't form cycle (Union-Find)
Arrays.sort(edges, (a, b) -> a[2] - b[2]);
int mstWeight = 0, edgesUsed = 0;
for (int[] edge : edges) {
    if (union(edge[0], edge[1])) {
        mstWeight += edge[2];
        if (++edgesUsed == n - 1) break;
    }
}
// O(E log E)
\`\`\`

### Algorithm Selection Guide

| Scenario | Algorithm |
|----------|-----------|
| Unweighted shortest path | BFS |
| Non-negative weights | Dijkstra |
| Negative weights | Bellman-Ford |
| All pairs shortest path | Floyd-Warshall |
| Minimum spanning tree | Kruskal or Prim |
| Connected components | Union-Find or DFS |`,
        resources: [
          { label: "Dijkstra — Striver", url: "https://youtube.com", type: "video" },
          { label: "Network Delay Time", url: "https://leetcode.com/problems/network-delay-time/", type: "practice" },
          { label: "MST - Kruskal's", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "Dijkstra's algorithm fails when?", options: ["Graph is large", "Edges have negative weights", "Graph is undirected", "Graph is dense"], answer: 1, explanation: "Negative weights can cause Dijkstra to miss shorter paths. Use Bellman-Ford instead." },
          { q: "Union-Find with path compression + union by rank gives?", options: ["O(n) per operation", "O(log n) per operation", "Nearly O(1) amortized (inverse Ackermann)", "O(n²) per operation"], answer: 2, explanation: "With both optimizations, each operation is O(α(n)) ≈ O(1) amortized." },
        ],
      },
      {
        id: "qr10_4", title: "Top 20 Graph Problems", difficulty: "Medium", readTime: 4,
        content: `## Top 20 Graph Interview Problems

| # | Problem | Algorithm | Difficulty |
|---|---------|-----------|------------|
| 1 | Number of Islands | BFS/DFS | Medium |
| 2 | Clone Graph | BFS + HashMap | Medium |
| 3 | Course Schedule I | Topological Sort | Medium |
| 4 | Course Schedule II | Kahn's BFS | Medium |
| 5 | Pacific Atlantic Water Flow | Multi-source DFS | Medium |
| 6 | Rotting Oranges | Multi-source BFS | Medium |
| 7 | 01 Matrix | Multi-source BFS | Medium |
| 8 | Network Delay Time | Dijkstra | Medium |
| 9 | Cheapest Flights K Stops | Modified Dijkstra/BFS | Medium |
| 10 | Word Ladder | BFS | Hard |
| 11 | Alien Dictionary | Topological Sort | Hard |
| 12 | Graph Valid Tree | Union-Find / DFS | Medium |
| 13 | Number of Connected Components | Union-Find / DFS | Medium |
| 14 | Redundant Connection | Union-Find | Medium |
| 15 | Critical Connections | Tarjan's | Hard |
| 16 | Accounts Merge | Union-Find | Medium |
| 17 | Surrounded Regions | Border DFS | Medium |
| 18 | Swim in Rising Water | Binary Search + BFS | Hard |
| 19 | Min Cost to Connect Cities | MST (Kruskal) | Medium |
| 20 | Shortest Path in Grid | BFS / Dijkstra | Medium |

### Multi-Source BFS Pattern

Start BFS from ALL sources simultaneously (Rotting Oranges, 01 Matrix):
\`\`\`java
// Add ALL sources to queue initially
for (all source cells) queue.add(cell);
// Standard BFS from there
\`\`\``,
        resources: [
          { label: "Graph Problems Playlist", url: "https://youtube.com", type: "video" },
          { label: "LeetCode Graph Tag", url: "https://leetcode.com/tag/graph/", type: "practice" },
        ],
        quiz: [
          { q: "Rotting Oranges uses what graph technique?", options: ["DFS", "Multi-source BFS", "Dijkstra", "Topological Sort"], answer: 1, explanation: "All rotten oranges are sources — add them all to queue initially, BFS outward simultaneously." },
          { q: "Word Ladder finds shortest transformation using?", options: ["DFS", "BFS", "DP", "Greedy"], answer: 1, explanation: "BFS guarantees shortest path. Each word is a node, edges connect words differing by one letter." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 11: DYNAMIC PROGRAMMING REVISION MAP
  // ============================
  {
    id: "qr11", title: "Dynamic Programming Revision Map", emoji: "🧩",
    topics: [
      {
        id: "qr11_1", title: "DP Pattern Identification", difficulty: "Medium", readTime: 6,
        content: `## DP Pattern Identification

### When to Use DP

Look for these keywords in problem statements:

| Keyword | DP Type |
|---------|---------|
| "Count the number of ways" | Counting DP |
| "Minimum cost/operations" | Optimization DP |
| "Maximum value/profit" | Optimization DP |
| "Is it possible?" (Yes/No) | Feasibility DP |
| "Longest/Shortest subsequence" | Subsequence DP |

### DP vs Greedy vs Backtracking

\`\`\`
Greedy: Each local choice is globally optimal
DP: Overlapping subproblems + optimal substructure
Backtracking: Need all solutions, no optimal substructure
\`\`\`

### Top-Down vs Bottom-Up

\`\`\`java
// Top-Down (Memoization)
int[] memo = new int[n + 1];
Arrays.fill(memo, -1);
int solve(int n) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = solve(n-1) + solve(n-2);
}

// Bottom-Up (Tabulation)
int[] dp = new int[n + 1];
dp[0] = 0; dp[1] = 1;
for (int i = 2; i <= n; i++)
    dp[i] = dp[i-1] + dp[i-2];
return dp[n];

// Space Optimized
int prev2 = 0, prev1 = 1;
for (int i = 2; i <= n; i++) {
    int curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
}
return prev1;
\`\`\`

### 5-Step DP Framework

1. **Define state**: What information defines a subproblem?
2. **Recurrence relation**: How does current state relate to smaller states?
3. **Base case**: What are the trivial solutions?
4. **Computation order**: Bottom-up? Top-down?
5. **Extract answer**: Where in the DP table is the answer?`,
        resources: [
          { label: "DP Patterns — Striver", url: "https://youtube.com", type: "video" },
          { label: "Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/", type: "practice" },
          { label: "DP Roadmap", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "DP is used when a problem has?", options: ["Greedy choice property", "Overlapping subproblems + optimal substructure", "No subproblems", "Random choices"], answer: 1, explanation: "DP requires overlapping subproblems (same computations repeated) and optimal substructure." },
          { q: "Space optimization reduces 1D DP from O(n) to?", options: ["O(n²)", "O(log n)", "O(1)", "O(n)"], answer: 2, explanation: "If current state only depends on previous 1-2 states, keep only those variables → O(1) space." },
        ],
      },
      {
        id: "qr11_2", title: "1D & 2D DP Patterns", difficulty: "Medium", readTime: 7,
        content: `## 1D DP Patterns

### House Robber
\`\`\`java
// Can't rob adjacent houses. Max money?
int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;
    for (int num : nums) {
        int curr = Math.max(prev1, prev2 + num);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}
\`\`\`

### Decode Ways
\`\`\`java
// "226" → "BZ"(2,26), "VF"(22,6), "BBF"(2,2,6) = 3 ways
int numDecodings(String s) {
    if (s.charAt(0) == '0') return 0;
    int prev2 = 1, prev1 = 1;
    for (int i = 1; i < s.length(); i++) {
        int curr = 0;
        if (s.charAt(i) != '0') curr += prev1;
        int twoDigit = Integer.parseInt(s.substring(i-1, i+1));
        if (twoDigit >= 10 && twoDigit <= 26) curr += prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}
\`\`\`

---

## 2D DP Patterns

### Unique Paths
\`\`\`java
int uniquePaths(int m, int n) {
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            dp[j] += dp[j-1];
    return dp[n-1];
}
\`\`\`

### Minimum Path Sum
\`\`\`java
int minPathSum(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 && j == 0) continue;
            else if (i == 0) grid[i][j] += grid[i][j-1];
            else if (j == 0) grid[i][j] += grid[i-1][j];
            else grid[i][j] += Math.min(grid[i-1][j], grid[i][j-1]);
        }
    }
    return grid[m-1][n-1];
}
\`\`\``,
        resources: [
          { label: "House Robber", url: "https://leetcode.com/problems/house-robber/", type: "practice" },
          { label: "Unique Paths", url: "https://leetcode.com/problems/unique-paths/", type: "practice" },
          { label: "Minimum Path Sum", url: "https://leetcode.com/problems/minimum-path-sum/", type: "practice" },
        ],
        quiz: [
          { q: "House Robber's recurrence is?", options: ["dp[i] = dp[i-1] + nums[i]", "dp[i] = max(dp[i-1], dp[i-2] + nums[i])", "dp[i] = min(dp[i-1], dp[i-2])", "dp[i] = dp[i-1] * nums[i]"], answer: 1, explanation: "Either skip this house (dp[i-1]) or rob it (dp[i-2] + nums[i]). Take the max." },
          { q: "Unique Paths can be space-optimized to?", options: ["O(m×n)", "O(m+n)", "O(n)", "O(1)"], answer: 2, explanation: "Only need the previous row — single 1D array of size n suffices." },
        ],
      },
      {
        id: "qr11_3", title: "Knapsack, LCS & LIS Patterns", difficulty: "Hard", readTime: 8,
        content: `## 0/1 Knapsack

\`\`\`java
int knapsack(int[] weights, int[] values, int W) {
    int n = weights.length;
    int[] dp = new int[W + 1];
    for (int i = 0; i < n; i++)
        for (int w = W; w >= weights[i]; w--)  // reverse to avoid reuse
            dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    return dp[W];
}
\`\`\`

### Unbounded Knapsack (Coin Change)

\`\`\`java
int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; i++)
        for (int coin : coins)
            if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}
\`\`\`

---

## Longest Common Subsequence (LCS)

\`\`\`java
int lcs(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    int[] dp = new int[n + 1];
    for (int i = 1; i <= m; i++) {
        int prev = 0;
        for (int j = 1; j <= n; j++) {
            int temp = dp[j];
            if (s1.charAt(i-1) == s2.charAt(j-1)) dp[j] = prev + 1;
            else dp[j] = Math.max(dp[j], dp[j-1]);
            prev = temp;
        }
    }
    return dp[n];
}
\`\`\`

---

## Longest Increasing Subsequence (LIS)

\`\`\`java
// O(n log n) with patience sorting
int lengthOfLIS(int[] nums) {
    List<Integer> tails = new ArrayList<>();
    for (int num : nums) {
        int pos = Collections.binarySearch(tails, num);
        if (pos < 0) pos = -(pos + 1);
        if (pos == tails.size()) tails.add(num);
        else tails.set(pos, num);
    }
    return tails.size();
}
\`\`\`

### DP Pattern Map

| Pattern | Example Problems |
|---------|-----------------|
| 0/1 Knapsack | Subset Sum, Partition Equal, Target Sum |
| Unbounded Knapsack | Coin Change, Rod Cutting |
| LCS | Edit Distance, Min Deletions |
| LIS | Russian Dolls, Longest Chain |
| Grid DP | Unique Paths, Min Path Sum |`,
        resources: [
          { label: "0/1 Knapsack — Striver", url: "https://youtube.com", type: "video" },
          { label: "Coin Change", url: "https://leetcode.com/problems/coin-change/", type: "practice" },
          { label: "LCS", url: "https://leetcode.com/problems/longest-common-subsequence/", type: "practice" },
          { label: "LIS", url: "https://leetcode.com/problems/longest-increasing-subsequence/", type: "practice" },
        ],
        quiz: [
          { q: "In 0/1 Knapsack, why iterate weights in reverse?", options: ["Faster", "Prevents using same item twice", "Required by language", "Gives minimum"], answer: 1, explanation: "Reverse iteration ensures each item is used at most once in the 1D space-optimized version." },
          { q: "LIS in O(n log n) uses?", options: ["Merge sort", "Binary search on tails array", "Two pointers", "Hash map"], answer: 1, explanation: "Maintain a 'tails' array. Binary search to find the position to replace or extend." },
        ],
      },
      {
        id: "qr11_4", title: "Top 30 DP Problems", difficulty: "Hard", readTime: 5,
        content: `## Top 30 Most Asked DP Problems

### Easy-Medium
| # | Problem | Pattern |
|---|---------|---------|
| 1 | Climbing Stairs | Fibonacci |
| 2 | House Robber I & II | 1D DP |
| 3 | Coin Change | Unbounded Knapsack |
| 4 | Maximum Subarray | Kadane's |
| 5 | Decode Ways | 1D DP |
| 6 | Unique Paths I & II | Grid DP |
| 7 | Minimum Path Sum | Grid DP |
| 8 | Jump Game I & II | 1D DP / Greedy |
| 9 | Longest Palindromic Substring | Interval DP |
| 10 | Word Break | 1D DP |

### Medium-Hard
| # | Problem | Pattern |
|---|---------|---------|
| 11 | LCS | String DP |
| 12 | Edit Distance | String DP |
| 13 | LIS | Patience Sort |
| 14 | 0/1 Knapsack | Knapsack |
| 15 | Partition Equal Subset Sum | Subset Sum |
| 16 | Target Sum | Count Subsets |
| 17 | Wildcard Matching | String DP |
| 18 | Regular Expression | String DP |
| 19 | Longest Common Substring | String DP |
| 20 | Coin Change II (ways) | Unbounded Knapsack |

### Hard
| # | Problem | Pattern |
|---|---------|---------|
| 21 | Burst Balloons | Interval DP |
| 22 | Palindrome Partitioning II | Interval DP |
| 23 | Matrix Chain Multiplication | Interval DP |
| 24 | Interleaving Strings | 2D DP |
| 25 | Distinct Subsequences | String DP |
| 26 | Stock Buy-Sell (all variants) | State Machine DP |
| 27 | Longest Valid Parentheses | 1D DP / Stack |
| 28 | Cherry Pickup | 3D DP |
| 29 | Word Break II | DP + Backtrack |
| 30 | Egg Drop Problem | Binary Search + DP |

### Stock Buy-Sell State Machine
\`\`\`
State 0 (no stock): max(stay, sell)
State 1 (holding stock): max(stay, buy)
Transitions depend on variant (1 transaction, k transactions, cooldown, fee)
\`\`\``,
        resources: [
          { label: "DP Problems Playlist — Striver", url: "https://youtube.com", type: "video" },
          { label: "Edit Distance", url: "https://leetcode.com/problems/edit-distance/", type: "practice" },
          { label: "Burst Balloons", url: "https://leetcode.com/problems/burst-balloons/", type: "practice" },
        ],
        quiz: [
          { q: "Edit Distance between 'horse' and 'ros' involves what operations?", options: ["Only insert", "Insert, delete, replace", "Only delete", "Only replace"], answer: 1, explanation: "Edit distance allows insert, delete, and replace operations to transform one string into another." },
          { q: "Stock Buy-Sell problems are best modeled as?", options: ["Greedy", "State Machine DP", "Graph traversal", "Binary search"], answer: 1, explanation: "Different states (holding/not holding) with transitions (buy/sell/cooldown) form a state machine." },
        ],
      },
    ],
  },
  // ============================
  // MODULE 12: FINAL INTERVIEW BLITZ
  // ============================
  {
    id: "qr12", title: "Final Interview Blitz", emoji: "🏆",
    topics: [
      {
        id: "qr12_1", title: "Problem Pattern Recognition Sheet", difficulty: "Medium", readTime: 6,
        content: `## Keyword → Pattern Quick Reference

| Keyword in Problem | Pattern to Apply |
|---|---|
| "Maximum subarray" | Kadane's Algorithm |
| "Top K" / "K-th largest" | Heap (Min Heap of size K) |
| "Shortest path (unweighted)" | BFS |
| "Shortest path (weighted)" | Dijkstra |
| "Connected components" | Union-Find / DFS |
| "All permutations/subsets" | Backtracking |
| "Count ways" | DP (counting) |
| "Minimum cost" | DP or Greedy |
| "Sorted array + search" | Binary Search |
| "Contiguous subarray" | Sliding Window or Prefix Sum |
| "Palindrome" | Two Pointer / Expand Around Center |
| "Anagram" | Frequency Count |
| "Valid brackets" | Stack |
| "Next greater/smaller" | Monotonic Stack |
| "Level-by-level" | BFS |
| "Prefix/word search" | Trie |
| "Interval overlap" | Sort + Greedy |
| "Maximum/minimum with constraints" | Binary Search on Answer |
| "Is it possible?" | DP (feasibility) or BFS |
| "Cycle detection" | Floyd's / DFS coloring |

### The 3-Step Framework

1. **Read & Identify**: What keywords suggest which pattern?
2. **Verify**: Does the pattern's precondition hold? (sorted? DAG? overlapping subproblems?)
3. **Template**: Apply the standard template, adapt to constraints.`,
        resources: [
          { label: "Pattern Recognition Guide", url: "https://youtube.com", type: "video" },
          { label: "14 Coding Patterns", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "Problem says 'find the minimum window containing all characters.' Pattern?", options: ["Two Pointer", "Sliding Window + HashMap", "DP", "Binary Search"], answer: 1, explanation: "Variable-size sliding window with character frequency tracking." },
          { q: "'Find the number of islands in a grid.' Pattern?", options: ["DP", "Sliding Window", "BFS/DFS on grid", "Binary Search"], answer: 2, explanation: "Treat the grid as a graph. Each island is a connected component found by BFS/DFS." },
        ],
      },
      {
        id: "qr12_2", title: "Edge Cases & Optimization Framework", difficulty: "Medium", readTime: 5,
        content: `## Edge Case Checklist

Always check these before submitting:

### Input Edge Cases
- **Empty input**: [], "", null, n=0
- **Single element**: [5], "a", n=1
- **Two elements**: Tests basic logic without complexity
- **All same elements**: [3,3,3,3]
- **Already sorted / reverse sorted**
- **Negative numbers**: [-1, -5, 3]
- **Integer overflow**: MAX_VALUE + 1, multiplication overflow
- **Duplicates**: How does your solution handle them?

### Boundary Cases
- First/last element is the answer
- Answer doesn't exist → return -1, false, empty
- Maximum constraints (n = 10⁵) → check TLE

---

## Brute Force → Optimal Framework

### Step 1: Brute Force
Write the most straightforward solution. Don't optimize yet.
\`\`\`
Two Sum brute force: O(n²) — check all pairs
\`\`\`

### Step 2: Identify Bottleneck
What operation is repeated unnecessarily?
\`\`\`
"For each element, searching for complement" → O(n) per search
\`\`\`

### Step 3: Apply Technique
| Bottleneck | Optimization |
|---|---|
| Repeated search | Hash Map → O(1) lookup |
| Sorting for queries | Sort once + Binary Search |
| Nested loops | Two Pointer / Sliding Window |
| Recomputing subproblems | DP / Memoization |
| Brute force on answer | Binary Search on Answer |

### Step 4: Verify
\`\`\`
Two Sum optimized: O(n) — HashMap stores seen values
\`\`\``,
        resources: [
          { label: "How to Approach Problems", url: "https://youtube.com", type: "video" },
          { label: "Common Edge Cases", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "What's the most commonly forgotten edge case?", options: ["Large input", "Empty input / single element", "Negative numbers", "Even-length arrays"], answer: 1, explanation: "Empty input and single element are the most commonly forgotten, yet they cause crashes and wrong answers." },
          { q: "The optimization path for repeated search operations is?", options: ["Sort the array", "Use a HashMap for O(1) lookup", "Use brute force", "Increase memory"], answer: 1, explanation: "If you're searching for elements repeatedly, store them in a HashMap for O(1) lookup." },
        ],
      },
      {
        id: "qr12_3", title: "Clean Code & Communication Tips", difficulty: "Easy", readTime: 5,
        content: `## Writing Clean Interview Code

### Naming
\`\`\`java
// Bad
int a = 0, b = 0;
for (int i : x) { ... }

// Good
int maxProfit = 0, minPrice = Integer.MAX_VALUE;
for (int price : prices) { ... }
\`\`\`

### Modularity
\`\`\`java
// Bad — everything in one function
// Good — extract helper functions
boolean isValid(int row, int col) { return row >= 0 && row < m && col >= 0 && col < n; }
\`\`\`

### Avoid Deep Nesting
\`\`\`java
// Bad
if (x) { if (y) { if (z) { ... } } }

// Good — early returns
if (!x) return;
if (!y) return;
if (!z) return;
// main logic here
\`\`\`

---

## Think-Aloud Protocol

### The STAR Method for Coding Interviews

1. **State** the problem in your own words
2. **Think** about approach — discuss 2-3 options with tradeoffs
3. **Approach** — pick one and explain why
4. **Run** through an example before coding

### Communication Template

\`\`\`
"I see this is a [pattern] problem because [keywords/constraints].
My first thought is [brute force] which would be O(X).
We can optimize using [technique] because [reason].
Let me trace through an example: [walk through]
The time complexity would be O(Y) and space O(Z).
Let me code this up."
\`\`\`

### Common Interview Mistakes

1. **Not clarifying the problem** — always ask about edge cases, constraints
2. **Jumping straight to code** — discuss approach first
3. **Not testing** — trace through at least one example
4. **Ignoring edge cases** — empty input, single element
5. **Over-engineering** — keep it simple, clean, and correct
6. **Silent coding** — always explain your thought process`,
        resources: [
          { label: "How to ACE Coding Interviews", url: "https://youtube.com", type: "video" },
          { label: "Clean Code Tips", url: "https://geeksforgeeks.org", type: "article" },
        ],
        quiz: [
          { q: "What should you do BEFORE writing any code in an interview?", options: ["Start coding immediately", "Discuss approach and trace an example", "Ask for hints", "Write pseudocode only"], answer: 1, explanation: "Always discuss your approach, explain tradeoffs, and trace through an example before coding." },
          { q: "The biggest interview mistake is?", options: ["Slow typing", "Not clarifying the problem", "Using wrong language", "Not knowing syntax"], answer: 1, explanation: "Not clarifying constraints, edge cases, and expected behavior leads to solving the wrong problem." },
        ],
      },
      {
        id: "qr12_4", title: "7-Day Revision Plan & Mock Strategy", difficulty: "Easy", readTime: 6,
        content: `## 7-Day Final Revision Sprint

### Day 1: Fundamentals (3-4 hours)
- Module 1: Complexity Rapid Recall
- Module 2: Array Patterns
- Module 3: String Patterns
- Solve: 10 array + 5 string problems

### Day 2: Core DS (3-4 hours)
- Module 4: Linked List
- Module 5: Stack & Queue
- Module 6: Hashing
- Solve: 5 LL + 5 Stack + 5 Hash problems

### Day 3: Search & Trees (3-4 hours)
- Module 7: Binary Search
- Module 8: Trees & BST
- Solve: 5 BS + 10 Tree problems

### Day 4: Advanced DS (3-4 hours)
- Module 9: Heap & Greedy
- Module 10: Graph Theory
- Solve: 5 Heap + 10 Graph problems

### Day 5: DP Deep Dive (4-5 hours)
- Module 11: Complete DP revision
- Solve: 15 DP problems (5 easy, 5 medium, 5 hard)

### Day 6: Mixed Practice (4-5 hours)
- Module 12: Pattern recognition + edge cases
- Solve: 20 mixed problems (random topics, timed)
- Review all wrong answers

### Day 7: Mock & Review (3-4 hours)
- Full mock interview (2 problems, 45 min each)
- Review weak areas from all modules
- Re-solve problems you got wrong during the week

---

## Mock Interview Tips

### Format
- 2 problems in 45-90 minutes
- Problem 1: Medium (20-25 min)
- Problem 2: Medium-Hard (25-35 min)

### Self-Assessment Checklist
- ✅ Clarified the problem before coding
- ✅ Discussed brute force → optimal approach
- ✅ Wrote clean, readable code
- ✅ Tested with at least 2 examples
- ✅ Handled edge cases
- ✅ Analyzed time and space complexity
- ✅ Communicated throughout

### After Each Mock
1. Was your approach correct?
2. Did you identify the pattern quickly?
3. Was your code clean and bug-free?
4. Did you miss any edge cases?
5. Could you have solved it faster?

**Remember**: The goal is progress, not perfection. Each mock reveals weaknesses to fix.`,
        resources: [
          { label: "Mock Interview Preparation", url: "https://youtube.com", type: "video" },
          { label: "7-Day Revision Guide", url: "https://geeksforgeeks.org", type: "article" },
          { label: "LeetCode Contest", url: "https://leetcode.com/contest/", type: "practice" },
        ],
        quiz: [
          { q: "Which day in the sprint is dedicated to DP only?", options: ["Day 1", "Day 3", "Day 5", "Day 7"], answer: 2, explanation: "Day 5 is the DP deep dive — it's the hardest topic and needs a full day of focused practice." },
          { q: "In a mock interview, what should you do first?", options: ["Start coding", "Clarify the problem and constraints", "Write test cases", "Draw diagrams"], answer: 1, explanation: "Always clarify the problem, ask about edge cases and constraints before discussing your approach." },
        ],
      },
    ],
  },
];
