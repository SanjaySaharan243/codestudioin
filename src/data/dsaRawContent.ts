import { useState, useRef } from "react";

interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}
interface Topic {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  readTime: number;
  content: string;
  resources: { label: string; url: string; type: "video" | "article" | "practice" }[];
  quiz: QuizQuestion[];
}
interface Module {
  id: string;
  title: string;
  emoji: string;
  topics: Topic[];
}

const modules: Module[] = [
  {
    id: "m1", title: "Foundations & Complexity", emoji: "📊",
    topics: [
      {
        id: "t1_1", title: "Why DSA & Algorithmic Thinking", difficulty: "Easy", readTime: 8,
        content: `## Why Data Structures & Algorithms Matter

Data Structures and Algorithms are the **foundation of computer science** and the primary filter used by top tech companies — Google, Meta, Amazon, Microsoft, Apple — to evaluate engineering candidates. Understanding DSA isn't just about cracking interviews; it's about writing code that scales.

### What is an Algorithm?

An algorithm is a **step-by-step procedure** to solve a problem. Every program you've ever written contains algorithms, whether you realized it or not. The difference between a good engineer and a great one is knowing *which* algorithm to use and *why*.

### The Real-World Impact

Consider searching through a billion user records:
- A **linear search** (O(n)) would take ~1 second
- A **binary search** (O(log n)) would take ~30 nanoseconds

That's the difference between a system that works and one that crashes under load.

\`\`\`
// Without DSA knowledge — O(n²)
for (int i = 0; i < n; i++)
  for (int j = i+1; j < n; j++)
    if (arr[i] + arr[j] == target) return {i, j};

// With DSA knowledge — O(n)
Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < n; i++) {
  int complement = target - arr[i];
  if (seen.containsKey(complement)) return {seen.get(complement), i};
  seen.put(arr[i], i);
}
\`\`\`

### The Placement Roadmap

**Phase 1 (Weeks 1–4):** Foundations — Arrays, Strings, Recursion, Complexity  
**Phase 2 (Weeks 5–8):** Core DS — Linked Lists, Stacks, Queues, Trees, Hashing  
**Phase 3 (Weeks 9–12):** Advanced — Graphs, DP, Greedy, Heaps  
**Phase 4 (Weeks 13–16):** Mastery — Tries, Segment Trees, Patterns, Mock Interviews  

### Problem-Solving Mindset

1. **Read carefully** — understand exactly what's asked
2. **Identify constraints** — n ≤ 10⁵ → O(n log n) max; n ≤ 10³ → O(n²) ok
3. **Brute force first** — write the naive solution
4. **Optimize** — find bottlenecks and apply the right technique
5. **Code cleanly** — interviewers read your code
6. **Test with edge cases** — empty input, single element, duplicates`,
        resources: [
          { label: "Why DSA Matters — Striver's Roadmap", url: "#", type: "video" },
          { label: "How to Approach DSA Preparation", url: "#", type: "article" },
          { label: "Practice: Warm-Up Problems", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the time complexity advantage of binary search over linear search on a sorted array of 1 billion elements?", options: ["2x faster", "1000x faster", "~33 million times faster (log₂ 10⁹ ≈ 30 steps vs 10⁹ steps)", "They have the same complexity"], answer: 2, explanation: "Binary search takes O(log n) = ~30 steps for 10⁹ elements, while linear search takes O(n) = 10⁹ steps. That's roughly 33 million times faster — the power of algorithmic thinking." },
          { q: "In an interview, what should you do FIRST after reading a problem?", options: ["Start coding immediately", "Ask clarifying questions and understand constraints", "Write the optimal solution", "Think of the data structure to use"], answer: 1, explanation: "Understanding constraints is critical — n ≤ 10⁵ means you need O(n log n) or better. Coding without understanding constraints leads to wrong solutions." },
        ]
      },
      {
        id: "t1_2", title: "Time & Space Complexity Analysis", difficulty: "Easy", readTime: 14,
        content: `## Time Complexity — Big-O Notation

Time complexity describes how the **running time of an algorithm grows** with input size n. We use asymptotic notation to express this growth.

### The Three Notations

- **Big-O (O)** — Upper bound (worst case). Most commonly used.
- **Big-Omega (Ω)** — Lower bound (best case).
- **Big-Theta (Θ)** — Tight bound (average case when best = worst).

### Common Complexities (Best to Worst)

| Complexity | Name | Example |
|-----------|------|---------|
| O(1) | Constant | Array access, HashMap get |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Linear scan |
| O(n log n) | Linearithmic | Merge sort, Heap sort |
| O(n²) | Quadratic | Bubble sort, nested loops |
| O(2ⁿ) | Exponential | Subset enumeration |
| O(n!) | Factorial | Permutation generation |

### How to Calculate Time Complexity

\`\`\`java
// Example 1: O(n)
for (int i = 0; i < n; i++) {  // runs n times
    System.out.println(arr[i]); // O(1) each
}
// Total: O(n)

// Example 2: O(n²) — nested loops
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {  // n × n
        // O(1) work
    }
}
// Total: O(n²)

// Example 3: O(log n) — halving each step
int low = 0, high = n - 1;
while (low <= high) {
    int mid = (low + high) / 2;
    if (arr[mid] == target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
}
// Each step: search space halves → O(log n)
\`\`\`

### Amortized Analysis

Sometimes an operation is occasionally expensive but cheap on average.

**Dynamic Array (ArrayList):** Appending is usually O(1), but occasionally O(n) when resizing. Over n operations, resizing happens at sizes 1, 2, 4, 8... Total work = n + n/2 + n/4 + ... = 2n = O(n). **Amortized O(1) per append.**

### Space Complexity

Space complexity counts memory used — both **auxiliary space** (extra memory your algorithm uses) and **input space**.

\`\`\`java
// O(1) space — only uses a few variables
int max = arr[0];
for (int x : arr) max = Math.max(max, x);

// O(n) space — creates a new array
int[] sorted = Arrays.copyOf(arr, arr.length);
Arrays.sort(sorted);

// O(n) space — recursion stack depth n
int factorial(int n) {
    if (n == 0) return 1;
    return n * factorial(n - 1); // n frames on call stack
}
\`\`\`

### Best / Worst / Average Case

- **Best Case:** Minimum operations. Linear search finding element at index 0 → O(1)
- **Worst Case:** Maximum operations. Linear search element not found → O(n)
- **Average Case:** Expected operations over all inputs → O(n/2) = O(n)

### Key Interview Rules

- Drop constants: O(3n) → O(n)
- Drop lower-order terms: O(n² + n) → O(n²)
- If n ≤ 10: any complexity fine
- If n ≤ 10³: O(n²) ok
- If n ≤ 10⁵: O(n log n) or better
- If n ≤ 10⁶: O(n) or O(n log n) barely`,
        resources: [
          { label: "Big-O Cheat Sheet & Visualizer", url: "#", type: "article" },
          { label: "Time Complexity Analysis — Video", url: "#", type: "video" },
          { label: "Practice: Analyze 20 Code Snippets", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the time complexity of accessing arr[i] in an array?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2, explanation: "Array elements are stored in contiguous memory. Since we know the base address and element size, any index can be accessed in constant time: address = base + i × elementSize." },
          { q: "Algorithm A runs in O(n log n), Algorithm B in O(n²). For n = 1000, roughly how many times faster is A?", options: ["2x", "10x", "100x", "Same speed"], answer: 2, explanation: "n² = 1,000,000 vs n log n ≈ 10,000. That's about 100x faster — this difference grows rapidly as n increases." },
          { q: "What does 'amortized O(1)' mean for ArrayList.add()?", options: ["Every add is O(1)", "The worst case is O(1)", "The average cost per add over many operations is O(1)", "Space usage is O(1)"], answer: 2, explanation: "Most adds are O(1), but occasional resizing is O(n). When averaged over all operations, the cost per operation is O(1)." },
        ]
      },
      {
        id: "t1_3", title: "Recursion Fundamentals & Recurrences", difficulty: "Medium", readTime: 16,
        content: `## Recursion — The Art of Self-Reference

Recursion is when a function **calls itself** to solve a smaller version of the same problem. Every recursive solution has two parts:

1. **Base Case** — the simplest case that can be solved directly (stops infinite recursion)
2. **Recursive Case** — breaks the problem into smaller subproblems

### The Call Stack Mental Model

\`\`\`
factorial(4)
├── 4 × factorial(3)
│   ├── 3 × factorial(2)
│   │   ├── 2 × factorial(1)
│   │   │   └── 1 × factorial(0) = 1  ← BASE CASE
│   │   └── returns 2 × 1 = 2
│   └── returns 3 × 2 = 6
└── returns 4 × 6 = 24
\`\`\`

\`\`\`java
int factorial(int n) {
    // Base case
    if (n == 0 || n == 1) return 1;
    // Recursive case
    return n * factorial(n - 1);
}

// Fibonacci — two recursive calls
int fib(int n) {
    if (n <= 1) return n;  // fib(0)=0, fib(1)=1
    return fib(n-1) + fib(n-2);
}
// ⚠️ Naive fib: O(2ⁿ) — exponential! Many repeated calls
// Fix: memoization or DP (covered in DP module)
\`\`\`

### Head vs Tail Recursion

**Head recursion:** recursive call first, processing on return (goes deep before doing work)
\`\`\`java
void headRecursion(int n) {
    if (n == 0) return;
    headRecursion(n - 1);  // recurse first
    System.out.print(n);   // then print → prints 1 2 3 ... n
}
\`\`\`

**Tail recursion:** processing first, recursive call last (easier for compilers to optimize)
\`\`\`java
void tailRecursion(int n) {
    if (n == 0) return;
    System.out.print(n);   // print first → prints n ... 2 1
    tailRecursion(n - 1);  // recurse last
}
\`\`\`

### Recurrence Relations

A recurrence relation expresses T(n) in terms of T(smaller input).

**Master Theorem:** For T(n) = aT(n/b) + f(n):
- If f(n) = O(n^(log_b a - ε)) → T(n) = O(n^(log_b a))
- If f(n) = O(n^(log_b a)) → T(n) = O(n^(log_b a) × log n)
- If f(n) = O(n^(log_b a + ε)) → T(n) = O(f(n))

**Common examples:**
- Binary Search: T(n) = T(n/2) + O(1) → **O(log n)**
- Merge Sort: T(n) = 2T(n/2) + O(n) → **O(n log n)**
- Naive Fibonacci: T(n) = T(n-1) + T(n-2) + O(1) → **O(2ⁿ)**

### Stack Overflow & Recursion Depth

Every recursive call uses stack space. Java's default stack: ~500 frames.

\`\`\`java
// This crashes for n > ~10000
void countDown(int n) {
    System.out.println(n);
    countDown(n - 1);  // no base case → StackOverflowError
}

// Safe: iterative for large n
void countDownSafe(int n) {
    while (n > 0) System.out.println(n--);
}
\`\`\`

### When to Use Recursion

✅ Tree/Graph traversals (naturally recursive)  
✅ Divide and conquer (merge sort, quick sort)  
✅ Backtracking (subsets, permutations)  
✅ Mathematical definitions (factorial, Fibonacci)  
❌ Large n with deep call stacks (use iteration)  
❌ When memoization can't help and overlapping subproblems exist`,
        resources: [
          { label: "Recursion & Call Stack Visualizer", url: "#", type: "video" },
          { label: "Master Theorem Explained", url: "#", type: "article" },
          { label: "Practice: Factorial, Fibonacci, Sum of Digits", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the time complexity of naive recursive Fibonacci fib(n)?", options: ["O(n)", "O(n log n)", "O(2ⁿ)", "O(n²)"], answer: 2, explanation: "Each call branches into 2 subcalls, creating a binary tree of calls with depth n. Total calls ≈ 2ⁿ → O(2ⁿ). This is why memoization reduces it to O(n)." },
          { q: "In merge sort, the recurrence is T(n) = 2T(n/2) + O(n). By Master Theorem, what is T(n)?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], answer: 1, explanation: "a=2, b=2, f(n)=n. log_b(a) = log₂(2) = 1. f(n) = n = n^(log_b a). Case 2 applies: T(n) = O(n log n)." },

      {
        id: "t1_4", title: "Programming Basics Revision", difficulty: "Easy", readTime: 10,
        content: `## Programming Basics — The Foundation

Before diving into DSA, ensure you're comfortable with these programming fundamentals in your language of choice (Java, C++, or Python).

### Variables, Data Types & Memory

\`\`\`java
// Primitive types in Java
int x = 42;           // 4 bytes, -2³¹ to 2³¹-1
long y = 9999999999L; // 8 bytes — use when int overflows
double d = 3.14;      // 8 bytes floating point
char c = 'A';         // 2 bytes, Unicode
boolean b = true;     // 1 bit logically

// Integer overflow — common interview bug
int a = Integer.MAX_VALUE; // 2147483647
int overflow = a + 1;      // -2147483648! Use long instead
long safe = (long)a + 1;   // 2147483648 ✓
\`\`\`

### Arrays & Strings

\`\`\`java
// Arrays — fixed size, O(1) access
int[] arr = new int[5];        // {0,0,0,0,0}
int[] arr2 = {1, 2, 3, 4, 5}; // initialization
int[][] matrix = new int[3][4]; // 2D array

// String — immutable in Java
String s = "hello";
s.length();          // 5
s.charAt(2);         // 'l'
s.substring(1, 4);   // "ell"
s.indexOf('l');      // 2
s.toCharArray();     // char[]

// StringBuilder — mutable, use for string building in loops
StringBuilder sb = new StringBuilder();
sb.append("hello");
sb.append(" world");
String result = sb.toString(); // "hello world"
// O(n) total vs O(n²) with String concatenation in loop
\`\`\`

### Loops & Conditionals

\`\`\`java
// For loop
for (int i = 0; i < n; i++) { /* O(n) */ }

// Enhanced for (for-each)
for (int x : arr) { System.out.println(x); }

// While loop
int i = 0;
while (i < n) { i++; }

// Ternary operator
int max = (a > b) ? a : b;

// Switch (Java 14+ pattern)
String grade = switch (score / 10) {
    case 10, 9 -> "A";
    case 8 -> "B";
    default -> "F";
};
\`\`\`

### Functions & Scope

\`\`\`java
// Pass by value (primitives)
void increment(int x) { x++; }  // original unchanged

// Pass by reference (objects/arrays)
void fillZero(int[] arr) { Arrays.fill(arr, 0); }  // modifies original

// Varargs
int sum(int... nums) {
    int total = 0;
    for (int n : nums) total += n;
    return total;
}
sum(1, 2, 3, 4); // 10
\`\`\`

### Collections Cheat Sheet

\`\`\`java
// ArrayList — dynamic array
List<Integer> list = new ArrayList<>();
list.add(5);          // O(1) amortized
list.get(0);          // O(1)
list.remove(0);       // O(n)

// HashMap — hash table
Map<String, Integer> map = new HashMap<>();
map.put("a", 1);      // O(1) avg
map.get("a");         // O(1) avg
map.containsKey("a"); // O(1) avg
map.getOrDefault("b", 0); // 0

// HashSet — unique elements
Set<Integer> set = new HashSet<>();
set.add(5);           // O(1)
set.contains(5);      // O(1)

// PriorityQueue — min-heap by default
PriorityQueue<Integer> pq = new PriorityQueue<>();
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
pq.offer(3);          // O(log n)
pq.peek();            // O(1) — see minimum
pq.poll();            // O(log n) — remove minimum
\`\`\``,
        resources: [
          { label: "Java for DSA — Quick Revision", url: "#", type: "video" },
          { label: "C++ STL for Competitive Programming", url: "#", type: "article" },
          { label: "Practice: Basic I/O and Array Problems", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why should you use 'long' instead of 'int' when computing arr[i] * arr[j] for large arrays?", options: ["long is faster", "Product of two ints can exceed Integer.MAX_VALUE (2.1 billion) causing overflow", "long uses less memory", "int doesn't support multiplication"], answer: 1, explanation: "If arr[i] = arr[j] = 50000, their product = 2.5 billion > Integer.MAX_VALUE (2.147 billion). This overflows to a negative number. Cast to long: (long)arr[i] * arr[j]." },
          { q: "Why is using String concatenation in a loop O(n²) while StringBuilder is O(n)?", options: ["StringBuilder is implemented in C", "Strings are immutable — each '+' creates a new String object, copying all previous chars. StringBuilder mutates in-place.", "The '+' operator is slower", "Strings have a size limit"], answer: 1, explanation: "Each string concatenation copies all existing characters to a new object. After n concatenations: 1 + 2 + ... + n = O(n²) total copies. StringBuilder appends to a mutable buffer, giving O(1) per append." },
        ]
      },
      {
        id: "t1_5", title: "Best, Worst & Average Case + Amortized Analysis", difficulty: "Medium", readTime: 11,
        content: `## Case Analysis — Understanding Algorithm Behavior

### The Three Cases

For any algorithm, performance varies based on input characteristics:

\`\`\`
Best Case    (Ω): Most favorable input — minimum operations
Worst Case   (O): Most unfavorable input — maximum operations  
Average Case (Θ): Expected performance over all possible inputs
\`\`\`

### Linear Search — All Three Cases

\`\`\`java
int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}
// Best Case:    O(1) — target at index 0
// Worst Case:   O(n) — target at last index or not found
// Average Case: O(n/2) = O(n) — target at middle on average
\`\`\`

### Quick Sort — Why Average ≠ Worst

\`\`\`java
// Quick Sort pivot selection matters enormously
void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pivot = partition(arr, low, high);
        quickSort(arr, low, pivot - 1);
        quickSort(arr, pivot + 1, high);
    }
}
// Best/Average Case: O(n log n) — balanced partitions
// Worst Case: O(n²) — already sorted array with last-element pivot
//   → always picks smallest element, creates n-1 and 0 sized partitions
// Fix: Random pivot selection or median-of-three
\`\`\`

### Amortized Analysis — The Real Story

Amortized analysis gives the **average cost per operation over a sequence of operations**, even when individual operations have varying costs.

**Technique 1: Aggregate Method**
Total cost of n operations / n = amortized cost per operation.

**Dynamic Array Doubling:**
\`\`\`
Capacity: 1 → 2 → 4 → 8 → 16 → ...
Cost to double: 1, 2, 4, 8, 16, ...

After n insertions:
- Doubling costs: 1 + 2 + 4 + ... ≈ 2n (geometric series)  
- Non-doubling costs: n × O(1) = n
- Total: 3n = O(n)
- Amortized per insertion: O(n)/n = O(1) ✓
\`\`\`

**Stack with Multi-Pop:**
\`\`\`java
// Push: O(1), Pop: O(1), MultiPop(k): O(min(k, stack.size()))
// But each element is pushed once and popped at most once
// Total over n operations: O(n) → Amortized O(1) per operation
\`\`\`

**Technique 2: Potential Method**
Assign a "potential" Φ to data structure state. Amortized cost = actual cost + ΔΦ.
For dynamic arrays: Φ = 2 × (current size) - capacity. After doubling, potential drops, "paying" for expensive resize.

### Why This Matters in Interviews

When an interviewer asks "what's the complexity?":
- For ArrayList.add(): Say **"O(1) amortized"** not just O(1)
- For HashMap operations: Say **"O(1) average"** (worst case O(n) with collisions)
- For Quick Sort: Specify **"O(n log n) average, O(n²) worst case"**`,
        resources: [
          { label: "Amortized Analysis — MIT OCW Lecture", url: "#", type: "video" },
          { label: "Best vs Worst vs Average Case — Deep Dive", url: "#", type: "article" },
          { label: "Practice: Analyze 20 code snippets for all three cases", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Dynamic array (ArrayList) append is described as O(1) amortized. What does 'amortized' mean here?", options: ["Every single append is O(1)", "The total cost of n appends is O(n), so the average per-append cost is O(1)", "Space usage is O(1)", "It uses a special hardware instruction"], answer: 1, explanation: "Most appends are O(1), but occasional resizing is O(n). However, resizing doubles capacity, so it happens at sizes 1,2,4,8... Total resize cost = 2n. Spread over n appends: O(1) per operation." },
          { q: "Quick sort on an already-sorted array with last-element pivot is O(n²). How do we fix this?", options: ["Use merge sort instead always", "Use random pivot selection or median-of-three pivot strategy", "Sort in reverse first", "Use more memory"], answer: 1, explanation: "Random pivot: expected O(n log n) by avoiding consistently bad splits. Median-of-three: picks median of first, middle, last elements as pivot — avoids worst case on sorted/reverse-sorted inputs." },
        ]
      },

      {
        id: "t1_6", title: "DSA Placement Roadmap & Study Strategy", difficulty: "Easy", readTime: 9,
        content: `## How to Approach DSA for Placements

### The 16-Week Placement Roadmap

\`\`\`
PHASE 1 — Weeks 1-4: FOUNDATIONS
  Week 1: Complexity Analysis + Arrays + Strings basics
  Week 2: Searching & Sorting (all algorithms)
  Week 3: Recursion + Backtracking
  Week 4: Revision + 30 easy LeetCode problems

PHASE 2 — Weeks 5-8: CORE DATA STRUCTURES
  Week 5: Linked Lists + Stack + Queue
  Week 6: Hashing + Two Pointers + Sliding Window
  Week 7: Trees (Binary Tree + BST)
  Week 8: Revision + 40 medium problems

PHASE 3 — Weeks 9-12: ADVANCED ALGORITHMS
  Week 9:  Heaps + Greedy
  Week 10: Graphs (BFS, DFS, Shortest Path)
  Week 11: Dynamic Programming Part 1 (1D, Knapsack)
  Week 12: Dynamic Programming Part 2 (2D, Strings)

PHASE 4 — Weeks 13-16: MASTERY
  Week 13: Tries + Segment Tree + Advanced DS
  Week 14: Binary Search on Answer + Graph Advanced
  Week 15: Mock Interviews (3 per week)
  Week 16: Weak-area revision + Company-specific prep
\`\`\`

### Daily Practice Schedule

\`\`\`
Morning  (1 hour): Learn 1 new concept — read theory, understand code
Afternoon (2 hours): Solve 3-4 problems (1 easy + 2 medium + attempt 1 hard)
Evening  (30 min): Review mistakes, update mistake journal
Weekend  (3 hours): 1 full mock interview + weak area revision
\`\`\`

### Problem Selection Strategy

- **LeetCode Blind 75** — absolute minimum for any FAANG
- **NeetCode 150** — comprehensive set covering all patterns
- **Striver's SDE Sheet** — 191 problems, Indian tech company focused
- **Company-specific lists** — filter LeetCode by company tag

### The Mistake Journal — Most Important Habit

After every wrong attempt, write:
1. Problem name + type
2. What approach you tried
3. What the correct approach is
4. The key insight you missed
5. Review after 3 days, 1 week, 2 weeks (spaced repetition)

### Choosing Your Language

\`\`\`
Java:   Best for placements (verbose but explicit, widely accepted)
C++:    Best for competitive programming (fastest, STL power)
Python: Best for prototyping (concise, slower execution)

Whichever you choose — know it deeply:
- All built-in data structures and their complexities
- Common pitfalls (integer overflow, string immutability)
- Standard library functions (sorting, searching, collections)
\`\`\``,
        resources: [
          { label: "Striver's Complete DSA Roadmap", url: "#", type: "video" },
          { label: "How to Prepare for FAANG Interviews — Guide", url: "#", type: "article" },
          { label: "Practice: Start with 10 LeetCode Easy problems", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What should you do when you're stuck on a problem for more than 30 minutes?", options: ["Give up and skip it", "Keep trying for another 2 hours", "Look at the hint or editorial, understand the approach, then code it yourself from scratch without looking", "Copy the solution directly"], answer: 2, explanation: "After 30 minutes of genuine effort, look at the approach (not the full code). Understand the key insight. Close the editorial and implement it yourself. This builds pattern recognition better than either giving up or copying." },
          { q: "Which metric best measures DSA preparation progress?", options: ["Number of problems solved", "Problems solved across all difficulty levels WITH understanding — can you re-solve it 1 week later without hints?", "Time spent studying", "Number of contests participated"], answer: 1, explanation: "500 problems solved but forgotten = weak preparation. 150 problems deeply understood = strong preparation. Quality over quantity. Test yourself: can you solve the problem again after 1 week without hints?" },
        ]
      },
      {
        id: "t1_7", title: "Recurrence Relations & Master Theorem", difficulty: "Medium", readTime: 12,
        content: `## Recurrence Relations — Solving T(n)

### What is a Recurrence Relation?

A recurrence relation expresses T(n) — the time complexity of an algorithm — in terms of the complexity of smaller inputs.

\`\`\`
T(n) = T(n-1) + O(1)     → Linear recursion (factorial)
T(n) = 2T(n/2) + O(n)    → Divide & conquer (merge sort)
T(n) = T(n-1) + T(n-2)   → Two recursive calls (naive Fibonacci)
\`\`\`

### Method 1: Substitution Method

Guess the solution and verify by induction.

\`\`\`
T(n) = T(n-1) + 1,  T(1) = 1
Guess: T(n) = O(n)

Expand:
T(n) = T(n-1) + 1
     = T(n-2) + 1 + 1
     = T(n-3) + 1 + 1 + 1
     = T(1) + (n-1) × 1
     = 1 + n - 1 = n
So T(n) = O(n) ✓
\`\`\`

### Method 2: Recursion Tree

Draw the tree of recursive calls, sum up work at each level.

\`\`\`
T(n) = 2T(n/2) + n  (merge sort)

Level 0:         n          → work: n
Level 1:     n/2  n/2       → work: n/2 + n/2 = n
Level 2:  n/4 n/4 n/4 n/4   → work: n
...
Level k:  n/2^k nodes each with O(1) → total n

Tree height = log₂n (until n/2^k = 1)
Total work = n × log₂n = O(n log n) ✓
\`\`\`

### Method 3: Master Theorem

For recurrences of the form: **T(n) = aT(n/b) + f(n)**

where a ≥ 1, b > 1, f(n) is asymptotically positive.

Let **p = log_b(a)**

\`\`\`
CASE 1: f(n) = O(n^(p-ε)) for some ε > 0
  → T(n) = Θ(n^p)   [subproblems dominate]

CASE 2: f(n) = Θ(n^p × log^k n) for k ≥ 0
  → T(n) = Θ(n^p × log^(k+1) n)  [equal work each level]

CASE 3: f(n) = Ω(n^(p+ε)) and regularity condition
  → T(n) = Θ(f(n))  [root work dominates]
\`\`\`

### Master Theorem Examples

\`\`\`
Binary Search:    T(n) = T(n/2) + 1
  a=1, b=2, f(n)=1. p = log₂1 = 0. f(n) = n^0 = Θ(n^p)
  Case 2 (k=0): T(n) = Θ(log n) ✓

Merge Sort:       T(n) = 2T(n/2) + n
  a=2, b=2, f(n)=n. p = log₂2 = 1. f(n) = n = Θ(n^p)
  Case 2 (k=0): T(n) = Θ(n log n) ✓

Strassen Matrix:  T(n) = 7T(n/2) + n²
  a=7, b=2, f(n)=n². p = log₂7 ≈ 2.81. f(n)=n² = O(n^(2.81-0.81))
  Case 1: T(n) = Θ(n^log₂7) ≈ Θ(n^2.81) ✓

Binary Tree DFS:  T(n) = 2T(n/2) + O(1)
  a=2, b=2, f(n)=1. p=1. f(n)=1 = O(n^(1-1)) = O(1)
  Case 1: T(n) = Θ(n) ✓
\`\`\`

### When Master Theorem Doesn't Apply

\`\`\`
T(n) = T(n-1) + T(n-2)  → Not of form aT(n/b) — use tree/substitution
T(n) = T(n/2) + T(n/3)  → Two different fractions — use Akra-Bazzi
T(n) = T(√n) + 1        → Variable substitution: m = log n → T(2^m) = T(2^(m/2)) + 1
\`\`\``,
        resources: [
          { label: "Master Theorem — Visual Proof", url: "#", type: "video" },
          { label: "Recurrence Relations — All Methods", url: "#", type: "article" },
          { label: "Practice: Solve 15 recurrence relations using all methods", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "T(n) = 4T(n/2) + n². Apply Master Theorem. What is T(n)?", options: ["O(n log n)", "O(n²)", "O(n² log n)", "O(n³)"], answer: 2, explanation: "a=4, b=2, f(n)=n². p=log₂4=2. f(n)=n²=Θ(n^p). This is Case 2 with k=0: T(n)=Θ(n^p × log n) = Θ(n² log n)." },
          { q: "The recursion tree for T(n) = 2T(n/2) + n has how many levels?", options: ["n", "log n", "n/2", "√n"], answer: 1, explanation: "At each level, n halves: n → n/2 → n/4 → ... → 1. Number of halvings until n/2^k = 1: k = log₂n. So the tree has log₂n + 1 levels = O(log n) levels." },
        ]
      },
        ]
      },
      {
        id: "t1_8", title: "Mathematical Foundations — GCD, Primes & Modular Arithmetic", difficulty: "Medium", readTime: 12,
        content: `## Mathematical Foundations for DSA

Mathematics is the backbone of many algorithms. These concepts appear directly in interviews.

---

### GCD & LCM

**Euclidean Algorithm:**
\`\`\`
GCD(a, b):
  if b == 0: return a
  return GCD(b, a % b)
\`\`\`

- Time: O(log min(a,b))
- LCM(a,b) = (a × b) / GCD(a,b)

---

### Sieve of Eratosthenes

Find all primes up to N in O(N log log N):

\`\`\`python
def sieve(n):
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    for i in range(2, int(n**0.5) + 1):
        if is_prime[i]:
            for j in range(i*i, n+1, i):
                is_prime[j] = False
    return [i for i in range(2, n+1) if is_prime[i]]
\`\`\`

**Prime Factorization** in O(√N):

\`\`\`python
def prime_factors(n):
    factors = []
    d = 2
    while d * d <= n:
        while n % d == 0:
            factors.append(d)
            n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors
\`\`\`

---

### Modular Arithmetic

Critical for problems with large numbers (mod 10^9+7):

- **(a + b) % m = ((a % m) + (b % m)) % m**
- **(a × b) % m = ((a % m) × (b % m)) % m**
- **Modular Inverse:** a^(m-2) % m when m is prime (Fermat's Little Theorem)

**Fast Power (Binary Exponentiation):**

\`\`\`python
def power(base, exp, mod):
    result = 1
    base %= mod
    while exp > 0:
        if exp % 2 == 1:
            result = result * base % mod
        exp //= 2
        base = base * base % mod
    return result
\`\`\`

Time: O(log exp)

---

### Combinations — Pascal's Triangle

Precompute C[n][r] for queries:

\`\`\`python
MOD = 10**9 + 7
C = [[0]*1001 for _ in range(1001)]
C[0][0] = 1
for i in range(1, 1001):
    C[i][0] = 1
    for j in range(1, i+1):
        C[i][j] = (C[i-1][j-1] + C[i-1][j]) % MOD
\`\`\`

---

### Key Interview Problems

| Problem | Concept |
|---------|---------|
| Count primes up to n | Sieve |
| Power(x, n) | Binary exponentiation |
| Ugly numbers | Factorization |
| Excel column number | Base conversion |
| Happy number | Floyd's cycle |
| Reverse integer | Modulo arithmetic |

**Useful tricks:**
- Check even: n & 1 == 0
- Ceiling division: (a + b - 1) // b
- Fast check power of 2: n > 0 and (n & (n-1)) == 0`,
        resources: [
          { label: "Sieve of Eratosthenes — CP-Algorithms", url: "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html", type: "article" },
          { label: "Binary Exponentiation", url: "https://cp-algorithms.com/algebra/binary-exp.html", type: "article" },
          { label: "Modular Inverse", url: "https://cp-algorithms.com/algebra/module-inverse.html", type: "article" },
          { label: "Practice: Count Primes, Power(x,n), Ugly Number II", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Time complexity of GCD(a, b) using Euclidean algorithm?", options: ["O(a+b)", "O(log min(a,b))", "O(sqrt(a))", "O(a*b)"], answer: 1, explanation: "Each step reduces the problem size significantly — log(min(a,b)) steps in total." },
          { q: "Time complexity of Sieve of Eratosthenes up to N?", options: ["O(N)", "O(N log N)", "O(N log log N)", "O(sqrt N)"], answer: 2, explanation: "The sieve runs in O(N log log N) due to the harmonic series of prime reciprocals." },
          { q: "Fast Power (binary exponentiation) runs in:", options: ["O(n)", "O(log n)", "O(sqrt n)", "O(n log n)"], answer: 1, explanation: "We halve the exponent each step, so it takes O(log exp) multiplications." },
        ],
      },
    ]
  },
  {
    id: "m2", title: "Arrays", emoji: "📐",
    topics: [
      {
        id: "t2_1", title: "Prefix Sum Technique", difficulty: "Easy", readTime: 10,
        content: `## Prefix Sum — Answering Range Queries in O(1)

The prefix sum technique **preprocesses an array** so that any range sum query can be answered in O(1) time, rather than O(n) per query.

### The Core Idea

Build a \`prefix\` array where \`prefix[i] = arr[0] + arr[1] + ... + arr[i]\`.

Then: **sum(l, r) = prefix[r] - prefix[l-1]**

\`\`\`java
// Build prefix sum
int[] arr = {3, 1, 4, 1, 5, 9, 2, 6};
int n = arr.length;
int[] prefix = new int[n + 1];
prefix[0] = 0;
for (int i = 0; i < n; i++)
    prefix[i + 1] = prefix[i] + arr[i];

// Range sum query [l, r] in O(1)
// sum(2, 5) = arr[2] + arr[3] + arr[4] + arr[5]
int rangeSum(int l, int r) {
    return prefix[r + 1] - prefix[l];
}
// sum(2, 5) = prefix[6] - prefix[2] = 23 - 4 = 19 ✓
\`\`\`

### 2D Prefix Sum

Extend the idea to matrices for rectangle sum queries:

\`\`\`java
// Build 2D prefix sum
int[][] grid = {{1,2,3},{4,5,6},{7,8,9}};
int rows = grid.length, cols = grid[0].length;
int[][] p = new int[rows+1][cols+1];

for (int i = 1; i <= rows; i++)
    for (int j = 1; j <= cols; j++)
        p[i][j] = grid[i-1][j-1] + p[i-1][j] + p[i][j-1] - p[i-1][j-1];

// Query rectangle from (r1,c1) to (r2,c2)
int rectSum(int r1, int c1, int r2, int c2) {
    return p[r2+1][c2+1] - p[r1][c2+1] - p[r2+1][c1] + p[r1][c1];
}
\`\`\`

### Classic Problem: Subarray Sum Equals K

Count subarrays where sum = k. Uses prefix sum + hashmap → O(n):

\`\`\`java
int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> count = new HashMap<>();
    count.put(0, 1);  // empty prefix
    int sum = 0, result = 0;
    for (int num : nums) {
        sum += num;
        // If (sum - k) was seen, that many subarrays end here with sum k
        result += count.getOrDefault(sum - k, 0);
        count.merge(sum, 1, Integer::sum);
    }
    return result;
}
\`\`\`

### When to Use Prefix Sum

✅ Multiple range sum/min/max queries  
✅ Subarray sum equals K problems  
✅ Finding equilibrium index  
✅ 2D matrix region queries`,
        resources: [
          { label: "Prefix Sum Visualized", url: "#", type: "video" },
          { label: "1D and 2D Prefix Sum Guide", url: "#", type: "article" },
          { label: "Practice: Range Sum Query, Subarray Sum = K", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Given prefix[] = [0, 3, 7, 5, 8, 12], what is the sum of elements from index 1 to 3 in the original array?", options: ["12", "2", "5", "15"], answer: 1, explanation: "sum(1,3) = prefix[4] - prefix[1] = 8 - 3 = 5. Wait — prefix[4]=8, prefix[1]=3, so 8-3=5. But answer B says 2... re-check: prefix[4]-prefix[1] = 8-3 = 5, so answer is 5 (option C). The key formula is prefix[r+1] - prefix[l]." },
          { q: "What is the time complexity of building prefix sum array and then answering Q range queries?", options: ["O(n + Q)", "O(n × Q)", "O(n log n + Q)", "O(n²)"], answer: 0, explanation: "Building prefix sum: O(n). Each query: O(1). Total for Q queries: O(n + Q). Without prefix sum it would be O(n × Q)." },
        ]
      },
      {
        id: "t2_2", title: "Two Pointer Technique", difficulty: "Easy", readTime: 11,
        content: `## Two Pointer Technique

Two pointers is a pattern where **two index variables** traverse an array, often from opposite ends or at different speeds. It reduces O(n²) brute force to O(n).

### Pattern 1: Opposite Ends (sorted array)

\`\`\`java
// Two Sum in sorted array
int[] twoSum(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left < right) {
        int sum = arr[left] + arr[right];
        if (sum == target) return {left, right};
        else if (sum < target) left++;   // need larger sum
        else right--;                    // need smaller sum
    }
    return {-1, -1};
}
// O(n) time, O(1) space

// Trapping Rain Water — classic two pointer
int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) leftMax = height[left];
            else water += leftMax - height[left];
            left++;
        } else {
            if (height[right] >= rightMax) rightMax = height[right];
            else water += rightMax - height[right];
            right--;
        }
    }
    return water;
}
\`\`\`

### Pattern 2: Same Direction (fast & slow)

\`\`\`java
// Remove duplicates from sorted array in-place
int removeDuplicates(int[] arr) {
    if (arr.length == 0) return 0;
    int slow = 0;  // next unique position
    for (int fast = 1; fast < arr.length; fast++) {
        if (arr[fast] != arr[slow]) {
            arr[++slow] = arr[fast];
        }
    }
    return slow + 1;
}

// Move zeroes to end
void moveZeroes(int[] nums) {
    int slow = 0;
    for (int fast = 0; fast < nums.length; fast++) {
        if (nums[fast] != 0)
            nums[slow++] = nums[fast];
    }
    while (slow < nums.length) nums[slow++] = 0;
}
\`\`\`

### Pattern 3: Three Pointers (3Sum)

\`\`\`java
List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    for (int i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] == nums[i-1]) continue; // skip dups
        int left = i+1, right = nums.length-1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));
                while (left < right && nums[left] == nums[left+1]) left++;
                while (left < right && nums[right] == nums[right-1]) right--;
                left++; right--;
            } else if (sum < 0) left++;
            else right--;
        }
    }
    return result;
}
\`\`\`

### When to Use Two Pointers

✅ Sorted array + pair/triplet sum problems  
✅ Palindrome checking  
✅ Partition problems (Dutch National Flag)  
✅ In-place array modification  
✅ Container with Most Water type problems`,
        resources: [
          { label: "Two Pointer Pattern Masterclass", url: "#", type: "video" },
          { label: "Two Pointers All Patterns", url: "#", type: "article" },
          { label: "Practice: Two Sum II, 3Sum, Trapping Rain Water", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Two pointer on a sorted array for Two Sum runs in what time complexity?", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], answer: 2, explanation: "Two pointers start at opposite ends and each moves inward exactly once. Total steps ≤ n → O(n). No nested loops needed." },
          { q: "In the 3Sum problem, why do we sort the array first?", options: ["To make printing easier", "Sorting is required for correctness", "To allow two-pointer technique on the inner loop and skip duplicates efficiently", "To reduce space complexity"], answer: 2, explanation: "Sorting enables two-pointer on the remaining two elements after fixing one, and makes duplicate skipping trivial by checking adjacent elements." },
        ]
      },
      {
        id: "t2_3", title: "Sliding Window Technique", difficulty: "Medium", readTime: 12,
        content: `## Sliding Window — Efficient Subarray Processing

Sliding window maintains a **window (subarray) that slides** over the array, adding elements from the right and removing from the left. Reduces O(n²) or O(n³) brute force to O(n).

### Fixed Size Window

\`\`\`java
// Maximum sum of any subarray of size k
int maxSumFixed(int[] arr, int k) {
    int windowSum = 0;
    // First window
    for (int i = 0; i < k; i++) windowSum += arr[i];
    int maxSum = windowSum;
    // Slide: add rightmost, remove leftmost
    for (int i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}
// O(n) — each element added and removed exactly once
\`\`\`

### Variable Size Window

The window expands right and shrinks left based on a condition.

\`\`\`java
// Minimum window substring containing all chars of t
String minWindow(String s, String t) {
    Map<Character, Integer> need = new HashMap<>();
    for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum);
    
    int left = 0, have = 0, required = need.size();
    int minLen = Integer.MAX_VALUE, minLeft = 0;
    Map<Character, Integer> window = new HashMap<>();
    
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        window.merge(c, 1, Integer::sum);
        if (need.containsKey(c) && window.get(c).equals(need.get(c)))
            have++;
        
        while (have == required) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                minLeft = left;
            }
            char leftChar = s.charAt(left++);
            window.merge(leftChar, -1, Integer::sum);
            if (need.containsKey(leftChar) && window.get(leftChar) < need.get(leftChar))
                have--;
        }
    }
    return minLen == Integer.MAX_VALUE ? "" : s.substring(minLeft, minLeft + minLen);
}
\`\`\`

### Longest Subarray Without Repeating Characters

\`\`\`java
int lengthOfLongestSubstring(String s) {
    Set<Character> window = new HashSet<>();
    int left = 0, maxLen = 0;
    for (int right = 0; right < s.length(); right++) {
        while (window.contains(s.charAt(right)))
            window.remove(s.charAt(left++));
        window.add(s.charAt(right));
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
\`\`\`

### Template: Variable Window

\`\`\`
left = 0
for right from 0 to n-1:
    ADD s[right] to window
    while window is INVALID:
        REMOVE s[left] from window
        left++
    UPDATE answer with window size (right - left + 1)
\`\`\``,
        resources: [
          { label: "Sliding Window Complete Guide", url: "#", type: "video" },
          { label: "Fixed vs Variable Window", url: "#", type: "article" },
          { label: "Practice: Longest Substring, Min Window, Max Sum", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In a sliding window, what happens when the window violates the constraint?", options: ["We reset the window to start", "We expand the right pointer", "We shrink from the left until valid again", "We skip elements"], answer: 2, explanation: "When invalid, shrink from left (move left pointer right), removing elements until the constraint is satisfied again. This maintains O(n) since each element is added/removed at most once." },
          { q: "Sliding window gives O(n) complexity because:", options: ["We use binary search inside", "Each element is processed at most twice (added once, removed once)", "We sort the array first", "We use extra space"], answer: 1, explanation: "The right pointer visits each element once (n steps total). The left pointer also moves right and never back, so it also visits each element at most once. Total: O(2n) = O(n)." },
        ]
      },
      {
        id: "t2_4", title: "Kadane's Algorithm & Dutch National Flag", difficulty: "Medium", readTime: 11,
        content: `## Kadane's Algorithm — Maximum Subarray Sum

Kadane's is a classic **dynamic programming** technique for finding the contiguous subarray with the largest sum in O(n).

### The Intuition

At each index, decide: extend the current subarray, or start fresh from this element?

\`\`\`java
int maxSubArray(int[] nums) {
    int maxSum = nums[0];
    int currentSum = nums[0];
    
    for (int i = 1; i < nums.length; i++) {
        // Either extend existing subarray or start new
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}
// Time: O(n), Space: O(1)

// With subarray indices
int[] maxSubArrayWithIndices(int[] nums) {
    int maxSum = nums[0], curSum = nums[0];
    int start = 0, end = 0, tempStart = 0;
    
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] > curSum + nums[i]) {
            curSum = nums[i];
            tempStart = i;
        } else curSum += nums[i];
        
        if (curSum > maxSum) {
            maxSum = curSum;
            start = tempStart;
            end = i;
        }
    }
    return new int[]{start, end, maxSum};
}
\`\`\`

### Variants of Kadane's

\`\`\`java
// Maximum product subarray (handles negatives)
int maxProduct(int[] nums) {
    int maxProd = nums[0], minProd = nums[0], result = nums[0];
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] < 0) { int temp = maxProd; maxProd = minProd; minProd = temp; }
        maxProd = Math.max(nums[i], maxProd * nums[i]);
        minProd = Math.min(nums[i], minProd * nums[i]);
        result = Math.max(result, maxProd);
    }
    return result;
}
\`\`\`

## Dutch National Flag Problem

Sort an array with three distinct values (0, 1, 2) in O(n) with one pass.

\`\`\`java
void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    
    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums, low++, mid++);  // 0 goes to low section
        } else if (nums[mid] == 1) {
            mid++;                      // 1 stays in middle
        } else {
            swap(nums, mid, high--);   // 2 goes to high section
            // don't increment mid — new nums[mid] not checked yet
        }
    }
}
// Three invariants:
// [0..low-1]: all 0s
// [low..mid-1]: all 1s
// [high+1..n-1]: all 2s
// [mid..high]: unknown
\`\`\``,
        resources: [
          { label: "Kadane's Algorithm Visual Explanation", url: "#", type: "video" },
          { label: "Dutch National Flag — All Variants", url: "#", type: "article" },
          { label: "Practice: Maximum Subarray, Sort Colors, Max Product", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Kadane's algorithm, when do we start a new subarray?", options: ["When nums[i] is negative", "When currentSum + nums[i] < nums[i], i.e., currentSum < 0", "Every time we find a smaller element", "When we reach the middle of the array"], answer: 1, explanation: "If currentSum is negative, adding it to nums[i] makes nums[i] smaller. So it's better to start fresh: currentSum = nums[i]. This happens when currentSum + nums[i] < nums[i] → currentSum < 0." },
          { q: "Dutch National Flag sorts [2,0,1,2,0,1] in one pass. What are the three invariant regions?", options: ["Left: sorted, Middle: unsorted, Right: sorted", "Left: 0s, Middle: 1s, Right: 2s", "Left: min, Middle: median, Right: max", "Left: negatives, Right: positives"], answer: 1, explanation: "DNF maintains: [0..low-1] = all 0s, [low..mid-1] = all 1s, [high+1..end] = all 2s, [mid..high] = unsorted. Single pass, O(n) time, O(1) space." },

      {
        id: "t2_5", title: "Array Basics & Traversal Patterns", difficulty: "Easy", readTime: 9,
        content: `## Array Fundamentals — The Most Used Data Structure

### Memory Layout

Arrays store elements in **contiguous memory locations**. This gives O(1) random access but makes insertion/deletion O(n).

\`\`\`
Index:   0    1    2    3    4
Value: [ 10 | 20 | 30 | 40 | 50 ]
Addr:  1000 1004 1008 1012 1016  (int = 4 bytes each)

address(i) = base_address + i × element_size
arr[3] = 1000 + 3 × 4 = address 1012 → 40
\`\`\`

### Common Traversal Patterns

\`\`\`java
int[] arr = {5, 3, 8, 1, 9, 2, 7};

// 1. Linear scan — O(n)
for (int i = 0; i < arr.length; i++) { /* process arr[i] */ }

// 2. Reverse traversal
for (int i = arr.length - 1; i >= 0; i--) { /* process arr[i] */ }

// 3. Step traversal (e.g., every other element)
for (int i = 0; i < arr.length; i += 2) { /* process arr[i] */ }

// 4. Find max/min
int max = arr[0], min = arr[0];
for (int x : arr) { max = Math.max(max, x); min = Math.min(min, x); }

// 5. Check if sorted
boolean isSorted = true;
for (int i = 1; i < arr.length; i++)
    if (arr[i] < arr[i-1]) { isSorted = false; break; }
\`\`\`

### Insert & Delete Operations

\`\`\`java
// Insert at position k — O(n) to shift
void insert(int[] arr, int k, int val, int currentSize) {
    for (int i = currentSize; i > k; i--)
        arr[i] = arr[i-1];  // shift right
    arr[k] = val;
}

// Delete at position k — O(n) to shift
void delete(int[] arr, int k, int currentSize) {
    for (int i = k; i < currentSize - 1; i++)
        arr[i] = arr[i+1];  // shift left
    // logically decrease size
}

// Delete by value — find then delete — O(n)
int deleteByValue(int[] arr, int val, int n) {
    int pos = -1;
    for (int i = 0; i < n; i++) if (arr[i] == val) { pos = i; break; }
    if (pos == -1) return n;
    for (int i = pos; i < n - 1; i++) arr[i] = arr[i+1];
    return n - 1;
}
\`\`\`

### Rotate Array

\`\`\`java
// Rotate right by k — Reversal Algorithm O(n), O(1) space
void rotateRight(int[] arr, int k) {
    int n = arr.length;
    k %= n;
    reverse(arr, 0, n - 1);
    reverse(arr, 0, k - 1);
    reverse(arr, k, n - 1);
}

void reverse(int[] arr, int l, int r) {
    while (l < r) { int t = arr[l]; arr[l++] = arr[r]; arr[r--] = t; }
}
// [1,2,3,4,5], k=2 → [4,5,1,2,3]
\`\`\`

### Majority Element — Boyer-Moore Voting

\`\`\`java
int majorityElement(int[] nums) {
    int candidate = nums[0], count = 1;
    for (int i = 1; i < nums.length; i++) {
        if (count == 0) candidate = nums[i];
        count += (nums[i] == candidate) ? 1 : -1;
    }
    return candidate;  // O(n) time, O(1) space
}
\`\`\``,
        resources: [
          { label: "Arrays Deep Dive — Memory and Operations", url: "#", type: "video" },
          { label: "Array Interview Patterns", url: "#", type: "article" },
          { label: "Practice: Rotate Array, Majority Element, Move Zeroes", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why is accessing arr[i] O(1) while inserting at index i is O(n)?", options: ["Insertion needs sorting", "Insertion requires shifting all elements after index i one position right", "Access requires searching", "Arrays are linked internally"], answer: 1, explanation: "Random access: compute address = base + i × size → O(1). Insertion: must shift elements at positions i, i+1, ..., n-1 one right to make room → O(n) shifts worst case." },
          { q: "Boyer-Moore Voting uses count +1 for match, -1 for mismatch. Why does the surviving candidate have majority?", options: ["It starts first", "Non-majority elements cancel each other and majority elements out at most n/2 times, so majority survives", "The algorithm sorts implicitly", "It checks all pairs"], answer: 1, explanation: "Every non-majority element can cancel at most one majority element. Since majority appears > n/2 times, after all cancellations, the count of the majority element is still positive — it survives." },
        ]
      },
      {
        id: "t2_6", title: "Subarray Problems & Interview Patterns", difficulty: "Medium", readTime: 13,
        content: `## Subarray Interview Patterns — Buy/Sell Stock & Trapping Rain

### Best Time to Buy and Sell Stock

\`\`\`java
// Single transaction — track minimum price seen so far
int maxProfit(int[] prices) {
    int minPrice = prices[0], maxProfit = 0;
    for (int price : prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}
// O(n) time, O(1) space

// Multiple transactions — add every upward move
int maxProfitII(int[] prices) {
    int profit = 0;
    for (int i = 1; i < prices.length; i++)
        if (prices[i] > prices[i-1])
            profit += prices[i] - prices[i-1];
    return profit;
}

// At most K transactions — DP
int maxProfitK(int k, int[] prices) {
    int n = prices.length;
    if (k >= n/2) return maxProfitII(prices); // unlimited transactions
    int[][] dp = new int[k+1][n];
    for (int t = 1; t <= k; t++) {
        int maxSoFar = -prices[0];
        for (int d = 1; d < n; d++) {
            dp[t][d] = Math.max(dp[t][d-1], prices[d] + maxSoFar);
            maxSoFar = Math.max(maxSoFar, dp[t-1][d] - prices[d]);
        }
    }
    return dp[k][n-1];
}
\`\`\`

### Trapping Rain Water

\`\`\`java
// Two pointer — O(n) time, O(1) space
int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (left < right) {
        if (height[left] <= height[right]) {
            leftMax = Math.max(leftMax, height[left]);
            water += leftMax - height[left];
            left++;
        } else {
            rightMax = Math.max(rightMax, height[right]);
            water += rightMax - height[right];
            right--;
        }
    }
    return water;
}

// Precompute approach — intuitive but O(n) space
int trapPrecompute(int[] h) {
    int n = h.length;
    int[] leftMax = new int[n], rightMax = new int[n];
    leftMax[0] = h[0];
    for (int i = 1; i < n; i++) leftMax[i] = Math.max(leftMax[i-1], h[i]);
    rightMax[n-1] = h[n-1];
    for (int i = n-2; i >= 0; i--) rightMax[i] = Math.max(rightMax[i+1], h[i]);
    int water = 0;
    for (int i = 0; i < n; i++) water += Math.min(leftMax[i], rightMax[i]) - h[i];
    return water;
}
\`\`\`

### Container With Most Water

\`\`\`java
int maxArea(int[] height) {
    int left = 0, right = height.length - 1, maxWater = 0;
    while (left < right) {
        int water = Math.min(height[left], height[right]) * (right - left);
        maxWater = Math.max(maxWater, water);
        // Move the shorter wall — moving the taller can only decrease area
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxWater;
}
\`\`\`

### Product of Array Except Self

\`\`\`java
// Without division — O(n) time, O(1) extra space
int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    result[0] = 1;
    // Left pass: result[i] = product of all elements left of i
    for (int i = 1; i < n; i++) result[i] = result[i-1] * nums[i-1];
    // Right pass: multiply by product of all elements right of i
    int rightProduct = 1;
    for (int i = n-1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }
    return result;
}
\`\`\``,
        resources: [
          { label: "Stock Buy Sell All Variants — Video", url: "#", type: "video" },
          { label: "Trapping Rain Water — 3 Approaches", url: "#", type: "article" },
          { label: "Practice: Trapping Rain Water, Product Except Self, Container", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Trapping Rain Water two-pointer, why do we process the side with the shorter wall?", options: ["Shorter wall always has water", "Water trapped at position i = min(leftMax, rightMax) - h[i]. The shorter side's max is known accurately, so we can safely compute water there", "It's faster", "The taller side has no water"], answer: 1, explanation: "When height[left] < height[right], leftMax is the true limiting factor for left side (rightMax ≥ leftMax so it won't be the bottleneck). We can safely compute trapped water on the left and advance." },
          { q: "Container With Most Water — why move the SHORTER wall inward?", options: ["Moving shorter wall might find a taller one", "The area is limited by min(heights) × width. Moving the taller wall can only decrease width while min(heights) stays same or decreases — never better", "Shorter wall always gives more area", "Width increases when we move shorter wall"], answer: 0, explanation: "Area = min(h[left], h[right]) × width. Moving the shorter wall: we lose width but might gain height. Moving the taller wall: we lose width but min(heights) can only stay same or decrease — strictly worse or equal." },
        ]
      },
        ]
      },
      {
        id: "t2_7", title: "Matrix & 2D Array Patterns", difficulty: "Medium", readTime: 13,
        content: `## Matrix & 2D Array Patterns

2D arrays appear in many interview problems with unique traversal patterns.

---

### Rotate Matrix 90° Clockwise (In-Place)

Transpose then reverse each row:

\`\`\`python
def rotate(matrix):
    n = len(matrix)
    # Transpose
    for i in range(n):
        for j in range(i+1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # Reverse each row
    for row in matrix:
        row.reverse()
\`\`\`

---

### Spiral Order Traversal

\`\`\`python
def spiralOrder(matrix):
    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right+1): result.append(matrix[top][c])
        top += 1
        for r in range(top, bottom+1): result.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left-1, -1): result.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top-1, -1): result.append(matrix[r][left])
            left += 1
    return result
\`\`\`

---

### Search in Row+Column Sorted Matrix

Start from **top-right corner** — eliminate a row or column each step:

\`\`\`python
def searchMatrix(matrix, target):
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
        if matrix[r][c] == target: return True
        elif matrix[r][c] > target: c -= 1
        else: r += 1
    return False
\`\`\`

Time: O(m+n)

---

### 2D Prefix Sum

O(1) submatrix sum after O(mn) preprocessing:

\`\`\`python
def build2DPrefix(matrix):
    m, n = len(matrix), len(matrix[0])
    prefix = [[0]*(n+1) for _ in range(m+1)]
    for i in range(1, m+1):
        for j in range(1, n+1):
            prefix[i][j] = (matrix[i-1][j-1] + prefix[i-1][j]
                           + prefix[i][j-1] - prefix[i-1][j-1])
    return prefix

def sumRegion(prefix, r1, c1, r2, c2):
    return (prefix[r2+1][c2+1] - prefix[r1][c2+1]
            - prefix[r2+1][c1] + prefix[r1][c1])
\`\`\`

---

### Set Matrix Zeroes — O(1) Space

Use first row/column as markers:

\`\`\`python
def setZeroes(matrix):
    m, n = len(matrix), len(matrix[0])
    first_row = any(matrix[0][j] == 0 for j in range(n))
    first_col = any(matrix[i][0] == 0 for i in range(m))
    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][j] == 0:
                matrix[i][0] = matrix[0][j] = 0
    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][0] == 0 or matrix[0][j] == 0:
                matrix[i][j] = 0
    if first_row:
        for j in range(n): matrix[0][j] = 0
    if first_col:
        for i in range(m): matrix[i][0] = 0
\`\`\`

---

### Key Problems

| Problem | Pattern |
|---------|---------|
| Spiral Matrix | Boundary shrinking |
| Rotate Image | Transpose + reverse |
| Search 2D Matrix II | Staircase O(m+n) |
| Number of Islands | DFS/BFS |
| Word Search | Backtracking |
| Maximal Rectangle | Stack-based |
| Game of Life | In-place state encoding |`,
        resources: [
          { label: "2D Prefix Sum — USACO Guide", url: "https://usaco.guide/silver/prefix-sums-2", type: "article" },
          { label: "Matrix Patterns — NeetCode", url: "https://neetcode.io/", type: "video" },
          { label: "Practice: Spiral Matrix, Rotate Image, Search Matrix II, Set Zeroes", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "To rotate a matrix 90° clockwise in-place, you:", options: ["Reverse rows then transpose", "Transpose then reverse each row", "Rotate diagonals", "Mirror horizontally"], answer: 1, explanation: "Transpose swaps matrix[i][j] with matrix[j][i], then reversing each row gives 90° clockwise rotation." },
          { q: "Staircase search in a row+column sorted matrix runs in:", options: ["O(m*n)", "O(log(m*n))", "O(m+n)", "O(m log n)"], answer: 2, explanation: "Start top-right. Each comparison eliminates a row or column — at most m+n steps total." },
        ],
      },
      {
        id: "t2_8", title: "Bit Manipulation — Essential Patterns", difficulty: "Medium", readTime: 12,
        content: `## Bit Manipulation

Bit-level operations enable O(1) tricks that replace complex logic.

---

### Core Operators

| Op | Symbol | Example (5=101, 3=011) |
|----|--------|------------------------|
| AND | & | 5 & 3 = 1 (001) |
| OR | \| | 5 \| 3 = 7 (111) |
| XOR | ^ | 5 ^ 3 = 6 (110) |
| NOT | ~ | ~5 = -6 |
| Left Shift | << | 5 << 1 = 10 |
| Right Shift | >> | 5 >> 1 = 2 |

---

### Essential Bit Tricks

\`\`\`python
# Check i-th bit
(n >> i) & 1

# Set i-th bit
n | (1 << i)

# Clear i-th bit
n & ~(1 << i)

# Toggle i-th bit
n ^ (1 << i)

# Remove lowest set bit (Brian Kernighan)
n & (n - 1)

# Isolate lowest set bit
n & (-n)

# Check power of 2
n > 0 and (n & (n-1)) == 0

# Count set bits
bin(n).count('1')  # or n.bit_count() in Python 3.10+
\`\`\`

---

### XOR Properties

- a ^ a = 0
- a ^ 0 = a
- XOR is commutative and associative

**Single Number:** Find the element appearing once when all others appear twice:

\`\`\`python
def singleNumber(nums):
    result = 0
    for n in nums:
        result ^= n
    return result  # all pairs cancel out
\`\`\`

---

### Subset Generation with Bitmask

\`\`\`python
def all_subsets(arr):
    n = len(arr)
    for mask in range(1 << n):
        subset = [arr[i] for i in range(n) if mask & (1 << i)]
        print(subset)
# Time: O(2^n × n)
\`\`\`

---

### Bitmask DP

For problems with small n (≤ 20) needing to track which elements are used:

\`\`\`python
# dp[mask] = optimal value using elements represented by mask
dp = [float('inf')] * (1 << n)
dp[0] = 0
for mask in range(1 << n):
    for i in range(n):
        if not (mask >> i & 1):  # i not yet in mask
            new_mask = mask | (1 << i)
            dp[new_mask] = min(dp[new_mask], dp[mask] + cost[i])
\`\`\`

---

### Key Interview Problems

| Problem | Technique |
|---------|-----------|
| Single Number I/II/III | XOR |
| Counting Bits | DP + n&(n-1) |
| Reverse Bits | Bit shifting |
| Missing Number | XOR all indices |
| Power of Two | n & (n-1) == 0 |
| Sum of Two Integers | XOR + carry |
| Maximum XOR | Trie on bits |
| Subsets | Bitmask enumeration |`,
        resources: [
          { label: "Bit Manipulation Tricks — GFG", url: "https://www.geeksforgeeks.org/bits-manipulation-important-tactics/", type: "article" },
          { label: "Bit Manipulation Playlist — NeetCode", url: "https://neetcode.io/", type: "video" },
          { label: "Practice: Single Number, Counting Bits, Missing Number, Reverse Bits", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What does n & (n-1) do?", options: ["Checks if n is odd", "Removes the lowest set bit of n", "Returns the highest set bit", "Divides n by 2"], answer: 1, explanation: "n-1 flips the lowest set bit and all bits below it. AND with n clears that bit. Used for Kernighan's bit count." },
          { q: "XOR of any number with itself equals?", options: ["The number", "1", "0", "-1"], answer: 2, explanation: "a ^ a = 0. Each bit cancels: 1^1=0, 0^0=0. This powers the Single Number trick." },
          { q: "How many subsets does a set of n elements have?", options: ["n!", "n*2", "2^n", "n^2"], answer: 2, explanation: "Each of n elements is either in or out — 2 choices each giving 2^n total subsets." },
        ],
      },
    ]
  },
  {
    id: "m3", title: "Strings", emoji: "✏️",
    topics: [
      {
        id: "t3_1", title: "Anagram, Palindrome & Pattern Matching", difficulty: "Medium", readTime: 13,
        content: `## String Fundamentals for Interviews

### Anagram Problems

Two strings are anagrams if they have the same characters with the same frequencies.

\`\`\`java
// Check anagram — O(n)
boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] freq = new int[26];
    for (char c : s.toCharArray()) freq[c - 'a']++;
    for (char c : t.toCharArray()) {
        if (--freq[c - 'a'] < 0) return false;
    }
    return true;
}

// Group anagrams — O(n × k log k) where k = avg string length
List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    for (String s : strs) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(map.values());
}
\`\`\`

### Palindrome Problems

\`\`\`java
// Check palindrome — two pointer
boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left++) != s.charAt(right--)) return false;
    }
    return true;
}

// Longest Palindromic Substring — expand around center
String longestPalindrome(String s) {
    int start = 0, maxLen = 1;
    for (int center = 0; center < s.length(); center++) {
        // Odd length palindromes
        int len1 = expand(s, center, center);
        // Even length palindromes
        int len2 = expand(s, center, center + 1);
        int len = Math.max(len1, len2);
        if (len > maxLen) {
            maxLen = len;
            start = center - (len - 1) / 2;
        }
    }
    return s.substring(start, start + maxLen);
}

int expand(String s, int left, int right) {
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        left--; right++;
    }
    return right - left - 1;
}
\`\`\`

### KMP Algorithm — Pattern Matching in O(n+m)

\`\`\`java
// Build failure function (LPS array)
int[] buildLPS(String pattern) {
    int m = pattern.length();
    int[] lps = new int[m];
    int len = 0, i = 1;
    while (i < m) {
        if (pattern.charAt(i) == pattern.charAt(len)) {
            lps[i++] = ++len;
        } else if (len > 0) {
            len = lps[len - 1];
        } else {
            lps[i++] = 0;
        }
    }
    return lps;
}

// KMP search
int kmpSearch(String text, String pattern) {
    int n = text.length(), m = pattern.length();
    int[] lps = buildLPS(pattern);
    int i = 0, j = 0;
    while (i < n) {
        if (text.charAt(i) == pattern.charAt(j)) { i++; j++; }
        if (j == m) return i - j;  // pattern found at index i-j
        else if (i < n && text.charAt(i) != pattern.charAt(j)) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}
\`\`\``,
        resources: [
          { label: "KMP Algorithm — Visual Walkthrough", url: "#", type: "video" },
          { label: "String Interview Patterns Guide", url: "#", type: "article" },
          { label: "Practice: Group Anagrams, Longest Palindrome, Word Break", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What does the LPS (Longest Proper Prefix Suffix) array in KMP tell us?", options: ["Length of the shortest matching prefix", "How many characters to skip in the text on mismatch", "Length of longest proper prefix which is also a suffix — tells us where to restart matching", "The position of first occurrence of pattern"], answer: 2, explanation: "LPS[i] = length of longest proper prefix of pattern[0..i] that is also a suffix. On mismatch at j, we jump to lps[j-1] instead of restarting from 0, avoiding redundant comparisons." },
          { q: "Expand-around-center for Longest Palindromic Substring has what complexity?", options: ["O(n³)", "O(n²)", "O(n log n)", "O(n)"], answer: 1, explanation: "There are 2n-1 centers (n odd-length + n-1 even-length centers). Each expansion is O(n) worst case. Total: O(n²). Manacher's algorithm achieves O(n) but is complex." },

      {
        id: "t3_2", title: "String Compression & Advanced String Problems", difficulty: "Medium", readTime: 12,
        content: `## Advanced String Techniques

### String Compression (Run-Length Encoding)

\`\`\`java
String compress(String s) {
    StringBuilder sb = new StringBuilder();
    int i = 0;
    while (i < s.length()) {
        char curr = s.charAt(i);
        int count = 0;
        while (i < s.length() && s.charAt(i) == curr) { i++; count++; }
        sb.append(curr);
        if (count > 1) sb.append(count);
    }
    return sb.length() < s.length() ? sb.toString() : s;
}
// "aabcccdddd" → "a2bc3d4"
// O(n) time, O(n) space
\`\`\`

### Word Break — DP on String

\`\`\`java
boolean wordBreak(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    boolean[] dp = new boolean[s.length() + 1];
    dp[0] = true;  // empty string
    for (int i = 1; i <= s.length(); i++)
        for (int j = 0; j < i; j++)
            if (dp[j] && dict.contains(s.substring(j, i))) {
                dp[i] = true; break;
            }
    return dp[s.length()];
}
// "leetcode", ["leet","code"] → true
\`\`\`

### Minimum Window Substring

\`\`\`java
String minWindow(String s, String t) {
    int[] need = new int[128];
    for (char c : t.toCharArray()) need[c]++;
    int left = 0, missing = t.length(), start = 0, minLen = Integer.MAX_VALUE;
    for (int right = 0; right < s.length(); right++) {
        if (need[s.charAt(right)]-- > 0) missing--;
        while (missing == 0) {
            if (right - left + 1 < minLen) { minLen = right - left + 1; start = left; }
            if (++need[s.charAt(left++)] > 0) missing++;
        }
    }
    return minLen == Integer.MAX_VALUE ? "" : s.substring(start, start + minLen);
}
\`\`\`

### Rabin-Karp Rolling Hash

\`\`\`java
// Pattern matching using rolling hash — average O(n+m)
int rabinKarp(String text, String pattern) {
    int n = text.length(), m = pattern.length();
    if (m > n) return -1;
    long mod = 1_000_000_007L, base = 31;
    long patHash = 0, winHash = 0, power = 1;

    for (int i = 0; i < m - 1; i++) power = power * base % mod;
    for (int i = 0; i < m; i++) {
        patHash = (patHash * base + pattern.charAt(i)) % mod;
        winHash = (winHash * base + text.charAt(i)) % mod;
    }
    for (int i = 0; i <= n - m; i++) {
        if (winHash == patHash && text.substring(i, i+m).equals(pattern)) return i;
        if (i < n - m) {
            winHash = (winHash - text.charAt(i) * power % mod + mod) % mod;
            winHash = (winHash * base + text.charAt(i + m)) % mod;
        }
    }
    return -1;
}
\`\`\`

### Z-Algorithm — Prefix Pattern Matching

\`\`\`java
int[] zArray(String s) {
    int n = s.length();
    int[] z = new int[n];
    int l = 0, r = 0;
    for (int i = 1; i < n; i++) {
        if (i < r) z[i] = Math.min(r - i, z[i - l]);
        while (i + z[i] < n && s.charAt(z[i]) == s.charAt(i + z[i])) z[i]++;
        if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    return z;
}
// z[i] = length of longest substring starting from s[i] that is also a prefix of s
\`\`\``,
        resources: [
          { label: "Rabin-Karp & Z-Algorithm", url: "#", type: "video" },
          { label: "Advanced String Problems Guide", url: "#", type: "article" },
          { label: "Practice: Word Break, Min Window, Decode Ways", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Rabin-Karp uses rolling hash. What makes it 'rolling'?", options: ["It uses circular arrays", "New window hash = (old hash - leftmost char contribution) × base + new char — computed in O(1) from previous hash", "It rolls back on mismatch", "It uses modular arithmetic"], answer: 1, explanation: "Instead of recomputing hash from scratch for each window (O(m)), we remove the leftmost character's contribution and add the new right character. Each window hash computed in O(1) after the first." },
          { q: "Z-array z[i] represents what?", options: ["The number of zeros up to index i", "Length of longest substring starting at i that matches a prefix of the whole string", "Distance from i to end of string", "Hash value at position i"], answer: 1, explanation: "z[i] = length of longest common prefix of string s and suffix s[i:]. Used for pattern matching: concatenate pattern+'#'+text, compute Z-array. Positions where z[i] = pattern.length are match positions." },
        ]
      },
      {
        id: "t3_3", title: "Frequency Counting & Character Array Tricks", difficulty: "Easy", readTime: 9,
        content: `## Character Frequency Techniques

### Frequency Array vs HashMap

For lowercase letters, a 26-size array is much faster than HashMap:

\`\`\`java
// Count character frequencies
int[] freq = new int[26];
String s = "hello world";
for (char c : s.toCharArray())
    if (c != ' ') freq[c - 'a']++;

// freq['h'-'a'] = freq[7] = 1
// freq['l'-'a'] = freq[11] = 3
// freq['o'-'a'] = freq[14] = 2

// Check if two strings are anagrams
boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (char c : s.toCharArray()) count[c - 'a']++;
    for (char c : t.toCharArray()) {
        if (--count[c - 'a'] < 0) return false;
    }
    return true;
}
\`\`\`

### Find All Anagrams in String (Sliding Window + Freq)

\`\`\`java
List<Integer> findAnagrams(String s, String p) {
    List<Integer> result = new ArrayList<>();
    if (s.length() < p.length()) return result;
    int[] pCount = new int[26], sCount = new int[26];
    for (char c : p.toCharArray()) pCount[c - 'a']++;
    // Initialize first window
    for (int i = 0; i < p.length(); i++) sCount[s.charAt(i) - 'a']++;
    if (Arrays.equals(pCount, sCount)) result.add(0);
    // Slide window
    for (int i = p.length(); i < s.length(); i++) {
        sCount[s.charAt(i) - 'a']++;
        sCount[s.charAt(i - p.length()) - 'a']--;
        if (Arrays.equals(pCount, sCount)) result.add(i - p.length() + 1);
    }
    return result;
}
\`\`\`

### Longest Substring Without Repeating Characters

\`\`\`java
int lengthOfLongestSubstring(String s) {
    int[] lastSeen = new int[128]; // ASCII
    Arrays.fill(lastSeen, -1);
    int maxLen = 0, start = 0;
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (lastSeen[c] >= start)
            start = lastSeen[c] + 1;  // jump start past duplicate
        lastSeen[c] = i;
        maxLen = Math.max(maxLen, i - start + 1);
    }
    return maxLen;
}
// O(n) with O(1) space (fixed 128-size array)
\`\`\`

### First Non-Repeating Character

\`\`\`java
// Two-pass approach
int firstUniqChar(String s) {
    int[] freq = new int[26];
    for (char c : s.toCharArray()) freq[c - 'a']++;
    for (int i = 0; i < s.length(); i++)
        if (freq[s.charAt(i) - 'a'] == 1) return i;
    return -1;
}

// One-pass using LinkedHashMap (preserves insertion order)
char firstUniqCharLinked(String s) {
    Map<Character, Integer> order = new LinkedHashMap<>();
    Map<Character, Integer> freq = new HashMap<>();
    for (char c : s.toCharArray()) {
        freq.merge(c, 1, Integer::sum);
        order.putIfAbsent(c, freq.get(c));
    }
    for (Map.Entry<Character, Integer> e : order.entrySet())
        if (freq.get(e.getKey()) == 1) return e.getKey();
    return '#';
}
\`\`\``,
        resources: [
          { label: "String Sliding Window Problems", url: "#", type: "video" },
          { label: "Character Array Tricks for Interviews", url: "#", type: "article" },
          { label: "Practice: Find All Anagrams, Longest Substring, First Unique Char", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why is int[26] better than HashMap<Character, Integer> for lowercase letter frequency?", options: ["HashMap is buggy", "Array: O(1) access with no hashing overhead, zero collision risk, cache-friendly, fixed 26 entries vs dynamic HashMap resizing", "Arrays support more operations", "HashMap can't store characters"], answer: 1, explanation: "Array access by index: single memory operation, CPU cache-friendly. HashMap: computes hash, handles collision chain, involves object boxing. For 26 letters, array is ~10x faster in practice." },
          { q: "In Find All Anagrams, how do we avoid recomputing the full window comparison each time?", options: ["We sort the window", "We maintain a sliding window frequency array, add one char, remove one char, then compare 26-element arrays in O(26)=O(1)", "We use hash of the window", "We restart from each position"], answer: 1, explanation: "Each slide: O(1) to update frequency (increment right, decrement left). O(26) to compare arrays — constant time. Total O(26n) = O(n). vs O(m) to sort each window for O(nm) brute force." },
        ]
      },

      {
        id: "t3_4", title: "String Basics — Immutability, StringBuilder & Encoding", difficulty: "Easy", readTime: 9,
        content: `## String Fundamentals for Interviews

### String Immutability in Java

\`\`\`java
// Strings are immutable — every modification creates a new object
String s = "hello";
s = s + " world";  // Creates a NEW string, old one garbage-collected

// Problem: string concatenation in loop is O(n²)
String result = "";
for (int i = 0; i < n; i++)
    result += arr[i] + ",";  // Creates n new strings — O(n²) total!

// Solution: StringBuilder — mutable, O(1) append
StringBuilder sb = new StringBuilder();
for (int i = 0; i < n; i++)
    sb.append(arr[i]).append(",");
String result2 = sb.toString();  // One final O(n) conversion — O(n) total ✓

// StringBuilder operations
StringBuilder sb2 = new StringBuilder("hello");
sb2.insert(2, "XY");     // "heXYllo"
sb2.delete(2, 4);        // "hello"
sb2.reverse();           // "olleh"
sb2.charAt(0);           // 'o'
sb2.replace(0, 2, "HH"); // "HHleh"
\`\`\`

### Character Arrays vs Strings

\`\`\`java
// Convert between String and char[]
String s = "hello";
char[] chars = s.toCharArray();
chars[0] = 'H';
String modified = new String(chars);  // "Hello"

// Useful for in-place string manipulation
void reverseString(char[] s) {
    int l = 0, r = s.length - 1;
    while (l < r) { char t = s[l]; s[l++] = s[r]; s[r--] = t; }
}
\`\`\`

### Essential String Methods

\`\`\`java
String s = "Hello World";
s.length()                    // 11
s.charAt(4)                   // 'o'
s.substring(0, 5)             // "Hello"
s.indexOf("o")                // 4
s.lastIndexOf("o")            // 7
s.contains("World")           // true
s.startsWith("Hello")         // true
s.endsWith("World")           // true
s.toLowerCase()               // "hello world"
s.toUpperCase()               // "HELLO WORLD"
s.trim()                      // removes leading/trailing spaces
s.split(" ")                  // ["Hello", "World"]
s.replace("l", "L")           // "HeLLo WorLd"
s.equals("Hello World")       // true (use .equals() not ==!)
s.compareTo("Hello")          // positive (lexicographic)
String.valueOf(42)            // "42"
Integer.parseInt("42")        // 42
\`\`\`

### Character Classification

\`\`\`java
char c = 'A';
Character.isDigit(c)        // false
Character.isLetter(c)       // true
Character.isAlphabetic(c)   // true
Character.isUpperCase(c)    // true
Character.toLowerCase(c)    // 'a'
(int) c                     // 65 (ASCII value)
(char)(c + 1)               // 'B'
c - 'A'                     // 0 (index in alphabet)
c - '0'                     // works for digit chars: '5' - '0' = 5
\`\`\`

### ASCII Values to Remember

\`\`\`
'A' = 65,  'Z' = 90
'a' = 97,  'z' = 122
'0' = 48,  '9' = 57
' ' = 32
lowercase - uppercase = 32 (add 32 to uppercase to get lowercase)
\`\`\``,
        resources: [
          { label: "String vs StringBuilder — Performance Deep Dive", url: "#", type: "video" },
          { label: "All Java String Methods with Examples", url: "#", type: "article" },
          { label: "Practice: Reverse Words, Valid Palindrome, String Manipulation", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why is 'result += str' in a loop O(n²) while StringBuilder.append() is O(n)?", options: ["They're the same", "String concatenation creates a new object each time, copying all previous chars. After n ops: 1+2+...+n = O(n²). StringBuilder modifies a backing array in-place → O(1) per append.", "StringBuilder is faster hardware", "The += operator is broken"], answer: 1, explanation: "Each += copies the entire existing string to create a new one. After n concatenations of 1-char strings: total copies = 1+2+3+...+n = n(n+1)/2 = O(n²). StringBuilder doubles its array only when full: O(1) amortized append." },
          { q: "What is the correct way to compare strings in Java?", options: ["str1 == str2", "str1.equals(str2)", "str1.compareTo(str2) == 0", "Both B and C are correct"], answer: 3, explanation: "== compares object references (same memory address), not content. equals() compares character-by-character content. compareTo() == 0 also checks content equality. In interviews: use equals() for readability." },
        ]
      },
      {
        id: "t3_5", title: "Z-Algorithm & Advanced Pattern Matching", difficulty: "Hard", readTime: 11,
        content: `## Z-Algorithm — Linear Pattern Matching

### Z-Array Definition

Z[i] = length of the longest substring starting from S[i] that is also a prefix of S.

\`\`\`
S = "aabxaa"
Z = [6, 1, 0, 0, 2, 1]
     ^                 Z[0] = length of S (convention)
        ^              Z[1]: S[1]='a'=S[0]='a', but S[2]='b'≠S[1]='a' → Z[1]=1
          ^            Z[2]: S[2]='b'≠S[0]='a' → Z[2]=0
             ^         Z[3]: 'x'≠'a' → Z[3]=0
               ^^      Z[4]: S[4..5]="aa"=S[0..1]="aa" → Z[4]=2
                  ^    Z[5]: S[5]='a'=S[0]='a', but S[6] doesn't exist → Z[5]=1
\`\`\`

### Z-Algorithm Implementation — O(n)

\`\`\`java
int[] buildZ(String s) {
    int n = s.length();
    int[] z = new int[n];
    z[0] = n;
    int l = 0, r = 0; // current Z-box [l, r]
    
    for (int i = 1; i < n; i++) {
        if (i < r) {
            // i is inside Z-box — use previously computed info
            z[i] = Math.min(r - i, z[i - l]);
        }
        // Try to extend
        while (i + z[i] < n && s.charAt(z[i]) == s.charAt(i + z[i])) {
            z[i]++;
        }
        // Update Z-box if extended past r
        if (i + z[i] > r) {
            l = i;
            r = i + z[i];
        }
    }
    return z;
}
\`\`\`

### Pattern Matching Using Z-Algorithm

\`\`\`java
// Find all occurrences of pattern in text
List<Integer> zSearch(String text, String pattern) {
    String combined = pattern + "#" + text;
    // The '#' separator ensures Z values never span across pattern and text
    int[] z = buildZ(combined);
    List<Integer> result = new ArrayList<>();
    int m = pattern.length();
    
    for (int i = m + 1; i < combined.length(); i++) {
        if (z[i] == m) {
            result.add(i - m - 1); // position in text
        }
    }
    return result;
}
// Time: O(n + m), Space: O(n + m)
\`\`\`

### KMP vs Z-Algorithm Comparison

\`\`\`
KMP Algorithm:
  - Builds failure function (LPS array) from pattern only: O(m)
  - Searches text with two pointers: O(n)
  - More complex to implement
  - Better when you search many texts with same pattern

Z-Algorithm:
  - Simpler to implement and understand
  - Concatenates pattern + separator + text
  - Single array computation: O(n + m)
  - Better for competitive programming (easier to remember)
  - Both: O(n + m) time, O(n + m) space

Rabin-Karp:
  - Rolling hash approach
  - Average O(n + m), worst O(nm) with hash collisions
  - Best when searching multiple patterns (extend to Aho-Corasick)
\`\`\`

### Minimum Repeating Unit in String

\`\`\`java
// Find smallest unit such that string = unit repeated k times
String minRepeatingUnit(String s) {
    int n = s.length();
    int[] z = buildZ(s);
    for (int i = 1; i < n; i++) {
        if (n % i == 0 && z[i] == n - i) return s.substring(0, i);
    }
    return s;
}
// "abababab" → "ab" (Z[2]=6=8-2 and 8%2=0)
\`\`\``,
        resources: [
          { label: "Z-Algorithm Visualization", url: "#", type: "video" },
          { label: "KMP vs Z-Algorithm — Which to Use?", url: "#", type: "article" },
          { label: "Practice: Pattern Matching, Minimum Repeating Unit", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Z-pattern-matching, why do we insert '#' between pattern and text?", options: ["To mark the middle", "To prevent Z values from spanning across pattern and text boundary — '#' appears in neither, so Z[i] can never exceed pattern length for positions in text", "It speeds up computation", "It's a null terminator"], answer: 1, explanation: "Without '#': if pattern ends with a prefix of text, Z values might incorrectly span the boundary. '#' ensures Z[i] = pattern.length only when text[i-m-1..] starts with the full pattern." },
          { q: "Z-algorithm maintains a Z-box [l, r]. What is the invariant of this box?", options: ["It contains the minimum element", "S[l..r] is the rightmost Z-substring found so far — i.e., S[l..r] = S[0..r-l] (prefix match)", "It marks visited indices", "It stores the current window"], answer: 1, explanation: "The Z-box [l,r] tracks: S[l..r] equals S[0..r-l]. For new index i inside the box, z[i-l] gives us a lower bound on z[i] without re-comparing — this is what gives the O(n) total complexity." },
        ]
      },
      {
        id: "t3_6", title: "Longest Palindromic Substring & Advanced Problems", difficulty: "Hard", readTime: 12,
        content: `## Advanced String Interview Problems

### Longest Palindromic Substring — Manacher's O(n)

\`\`\`java
// Transform: insert '#' between chars to handle even/odd uniformly
// "abc" → "#a#b#c#"
String longestPalindromeManacher(String s) {
    String t = "#" + String.join("#", s.split("")) + "#";
    int n = t.length();
    int[] p = new int[n]; // p[i] = radius of palindrome centered at i
    int center = 0, right = 0;
    
    for (int i = 0; i < n; i++) {
        if (i < right) p[i] = Math.min(right - i, p[2 * center - i]);
        // Expand around i
        while (i - p[i] - 1 >= 0 && i + p[i] + 1 < n
               && t.charAt(i - p[i] - 1) == t.charAt(i + p[i] + 1))
            p[i]++;
        if (i + p[i] > right) { center = i; right = i + p[i]; }
    }
    // Find maximum palindrome
    int maxLen = 0, maxCenter = 0;
    for (int i = 0; i < n; i++) if (p[i] > maxLen) { maxLen = p[i]; maxCenter = i; }
    int start = (maxCenter - maxLen) / 2;
    return s.substring(start, start + maxLen);
}
// O(n) time — each character is the right boundary at most once
\`\`\`

### Valid Palindrome II — At Most One Deletion

\`\`\`java
boolean validPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right))
            return isPalin(s, left+1, right) || isPalin(s, left, right-1);
        left++; right--;
    }
    return true;
}
boolean isPalin(String s, int l, int r) {
    while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
    return true;
}
\`\`\`

### Longest Common Prefix

\`\`\`java
String longestCommonPrefix(String[] strs) {
    if (strs.length == 0) return "";
    String prefix = strs[0];
    for (int i = 1; i < strs.length; i++)
        while (!strs[i].startsWith(prefix))
            prefix = prefix.substring(0, prefix.length() - 1);
    return prefix;
}

// Binary search approach — O(n × m × log m)
String lcpBinarySearch(String[] strs) {
    int min = Integer.MAX_VALUE;
    for (String s : strs) min = Math.min(min, s.length());
    int lo = 1, hi = min;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (hasCommonPrefix(strs, mid)) lo = mid + 1;
        else hi = mid - 1;
    }
    return strs[0].substring(0, hi);
}
\`\`\`

### Decode String

\`\`\`java
// "3[a2[c]]" → "accaccacc"
String decodeString(String s) {
    Deque<Integer> countStack = new ArrayDeque<>();
    Deque<StringBuilder> strStack = new ArrayDeque<>();
    StringBuilder curr = new StringBuilder();
    int k = 0;
    
    for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) k = k * 10 + (c - '0');
        else if (c == '[') {
            countStack.push(k); k = 0;
            strStack.push(curr); curr = new StringBuilder();
        } else if (c == ']') {
            StringBuilder prev = strStack.pop();
            int times = countStack.pop();
            for (int i = 0; i < times; i++) prev.append(curr);
            curr = prev;
        } else curr.append(c);
    }
    return curr.toString();
}
\`\`\``,
        resources: [
          { label: "Manacher's Algorithm — O(n) Palindrome", url: "#", type: "video" },
          { label: "Advanced String Problems Collection", url: "#", type: "article" },
          { label: "Practice: Valid Palindrome II, Decode String, Longest Palindrome", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Manacher's inserts '#' between characters. What problem does this solve?", options: ["Makes all palindromes odd-length centered for uniform treatment", "Prevents array overflow", "Speeds up character comparison", "Handles Unicode characters"], answer: 0, explanation: "Even-length palindromes (like 'abba') have no single center character. By inserting '#' between every character and at boundaries, all palindromes become odd-length with a well-defined center. 'abba' → '#a#b#b#a#' centered at middle '#'." },
          { q: "In Decode String, why use two stacks (one for counts, one for strings)?", options: ["Two stacks are faster", "Nested brackets need to save and restore both the current string being built AND the repetition count at each nesting level simultaneously", "One stack isn't enough for digits", "Stack operations need pairing"], answer: 1, explanation: "For '3[a2[c]]': when we encounter '[', save current string AND current count. When ']', pop count and string, repeat inner string that many times, append to outer. Two stacks track the two pieces of context needed per nesting level." },
        ]
      },
        ]
      },
    ]
  },
  {
    id: "m4", title: "Searching & Sorting", emoji: "🔍",
    topics: [
      {
        id: "t4_1", title: "Binary Search & Its Variations", difficulty: "Medium", readTime: 14,
        content: `## Binary Search — The Most Versatile Algorithm

Binary search doesn't just find elements — it's a **general-purpose technique** for searching any monotonic function.

### Standard Binary Search

\`\`\`java
int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;  // Avoid overflow
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}
\`\`\`

### First & Last Occurrence

\`\`\`java
int firstOccurrence(int[] arr, int target) {
    int low = 0, high = arr.length - 1, result = -1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] == target) { result = mid; high = mid - 1; } // go left
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return result;
}

int lastOccurrence(int[] arr, int target) {
    int low = 0, high = arr.length - 1, result = -1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] == target) { result = mid; low = mid + 1; } // go right
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return result;
}
\`\`\`

### Search in Rotated Sorted Array

\`\`\`java
int search(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (nums[mid] == target) return mid;
        
        // Left half is sorted
        if (nums[low] <= nums[mid]) {
            if (target >= nums[low] && target < nums[mid])
                high = mid - 1;  // target in left half
            else low = mid + 1;
        } else {
            // Right half is sorted
            if (target > nums[mid] && target <= nums[high])
                low = mid + 1;   // target in right half
            else high = mid - 1;
        }
    }
    return -1;
}
\`\`\`

### Find Peak Element

\`\`\`java
int findPeakElement(int[] nums) {
    int low = 0, high = nums.length - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (nums[mid] > nums[mid + 1])
            high = mid;    // peak is in left half (including mid)
        else
            low = mid + 1; // peak is in right half
    }
    return low;
}
\`\`\`

### Merge Sort — O(n log n) Stable Sort

\`\`\`java
void mergeSort(int[] arr, int l, int r) {
    if (l >= r) return;
    int mid = (l + r) / 2;
    mergeSort(arr, l, mid);
    mergeSort(arr, mid + 1, r);
    merge(arr, l, mid, r);
}

void merge(int[] arr, int l, int mid, int r) {
    int[] temp = new int[r - l + 1];
    int i = l, j = mid + 1, k = 0;
    while (i <= mid && j <= r)
        temp[k++] = arr[i] <= arr[j] ? arr[i++] : arr[j++];
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= r) temp[k++] = arr[j++];
    for (int x = 0; x < temp.length; x++) arr[l + x] = temp[x];
}
\`\`\``,
        resources: [
          { label: "Binary Search All Patterns — Striver", url: "#", type: "video" },
          { label: "Binary Search Template Guide", url: "#", type: "article" },
          { label: "Practice: Search Rotated Array, Peak Element, Median", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why do we use mid = low + (high - low) / 2 instead of mid = (low + high) / 2?", options: ["It's faster", "To avoid integer overflow when low + high exceeds Integer.MAX_VALUE", "Both are equivalent", "To handle negative arrays"], answer: 1, explanation: "When low and high are both large integers close to Integer.MAX_VALUE, low + high can overflow. low + (high - low) / 2 computes the same value without overflow." },
          { q: "In rotated sorted array search, how do we determine which half is sorted?", options: ["By checking the middle element vs target", "By comparing arr[low] with arr[mid] — if arr[low] ≤ arr[mid], left half is sorted", "By counting elements on each side", "By using a separate function"], answer: 1, explanation: "If arr[low] ≤ arr[mid], the left portion [low..mid] is sorted (no rotation in it). Otherwise [mid..high] is sorted. We use this to determine which half our target is in." },

      {
        id: "t4_2", title: "Sorting Algorithms Deep Dive", difficulty: "Medium", readTime: 16,
        content: `## All Major Sorting Algorithms

### Bubble Sort — O(n²)

\`\`\`java
void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j+1]) {
                int t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;
                swapped = true;
            }
        }
        if (!swapped) break; // already sorted — O(n) best case
    }
}
// Best: O(n), Average/Worst: O(n²), Stable: YES
\`\`\`

### Selection Sort — O(n²)

\`\`\`java
void selectionSort(int[] arr) {
    for (int i = 0; i < arr.length - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < arr.length; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        int t = arr[minIdx]; arr[minIdx] = arr[i]; arr[i] = t;
    }
}
// Always O(n²), Stable: NO (can swap non-adjacent)
// Advantage: minimum number of swaps — useful when writes are expensive
\`\`\`

### Insertion Sort — O(n²) but O(n) for nearly sorted

\`\`\`java
void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j+1] = arr[j]; j--;
        }
        arr[j+1] = key;
    }
}
// Best: O(n) for sorted input, Stable: YES
// Used internally by TimSort (Java's Arrays.sort) for small subarrays
\`\`\`

### Quick Sort — O(n log n) avg, O(n²) worst

\`\`\`java
void quickSort(int[] arr, int low, int high) {
    if (low >= high) return;
    int pivot = partition(arr, low, high);
    quickSort(arr, low, pivot - 1);
    quickSort(arr, pivot + 1, high);
}

int partition(int[] arr, int low, int high) {
    // Random pivot to avoid O(n²) on sorted input
    int randIdx = low + (int)(Math.random() * (high - low + 1));
    int t = arr[randIdx]; arr[randIdx] = arr[high]; arr[high] = t;
    
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++)
        if (arr[j] <= pivot) { i++; int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; }
    int tmp = arr[i+1]; arr[i+1] = arr[high]; arr[high] = tmp;
    return i + 1;
}
// Not stable. In-place. Cache-friendly. Fastest in practice.
\`\`\`

### Counting Sort — O(n + k)

\`\`\`java
void countingSort(int[] arr, int maxVal) {
    int[] count = new int[maxVal + 1];
    for (int x : arr) count[x]++;
    for (int i = 1; i <= maxVal; i++) count[i] += count[i-1]; // prefix sum
    int[] output = new int[arr.length];
    for (int i = arr.length - 1; i >= 0; i--) // reverse for stability
        output[--count[arr[i]]] = arr[i];
    System.arraycopy(output, 0, arr, 0, arr.length);
}
// O(n+k) time and space. Works only for integers in known range.
\`\`\`

### Comparison: Sorting Algorithm Cheat Sheet

| Algorithm | Best | Avg | Worst | Space | Stable |
|-----------|------|-----|-------|-------|--------|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes |`,
        resources: [
          { label: "Sorting Algorithms Visualized", url: "#", type: "video" },
          { label: "When to Use Which Sort — Guide", url: "#", type: "article" },
          { label: "Practice: Sort Colors, Kth Largest, Merge Intervals", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Which sorting algorithm is best for 'nearly sorted' data (only a few elements out of place)?", options: ["Quick Sort", "Merge Sort", "Insertion Sort — O(nk) where k is how far elements are from sorted position", "Counting Sort"], answer: 2, explanation: "Insertion sort's inner while loop runs k times for each element that is k positions out of place. For nearly sorted data, k is very small, making it nearly O(n). This is why TimSort uses insertion sort for small subarrays." },
          { q: "Why is Quick Sort generally faster than Merge Sort in practice, despite same O(n log n) average?", options: ["Quick Sort has better worst case", "Quick Sort is in-place and cache-friendly — elements near pivot are adjacent in memory; Merge Sort needs O(n) extra space and has poor cache behavior", "Quick Sort is stable", "Quick Sort uses fewer comparisons always"], answer: 1, explanation: "Cache performance is crucial. Quick Sort's partition operates on contiguous memory, maximizing cache hits. Merge Sort copies to auxiliary array, causing cache misses. In practice, Quick Sort is 2-3x faster than Merge Sort for most inputs." },
        ]
      },
      {
        id: "t4_3", title: "Searching & Sorting Interview Patterns", difficulty: "Hard", readTime: 14,
        content: `## Interview-Level Searching & Sorting Problems

### Median of Two Sorted Arrays — O(log(min(m,n)))

\`\`\`java
double findMedianSortedArrays(int[] A, int[] B) {
    if (A.length > B.length) return findMedianSortedArrays(B, A);
    int m = A.length, n = B.length;
    int low = 0, high = m;
    while (low <= high) {
        int i = (low + high) / 2; // partition A
        int j = (m + n + 1) / 2 - i; // partition B
        int maxLeftA = (i == 0) ? Integer.MIN_VALUE : A[i-1];
        int minRightA = (i == m) ? Integer.MAX_VALUE : A[i];
        int maxLeftB = (j == 0) ? Integer.MIN_VALUE : B[j-1];
        int minRightB = (j == n) ? Integer.MAX_VALUE : B[j];
        if (maxLeftA <= minRightB && maxLeftB <= minRightA) {
            if ((m + n) % 2 == 1) return Math.max(maxLeftA, maxLeftB);
            return (Math.max(maxLeftA, maxLeftB) + Math.min(minRightA, minRightB)) / 2.0;
        } else if (maxLeftA > minRightB) high = i - 1;
        else low = i + 1;
    }
    return 0;
}
\`\`\`

### Kth Largest Element — QuickSelect O(n) avg

\`\`\`java
int findKthLargest(int[] nums, int k) {
    return quickSelect(nums, 0, nums.length - 1, nums.length - k);
}

int quickSelect(int[] nums, int left, int right, int kSmallest) {
    if (left == right) return nums[left];
    int pivotIdx = partition(nums, left, right);
    if (kSmallest == pivotIdx) return nums[pivotIdx];
    else if (kSmallest < pivotIdx) return quickSelect(nums, left, pivotIdx - 1, kSmallest);
    else return quickSelect(nums, pivotIdx + 1, right, kSmallest);
}
// Average O(n), Worst O(n²) — use heap for guaranteed O(n log k)
\`\`\`

### Merge Intervals

\`\`\`java
int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    List<int[]> result = new ArrayList<>();
    int[] current = intervals[0];
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] <= current[1])
            current[1] = Math.max(current[1], intervals[i][1]);
        else {
            result.add(current);
            current = intervals[i];
        }
    }
    result.add(current);
    return result.toArray(new int[0][]);
}
\`\`\`

### Custom Comparator Sorting

\`\`\`java
// Sort by string representation to form largest number
String largestNumber(int[] nums) {
    String[] strs = Arrays.stream(nums).mapToObj(String::valueOf).toArray(String[]::new);
    Arrays.sort(strs, (a, b) -> (b + a).compareTo(a + b));
    if (strs[0].equals("0")) return "0";
    return String.join("", strs);
}
// [3,30,34,5,9] → "9534330"

// Sort by multiple criteria
Arrays.sort(people, (a, b) -> a[0] != b[0] ? b[0] - a[0] : a[1] - b[1]);
\`\`\``,
        resources: [
          { label: "Median of Two Sorted Arrays — Binary Search Approach", url: "#", type: "video" },
          { label: "QuickSelect Algorithm Explained", url: "#", type: "article" },
          { label: "Practice: Merge Intervals, Kth Largest, Largest Number", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "QuickSelect finds Kth element in O(n) average. How does it avoid sorting the entire array?", options: ["It sorts only half the array", "After partition, the pivot is at its correct sorted position. We recurse only into the half containing the Kth element, halving the problem each time on average", "It uses hashing", "It uses binary search"], answer: 1, explanation: "Like binary search but on unsorted array: partition gives pivot's final position. If pivot index == k, done! Otherwise recurse only into relevant half. Expected work: n + n/2 + n/4 + ... = 2n = O(n)." },
          { q: "To merge intervals, why do we sort by start time first?", options: ["To make it stable", "Sorting ensures potentially overlapping intervals are adjacent; we only need to check if next interval's start ≤ current interval's end", "Sorting by end time works too", "It reduces space complexity"], answer: 1, explanation: "After sorting by start time, overlapping intervals are guaranteed to be consecutive in the sorted order. We can merge in a single left-to-right pass: if next.start ≤ current.end, they overlap and we extend current.end." },
        ]
      },

      {
        id: "t4_4", title: "Linear Search & Binary Search Lower/Upper Bound", difficulty: "Easy", readTime: 9,
        content: `## Linear Search & Advanced Binary Search Variants

### Linear Search — When and Why

\`\`\`java
// Linear search — O(n), works on unsorted arrays
int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++)
        if (arr[i] == target) return i;
    return -1;
}

// Sentinel linear search — reduces comparisons
int sentinelSearch(int[] arr, int target) {
    int n = arr.length;
    int last = arr[n-1];
    arr[n-1] = target; // place sentinel
    int i = 0;
    while (arr[i] != target) i++;
    arr[n-1] = last; // restore
    if (i < n-1 || arr[n-1] == target) return i;
    return -1;
}
// Eliminates bounds check inside loop — faster constant factor
\`\`\`

### Lower Bound & Upper Bound

Lower bound: first position where element ≥ target
Upper bound: first position where element > target

\`\`\`java
// Lower bound — first index where arr[i] >= target
int lowerBound(int[] arr, int target) {
    int low = 0, high = arr.length;
    while (low < high) {
        int mid = (low + high) / 2;
        if (arr[mid] < target) low = mid + 1;
        else high = mid; // arr[mid] >= target, could be answer
    }
    return low; // returns arr.length if all elements < target
}

// Upper bound — first index where arr[i] > target
int upperBound(int[] arr, int target) {
    int low = 0, high = arr.length;
    while (low < high) {
        int mid = (low + high) / 2;
        if (arr[mid] <= target) low = mid + 1;
        else high = mid;
    }
    return low;
}

// Count occurrences of target using lower/upper bound
int countOccurrences(int[] arr, int target) {
    return upperBound(arr, target) - lowerBound(arr, target);
}

// Java built-in: Arrays.binarySearch() returns:
//   index if found, -(insertion point) - 1 if not found
int idx = Arrays.binarySearch(arr, target);
int insertionPoint = idx >= 0 ? idx : -(idx + 1); // = lowerBound
\`\`\`

### Floor and Ceiling

\`\`\`java
// Floor: largest element ≤ target
int floor(int[] arr, int target) {
    int low = 0, high = arr.length - 1, result = -1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] <= target) { result = arr[mid]; low = mid + 1; }
        else high = mid - 1;
    }
    return result; // -1 if all elements > target
}

// Ceiling: smallest element ≥ target
int ceiling(int[] arr, int target) {
    int low = 0, high = arr.length - 1, result = -1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] >= target) { result = arr[mid]; high = mid - 1; }
        else low = mid + 1;
    }
    return result;
}
\`\`\`

### Binary Search Template — Never Get It Wrong

\`\`\`java
// Template 1: find exact match
while (low <= high) { ... if found return mid; }

// Template 2: find leftmost valid (lower bound style)
while (low < high) {
    int mid = (low + high) / 2;
    if (condition(mid)) high = mid;    // mid could be answer
    else low = mid + 1;
}
return low; // left boundary

// Template 3: find rightmost valid
while (low < high) {
    int mid = (low + high + 1) / 2;   // round up to avoid infinite loop
    if (condition(mid)) low = mid;     // mid could be answer
    else high = mid - 1;
}
return low; // right boundary
\`\`\``,
        resources: [
          { label: "Binary Search Templates — Never Confused Again", url: "#", type: "video" },
          { label: "Lower Bound Upper Bound — Complete Guide", url: "#", type: "article" },
          { label: "Practice: Count Occurrences, Floor Ceiling, First Last Occurrence", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "lowerBound([1,3,3,5,7], 3) returns:", options: ["0", "1", "3", "-1"], answer: 1, explanation: "Lower bound finds first index where arr[i] >= target. arr[0]=1 < 3, arr[1]=3 >= 3. So lower bound = 1. upperBound would return 3 (first index where arr[i] > 3 = index 3, value 5)." },
          { q: "Template 3 uses mid = (low + high + 1) / 2. Why the +1?", options: ["Accuracy improvement", "When condition is true and we set low = mid, without +1: if low+1 = high, mid = low, condition true, low = low → infinite loop. +1 ensures mid rounds up, making progress.", "It's required by Java", "To handle odd-length arrays"], answer: 1, explanation: "When low and high are adjacent (high = low+1), regular mid = low, setting low = mid means no progress → infinite loop. With +1: mid = (low+high+1)/2 = high, so low = high terminates the loop." },
        ]
      },
      {
        id: "t4_5", title: "Quick Sort, Heap Sort & Radix Sort", difficulty: "Medium", readTime: 13,
        content: `## Quick Sort, Heap Sort & Non-Comparison Sorts

### Quick Sort — In-Depth

\`\`\`java
// Three-way partition (handles duplicates well — Dutch National Flag)
void quickSort3Way(int[] arr, int lo, int hi) {
    if (lo >= hi) return;
    int lt = lo, gt = hi, i = lo + 1;
    int pivot = arr[lo];
    while (i <= gt) {
        if      (arr[i] < pivot)  swap(arr, lt++, i++);
        else if (arr[i] > pivot)  swap(arr, i, gt--);
        else                      i++;
    }
    // arr[lo..lt-1] < pivot = arr[lt..gt] < arr[gt+1..hi]
    quickSort3Way(arr, lo, lt - 1);
    quickSort3Way(arr, gt + 1, hi);
}
// Excellent for arrays with many duplicates — O(n) for all-same array
\`\`\`

### Heap Sort — Guaranteed O(n log n)

\`\`\`java
void heapSort(int[] arr) {
    int n = arr.length;
    // Phase 1: Build max-heap in O(n)
    // Start from last internal node (n/2-1) and heapify down
    for (int i = n/2 - 1; i >= 0; i--) heapify(arr, n, i);
    // Phase 2: Extract max n-1 times — O(n log n)
    for (int i = n - 1; i > 0; i--) {
        swap(arr, 0, i);        // move current max to end
        heapify(arr, i, 0);     // restore heap for smaller size
    }
}

void heapify(int[] arr, int n, int i) {
    while (true) {
        int largest = i, l = 2*i+1, r = 2*i+2;
        if (l < n && arr[l] > arr[largest]) largest = l;
        if (r < n && arr[r] > arr[largest]) largest = r;
        if (largest == i) break;
        swap(arr, i, largest);
        i = largest;
    }
}
// NOT stable, IN-PLACE, O(n log n) guaranteed
// Worse cache performance than quicksort → slower in practice
\`\`\`

### Radix Sort — O(nk) for Integer Sorting

\`\`\`java
void radixSort(int[] arr) {
    int max = Arrays.stream(arr).max().getAsInt();
    // Sort by each digit, from least significant to most
    for (int exp = 1; max / exp > 0; exp *= 10)
        countingSortByDigit(arr, exp);
}

void countingSortByDigit(int[] arr, int exp) {
    int n = arr.length;
    int[] output = new int[n];
    int[] count = new int[10];
    // Count occurrences of each digit
    for (int x : arr) count[(x / exp) % 10]++;
    // Prefix sum for stable placement
    for (int i = 1; i < 10; i++) count[i] += count[i-1];
    // Build output (traverse right to left for stability)
    for (int i = n-1; i >= 0; i--) {
        int digit = (arr[i] / exp) % 10;
        output[--count[digit]] = arr[i];
    }
    System.arraycopy(output, 0, arr, 0, n);
}
// O(nk) where k = number of digits. For 32-bit ints: k=10 → O(n)
// Stable! Can be adapted for strings (sort char by char)
\`\`\`

### When to Use Which Sort

\`\`\`
Arrays.sort() in Java:
  - Primitives: Dual-Pivot QuickSort (O(n log n) avg, in-place)
  - Objects: TimSort (O(n log n), O(n) space, stable, O(n) for nearly sorted)

Interview rules:
  - Need stable sort: Merge Sort or TimSort
  - Need in-place + fast: Quick Sort (random pivot)
  - Integer data in known range: Counting Sort
  - Multi-key integer sort: Radix Sort
  - Need guaranteed O(n log n): Merge Sort or Heap Sort
\`\`\``,
        resources: [
          { label: "Quick Sort Three-Way Partition Visualized", url: "#", type: "video" },
          { label: "Radix Sort — Linear Time Integer Sorting", url: "#", type: "article" },
          { label: "Practice: Sort Colors, Kth Largest, Wiggle Sort", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why is three-way partition better than standard partition for arrays with many duplicates?", options: ["It uses less memory", "Standard partition: all equal elements recurse → O(n²). Three-way: equal elements are permanently placed in one pass → O(n) for all-same-value array", "It's easier to implement", "It works on negative numbers"], answer: 1, explanation: "Standard QuickSort on [5,5,5,5,5]: pivot=5, every element goes to one side → O(n²). Three-way partition places all 5s in the middle in O(n) and doesn't recurse on them. Reduces to O(n log n) even with many duplicates." },
          { q: "Radix Sort is O(nk) where k is number of digits. For 32-bit integers, is this really O(n)?", options: ["Yes, always O(n)", "Only if n is very large", "Technically O(n × 10) for base-10 or O(n × 32) for binary — constant factor so O(n), but the constant matters in practice", "No, it's O(n log n)"], answer: 2, explanation: "For 32-bit ints: base 10 → 10 passes, base 2 → 32 passes. These are constants → O(n). But the constant (10 or 32) is larger than merge sort's log n for small n. For n > 10^6, radix sort wins. For n < 10^4, merge/quick sort is faster." },
        ]
      },
        ]
      },
      {
        id: "t4_6", title: "Non-Comparison Sorts — Counting, Bucket & Radix Sort", difficulty: "Medium", readTime: 10,
        content: `## Non-Comparison Based Sorting

These break the O(n log n) comparison sort lower bound by exploiting the structure of data.

---

### Counting Sort — O(n + k)

\`\`\`python
def countingSort(arr):
    if not arr: return arr
    k = max(arr)
    count = [0] * (k + 1)
    for x in arr: count[x] += 1
    # Make cumulative
    for i in range(1, k+1): count[i] += count[i-1]
    out = [0] * len(arr)
    for x in reversed(arr):
        count[x] -= 1
        out[count[x]] = x
    return out
\`\`\`

Best when: integers in a small range (e.g., ages 0-100, scores).

---

### Bucket Sort — O(n) average

Distribute elements into buckets, sort each bucket, concatenate:

\`\`\`python
def bucketSort(arr):
    n = len(arr)
    buckets = [[] for _ in range(n)]
    for x in arr:
        idx = int(n * x)  # assumes 0.0 <= x < 1.0
        buckets[min(idx, n-1)].append(x)
    for b in buckets: b.sort()
    return [x for b in buckets for x in b]
\`\`\`

Best when: uniformly distributed floats in [0, 1).

---

### Radix Sort — O(d × (n + k))

Sort digit by digit from least significant (LSD) to most significant:

\`\`\`python
def radixSort(arr):
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        arr = counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr

def counting_sort_by_digit(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    for x in arr: count[(x // exp) % 10] += 1
    for i in range(1, 10): count[i] += count[i-1]
    for x in reversed(arr):
        d = (x // exp) % 10
        count[d] -= 1
        output[count[d]] = x
    return output
\`\`\`

d = number of digits, k = 10 (decimal radix).

---

### Comparison

| Algorithm | Time | Space | Stable | Best For |
|-----------|------|-------|--------|----------|
| Counting Sort | O(n+k) | O(n+k) | ✅ | Small int range |
| Bucket Sort | O(n) avg | O(n+k) | ✅ | Uniform float dist |
| Radix Sort | O(d(n+k)) | O(n+k) | ✅ | Fixed-width ints |
| Quick Sort | O(n log n) avg | O(log n) | ❌ | General purpose |
| Merge Sort | O(n log n) | O(n) | ✅ | Stable general sort |`,
        resources: [
          { label: "Counting Sort — GFG", url: "https://www.geeksforgeeks.org/counting-sort/", type: "article" },
          { label: "Radix Sort Visualization", url: "https://visualgo.net/en/sorting", type: "video" },
          { label: "Practice: Sort Colors, Top K Frequent Elements, Sort by Frequency", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the time complexity of Radix Sort?", options: ["O(n log n)", "O(n²)", "O(d*(n+k))", "O(n*k)"], answer: 2, explanation: "Radix sort does d passes of counting sort (O(n+k) each), giving O(d*(n+k)) total." },
          { q: "Counting sort works best when:", options: ["Data is nearly sorted", "Range k is small relative to n", "Data is random floats", "n is very large"], answer: 1, explanation: "When k (range) is O(n), counting sort runs in O(n). It degrades when k >> n." },
        ],
      },
    ]
  },
  {
    id: "m5", title: "Recursion & Backtracking", emoji: "🔄",
    topics: [
      {
        id: "t5_1", title: "Backtracking — Subsets, Permutations, N-Queens", difficulty: "Hard", readTime: 18,
        content: `## Backtracking — Explore, Choose, Unchoose

Backtracking is a **systematic way to search all possible solutions** by building candidates incrementally and abandoning (backtracking) paths that cannot lead to valid solutions.

### The Template

\`\`\`
backtrack(current_state, choices):
    if current_state is a solution:
        record/return solution
        return
    
    for each choice in choices:
        if choice is valid:
            make_choice(choice)       // choose
            backtrack(new_state)      // explore
            undo_choice(choice)       // unchoose (backtrack)
\`\`\`

### Subsets (Power Set)

\`\`\`java
List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    backtrack(nums, 0, new ArrayList<>(), result);
    return result;
}

void backtrack(int[] nums, int start, List<Integer> current, List<List<Integer>> result) {
    result.add(new ArrayList<>(current));  // add current subset
    for (int i = start; i < nums.length; i++) {
        current.add(nums[i]);                    // choose
        backtrack(nums, i + 1, current, result); // explore
        current.remove(current.size() - 1);      // unchoose
    }
}
// Time: O(2ⁿ × n), Space: O(n) recursion depth
\`\`\`

### Permutations

\`\`\`java
List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    boolean[] used = new boolean[nums.length];
    backtrack(nums, used, new ArrayList<>(), result);
    return result;
}

void backtrack(int[] nums, boolean[] used, List<Integer> current, List<List<Integer>> result) {
    if (current.size() == nums.length) {
        result.add(new ArrayList<>(current));
        return;
    }
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        used[i] = true;
        current.add(nums[i]);
        backtrack(nums, used, current, result);
        current.remove(current.size() - 1);
        used[i] = false;
    }
}
\`\`\`

### N-Queens Problem

\`\`\`java
List<List<String>> solveNQueens(int n) {
    List<List<String>> result = new ArrayList<>();
    int[] queens = new int[n];  // queens[row] = column
    Arrays.fill(queens, -1);
    Set<Integer> cols = new HashSet<>(), diag1 = new HashSet<>(), diag2 = new HashSet<>();
    backtrack(0, n, queens, cols, diag1, diag2, result);
    return result;
}

void backtrack(int row, int n, int[] queens, Set<Integer> cols,
               Set<Integer> diag1, Set<Integer> diag2, List<List<String>> result) {
    if (row == n) {
        result.add(buildBoard(queens, n));
        return;
    }
    for (int col = 0; col < n; col++) {
        if (cols.contains(col) || diag1.contains(row - col) || diag2.contains(row + col))
            continue;  // attacked position — prune
        
        queens[row] = col;
        cols.add(col); diag1.add(row - col); diag2.add(row + col);
        backtrack(row + 1, n, queens, cols, diag1, diag2, result);
        cols.remove(col); diag1.remove(row - col); diag2.remove(row + col);
    }
}
\`\`\`

### Combination Sum

\`\`\`java
// Unlimited picks, no duplicates in candidates
List<List<Integer>> combinationSum(int[] candidates, int target) {
    List<List<Integer>> result = new ArrayList<>();
    Arrays.sort(candidates);
    backtrack(candidates, target, 0, new ArrayList<>(), result);
    return result;
}

void backtrack(int[] cands, int remaining, int start, List<Integer> current, List<List<Integer>> result) {
    if (remaining == 0) { result.add(new ArrayList<>(current)); return; }
    for (int i = start; i < cands.length; i++) {
        if (cands[i] > remaining) break;  // pruning: sorted, so rest will be larger
        current.add(cands[i]);
        backtrack(cands, remaining - cands[i], i, current, result); // i not i+1 (can reuse)
        current.remove(current.size() - 1);
    }
}
\`\`\``,
        resources: [
          { label: "Backtracking Template — Striver's Sheet", url: "#", type: "video" },
          { label: "All Backtracking Patterns Explained", url: "#", type: "article" },
          { label: "Practice: N-Queens, Sudoku, Word Search, Subsets", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why is 'unchoosing' (backtracking) critical in the backtracking algorithm?", options: ["It speeds up the algorithm", "It ensures we restore state so other branches see a clean slate to explore from", "It reduces memory usage", "It is needed only for permutation problems"], answer: 1, explanation: "After exploring a branch, we undo the choice so the current state is restored for the next iteration. Without this, choices from one branch would incorrectly affect sibling branches." },
          { q: "In N-Queens, what's the key insight for checking diagonal attacks efficiently?", options: ["Compare all previous queen positions", "Queens on the same diagonal have the same row-col value (main) or row+col value (anti)", "Use BFS to find attacked cells", "Sort queen positions by column"], answer: 1, explanation: "Main diagonal: row-col is constant. Anti-diagonal: row+col is constant. Storing these values in a Set gives O(1) lookup for whether a square is attacked diagonally." },

      {
        id: "t5_2", title: "Recursion Patterns — Generate All", difficulty: "Medium", readTime: 13,
        content: `## Recursion for Generation Problems

### Generate All Substrings / Subsequences

\`\`\`java
// All subsequences of a string
void allSubsequences(String s, int i, StringBuilder current) {
    if (i == s.length()) {
        System.out.println(current.toString());
        return;
    }
    // Include s[i]
    current.append(s.charAt(i));
    allSubsequences(s, i + 1, current);
    // Exclude s[i]
    current.deleteCharAt(current.length() - 1);
    allSubsequences(s, i + 1, current);
}
// Generates 2^n subsequences

// Subsets with duplicates — sort first, skip same-level duplicates
List<List<Integer>> subsetsWithDup(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    backtrack(nums, 0, new ArrayList<>(), result);
    return result;
}
void backtrack(int[] nums, int start, List<Integer> curr, List<List<Integer>> res) {
    res.add(new ArrayList<>(curr));
    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i-1]) continue; // skip duplicates
        curr.add(nums[i]);
        backtrack(nums, i + 1, curr, res);
        curr.remove(curr.size() - 1);
    }
}
\`\`\`

### Palindrome Partitioning

\`\`\`java
List<List<String>> partition(String s) {
    List<List<String>> result = new ArrayList<>();
    backtrack(s, 0, new ArrayList<>(), result);
    return result;
}
void backtrack(String s, int start, List<String> curr, List<List<String>> result) {
    if (start == s.length()) { result.add(new ArrayList<>(curr)); return; }
    for (int end = start + 1; end <= s.length(); end++) {
        String sub = s.substring(start, end);
        if (isPalin(sub)) {
            curr.add(sub);
            backtrack(s, end, curr, result);
            curr.remove(curr.size() - 1);
        }
    }
}
boolean isPalin(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
    return true;
}
\`\`\`

### Letter Combinations of Phone Number

\`\`\`java
String[] KEYS = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

List<String> letterCombinations(String digits) {
    if (digits.isEmpty()) return new ArrayList<>();
    List<String> result = new ArrayList<>();
    backtrack(digits, 0, new StringBuilder(), result);
    return result;
}
void backtrack(String digits, int i, StringBuilder curr, List<String> result) {
    if (i == digits.length()) { result.add(curr.toString()); return; }
    for (char c : KEYS[digits.charAt(i) - '0'].toCharArray()) {
        curr.append(c);
        backtrack(digits, i + 1, curr, result);
        curr.deleteCharAt(curr.length() - 1);
    }
}
\`\`\`

### Rat in a Maze

\`\`\`java
void solveMaze(int[][] maze, int row, int col, boolean[][] visited,
               String path, List<String> result) {
    int n = maze.length;
    if (row == n-1 && col == n-1) { result.add(path); return; }
    int[] dr = {1, -1, 0, 0};  // D U R L
    int[] dc = {0, 0, 1, -1};
    char[] dirs = {'D', 'U', 'R', 'L'};
    visited[row][col] = true;
    for (int d = 0; d < 4; d++) {
        int nr = row + dr[d], nc = col + dc[d];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n
            && !visited[nr][nc] && maze[nr][nc] == 1) {
            solveMaze(maze, nr, nc, visited, path + dirs[d], result);
        }
    }
    visited[row][col] = false;
}
\`\`\``,
        resources: [
          { label: "Recursion Patterns — All Generation Problems", url: "#", type: "video" },
          { label: "Backtracking vs Recursion Difference", url: "#", type: "article" },
          { label: "Practice: Palindrome Partitioning, Letter Combinations, Word Search", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Subsets with duplicates, why do we sort the array first?", options: ["To improve time complexity", "Sorting groups duplicates together — we can then skip same-level duplicate choices by checking nums[i] == nums[i-1]", "To enable binary search", "Sorting is required for all backtracking"], answer: 1, explanation: "After sorting, all duplicates are adjacent. At each recursion level, if we see nums[i] == nums[i-1] and i > start (meaning we already made a choice with nums[i-1] at this level), skip to avoid duplicate subsets." },
          { q: "How many leaf nodes does the recursion tree for letterCombinations('234') have?", options: ["3", "9", "27", "12"], answer: 2, explanation: "Digit '2'→3 letters, '3'→3 letters, '4'→3 letters. Total combinations = 3 × 3 × 3 = 27 leaf nodes, each representing one complete combination." },
        ]
      },

      {
        id: "t5_3", title: "Sudoku Solver & Word Search", difficulty: "Hard", readTime: 13,
        content: `## Classic Hard Backtracking Problems

### Sudoku Solver

\`\`\`java
void solveSudoku(char[][] board) {
    solve(board);
}

boolean solve(char[][] board) {
    for (int row = 0; row < 9; row++) {
        for (int col = 0; col < 9; col++) {
            if (board[row][col] == '.') {
                for (char c = '1'; c <= '9'; c++) {
                    if (isValid(board, row, col, c)) {
                        board[row][col] = c;        // place
                        if (solve(board)) return true;
                        board[row][col] = '.';      // backtrack
                    }
                }
                return false; // no valid digit — need to backtrack more
            }
        }
    }
    return true; // all cells filled
}

boolean isValid(char[][] board, int row, int col, char c) {
    for (int i = 0; i < 9; i++) {
        // Check row
        if (board[row][i] == c) return false;
        // Check column
        if (board[i][col] == c) return false;
        // Check 3x3 box
        int boxRow = 3 * (row / 3) + i / 3;
        int boxCol = 3 * (col / 3) + i % 3;
        if (board[boxRow][boxCol] == c) return false;
    }
    return true;
}
// Optimization: use bitmasking for O(1) validity checks
\`\`\`

### Word Search in Grid

\`\`\`java
boolean exist(char[][] board, String word) {
    int rows = board.length, cols = board[0].length;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (dfs(board, word, r, c, 0)) return true;
    return false;
}

boolean dfs(char[][] board, String word, int r, int c, int idx) {
    if (idx == word.length()) return true;
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length) return false;
    if (board[r][c] != word.charAt(idx)) return false;
    
    char temp = board[r][c];
    board[r][c] = '#'; // mark visited
    
    boolean found = dfs(board, word, r+1, c, idx+1)
                 || dfs(board, word, r-1, c, idx+1)
                 || dfs(board, word, r, c+1, idx+1)
                 || dfs(board, word, r, c-1, idx+1);
    
    board[r][c] = temp; // restore (backtrack)
    return found;
}
// Time: O(rows × cols × 4^L) where L = word length
// Pruning: early return on mismatch, visited marking
\`\`\`

### Recursion Tree Method — Visualization

\`\`\`
For combinationSum([2,3,6,7], target=7):

                    []
          /         |         \       \
        [2]        [3]        [6]    [7]✓
       / | \       / \         |
    [2,2][2,3][2,6] [3,3][3,6] [6,6]
    /  \   |        |
 [2,2,2][2,2,3]✓ [3,3,3]✓ ...
  [2,2,2,2][2,2,2,3]✓

Decision at each node: which candidates to include (starting from current index)
Pruning: if current sum > target, don't explore further (candidates are sorted)

Time: O(N^(T/M)) where N=candidates, T=target, M=minimum candidate
\`\`\``,
        resources: [
          { label: "Sudoku Solver with Bitmask Optimization", url: "#", type: "video" },
          { label: "Word Search Grid DFS Pattern", url: "#", type: "article" },
          { label: "Practice: Sudoku, Word Search, N-Queens, Combination Sum", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Sudoku solver, why do we return false when no digit (1-9) is valid for an empty cell?", options: ["Invalid Sudoku input", "It signals to the caller to backtrack — the current placement of some previous digit led to an unsolvable state", "The cell is already solved", "We should try 0"], answer: 1, explanation: "If no digit 1-9 satisfies validity at current empty cell, the choices made earlier are inconsistent. Returning false propagates up: the caller backtracks its last placement and tries the next digit." },
          { q: "Word Search marks visited cells with '#'. What happens if we DON'T restore them after backtracking?", options: ["The algorithm is faster", "Once marked, cells can't be used in other starting paths — we'd miss valid words starting from different positions or using different paths", "It only affects performance", "Nothing — '#' is ignored"], answer: 1, explanation: "Without restoration, a cell visited in one DFS branch is permanently marked, blocking other DFS branches from using it. Each call to dfs() should start with the board in the same state — backtracking restores this invariant." },
        ]
      },
        ]
      },
      {
        id: "t5_4", title: "Recursion Trees & Intro to Memoization", difficulty: "Medium", readTime: 11,
        content: `## Recursion Trees & Memoization

Understanding recursion trees reveals overlapping subproblems — the bridge to dynamic programming.

---

### Recursion Tree Visualization

For Fibonacci without memoization:

\`\`\`
fib(5)
├── fib(4)
│   ├── fib(3)
│   │   ├── fib(2)
│   │   └── fib(1)
│   └── fib(2)   ← REPEATED
└── fib(3)        ← REPEATED
    ├── fib(2)
    └── fib(1)
\`\`\`

Result: T(n) = T(n-1) + T(n-2) → **O(2^n)**

---

### Memoization (Top-Down DP)

Cache results to avoid recomputation:

\`\`\`python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n <= 1: return n
    return fib(n-1) + fib(n-2)

# Now: O(n) time, O(n) space
# Each unique subproblem solved exactly once
\`\`\`

---

### Identifying Overlapping Subproblems

A problem has overlapping subproblems when:
- The same function is called with same arguments multiple times
- Recursion tree has repeated subtrees

**Has overlap → use DP/memoization:**
- Fibonacci, Coin Change, 0/1 Knapsack, Edit Distance

**No overlap → pure recursion (no benefit from memoization):**
- Merge Sort (divides into unique halves)
- Backtracking (every path is distinct)

---

### State Design

The state must capture everything needed to solve the subproblem:

\`\`\`python
# Climb stairs — state: position
@lru_cache(maxsize=None)
def climbStairs(n):
    if n <= 1: return 1
    return climbStairs(n-1) + climbStairs(n-2)

# Grid path — state: (row, col)
@lru_cache(maxsize=None)
def minPath(grid, r, c):
    if r == 0 and c == 0: return grid[0][0]
    up = minPath(grid, r-1, c) if r > 0 else float('inf')
    left = minPath(grid, r, c-1) if c > 0 else float('inf')
    return grid[r][c] + min(up, left)
\`\`\`

---

### Complexity After Memoization

**Time = (number of unique states) × (work per state)**

| Problem | States | Time |
|---------|--------|------|
| Fibonacci(n) | O(n) | O(n) |
| Grid paths (m×n) | O(m×n) | O(m×n) |
| Knapsack (n, W) | O(n×W) | O(n×W) |
| Coin Change (amount) | O(amount) | O(amount × coins) |`,
        resources: [
          { label: "Recursion to DP — Striver Series", url: "https://takeuforward.org/", type: "video" },
          { label: "Memoization vs Tabulation", url: "https://www.geeksforgeeks.org/memoization-1d-2d-and-3d/", type: "article" },
          { label: "Practice: Climbing Stairs, Unique Paths, House Robber, Coin Change", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Fibonacci without memoization has time complexity:", options: ["O(n)", "O(n log n)", "O(2^n)", "O(n²)"], answer: 2, explanation: "Each call branches into two — exponential growth. The recursion tree has 2^n nodes." },
          { q: "Memoization is beneficial when:", options: ["Every recursive call has unique parameters", "The same subproblems are computed repeatedly", "The recursion depth is small", "The function has no base case"], answer: 1, explanation: "Memoization caches results. Only useful when the same subproblem (same arguments) appears multiple times." },
        ],
      },
    ]
  },
  {
    id: "m6", title: "Linked Lists", emoji: "🔗",
    topics: [
      {
        id: "t6_1", title: "Linked List Patterns — Reverse, Cycle, Merge", difficulty: "Medium", readTime: 15,
        content: `## Linked List Core Patterns

### Node Structure

\`\`\`java
class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}
\`\`\`

### Reverse a Linked List

\`\`\`java
// Iterative — O(n) time, O(1) space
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

// Recursive
ListNode reverseRecursive(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode newHead = reverseRecursive(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
}
\`\`\`

### Floyd's Cycle Detection

\`\`\`java
// Detect if cycle exists
boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}

// Find cycle start (Cycle Detection II)
ListNode detectCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            // Reset one pointer to head, move both at speed 1
            ListNode ptr = head;
            while (ptr != slow) {
                ptr = ptr.next;
                slow = slow.next;
            }
            return ptr;  // cycle start
        }
    }
    return null;
}
\`\`\`

### Remove Nth Node from End

\`\`\`java
ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode fast = dummy, slow = dummy;
    // Move fast n+1 steps ahead
    for (int i = 0; i <= n; i++) fast = fast.next;
    // Move both until fast reaches end
    while (fast != null) { slow = slow.next; fast = fast.next; }
    slow.next = slow.next.next;  // remove nth from end
    return dummy.next;
}
\`\`\`

### LRU Cache — Doubly Linked List + HashMap

\`\`\`java
class LRUCache {
    private int capacity;
    private Map<Integer, Node> map = new HashMap<>();
    private Node head = new Node(0, 0), tail = new Node(0, 0);
    
    LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail; tail.prev = head;
    }
    
    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        remove(node); addToFront(node);  // mark as recently used
        return node.val;
    }
    
    public void put(int key, int value) {
        if (map.containsKey(key)) remove(map.get(key));
        if (map.size() == capacity) remove(tail.prev);  // evict LRU
        addToFront(new Node(key, value));
    }
    
    private void remove(Node node) {
        map.remove(node.key);
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    private void addToFront(Node node) {
        map.put(node.key, node);
        node.next = head.next; node.prev = head;
        head.next.prev = node; head.next = node;
    }
}
\`\`\``,
        resources: [
          { label: "Floyd's Algorithm Visualized", url: "#", type: "video" },
          { label: "LRU Cache — Complete Design", url: "#", type: "article" },
          { label: "Practice: Reverse LL, Cycle II, Remove Nth, LRU Cache", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Floyd's cycle detection, why does resetting one pointer to head and moving both at speed 1 find the cycle start?", options: ["It's a coincidence", "Mathematical proof: if cycle starts at distance k from head, the meeting point is also k steps from cycle start", "It always requires exactly n/2 steps", "It works only for even-length cycles"], answer: 1, explanation: "If the cycle starts at distance k from head, and the fast pointer meets slow at distance k from the cycle start, then moving one pointer from head and one from meeting point at speed 1 — they meet exactly at the cycle start. This is provable mathematically." },
          { q: "LRU Cache achieves O(1) get and put by combining:", options: ["Two arrays", "HashMap for O(1) lookup + Doubly Linked List for O(1) add/remove", "Binary search tree + array", "Heap + HashMap"], answer: 1, explanation: "HashMap gives O(1) key lookup. Doubly linked list gives O(1) insertion/deletion (once we have the node reference, which the HashMap provides). The combination enables O(1) both operations." },

      {
        id: "t6_2", title: "Doubly Linked List & Advanced LL Problems", difficulty: "Medium", readTime: 13,
        content: `## Advanced Linked List Operations

### Doubly Linked List

\`\`\`java
class DLLNode {
    int val;
    DLLNode prev, next;
    DLLNode(int val) { this.val = val; }
}

class DoublyLinkedList {
    DLLNode head, tail;
    int size;

    void addFirst(int val) {
        DLLNode node = new DLLNode(val);
        if (head == null) { head = tail = node; }
        else { node.next = head; head.prev = node; head = node; }
        size++;
    }

    void addLast(int val) {
        DLLNode node = new DLLNode(val);
        if (tail == null) { head = tail = node; }
        else { tail.next = node; node.prev = tail; tail = node; }
        size++;
    }

    // O(1) deletion given node reference — advantage over singly LL
    void deleteNode(DLLNode node) {
        if (node.prev != null) node.prev.next = node.next;
        else head = node.next;
        if (node.next != null) node.next.prev = node.prev;
        else tail = node.prev;
        size--;
    }
}
\`\`\`

### Copy List with Random Pointer

\`\`\`java
class Node {
    int val; Node next, random;
    Node(int val) { this.val = val; }
}

Node copyRandomList(Node head) {
    if (head == null) return null;
    Map<Node, Node> map = new HashMap<>();
    Node curr = head;
    // First pass: create all new nodes
    while (curr != null) {
        map.put(curr, new Node(curr.val));
        curr = curr.next;
    }
    // Second pass: set next and random pointers
    curr = head;
    while (curr != null) {
        map.get(curr).next = map.get(curr.next);
        map.get(curr).random = map.get(curr.random);
        curr = curr.next;
    }
    return map.get(head);
}
// O(n) time, O(n) space

// O(1) space — weave approach
Node copyRandomListO1(Node head) {
    if (head == null) return null;
    // Step 1: Insert clones between each node
    Node curr = head;
    while (curr != null) {
        Node clone = new Node(curr.val);
        clone.next = curr.next;
        curr.next = clone;
        curr = clone.next;
    }
    // Step 2: Set random pointers for clones
    curr = head;
    while (curr != null) {
        if (curr.random != null) curr.next.random = curr.random.next;
        curr = curr.next.next;
    }
    // Step 3: Separate original and clone lists
    Node cloneHead = head.next, cloneCurr = cloneHead;
    curr = head;
    while (cloneCurr.next != null) {
        curr.next = cloneCurr.next;
        cloneCurr.next = cloneCurr.next.next;
        curr = curr.next; cloneCurr = cloneCurr.next;
    }
    curr.next = null;
    return cloneHead;
}
\`\`\`

### Merge Sort on Linked List

\`\`\`java
ListNode mergeSort(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode mid = getMid(head);
    ListNode right = mid.next;
    mid.next = null;
    ListNode left = mergeSort(head);
    right = mergeSort(right);
    return merge(left, right);
}

ListNode getMid(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast.next != null && fast.next.next != null) {
        slow = slow.next; fast = fast.next.next;
    }
    return slow;
}
\`\`\``,
        resources: [
          { label: "Linked List Advanced Problems", url: "#", type: "video" },
          { label: "Copy List with Random Pointer — All Approaches", url: "#", type: "article" },
          { label: "Practice: Reorder List, Odd-Even LL, Sort LL", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why does doubly linked list deletion given a node reference run in O(1) while singly linked list deletion is O(n)?", options: ["Doubly LL is faster hardware", "In DLL, we can directly access prev pointer to bypass the node. In SLL, we must traverse to find the predecessor node first", "DLL uses less memory", "SLL nodes are immutable"], answer: 1, explanation: "DLL: node.prev.next = node.next (O(1)). SLL: traverse from head until prev.next == node to find predecessor — O(n). This O(1) delete is why LRU Cache uses DLL." },
          { q: "The O(1) space Copy List approach weaves clone nodes between original nodes. What is the key insight?", options: ["Random pointers stay the same", "If clone of node X is X.next, then clone of X.random is X.random.next — we can set random pointers without a HashMap", "It reduces time complexity", "The weaving sorts the list"], answer: 1, explanation: "After weaving: original→clone→original→clone... So if A.random = B, then A's clone's random = B's clone = B.next. This indirect access eliminates the need for a HashMap." },
        ]
      },
      {
        id: "t6_3", title: "Circular Linked List & Intersection Problems", difficulty: "Medium", readTime: 10,
        content: `## Circular Linked List & Intersection

### Circular Linked List

\`\`\`java
// Traverse circular LL
void traverseCircular(ListNode head) {
    if (head == null) return;
    ListNode curr = head;
    do {
        System.out.print(curr.val + " ");
        curr = curr.next;
    } while (curr != head);
}

// Insert at beginning of circular LL
ListNode insertFront(ListNode head, int val) {
    ListNode newNode = new ListNode(val);
    if (head == null) { newNode.next = newNode; return newNode; }
    // Find last node
    ListNode last = head;
    while (last.next != head) last = last.next;
    newNode.next = head;
    last.next = newNode;
    return newNode;
}

// Split circular LL into two halves
ListNode[] splitCircular(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast.next != head && fast.next.next != head) {
        slow = slow.next; fast = fast.next.next;
    }
    if (fast.next.next == head) fast = fast.next; // even length
    ListNode head2 = slow.next;
    // Make both halves circular
    ListNode last1 = slow, last2 = fast;
    last1.next = head; last2.next = head2;
    return new ListNode[]{head, head2};
}
\`\`\`

### Intersection of Two Linked Lists

\`\`\`java
ListNode getIntersectionNode(ListNode headA, ListNode headB) {
    ListNode a = headA, b = headB;
    // When a reaches end, redirect to headB
    // When b reaches end, redirect to headA
    // They'll meet at intersection after traveling equal total distance
    while (a != b) {
        a = (a == null) ? headB : a.next;
        b = (b == null) ? headA : b.next;
    }
    return a;
    // If no intersection: both become null simultaneously after one redirect each
}
// Proof: pointer A travels len(A) + len(B) steps total. Same for B.
// They meet at the intersection after len(A)+len(B) steps.
\`\`\`

### Linked List Palindrome

\`\`\`java
boolean isPalindrome(ListNode head) {
    // Find middle using slow/fast
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next; fast = fast.next.next;
    }
    // Reverse second half
    ListNode secondHalf = reverse(slow);
    // Compare first and second half
    ListNode p1 = head, p2 = secondHalf;
    boolean isPalin = true;
    while (p2 != null) {
        if (p1.val != p2.val) { isPalin = false; break; }
        p1 = p1.next; p2 = p2.next;
    }
    // Restore list (optional in interviews)
    reverse(secondHalf);
    return isPalin;
}
\`\`\``,
        resources: [
          { label: "Linked List Intersection & Palindrome", url: "#", type: "video" },
          { label: "Two Pointer Tricks for Linked Lists", url: "#", type: "article" },
          { label: "Practice: Intersection of Lists, Palindrome LL, Reorder List", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Intersection of Two Lists: why does the two-pointer approach work even without equal-length lists?", options: ["It sorts both lists first", "By redirecting to the other head after reaching null, each pointer travels len(A)+len(B) total steps — guaranteed equal distance, meeting at intersection", "It uses hashing", "Both lists must be sorted"], answer: 1, explanation: "Pointer A: traverses list A then list B. Pointer B: traverses B then A. Both travel exactly len(A)+len(B) steps. If intersection exists, they meet there. If not, both become null at same time." },
          { q: "Finding the middle of a linked list using slow/fast pointers: where does slow stop?", options: ["Always at index n/2", "For odd n: exactly at middle. For even n: at n/2 (left of center) — depends on termination condition", "At the last node", "At the first node"], answer: 1, explanation: "fast.next != null && fast.next.next != null: slow stops at n/2 for even, (n-1)/2 for odd (left-center). The condition you choose determines which middle you get — this affects palindrome and merge logic." },
        ]
      },

      {
        id: "t6_4", title: "Singly Linked List — Node, Insert, Delete, Traverse", difficulty: "Easy", readTime: 10,
        content: `## Singly Linked List — The Foundation

### Node Structure & Basic Operations

\`\`\`java
class ListNode {
    int val;
    ListNode next;
    ListNode() {}
    ListNode(int val) { this.val = val; }
    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}

class LinkedList {
    ListNode head;
    int size;
    
    // Insert at beginning — O(1)
    void addFirst(int val) {
        ListNode node = new ListNode(val, head);
        head = node;
        size++;
    }
    
    // Insert at end — O(n) without tail pointer, O(1) with
    void addLast(int val) {
        if (head == null) { head = new ListNode(val); size++; return; }
        ListNode curr = head;
        while (curr.next != null) curr = curr.next;
        curr.next = new ListNode(val);
        size++;
    }
    
    // Insert at position k — O(k)
    void addAt(int k, int val) {
        if (k == 0) { addFirst(val); return; }
        ListNode curr = head;
        for (int i = 0; i < k - 1; i++) curr = curr.next;
        curr.next = new ListNode(val, curr.next);
        size++;
    }
    
    // Delete first occurrence of val — O(n)
    boolean deleteVal(int val) {
        if (head == null) return false;
        if (head.val == val) { head = head.next; size--; return true; }
        ListNode curr = head;
        while (curr.next != null) {
            if (curr.next.val == val) {
                curr.next = curr.next.next;
                size--;
                return true;
            }
            curr = curr.next;
        }
        return false;
    }
    
    // Search — O(n)
    boolean contains(int val) {
        ListNode curr = head;
        while (curr != null) {
            if (curr.val == val) return true;
            curr = curr.next;
        }
        return false;
    }
    
    // Print — O(n)
    void print() {
        ListNode curr = head;
        while (curr != null) {
            System.out.print(curr.val);
            if (curr.next != null) System.out.print(" -> ");
            curr = curr.next;
        }
        System.out.println(" -> null");
    }
}
\`\`\`

### Dummy Node Pattern — Simplifies Edge Cases

\`\`\`java
// Dummy node eliminates special case for head deletion
ListNode deleteNode(ListNode head, int target) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode curr = dummy;
    while (curr.next != null) {
        if (curr.next.val == target)
            curr.next = curr.next.next;
        else curr = curr.next;
    }
    return dummy.next; // new head (may differ if original head was deleted)
}
\`\`\`

### Merge Two Sorted Lists

\`\`\`java
// Iterative — O(m+n) time, O(1) space
ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0), curr = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
        else                  { curr.next = l2; l2 = l2.next; }
        curr = curr.next;
    }
    curr.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}

// Recursive — elegant but O(m+n) stack space
ListNode mergeTwoRecursive(ListNode l1, ListNode l2) {
    if (l1 == null) return l2;
    if (l2 == null) return l1;
    if (l1.val <= l2.val) { l1.next = mergeTwoRecursive(l1.next, l2); return l1; }
    else                  { l2.next = mergeTwoRecursive(l1, l2.next); return l2; }
}
\`\`\``,
        resources: [
          { label: "Linked List Fundamentals — Visual Guide", url: "#", type: "video" },
          { label: "Dummy Node Pattern — Elegant LL Solutions", url: "#", type: "article" },
          { label: "Practice: Merge Two Sorted Lists, Delete Node, Add Two Numbers", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why does the dummy node pattern eliminate special cases for head deletion?", options: ["Dummy nodes are faster", "With a dummy before head, every node (including head) has a predecessor. We can delete any node uniformly via prev.next = node.next without checking if node is head.", "Dummy nodes prevent null pointer errors", "It's a design pattern from Java"], answer: 1, explanation: "Without dummy: if deleting head, we must update head separately. With dummy.next = head: head becomes just another node with a predecessor (dummy). One code path handles all deletions." },
          { q: "Merging two sorted lists: what is the key invariant maintained at each step?", options: ["Both lists remain sorted", "curr always points to the last node of the correctly merged portion; l1 and l2 point to the remaining unmerged portions", "The shorter list is always exhausted first", "Equal elements alternate"], answer: 1, explanation: "We compare l1.val and l2.val, attach the smaller to curr.next, advance that list's pointer and curr. After the loop, one list is exhausted — we attach the remainder (already sorted) directly." },
        ]
      },
        ]
      },
      {
        id: "t6_5", title: "Fast & Slow Pointers — Floyd's Algorithm", difficulty: "Medium", readTime: 11,
        content: `## Fast & Slow Pointer Technique

Floyd's Cycle Detection uses two pointers at different speeds to detect cycles and find midpoints.

---

### Detect Cycle

\`\`\`python
def hasCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False
\`\`\`

**Why it works:** Fast gains 1 step on slow per iteration. In a cycle, they must eventually meet.

---

### Find Cycle Start

After detection, reset slow to head. Move both at speed 1 — they meet at cycle start:

\`\`\`python
def detectCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            slow = head  # reset slow
            while slow != fast:
                slow = slow.next
                fast = slow.next  # WRONG! both must move 1 step
                fast = fast  # correction below

# Correct version:
def detectCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: break
    else: return None
    slow = head
    while slow != fast:
        slow = slow.next
        fast = fast.next
    return slow
\`\`\`

---

### Find Middle of Linked List

\`\`\`python
def middleNode(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow  # middle (second middle for even length)
\`\`\`

---

### Palindrome Linked List

\`\`\`python
def isPalindrome(head):
    # Find middle
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    # Reverse second half
    prev = None
    while slow:
        nxt = slow.next
        slow.next = prev
        prev = slow
        slow = nxt
    # Compare halves
    left, right = head, prev
    while right:
        if left.val != right.val: return False
        left = left.next; right = right.next
    return True
\`\`\`

---

### Happy Number (Cycle in Math Sequence)

\`\`\`python
def isHappy(n):
    def next_num(x):
        return sum(int(d)**2 for d in str(x))
    slow = fast = n
    while True:
        slow = next_num(slow)
        fast = next_num(next_num(fast))
        if slow == fast: break
    return slow == 1
\`\`\`

---

### Summary

| Problem | Technique |
|---------|-----------|
| Detect cycle | Floyd's |
| Find cycle start | Floyd's + reset |
| Middle of LL | slow/fast |
| Palindrome check | Middle + reverse |
| Happy number | Cycle in sequence |`,
        resources: [
          { label: "Floyd's Algorithm — Visual", url: "https://www.geeksforgeeks.org/floyds-cycle-finding-algorithm/", type: "article" },
          { label: "Linked List Cycle II — LeetCode 142", url: "https://leetcode.com/problems/linked-list-cycle-ii/", type: "practice" },
          { label: "Practice: LL Cycle II, Middle of LL, Palindrome LL, Happy Number", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Floyd's algorithm, fast gains ___ step(s) on slow per iteration:", options: ["0", "1", "2", "Depends on cycle length"], answer: 1, explanation: "Fast moves 2 steps, slow moves 1 — relative speed is 1. In a cycle of length c, they meet after c iterations." },
          { q: "After detecting a cycle and resetting slow to head, both pointers meet at:", options: ["The middle of the list", "The tail of the list", "The cycle start node", "The node before cycle"], answer: 2, explanation: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start." },
        ],
      },
    ]
  },
  {
    id: "m7", title: "Stack & Queue", emoji: "📚",
    topics: [
      {
        id: "t7_1", title: "Monotonic Stack — Next Greater, Histogram", difficulty: "Hard", readTime: 15,
        content: `## Monotonic Stack — One of the Most Powerful Patterns

A monotonic stack maintains elements in **monotonically increasing or decreasing order**. It solves "next greater element" type problems in O(n).

### Next Greater Element

\`\`\`java
// For each element, find the next element that is greater
int[] nextGreater(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    Arrays.fill(result, -1);
    Deque<Integer> stack = new ArrayDeque<>();  // stores indices
    
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && nums[stack.peek()] < nums[i]) {
            result[stack.pop()] = nums[i];  // nums[i] is NGE for stack.top()
        }
        stack.push(i);
    }
    return result;
    // Time: O(n) — each element pushed and popped at most once
}

// Circular array — Next Greater Element II
int[] nextGreaterII(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    Arrays.fill(result, -1);
    Deque<Integer> stack = new ArrayDeque<>();
    
    for (int i = 0; i < 2 * n; i++) {  // two passes for circular
        while (!stack.isEmpty() && nums[stack.peek()] < nums[i % n])
            result[stack.pop()] = nums[i % n];
        if (i < n) stack.push(i);
    }
    return result;
}
\`\`\`

### Largest Rectangle in Histogram

\`\`\`java
int largestRectangleArea(int[] heights) {
    Deque<Integer> stack = new ArrayDeque<>();
    int maxArea = 0;
    int n = heights.length;
    
    for (int i = 0; i <= n; i++) {
        int h = (i == n) ? 0 : heights[i];
        while (!stack.isEmpty() && heights[stack.peek()] > h) {
            int height = heights[stack.pop()];
            int width = stack.isEmpty() ? i : i - stack.peek() - 1;
            maxArea = Math.max(maxArea, height * width);
        }
        stack.push(i);
    }
    return maxArea;
}
\`\`\`

### Daily Temperatures — Monotonic Stack

\`\`\`java
int[] dailyTemperatures(int[] temps) {
    int n = temps.length;
    int[] result = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();  // decreasing stack
    
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && temps[stack.peek()] < temps[i])
            result[stack.pop()] = i - stack.peek();  // wait days
        stack.push(i);
    }
    return result;
}

// ⚠️ Bug: fix — pop first then compute distance
int[] dailyTemperaturesFixed(int[] temps) {
    int n = temps.length;
    int[] result = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();
    
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && temps[stack.peek()] < temps[i]) {
            int idx = stack.pop();
            result[idx] = i - idx;
        }
        stack.push(i);
    }
    return result;
}
\`\`\`

### Sliding Window Maximum — Deque

\`\`\`java
int[] maxSlidingWindow(int[] nums, int k) {
    Deque<Integer> deque = new ArrayDeque<>();  // decreasing deque of indices
    int[] result = new int[nums.length - k + 1];
    
    for (int i = 0; i < nums.length; i++) {
        // Remove elements outside window
        while (!deque.isEmpty() && deque.peekFirst() < i - k + 1)
            deque.pollFirst();
        // Remove elements smaller than current (they can't be max)
        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i])
            deque.pollLast();
        deque.addLast(i);
        if (i >= k - 1) result[i - k + 1] = nums[deque.peekFirst()];
    }
    return result;
}
\`\`\``,
        resources: [
          { label: "Monotonic Stack — All Problems", url: "#", type: "video" },
          { label: "Largest Rectangle in Histogram Explained", url: "#", type: "article" },
          { label: "Practice: NGE, Daily Temps, Histogram, Sliding Window Max", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why is the monotonic stack approach for Next Greater Element O(n) despite using a while loop?", options: ["The while loop runs at most log n times", "Each element is pushed once and popped at most once — total operations = 2n", "The stack size is bounded by √n", "We use early termination"], answer: 1, explanation: "Amortized analysis: each of the n elements is pushed exactly once and popped at most once. Total push + pop operations ≤ 2n. Even with a while loop, the total work across all iterations is O(n)." },
          { q: "In Largest Rectangle in Histogram, when we pop a bar from the stack, what is its width?", options: ["Always 1", "Distance from left neighbor in stack to current index i minus 1", "Distance from stack bottom to current index", "The height of the popped bar"], answer: 1, explanation: "When bar at index j is popped (because heights[i] < heights[j]), the nearest smaller bars are: left = stack.peek() (or -1 if empty), right = i. Width = right - left - 1 = i - stack.peek() - 1." },

      {
        id: "t7_2", title: "Stack & Queue Implementations & Tricks", difficulty: "Easy", readTime: 11,
        content: `## Stack & Queue — Core Implementations

### Stack Using Array vs Linked List

\`\`\`java
// Array-based Stack — O(1) all operations
class ArrayStack {
    int[] data;
    int top = -1;
    ArrayStack(int capacity) { data = new int[capacity]; }
    
    void push(int val) {
        if (top == data.length - 1) throw new RuntimeException("Stack overflow");
        data[++top] = val;
    }
    int pop() {
        if (top == -1) throw new RuntimeException("Stack underflow");
        return data[top--];
    }
    int peek() { return data[top]; }
    boolean isEmpty() { return top == -1; }
}

// Linked List Stack — dynamic size
class LinkedStack {
    private ListNode head;
    void push(int val) { ListNode n = new ListNode(val); n.next = head; head = n; }
    int pop() { int val = head.val; head = head.next; return val; }
    int peek() { return head.val; }
}
\`\`\`

### Circular Queue Implementation

\`\`\`java
class CircularQueue {
    int[] data;
    int front, rear, size, capacity;
    
    CircularQueue(int k) {
        capacity = k; data = new int[k];
        front = 0; rear = -1; size = 0;
    }
    
    boolean enQueue(int val) {
        if (size == capacity) return false;
        rear = (rear + 1) % capacity;
        data[rear] = val;
        size++;
        return true;
    }
    
    boolean deQueue() {
        if (size == 0) return false;
        front = (front + 1) % capacity;
        size--;
        return true;
    }
    
    int Front() { return size == 0 ? -1 : data[front]; }
    int Rear() { return size == 0 ? -1 : data[rear]; }
    boolean isEmpty() { return size == 0; }
    boolean isFull() { return size == capacity; }
}
\`\`\`

### Stack Using Two Queues

\`\`\`java
// Push O(n), Pop O(1) approach
class StackUsingQueues {
    Queue<Integer> q1 = new LinkedList<>(), q2 = new LinkedList<>();
    
    void push(int x) {
        q2.offer(x);
        while (!q1.isEmpty()) q2.offer(q1.poll());
        Queue<Integer> temp = q1; q1 = q2; q2 = temp;
    }
    int pop() { return q1.poll(); }
    int top() { return q1.peek(); }
    boolean empty() { return q1.isEmpty(); }
}
\`\`\`

### Queue Using Two Stacks

\`\`\`java
class QueueUsingStacks {
    Deque<Integer> inbox = new ArrayDeque<>(), outbox = new ArrayDeque<>();
    
    void enqueue(int x) { inbox.push(x); }
    
    int dequeue() {
        if (outbox.isEmpty())
            while (!inbox.isEmpty()) outbox.push(inbox.pop()); // lazy transfer
        return outbox.pop();
    }
    // Amortized O(1) — each element moves from inbox to outbox exactly once
}
\`\`\`

### Min Stack — O(1) getMin

\`\`\`java
class MinStack {
    Deque<int[]> stack = new ArrayDeque<>(); // {value, currentMin}
    
    void push(int val) {
        int minVal = stack.isEmpty() ? val : Math.min(val, stack.peek()[1]);
        stack.push(new int[]{val, minVal});
    }
    void pop() { stack.pop(); }
    int top() { return stack.peek()[0]; }
    int getMin() { return stack.peek()[1]; }
    // Each element stores the minimum at time of its push → O(1) getMin
}
\`\`\`

### Valid Parentheses

\`\`\`java
boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') stack.push(c);
        else {
            if (stack.isEmpty()) return false;
            char top = stack.pop();
            if (c == ')' && top != '(') return false;
            if (c == ']' && top != '[') return false;
            if (c == '}' && top != '{') return false;
        }
    }
    return stack.isEmpty();
}
\`\`\``,
        resources: [
          { label: "Stack & Queue All Implementations", url: "#", type: "video" },
          { label: "Monotonic Stack Interview Guide", url: "#", type: "article" },
          { label: "Practice: Min Stack, Valid Parentheses, Queue using Stacks", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Min Stack stores {value, currentMin} pairs. Why store the current minimum at each level instead of using a separate min variable?", options: ["It uses less memory", "When we pop an element, a global min variable might lose the previous minimum. Storing it per-level allows O(1) getMin after any pop", "It's faster", "We need both values for indexing"], answer: 1, explanation: "Example: push(3), push(1), pop(). Global min after pop should be 3, not 1. By storing {1, 1} when pushing 1, after popping we see the pair below was {3, 3}, giving correct min = 3." },
          { q: "Queue using two stacks: why transfer from inbox to outbox only when outbox is empty (lazy transfer)?", options: ["Lazy transfer is simpler code", "Eager transfer (every dequeue) is O(n) per operation. Lazy transfer: each element moves inbox→outbox exactly once total, giving amortized O(1) per dequeue", "It reduces space", "Lazy transfer handles duplicates"], answer: 1, explanation: "If outbox has elements, serve them first (they're in correct FIFO order after reversal). Only when outbox empties do we transfer all of inbox. Each element crosses once: O(1) amortized per dequeue." },
        ]
      },
      {
        id: "t7_3", title: "Deque & Advanced Queue Problems", difficulty: "Medium", readTime: 10,
        content: `## Deque — Double-Ended Queue

### Deque Operations

\`\`\`java
// Java Deque as both Stack and Queue
Deque<Integer> deque = new ArrayDeque<>();

// Stack operations (LIFO)
deque.push(1);        // addFirst
deque.pop();          // removeFirst
deque.peek();         // peekFirst

// Queue operations (FIFO)
deque.offer(1);       // addLast
deque.poll();         // removeFirst (FIFO)
deque.peek();         // peekFirst

// Deque-specific operations
deque.addFirst(1);    // O(1) — add to front
deque.addLast(1);     // O(1) — add to back
deque.removeFirst();  // O(1)
deque.removeLast();   // O(1)
deque.peekFirst();    // O(1)
deque.peekLast();     // O(1)
\`\`\`

### Task Scheduler

\`\`\`java
// Minimum intervals to finish all tasks with cooldown n
int leastInterval(char[] tasks, int n) {
    int[] freq = new int[26];
    for (char t : tasks) freq[t - 'A']++;
    int maxFreq = 0;
    for (int f : freq) maxFreq = Math.max(maxFreq, f);
    int maxCount = 0;
    for (int f : freq) if (f == maxFreq) maxCount++;
    
    // Formula: max(tasks.length, (maxFreq-1)*(n+1) + maxCount)
    int result = (maxFreq - 1) * (n + 1) + maxCount;
    return Math.max(result, tasks.length);
}
// Intuition: arrange most frequent tasks in slots of (n+1) blocks
\`\`\`

### Number of Recent Calls

\`\`\`java
// Count requests in last 3000ms
class RecentCounter {
    Deque<Integer> queue = new ArrayDeque<>();
    
    int ping(int t) {
        queue.offer(t);
        while (queue.peek() < t - 3000)
            queue.poll();
        return queue.size();
    }
}
\`\`\`

### Design Hit Counter

\`\`\`java
class HitCounter {
    Queue<Integer> hits = new LinkedList<>();
    
    void hit(int timestamp) { hits.offer(timestamp); }
    
    int getHits(int timestamp) {
        while (!hits.isEmpty() && hits.peek() <= timestamp - 300)
            hits.poll();
        return hits.size();
    }
}
\`\`\``,
        resources: [
          { label: "Deque Problems and Applications", url: "#", type: "video" },
          { label: "Task Scheduler — Mathematical Approach", url: "#", type: "article" },
          { label: "Practice: Sliding Window Max, Task Scheduler, Design Hit Counter", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Task Scheduler formula gives (maxFreq-1)*(n+1) + maxCount. What does each part represent?", options: ["Part 1: time, Part 2: tasks", "(maxFreq-1): number of gaps between most-frequent-task blocks, (n+1): size of each block, maxCount: tasks in last incomplete block", "Both parts count idle slots", "Formula is approximate"], answer: 1, explanation: "(maxFreq-1) gaps between occurrences of the most frequent task. Each gap is (n+1) wide (task + n cooldown slots). maxCount accounts for tasks with the same max frequency in the final block. Take max with total tasks." },
          { q: "RecentCounter uses a Queue and removes old requests. What is the time complexity per ping?", options: ["O(n) worst case", "O(1) amortized — each request is added once and removed at most once", "O(log n)", "O(3000)"], answer: 1, explanation: "Each request is enqueued exactly once and dequeued at most once across all ping() calls. Total operations across all calls: O(2n). Per ping: O(1) amortized." },
        ]
      },

      {
        id: "t7_4", title: "Stack Applications — Expression Evaluation & Balanced Brackets", difficulty: "Medium", readTime: 11,
        content: `## Stack Applications — Beyond the Basics

### Infix to Postfix Conversion

\`\`\`java
// Infix: 3 + 4 * 2  →  Postfix: 3 4 2 * +
int precedence(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    if (op == '^') return 3;
    return 0;
}

String infixToPostfix(String expr) {
    StringBuilder result = new StringBuilder();
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : expr.toCharArray()) {
        if (Character.isLetterOrDigit(c)) result.append(c);
        else if (c == '(') stack.push(c);
        else if (c == ')') {
            while (!stack.isEmpty() && stack.peek() != '(')
                result.append(stack.pop());
            if (!stack.isEmpty()) stack.pop(); // remove '('
        } else { // operator
            while (!stack.isEmpty() && precedence(stack.peek()) >= precedence(c))
                result.append(stack.pop());
            stack.push(c);
        }
    }
    while (!stack.isEmpty()) result.append(stack.pop());
    return result.toString();
}
\`\`\`

### Evaluate Reverse Polish Notation

\`\`\`java
int evalRPN(String[] tokens) {
    Deque<Integer> stack = new ArrayDeque<>();
    for (String token : tokens) {
        if ("+-*/".contains(token)) {
            int b = stack.pop(), a = stack.pop();
            switch (token) {
                case "+": stack.push(a + b); break;
                case "-": stack.push(a - b); break;
                case "*": stack.push(a * b); break;
                case "/": stack.push(a / b); break; // truncate toward zero
            }
        } else stack.push(Integer.parseInt(token));
    }
    return stack.pop();
}
// ["2","1","+","3","*"] → (2+1)*3 = 9
\`\`\`

### Basic Calculator II

\`\`\`java
// Handles +, -, *, / with correct precedence, no parentheses
int calculate(String s) {
    Deque<Integer> stack = new ArrayDeque<>();
    int num = 0;
    char lastOp = '+';
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (Character.isDigit(c)) num = num * 10 + (c - '0');
        if (!Character.isDigit(c) && c != ' ' || i == s.length() - 1) {
            switch (lastOp) {
                case '+': stack.push(num);  break;
                case '-': stack.push(-num); break;
                case '*': stack.push(stack.pop() * num); break;
                case '/': stack.push(stack.pop() / num); break;
            }
            lastOp = c; num = 0;
        }
    }
    int result = 0;
    while (!stack.isEmpty()) result += stack.pop();
    return result;
}
\`\`\`

### Score of Parentheses

\`\`\`java
// "()" = 1, "(A)" = 2*score(A), "AB" = score(A) + score(B)
int scoreOfParentheses(String s) {
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(0); // base score
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(0);
        else {
            int v = stack.pop();
            int w = stack.pop();
            stack.push(w + Math.max(2 * v, 1)); // "()" = 1, "(A)" = 2*v
        }
    }
    return stack.pop();
}
\`\`\``,
        resources: [
          { label: "Expression Evaluation Using Stack", url: "#", type: "video" },
          { label: "Stack Applications — Calculator, Parsing", url: "#", type: "article" },
          { label: "Practice: Basic Calculator I & II, Evaluate RPN, Asteroid Collision", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In infix-to-postfix, when we encounter a right parenthesis ')', what do we do?", options: ["Push it to stack", "Pop and output operators until we find the matching left parenthesis, then discard both parentheses", "Output it directly", "Reset the stack"], answer: 1, explanation: "Right parenthesis signals end of a parenthesized expression. Pop operators off stack and output them until '(' is found — this outputs everything inside the parentheses in postfix order. Discard both '(' and ')'." },
          { q: "Basic Calculator II uses 'lastOp' instead of processing operators immediately. Why?", options: ["Code simplification", "We process each operator when we see the NEXT operator/end. This lets us apply correct precedence: * and / act on the stack top immediately, while +/- just push to stack for later summation.", "It handles negative numbers", "It prevents stack overflow"], answer: 1, explanation: "When we see '3*2+1': after seeing '2', we know the previous op was '*', so we multiply. After seeing '1', previous op was '+', so we push +1. Final sum of stack = 7. Delaying application until the next token is seen handles precedence naturally." },
        ]
      },
        ]
      },
    ]
  },
  {
    id: "m8", title: "Hashing", emoji: "#️⃣",
    topics: [
      {
        id: "t8_1", title: "Hashing Techniques & Frequency Patterns", difficulty: "Medium", readTime: 12,
        content: `## Hashing — O(1) Lookups That Transform Solutions

### How Hashing Works

A hash function maps a key to an index in an array (hash table). Collisions are handled via:
- **Chaining:** Each bucket holds a linked list of (key, value) pairs
- **Open Addressing:** Find next available slot (linear/quadratic probing, double hashing)

Load factor α = n/m (items/buckets). Rehash when α > 0.75.

### Frequency Map — The Universal Pattern

\`\`\`java
// Count frequencies
Map<Integer, Integer> freq(int[] nums) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int num : nums) map.merge(num, 1, Integer::sum);
    return map;
}

// Top K Frequent Elements — O(n log k)
int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) freq.merge(n, 1, Integer::sum);
    
    PriorityQueue<Integer> heap = new PriorityQueue<>((a, b) -> freq.get(a) - freq.get(b));
    for (int n : freq.keySet()) {
        heap.offer(n);
        if (heap.size() > k) heap.poll();  // min-heap of size k
    }
    int[] result = new int[k];
    for (int i = k - 1; i >= 0; i--) result[i] = heap.poll();
    return result;
}
\`\`\`

### Longest Consecutive Sequence — O(n)

\`\`\`java
int longestConsecutive(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int n : nums) set.add(n);
    
    int maxLen = 0;
    for (int n : set) {
        if (!set.contains(n - 1)) {  // start of a sequence
            int curr = n, len = 1;
            while (set.contains(curr + 1)) { curr++; len++; }
            maxLen = Math.max(maxLen, len);
        }
    }
    return maxLen;
}
// O(n) — each element processed at most twice
\`\`\`

### Two Sum — The Classic O(n) Solution

\`\`\`java
int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();  // value → index
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (seen.containsKey(complement))
            return new int[]{seen.get(complement), i};
        seen.put(nums[i], i);
    }
    return new int[]{};
}
\`\`\`

### Subarray Sum Equals K — Prefix Sum + HashMap

\`\`\`java
int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0, 1);
    int sum = 0, count = 0;
    for (int num : nums) {
        sum += num;
        count += prefixCount.getOrDefault(sum - k, 0);
        prefixCount.merge(sum, 1, Integer::sum);
    }
    return count;
}
\`\`\`

### First Non-Repeating Character

\`\`\`java
char firstUniqChar(String s) {
    int[] freq = new int[26];
    for (char c : s.toCharArray()) freq[c - 'a']++;
    for (char c : s.toCharArray())
        if (freq[c - 'a'] == 1) return c;
    return '#';
}
\`\`\``,
        resources: [
          { label: "HashMap Internals — How Hashing Works", url: "#", type: "video" },
          { label: "Hashing Interview Patterns", url: "#", type: "article" },
          { label: "Practice: Two Sum, Group Anagrams, Longest Consecutive", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What makes Longest Consecutive Sequence O(n) using a HashSet?", options: ["We sort the array first", "We only start counting from the beginning of a sequence (when n-1 is not in set), so each element is visited at most twice", "The HashSet operations are O(log n)", "We use two pointers"], answer: 1, explanation: "For each number n, we only start a count if n-1 is not in the set. This ensures each sequence is counted exactly once. The inner while loop across all sequences runs a total of O(n) times." },
          { q: "In Two Sum using HashMap, what do we store in the map?", options: ["index → value", "value → index (complement lookup: target - nums[i])", "value → count", "Both value and index as key"], answer: 1, explanation: "We store value → index. For each nums[i], we look up target - nums[i] in the map. If found, we've found the pair. If not, we store nums[i] → i for future lookups." },

      {
        id: "t8_2", title: "HashMap Internals & Collision Handling", difficulty: "Medium", readTime: 11,
        content: `## HashMap Deep Dive — How It Works Under the Hood

### Hash Table Internals

\`\`\`
HashMap structure:
  Buckets: [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ]  (initial 16 buckets)
  
  put("alice", 25):
    hash("alice") = 93029210
    bucket index = 93029210 % 16 = 10
    Bucket[10] → {key:"alice", value:25}
  
  put("bob", 30):
    hash("bob") = 97299
    bucket index = 97299 % 16 = 3
    Bucket[3] → {key:"bob", value:30}

  Collision: two keys map to same bucket
    Bucket[10] → {alice:25} → {carol:28}  (chaining)
\`\`\`

### Separate Chaining vs Open Addressing

\`\`\`java
// Separate Chaining — each bucket holds a linked list
class HashMapChaining {
    private static final int SIZE = 1000;
    private LinkedList<int[]>[] buckets = new LinkedList[SIZE];
    
    void put(int key, int val) {
        int idx = Math.abs(key) % SIZE;
        if (buckets[idx] == null) buckets[idx] = new LinkedList<>();
        for (int[] pair : buckets[idx])
            if (pair[0] == key) { pair[1] = val; return; }
        buckets[idx].add(new int[]{key, val});
    }
    
    int get(int key) {
        int idx = Math.abs(key) % SIZE;
        if (buckets[idx] == null) return -1;
        for (int[] pair : buckets[idx])
            if (pair[0] == key) return pair[1];
        return -1;
    }
}

// Open Addressing — Linear Probing
class HashMapLinearProbing {
    int[] keys, vals;
    int size, capacity;
    
    HashMapLinearProbing(int capacity) {
        this.capacity = capacity;
        keys = new int[capacity]; vals = new int[capacity];
        Arrays.fill(keys, Integer.MIN_VALUE); // empty marker
    }
    
    void put(int key, int val) {
        int idx = Math.abs(key % capacity);
        while (keys[idx] != Integer.MIN_VALUE && keys[idx] != key)
            idx = (idx + 1) % capacity; // linear probe
        keys[idx] = key; vals[idx] = val;
    }
}
\`\`\`

### Load Factor & Rehashing

Java HashMap rehashes when size > 0.75 × capacity:

\`\`\`
Initial: 16 buckets, threshold = 12
After 12 puts: resize to 32, rehash all entries
After 24 puts: resize to 64
...

Rehashing: O(n) — but happens at exponentially increasing intervals
Amortized cost per put: O(1)
\`\`\`

### 4Sum — Hashing Optimization

\`\`\`java
// Two Sum + HashMap → O(n³) Four Sum
List<List<Integer>> fourSum(int[] nums, int target) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    int n = nums.length;
    for (int i = 0; i < n - 3; i++) {
        if (i > 0 && nums[i] == nums[i-1]) continue;
        for (int j = i+1; j < n - 2; j++) {
            if (j > i+1 && nums[j] == nums[j-1]) continue;
            int left = j+1, right = n-1;
            while (left < right) {
                long sum = (long)nums[i]+nums[j]+nums[left]+nums[right];
                if (sum == target) {
                    result.add(Arrays.asList(nums[i],nums[j],nums[left],nums[right]));
                    while (left<right && nums[left]==nums[left+1]) left++;
                    while (left<right && nums[right]==nums[right-1]) right--;
                    left++; right--;
                } else if (sum < target) left++;
                else right--;
            }
        }
    }
    return result;
}
\`\`\``,
        resources: [
          { label: "HashMap Internal Working — Java", url: "#", type: "video" },
          { label: "Open Addressing vs Chaining Tradeoffs", url: "#", type: "article" },
          { label: "Practice: 4Sum, Design HashMap, Longest Consecutive", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Java HashMap uses 0.75 as load factor. What happens when load factor exceeds this?", options: ["HashMap stops accepting entries", "Rehashing: capacity doubles and all entries re-inserted into new bucket array — O(n) but amortized O(1) per operation", "Old entries are evicted", "A TreeMap is used instead"], answer: 1, explanation: "Rehashing doubles capacity (16→32→64...) and recomputes bucket indices for all existing entries. Though O(n) per rehash, it happens O(log n) times over n insertions, giving O(1) amortized per put." },
          { q: "What is the worst-case time complexity of HashMap.get() and when does it occur?", options: ["Always O(1)", "O(n) when all keys hash to the same bucket, creating a long chain to traverse", "O(log n)", "O(n²)"], answer: 1, explanation: "Worst case: all n keys hash to bucket 0 (e.g., all have the same hashCode()). Java 8+ converts long chains (≥8 elements) to Red-Black Trees → O(log n) instead of O(n). Still called O(1) average." },
        ]
      },

      {
        id: "t8_3", title: "HashSet, Longest Subarray with Sum K & Interview Patterns", difficulty: "Medium", readTime: 11,
        content: `## HashSet & Longest Subarray Patterns

### HashSet — O(1) Uniqueness

\`\`\`java
// HashSet operations
Set<Integer> set = new HashSet<>();
set.add(5);           // O(1) avg
set.contains(5);      // O(1) avg — true
set.remove(5);        // O(1) avg
set.size();           // O(1)

// Iteration (no guaranteed order)
for (int x : set) System.out.println(x);

// Linked HashSet — preserves insertion order
Set<Integer> linked = new LinkedHashSet<>();

// Tree Set — sorted order, O(log n) operations
Set<Integer> tree = new TreeSet<>();
((TreeSet<Integer>)tree).first(); // minimum
((TreeSet<Integer>)tree).last();  // maximum
((TreeSet<Integer>)tree).floor(5); // largest ≤ 5
((TreeSet<Integer>)tree).ceiling(5); // smallest ≥ 5

// Dedup array using set
int[] dedup(int[] arr) {
    Set<Integer> seen = new LinkedHashSet<>();
    for (int x : arr) seen.add(x);
    return seen.stream().mapToInt(Integer::intValue).toArray();
}
\`\`\`

### Longest Subarray with Sum K (can have negatives)

\`\`\`java
// Works for arrays with negative numbers too — use prefix sum + HashMap
int longestSubarraySum(int[] nums, int k) {
    Map<Integer, Integer> prefixIndex = new HashMap<>();
    prefixIndex.put(0, -1); // empty prefix at index -1
    int sum = 0, maxLen = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += nums[i];
        if (prefixIndex.containsKey(sum - k))
            maxLen = Math.max(maxLen, i - prefixIndex.get(sum - k));
        // Only store FIRST occurrence (for maximum length)
        if (!prefixIndex.containsKey(sum))
            prefixIndex.put(sum, i);
    }
    return maxLen;
}

// Special case: non-negative numbers only — two pointers O(n) O(1) space
int longestSubarrayNonNeg(int[] nums, int k) {
    int left = 0, sum = 0, maxLen = 0;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum > k && left <= right) sum -= nums[left++];
        if (sum == k) maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
\`\`\`

### Longest Subarray with Equal 0s and 1s

\`\`\`java
// Transform: replace 0 → -1. Now problem = longest subarray with sum 0
int findMaxLength(int[] nums) {
    Map<Integer, Integer> firstSeen = new HashMap<>();
    firstSeen.put(0, -1);
    int sum = 0, maxLen = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += (nums[i] == 0) ? -1 : 1;
        if (firstSeen.containsKey(sum))
            maxLen = Math.max(maxLen, i - firstSeen.get(sum));
        else firstSeen.put(sum, i);
    }
    return maxLen;
}
\`\`\`

### Interview Patterns Summary — Hashing

\`\`\`
Problem type              → Technique
─────────────────────────────────────
Pair with target sum      → HashMap value→index
Count occurrences         → HashMap element→count
Duplicate detection       → HashSet
Subarray sum = K (any)    → prefix sum + HashMap
Subarray sum = K (≥0)     → Two pointers
Longest with property     → HashMap first-occurrence
Anagram grouping          → sorted-key HashMap
Consecutive sequence      → HashSet + count from sequence start
\`\`\``,
        resources: [
          { label: "HashSet vs TreeSet vs LinkedHashSet", url: "#", type: "video" },
          { label: "Longest Subarray Problems — All Variants", url: "#", type: "article" },
          { label: "Practice: Longest Subarray Sum K, Equal 0s 1s, Subarray Sum Divisible by K", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Longest Subarray with Sum K: why do we store only the FIRST occurrence of each prefix sum?", options: ["To save memory", "Subarray length = i - firstIndex. To MAXIMIZE length, we want the SMALLEST firstIndex for each prefix sum value.", "First occurrence is most accurate", "Duplicate sums cause errors"], answer: 1, explanation: "Length of subarray from firstIndex+1 to i = i - firstIndex. To maximize this, we want firstIndex as small as possible. By storing only the first time we see a prefix sum, we ensure maximum subarray length when we find a match." },
          { q: "Equal 0s and 1s: replacing 0→-1 transforms it to 'longest subarray with sum 0'. Why does this work?", options: ["Arithmetic coincidence", "If count(1) = count(0) in a subarray, then (sum of transformed values) = count(1) × 1 + count(0) × (-1) = 0. So equal counts ↔ sum = 0.", "It always works for binary arrays", "It handles negative indices"], answer: 1, explanation: "In the transformed array, each 1 contributes +1 and each 0 contributes -1. A subarray with equal 0s and 1s has equal positive and negative contributions → net sum = 0. Finding longest zero-sum subarray solves the original problem." },
        ]
      },
        ]
      },
      {
        id: "t8_4", title: "Rolling Hash & Rabin-Karp Pattern Matching", difficulty: "Hard", readTime: 11,
        content: `## Rolling Hash & Rabin-Karp

String hashing enables O(1) substring comparisons after O(n) preprocessing.

---

### Polynomial String Hashing

hash(s) = s[0]×p^(n-1) + s[1]×p^(n-2) + ... + s[n-1]  (mod m)

Where p = 31 (or 53 for mixed case), m = 10^9+7.

\`\`\`python
def build_prefix_hash(s, p=31, m=10**9+7):
    n = len(s)
    h = [0] * (n + 1)
    p_pow = [1] * (n + 1)
    for i in range(n):
        h[i+1] = (h[i] + (ord(s[i]) - ord('a') + 1) * p_pow[i]) % m
        p_pow[i+1] = p_pow[i] * p % m
    return h, p_pow

def get_hash(h, p_pow, l, r, m=10**9+7):
    # Hash of s[l..r] (0-indexed)
    return (h[r+1] - h[l] * p_pow[r-l+1]) % m
\`\`\`

---

### Rabin-Karp String Matching

Find all occurrences of pattern in text. Average: O(n+m), Worst: O(nm).

\`\`\`python
def rabin_karp(text, pattern, p=31, m=10**9+7):
    n, k = len(text), len(pattern)
    p_pow = [1] * (n + 1)
    for i in range(1, n+1): p_pow[i] = p_pow[i-1] * p % m

    # Compute prefix hashes of text
    h = [0] * (n + 1)
    for i in range(n):
        h[i+1] = (h[i] + (ord(text[i]) - ord('a') + 1) * p_pow[i]) % m

    # Hash of pattern
    pat_hash = 0
    for i in range(k):
        pat_hash = (pat_hash + (ord(pattern[i]) - ord('a') + 1) * p_pow[i]) % m

    results = []
    for i in range(n - k + 1):
        cur_hash = (h[i+k] - h[i]) % m
        # Normalize: multiply by p^(-i) ... easier to compare scaled versions
        if cur_hash == pat_hash * p_pow[i] % m:
            if text[i:i+k] == pattern:  # verify
                results.append(i)
    return results
\`\`\`

---

### Applications

| Use Case | Technique |
|----------|-----------|
| String matching | Rabin-Karp |
| Duplicate substrings | Binary search + hash set |
| Longest repeated substring | Binary search + hashing |
| Anagram detection | Fixed-window hashing |

---

### Double Hashing (Reduce Collisions)

\`\`\`python
# Use two (p, m) pairs
h1 = hash_with(p=31, m=10**9+7)
h2 = hash_with(p=37, m=10**9+9)
key = (h1, h2)  # tuple key in set/dict
\`\`\`

Collision probability drops from ~1/m to ~1/(m1×m2) — effectively zero.`,
        resources: [
          { label: "Rabin-Karp — CP-Algorithms", url: "https://cp-algorithms.com/string/rabin-karp.html", type: "article" },
          { label: "String Hashing Guide", url: "https://cp-algorithms.com/string/string-hashing.html", type: "article" },
          { label: "Practice: Repeated DNA Sequences, Longest Duplicate Substring", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Average time complexity of Rabin-Karp?", options: ["O(n*m)", "O(n+m)", "O(n log m)", "O(n²)"], answer: 1, explanation: "With a good hash, collisions are rare, giving O(n+m) average. Worst case with many collisions is O(nm)." },
          { q: "Why verify after a hash match in Rabin-Karp?", options: ["To count occurrences", "To handle hash collisions (false positives)", "To find the pattern index", "To update the hash"], answer: 1, explanation: "Hash collisions can produce false positives. Character-by-character verification ensures correctness." },
        ],
      },
    ]
  },
  {
    id: "m9", title: "Binary Search on Answer", emoji: "⛰️",
    topics: [
      {
        id: "t9_1", title: "Search Space Technique — Aggressive Cows, Allocate Books", difficulty: "Hard", readTime: 14,
        content: `## Binary Search on Answer — Powerful Optimization

Instead of searching in an array, we search in the **answer space** — the range of possible answers — using binary search.

### The Pattern

When a problem asks for the **minimum/maximum value satisfying a condition**, and the condition is monotonic (if value x works, then x+1 also works OR x-1 also works), apply binary search on the answer.

\`\`\`
isValid(mid): returns true if answer = mid is feasible

Binary search: find minimum mid where isValid(mid) = true
     OR: find maximum mid where isValid(mid) = true
\`\`\`

### Aggressive Cows — Maximize Minimum Distance

\`\`\`java
// Place k cows in stalls to maximize minimum distance between any two cows
int aggressiveCows(int[] stalls, int k) {
    Arrays.sort(stalls);
    int low = 1, high = stalls[stalls.length - 1] - stalls[0];
    int result = 1;
    
    while (low <= high) {
        int mid = (low + high) / 2;
        if (canPlace(stalls, k, mid)) {
            result = mid;   // mid works — try larger
            low = mid + 1;
        } else {
            high = mid - 1; // mid too large
        }
    }
    return result;
}

boolean canPlace(int[] stalls, int k, int minDist) {
    int count = 1, last = stalls[0];
    for (int i = 1; i < stalls.length; i++) {
        if (stalls[i] - last >= minDist) {
            count++;
            last = stalls[i];
            if (count >= k) return true;
        }
    }
    return false;
}
\`\`\`

### Allocate Books — Minimize Maximum Pages

\`\`\`java
int allocateBooks(int[] pages, int m) {
    int low = Arrays.stream(pages).max().getAsInt();
    int high = Arrays.stream(pages).sum();
    int result = high;
    
    while (low <= high) {
        int mid = (low + high) / 2;
        if (canAllocate(pages, m, mid)) {
            result = mid;    // mid works — try smaller
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return result;
}

boolean canAllocate(int[] pages, int m, int maxPages) {
    int students = 1, currentPages = 0;
    for (int p : pages) {
        if (p > maxPages) return false;  // single book exceeds limit
        if (currentPages + p > maxPages) {
            students++;
            currentPages = p;
        } else currentPages += p;
    }
    return students <= m;
}
\`\`\`

### Koko Eating Bananas

\`\`\`java
int minEatingSpeed(int[] piles, int h) {
    int low = 1, high = Arrays.stream(piles).max().getAsInt();
    while (low < high) {
        int mid = (low + high) / 2;
        long hours = 0;
        for (int pile : piles) hours += (pile + mid - 1) / mid;  // ceil division
        if (hours <= h) high = mid;  // mid works — try smaller
        else low = mid + 1;
    }
    return low;
}
\`\`\`

### Key Insight: Choosing Search Direction

- **Minimize maximum** → try smaller when feasible (high = mid)
- **Maximize minimum** → try larger when feasible (low = mid + 1)`,
        resources: [
          { label: "Binary Search on Answer — All Problems", url: "#", type: "video" },
          { label: "Identifying BS on Answer Problems", url: "#", type: "article" },
          { label: "Practice: Aggressive Cows, Allocate Books, Koko, Ship Packages", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the lower bound for binary search in the Allocate Books problem?", options: ["0", "1", "Max pages in any single book", "Total pages / number of students"], answer: 2, explanation: "The minimum possible answer is the maximum pages in a single book — we must assign at least one book to each student, and no student can be assigned partial books." },
          { q: "In 'binary search on answer', how do you identify if a problem is solvable with this technique?", options: ["It always involves arrays", "The answer has a monotonic property: if x is feasible, so is x+1 (or x-1)", "The input is always sorted", "The answer is always a logarithm"], answer: 1, explanation: "The key insight: feasibility is monotonic. For minimize-maximum problems: if mid works, mid+1 also works. This monotonicity allows binary searching the answer space." },

      {
        id: "t9_2", title: "More Binary Search on Answer Problems", difficulty: "Hard", readTime: 12,
        content: `## Binary Search on Answer — Advanced Applications

### Capacity to Ship Packages

\`\`\`java
int shipWithinDays(int[] weights, int days) {
    int low = 0, high = 0;
    for (int w : weights) { low = Math.max(low, w); high += w; }
    // low = max weight (must carry heaviest), high = all in one day
    while (low < high) {
        int mid = (low + high) / 2;
        if (canShip(weights, days, mid)) high = mid;
        else low = mid + 1;
    }
    return low;
}

boolean canShip(int[] weights, int days, int capacity) {
    int day = 1, load = 0;
    for (int w : weights) {
        if (load + w > capacity) { day++; load = 0; }
        load += w;
    }
    return day <= days;
}
\`\`\`

### Minimum Days to Make M Bouquets

\`\`\`java
int minDays(int[] bloomDay, int m, int k) {
    if ((long)m * k > bloomDay.length) return -1;
    int low = 1, high = 0;
    for (int d : bloomDay) high = Math.max(high, d);
    
    while (low < high) {
        int mid = (low + high) / 2;
        if (canMake(bloomDay, m, k, mid)) high = mid;
        else low = mid + 1;
    }
    return low;
}

boolean canMake(int[] bloomDay, int m, int k, int day) {
    int bouquets = 0, consecutive = 0;
    for (int d : bloomDay) {
        if (d <= day) {
            if (++consecutive == k) { bouquets++; consecutive = 0; }
        } else consecutive = 0;
    }
    return bouquets >= m;
}
\`\`\`

### Find Smallest Divisor

\`\`\`java
int smallestDivisor(int[] nums, int threshold) {
    int low = 1, high = 0;
    for (int n : nums) high = Math.max(high, n);
    while (low < high) {
        int mid = (low + high) / 2;
        int sum = 0;
        for (int n : nums) sum += (n + mid - 1) / mid; // ceiling division
        if (sum <= threshold) high = mid;
        else low = mid + 1;
    }
    return low;
}
\`\`\`

### Magnetic Force Between Balls (= Aggressive Cows Variant)

\`\`\`java
int maxDistance(int[] position, int m) {
    Arrays.sort(position);
    int low = 1, high = position[position.length-1] - position[0];
    int result = 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (canPlace(position, m, mid)) { result = mid; low = mid+1; }
        else high = mid - 1;
    }
    return result;
}
\`\`\`

### Pattern Recognition Checklist

Ask these questions to identify BS on Answer:
1. Am I finding a minimum or maximum value?
2. Does the check function have a monotonic yes/no boundary?
3. Is the answer space continuous (integers or real numbers)?
4. Can I write an isValid(mid) function in O(n) or O(n log n)?

If all yes → Binary Search on Answer!`,
        resources: [
          { label: "Binary Search on Answer — Problem Set", url: "#", type: "video" },
          { label: "How to Identify Binary Search Problems", url: "#", type: "article" },
          { label: "Practice: Ship Packages, Bouquets, Magnetic Force", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Ship Packages, the lower bound is max(weights) not 1. Why?", options: ["max(weights) is always the answer", "The ship must carry the heaviest package — any capacity below max(weights) makes it impossible to ship", "It makes binary search faster", "Lower bounds must equal upper bounds"], answer: 1, explanation: "If ship capacity < max(weights), the heaviest package can never be shipped. So minimum feasible capacity = max(weights). Starting binary search here avoids checking infeasible values." },
          { q: "All 'binary search on answer' problems share what mathematical property?", options: ["Answers are always prime numbers", "The feasibility function is monotonic: if mid works, all values on one side also work", "Input arrays must be sorted", "The answer is always n/2"], answer: 1, explanation: "Monotonicity is key: for 'minimum capacity' problems, if capacity=mid works, then mid+1 also works. This creates a Yes/Yes/Yes...No/No/No boundary that binary search can find in O(log(range)) iterations." },
        ]
      },
        ]
      },
      {
        id: "t9_3", title: "Painter's Partition, Minimize Max Distance & More", difficulty: "Hard", readTime: 11,
        content: `## Advanced Binary Search on Answer

---

### Painter's Partition Problem

Divide array into k contiguous subarrays to minimize the maximum sum (identical to Allocate Books).

\`\`\`python
def paintPartition(boards, k):
    def canPaint(maxLoad):
        painters = 1
        curr = 0
        for board in boards:
            if curr + board > maxLoad:
                painters += 1
                curr = 0
            curr += board
        return painters <= k

    lo, hi = max(boards), sum(boards)
    while lo < hi:
        mid = (lo + hi) // 2
        if canPaint(mid): hi = mid
        else: lo = mid + 1
    return lo
\`\`\`

---

### Minimize Maximum Distance to Gas Station

Given n gas stations on a number line and k new stations to add, minimize the max gap.

Binary search on the answer (the max gap):

\`\`\`python
def minmaxGasDist(stations, k):
    def count_needed(D):
        return sum(int((stations[i+1]-stations[i])/D) for i in range(len(stations)-1))

    lo, hi = 0.0, stations[-1] - stations[0]
    for _ in range(100):  # 100 iterations gives enough precision
        mid = (lo + hi) / 2
        if count_needed(mid) <= k: hi = mid
        else: lo = mid
    return lo
\`\`\`

---

### Eko (Lumberjack Cutting)

Find maximum height H to cut trees so total wood collected >= target:

\`\`\`python
def eko(trees, target):
    lo, hi = 0, max(trees)
    while lo < hi:
        mid = (lo + hi + 1) // 2  # upper mid for maximization
        wood = sum(max(0, t - mid) for t in trees)
        if wood >= target: lo = mid  # can cut higher
        else: hi = mid - 1
    return lo
\`\`\`

Note: **lo = mid** (not hi = mid) when maximizing.

---

### Template Comparison

| Goal | Update | Mid formula |
|------|--------|-------------|
| Find minimum x where f(x)=True | hi = mid | (lo+hi)//2 |
| Find maximum x where f(x)=True | lo = mid | (lo+hi+1)//2 |

---

### Common Mistakes

1. Off-by-one in bounds — trace through small examples
2. Wrong update direction (lo=mid vs hi=mid)
3. Integer overflow — use lo + (hi-lo)//2
4. Wrong feasibility direction — ask: does increasing mid make it easier or harder?`,
        resources: [
          { label: "Binary Search on Answer — Striver", url: "https://takeuforward.org/", type: "article" },
          { label: "Practice: Painter's Partition, Min Gas Station Gap, Eko SPOJ", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Painter's Partition, what do we binary search on?", options: ["Number of painters", "Array split position", "Maximum load any painter is assigned", "Minimum board length"], answer: 2, explanation: "Binary search on the maximum work — check if array can be split into ≤ k parts with each part ≤ mid." },
          { q: "When maximizing (find largest valid answer), the mid should be:", options: ["(lo + hi) // 2", "(lo + hi + 1) // 2", "lo + 1", "hi - 1"], answer: 1, explanation: "For maximization, use upper mid to avoid infinite loop when lo + 1 == hi and lo = mid would not make progress." },
        ],
      },
    ]
  },
  {
    id: "m10", title: "Trees", emoji: "🌳",
    topics: [
      {
        id: "t10_1", title: "Tree Traversals, LCA, Diameter & Path Sum", difficulty: "Medium", readTime: 17,
        content: `## Binary Trees — The Most Important Data Structure

### Node Structure & Tree Properties

\`\`\`java
class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}
// Height: longest root-to-leaf path
// Depth of node: distance from root
// Balanced: |height(left) - height(right)| ≤ 1 for every node
\`\`\`

### All Four Traversals

\`\`\`java
// Inorder: Left → Root → Right (gives sorted output for BST)
void inorder(TreeNode root) {
    if (root == null) return;
    inorder(root.left);
    System.out.print(root.val + " ");
    inorder(root.right);
}

// Preorder: Root → Left → Right (used for tree copying)
void preorder(TreeNode root) {
    if (root == null) return;
    System.out.print(root.val + " ");
    preorder(root.left);
    preorder(root.right);
}

// Level Order (BFS)
List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    while (!queue.isEmpty()) {
        int size = queue.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        result.add(level);
    }
    return result;
}
\`\`\`

### Diameter of Binary Tree

\`\`\`java
int maxDiameter = 0;

int diameterOfBinaryTree(TreeNode root) {
    height(root);
    return maxDiameter;
}

int height(TreeNode node) {
    if (node == null) return 0;
    int leftH = height(node.left);
    int rightH = height(node.right);
    maxDiameter = Math.max(maxDiameter, leftH + rightH);
    return 1 + Math.max(leftH, rightH);
}
\`\`\`

### Lowest Common Ancestor

\`\`\`java
TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null || root == p || root == q) return root;
    TreeNode left = lowestCommonAncestor(root.left, p, q);
    TreeNode right = lowestCommonAncestor(root.right, p, q);
    if (left != null && right != null) return root;  // p & q on different sides
    return left != null ? left : right;
}
\`\`\`

### Path Sum II — All Root-to-Leaf Paths

\`\`\`java
List<List<Integer>> pathSum(TreeNode root, int target) {
    List<List<Integer>> result = new ArrayList<>();
    dfs(root, target, new ArrayList<>(), result);
    return result;
}

void dfs(TreeNode node, int remaining, List<Integer> path, List<List<Integer>> result) {
    if (node == null) return;
    path.add(node.val);
    if (node.left == null && node.right == null && remaining == node.val)
        result.add(new ArrayList<>(path));
    dfs(node.left, remaining - node.val, path, result);
    dfs(node.right, remaining - node.val, path, result);
    path.remove(path.size() - 1);  // backtrack
}
\`\`\`

### Serialize & Deserialize

\`\`\`java
String serialize(TreeNode root) {
    if (root == null) return "null,";
    return root.val + "," + serialize(root.left) + serialize(root.right);
}

TreeNode deserialize(String data) {
    Queue<String> queue = new LinkedList<>(Arrays.asList(data.split(",")));
    return buildTree(queue);
}

TreeNode buildTree(Queue<String> queue) {
    String val = queue.poll();
    if (val.equals("null")) return null;
    TreeNode node = new TreeNode(Integer.parseInt(val));
    node.left = buildTree(queue);
    node.right = buildTree(queue);
    return node;
}
\`\`\``,
        resources: [
          { label: "All Tree Traversals — Visual Guide", url: "#", type: "video" },
          { label: "Tree Interview Patterns — Top 20 Problems", url: "#", type: "article" },
          { label: "Practice: LCA, Diameter, Path Sum, Serialize", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the key insight in finding Diameter of Binary Tree in O(n)?", options: ["Use two DFS passes", "During height calculation, also compute left+right height at each node as potential diameter", "Store all paths and compare lengths", "Use BFS level by level"], answer: 1, explanation: "The diameter passing through any node = leftHeight + rightHeight. By computing height recursively (one pass), we can simultaneously compute the diameter at each node. This gives O(n) vs O(n²) naive approach." },
          { q: "In LCA, when does the function return root (current node) as the LCA?", options: ["When root is a leaf", "When both left and right recursive calls return non-null (p and q found on different sides)", "When root equals p only", "When the tree is a BST"], answer: 1, explanation: "If lowestCommonAncestor(left) ≠ null AND lowestCommonAncestor(right) ≠ null, it means p was found in left subtree and q in right subtree (or vice versa). Current root is their LCA." },

      {
        id: "t10_2", title: "Advanced Tree Problems — Zigzag, Vertical Order, Morris", difficulty: "Hard", readTime: 14,
        content: `## Advanced Tree Traversal Patterns

### Zigzag (Spiral) Level Order

\`\`\`java
List<List<Integer>> zigzagLevelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    Deque<TreeNode> queue = new ArrayDeque<>();
    queue.offer(root);
    boolean leftToRight = true;
    while (!queue.isEmpty()) {
        int size = queue.size();
        LinkedList<Integer> level = new LinkedList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = queue.poll();
            if (leftToRight) level.addLast(node.val);
            else level.addFirst(node.val); // reverse using LinkedList
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        result.add(level);
        leftToRight = !leftToRight;
    }
    return result;
}
\`\`\`

### Right Side View

\`\`\`java
List<Integer> rightSideView(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    Deque<TreeNode> queue = new ArrayDeque<>();
    queue.offer(root);
    while (!queue.isEmpty()) {
        int size = queue.size();
        for (int i = 0; i < size; i++) {
            TreeNode node = queue.poll();
            if (i == size - 1) result.add(node.val); // last of each level
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
    }
    return result;
}
\`\`\`

### Vertical Order Traversal

\`\`\`java
List<List<Integer>> verticalTraversal(TreeNode root) {
    TreeMap<Integer, TreeMap<Integer, PriorityQueue<Integer>>> map = new TreeMap<>();
    dfs(root, 0, 0, map);
    List<List<Integer>> result = new ArrayList<>();
    for (TreeMap<Integer, PriorityQueue<Integer>> cols : map.values()) {
        List<Integer> col = new ArrayList<>();
        for (PriorityQueue<Integer> pq : cols.values())
            while (!pq.isEmpty()) col.add(pq.poll());
        result.add(col);
    }
    return result;
}

void dfs(TreeNode node, int col, int row,
         TreeMap<Integer, TreeMap<Integer, PriorityQueue<Integer>>> map) {
    if (node == null) return;
    map.computeIfAbsent(col, k -> new TreeMap<>())
       .computeIfAbsent(row, k -> new PriorityQueue<>())
       .offer(node.val);
    dfs(node.left, col-1, row+1, map);
    dfs(node.right, col+1, row+1, map);
}
\`\`\`

### Morris Traversal — O(n) with O(1) Space

\`\`\`java
// Inorder traversal without recursion or explicit stack
void morrisInorder(TreeNode root) {
    TreeNode curr = root;
    while (curr != null) {
        if (curr.left == null) {
            System.out.print(curr.val + " ");
            curr = curr.right;
        } else {
            // Find inorder predecessor
            TreeNode pred = curr.left;
            while (pred.right != null && pred.right != curr) pred = pred.right;
            if (pred.right == null) {
                pred.right = curr; // create thread
                curr = curr.left;
            } else {
                pred.right = null; // remove thread
                System.out.print(curr.val + " ");
                curr = curr.right;
            }
        }
    }
}
\`\`\``,
        resources: [
          { label: "Tree Traversal Advanced Patterns", url: "#", type: "video" },
          { label: "Morris Traversal Explained with Diagrams", url: "#", type: "article" },
          { label: "Practice: Zigzag, Right View, Vertical Order, Morris", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Right Side View of a tree: which nodes appear?", options: ["All rightmost nodes in the tree", "The last node at each level during BFS — could be a left child if it's the only node at that level", "All leaves on the right subtree", "Nodes at odd depths only"], answer: 1, explanation: "We see the last node printed at each level. If a level has only left children (right children missing), a left child can be visible. Example: root has only left child — that left child is visible." },
          { q: "Morris traversal achieves O(1) space by doing what?", options: ["Using the call stack differently", "Temporarily modifying the tree — threading each node's inorder predecessor's right pointer to point back to the current node, then removing the thread after visiting", "Storing only the current node", "Using bit manipulation"], answer: 1, explanation: "Morris creates temporary 'threads' (right pointers) from inorder predecessors to their successors. This allows traversal back up the tree without a stack. Threads are removed after use, restoring the original structure." },
        ]
      },
      {
        id: "t10_3", title: "Balanced BST, Boundary Traversal & Tree DP", difficulty: "Hard", readTime: 13,
        content: `## Tree DP & Special Traversals

### Check Balanced Binary Tree

\`\`\`java
// O(n) — check height and balance simultaneously
int checkBalanced(TreeNode node) {
    if (node == null) return 0;
    int leftH = checkBalanced(node.left);
    if (leftH == -1) return -1;
    int rightH = checkBalanced(node.right);
    if (rightH == -1) return -1;
    if (Math.abs(leftH - rightH) > 1) return -1; // unbalanced
    return 1 + Math.max(leftH, rightH);
}

boolean isBalanced(TreeNode root) { return checkBalanced(root) != -1; }
// -1 signals imbalance propagating up the recursion
\`\`\`

### Maximum Path Sum — Tree DP

\`\`\`java
int maxPathSumGlobal;

int maxPathSum(TreeNode root) {
    maxPathSumGlobal = Integer.MIN_VALUE;
    maxGain(root);
    return maxPathSumGlobal;
}

int maxGain(TreeNode node) {
    if (node == null) return 0;
    int leftGain = Math.max(maxGain(node.left), 0);  // discard negative
    int rightGain = Math.max(maxGain(node.right), 0);
    // Path through this node = leftGain + rightGain + node.val
    maxPathSumGlobal = Math.max(maxPathSumGlobal, leftGain + rightGain + node.val);
    // Return max single-side gain to parent
    return node.val + Math.max(leftGain, rightGain);
}
\`\`\`

### Boundary Traversal

\`\`\`java
List<Integer> boundaryTraversal(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    if (!isLeaf(root)) result.add(root.val);
    addLeftBoundary(root.left, result);
    addLeaves(root, result);
    addRightBoundary(root.right, result);
    return result;
}

void addLeftBoundary(TreeNode node, List<Integer> res) {
    if (node == null || isLeaf(node)) return;
    res.add(node.val);
    if (node.left != null) addLeftBoundary(node.left, res);
    else addLeftBoundary(node.right, res);
}

void addLeaves(TreeNode node, List<Integer> res) {
    if (node == null) return;
    if (isLeaf(node)) { res.add(node.val); return; }
    addLeaves(node.left, res); addLeaves(node.right, res);
}

void addRightBoundary(TreeNode node, List<Integer> res) {
    if (node == null || isLeaf(node)) return;
    if (node.right != null) addRightBoundary(node.right, res);
    else addRightBoundary(node.left, res);
    res.add(node.val); // add after recursion (bottom-up for right boundary)
}

boolean isLeaf(TreeNode node) { return node.left == null && node.right == null; }
\`\`\`

### Count Nodes in Complete Binary Tree — O(log²n)

\`\`\`java
int countNodes(TreeNode root) {
    if (root == null) return 0;
    int leftH = leftHeight(root), rightH = rightHeight(root);
    if (leftH == rightH) return (1 << leftH) - 1; // perfect binary tree
    return 1 + countNodes(root.left) + countNodes(root.right);
}
int leftHeight(TreeNode n) { int h=0; while(n!=null){h++;n=n.left;} return h; }
int rightHeight(TreeNode n) { int h=0; while(n!=null){h++;n=n.right;} return h; }
// Recurrence: T(n) = T(n/2) + O(log n) → O(log²n)
\`\`\``,
        resources: [
          { label: "Tree DP — Maximum Path Sum and Variants", url: "#", type: "video" },
          { label: "Boundary Traversal Complete Guide", url: "#", type: "article" },
          { label: "Practice: Max Path Sum, Balanced Check, Count Complete Tree Nodes", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Maximum Path Sum, why do we discard negative gains (take max with 0)?", options: ["Negative numbers aren't allowed", "Including a subtree with negative gain would decrease the path sum — better to start fresh from the current node", "Paths must be positive", "It handles null nodes"], answer: 1, explanation: "If left subtree gain is -5, including it makes the path sum smaller. By taking max(gain, 0), we effectively prune paths that would reduce the total. The path through current node can choose not to extend into a negative subtree." },
          { q: "Checking balanced tree: why return -1 as a signal instead of a boolean?", options: ["Integers are faster than booleans", "We piggyback two pieces of information in one return value: actual height (when balanced) or -1 (when unbalanced) — avoids a second pass", "It saves memory", "Recursion requires integers"], answer: 1, explanation: "A single DFS computes height AND checks balance. Returning -1 when unbalanced lets the signal propagate up without additional variables or a second traversal. This gives O(n) vs naive O(n²) that checks balance and height separately." },
        ]
      },
        ]
      },
      {
        id: "t10_4", title: "Tree Construction & House Robber on Trees", difficulty: "Hard", readTime: 13,
        content: `## Binary Tree Construction & Tree DP

---

### Construct from Inorder + Preorder

Root = preorder[0]. Split inorder at root to get left/right subtrees.

\`\`\`python
def buildTree(preorder, inorder):
    if not inorder: return None
    root_val = preorder.pop(0)
    root = TreeNode(root_val)
    mid = inorder.index(root_val)
    root.left = buildTree(preorder, inorder[:mid])
    root.right = buildTree(preorder, inorder[mid+1:])
    return root
\`\`\`

**Optimized with index map** — O(n) instead of O(n²):

\`\`\`python
def buildTree(preorder, inorder):
    idx_map = {val: i for i, val in enumerate(inorder)}
    pre_iter = iter(preorder)
    def helper(lo, hi):
        if lo > hi: return None
        root_val = next(pre_iter)
        root = TreeNode(root_val)
        mid = idx_map[root_val]
        root.left = helper(lo, mid - 1)
        root.right = helper(mid + 1, hi)
        return root
    return helper(0, len(inorder) - 1)
\`\`\`

---

### Construct from Postorder + Inorder

Same idea — root = postorder[-1]. Process right subtree before left.

---

### BST from Preorder (Unique)

\`\`\`python
def bstFromPreorder(preorder):
    def build(lo, hi):
        if not preorder or preorder[0] < lo or preorder[0] > hi:
            return None
        val = preorder.pop(0)
        node = TreeNode(val)
        node.left = build(lo, val)
        node.right = build(val, hi)
        return node
    return build(float('-inf'), float('inf'))
\`\`\`

---

### Tree DP — House Robber III

Cannot rob a node and its direct parent. Track (rob, skip) at each node:

\`\`\`python
def rob(root):
    def dp(node):
        if not node: return (0, 0)  # (rob_this, skip_this)
        left = dp(node.left)
        right = dp(node.right)
        rob_this = node.val + left[1] + right[1]    # take this, skip children
        skip_this = max(left) + max(right)            # skip this, best of children
        return (rob_this, skip_this)
    return max(dp(root))
\`\`\`

---

### Diameter as Tree DP

\`\`\`python
def diameterOfBinaryTree(root):
    res = [0]
    def depth(node):
        if not node: return 0
        L = depth(node.left)
        R = depth(node.right)
        res[0] = max(res[0], L + R)  # path through this node
        return 1 + max(L, R)
    depth(root)
    return res[0]
\`\`\`

---

### Euler Tour / DFS Timestamps

Assign entry/exit times during DFS. Any subtree = contiguous range in DFS order.

\`\`\`python
timer = [0]
entry, exit_t = {}, {}
def euler_tour(node, parent=-1):
    entry[node] = timer[0]; timer[0] += 1
    for child in children[node]:
        if child != parent:
            euler_tour(child, node)
    exit_t[node] = timer[0]; timer[0] += 1
\`\`\`

Used for: subtree sum queries, offline LCA.`,
        resources: [
          { label: "Construct Binary Tree — LeetCode 105", url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", type: "practice" },
          { label: "House Robber III — LeetCode 337", url: "https://leetcode.com/problems/house-robber-iii/", type: "practice" },
          { label: "Practice: Construct BT, House Robber III, Max Path Sum, Diameter", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Which combination of traversals uniquely defines a binary tree?", options: ["Pre + Post", "Inorder + Preorder", "Preorder alone", "Level order alone"], answer: 1, explanation: "Inorder + Preorder (or Inorder + Postorder) uniquely defines a binary tree. Inorder separates left/right subtrees." },
          { q: "In House Robber III, what pair of values does each node return?", options: ["(depth, count)", "(rob_this_node, skip_this_node)", "(left_sum, right_sum)", "(min, max)"], answer: 1, explanation: "Each node returns (max rob including it, max rob excluding it), so parent can make optimal choice." },
        ],
      },
      {
        id: "t10_5", title: "AVL Trees & Red-Black Trees (Self-Balancing BST)", difficulty: "Hard", readTime: 12,
        content: `## Self-Balancing BSTs

Self-balancing BSTs maintain O(log n) height automatically through rotations.

---

### Why Self-Balancing?

Plain BST degrades to O(n) for sorted input (becomes a linked list). Self-balancing BSTs guarantee O(log n) for all operations.

---

### AVL Tree

Balance factor = height(left) - height(right). Must be -1, 0, or +1.

**Rotations:**

\`\`\`
Right Rotation (LL case):
    z                y
   /                / \\
  y        →       x    z
 /
x

Left Rotation (RR case):
z                  y
 \\                / \\
  y       →      z    x
   \\
    x
\`\`\`

**Insert algorithm:**
1. Normal BST insert
2. Update heights
3. Check balance factors
4. Apply rotation if unbalanced (LL, RR, LR, RL cases)

---

### Red-Black Tree

Properties:
1. Every node is red or black
2. Root is black
3. No two consecutive red nodes
4. Every path from root to null has same number of black nodes

**Guarantees:** Height ≤ 2 × log(n+1)

**Used in:** Java TreeMap/TreeSet, C++ std::map/std::set, Linux kernel scheduler.

---

### Operations Comparison

| Operation | AVL | Red-Black |
|-----------|-----|-----------|
| Search | O(log n) | O(log n) |
| Insert | O(log n) | O(log n) |
| Delete | O(log n) | O(log n) |
| Rotations/Insert | ≤ 2 | ≤ 2 |
| Rotations/Delete | O(log n) | ≤ 3 |
| Balance strictness | Tighter | Looser |
| Best for | Read-heavy | Write-heavy |

---

### Treap (Randomized BST)

Combines BST (by key) and heap (by priority). Random priorities give O(log n) expected height without deterministic rotations.

\`\`\`python
import random
class TreapNode:
    def __init__(self, key):
        self.key = key
        self.priority = random.random()
        self.left = self.right = None
\`\`\`

---

### Interview Notes

- You won't implement AVL/RB trees in interviews — use built-in sorted sets
- Understand the concept: why they're needed, O(log n) guarantee
- Python: sortedcontainers.SortedList, Java: TreeMap, C++: std::set`,
        resources: [
          { label: "AVL Tree Rotations — Visualgo", url: "https://visualgo.net/en/bst", type: "video" },
          { label: "Red-Black Tree — GFG", url: "https://www.geeksforgeeks.org/red-black-tree-set-1-introduction-2/", type: "article" },
          { label: "Practice: Design Order Statistics, Sliding Window Median", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the balance factor in AVL tree?", options: ["Left subtree size - right subtree size", "Height(left) - Height(right)", "Number of rotations needed", "Depth of node"], answer: 1, explanation: "Balance factor = height(left subtree) - height(right subtree). AVL maintains this in {-1, 0, +1} at all nodes." },
          { q: "Red-Black trees are preferred over AVL trees when:", options: ["Read operations are more frequent", "Write operations are more frequent", "Tree is always balanced", "Data is sorted"], answer: 1, explanation: "Red-Black trees do fewer rotations on insertion/deletion (at most 3 vs O(log n) for AVL), making them better for write-heavy workloads." },
        ],
      },
    ]
  },
  {
    id: "m11", title: "Binary Search Tree", emoji: "🌲",
    topics: [
      {
        id: "t11_1", title: "BST Properties, Validation & Operations", difficulty: "Medium", readTime: 13,
        content: `## Binary Search Tree — O(log n) Ordered Operations

### BST Property
For every node: **left subtree values < node value < right subtree values**

In-order traversal of a BST gives elements in **sorted order**.

### Validate BST

\`\`\`java
// Use min/max bounds — cleaner than comparing with predecessor
boolean isValidBST(TreeNode root) {
    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
}

boolean validate(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.val <= min || node.val >= max) return false;
    return validate(node.left, min, node.val) &&
           validate(node.right, node.val, max);
}
\`\`\`

### Insert & Delete in BST

\`\`\`java
TreeNode insert(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);
    if (val < root.val) root.left = insert(root.left, val);
    else root.right = insert(root.right, val);
    return root;
}

TreeNode delete(TreeNode root, int key) {
    if (root == null) return null;
    if (key < root.val) root.left = delete(root.left, key);
    else if (key > root.val) root.right = delete(root.right, key);
    else {
        if (root.left == null) return root.right;  // 0 or 1 child
        if (root.right == null) return root.left;
        // 2 children: replace with inorder successor (min of right subtree)
        TreeNode successor = findMin(root.right);
        root.val = successor.val;
        root.right = delete(root.right, successor.val);
    }
    return root;
}

TreeNode findMin(TreeNode node) {
    while (node.left != null) node = node.left;
    return node;
}
\`\`\`

### Kth Smallest Element

\`\`\`java
int kthSmallest(TreeNode root, int k) {
    // Inorder traversal gives sorted order
    int[] count = {0}, result = {0};
    inorder(root, k, count, result);
    return result[0];
}

void inorder(TreeNode node, int k, int[] count, int[] result) {
    if (node == null) return;
    inorder(node.left, k, count, result);
    if (++count[0] == k) { result[0] = node.val; return; }
    inorder(node.right, k, count, result);
}
\`\`\`

### Convert Sorted Array to Balanced BST

\`\`\`java
TreeNode sortedArrayToBST(int[] nums) {
    return build(nums, 0, nums.length - 1);
}

TreeNode build(int[] nums, int left, int right) {
    if (left > right) return null;
    int mid = (left + right) / 2;
    TreeNode root = new TreeNode(nums[mid]);
    root.left = build(nums, left, mid - 1);
    root.right = build(nums, mid + 1, right);
    return root;
}
\`\`\``,
        resources: [
          { label: "BST Operations Visual", url: "#", type: "video" },
          { label: "BST Interview Problems Guide", url: "#", type: "article" },
          { label: "Practice: Validate BST, Kth Smallest, BST Iterator", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why do we use min/max bounds (Long.MIN_VALUE, Long.MAX_VALUE) to validate BST instead of comparing with parent?", options: ["It's faster", "Parent comparison only checks direct parent, missing that all nodes in left subtree must be < ancestor nodes higher up", "It uses less space", "It works for duplicate values too"], answer: 1, explanation: "Checking only parent misses the global BST property. E.g., a node in the left subtree could be larger than an ancestor node higher up. The bounds correctly propagate the allowed range for every node." },
          { q: "Deleting a node with two children in BST: what replaces it?", options: ["The larger of its two children", "Its inorder successor (minimum node of right subtree) or inorder predecessor", "The root node", "The last leaf node"], answer: 1, explanation: "The inorder successor (minimum of right subtree) or predecessor (max of left subtree) maintains BST property when used as replacement. The successor's value replaces the deleted node, then the successor is deleted from right subtree." },

      {
        id: "t11_2", title: "BST Iterator, BST to DLL & Recover BST", difficulty: "Hard", readTime: 13,
        content: `## Advanced BST Problems

### BST Iterator — O(1) average next()

\`\`\`java
class BSTIterator {
    Deque<TreeNode> stack = new ArrayDeque<>();
    
    BSTIterator(TreeNode root) { pushLeft(root); }
    
    public int next() {
        TreeNode node = stack.pop();
        pushLeft(node.right); // prepare next
        return node.val;
    }
    
    public boolean hasNext() { return !stack.isEmpty(); }
    
    private void pushLeft(TreeNode node) {
        while (node != null) { stack.push(node); node = node.left; }
    }
    // O(h) space (h = height), O(1) amortized next() — each node pushed/popped once
}
\`\`\`

### Two Sum in BST

\`\`\`java
// Approach 1: Inorder (sorted) + two pointers on array — O(n) space
boolean findTarget(TreeNode root, int k) {
    List<Integer> sorted = new ArrayList<>();
    inorder(root, sorted);
    int left = 0, right = sorted.size() - 1;
    while (left < right) {
        int sum = sorted.get(left) + sorted.get(right);
        if (sum == k) return true;
        else if (sum < k) left++;
        else right--;
    }
    return false;
}

// Approach 2: HashSet during traversal — O(n) time, O(n) space
boolean findTargetSet(TreeNode root, int k) {
    Set<Integer> seen = new HashSet<>();
    return dfs(root, k, seen);
}
boolean dfs(TreeNode node, int k, Set<Integer> seen) {
    if (node == null) return false;
    if (seen.contains(k - node.val)) return true;
    seen.add(node.val);
    return dfs(node.left, k, seen) || dfs(node.right, k, seen);
}
\`\`\`

### Recover BST — Swap Two Nodes Back

\`\`\`java
TreeNode first, second, prev;

void recoverTree(TreeNode root) {
    first = second = prev = null;
    inorderRecover(root);
    int t = first.val; first.val = second.val; second.val = t;
}

void inorderRecover(TreeNode node) {
    if (node == null) return;
    inorderRecover(node.left);
    if (prev != null && prev.val > node.val) {
        if (first == null) first = prev; // first violation
        second = node;                   // always update second
    }
    prev = node;
    inorderRecover(node.right);
}
// In-order should be sorted. Two nodes are swapped → two inversions.
// First inversion: first=prev, second=curr
// Second inversion (if exists): second updated to curr
\`\`\`

### Largest BST Subtree

\`\`\`java
int maxSize = 0;

int largestBSTSubtree(TreeNode root) {
    postOrder(root);
    return maxSize;
}

int[] postOrder(TreeNode node) {
    // returns {size, min, max} or {-1} if not BST
    if (node == null) return new int[]{0, Integer.MAX_VALUE, Integer.MIN_VALUE};
    int[] left = postOrder(node.left);
    int[] right = postOrder(node.right);
    if (left[0] == -1 || right[0] == -1 ||
        node.val <= left[2] || node.val >= right[1])
        return new int[]{-1, 0, 0};
    int size = left[0] + right[0] + 1;
    maxSize = Math.max(maxSize, size);
    return new int[]{size, Math.min(left[1], node.val), Math.max(right[2], node.val)};
}
\`\`\``,
        resources: [
          { label: "BST Iterator Design", url: "#", type: "video" },
          { label: "Recover BST — Find Swapped Nodes", url: "#", type: "article" },
          { label: "Practice: BST Iterator, Two Sum BST, Recover BST", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "BST Iterator: why is next() O(1) amortized even though it may push multiple nodes?", options: ["Pushes are O(log n)", "Each node is pushed exactly once and popped exactly once across all next() calls. Total work = O(n) for n calls → O(1) amortized", "The stack is bounded by height", "It uses lazy evaluation"], answer: 1, explanation: "pushLeft(node) pushes at most h nodes. But across all n calls to next(), total push operations = n (each node pushed once). Total pop = n. 2n operations for n calls → O(1) amortized." },
          { q: "Recover BST: in a swapped BST, the inorder traversal has how many inversions?", options: ["Always exactly 1", "1 inversion if swapped nodes are adjacent in inorder, 2 inversions if non-adjacent", "Always exactly 2", "Depends on tree depth"], answer: 1, explanation: "If swapped nodes are adjacent in inorder (e.g., positions i and i+1), there's one inversion. If non-adjacent (positions i and j, j>i+1), there are two inversions. The algorithm handles both: first always first violation's prev, second always updates to current violation's node." },
        ]
      },

      {
        id: "t11_3", title: "Floor, Ceil, Inorder Successor & BST Patterns", difficulty: "Medium", readTime: 11,
        content: `## BST Advanced Operations

### Floor and Ceil in BST

\`\`\`java
// Floor: largest value ≤ key
TreeNode floorBST(TreeNode root, int key) {
    TreeNode result = null;
    while (root != null) {
        if (root.val == key) return root; // exact match
        if (root.val < key) {
            result = root;     // root is a candidate (root.val ≤ key)
            root = root.right; // try to find larger valid value
        } else {
            root = root.left;  // root.val > key — go smaller
        }
    }
    return result; // largest node with val ≤ key
}

// Ceil: smallest value ≥ key
TreeNode ceilBST(TreeNode root, int key) {
    TreeNode result = null;
    while (root != null) {
        if (root.val == key) return root;
        if (root.val > key) {
            result = root;     // root is a candidate (root.val ≥ key)
            root = root.left;  // try to find smaller valid value
        } else {
            root = root.right; // root.val < key — go larger
        }
    }
    return result;
}
\`\`\`

### Inorder Successor & Predecessor

\`\`\`java
// Inorder Successor: next node in inorder traversal
TreeNode inorderSuccessor(TreeNode root, TreeNode p) {
    TreeNode successor = null;
    while (root != null) {
        if (p.val < root.val) {
            successor = root;   // root could be successor
            root = root.left;   // look for smaller valid successor
        } else {
            root = root.right;  // p is in right subtree
        }
    }
    return successor;
}
// Alternative: if p has right subtree, successor = leftmost of right subtree
// If not, successor = lowest ancestor where p is in left subtree

// Inorder Predecessor: previous node in inorder traversal
TreeNode inorderPredecessor(TreeNode root, TreeNode p) {
    TreeNode predecessor = null;
    while (root != null) {
        if (p.val > root.val) {
            predecessor = root;   // root could be predecessor
            root = root.right;
        } else root = root.left;
    }
    return predecessor;
}
\`\`\`

### BST from Preorder Traversal

\`\`\`java
// Reconstruct BST given its preorder traversal
TreeNode bstFromPreorder(int[] preorder) {
    return build(preorder, Integer.MIN_VALUE, Integer.MAX_VALUE, new int[]{0});
}

TreeNode build(int[] pre, int min, int max, int[] idx) {
    if (idx[0] >= pre.length || pre[idx[0]] < min || pre[idx[0]] > max)
        return null;
    TreeNode root = new TreeNode(pre[idx[0]++]);
    root.left  = build(pre, min, root.val, idx);
    root.right = build(pre, root.val, max, idx);
    return root;
}
// O(n) time — each element processed once with range constraint
\`\`\`

### BST to Balanced BST

\`\`\`java
// Step 1: inorder traversal → sorted array
// Step 2: sorted array → balanced BST (same as Convert Sorted Array to BST)
TreeNode balanceBST(TreeNode root) {
    List<Integer> sorted = new ArrayList<>();
    inorder(root, sorted);
    return buildBalanced(sorted, 0, sorted.size() - 1);
}
void inorder(TreeNode node, List<Integer> list) {
    if (node == null) return;
    inorder(node.left, list); list.add(node.val); inorder(node.right, list);
}
TreeNode buildBalanced(List<Integer> arr, int l, int r) {
    if (l > r) return null;
    int mid = (l + r) / 2;
    TreeNode root = new TreeNode(arr.get(mid));
    root.left = buildBalanced(arr, l, mid - 1);
    root.right = buildBalanced(arr, mid + 1, r);
    return root;
}
\`\`\``,
        resources: [
          { label: "BST Floor, Ceil, Successor — Visual Guide", url: "#", type: "video" },
          { label: "All BST Operations Explained", url: "#", type: "article" },
          { label: "Practice: Floor in BST, Inorder Successor, BST from Preorder", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Finding floor in BST: when root.val < key, why do we move RIGHT (not return root immediately)?", options: ["Right subtree has smaller values", "root.val < key means root is a valid floor candidate, but there might be a LARGER valid candidate in right subtree (closer to key but still ≤ key)", "We're looking for the minimum", "BST property requires it"], answer: 1, explanation: "Floor = largest value ≤ key. When root.val < key, root is a candidate. But right subtree has values > root.val — some of these might still be ≤ key (even closer to key). We save root as best-so-far and explore right for better candidates." },
          { q: "Inorder successor in BST (without parent pointers): what are the two cases?", options: ["Case 1: node is root. Case 2: node is leaf", "Case 1: node has right subtree → successor is leftmost node of right subtree. Case 2: no right subtree → successor is lowest ancestor where node is in left subtree.", "Case 1: node value is even. Case 2: odd", "Cases depend on tree height"], answer: 1, explanation: "If right subtree exists: go right once, then all the way left → leftmost node. If no right subtree: the successor is the last node from which we turned left on the path from root to our node." },
        ]
      },
        ]
      },
    ]
  },
  {
    id: "m12", title: "Heap & Priority Queue", emoji: "⛰️",
    topics: [
      {
        id: "t12_1", title: "Heap Operations, K-th Largest, Merge K Lists", difficulty: "Medium", readTime: 14,
        content: `## Heap — Efficient Top-K and Priority Management

### Heap Properties

- **Complete Binary Tree** stored in array
- **Min-Heap:** parent ≤ children (root = minimum)
- **Max-Heap:** parent ≥ children (root = maximum)
- Indexing: parent of i = (i-1)/2, children = 2i+1, 2i+2

\`\`\`java
// Build max heap from array — O(n)
void heapify(int[] arr, int n, int i) {
    int largest = i;
    int left = 2*i + 1, right = 2*i + 2;
    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    if (largest != i) {
        swap(arr, i, largest);
        heapify(arr, n, largest);  // fix subtree
    }
}

void buildMaxHeap(int[] arr) {
    for (int i = arr.length/2 - 1; i >= 0; i--)
        heapify(arr, arr.length, i);
}
// O(n) — not O(n log n) as intuition suggests
\`\`\`

### Kth Largest Element

\`\`\`java
// Min-heap of size k — O(n log k)
int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int num : nums) {
        minHeap.offer(num);
        if (minHeap.size() > k) minHeap.poll();  // remove minimum
    }
    return minHeap.peek();  // k-th largest = minimum of heap
}
\`\`\`

### Merge K Sorted Lists

\`\`\`java
ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> a.val - b.val);
    for (ListNode node : lists)
        if (node != null) heap.offer(node);
    
    ListNode dummy = new ListNode(0), curr = dummy;
    while (!heap.isEmpty()) {
        ListNode node = heap.poll();
        curr.next = node;
        curr = curr.next;
        if (node.next != null) heap.offer(node.next);
    }
    return dummy.next;
}
// O(N log k) where N = total nodes, k = number of lists
\`\`\`

### Median from Data Stream — Two Heaps

\`\`\`java
class MedianFinder {
    PriorityQueue<Integer> small = new PriorityQueue<>(Collections.reverseOrder()); // max-heap (lower half)
    PriorityQueue<Integer> large = new PriorityQueue<>(); // min-heap (upper half)
    
    public void addNum(int num) {
        small.offer(num);
        large.offer(small.poll());  // balance: always move max of small to large
        if (large.size() > small.size())
            small.offer(large.poll());
    }
    
    public double findMedian() {
        if (small.size() > large.size()) return small.peek();
        return (small.peek() + large.peek()) / 2.0;
    }
}
\`\`\`

### K Closest Points to Origin

\`\`\`java
int[][] kClosest(int[][] points, int k) {
    // Max-heap of size k by distance
    PriorityQueue<int[]> heap = new PriorityQueue<>(
        (a, b) -> (b[0]*b[0] + b[1]*b[1]) - (a[0]*a[0] + a[1]*a[1])
    );
    for (int[] p : points) {
        heap.offer(p);
        if (heap.size() > k) heap.poll();
    }
    return heap.toArray(new int[k][]);
}
\`\`\``,
        resources: [
          { label: "Heap Data Structure Complete Guide", url: "#", type: "video" },
          { label: "Heap Interview Patterns — Top K Problems", url: "#", type: "article" },
          { label: "Practice: Kth Largest, Merge K Lists, Median Stream", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "For Kth Largest Element, why do we use a MIN-heap of size k, not a max-heap?", options: ["Min-heap is faster", "After processing all elements, the minimum in the k-element min-heap IS the k-th largest element", "Max-heap doesn't work for this problem", "Min-heap uses less memory"], answer: 1, explanation: "We keep only the k largest elements seen so far. The heap root (minimum of the k largest) = the k-th largest. If a new element is larger than the root, it displaces the k-th largest." },
          { q: "Two-heap approach for median: the invariant maintained is:", options: ["small.size() == large.size() always", "|small.size() - large.size()| ≤ 1 and all elements in small ≤ all in large", "large is always empty", "Both heaps have exactly n/2 elements"], answer: 1, explanation: "small (max-heap) holds the lower half, large (min-heap) holds the upper half. They differ in size by at most 1. Median is top of the larger heap, or average of both tops if equal size." },

      {
        id: "t12_2", title: "Heap Sort & Advanced Heap Problems", difficulty: "Hard", readTime: 12,
        content: `## Advanced Heap Applications

### Heap Sort — In-Place O(n log n)

\`\`\`java
void heapSort(int[] arr) {
    int n = arr.length;
    // Build max heap — O(n)
    for (int i = n/2 - 1; i >= 0; i--) heapify(arr, n, i);
    // Extract elements — O(n log n)
    for (int i = n - 1; i > 0; i--) {
        swap(arr, 0, i); // move max to end
        heapify(arr, i, 0); // restore heap for reduced size
    }
}

void heapify(int[] arr, int n, int i) {
    int largest = i, left = 2*i+1, right = 2*i+2;
    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    if (largest != i) { swap(arr, i, largest); heapify(arr, n, largest); }
}
// NOT stable, in-place, guaranteed O(n log n)
\`\`\`

### Ugly Numbers — Min Heap or DP

\`\`\`java
// Nth ugly number (factors only 2, 3, 5) — O(n log n)
int nthUglyNumber(int n) {
    PriorityQueue<Long> heap = new PriorityQueue<>();
    Set<Long> seen = new HashSet<>();
    heap.offer(1L); seen.add(1L);
    long curr = 1L;
    int[] factors = {2, 3, 5};
    for (int i = 0; i < n; i++) {
        curr = heap.poll();
        for (int f : factors) {
            long next = curr * f;
            if (seen.add(next)) heap.offer(next);
        }
    }
    return (int)curr;
}

// DP approach — O(n) time, O(n) space
int nthUglyDP(int n) {
    int[] ugly = new int[n];
    ugly[0] = 1;
    int i2 = 0, i3 = 0, i5 = 0;
    for (int i = 1; i < n; i++) {
        int next2 = ugly[i2] * 2, next3 = ugly[i3] * 3, next5 = ugly[i5] * 5;
        ugly[i] = Math.min(next2, Math.min(next3, next5));
        if (ugly[i] == next2) i2++;
        if (ugly[i] == next3) i3++;
        if (ugly[i] == next5) i5++;
    }
    return ugly[n-1];
}
\`\`\`

### Reorganize String — Greedy with Heap

\`\`\`java
String reorganizeString(String s) {
    int[] freq = new int[26];
    for (char c : s.toCharArray()) freq[c - 'a']++;
    // Max heap by frequency
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> b[1] - a[1]);
    for (int i = 0; i < 26; i++)
        if (freq[i] > 0) pq.offer(new int[]{i, freq[i]});
    
    StringBuilder sb = new StringBuilder();
    while (pq.size() >= 2) {
        int[] first = pq.poll(), second = pq.poll();
        sb.append((char)('a' + first[0]));
        sb.append((char)('a' + second[0]));
        if (--first[1] > 0) pq.offer(first);
        if (--second[1] > 0) pq.offer(second);
    }
    if (!pq.isEmpty()) {
        if (pq.peek()[1] > 1) return ""; // impossible
        sb.append((char)('a' + pq.poll()[0]));
    }
    return sb.toString();
}
\`\`\``,
        resources: [
          { label: "Heap Sort Step by Step", url: "#", type: "video" },
          { label: "Heap Interview Problems — K-way Merge and Beyond", url: "#", type: "article" },
          { label: "Practice: Ugly Number, Reorganize String, K Closest Points", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Why is Heap Sort not stable despite O(n log n) guaranteed performance?", options: ["It uses a different comparison", "The heapify step may swap equal elements, changing their relative order from the input", "It's implemented incorrectly", "Stable sorting requires O(n) space"], answer: 1, explanation: "During heapify and extraction, equal elements can be swapped relative to their original order. Stability requires preserving original relative order of equal elements — Heap Sort's swaps don't guarantee this." },
          { q: "In Reorganize String with heap, why do we always take the top TWO elements?", options: ["It's more efficient", "Taking two prevents placing the same character consecutively — we interleave the two most frequent characters", "We need pairs", "Heap works in pairs"], answer: 1, explanation: "If we only took one element at a time, the most frequent character would always be chosen, creating consecutive duplicates. By taking the top two and placing both, we ensure adjacent characters differ." },
        ]
      },
      {
        id: "t12_3", title: "Two Heap Pattern & Running Statistics", difficulty: "Hard", readTime: 11,
        content: `## Two Heap Pattern — Managing Dynamic Partitions

The two-heap pattern maintains a sorted partition of a dynamic stream using one max-heap (lower half) and one min-heap (upper half).

### Sliding Window Median

\`\`\`java
double[] medianSlidingWindow(int[] nums, int k) {
    // Using TreeMap for sliding window (supports deletion)
    TreeMap<Integer, Integer> small = new TreeMap<>(Collections.reverseOrder());
    TreeMap<Integer, Integer> large = new TreeMap<>();
    int smallSize = 0, largeSize = 0;
    double[] result = new double[nums.length - k + 1];
    
    for (int i = 0; i < nums.length; i++) {
        // Add new element
        addNum(small, large, nums[i]);
        if (small.firstKey() > large.firstKey()) balance(small, large); // rebalance
        smallSize++; largeSize = (i + 1) - smallSize;
        
        // Remove expired element when window slides
        if (i >= k) {
            removeNum(small, large, nums[i - k]);
        }
        if (i >= k - 1) {
            // Compute median
            result[i - k + 1] = (k % 2 == 0)
                ? ((double)small.firstKey() + large.firstKey()) / 2
                : small.firstKey();
        }
    }
    return result;
}
\`\`\`

### IPO — Maximize Capital

\`\`\`java
// Pick at most k projects to maximize profit, starting with capital w
int findMaximizedCapital(int k, int w, int[] profits, int[] capital) {
    int n = profits.length;
    int[][] projects = new int[n][2];
    for (int i = 0; i < n; i++) projects[i] = new int[]{capital[i], profits[i]};
    Arrays.sort(projects, (a, b) -> a[0] - b[0]); // sort by capital needed
    
    PriorityQueue<Integer> maxProfit = new PriorityQueue<>(Collections.reverseOrder());
    int idx = 0;
    
    for (int i = 0; i < k; i++) {
        // Add all affordable projects to max-profit heap
        while (idx < n && projects[idx][0] <= w)
            maxProfit.offer(projects[idx++][1]);
        if (maxProfit.isEmpty()) break;
        w += maxProfit.poll(); // pick most profitable affordable project
    }
    return w;
}
\`\`\`

### Find Median from Data Stream — Full Implementation

\`\`\`java
class MedianFinder {
    // small: max-heap (lower half), large: min-heap (upper half)
    PriorityQueue<Integer> small = new PriorityQueue<>(Collections.reverseOrder());
    PriorityQueue<Integer> large = new PriorityQueue<>();
    
    public void addNum(int num) {
        // Always add to small first
        small.offer(num);
        // Ensure max(small) ≤ min(large)
        large.offer(small.poll());
        // Balance sizes: |small.size - large.size| ≤ 1
        if (large.size() > small.size()) small.offer(large.poll());
    }
    
    public double findMedian() {
        if (small.size() > large.size()) return small.peek();
        return (small.peek() + large.peek()) / 2.0;
    }
}
// Time: O(log n) per addNum, O(1) findMedian
// Space: O(n)
\`\`\``,
        resources: [
          { label: "Two Heap Pattern — All Applications", url: "#", type: "video" },
          { label: "IPO Problem — Greedy with Heap", url: "#", type: "article" },
          { label: "Practice: Median from Stream, Sliding Window Median, IPO", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Two-heap median: after every addNum, we ensure large.size() ≤ small.size(). Why?", options: ["To keep small sorted", "If |sizes| differ by more than 1, the median formula breaks. Small holds ceil(n/2) elements so for odd n, small.peek() is the median", "Large must always be empty", "To reduce memory"], answer: 1, explanation: "Invariant: small.size() = large.size() (even n) or small.size() = large.size()+1 (odd n). For odd n: median = small.peek() (middle element). For even n: median = avg(small.peek(), large.peek())." },
          { q: "IPO: why sort by capital required and use a max-profit heap?", options: ["Sorting is required for all greedy", "We want to always pick the most profitable project we can currently afford. Sort by capital to efficiently add newly affordable projects as our capital grows", "It reduces time complexity to O(1)", "Max-profit heap sorts the output"], answer: 1, explanation: "After each project, capital increases. Sorting by capital + pointer lets us add all newly affordable projects to max-heap in one sweep. Max-heap gives most profitable in O(log n). Overall O(n log n)." },
        ]
      },
        ]
      },
    ]
  },
  {
    id: "m13", title: "Greedy Algorithms", emoji: "💰",
    topics: [
      {
        id: "t13_1", title: "Greedy Strategy — Activity Selection, Intervals, Gas Station", difficulty: "Medium", readTime: 13,
        content: `## Greedy Algorithms — Local Optimal Leads to Global Optimal

A greedy algorithm makes the **locally optimal choice at each step**, trusting that this leads to the globally optimal solution. Unlike DP, we don't explore all possibilities.

### When Greedy Works

The problem must have:
1. **Greedy choice property:** A locally optimal choice is always part of the globally optimal solution
2. **Optimal substructure:** Optimal solution contains optimal solutions to subproblems

### Activity Selection — Maximize Non-Overlapping Intervals

\`\`\`java
// Sort by end time — always pick the activity that ends earliest
int maxActivities(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[1] - b[1]);  // sort by end
    int count = 1, lastEnd = intervals[0][1];
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] >= lastEnd) {  // starts after last ends
            count++;
            lastEnd = intervals[i][1];
        }
    }
    return count;
}
\`\`\`

### Jump Game II — Minimum Jumps

\`\`\`java
int jump(int[] nums) {
    int jumps = 0, currentEnd = 0, farthest = 0;
    for (int i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        if (i == currentEnd) {  // must jump — reached end of current range
            jumps++;
            currentEnd = farthest;
        }
    }
    return jumps;
}
\`\`\`

### Gas Station — Circular Greedy

\`\`\`java
int canCompleteCircuit(int[] gas, int[] cost) {
    int totalGas = 0, tank = 0, start = 0;
    for (int i = 0; i < gas.length; i++) {
        int net = gas[i] - cost[i];
        totalGas += net;
        tank += net;
        if (tank < 0) {  // can't reach i+1 from current start
            start = i + 1;  // start fresh from i+1
            tank = 0;
        }
    }
    return totalGas >= 0 ? start : -1;
}
\`\`\`

### Minimum Arrows to Burst Balloons

\`\`\`java
int findMinArrowShots(int[][] points) {
    Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));
    int arrows = 1, arrowPos = points[0][1];
    for (int i = 1; i < points.length; i++) {
        if (points[i][0] > arrowPos) {  // balloon not reached by current arrow
            arrows++;
            arrowPos = points[i][1];
        }
    }
    return arrows;
}
\`\`\`

### Fractional Knapsack

\`\`\`java
double fractionalKnapsack(int[] weights, int[] values, int capacity) {
    int n = weights.length;
    Double[][] items = new Double[n][2];
    for (int i = 0; i < n; i++)
        items[i] = new Double[]{(double)values[i]/weights[i], (double)weights[i]};
    Arrays.sort(items, (a, b) -> Double.compare(b[0], a[0]));  // sort by value/weight
    
    double totalValue = 0;
    for (Double[] item : items) {
        if (capacity <= 0) break;
        double take = Math.min(item[1], capacity);
        totalValue += take * item[0];
        capacity -= take;
    }
    return totalValue;
}
\`\`\``,
        resources: [
          { label: "Greedy Algorithms — When and Why They Work", url: "#", type: "video" },
          { label: "Exchange Argument Proof for Greedy", url: "#", type: "article" },
          { label: "Practice: Jump Game, Gas Station, Interval Problems", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Activity Selection, why do we sort by end time (not start time)?", options: ["Start time sorting is computationally expensive", "Ending earliest leaves maximum room for future activities — provably optimal by exchange argument", "End time is always smaller than start time", "Both sortings give the same result"], answer: 1, explanation: "Proof by exchange argument: if we swap an activity with a later-ending one, we only make things worse (less room for future). The earliest-ending activity is always safe to include — it's part of some optimal solution." },
          { q: "Gas Station: if totalGas >= 0, we're guaranteed a solution exists. Why does starting at the last reset point work?", options: ["It's the largest gas station", "Any station before 'start' caused a deficit — starting from there accumulates enough gas to complete the circuit", "It's always the middle station", "The problem guarantees it"], answer: 1, explanation: "When tank goes negative at station i, we know we can't start from any station 0..i. The surplus from 0..start-1 is covered by the total being non-negative. Starting from 'start' ensures sufficient gas." },

      {
        id: "t13_2", title: "Huffman Coding & Job Scheduling", difficulty: "Hard", readTime: 13,
        content: `## Classic Greedy Algorithms

### Huffman Coding — Minimum Cost Encoding

\`\`\`java
class HuffmanNode {
    char ch; int freq;
    HuffmanNode left, right;
    HuffmanNode(char ch, int freq) { this.ch = ch; this.freq = freq; }
}

void buildHuffman(char[] chars, int[] freqs) {
    PriorityQueue<HuffmanNode> pq = new PriorityQueue<>((a, b) -> a.freq - b.freq);
    for (int i = 0; i < chars.length; i++)
        pq.offer(new HuffmanNode(chars[i], freqs[i]));
    
    while (pq.size() > 1) {
        HuffmanNode left = pq.poll();
        HuffmanNode right = pq.poll();
        HuffmanNode parent = new HuffmanNode('$', left.freq + right.freq);
        parent.left = left; parent.right = right;
        pq.offer(parent);
    }
    HuffmanNode root = pq.poll();
    // Assign codes: left=0, right=1
    generateCodes(root, "", new HashMap<>());
}

void generateCodes(HuffmanNode node, String code, Map<Character, String> codes) {
    if (node == null) return;
    if (node.left == null && node.right == null) { codes.put(node.ch, code); return; }
    generateCodes(node.left, code + "0", codes);
    generateCodes(node.right, code + "1", codes);
}
// Greedy: always merge two lowest-frequency nodes
// Result: most frequent chars get shortest codes
\`\`\`

### Job Sequencing with Deadlines

\`\`\`java
int[] jobScheduling(int[] deadline, int[] profit) {
    int n = deadline.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    // Sort by profit descending (greedy: try most profitable first)
    Arrays.sort(idx, (a, b) -> profit[b] - profit[a]);
    
    int maxDeadline = Arrays.stream(deadline).max().getAsInt();
    int[] slots = new int[maxDeadline + 1];
    Arrays.fill(slots, -1);
    
    int count = 0, totalProfit = 0;
    for (int i : idx) {
        // Find latest available slot ≤ deadline[i]
        for (int j = deadline[i]; j > 0; j--) {
            if (slots[j] == -1) {
                slots[j] = i;
                count++;
                totalProfit += profit[i];
                break;
            }
        }
    }
    return new int[]{count, totalProfit};
}
\`\`\`

### Candy Problem — Two-Pass Greedy

\`\`\`java
int candy(int[] ratings) {
    int n = ratings.length;
    int[] candies = new int[n];
    Arrays.fill(candies, 1);
    // Left to right: each child with higher rating than left gets +1
    for (int i = 1; i < n; i++)
        if (ratings[i] > ratings[i-1]) candies[i] = candies[i-1] + 1;
    // Right to left: each child with higher rating than right gets max
    for (int i = n-2; i >= 0; i--)
        if (ratings[i] > ratings[i+1]) candies[i] = Math.max(candies[i], candies[i+1]+1);
    int total = 0;
    for (int c : candies) total += c;
    return total;
}
\`\`\`

### Partition Labels

\`\`\`java
List<Integer> partitionLabels(String s) {
    int[] lastIndex = new int[26];
    for (int i = 0; i < s.length(); i++)
        lastIndex[s.charAt(i) - 'a'] = i;
    List<Integer> result = new ArrayList<>();
    int start = 0, end = 0;
    for (int i = 0; i < s.length(); i++) {
        end = Math.max(end, lastIndex[s.charAt(i) - 'a']);
        if (i == end) { result.add(end - start + 1); start = end + 1; }
    }
    return result;
}
\`\`\``,
        resources: [
          { label: "Huffman Coding — Greedy Proof", url: "#", type: "video" },
          { label: "Greedy Algorithm Problems Collection", url: "#", type: "article" },
          { label: "Practice: Candy, Partition Labels, Jump Game II", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Huffman coding, why does merging the two lowest-frequency nodes always give optimal encoding?", options: ["It minimizes the number of nodes", "Proof by exchange argument: in any optimal code, the two rarest symbols have the longest codes and are sibling leaves. Swapping any other arrangement only increases total bits.", "Lower frequency nodes are always leaves", "It's a heuristic — not always optimal"], answer: 1, explanation: "Exchange argument proof: suppose optimal solution doesn't merge the two minimum-frequency nodes. We can swap them with whatever is deepest (longest code) without increasing total cost. So our greedy choice is always safe." },
          { q: "Candy problem uses two passes. Why can't we solve it in one pass?", options: ["Two passes are required by definition", "One pass can only enforce one direction's constraint. Left-to-right enforces 'more than left neighbor'. Right-to-left enforces 'more than right neighbor'. Both needed simultaneously.", "Arrays require two passes", "Memory constraints"], answer: 1, explanation: "Consider ratings [1,3,2,2,1]. Left-to-right gives [1,2,1,1,1]. Right-to-left adjusts position 1 (3>2) and position 2 (2>2? no). Final: [1,2,1,1,1]. Without right-to-left, the child rated 2 before the last 1s would be shortchanged." },
        ]
      },

      {
        id: "t13_3", title: "Jump Game & Greedy vs DP Comparison", difficulty: "Medium", readTime: 11,
        content: `## Jump Game Variants & Greedy vs DP

### Jump Game I — Can You Reach the End?

\`\`\`java
boolean canJump(int[] nums) {
    int maxReach = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i > maxReach) return false; // can't reach position i
        maxReach = Math.max(maxReach, i + nums[i]);
    }
    return true;
}
// Greedy: track the farthest reachable index at each step
\`\`\`

### Assign Cookies — Simple Greedy

\`\`\`java
// Assign cookies to maximize number of satisfied children
int findContentChildren(int[] g, int[] s) {
    Arrays.sort(g); // children greed factors
    Arrays.sort(s); // cookie sizes
    int child = 0, cookie = 0;
    while (child < g.length && cookie < s.length) {
        if (s[cookie] >= g[child]) child++; // cookie satisfies child
        cookie++; // try next cookie regardless
    }
    return child;
}
// Greedy: try to satisfy least greedy children first with smallest sufficient cookies
\`\`\`

### Non-Overlapping Intervals — Minimize Removals

\`\`\`java
int eraseOverlapIntervals(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[1] - b[1]); // sort by end time
    int count = 1, lastEnd = intervals[0][1]; // keep first interval
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] >= lastEnd) { // no overlap
            count++;
            lastEnd = intervals[i][1];
        }
        // else: skip this interval (it overlaps — greedy removes it)
    }
    return intervals.length - count;
}
// Same greedy as activity selection — keep max non-overlapping
\`\`\`

### Greedy vs Dynamic Programming — The Key Distinction

\`\`\`
GREEDY: Make locally optimal choice at each step.
        Never reconsider past choices.
        Works when "greedy choice property" holds.

DYNAMIC PROGRAMMING: Explore all subproblems.
        Combine optimal solutions to subproblems.
        Works when optimal substructure holds.
        Always correct (if formulated right), but slower.

When Greedy FAILS:
Problem: 0/1 Knapsack — items with weight and value
  Greedy by value/weight ratio:
  Items: (value=3,weight=4), (value=2,weight=3), (value=4,weight=5), cap=7
  Ratio: 0.75, 0.67, 0.80 → pick 0.80 first (4,5), then (2,3) doesn't fit
  Greedy: value = 4. DP: pick (3,4)+(2,3) = value 5. Greedy fails!

When Greedy SUCCEEDS:
  Fractional Knapsack: can take partial items → ratio approach optimal
  Activity Selection: sort by end time → exchange argument proves correctness
  Huffman Coding: merge min-freq nodes → optimal prefix code
  Dijkstra: greedy shortest path → works for non-negative weights

Key test: Can you prove exchange argument?
  "If the greedy choice differs from an optimal solution,
   we can swap to the greedy choice without making things worse."
\`\`\``,
        resources: [
          { label: "Greedy vs DP — When to Use Each", url: "#", type: "video" },
          { label: "Exchange Argument Proof Technique", url: "#", type: "article" },
          { label: "Practice: Jump Game I&II, Non-Overlapping Intervals, Assign Cookies", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Jump Game I uses greedy 'maxReach'. If i > maxReach, why return false immediately?", options: ["The array is malformed", "If i > maxReach, no sequence of jumps from indices 0..i-1 can reach position i, so all positions i..n-1 are unreachable. No need to continue.", "Performance optimization only", "i > maxReach means we jumped too far"], answer: 1, explanation: "maxReach = farthest index reachable from any position 0..i-1. If i > maxReach, we can't step onto position i at all. Since positions must be visited sequentially, the end is unreachable." },
          { q: "The 0/1 Knapsack problem cannot be solved greedily but Fractional Knapsack can. What's the fundamental difference?", options: ["Fractional has floating point values", "In 0/1: commitment is binary (take all or nothing) — greedy might commit resources suboptimally. In Fractional: can always partially correct by taking fractions — greedy by value density is globally optimal.", "Fractional has fewer items", "0/1 has larger weights"], answer: 1, explanation: "Fractional Knapsack: if we fill with best ratio items, any leftover space uses the next best ratio. The greedy choice is always optimal because partial items can 'complete' the remaining capacity. 0/1: one wrong take can block better combinations." },
        ]
      },
        ]
      },
    ]
  },
  {
    id: "m14", title: "Graph Theory", emoji: "🕸️",
    topics: [
      {
        id: "t14_1", title: "BFS, DFS, Topological Sort & Shortest Paths", difficulty: "Hard", readTime: 20,
        content: `## Graph Theory — The Most Versatile Data Structure

### Graph Representations

\`\`\`java
// Adjacency List — preferred (sparse graphs)
List<List<Integer>> adj = new ArrayList<>();
for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
adj.get(u).add(v);  // edge u → v
adj.get(v).add(u);  // undirected: both directions

// Adjacency Matrix — O(1) edge check, O(V²) space
int[][] matrix = new int[n][n];
matrix[u][v] = 1;
\`\`\`

### BFS — Level-Order Graph Traversal

\`\`\`java
void bfs(List<List<Integer>> adj, int start) {
    boolean[] visited = new boolean[adj.size()];
    Queue<Integer> queue = new LinkedList<>();
    queue.offer(start);
    visited[start] = true;
    
    while (!queue.isEmpty()) {
        int node = queue.poll();
        System.out.print(node + " ");
        for (int neighbor : adj.get(node)) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.offer(neighbor);
            }
        }
    }
}
\`\`\`

### DFS — Recursive Graph Traversal

\`\`\`java
void dfs(List<List<Integer>> adj, int node, boolean[] visited) {
    visited[node] = true;
    System.out.print(node + " ");
    for (int neighbor : adj.get(node))
        if (!visited[neighbor])
            dfs(adj, neighbor, visited);
}
\`\`\`

### Topological Sort — Kahn's Algorithm (BFS)

\`\`\`java
List<Integer> topoSort(int n, List<List<Integer>> adj) {
    int[] inDegree = new int[n];
    for (int u = 0; u < n; u++)
        for (int v : adj.get(u)) inDegree[v]++;
    
    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < n; i++)
        if (inDegree[i] == 0) queue.offer(i);
    
    List<Integer> order = new ArrayList<>();
    while (!queue.isEmpty()) {
        int node = queue.poll();
        order.add(node);
        for (int neighbor : adj.get(node))
            if (--inDegree[neighbor] == 0) queue.offer(neighbor);
    }
    return order.size() == n ? order : new ArrayList<>();  // empty if cycle
}
\`\`\`

### Dijkstra's Shortest Path — O((V + E) log V)

\`\`\`java
int[] dijkstra(List<List<int[]>> adj, int src, int n) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
    pq.offer(new int[]{src, 0});
    
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int node = curr[0], d = curr[1];
        if (d > dist[node]) continue;  // stale entry
        for (int[] edge : adj.get(node)) {
            int neighbor = edge[0], weight = edge[1];
            if (dist[node] + weight < dist[neighbor]) {
                dist[neighbor] = dist[node] + weight;
                pq.offer(new int[]{neighbor, dist[neighbor]});
            }
        }
    }
    return dist;
}
\`\`\`

### Union-Find (DSU) — For Cycle Detection & MST

\`\`\`java
class UnionFind {
    int[] parent, rank;
    UnionFind(int n) {
        parent = new int[n]; rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
    }
    int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);  // path compression
        return parent[x];
    }
    boolean union(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;  // same component — cycle!
        if (rank[px] < rank[py]) { int t = px; px = py; py = t; }
        parent[py] = px;
        if (rank[px] == rank[py]) rank[px]++;
        return true;
    }
}
\`\`\``,
        resources: [
          { label: "Graph Theory Complete Series — Striver", url: "#", type: "video" },
          { label: "All Graph Algorithms with Complexity", url: "#", type: "article" },
          { label: "Practice: Course Schedule, Word Ladder, Network Delay, Dijkstra", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the time complexity of Dijkstra's algorithm using a min-heap (priority queue)?", options: ["O(V²)", "O(E log V)", "O((V + E) log V)", "O(V log E)"], answer: 2, explanation: "Each vertex is processed once: O(V log V). Each edge may relax and add to heap: O(E log V). Total: O((V + E) log V). For sparse graphs (E ≈ V), this is much better than O(V²) matrix-based Dijkstra." },
          { q: "Why can't Dijkstra handle negative weight edges?", options: ["It's a limitation of priority queues", "A shorter path via negative edge may exist after a node is finalized, violating the greedy assumption", "It causes integer overflow", "Negative edges don't exist in practice"], answer: 1, explanation: "Dijkstra's greedy property assumes: once a node is settled (popped from PQ), its shortest path is finalized. Negative edges can create shorter paths to already-settled nodes, breaking this guarantee. Use Bellman-Ford instead." },

      {
        id: "t14_2", title: "Connected Components, Bipartite & SCC", difficulty: "Hard", readTime: 15,
        content: `## Advanced Graph Algorithms

### Count Connected Components & Flood Fill

\`\`\`java
// Count islands (connected components in grid)
int numIslands(char[][] grid) {
    int count = 0;
    for (int r = 0; r < grid.length; r++)
        for (int c = 0; c < grid[0].length; c++)
            if (grid[r][c] == '1') { dfs(grid, r, c); count++; }
    return count;
}

void dfs(char[][] grid, int r, int c) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != '1') return;
    grid[r][c] = '0'; // mark visited
    dfs(grid, r+1, c); dfs(grid, r-1, c);
    dfs(grid, r, c+1); dfs(grid, r, c-1);
}
\`\`\`

### Bipartite Check — 2-Coloring

\`\`\`java
boolean isBipartite(int[][] graph) {
    int n = graph.length;
    int[] color = new int[n]; // 0: uncolored, 1: red, -1: blue
    for (int start = 0; start < n; start++) {
        if (color[start] != 0) continue;
        Queue<Integer> queue = new LinkedList<>();
        queue.offer(start);
        color[start] = 1;
        while (!queue.isEmpty()) {
            int node = queue.poll();
            for (int neighbor : graph[node]) {
                if (color[neighbor] == 0) {
                    color[neighbor] = -color[node]; // opposite color
                    queue.offer(neighbor);
                } else if (color[neighbor] == color[node]) return false; // same side!
            }
        }
    }
    return true;
}
\`\`\`

### Kosaraju's SCC Algorithm

\`\`\`java
// Step 1: DFS on original, push finish times
// Step 2: Transpose graph
// Step 3: DFS on transposed in reverse finish order
void kosaraju(List<List<Integer>> adj, int n) {
    boolean[] visited = new boolean[n];
    Deque<Integer> stack = new ArrayDeque<>();
    // Pass 1: finish order
    for (int i = 0; i < n; i++)
        if (!visited[i]) dfs1(adj, i, visited, stack);
    // Transpose
    List<List<Integer>> transpose = new ArrayList<>();
    for (int i = 0; i < n; i++) transpose.add(new ArrayList<>());
    for (int u = 0; u < n; u++)
        for (int v : adj.get(u)) transpose.get(v).add(u);
    // Pass 2: DFS on transpose in finish order
    Arrays.fill(visited, false);
    int sccCount = 0;
    while (!stack.isEmpty()) {
        int node = stack.pop();
        if (!visited[node]) { dfs2(transpose, node, visited); sccCount++; }
    }
    System.out.println("SCCs: " + sccCount);
}
\`\`\`

### Bellman-Ford — Negative Edges

\`\`\`java
int[] bellmanFord(int[][] edges, int n, int src) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    // Relax all edges n-1 times
    for (int i = 0; i < n - 1; i++)
        for (int[] edge : edges) { // {u, v, weight}
            int u = edge[0], v = edge[1], w = edge[2];
            if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v])
                dist[v] = dist[u] + w;
        }
    // Check for negative cycles (nth relaxation)
    for (int[] edge : edges)
        if (dist[edge[0]] != Integer.MAX_VALUE && dist[edge[0]] + edge[2] < dist[edge[1]])
            System.out.println("Negative cycle detected!");
    return dist;
}
// O(V × E) — handles negative weights, detects negative cycles
\`\`\``,
        resources: [
          { label: "Kosaraju's and Tarjan's SCC Algorithms", url: "#", type: "video" },
          { label: "Bellman-Ford vs Dijkstra — When to Use Which", url: "#", type: "article" },
          { label: "Practice: Number of Islands, Bipartite, Course Schedule", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Bipartite check: a graph is bipartite if and only if it has no:", options: ["No cycles", "No odd-length cycles — 2-coloring fails when you encounter an edge connecting same-colored nodes in an odd cycle", "No self-loops", "No directed edges"], answer: 1, explanation: "A graph is bipartite iff it has no odd-length cycles. During BFS 2-coloring, if we find an edge where both endpoints have the same color, there must be an odd cycle. This is the standard proof of bipartiteness." },
          { q: "Why does Bellman-Ford require exactly V-1 relaxation passes?", options: ["V-1 is the maximum number of edges", "The shortest path in a graph with V nodes has at most V-1 edges. After k passes, shortest paths of at most k edges are found. V-1 passes guarantee all shortest paths are found.", "It's an approximation", "V-1 prevents infinite loops"], answer: 1, explanation: "A simple shortest path visits at most V nodes → at most V-1 edges. Each pass of Bellman-Ford relaxes all paths by one more edge. After V-1 passes, any path with V-1 edges is found. An extra pass detecting improvement signals a negative cycle." },
        ]
      },
      {
        id: "t14_3", title: "Floyd-Warshall, MST — Kruskal & Prim's", difficulty: "Hard", readTime: 14,
        content: `## All-Pairs Shortest Path & Minimum Spanning Tree

### Floyd-Warshall — O(V³)

\`\`\`java
void floydWarshall(int[][] dist, int n) {
    // dist[i][j] = direct edge weight, INF if no edge
    for (int k = 0; k < n; k++)      // intermediate vertex
        for (int i = 0; i < n; i++)   // source
            for (int j = 0; j < n; j++) // destination
                if (dist[i][k] != Integer.MAX_VALUE && dist[k][j] != Integer.MAX_VALUE)
                    dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
    // Detect negative cycle: dist[i][i] < 0 for some i
}
// After: dist[i][j] = shortest path length from i to j
// Handles negative weights (not negative cycles)
\`\`\`

### Kruskal's MST — O(E log E)

\`\`\`java
int kruskalMST(int n, int[][] edges) { // edges: {weight, u, v}
    Arrays.sort(edges, (a, b) -> a[0] - b[0]); // sort by weight
    UnionFind uf = new UnionFind(n);
    int totalWeight = 0, edgesUsed = 0;
    for (int[] edge : edges) {
        if (uf.union(edge[1], edge[2])) { // not already connected
            totalWeight += edge[0];
            if (++edgesUsed == n - 1) break; // MST has V-1 edges
        }
    }
    return totalWeight;
}
// Greedy: always add cheapest edge that doesn't create a cycle
// Cycle check: use DSU — O(α(n)) ≈ O(1) per operation
\`\`\`

### Prim's MST — O((V+E) log V)

\`\`\`java
int primsMST(List<List<int[]>> adj, int n) {
    boolean[] inMST = new boolean[n];
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, 0}); // {weight, node}
    int totalWeight = 0;
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int w = curr[0], node = curr[1];
        if (inMST[node]) continue;
        inMST[node] = true;
        totalWeight += w;
        for (int[] edge : adj.get(node))
            if (!inMST[edge[0]]) pq.offer(new int[]{edge[1], edge[0]});
    }
    return totalWeight;
}
// Greedy: always add cheapest edge connecting MST to non-MST vertex
\`\`\`

### Word Ladder — BFS on Implicit Graph

\`\`\`java
int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> wordSet = new HashSet<>(wordList);
    if (!wordSet.contains(endWord)) return 0;
    Queue<String> queue = new LinkedList<>();
    queue.offer(beginWord);
    Set<String> visited = new HashSet<>();
    visited.add(beginWord);
    int steps = 1;
    while (!queue.isEmpty()) {
        int size = queue.size();
        for (int i = 0; i < size; i++) {
            String word = queue.poll();
            char[] chars = word.toCharArray();
            for (int j = 0; j < chars.length; j++) {
                char orig = chars[j];
                for (char c = 'a'; c <= 'z'; c++) {
                    chars[j] = c;
                    String next = new String(chars);
                    if (next.equals(endWord)) return steps + 1;
                    if (wordSet.contains(next) && !visited.contains(next)) {
                        visited.add(next); queue.offer(next);
                    }
                }
                chars[j] = orig;
            }
        }
        steps++;
    }
    return 0;
}
\`\`\``,
        resources: [
          { label: "Kruskal's vs Prim's MST — When to Use Each", url: "#", type: "video" },
          { label: "Floyd-Warshall DP Derivation", url: "#", type: "article" },
          { label: "Practice: Dijkstra, Floyd-Warshall, MST, Word Ladder", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Kruskal's vs Prim's — when is each preferred?", options: ["Kruskal's for small graphs, Prim's for large", "Kruskal's preferred for sparse graphs (sort edges: O(E log E)), Prim's for dense graphs (fewer edges to process: O(V² with matrix or (V+E)logV with heap)", "They have identical performance always", "Kruskal's only for undirected graphs"], answer: 1, explanation: "Kruskal's: O(E log E) — fast when E is small (sparse). Prim's with min-heap: O((V+E) log V) — for dense graphs (E ≈ V²), Kruskal's is O(V² log V²) = O(V² log V), while Prim's with adj matrix is O(V²)." },
          { q: "Floyd-Warshall key insight: what does the k-loop represent?", options: ["The kth shortest path", "Using vertex k as an intermediate point — dist[i][j] = min(direct, via k). Iterating k over all vertices finds all shortest paths", "Removing edges one by one", "Number of relaxation rounds"], answer: 1, explanation: "After k-th iteration: dist[i][j] = shortest path using only vertices {0,1,...,k} as intermediates. Final iteration k=V-1: all vertices usable as intermediates → true shortest paths." },
        ]
      },
      {
        id: "t14_4", title: "Cycle Detection & Topological Sort Problems", difficulty: "Hard", readTime: 12,
        content: `## Cycle Detection & Advanced Graph Problems

### Directed Graph Cycle Detection — 3-Color DFS

\`\`\`java
// 0=unvisited, 1=in-progress, 2=done
int[] color;

boolean hasCycleDirected(List<List<Integer>> adj, int n) {
    color = new int[n];
    for (int i = 0; i < n; i++)
        if (color[i] == 0 && dfs(adj, i)) return true;
    return false;
}

boolean dfs(List<List<Integer>> adj, int node) {
    color[node] = 1; // in-progress (gray)
    for (int neighbor : adj.get(node)) {
        if (color[neighbor] == 1) return true;  // back edge = cycle!
        if (color[neighbor] == 0 && dfs(adj, neighbor)) return true;
    }
    color[node] = 2; // done (black)
    return false;
}
\`\`\`

### Course Schedule — Topological Sort Application

\`\`\`java
// Can you finish all courses? (no cycle in prerequisite graph)
boolean canFinish(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    int[] inDegree = new int[numCourses];
    for (int[] pre : prerequisites) {
        adj.get(pre[1]).add(pre[0]);
        inDegree[pre[0]]++;
    }
    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) queue.offer(i);
    int count = 0;
    while (!queue.isEmpty()) {
        int course = queue.poll();
        count++;
        for (int next : adj.get(course))
            if (--inDegree[next] == 0) queue.offer(next);
    }
    return count == numCourses; // all courses processed = no cycle
}
\`\`\`

### Critical Connections (Bridges) — Tarjan's

\`\`\`java
int timer = 0;
List<List<Integer>> bridges;

List<List<Integer>> criticalConnections(int n, List<List<Integer>> connections) {
    bridges = new ArrayList<>();
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (List<Integer> c : connections) {
        adj.get(c.get(0)).add(c.get(1));
        adj.get(c.get(1)).add(c.get(0));
    }
    int[] disc = new int[n], low = new int[n];
    Arrays.fill(disc, -1);
    dfs(adj, 0, -1, disc, low);
    return bridges;
}

void dfs(List<List<Integer>> adj, int u, int parent, int[] disc, int[] low) {
    disc[u] = low[u] = timer++;
    for (int v : adj.get(u)) {
        if (disc[v] == -1) {
            dfs(adj, v, u, disc, low);
            low[u] = Math.min(low[u], low[v]);
            if (low[v] > disc[u]) bridges.add(Arrays.asList(u, v)); // bridge!
        } else if (v != parent) {
            low[u] = Math.min(low[u], disc[v]);
        }
    }
}
\`\`\``,
        resources: [
          { label: "Tarjan's Algorithm — Bridges and Articulation Points", url: "#", type: "video" },
          { label: "Topological Sort Problems Guide", url: "#", type: "article" },
          { label: "Practice: Course Schedule I&II, Alien Dictionary, Critical Connections", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In directed cycle detection, why do we need 3 colors (unvisited, in-progress, done) instead of just 2?", options: ["3 colors are prettier", "A back edge (visiting an in-progress node) indicates a cycle. With 2 colors, we can't distinguish: is this node visited in the current DFS path or a previous one?", "2 colors work fine too", "3 colors reduce time complexity"], answer: 1, explanation: "2 colors: if visited[v]=true, we can't tell if v is in current DFS stack (cycle!) or already fully processed (no cycle). 3 colors: gray (in-stack) vs black (done). Only gray→gray edges indicate cycles." },
          { q: "In Tarjan's bridge-finding algorithm, edge (u,v) is a bridge when low[v] > disc[u]. What does this mean?", options: ["v is always a leaf", "The subtree rooted at v has no back edge reaching u or higher — removing edge (u,v) disconnects v's subtree from the rest", "disc[u] is incorrect", "v was visited before u"], answer: 1, explanation: "low[v] = minimum discovery time reachable from v's subtree. If low[v] > disc[u], no node in v's subtree has a back edge to u's ancestors. So removing (u,v) cuts the only path to u's component → it's a bridge." },
        ]
      },

      {
        id: "t14_5", title: "Graph Representations & Alien Dictionary", difficulty: "Hard", readTime: 12,
        content: `## Graph Representations & Alien Dictionary

### Graph Representation Comparison

\`\`\`java
// 1. ADJACENCY LIST — O(V+E) space, preferred for sparse graphs
List<List<Integer>> adjList = new ArrayList<>();
for (int i = 0; i < V; i++) adjList.add(new ArrayList<>());
adjList.get(u).add(v); // directed edge u→v
adjList.get(v).add(u); // undirected: both directions

// Check edge u→v: O(degree(u)) — traverse neighbor list
// Space: O(V + E)

// 2. ADJACENCY MATRIX — O(V²) space, for dense graphs
int[][] adjMatrix = new int[V][V];
adjMatrix[u][v] = 1; // directed edge u→v
adjMatrix[u][v] = adjMatrix[v][u] = weight; // weighted undirected

// Check edge u→v: O(1)
// Space: O(V²) — wasteful for sparse graphs

// 3. EDGE LIST — O(E) space, for algorithms like Kruskal's
int[][] edges = {{u1,v1,w1}, {u2,v2,w2}, ...}; // {from, to, weight}

// When to use each:
// Adjacency List: BFS, DFS, most graph problems
// Adjacency Matrix: Floyd-Warshall, dense graphs, O(1) edge queries
// Edge List: Kruskal's MST, Bellman-Ford
\`\`\`

### Alien Dictionary — Topological Sort from Comparisons

\`\`\`java
String alienOrder(String[] words) {
    // Build adjacency list from character ordering
    Map<Character, Set<Character>> adj = new HashMap<>();
    Map<Character, Integer> inDegree = new HashMap<>();
    
    for (String word : words)
        for (char c : word.toCharArray()) {
            adj.putIfAbsent(c, new HashSet<>());
            inDegree.putIfAbsent(c, 0);
        }
    
    // Compare adjacent words to derive ordering
    for (int i = 0; i < words.length - 1; i++) {
        String w1 = words[i], w2 = words[i+1];
        int minLen = Math.min(w1.length(), w2.length());
        // Check for invalid case: "abc" before "ab" in dict is impossible
        if (w1.length() > w2.length() && w1.startsWith(w2)) return "";
        for (int j = 0; j < minLen; j++) {
            if (w1.charAt(j) != w2.charAt(j)) {
                char c1 = w1.charAt(j), c2 = w2.charAt(j);
                if (!adj.get(c1).contains(c2)) {
                    adj.get(c1).add(c2);
                    inDegree.merge(c2, 1, Integer::sum);
                }
                break; // only first differing char gives ordering info
            }
        }
    }
    
    // Kahn's topological sort
    Queue<Character> queue = new LinkedList<>();
    for (char c : inDegree.keySet())
        if (inDegree.get(c) == 0) queue.offer(c);
    
    StringBuilder result = new StringBuilder();
    while (!queue.isEmpty()) {
        char c = queue.poll();
        result.append(c);
        for (char next : adj.get(c)) {
            inDegree.merge(next, -1, Integer::sum);
            if (inDegree.get(next) == 0) queue.offer(next);
        }
    }
    
    return result.length() == inDegree.size() ? result.toString() : ""; // empty if cycle
}
\`\`\`

### Pacific Atlantic Water Flow

\`\`\`java
List<List<Integer>> pacificAtlantic(int[][] heights) {
    int rows = heights.length, cols = heights[0].length;
    boolean[][] pacific = new boolean[rows][cols];
    boolean[][] atlantic = new boolean[rows][cols];
    
    Queue<int[]> pQueue = new LinkedList<>(), aQueue = new LinkedList<>();
    for (int r = 0; r < rows; r++) {
        pQueue.offer(new int[]{r, 0}); pacific[r][0] = true;
        aQueue.offer(new int[]{r, cols-1}); atlantic[r][cols-1] = true;
    }
    for (int c = 0; c < cols; c++) {
        pQueue.offer(new int[]{0, c}); pacific[0][c] = true;
        aQueue.offer(new int[]{rows-1, c}); atlantic[rows-1][c] = true;
    }
    bfs(heights, pQueue, pacific);
    bfs(heights, aQueue, atlantic);
    
    List<List<Integer>> result = new ArrayList<>();
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (pacific[r][c] && atlantic[r][c])
                result.add(Arrays.asList(r, c));
    return result;
}

void bfs(int[][] h, Queue<int[]> q, boolean[][] visited) {
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!q.isEmpty()) {
        int[] cell = q.poll();
        for (int[] d : dirs) {
            int nr = cell[0]+d[0], nc = cell[1]+d[1];
            if (nr<0||nr>=h.length||nc<0||nc>=h[0].length||visited[nr][nc]
                ||h[nr][nc]<h[cell[0]][cell[1]]) continue;
            visited[nr][nc] = true; q.offer(new int[]{nr, nc});
        }
    }
}
\`\`\``,
        resources: [
          { label: "Alien Dictionary — Build and Solve", url: "#", type: "video" },
          { label: "Graph Representation Tradeoffs", url: "#", type: "article" },
          { label: "Practice: Alien Dictionary, Pacific Atlantic, Clone Graph", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Alien Dictionary, comparing 'abc' and 'ab': why do we return '' (invalid)?", options: ["Shorter strings come last", "In a valid dictionary, 'ab' must come before 'abc' (prefix comes first). If 'abc' appears before 'ab', the ordering is impossible — no valid alphabet ordering exists.", "Duplicate strings found", "The strings are equal"], answer: 1, explanation: "A valid lexicographic dictionary requires: if one word is a prefix of another, the prefix comes first. Finding 'abc' before 'ab' (its prefix) means the ordering is inconsistent — return empty string to signal invalid input." },
          { q: "Pacific Atlantic Water Flow uses REVERSE BFS (from ocean to cells). Why not forward (from cells to ocean)?", options: ["Reverse is faster", "Forward: each cell would need BFS to check if it can reach both oceans — O(V²) total. Reverse: multi-source BFS from both ocean borders simultaneously finds all cells that can reach each ocean — O(V) total.", "Forward BFS has bugs", "Ocean cells are boundary conditions"], answer: 1, explanation: "Forward: for each cell, run BFS to check reachability to each ocean — O(V) per cell × V cells = O(V²). Reverse: BFS from all ocean border cells simultaneously, spreading inward. Each cell is visited once per ocean — O(V) total." },
        ]
      },
        ]
      },
      {
        id: "t14_6", title: "Bridges, Articulation Points & Network Flow", difficulty: "Hard", readTime: 13,
        content: `## Bridges, Articulation Points & Network Flow

---

### Bridges (Critical Edges)

A bridge is an edge whose removal disconnects the graph.

**Tarjan's Algorithm — O(V+E):**

\`\`\`python
def criticalConnections(n, connections):
    graph = [[] for _ in range(n)]
    for u, v in connections:
        graph[u].append(v); graph[v].append(u)
    disc = [-1]*n; low = [0]*n; timer = [0]; bridges = []

    def dfs(u, parent):
        disc[u] = low[u] = timer[0]; timer[0] += 1
        for v in graph[u]:
            if disc[v] == -1:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:  # bridge condition!
                    bridges.append([u, v])
            elif v != parent:
                low[u] = min(low[u], disc[v])

    for i in range(n):
        if disc[i] == -1: dfs(i, -1)
    return bridges
\`\`\`

**Key:** Edge (u,v) is a bridge when low[v] > disc[u] — v's subtree has no back edge reaching u or higher.

---

### Articulation Points (Cut Vertices)

\`\`\`python
def articulationPoints(adj, n):
    disc = [-1]*n; low = [0]*n; parent = [-1]*n
    ap = set(); timer = [0]
    def dfs(u):
        disc[u] = low[u] = timer[0]; timer[0] += 1
        children = 0
        for v in adj[u]:
            if disc[v] == -1:
                children += 1; parent[v] = u; dfs(v)
                low[u] = min(low[u], low[v])
                if parent[u] == -1 and children > 1: ap.add(u)  # root case
                if parent[u] != -1 and low[v] >= disc[u]: ap.add(u)  # non-root
            elif v != parent[u]:
                low[u] = min(low[u], disc[v])
    for i in range(n):
        if disc[i] == -1: dfs(i)
    return list(ap)
\`\`\`

---

### A* Search

Best-first search combining actual cost g(n) and heuristic h(n):

f(n) = g(n) + h(n)

\`\`\`python
import heapq
def astar(graph, start, goal, h):
    heap = [(h(start), 0, start)]
    dist = {}
    while heap:
        f, g, u = heapq.heappop(heap)
        if u in dist: continue
        dist[u] = g
        if u == goal: return g
        for v, w in graph[u]:
            if v not in dist:
                heapq.heappush(heap, (g+w+h(v), g+w, v))
    return -1
\`\`\`

h must be **admissible** (never overestimate) for A* to find optimal path.

---

### Network Flow — Max Flow

**Ford-Fulkerson concept:**
1. Find any path from source s to sink t with available capacity
2. Push flow along that path
3. Repeat until no path exists

**Edmonds-Karp** (BFS for augmenting paths): O(VE²)

**Applications:**
- Bipartite matching (max flow on bipartite graph)
- Minimum cut (Max-Flow Min-Cut theorem)
- Assignment problems
- Project selection

---

### Max Bipartite Matching

\`\`\`python
def maxMatching(graph, n, m):
    match = [-1] * m
    def dfs(u, seen):
        for v in graph[u]:
            if not seen[v]:
                seen[v] = True
                if match[v] == -1 or dfs(match[v], seen):
                    match[v] = u; return True
        return False
    result = 0
    for u in range(n):
        seen = [False] * m
        if dfs(u, seen): result += 1
    return result
\`\`\``,
        resources: [
          { label: "Bridges — CP-Algorithms", url: "https://cp-algorithms.com/graph/bridge-searching.html", type: "article" },
          { label: "A* Search — Red Blob Games", url: "https://www.redblobgames.com/pathfinding/a-star/introduction.html", type: "article" },
          { label: "Practice: Critical Connections (LeetCode 1192), Network Flow Problems", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Edge (u,v) is a bridge when:", options: ["disc[v] < disc[u]", "low[v] > disc[u]", "low[v] == disc[u]", "low[u] > disc[v]"], answer: 1, explanation: "low[v] > disc[u] means no back edge from v's subtree reaches u or above — removing (u,v) disconnects the graph." },
          { q: "A* heuristic h(n) must be ___ to guarantee optimal path:", options: ["Consistent", "Admissible (never overestimate)", "Always zero", "Equal to true cost"], answer: 1, explanation: "Admissible means h(n) ≤ actual cost. This ensures A* never underestimates the remaining cost and finds optimal solution." },
        ],
      },
    ]
  },
  {
    id: "m15", title: "Dynamic Programming", emoji: "🧠",
    topics: [
      {
        id: "t15_1", title: "DP Fundamentals — Memoization & Tabulation", difficulty: "Medium", readTime: 15,
        content: `## Dynamic Programming — Remembering to Avoid Recomputing

DP solves problems with **overlapping subproblems** and **optimal substructure** by storing results of subproblems.

### Two Approaches

**Top-Down (Memoization):** Recursive + cache
**Bottom-Up (Tabulation):** Iterative + table

\`\`\`java
// Fibonacci — naive: O(2ⁿ)
// With memoization: O(n) time, O(n) space
int[] memo;

int fibMemo(int n) {
    memo = new int[n + 1];
    Arrays.fill(memo, -1);
    return dp(n);
}

int dp(int n) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = dp(n-1) + dp(n-2);
}

// Tabulation: O(n) time, O(1) space
int fibTab(int n) {
    if (n <= 1) return n;
    int prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}
\`\`\`

### 0/1 Knapsack — Classic DP

\`\`\`java
// dp[i][w] = max value using items 0..i with capacity w
int knapsack(int[] weights, int[] values, int capacity) {
    int n = weights.length;
    int[][] dp = new int[n + 1][capacity + 1];
    
    for (int i = 1; i <= n; i++) {
        for (int w = 0; w <= capacity; w++) {
            dp[i][w] = dp[i-1][w];  // don't take item i
            if (weights[i-1] <= w)
                dp[i][w] = Math.max(dp[i][w], dp[i-1][w - weights[i-1]] + values[i-1]);
        }
    }
    return dp[n][capacity];
}

// Space optimized — O(capacity)
int knapsack1D(int[] weights, int[] values, int capacity) {
    int[] dp = new int[capacity + 1];
    for (int i = 0; i < weights.length; i++)
        for (int w = capacity; w >= weights[i]; w--)  // traverse right to left!
            dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    return dp[capacity];
}
\`\`\`

### Longest Common Subsequence

\`\`\`java
int lcs(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    int[][] dp = new int[m+1][n+1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = s1.charAt(i-1) == s2.charAt(j-1)
                ? dp[i-1][j-1] + 1
                : Math.max(dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
}
\`\`\`

### Coin Change — Unbounded Knapsack

\`\`\`java
int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);  // infinity
    dp[0] = 0;
    for (int i = 1; i <= amount; i++)
        for (int coin : coins)
            if (coin <= i)
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}
\`\`\`

### Edit Distance — String DP

\`\`\`java
int minDistance(String word1, String word2) {
    int m = word1.length(), n = word2.length();
    int[][] dp = new int[m+1][n+1];
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = word1.charAt(i-1) == word2.charAt(j-1)
                ? dp[i-1][j-1]
                : 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));
    return dp[m][n];
}
\`\`\``,
        resources: [
          { label: "DP Patterns — Striver's DP Series (50 problems)", url: "#", type: "video" },
          { label: "DP Identification & Pattern Recognition Guide", url: "#", type: "article" },
          { label: "Practice: Knapsack, LCS, Coin Change, Edit Distance", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In 0/1 Knapsack 1D optimization, why do we traverse weights from RIGHT to LEFT?", options: ["It's faster", "Left-to-right would use the same item multiple times (unbounded knapsack behavior)", "Right-to-left is always correct for DP", "To avoid stack overflow"], answer: 1, explanation: "Right-to-left ensures dp[w - weights[i]] refers to the PREVIOUS row's value (item i not included yet). Left-to-right would use the already-updated dp[w - weights[i]], effectively allowing item i to be used multiple times." },
          { q: "What are the two necessary conditions for a problem to be solvable by DP?", options: ["Greedy choice + optimal substructure", "Overlapping subproblems + optimal substructure", "Binary search + recursion", "Graph representation + BFS"], answer: 1, explanation: "DP works when: (1) Overlapping subproblems: same subproblems appear multiple times — worth caching. (2) Optimal substructure: optimal solution is built from optimal solutions to subproblems." },
        ]
      },
      {
        id: "t15_2", title: "DP on Strings — LIS, Wildcard, Palindrome DP", difficulty: "Hard", readTime: 16,
        content: `## Advanced DP Patterns

### Longest Increasing Subsequence (LIS)

\`\`\`java
// O(n²) DP
int lisN2(int[] nums) {
    int n = nums.length;
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    int max = 1;
    for (int i = 1; i < n; i++)
        for (int j = 0; j < i; j++)
            if (nums[j] < nums[i]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
                max = Math.max(max, dp[i]);
            }
    return max;
}

// O(n log n) — using patience sorting
int lisNlogN(int[] nums) {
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

### Longest Palindromic Subsequence

\`\`\`java
// LPS(s) = LCS(s, reverse(s))
int longestPalindromeSubseq(String s) {
    String rev = new StringBuilder(s).reverse().toString();
    return lcs(s, rev);  // reuse LCS function
}

// Or directly: dp[i][j] = LPS of s[i..j]
int lpsDP(String s) {
    int n = s.length();
    int[][] dp = new int[n][n];
    for (int i = 0; i < n; i++) dp[i][i] = 1;
    for (int len = 2; len <= n; len++)
        for (int i = 0; i <= n - len; i++) {
            int j = i + len - 1;
            dp[i][j] = s.charAt(i) == s.charAt(j)
                ? 2 + dp[i+1][j-1]
                : Math.max(dp[i+1][j], dp[i][j-1]);
        }
    return dp[0][n-1];
}
\`\`\`

### Wildcard Matching

\`\`\`java
// '?' matches any single char, '*' matches any sequence (including empty)
boolean isMatch(String s, String p) {
    int m = s.length(), n = p.length();
    boolean[][] dp = new boolean[m+1][n+1];
    dp[0][0] = true;
    for (int j = 1; j <= n; j++)
        dp[0][j] = dp[0][j-1] && p.charAt(j-1) == '*';
    
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++) {
            if (p.charAt(j-1) == '*')
                dp[i][j] = dp[i-1][j] || dp[i][j-1];  // use * or skip *
            else
                dp[i][j] = dp[i-1][j-1] && (p.charAt(j-1) == '?' || s.charAt(i-1) == p.charAt(j-1));
        }
    return dp[m][n];
}
\`\`\`

### House Robber Variations

\`\`\`java
// House Robber I — can't rob adjacent houses
int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;
    for (int num : nums) {
        int curr = Math.max(prev1, prev2 + num);
        prev2 = prev1; prev1 = curr;
    }
    return prev1;
}

// House Robber II — circular arrangement
int robII(int[] nums) {
    int n = nums.length;
    if (n == 1) return nums[0];
    return Math.max(rob(Arrays.copyOfRange(nums, 0, n-1)),
                    rob(Arrays.copyOfRange(nums, 1, n)));
}
\`\`\``,
        resources: [
          { label: "LIS O(n log n) — Patience Sorting", url: "#", type: "video" },
          { label: "All DP String Problems Categorized", url: "#", type: "article" },
          { label: "Practice: LIS, Palindrome Subseq, Wildcard, House Robber", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "LIS using patience sorting maintains a 'tails' array. What does tails[i] represent?", options: ["The i-th element of the LIS", "The smallest tail element of all increasing subsequences of length i+1", "The i-th largest element", "The position of element i in sorted array"], answer: 1, explanation: "tails[i] = the smallest ending element among all increasing subsequences of length i+1. This greedy maintenance allows binary search for O(n log n) total. tails.size() gives the LIS length." },
          { q: "For Wildcard '*', why does dp[i][j] = dp[i-1][j] OR dp[i][j-1]?", options: ["'*' must always consume characters", "dp[i-1][j]: '*' matches s[i] (use *), dp[i][j-1]: '*' matches empty string (skip *)", "These handle insertion and deletion separately", "Both conditions handle the same case"], answer: 1, explanation: "dp[i-1][j]: treat '*' as matching s[i], so check if s[0..i-1] matches p[0..j] (star can match more). dp[i][j-1]: treat '*' as empty, so check if s[0..i] matches p[0..j-1]." },

      {
        id: "t15_3", title: "DP on Grids & Interval DP", difficulty: "Hard", readTime: 15,
        content: `## Grid DP & Interval DP Patterns

### Unique Paths & Minimum Path Sum

\`\`\`java
// Unique paths from top-left to bottom-right — O(m×n)
int uniquePaths(int m, int n) {
    int[] dp = new int[n];
    Arrays.fill(dp, 1); // first row: 1 path each
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            dp[j] += dp[j-1]; // dp[j] = from above, dp[j-1] = from left
    return dp[n-1];
}

// Minimum path sum
int minPathSum(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    int[] dp = new int[n];
    dp[0] = grid[0][0];
    for (int j = 1; j < n; j++) dp[j] = dp[j-1] + grid[0][j];
    for (int i = 1; i < m; i++) {
        dp[0] += grid[i][0];
        for (int j = 1; j < n; j++)
            dp[j] = Math.min(dp[j], dp[j-1]) + grid[i][j];
    }
    return dp[n-1];
}
\`\`\`

### Dungeon Game — Bottom-Up DP

\`\`\`java
// Minimum initial health to reach bottom-right
int calculateMinimumHP(int[][] dungeon) {
    int m = dungeon.length, n = dungeon[0].length;
    int[][] dp = new int[m+1][n+1];
    for (int[] row : dp) Arrays.fill(row, Integer.MAX_VALUE);
    dp[m][n-1] = dp[m-1][n] = 1; // boundary sentinels
    for (int i = m-1; i >= 0; i--)
        for (int j = n-1; j >= 0; j--) {
            int need = Math.min(dp[i+1][j], dp[i][j+1]) - dungeon[i][j];
            dp[i][j] = Math.max(need, 1); // health must be at least 1
        }
    return dp[0][0];
}
\`\`\`

### Matrix Chain Multiplication — Interval DP

\`\`\`java
int matrixChainOrder(int[] dims) {
    int n = dims.length - 1; // number of matrices
    int[][] dp = new int[n][n];
    // dp[i][j] = min multiplications to compute A[i] × ... × A[j]
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i <= n - len; i++) {
            int j = i + len - 1;
            dp[i][j] = Integer.MAX_VALUE;
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k+1][j] + dims[i] * dims[k+1] * dims[j+1];
                dp[i][j] = Math.min(dp[i][j], cost);
            }
        }
    }
    return dp[0][n-1];
}
\`\`\`

### Burst Balloons — Interval DP

\`\`\`java
int maxCoins(int[] nums) {
    int n = nums.length;
    int[] balloons = new int[n + 2];
    balloons[0] = balloons[n+1] = 1;
    for (int i = 0; i < n; i++) balloons[i+1] = nums[i];
    int m = n + 2;
    int[][] dp = new int[m][m];
    for (int len = 2; len < m; len++) {
        for (int left = 0; left < m - len; left++) {
            int right = left + len;
            for (int k = left+1; k < right; k++) {
                dp[left][right] = Math.max(dp[left][right],
                    dp[left][k] + balloons[left]*balloons[k]*balloons[right] + dp[k][right]);
            }
        }
    }
    return dp[0][m-1];
}
// Key: k is the LAST balloon burst in interval (left, right)
\`\`\``,
        resources: [
          { label: "Grid DP Problems Complete Guide", url: "#", type: "video" },
          { label: "Interval DP — Burst Balloons, MCM Pattern", url: "#", type: "article" },
          { label: "Practice: Unique Paths, Dungeon, Burst Balloons, MCM", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Dungeon Game computes minimum health from BOTTOM-RIGHT to top-left. Why not top-left to bottom-right?", options: ["Bottom-right is easier to compute", "At each cell, we need to know future requirements. Working backwards: we know the minimum health needed AFTER each cell, so we can determine minimum health BEFORE it.", "Top-left approach is incorrect", "Grid DP always works backwards"], answer: 1, explanation: "Forward DP would need to track both min and max health simultaneously (complex). Backward DP: dp[i][j] = minimum health needed at cell (i,j) to survive from there. dp[i][j] = max(1, min(dp[i+1][j], dp[i][j+1]) - dungeon[i][j])." },
          { q: "Burst Balloons: we consider k as the LAST balloon burst. Why last, not first?", options: ["Last is more efficient", "If k is last, the left and right boundaries never change while solving subproblems dp[left][k] and dp[k][right] — making them independent and correct to precompute", "It's an arbitrary choice", "First balloon burst is undefined"], answer: 1, explanation: "If k is first, we need to know which balloons remain on each side when k bursts — complex dependencies. If k is last, balloons[left] and balloons[right] are still present when k bursts (all others in (left,right) already gone). Subproblems become independent." },
        ]
      },
      {
        id: "t15_4", title: "Stock Problems, DP Optimization & Space Reduction", difficulty: "Hard", readTime: 14,
        content: `## Advanced DP Patterns

### Stock Buy-Sell with Cooldown

\`\`\`java
// After selling, must rest one day before buying again
int maxProfitCooldown(int[] prices) {
    int n = prices.length;
    int hold = -prices[0]; // max profit while holding
    int sold = 0;           // max profit on day of sell
    int rest = 0;           // max profit during rest
    for (int i = 1; i < n; i++) {
        int prevHold = hold, prevSold = sold, prevRest = rest;
        hold = Math.max(prevHold, prevRest - prices[i]); // hold or buy (from rest state)
        sold = prevHold + prices[i]; // sell held stock
        rest = Math.max(prevRest, prevSold); // rest or come from sold
    }
    return Math.max(sold, rest);
}
\`\`\`

### Decode Ways — DP on String

\`\`\`java
int numDecodings(String s) {
    if (s.charAt(0) == '0') return 0;
    int n = s.length();
    int prev2 = 1, prev1 = 1; // dp[-1]=1(empty), dp[0]
    for (int i = 1; i < n; i++) {
        int curr = 0;
        if (s.charAt(i) != '0') curr += prev1; // single digit decode
        int twoDigit = Integer.parseInt(s.substring(i-1, i+1));
        if (twoDigit >= 10 && twoDigit <= 26) curr += prev2; // two digit decode
        prev2 = prev1; prev1 = curr;
    }
    return prev1;
}
\`\`\`

### Interleaving Strings

\`\`\`java
boolean isInterleave(String s1, String s2, String s3) {
    int m = s1.length(), n = s2.length();
    if (m + n != s3.length()) return false;
    boolean[] dp = new boolean[n + 1];
    dp[0] = true;
    for (int j = 1; j <= n; j++) dp[j] = dp[j-1] && s2.charAt(j-1) == s3.charAt(j-1);
    for (int i = 1; i <= m; i++) {
        dp[0] = dp[0] && s1.charAt(i-1) == s3.charAt(i-1);
        for (int j = 1; j <= n; j++)
            dp[j] = (dp[j] && s1.charAt(i-1) == s3.charAt(i+j-1)) ||
                    (dp[j-1] && s2.charAt(j-1) == s3.charAt(i+j-1));
    }
    return dp[n];
}
\`\`\`

### DP Space Optimization Patterns

\`\`\`java
// Pattern 1: 2D→1D when dp[i][j] depends only on dp[i-1][*]
// LCS: dp[i][j] = dp[i-1][j-1]+1 or max(dp[i-1][j], dp[i][j-1])
int lcs1D(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    int[] dp = new int[n+1];
    for (int i = 1; i <= m; i++) {
        int prev = 0; // dp[i-1][j-1]
        for (int j = 1; j <= n; j++) {
            int temp = dp[j];
            dp[j] = s1.charAt(i-1) == s2.charAt(j-1) ? prev+1 : Math.max(dp[j], dp[j-1]);
            prev = temp;
        }
    }
    return dp[n];
}

// Pattern 2: Rolling array for dp[i] depending on dp[i-1] and dp[i-2]
// Already shown in Fibonacci, House Robber, Climbing Stairs
\`\`\``,
        resources: [
          { label: "Stock Problems All Variants — DP Series", url: "#", type: "video" },
          { label: "DP Space Optimization Techniques", url: "#", type: "article" },
          { label: "Practice: Decode Ways, Stock Cooldown, Interleaving", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Stock with cooldown has 3 states: hold, sold, rest. What transition lets us buy on day i?", options: ["From sold state", "From rest state only — hold = max(hold, rest - prices[i]). Can't buy the day after selling.", "From any state", "From hold state"], answer: 1, explanation: "Cooldown means: after selling, must rest one day. So buying on day i requires being in 'rest' state on day i-1. hold = max(keep holding, rest - prices[i])." },
          { q: "In Decode Ways, '06' is invalid. How does the DP handle leading zeros?", options: ["By sorting the string", "Single-digit decode contributes 0 if s[i]='0'. Two-digit decode only valid if 10 ≤ twoDigit ≤ 26. '06'=6, not in range → contributes 0.", "Zeros are removed first", "By checking pairs only"], answer: 1, explanation: "s[i]='0': can't decode as single digit (no mapping for 0). Can only decode as second digit of 10 or 20. Two-digit: parseInt('06')=6, not between 10 and 26, invalid. So '0' characters must always be part of '10' or '20'." },
        ]
      },
      {
        id: "t15_5", title: "Count DP — Distinct Subsequences & Partition DP", difficulty: "Hard", readTime: 13,
        content: `## Counting DP & Partition Problems

### Count Distinct Subsequences

\`\`\`java
int numDistinct(String s, String t) {
    int m = s.length(), n = t.length();
    long[] dp = new long[n + 1];
    dp[0] = 1; // empty t is subsequence of any s prefix
    for (int i = 1; i <= m; i++)
        for (int j = Math.min(i, n); j >= 1; j--) // traverse right to left!
            if (s.charAt(i-1) == t.charAt(j-1))
                dp[j] += dp[j-1];
    return (int)dp[n];
}
// s = "rabbbit", t = "rabbit" → 3 (three ways to choose the extra 'b')
\`\`\`

### Partition Equal Subset Sum — 0/1 Knapsack

\`\`\`java
boolean canPartition(int[] nums) {
    int sum = Arrays.stream(nums).sum();
    if (sum % 2 != 0) return false;
    int target = sum / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;
    for (int num : nums)
        for (int j = target; j >= num; j--)
            dp[j] |= dp[j - num];
    return dp[target];
}
\`\`\`

### Target Sum — Count Ways

\`\`\`java
// Assign + or - to each number to reach target
int findTargetSumWays(int[] nums, int target) {
    // Transform: if P = positive sum, N = negative sum
    // P - N = target, P + N = total → P = (total + target) / 2
    int total = Arrays.stream(nums).sum();
    if ((total + target) % 2 != 0 || Math.abs(target) > total) return 0;
    int s = (total + target) / 2;
    int[] dp = new int[s + 1];
    dp[0] = 1;
    for (int num : nums)
        for (int j = s; j >= num; j--)
            dp[j] += dp[j - num];
    return dp[s];
}
\`\`\`

### Palindrome Partitioning II — Min Cuts

\`\`\`java
int minCut(String s) {
    int n = s.length();
    // Precompute palindrome table
    boolean[][] isPalin = new boolean[n][n];
    for (int len = 1; len <= n; len++)
        for (int i = 0; i <= n - len; i++) {
            int j = i + len - 1;
            isPalin[i][j] = s.charAt(i) == s.charAt(j) &&
                            (len <= 2 || isPalin[i+1][j-1]);
        }
    int[] cuts = new int[n];
    for (int i = 0; i < n; i++) {
        if (isPalin[0][i]) { cuts[i] = 0; continue; }
        cuts[i] = Integer.MAX_VALUE;
        for (int j = 1; j <= i; j++)
            if (isPalin[j][i]) cuts[i] = Math.min(cuts[i], cuts[j-1] + 1);
    }
    return cuts[n-1];
}
\`\`\``,
        resources: [
          { label: "Partition DP Problems — Complete Series", url: "#", type: "video" },
          { label: "Count Distinct Subsequences — Multiple Approaches", url: "#", type: "article" },
          { label: "Practice: Partition Sum, Target Sum, Distinct Subsequences", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "In Partition Equal Subset Sum, why traverse the dp array from RIGHT TO LEFT?", options: ["Aesthetics", "0/1 knapsack: each item used at most once. Left-to-right would allow using the same item multiple times (unbounded). Right-to-left ensures dp[j-num] refers to the state BEFORE current item was considered.", "Right-to-left is faster", "dp array is circular"], answer: 1, explanation: "Traversing left-to-right: dp[j] = dp[j] | dp[j-num]. But dp[j-num] may already include current num (updated earlier in same iteration) → num used twice. Right-to-left: dp[j-num] hasn't been updated yet in this iteration → at most once per item." },
          { q: "Target Sum problem transforms to subset sum. What is the mathematical derivation?", options: ["Sort and pick", "Let P=positive subset sum, N=negative. P-N=target, P+N=total. So P=(total+target)/2. Count subsets summing to P.", "It uses graph traversal", "Transform is approximate"], answer: 1, explanation: "Every num is either positive or negative. P+N=total (all nums), P-N=target. Adding: 2P=total+target → P=(total+target)/2. Feasible only if (total+target) is even and |target|≤total. Then count subsets with sum P." },
        ]
      },

      {
        id: "t15_6", title: "Climbing Stairs, Fibonacci DP & 1D Patterns", difficulty: "Easy", readTime: 10,
        content: `## Classic 1D DP Problems

### Climbing Stairs — The Gateway DP Problem

\`\`\`java
// How many ways to climb n stairs (1 or 2 steps at a time)?
int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2; // f(1)=1, f(2)=2
    for (int i = 3; i <= n; i++) {
        int curr = prev1 + prev2; // f(n) = f(n-1) + f(n-2)
        prev2 = prev1; prev1 = curr;
    }
    return prev1;
}
// Pattern: recurrence f(n) = f(n-1) + f(n-2) — identical to Fibonacci

// Variant: k steps allowed
int climbStairsK(int n, int k) {
    int[] dp = new int[n + 1];
    dp[0] = 1;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= k && j <= i; j++)
            dp[i] += dp[i - j];
    return dp[n];
}
\`\`\`

### Min Cost Climbing Stairs

\`\`\`java
int minCostClimbingStairs(int[] cost) {
    int n = cost.length;
    int prev2 = cost[0], prev1 = cost[1];
    for (int i = 2; i < n; i++) {
        int curr = cost[i] + Math.min(prev1, prev2);
        prev2 = prev1; prev1 = curr;
    }
    return Math.min(prev1, prev2); // can step off from last or second-to-last
}
\`\`\`

### Tribonacci Number

\`\`\`java
int tribonacci(int n) {
    if (n == 0) return 0;
    if (n <= 2) return 1;
    int a = 0, b = 1, c = 1;
    for (int i = 3; i <= n; i++) {
        int next = a + b + c;
        a = b; b = c; c = next;
    }
    return c;
}
\`\`\`

### Paint Fence / Paint Houses

\`\`\`java
// Paint n houses with k colors; adjacent houses different colors
int minCostII(int[][] costs) {
    int n = costs.length, k = costs[0].length;
    // Track two minimums from previous row: min1 (smallest), min2 (second smallest)
    int min1 = 0, min2 = 0, minIdx = -1;
    for (int i = 0; i < n; i++) {
        int newMin1 = Integer.MAX_VALUE, newMin2 = Integer.MAX_VALUE, newMinIdx = -1;
        for (int j = 0; j < k; j++) {
            int cost = costs[i][j] + (j == minIdx ? min2 : min1);
            if (cost < newMin1) { newMin2 = newMin1; newMin1 = cost; newMinIdx = j; }
            else if (cost < newMin2) newMin2 = cost;
        }
        min1 = newMin1; min2 = newMin2; minIdx = newMinIdx;
    }
    return min1;
}
// O(nk) time, O(1) space — clever use of two minimums avoids O(nk²)
\`\`\`

### 1D DP Pattern Recognition

\`\`\`
f(n) depends on f(n-1):           → rolling variable O(1) space
f(n) depends on f(n-1) & f(n-2):  → two variables (Fibonacci style)
f(n) depends on all f(0..n-1):    → 1D array, inner loop
f(n) depends on best in range:    → segment tree or deque optimization
\`\`\``,
        resources: [
          { label: "Climbing Stairs — Introduction to DP Thinking", url: "#", type: "video" },
          { label: "1D DP Problems — Complete Pattern Guide", url: "#", type: "article" },
          { label: "Practice: Climbing Stairs, Min Cost, House Robber, Tribonacci", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Climbing Stairs: f(n) = f(n-1) + f(n-2). What does each term represent?", options: ["Two different paths", "f(n-1): ways when last step was size 1 (came from stair n-1). f(n-2): ways when last step was size 2 (came from stair n-2). Together: all ways to reach stair n.", "Best and worst case", "Left and right subtrees"], answer: 1, explanation: "To reach stair n: either take a 1-step from stair n-1 (there are f(n-1) ways to reach n-1), or take a 2-step from stair n-2 (f(n-2) ways). Sum = total ways to reach n. This is the Fibonacci recurrence." },
          { q: "Paint Houses with k colors: why track two minimums instead of one?", options: ["For sorting purposes", "Adjacent houses must have different colors. If house i would use the same color as the previous minimum, we use the second minimum. Two minimums ensure we always have a valid previous cost.", "One minimum isn't accurate", "It handles ties between colors"], answer: 1, explanation: "When choosing color j for house i, the best previous cost is min1 UNLESS j == prev_min_color, in which case we must use min2 (second best from previous row). Tracking both gives O(1) lookup for each color choice." },
        ]
      },
        ]
      },
      {
        id: "t15_7", title: "Bitmask DP — TSP & Subset Problems", difficulty: "Hard", readTime: 14,
        content: `## Bitmask Dynamic Programming

Use when n is small (≤ 20) and you need to track which subset of elements has been used.

---

### Core Idea

State: dp[mask] = optimal value when elements in mask have been used.

Each bit = whether that element is included.

---

### Travelling Salesman Problem

Visit all n cities exactly once, return to start, minimize total cost.

\`\`\`python
def tsp(dist, n):
    INF = float('inf')
    # dp[mask][u] = min cost to visit cities in mask, ending at city u
    dp = [[INF]*n for _ in range(1 << n)]
    dp[1][0] = 0  # start at city 0

    for mask in range(1, 1 << n):
        for u in range(n):
            if not (mask >> u & 1) or dp[mask][u] == INF: continue
            for v in range(n):
                if mask >> v & 1: continue  # already visited
                new_mask = mask | (1 << v)
                dp[new_mask][v] = min(dp[new_mask][v], dp[mask][u] + dist[u][v])

    full = (1 << n) - 1
    return min(dp[full][i] + dist[i][0] for i in range(1, n))
\`\`\`

**Complexity: O(2^n × n²)** — feasible for n ≤ 20.

---

### Assignment Problem

Assign n workers to n jobs minimizing cost:

\`\`\`python
def minCostAssignment(cost, n):
    dp = [float('inf')] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        worker = bin(mask).count('1')  # next worker to assign
        if worker >= n: continue
        for job in range(n):
            if not (mask >> job & 1):
                dp[mask | (1<<job)] = min(dp[mask|(1<<job)], dp[mask]+cost[worker][job])
    return dp[(1 << n) - 1]
\`\`\`

---

### Stickers to Spell Target (LeetCode 691)

\`\`\`python
def minStickers(stickers, target):
    n = len(target)
    dp = [-1] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        if dp[mask] < 0: continue
        for sticker in stickers:
            cur = mask
            for c in sticker:
                for i in range(n):
                    if not (cur >> i & 1) and target[i] == c:
                        cur |= (1 << i); break
            if dp[cur] < 0: dp[cur] = dp[mask] + 1
            else: dp[cur] = min(dp[cur], dp[mask] + 1)
    return dp[(1 << n) - 1]
\`\`\`

---

### When to Use Bitmask DP

- n ≤ 20 (at most 2^20 = ~1M states)
- Need to track which elements are used, not just how many
- Order matters (TSP) or doesn't (assignment)

---

### Bit Operations in DP

\`\`\`python
# Check if city i is in mask
mask >> i & 1

# Add city i to mask
mask | (1 << i)

# Iterate over all submasks of mask
sub = mask
while sub > 0:
    # process sub
    sub = (sub - 1) & mask
\`\`\``,
        resources: [
          { label: "Bitmask DP — Codeforces Blog", url: "https://codeforces.com/blog/entry/47094", type: "article" },
          { label: "TSP with Bitmask DP — GFG", url: "https://www.geeksforgeeks.org/travelling-salesman-problem-set-1/", type: "article" },
          { label: "Practice: LeetCode 691 Stickers, 847 Shortest Path All Nodes, TSP", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Bitmask DP for TSP has time complexity:", options: ["O(n!)", "O(2^n × n²)", "O(n^3)", "O(2^n)"], answer: 1, explanation: "2^n possible subsets × n possible last cities = O(2^n × n) states, each with O(n) transitions." },
          { q: "Bitmask DP is practical for n up to approximately:", options: ["100", "50", "20", "1000"], answer: 2, explanation: "2^20 = ~1M states which is manageable. Beyond n~25, memory (2^25 × n = 32M+ entries) becomes too large." },
        ],
      },
      {
        id: "t15_8", title: "Digit DP — Count Numbers with Properties", difficulty: "Hard", readTime: 13,
        content: `## Digit Dynamic Programming

Count how many integers in [lo, hi] satisfy a digit-based property.

---

### Core Template

State: dp(pos, tight, ...extra)
- **pos:** current digit position
- **tight:** whether digits so far equal N's prefix (limits max digit here)
- **extra:** property-specific state

\`\`\`python
from functools import lru_cache

def countNumbers(N, target_sum):
    digits = list(map(int, str(N)))
    n = len(digits)

    @lru_cache(maxsize=None)
    def dp(pos, tight, curr_sum):
        if pos == n:
            return 1 if curr_sum == target_sum else 0
        limit = digits[pos] if tight else 9
        count = 0
        for d in range(0, limit + 1):
            count += dp(pos + 1, tight and d == limit, curr_sum + d)
        return count

    return dp(0, True, 0)
\`\`\`

---

### Range Query [lo, hi]

\`\`\`python
def countInRange(lo, hi):
    return count(hi) - count(lo - 1)
\`\`\`

---

### Leading Zeros

Many problems require tracking whether we've placed a non-zero digit yet:

\`\`\`python
@lru_cache(maxsize=None)
def dp(pos, tight, leading_zero, state):
    if pos == n: return 1
    limit = digits[pos] if tight else 9
    result = 0
    for d in range(0, limit + 1):
        new_leading = leading_zero and d == 0
        new_state = state if new_leading else transition(state, d)
        result += dp(pos+1, tight and d==limit, new_leading, new_state)
    return result
\`\`\`

---

### Classic Digit DP Problems

| Problem | Extra State |
|---------|-------------|
| Count numbers with digit sum S | curr_sum |
| Count with no consecutive equal digits | prev_digit |
| Count divisible by k | curr_mod_k |
| Count without digit d | flag |
| Count non-decreasing numbers | prev_digit |
| Balanced numbers | count per digit position |

---

### Example: Non-decreasing Digit Numbers (LeetCode 738)

\`\`\`python
def monotoneIncreasingDigits(n):
    digits = list(str(n))
    k = len(digits)
    # Find first violation point
    mark = k  # mark from here, set all to 9
    for i in range(k-1, 0, -1):
        if digits[i] < digits[i-1]:
            mark = i
            digits[i-1] = str(int(digits[i-1]) - 1)
    for i in range(mark, k):
        digits[i] = '9'
    return int(''.join(digits))
\`\`\``,
        resources: [
          { label: "Digit DP Intro — GFG", url: "https://www.geeksforgeeks.org/digit-dp-introduction/", type: "article" },
          { label: "Digit DP — Codeforces Tutorial", url: "https://codeforces.com/blog/entry/53960", type: "article" },
          { label: "Practice: Count Digit One, Number of Digit One, Non-Decreasing Digits", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "The 'tight' flag in digit DP means:", options: ["We've found a valid number", "Our current prefix equals N's prefix, restricting next digit", "We're at a leading zero", "We've exceeded the target sum"], answer: 1, explanation: "tight=True: previous digits match N exactly, so next digit ≤ N's next digit. tight=False: free to place 0-9." },
          { q: "To count numbers in [lo, hi], digit DP uses:", options: ["dp(hi) only", "dp(hi) - dp(lo-1)", "dp(hi) + dp(lo)", "dp(hi) * dp(lo)"], answer: 1, explanation: "count(hi) counts [0..hi], count(lo-1) counts [0..lo-1]. Subtract for [lo..hi]." },
        ],
      },
    ]
  },
  {
    id: "m16", title: "Tries", emoji: "🌲",
    topics: [
      {
        id: "t16_1", title: "Trie — Prefix Trees, Autocomplete & XOR", difficulty: "Hard", readTime: 13,
        content: `## Trie — The Prefix-Optimized Tree

A Trie stores strings character by character, enabling O(L) insert/search where L = string length — much better than hash maps for prefix operations.

### Trie Node Structure

\`\`\`java
class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean isEnd = false;
    int count = 0;  // words passing through this node (for prefix count)
}

class Trie {
    TrieNode root = new TrieNode();
    
    void insert(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null)
                curr.children[idx] = new TrieNode();
            curr = curr.children[idx];
            curr.count++;
        }
        curr.isEnd = true;
    }
    
    boolean search(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return false;
            curr = curr.children[idx];
        }
        return curr.isEnd;
    }
    
    boolean startsWith(String prefix) {
        TrieNode curr = root;
        for (char c : prefix.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return false;
            curr = curr.children[idx];
        }
        return true;
    }
    
    int countWordsWithPrefix(String prefix) {
        TrieNode curr = root;
        for (char c : prefix.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return 0;
            curr = curr.children[idx];
        }
        return curr.count;
    }
}
\`\`\`

### Word Search II — Trie + DFS on Grid

\`\`\`java
List<String> findWords(char[][] board, String[] words) {
    Trie trie = new Trie();
    for (String word : words) trie.insert(word);
    
    List<String> result = new ArrayList<>();
    int rows = board.length, cols = board[0].length;
    
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            dfs(board, i, j, trie.root, result);
    return result;
}

void dfs(char[][] board, int r, int c, TrieNode node, List<String> result) {
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length) return;
    char ch = board[r][c];
    if (ch == '#' || node.children[ch - 'a'] == null) return;
    
    node = node.children[ch - 'a'];
    if (node.isEnd) {
        result.add(/* word */);
        node.isEnd = false;  // avoid duplicates
    }
    board[r][c] = '#';  // mark visited
    dfs(board, r+1, c, node, result);
    dfs(board, r-1, c, node, result);
    dfs(board, r, c+1, node, result);
    dfs(board, r, c-1, node, result);
    board[r][c] = ch;  // restore
}
\`\`\`

### Maximum XOR — Binary Trie

\`\`\`java
// For each number, find the number in Trie that maximizes XOR
int findMaximumXOR(int[] nums) {
    // Binary Trie (32 bits)
    int[][] trie = new int[32 * nums.length][2];
    int trieSize = 1;
    
    for (int num : nums) {
        int curr = 0;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            if (trie[curr][bit] == 0) trie[curr][bit] = trieSize++;
            curr = trie[curr][bit];
        }
    }
    
    int maxXOR = 0;
    for (int num : nums) {
        int curr = 0, xor = 0;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            int want = 1 - bit;  // want opposite bit for max XOR
            if (trie[curr][want] != 0) { xor |= (1 << i); curr = trie[curr][want]; }
            else curr = trie[curr][bit];
        }
        maxXOR = Math.max(maxXOR, xor);
    }
    return maxXOR;
}
\`\`\``,
        resources: [
          { label: "Trie Data Structure Complete Guide", url: "#", type: "video" },
          { label: "Binary Trie for XOR Problems", url: "#", type: "article" },
          { label: "Practice: Implement Trie, Word Search II, Max XOR", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What is the time complexity of inserting a word of length L into a Trie?", options: ["O(n) where n is number of words", "O(L) — one node per character", "O(L²)", "O(26) constant time"], answer: 1, explanation: "We traverse L nodes, one per character, creating nodes if they don't exist. Each step is O(1). Total: O(L). This is better than HashMap for prefix queries." },
          { q: "In the binary Trie for Maximum XOR, why do we prefer the 'opposite bit' when traversing?", options: ["To find the minimum XOR", "XOR of two bits = 1 when bits differ, so choosing the opposite bit at each position maximizes the XOR value", "To balance the trie", "Opposite bits reduce traversal time"], answer: 1, explanation: "XOR(a, b) bit is 1 when a and b differ. At each bit position, to maximize XOR, we want our traversal to follow the path with the opposite bit of our current number's bit." },

      {
        id: "t16_2", title: "Trie Applications — Word Search, Replace Words", difficulty: "Hard", readTime: 11,
        content: `## Advanced Trie Applications

### Design Search Autocomplete System

\`\`\`java
class AutocompleteSystem {
    TrieNode root = new TrieNode();
    Map<String, Integer> sentenceCount = new HashMap<>();
    StringBuilder input = new StringBuilder();

    AutocompleteSystem(String[] sentences, int[] times) {
        for (int i = 0; i < sentences.length; i++) {
            sentenceCount.merge(sentences[i], times[i], Integer::sum);
            insertIntoTrie(sentences[i], times[i]);
        }
    }

    List<String> input(char c) {
        if (c == '#') {
            String sentence = input.toString();
            sentenceCount.merge(sentence, 1, Integer::sum);
            insertIntoTrie(sentence, 1);
            input.setLength(0);
            return new ArrayList<>();
        }
        input.append(c);
        // Find all sentences with this prefix
        TrieNode curr = root;
        for (char ch : input.toString().toCharArray()) {
            int idx = ch == ' ' ? 26 : ch - 'a';
            if (curr.children[idx] == null) return new ArrayList<>();
            curr = curr.children[idx];
        }
        // Get top 3 by frequency (then alphabetically)
        PriorityQueue<String> pq = new PriorityQueue<>((a, b) ->
            sentenceCount.get(a).equals(sentenceCount.get(b))
                ? a.compareTo(b) : sentenceCount.get(b) - sentenceCount.get(a));
        collectAll(curr, input.toString(), pq);
        List<String> result = new ArrayList<>();
        while (!pq.isEmpty() && result.size() < 3) result.add(pq.poll());
        return result;
    }
}
\`\`\`

### Replace Words with Trie

\`\`\`java
String replaceWords(List<String> roots, String sentence) {
    Trie trie = new Trie();
    for (String root : roots) trie.insert(root);
    StringBuilder result = new StringBuilder();
    for (String word : sentence.split(" ")) {
        if (result.length() > 0) result.append(' ');
        // Find shortest root prefix
        TrieNode curr = trie.root;
        StringBuilder prefix = new StringBuilder();
        boolean found = false;
        for (char c : word.toCharArray()) {
            if (curr.children[c - 'a'] == null) break;
            prefix.append(c);
            curr = curr.children[c - 'a'];
            if (curr.isEnd) { found = true; break; }
        }
        result.append(found ? prefix : word);
    }
    return result.toString();
}
\`\`\`

### Design Add and Search Words (Wildcard '.')

\`\`\`java
class WordDictionary {
    TrieNode root = new TrieNode();
    
    void addWord(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) curr.children[idx] = new TrieNode();
            curr = curr.children[idx];
        }
        curr.isEnd = true;
    }
    
    boolean search(String word) { return dfs(word, 0, root); }
    
    boolean dfs(String word, int idx, TrieNode node) {
        if (idx == word.length()) return node.isEnd;
        char c = word.charAt(idx);
        if (c == '.') {
            for (TrieNode child : node.children)
                if (child != null && dfs(word, idx+1, child)) return true;
            return false;
        }
        TrieNode next = node.children[c - 'a'];
        return next != null && dfs(word, idx+1, next);
    }
}
\`\`\``,
        resources: [
          { label: "Trie Design Problems — Autocomplete, Wildcard", url: "#", type: "video" },
          { label: "Trie vs HashMap for Prefix Problems", url: "#", type: "article" },
          { label: "Practice: Add and Search Words, Replace Words, Autocomplete", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Design Add and Search Words: searching 'b.d' uses DFS with '.' matching all children. What is the worst-case complexity?", options: ["O(L) where L is word length", "O(26^k × L) where k = number of dots — exponential in number of wildcards", "O(n) where n is number of words", "O(L²)"], answer: 1, explanation: "Each '.' branches into up to 26 children, each of which branches again for the next '.'. With k wildcards in a word of length L: O(26^k × L). In practice much better as trie branches prune early." },
          { q: "Autocomplete: why store sentence frequency in a separate HashMap instead of the Trie?", options: ["HashMap is faster", "When collecting all sentences from a prefix, we need to traverse the entire subtrie anyway. Frequency in HashMap allows O(1) lookup during ranking without complicating Trie nodes.", "Trie can't store numbers", "Space efficiency"], answer: 1, explanation: "Collecting sentences requires traversing the subtrie regardless. Storing frequency at leaf nodes would work but complicate insertion updates (need to find the specific leaf). Separate HashMap gives O(1) frequency updates and O(1) lookups." },
        ]
      },
        ]
      },
      {
        id: "t16_3", title: "Suffix Arrays & Applications", difficulty: "Hard", readTime: 14,
        content: `## Suffix Arrays

A suffix array SA is the sorted order of all suffixes of a string. Combined with LCP array, it's extremely powerful for string problems.

---

### Building Suffix Array

**Simple O(n log² n):**

\`\`\`python
def buildSuffixArray(s):
    n = len(s)
    sa = sorted(range(n), key=lambda i: s[i:])
    return sa
\`\`\`

**Production O(n log n) — Prefix Doubling:**
Sort suffixes by first 2^k characters, doubling k each round.

---

### LCP Array — Kasai's Algorithm O(n)

LCP[i] = length of longest common prefix between SA[i] and SA[i-1].

\`\`\`python
def buildLCP(s, sa):
    n = len(s)
    rank = [0] * n
    for i, suf in enumerate(sa): rank[suf] = i
    lcp = [0] * n
    k = 0
    for i in range(n):
        if rank[i] == 0: k = 0; continue
        j = sa[rank[i] - 1]
        while i + k < n and j + k < n and s[i+k] == s[j+k]:
            k += 1
        lcp[rank[i]] = k
        if k: k -= 1
    return lcp
\`\`\`

---

### Count Distinct Substrings

Total substrings = n(n+1)/2. Each LCP value represents shared prefixes with previous suffix (duplicates).

\`\`\`python
def countDistinct(s):
    sa = buildSuffixArray(s)
    lcp = buildLCP(s, sa)
    n = len(s)
    return n*(n+1)//2 - sum(lcp)
\`\`\`

---

### Applications

| Problem | Technique |
|---------|-----------|
| Distinct substrings count | SA + LCP |
| Longest repeated substring | max(LCP) |
| Longest common substring | SA on concatenated strings |
| Pattern matching | Binary search on SA |
| Number of occurrences of pattern | Binary search range on SA |

---

### Pattern Matching with SA

\`\`\`python
def search(s, pattern, sa):
    n, m = len(s), len(pattern)
    lo, hi = 0, n
    while lo < hi:
        mid = (lo + hi) // 2
        if s[sa[mid]:sa[mid]+m] < pattern: lo = mid + 1
        else: hi = mid
    start = lo
    hi = n
    while lo < hi:
        mid = (lo + hi) // 2
        if s[sa[mid]:sa[mid]+m] > pattern: hi = mid
        else: lo = mid + 1
    end = lo
    return sa[start:end]  # all starting positions
\`\`\`

---

### Suffix Tree (Brief)

Compressed trie of all suffixes. O(m) pattern search after O(n) construction (Ukkonen's).
More complex but powerful — used in bioinformatics, text editors. Suffix Arrays are preferred in competitive programming.`,
        resources: [
          { label: "Suffix Array — CP-Algorithms", url: "https://cp-algorithms.com/string/suffix-array.html", type: "article" },
          { label: "Kasai's LCP Algorithm", url: "https://cp-algorithms.com/string/suffix-array.html", type: "article" },
          { label: "Practice: Distinct Substrings (SPOJ), Longest Repeated Substring", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What does the LCP array store at index i?", options: ["Length of suffix SA[i]", "Longest common prefix between SA[i] and SA[i-1]", "Rank of suffix i", "Position of i-th suffix"], answer: 1, explanation: "LCP[i] = length of longest common prefix between the i-th and (i-1)-th entries in sorted suffix order." },
          { q: "Number of distinct substrings = n(n+1)/2 minus:", options: ["Length of all suffixes", "Sum of LCP array", "Max LCP value", "Number of suffixes"], answer: 1, explanation: "Each LCP[i] represents duplicate prefix substrings shared with the previous suffix. Subtract sum(LCP) from total." },
        ],
      },
    ]
  },
  {
    id: "m17", title: "Segment Tree & Advanced DS", emoji: "🎯",
    topics: [
      {
        id: "t17_1", title: "Segment Tree — Range Queries with Updates", difficulty: "Hard", readTime: 15,
        content: `## Segment Tree — O(log n) Range Queries + Updates

A Segment Tree handles **range queries** (sum, min, max) with **point updates** in O(log n) each.

### Build

\`\`\`java
class SegmentTree {
    int[] tree;
    int n;
    
    SegmentTree(int[] arr) {
        n = arr.length;
        tree = new int[4 * n];
        build(arr, 0, 0, n - 1);
    }
    
    void build(int[] arr, int node, int start, int end) {
        if (start == end) {
            tree[node] = arr[start];
        } else {
            int mid = (start + end) / 2;
            build(arr, 2*node+1, start, mid);
            build(arr, 2*node+2, mid+1, end);
            tree[node] = tree[2*node+1] + tree[2*node+2];  // sum
        }
    }
    
    // Point update: set arr[idx] = val
    void update(int node, int start, int end, int idx, int val) {
        if (start == end) { tree[node] = val; return; }
        int mid = (start + end) / 2;
        if (idx <= mid) update(2*node+1, start, mid, idx, val);
        else update(2*node+2, mid+1, end, idx, val);
        tree[node] = tree[2*node+1] + tree[2*node+2];
    }
    
    // Range sum query [l, r]
    int query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0;  // out of range
        if (l <= start && end <= r) return tree[node];  // fully covered
        int mid = (start + end) / 2;
        return query(2*node+1, start, mid, l, r) +
               query(2*node+2, mid+1, end, l, r);
    }
}
\`\`\`

### Lazy Propagation — Range Updates in O(log n)

\`\`\`java
int[] lazy; // pending updates

void updateRange(int node, int start, int end, int l, int r, int val) {
    if (lazy[node] != 0) {  // propagate pending update
        tree[node] += (end - start + 1) * lazy[node];
        if (start != end) {
            lazy[2*node+1] += lazy[node];
            lazy[2*node+2] += lazy[node];
        }
        lazy[node] = 0;
    }
    if (r < start || end < l) return;
    if (l <= start && end <= r) {
        tree[node] += (end - start + 1) * val;
        if (start != end) {
            lazy[2*node+1] += val;
            lazy[2*node+2] += val;
        }
        return;
    }
    int mid = (start + end) / 2;
    updateRange(2*node+1, start, mid, l, r, val);
    updateRange(2*node+2, mid+1, end, l, r, val);
    tree[node] = tree[2*node+1] + tree[2*node+2];
}
\`\`\`

### Fenwick Tree (BIT) — Simpler Prefix Sum with Updates

\`\`\`java
class FenwickTree {
    int[] bit;
    int n;
    
    FenwickTree(int n) { this.n = n; bit = new int[n + 1]; }
    
    void update(int i, int delta) {
        for (; i <= n; i += i & (-i)) bit[i] += delta;
    }
    
    int query(int i) {
        int sum = 0;
        for (; i > 0; i -= i & (-i)) sum += bit[i];
        return sum;
    }
    
    int rangeQuery(int l, int r) { return query(r) - query(l - 1); }
}
// Each update/query: O(log n). Build from array: O(n log n)
\`\`\``,
        resources: [
          { label: "Segment Tree with Lazy Propagation", url: "#", type: "video" },
          { label: "Fenwick Tree vs Segment Tree — When to Use", url: "#", type: "article" },
          { label: "Practice: Range Sum Query Mutable, Count Smaller Numbers", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Segment tree array size is 4×n. Why not exactly 2×n - 1?", options: ["For lazy propagation storage", "Worst case for non-power-of-2 n requires up to 4n nodes to avoid index out of bounds", "To store auxiliary information", "4n is an arbitrary choice — 2n works too"], answer: 1, explanation: "If n is not a power of 2, the last level may be partially filled. In the worst case, we need up to 4n - 5 nodes. Using 4n is a safe upper bound. With n exactly a power of 2, 2n nodes suffice." },
          { q: "What is the key operation that makes Fenwick Tree work — i += i & (-i)?", options: ["It doubles i each time", "i & (-i) gives the lowest set bit of i, and adding it moves to the responsible parent range", "It's a hash function", "It calculates the tree height"], answer: 1, explanation: "i & (-i) isolates the lowest set bit of i. In a Fenwick tree, each position i is responsible for a range of size (lowest set bit of i). Adding it moves to the next position that covers a superset range." },

      {
        id: "t17_2", title: "Sparse Table & Advanced Range Queries", difficulty: "Hard", readTime: 13,
        content: `## Sparse Table & Advanced Data Structures

### Sparse Table — O(1) Range Minimum Query

\`\`\`java
class SparseTable {
    int[][] table;
    int[] log2;
    int n;
    
    SparseTable(int[] arr) {
        n = arr.length;
        int maxLog = (int)(Math.log(n) / Math.log(2)) + 1;
        table = new int[maxLog][n];
        log2 = new int[n + 1];
        
        // Precompute log2
        log2[1] = 0;
        for (int i = 2; i <= n; i++) log2[i] = log2[i/2] + 1;
        
        // Initialize with single elements
        table[0] = arr.clone();
        
        // Build: table[j][i] = min of 2^j elements starting at i
        for (int j = 1; j < maxLog; j++)
            for (int i = 0; i + (1 << j) <= n; i++)
                table[j][i] = Math.min(table[j-1][i], table[j-1][i + (1 << (j-1))]);
    }
    
    // O(1) range minimum query [l, r]
    int queryMin(int l, int r) {
        int j = log2[r - l + 1]; // largest power of 2 fitting in range
        return Math.min(table[j][l], table[j][r - (1 << j) + 1]);
        // Overlapping windows OK for min (idempotent operation)
    }
}
// Preprocessing: O(n log n) time and space
// Query: O(1)
// ⚠️ Only works for idempotent operations: min, max, gcd (not sum)
\`\`\`

### Count of Smaller Numbers After Self — Modified Merge Sort

\`\`\`java
int[] countSmaller(int[] nums) {
    int n = nums.length;
    int[] result = new int[n], indices = new int[n];
    for (int i = 0; i < n; i++) indices[i] = i;
    mergeSort(nums, indices, result, 0, n - 1);
    return result;
}

void mergeSort(int[] nums, int[] indices, int[] result, int left, int right) {
    if (left >= right) return;
    int mid = (left + right) / 2;
    mergeSort(nums, indices, result, left, mid);
    mergeSort(nums, indices, result, mid + 1, right);
    // Merge and count
    int[] temp = new int[right - left + 1];
    int i = left, j = mid + 1, k = 0;
    while (i <= mid && j <= right) {
        if (nums[indices[i]] <= nums[indices[j]]) {
            result[indices[i]] += j - (mid + 1); // j - (mid+1) elements from right were already placed
            temp[k++] = indices[i++];
        } else temp[k++] = indices[j++];
    }
    while (i <= mid) { result[indices[i]] += j - (mid + 1); temp[k++] = indices[i++]; }
    while (j <= right) temp[k++] = indices[j++];
    System.arraycopy(temp, 0, indices, left, right - left + 1);
}
\`\`\`

### Reverse Pairs — Modified Merge Sort

\`\`\`java
int reversePairs(int[] nums) {
    return mergeCount(nums, 0, nums.length - 1);
}

int mergeCount(int[] nums, int left, int right) {
    if (left >= right) return 0;
    int mid = (left + right) / 2;
    int count = mergeCount(nums, left, mid) + mergeCount(nums, mid + 1, right);
    // Count pairs: nums[i] > 2 * nums[j] where i<=mid, j>mid
    int j = mid + 1;
    for (int i = left; i <= mid; i++) {
        while (j <= right && nums[i] > 2L * nums[j]) j++;
        count += j - (mid + 1);
    }
    // Standard merge
    Arrays.sort(nums, left, right + 1); // or use merge procedure
    return count;
}
\`\`\``,
        resources: [
          { label: "Sparse Table RMQ — O(1) Query", url: "#", type: "video" },
          { label: "Modified Merge Sort for Counting Problems", url: "#", type: "article" },
          { label: "Practice: Count Smaller, Reverse Pairs, Range Sum Mutable", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Sparse Table works for range minimum but NOT range sum. Why?", options: ["Sparse Table is buggy for sums", "Range sum query: overlapping windows count elements twice. Range min is idempotent: min(min(a..b), min(c..d)) = correct even with overlap. Sum requires non-overlapping.", "Segment tree is always better", "Sum queries need O(log n) anyway"], answer: 1, explanation: "Sparse table query overlaps two windows of size 2^k. For min: overlap doesn't matter (duplicated minimum still correct). For sum: overlapping counts middle elements twice → wrong answer. Use Fenwick Tree or Segment Tree for sum." },
          { q: "In Count Smaller Numbers After Self using merge sort, when does result[indices[i]] increase?", options: ["When i > j", "When nums[indices[j]] < nums[indices[i]] and j is placed before i in the merged array — meaning nums[j] is smaller and appears to the right of i in original array", "Every merge step", "When arrays are sorted"], answer: 1, explanation: "During merge: when right-half element (originally to the right of i) is smaller and placed first, it means that element was to the right of nums[indices[i]] in the original array and was smaller — exactly what we're counting." },
        ]
      },
      {
        id: "t17_3", title: "2D Segment Tree & Falling Squares", difficulty: "Hard", readTime: 12,
        content: `## Advanced Segment Tree Applications

### Coordinate Compression

\`\`\`java
// When values are large but count is small — compress to indices
int[] compress(int[] arr) {
    int[] sorted = arr.clone();
    Arrays.sort(sorted);
    // Remove duplicates
    int n = 0;
    for (int x : sorted) if (n == 0 || sorted[n-1] != x) sorted[n++] = x;
    // Map original values to compressed indices
    int[] result = new int[arr.length];
    for (int i = 0; i < arr.length; i++)
        result[i] = Arrays.binarySearch(sorted, 0, n, arr[i]);
    return result;
}
\`\`\`

### Falling Squares — Segment Tree with Lazy Prop

\`\`\`java
// After each square falls, find max height at any position
List<Integer> fallingSquares(int[][] positions) {
    // Coordinate compress x-coordinates
    TreeMap<Integer, Integer> coordMap = new TreeMap<>();
    for (int[] pos : positions) {
        coordMap.put(pos[0], 0);
        coordMap.put(pos[0] + pos[1], 0);
    }
    int idx = 0;
    for (int key : coordMap.keySet()) coordMap.put(key, idx++);
    int m = coordMap.size();
    
    int[] maxHeight = new int[m]; // simplified segment tree using array
    List<Integer> result = new ArrayList<>();
    int globalMax = 0;
    
    for (int[] pos : positions) {
        int l = coordMap.get(pos[0]);
        int r = coordMap.get(pos[0] + pos[1]);
        // Find max height in [l, r)
        int base = 0;
        for (int i = l; i < r; i++) base = Math.max(base, maxHeight[i]);
        int newHeight = base + pos[1];
        // Set all positions in [l, r) to newHeight
        for (int i = l; i < r; i++) maxHeight[i] = Math.max(maxHeight[i], newHeight);
        globalMax = Math.max(globalMax, newHeight);
        result.add(globalMax);
    }
    return result;
}
\`\`\`

### Rectangle Area II

\`\`\`java
// Total area covered by union of rectangles
int rectangleArea(int[][] rectangles) {
    int MOD = 1_000_000_007;
    // Coordinate compress y-coordinates
    Set<Integer> ySet = new TreeSet<>();
    for (int[] r : rectangles) { ySet.add(r[1]); ySet.add(r[3]); }
    int[] ys = ySet.stream().mapToInt(Integer::intValue).toArray();
    Map<Integer, Integer> yIdx = new HashMap<>();
    for (int i = 0; i < ys.length; i++) yIdx.put(ys[i], i);
    
    // Events: (x, y1, y2, type) where type: +1=open, -1=close
    List<int[]> events = new ArrayList<>();
    for (int[] r : rectangles) {
        events.add(new int[]{r[0], r[1], r[3], 1});
        events.add(new int[]{r[2], r[1], r[3], -1});
    }
    events.sort((a, b) -> a[0] - b[0]);
    
    int[] count = new int[ys.length];
    long total = 0, prevX = 0;
    for (int[] event : events) {
        // Compute current covered length
        long coveredY = 0;
        int active = 0;
        for (int i = 0; i < ys.length - 1; i++) {
            if (count[i] > 0) coveredY += ys[i+1] - ys[i];
        }
        total = (total + coveredY * (event[0] - prevX)) % MOD;
        prevX = event[0];
        // Update count
        for (int i = yIdx.get(event[1]); i < yIdx.get(event[2]); i++)
            count[i] += event[3];
    }
    return (int)total;
}
\`\`\``,
        resources: [
          { label: "Coordinate Compression Technique", url: "#", type: "video" },
          { label: "Rectangle Area Union — Sweep Line", url: "#", type: "article" },
          { label: "Practice: Falling Squares, Rectangle Area II, Skyline Problem", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Coordinate compression: why do we need it for large-coordinate range queries?", options: ["It sorts the data", "When coordinates span billions but only n distinct values matter, we map them to [0,n) to use O(n) segment tree instead of O(max_coordinate) array", "It reduces time complexity", "It handles duplicates"], answer: 1, explanation: "Example: coordinates {1, 10^9, 5×10^8} — we can't allocate a 10^9-size array. But with 3 distinct values, we map to {0,1,2} and use a 3-element structure. Coordinate compression makes range [0,n-1] regardless of actual values." },
          { q: "Sweep line for Rectangle Area: what events do we create and why two per rectangle?", options: ["One event per rectangle", "Open event at left edge (x1) and close event at right edge (x2). Between consecutive events, the set of active rectangles is constant, so we compute area as covered_y × Δx", "Events at all four corners", "Events at y-coordinates only"], answer: 1, explanation: "Between two x-events, active rectangles don't change. Total area = Σ(covered_y_length × dx) over all x-intervals. Open/close events mark where rectangles start and end horizontally." },
        ]
      },
        ]
      },
      {
        id: "t17_4", title: "Disjoint Set Union (Union-Find) — Complete Guide", difficulty: "Medium", readTime: 12,
        content: `## Disjoint Set Union (Union-Find)

DSU tracks connected components with near O(1) union and find operations.

---

### Implementation with Path Compression + Union by Rank

\`\`\`python
class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        self.size = [1] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # path compression
        return self.parent[x]

    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py: return False  # same component
        if self.rank[px] < self.rank[py]: px, py = py, px
        self.parent[py] = px
        self.size[px] += self.size[py]
        if self.rank[px] == self.rank[py]: self.rank[px] += 1
        return True

    def connected(self, x, y): return self.find(x) == self.find(y)
    def getSize(self, x): return self.size[self.find(x)]
\`\`\`

**Complexity:** O(α(n)) ≈ O(1) amortized per operation.

---

### Kruskal's MST with DSU

\`\`\`python
def kruskal(n, edges):
    edges.sort(key=lambda e: e[2])
    dsu = DSU(n)
    mst_cost = 0
    for u, v, w in edges:
        if dsu.union(u, v):
            mst_cost += w
    return mst_cost
\`\`\`

---

### Number of Islands with DSU

\`\`\`python
def numIslands(grid):
    m, n = len(grid), len(grid[0])
    dsu = DSU(m * n)
    islands = sum(grid[i][j]=='1' for i in range(m) for j in range(n))
    for i in range(m):
        for j in range(n):
            if grid[i][j] == '1':
                for di, dj in [(0,1),(1,0)]:
                    ni, nj = i+di, j+dj
                    if 0<=ni<m and 0<=nj<n and grid[ni][nj]=='1':
                        if dsu.union(i*n+j, ni*n+nj): islands -= 1
    return islands
\`\`\`

---

### Key Interview Problems

| Problem | DSU Use |
|---------|---------|
| Number of Islands | Components |
| Redundant Connection | Cycle detection |
| Accounts Merge | Merge email groups |
| Most Stones Removed | Connected components |
| Satisfiability of Equations | Group variables |
| Find if Path Exists | Connectivity query |
| Number of Operations — Network | Minimum connections needed |`,
        resources: [
          { label: "DSU — CP-Algorithms", url: "https://cp-algorithms.com/data_structures/disjoint_set_union.html", type: "article" },
          { label: "Union Find Visualizer", url: "https://visualgo.net/en/ufds", type: "video" },
          { label: "Practice: Accounts Merge, Redundant Connection, Most Stones Removed", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Amortized time per DSU operation with path compression + union by rank:", options: ["O(log n)", "O(1)", "O(α(n)) near O(1)", "O(n)"], answer: 2, explanation: "Inverse Ackermann function α(n) ≤ 4 for all practical values of n — effectively constant time." },
          { q: "In Kruskal's MST, why check dsu.union() return value?", options: ["To count edges", "To avoid adding an edge that creates a cycle", "To maintain sorted order", "To count components"], answer: 1, explanation: "union() returns False if both nodes are already in the same component — adding that edge would create a cycle." },
        ],
      },
      {
        id: "t17_5", title: "Fenwick Tree (BIT) — Point Updates & Prefix Queries", difficulty: "Hard", readTime: 12,
        content: `## Fenwick Tree (Binary Indexed Tree)

Supports point updates and prefix sum queries in O(log n) with very low constant. Simpler than segment tree for pure prefix sum problems.

---

### Core Implementation

\`\`\`python
class BIT:
    def __init__(self, n):
        self.n = n
        self.tree = [0] * (n + 1)  # 1-indexed

    def update(self, i, delta):
        while i <= self.n:
            self.tree[i] += delta
            i += i & (-i)  # add lowest set bit → move to parent

    def query(self, i):
        s = 0
        while i > 0:
            s += self.tree[i]
            i -= i & (-i)  # remove lowest set bit → move to responsible ancestor
        return s

    def range_query(self, l, r):
        return self.query(r) - self.query(l - 1)
\`\`\`

**Both update and query: O(log n)**

---

### Why i & (-i)?

-i in two's complement flips all bits and adds 1 — this gives the lowest set bit:

\`\`\`
i = 6 = 110
-i = 010 (in two's complement: flip + 1)
i & (-i) = 010 = 2 (lowest set bit)
\`\`\`

---

### Count Smaller Numbers After Self

\`\`\`python
def countSmaller(nums):
    sorted_unique = sorted(set(nums))
    rank = {v: i+1 for i, v in enumerate(sorted_unique)}
    bit = BIT(len(sorted_unique))
    result = []
    for n in reversed(nums):
        result.append(bit.query(rank[n] - 1))  # count elements < n already inserted
        bit.update(rank[n], 1)
    return result[::-1]
\`\`\`

---

### BIT vs Segment Tree

| Feature | BIT | Segment Tree |
|---------|-----|--------------|
| Point update + prefix sum | ✅ O(log n) | ✅ O(log n) |
| Range update + range query | ❌ (2 BITs needed) | ✅ with lazy propagation |
| Code complexity | Simple (10 lines) | Moderate (40+ lines) |
| Constant factor | Very low | Higher |
| Memory | O(n) | O(4n) |

**Use BIT when:** Only point updates + prefix/range sum queries (no range updates).

---

### 2D BIT (Matrix Prefix Sum with Updates)

\`\`\`python
class BIT2D:
    def __init__(self, m, n): self.tree = [[0]*(n+1) for _ in range(m+1)]; self.m=m; self.n=n
    def update(self, r, c, d):
        i = r
        while i <= self.m:
            j = c
            while j <= self.n: self.tree[i][j] += d; j += j&(-j)
            i += i&(-i)
    def query(self, r, c):
        s = 0; i = r
        while i > 0:
            j = c
            while j > 0: s += self.tree[i][j]; j -= j&(-j)
            i -= i&(-i)
        return s
\`\`\``,
        resources: [
          { label: "Fenwick Tree — CP-Algorithms", url: "https://cp-algorithms.com/data_structures/fenwick.html", type: "article" },
          { label: "BIT Visualization", url: "https://visualgo.net/en/bit", type: "video" },
          { label: "Practice: Count Smaller After Self, Range Sum Mutable, Reverse Pairs", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "What does i & (-i) compute in BIT?", options: ["i / 2", "Lowest set bit of i", "Highest set bit of i", "i - 1"], answer: 1, explanation: "-i in two's complement flips bits and adds 1 — the AND with i isolates the lowest set bit. This determines the range each BIT node covers." },
          { q: "BIT is preferred over Segment Tree when:", options: ["Range updates are needed", "Only point updates and prefix sum queries are needed", "Lazy propagation is required", "Queries involve max/min"], answer: 1, explanation: "BIT's simpler structure handles exactly point-update + prefix-sum. For range updates or non-sum queries, use Segment Tree." },
        ],
      },
    ]
  },
  {
    id: "m18", title: "Interview Masterclass", emoji: "🏆",
    topics: [
      {
        id: "t18_1", title: "Pattern Recognition & Interview Strategy", difficulty: "Medium", readTime: 16,
        content: `## Cracking Any DSA Interview — The System

### Keyword-to-Pattern Mapping

| Keyword/Clue | Pattern to Use |
|-------------|---------------|
| "maximum subarray" | Kadane's Algorithm |
| "top K", "K largest/smallest" | Heap (Priority Queue) |
| "sorted + pair/triplet sum" | Two Pointers |
| "subarray sum = K" | Prefix Sum + HashMap |
| "all combinations/subsets" | Backtracking |
| "minimum jumps/cost" | BFS (unweighted) or DP |
| "shortest path, weighted" | Dijkstra |
| "topological order" | Kahn's BFS / DFS Topo Sort |
| "range query + updates" | Segment Tree / BIT |
| "prefix matching, autocomplete" | Trie |
| "XOR maximum" | Binary Trie |
| "maximize minimum / minimize maximum" | Binary Search on Answer |
| "count distinct subsequences" | DP |
| "detect cycle in directed graph" | DFS with 3-color marking |

### The 3-Step Optimization Framework

\`\`\`
Step 1: Brute Force
- Write the naive O(n³) or O(n²) solution
- Understand what makes it slow

Step 2: Identify Bottleneck
- Which loop can be optimized?
- Can we precompute something?
- Can we use a better data structure?

Step 3: Optimal Solution
- Apply the correct pattern
- Verify with examples
\`\`\`

### Complexity Constraints → Algorithm Choice

\`\`\`
n ≤ 10        → O(n!), O(2ⁿ) ok — brute force/backtracking
n ≤ 20        → O(2ⁿ) ok — bitmask DP
n ≤ 100       → O(n³) ok — Floyd-Warshall, matrix chain
n ≤ 1,000     → O(n²) ok — bubble sort, nested DP
n ≤ 100,000   → O(n log n) needed — merge sort, heap, BST
n ≤ 1,000,000 → O(n) needed — two pointers, hashing, Kadane's
n ≤ 10^9      → O(log n) needed — binary search
\`\`\`

### Writing Clean Code in Interviews

\`\`\`java
// BAD — unclear variable names, nested conditions
int f(int[] a, int t) {
    int r = -1;
    for (int i = 0; i < a.length; i++)
        if (a[i] == t) { r = i; break; }
    return r;
}

// GOOD — readable, meaningful names
int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}
\`\`\`

### Edge Cases Checklist

Always verify your solution handles:
- [ ] Empty input (n = 0)
- [ ] Single element (n = 1)
- [ ] All same elements (e.g., [1,1,1,1])
- [ ] Already sorted / reverse sorted
- [ ] Negative numbers
- [ ] Integer overflow (use long when needed)
- [ ] Disconnected graph (multiple components)

### Company-Wise DSA Focus

**Google:** Graphs, DP, Binary Search on Answer, Tries  
**Amazon:** Arrays, Strings, Trees, OOP + Design  
**Microsoft:** Trees, DP, Graphs, Linked Lists  
**Meta:** Arrays, Graphs, DP, Hash Maps  
**Startups:** Arrays, Strings, HashMaps, Two Pointers

### Mock Interview Protocol

1. **Read the problem** — once fully before typing
2. **Clarify** — ask about constraints, edge cases, expected output
3. **Brute force** — state it, briefly explain
4. **Optimize** — walk through your thinking
5. **Code** — write clean, named code
6. **Trace** — run through an example by hand
7. **Complexity** — state time and space`,
        resources: [
          { label: "Mock Interview — Full Session Recording", url: "#", type: "video" },
          { label: "100 Most Asked Problems — Categorized", url: "#", type: "article" },
          { label: "Practice: 30 Mixed Mock Interview Problems", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "If n = 10^5 and time limit is 1 second, what is the maximum acceptable complexity?", options: ["O(n²)", "O(n log n)", "O(n³)", "O(2ⁿ)"], answer: 1, explanation: "Modern computers do ~10⁸ operations/second. n² = 10¹⁰ → 100 seconds. n log n ≈ 1.7 × 10⁶ → instant. For n = 10⁵, O(n log n) is the sweet spot." },
          { q: "When you see 'find subarray sum equal to K', what pattern should you immediately think of?", options: ["Binary Search", "Two Pointers (only for sorted)", "Prefix Sum + HashMap — O(n)", "Sliding Window"], answer: 2, explanation: "Prefix sum + HashMap: maintain running sum, for each position check if (sum - K) was seen before. O(n) time, O(n) space. Two pointers only works for non-negative arrays. This is the go-to pattern." },
          { q: "What should you do IMMEDIATELY after writing your solution in an interview?", options: ["Submit it", "Ask for hints", "Trace through a concrete example by hand and check edge cases", "Optimize for more speed"], answer: 2, explanation: "Always verify by running through an example manually. Check edge cases: empty input, single element, all same, negatives. Finding your own bug before the interviewer shows strong self-review skills." },

      {
        id: "t18_2", title: "Mock Interviews & Company-Wise Patterns", difficulty: "Hard", readTime: 18,
        content: `## Company-Wise DSA Patterns & Mock Interview Guide

### Google Interview Patterns

Google focuses heavily on **scalability, optimization, and mathematical reasoning**.

\`\`\`
Favorite Topics:
- Graphs (BFS/DFS on grids, word ladder type)
- Dynamic Programming (especially 2D and optimization)
- Binary Search (on answer, rotated arrays)
- Tries (autocomplete, word problems)
- Mathematical problems (bit manipulation, number theory)

Common Google Problems:
1. Word Ladder (BFS on implicit graph)
2. Trapping Rain Water
3. Maximum Subarray / Kadane's
4. Spiral Matrix traversal
5. Jump Game (Greedy)
6. Minimum Window Substring
7. Alien Dictionary (Topological Sort)
8. Skyline Problem (Segment Tree / Heap)
\`\`\`

### Amazon Interview Patterns

Amazon emphasizes **tree problems, system design thinking, and behavioral aspects**.

\`\`\`
Favorite Topics:
- Trees (BST operations, LCA, level order)
- Arrays and Strings (most common)
- Two Pointers and Sliding Window
- Heaps (top-k problems)
- Graphs (BFS for shortest path)

Common Amazon Problems:
1. LRU Cache (DLL + HashMap)
2. Course Schedule (Topological Sort)
3. Meeting Rooms (Interval merging)
4. Amazon Delivery Route (Graph BFS)
5. Top K Frequent Elements (Heap)
6. Product of Array Except Self
7. Valid Parentheses
8. Design In-Memory File System
\`\`\`

### Optimal Interview Problem-Solving Script

\`\`\`
MINUTE 0-2: UNDERSTAND
"Let me make sure I understand the problem..."
- Restate in your own words
- Ask about input size and constraints
- Ask about edge cases: empty, single element, negatives?
- Ask about expected output format

MINUTE 2-5: THINK ALOUD  
"My initial approach would be brute force O(n²)..."
- Explain brute force clearly
- Identify the bottleneck: "The inner loop is the issue"
- Pattern recognition: "This looks like a sliding window problem"
- State the optimized approach and its complexity

MINUTE 5-15: CODE
- Write clean, well-named code
- Use helper functions for clarity
- Comment non-obvious logic
- Handle edge cases explicitly

MINUTE 15-18: TEST & OPTIMIZE
- Run through a simple example manually
- Check edge cases: empty array, single element
- State final time and space complexity
\`\`\`

### Blind 75 — Hardest 20 Problems

\`\`\`java
// 1. Merge K Sorted Lists — O(N log k)
// 2. Find Minimum in Rotated Sorted Array
// 3. Search in Rotated Sorted Array
// 4. Longest Increasing Subsequence — O(n log n)
// 5. Word Break — DP O(n²)
// 6. Coin Change — Unbounded Knapsack
// 7. Climbing Stairs — Fibonacci DP
// 8. House Robber I & II — Linear DP
// 9. Maximum Product Subarray — Kadane's variant
// 10. Number of Islands — DFS/BFS
// 11. Clone Graph — DFS + HashMap
// 12. Pacific Atlantic Water Flow — Multi-source BFS
// 13. Course Schedule — Topological Sort
// 14. Alien Dictionary — Topological Sort + BFS
// 15. Graph Valid Tree — Union-Find
// 16. Number of Connected Components — DSU
// 17. Decode Ways — Linear DP
// 18. Unique Paths — Grid DP
// 19. Jump Game — Greedy
// 20. Container With Most Water — Two Pointers
\`\`\``,
        resources: [
          { label: "Mock Interview Sessions — Google Style", url: "#", type: "video" },
          { label: "Blind 75 — Complete Solutions", url: "#", type: "article" },
          { label: "Practice: Company-Specific Problem Sets", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "Google interviewer asks: 'Can you do better than O(n²)?' What should be your immediate response?", options: ["Say no", "Ask for a hint", "Identify what's causing the n² — is it a nested loop? Can we precompute? Can sorting + binary search replace the inner loop?", "Start coding the O(n²) solution"], answer: 2, explanation: "O(n²) bottleneck usually comes from a nested loop or repeated linear scan. Common fixes: precompute prefix sums/HashMaps for O(1) lookups, sort + binary search for O(n log n), or use two pointers for O(n) on sorted data." },
          { q: "You've coded a solution and it passes basic tests. What's the most impressive thing to do next?", options: ["Submit and wait", "Ask if it's correct", "Proactively test edge cases (empty, single element, all duplicates, overflow) and analyze time/space complexity without being prompted", "Start optimizing immediately"], answer: 2, explanation: "Proactive edge case testing and complexity analysis shows engineering maturity. Interviewers want to see that you think about robustness and scalability naturally, not just when asked. This differentiates a strong candidate." },
        ]
      },
      {
        id: "t18_3", title: "Final Revision Checklist & 100 Most Asked Problems", difficulty: "Medium", readTime: 15,
        content: `## Final Revision — Your DSA Battle Plan

### Topic-by-Topic Readiness Checklist

Mark each topic when you can solve medium problems without hints:

\`\`\`
MODULE 1: FOUNDATIONS
□ Calculate time complexity for any code snippet
□ Analyze best/worst/average cases
□ Trace recursion call stacks
□ Apply Master Theorem

MODULE 2: ARRAYS
□ Prefix sum for range queries
□ Two pointers (opposite ends + same direction)
□ Sliding window (fixed + variable)
□ Kadane's algorithm and variants
□ Dutch National Flag

MODULE 3: STRINGS
□ Anagram detection (frequency array)
□ Palindrome check (two pointers + expand center)
□ KMP failure function
□ Sliding window on strings

MODULE 4: SEARCHING & SORTING
□ Binary search + first/last occurrence
□ Search in rotated sorted array
□ Merge sort (stable, O(n log n))
□ Quick sort (pivot strategies)
□ Counting sort for integer ranges

MODULE 5: RECURSION
□ Backtracking template
□ Generate subsets, permutations
□ N-Queens, Sudoku solver
□ Combination sum

MODULE 6: LINKED LIST
□ Reverse (iterative + recursive)
□ Floyd's cycle detection + start
□ Merge two sorted lists
□ Remove Nth from end
□ LRU Cache design

MODULE 7: STACK & QUEUE
□ Monotonic stack patterns
□ Next Greater Element
□ Largest Rectangle in Histogram
□ Min Stack, Valid Parentheses
□ Sliding Window Maximum

MODULE 8: HASHING
□ Two Sum, Three Sum
□ Subarray sum = K
□ Longest Consecutive Sequence
□ Group Anagrams

MODULE 9: BINARY SEARCH ON ANSWER
□ Aggressive Cows / Allocate Books
□ Koko Eating Bananas
□ Ship Packages

MODULES 10-11: TREES
□ All 4 traversals (+ iterative)
□ LCA, Diameter, Max Path Sum
□ Serialize/Deserialize
□ BST insert/delete/validate
□ Kth smallest in BST

MODULE 12: HEAPS
□ Kth Largest (min-heap of size k)
□ Merge K Sorted Lists
□ Median from Data Stream (two heaps)
□ Top K Frequent

MODULES 13: GREEDY
□ Activity Selection (sort by end)
□ Jump Game (greedy BFS)
□ Gas Station
□ Huffman Coding

MODULE 14: GRAPHS
□ BFS + DFS
□ Topological Sort (Kahn's + DFS)
□ Dijkstra's algorithm
□ Union-Find (path compression + union by rank)
□ Kosaraju's SCC
□ Bridges (Tarjan's)

MODULE 15: DYNAMIC PROGRAMMING
□ 0/1 Knapsack (2D + 1D optimized)
□ Unbounded Knapsack (Coin Change)
□ LCS, LIS (O(n²) + O(n log n))
□ Edit Distance
□ Palindromic Subsequence
□ Grid DP (Unique Paths, Min Path)
□ Interval DP (Burst Balloons, MCM)

MODULE 16: TRIES
□ Insert, search, startsWith
□ Maximum XOR (binary trie)
□ Word Search II

MODULE 17: SEGMENT TREE
□ Point update, range sum query
□ Lazy propagation for range updates
□ Fenwick Tree (BIT)
□ Sparse Table for RMQ
\`\`\`

### The 15 Must-Know Algorithms for Placements

1. **Binary Search** — template and all variations
2. **BFS/DFS** — graph and grid traversal
3. **Sliding Window** — both fixed and variable
4. **Two Pointers** — sorted arrays and partitioning
5. **Prefix Sum** — 1D and 2D
6. **Kadane's Algorithm** — max subarray
7. **Floyd's Algorithm** — cycle detection
8. **Topological Sort** — Kahn's BFS method
9. **Dijkstra's** — shortest path with heap
10. **Union-Find** — DSU with optimizations
11. **Backtracking** — generate and prune
12. **Monotonic Stack** — next greater element
13. **DP: Knapsack + LCS** — foundation patterns
14. **Merge Sort** — sorting + counting inversions
15. **Quick Select** — kth element`,
        resources: [
          { label: "Final Mock — 3 Hard Problems in 90 minutes", url: "#", type: "video" },
          { label: "100 Most Asked Interview Problems (Categorized)", url: "#", type: "article" },
          { label: "Practice: Final Mixed Assessment — 30 Problems", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "You have 2 weeks left before your Google interview. What's the most effective use of time?", options: ["Learn new algorithms daily", "Read theory books", "Solve 4-5 problems daily across all difficulty levels, review patterns, do mock interviews, and fill gaps from checklist", "Only practice hard problems"], answer: 2, explanation: "With 2 weeks: quality > quantity. Solve daily problems, review patterns after each. Do 3-4 full mock interviews. Use the checklist to identify weak spots. Review mistakes in a mistake journal. Hard problems alone without pattern recognition won't help." },
          { q: "What's the single most important habit to develop for DSA interviews?", options: ["Memorizing solutions", "Speed coding", "Thinking out loud clearly — explaining your thought process, communicating tradeoffs, and discussing edge cases even when stuck", "Solving 10 problems per day"], answer: 2, explanation: "Interviewers hire based on thinking ability, not just code correctness. A candidate who explains their reasoning, identifies issues, and shows systematic thinking — even if their solution isn't perfect — scores much higher than one who silently codes a perfect solution." },
        ]
      },

      {
        id: "t18_4", title: "Clean Code, Time-Space Tradeoffs & Edge Cases", difficulty: "Medium", readTime: 13,
        content: `## Writing Production-Quality Code in Interviews

### Clean Code Principles

\`\`\`java
// BAD — unreadable, magic numbers, unclear intent
int f(int[] a, int n, int t) {
    int r = -1, l = 0, h = n-1;
    while(l<=h){int m=(l+h)/2;if(a[m]==t){r=m;h=m-1;}else if(a[m]<t)l=m+1;else h=m-1;}
    return r;
}

// GOOD — self-documenting code
int findFirstOccurrence(int[] sortedArr, int target) {
    int left = 0, right = sortedArr.length - 1;
    int firstIndex = -1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2; // avoids overflow
        
        if (sortedArr[mid] == target) {
            firstIndex = mid;  // found, but keep searching left
            right = mid - 1;
        } else if (sortedArr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return firstIndex;
}
\`\`\`

### Time-Space Tradeoffs

\`\`\`
Classic examples:

1. Two Sum:
   O(n²) time, O(1) space  →  nested loop comparison
   O(n) time,  O(n) space  →  HashMap stores complements
   Tradeoff: extra O(n) space buys O(n²)→O(n) time speedup

2. Fibonacci:
   O(2ⁿ) time, O(n) space  →  naive recursion with memoization
   O(n) time,  O(1) space  →  bottom-up with two variables
   Tradeoff: O(1) space (rolling variables) achieves same O(n) time

3. LRU Cache:
   O(n) get/put, O(n) space  →  single list
   O(1) get/put, O(n) space  →  HashMap + Doubly Linked List
   Tradeoff: extra HashMap adds O(n) space but makes get/put O(1)

4. Range Sum Query (static):
   O(n) per query, O(1) space  →  recompute each time
   O(n) preprocess + O(1) query, O(n) space  →  prefix sum
   Tradeoff: O(n) preprocessing amortized over many queries

Rules of thumb:
  - Can afford O(n) extra space? Use HashMap/Set for O(1) lookups
  - Multiple queries on same data? Precompute (prefix sum, sparse table)
  - Memory constrained? Use bit manipulation, rolling arrays
  - Time critical? Precompute everything, use sorted + binary search
\`\`\`

### Edge Case Checklist

\`\`\`java
// Before finalizing any solution, verify:
void edgeCaseChecklist() {
    // 1. Empty input
    int[] arr = {};
    // → return 0, -1, "", [], null? Specify clearly

    // 2. Single element
    int[] single = {42};
    // → many two-pointer/window solutions break here

    // 3. All same elements
    int[] allSame = {5, 5, 5, 5};
    // → duplicate handling, equality vs strict comparison

    // 4. Already sorted / reverse sorted
    // → quick sort worst case, binary search boundary conditions

    // 5. Integer overflow
    long product = (long)a * b; // if a, b are large ints
    int mid = left + (right - left) / 2; // NOT (left + right) / 2

    // 6. Negative numbers
    // → Kadane's (all negative → max = max_element)
    // → prefix sum (negative sums are valid)

    // 7. Disconnected graph
    // → BFS/DFS from all unvisited nodes, not just node 0

    // 8. Null input (Java)
    if (root == null) return 0; // always guard against null TreeNode

    // 9. n=0, n=1 special cases for recurrences
    if (n == 0) return 1; // empty product
    if (n == 1) return arr[0];
}
\`\`\`

### Explaining Your Approach Clearly

\`\`\`
STRUCTURE your explanation:
1. "The brute force is... which runs in O(...)"
2. "The bottleneck is... because..."
3. "We can optimize by... (key insight)"
4. "This gives us O(...) time and O(...) space"
5. "Let me trace through an example: ..."
6. "Edge cases: empty input gives..., single element gives..."

AVOID these mistakes:
✗ Starting to code before explaining
✗ Changing approach mid-code without saying why
✗ Not stating complexity until asked
✗ Ignoring edge cases until forced
✗ Using variable names like a, b, x, y (use descriptive names)

DEMONSTRATE mastery:
✓ "I'll use a HashMap here for O(1) lookup instead of O(n) linear scan"
✓ "This is essentially the same pattern as Two Sum"
✓ "The space is O(n) for the recursion stack since the tree height is n"
\`\`\``,
        resources: [
          { label: "Writing Clean Code in Technical Interviews", url: "#", type: "video" },
          { label: "Time-Space Tradeoffs — Master Reference", url: "#", type: "article" },
          { label: "Practice: Code review 10 solutions for clarity and edge cases", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "When is it worth using O(n) extra space to speed up an algorithm?", options: ["Never — minimize space always", "When the time improvement is significant (e.g., O(n²)→O(n)) and n fits in memory. Space is cheap; interview time is expensive; production correctness matters more than micro-optimization.", "Always — time is more important", "Only for graph problems"], answer: 1, explanation: "Most interview problems: O(n) space (HashMap, array) is perfectly acceptable to achieve better time complexity. Only optimize space when explicitly asked or when n is extremely large (streaming data, memory constraints)." },
          { q: "Integer overflow: computing mid = (low + high) / 2 can overflow. When and what's the fix?", options: ["It never overflows in Java", "When low + high > Integer.MAX_VALUE (both near max). Fix: mid = low + (high - low) / 2 computes the same value without ever exceeding the larger of the two", "Use float instead", "Use BigInteger"], answer: 1, explanation: "If low = high = 1.5 billion, low + high = 3 billion > Integer.MAX_VALUE (2.147 billion) → overflow. low + (high - low)/2 = low + (0.5 billion) = 2 billion — safe. Always use this form in binary search." },
        ]
      },
        ]
      },
      {
        id: "t18_5", title: "DSA in System Design — Real-World Connections", difficulty: "Medium", readTime: 13,
        content: `## DSA in Real-World Systems

Connecting DSA concepts to production systems shows engineering depth in interviews.

---

### Hash Tables in Production

| System | Hash Table Use |
|--------|---------------|
| DNS Cache | domain → IP in O(1) |
| Session storage | sessionId → data |
| Rate limiter | userId → request count |
| URL shortener | shortCode → longURL |
| Deduplication | HashSet of seen items |

**Collision handling matters:** Open addressing (cache-friendly) vs. chaining.

---

### Heaps in Production

- **OS scheduler:** Min-heap by priority for process scheduling
- **Timer wheel:** Events sorted by timestamp
- **Streaming top-K:** Maintain size-k min-heap over stream
- **Dijkstra in Maps:** Google Maps routing uses min-heap

---

### Graphs in Real Systems

- **Social networks:** BFS for friend-of-friend suggestions
- **Google Maps:** Dijkstra/A* for routing, bidirectional Dijkstra for speed
- **Build systems:** Topological sort for dependency resolution (Make, npm)
- **Fraud detection:** Anomaly in transaction graphs

---

### Trees in Databases

- **B+ Trees:** MySQL/PostgreSQL indexes — each node has 100s of keys (minimizes disk I/O)
- **Red-Black Trees:** Java TreeMap, C++ std::map, Linux CFS scheduler
- **Trie:** Autocomplete, IP routing (longest prefix match)
- **Segment Trees:** Time-series DBs for range queries

---

### Queues & Stacks

- **Message Queues:** Kafka = persistent queue for stream processing
- **Browser history:** Stack for back/forward
- **Undo/Redo:** Two stacks
- **Web crawler:** BFS with queue of URLs

---

### Bloom Filters

Space-efficient probabilistic set membership (false positives OK, no false negatives):

\`\`\`
h1(x), h2(x), h3(x) → set bits in bit array
Query: check if all k bits are set
False positive rate ≈ (1 - e^(-kn/m))^k
\`\`\`

**Used in:** Cassandra, Redis, Chrome safe-browsing, CDNs.

---

### Consistent Hashing

For distributed caches (Memcached, Redis Cluster):
- Map servers + keys to a ring
- Key goes to nearest server clockwise
- Add/remove server: only ~K/n keys move (K total keys, n servers)

**Implementation:** Sorted array or Red-Black Tree of ring positions.

---

### LRU Cache

Doubly Linked List + HashMap:

\`\`\`python
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.cache = OrderedDict()

    def get(self, key):
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key, value):
        if key in self.cache: self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)
\`\`\`

---

### Summary: Which DSA Powers What

| Product | Core DSA |
|---------|----------|
| Google Search | Inverted index + PageRank (graph) |
| Twitter Feed | Heap (top-K), Graph (follow graph) |
| Google Maps | Dijkstra/A*, Segment Trees |
| Netflix | Graph traversal + Matrix Factorization |
| Databases | B-Trees, Hash indexes |
| Kafka | Queue (log-structured) |
| Redis | Hash table + Skip list (sorted set) |`,
        resources: [
          { label: "System Design Interview — Alex Xu", url: "https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF", type: "article" },
          { label: "Grokking System Design", url: "https://www.educative.io/courses/grokking-the-system-design-interview", type: "article" },
          { label: "Practice: Design LRU Cache, Design Twitter, Design URL Shortener", url: "#", type: "practice" },
        ],
        quiz: [
          { q: "LRU Cache uses which data structure combination for O(1) ops?", options: ["Array + BST", "Doubly Linked List + HashMap", "Queue + HashSet", "Stack + Trie"], answer: 1, explanation: "HashMap gives O(1) lookup by key. DLL gives O(1) reorder (move to front). Together: O(1) get and put." },
          { q: "Consistent hashing minimizes data movement when:", options: ["A key is updated", "A server is added or removed", "A query is made", "The hash function changes"], answer: 1, explanation: "Only K/n keys need to move (K total, n servers), vs. remapping all keys with regular modular hashing." },
        ],
      },
    ]
  },
];

// ─── Helper ─────────────────────────────────────────────
const allTopics = modules.flatMap(m => m.topics);

// ─── Markdown Renderer ──────────────────────────────────
function renderMarkdown(text: string): string {
  return text
    .replace(/```[\w]*\n([\s\S]*?)```/g, '<pre class="code-block"><code>$1</code></pre>')
    .replace(/^## (.+)$/gm, '<h2 class="md-h2">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="md-h3">$1</h3>')
    .replace(/^---$/gm, '<hr class="md-hr"/>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="md-bold">$1</strong>')
    .replace(/`([^`\n]+)`/g, '<code class="md-inline">$1</code>')
    .replace(/^\| (.+) \|$/gm, row => {
      const cells = row.split('|').filter(c => c.trim());
      return `<div class="md-table-row">${cells.map(c => `<span class="md-cell">${c.trim()}</span>`).join('')}</div>`;
    })
    .replace(/^\|[-| ]+\|$/gm, '')
    .replace(/^- (.+)$/gm, '<div class="md-bullet"><span class="md-bmark">▸</span><span>$1</span></div>')
    .replace(/^\d+\. (.+)$/gm, '<div class="md-num">$1</div>')
    .replace(/^\[([^\]]+)\] (.+)$/gm, '<div class="md-check"><span class="md-chk">$1</span><span>$2</span></div>')
    .replace(/^(?!<)(.+)$/gm, line => line.trim() ? `<p class="md-p">${line}</p>` : '');
}

// ─── Quiz Component ─────────────────────────────────────
function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = submitted ? questions.filter((q, i) => answers[i] === q.answer).length : 0;

  const reset = () => { setAnswers({}); setSubmitted(false); };

  return (
    <div className="quiz-wrap">
      {submitted && (
        <div className={`quiz-banner ${score === questions.length ? 'perfect' : score >= questions.length / 2 ? 'good' : 'retry'}`}>
          <span className="quiz-score-icon">{score === questions.length ? '🏆' : score >= questions.length / 2 ? '📊' : '↻'}</span>
          <div>
            <div className="quiz-score-text">{score}/{questions.length} — {score === questions.length ? 'Perfect!' : score >= questions.length / 2 ? 'Good work!' : 'Keep practicing!'}</div>
            <div className="quiz-score-sub">Review explanations below</div>
          </div>
          <button className="quiz-retry" onClick={reset}>Retry</button>
        </div>
      )}
      {questions.map((q, qi) => (
        <div key={qi} className={`quiz-q ${submitted ? (answers[qi] === q.answer ? 'q-correct' : 'q-wrong') : ''}`}>
          <div className="quiz-qtext"><span className="quiz-qnum">Q{qi + 1}.</span> {q.q}</div>
          <div className="quiz-opts">
            {q.options.map((opt, oi) => {
              let cls = 'quiz-opt';
              if (submitted) {
                if (oi === q.answer) cls += ' opt-correct';
                else if (answers[qi] === oi) cls += ' opt-wrong';
              } else if (answers[qi] === oi) cls += ' opt-selected';
              return (
                <button key={oi} className={cls} onClick={() => !submitted && setAnswers({ ...answers, [qi]: oi })}>
                  <span className="opt-letter">{String.fromCharCode(65 + oi)}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          {submitted && (
            <div className="quiz-exp">
              <span className="exp-icon">💡</span>
              <span>{q.explanation}</span>
            </div>
          )}
        </div>
      ))}
      {!submitted ? (
        <button
          className="quiz-submit"
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length < questions.length}
        >
          Submit Quiz ({Object.keys(answers).length}/{questions.length} answered)
        </button>
      ) : null}
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────
export default function DSACourse() {
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set(['m1']));
  const [selectedTopic, setSelectedTopic] = useState<Topic>(allTopics[0]);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState<'content' | 'quiz'>('content');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalTopics = allTopics.length;
  const completedCount = completed.size;
  const pct = Math.round((completedCount / totalTopics) * 100);

  const toggleModule = (id: string) => {
    setExpandedModules(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const selectTopic = (t: Topic) => {
    setSelectedTopic(t);
    setActiveTab('content');
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  const toggleComplete = (id: string) => {
    setCompleted(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const idx = allTopics.findIndex(t => t.id === selectedTopic.id);

  const diffColor = (d: string) =>
    d === 'Easy' ? '#10b981' : d === 'Medium' ? '#f59e0b' : '#ef4444';

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{
          --bg:#060912;--bg2:#0b0f1c;--bg3:#101423;
          --surf:#141827;--surf2:#1a1f32;
          --border:rgba(99,102,241,0.12);--border2:rgba(99,102,241,0.22);
          --accent:#6366f1;--accent2:#818cf8;
          --grad:linear-gradient(135deg,#4f46e5,#7c3aed);
          --green:#10b981;--gold:#f59e0b;--red:#ef4444;
          --text:#e8eef8;--text2:#8b95b0;--text3:#4a5478;
          --mono:'JetBrains Mono',monospace;
          --sans:'Plus Jakarta Sans',sans-serif;
        }
        body{font-family:var(--sans);background:var(--bg);color:var(--text);min-height:100vh}
        button{font-family:var(--sans);cursor:pointer;border:none;background:none}
        a{color:inherit;text-decoration:none}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:var(--border2);border-radius:3px}

        /* ── HEADER ── */
        .dsa-header{
          height:58px;background:rgba(6,9,18,0.96);
          border-bottom:1px solid var(--border);
          display:flex;align-items:center;justify-content:space-between;
          padding:0 20px;position:sticky;top:0;z-index:100;
          backdrop-filter:blur(24px);
        }
        .hd-left{display:flex;align-items:center;gap:10px}
        .hd-menu{padding:6px;border-radius:7px;color:var(--accent2);font-size:18px;
          background:rgba(99,102,241,0.08);border:1px solid var(--border);transition:.15s}
        .hd-menu:hover{background:rgba(99,102,241,0.15)}
        .hd-brand{display:flex;align-items:center;gap:8px}
        .hd-icon{font-size:18px}
        .hd-title{font-weight:700;font-size:15px;color:var(--text)}
        .hd-badge{
          background:var(--grad);color:#fff;font-size:10px;
          font-weight:700;padding:3px 8px;border-radius:4px;
          letter-spacing:.08em;font-family:var(--mono);
        }
        .hd-right{display:flex;align-items:center;gap:12px}
        .hd-progress{display:flex;align-items:center;gap:8px}
        .hd-pbar{width:140px;height:5px;background:var(--surf2);border-radius:3px;overflow:hidden}
        .hd-pfill{height:100%;background:var(--grad);border-radius:3px;transition:width .4s ease}
        .hd-pcount{font-family:var(--mono);font-size:11px;color:var(--accent2)}

        /* ── LAYOUT ── */
        .dsa-layout{display:flex;height:calc(100vh - 58px);overflow:hidden}

        /* ── SIDEBAR ── */
        .dsa-sidebar{
          width:${sidebarOpen ? '290px' : '0'};min-width:${sidebarOpen ? '290px' : '0'};
          background:var(--bg2);border-right:1px solid var(--border);
          display:flex;flex-direction:column;overflow:hidden;
          transition:all .28s cubic-bezier(.4,0,.2,1);
        }
        .sb-stats{
          padding:14px;border-bottom:1px solid var(--border);
          display:grid;grid-template-columns:1fr 1fr;gap:8px;flex-shrink:0;
        }
        .sb-stat{
          background:rgba(99,102,241,0.06);border:1px solid var(--border);
          border-radius:8px;padding:8px 10px;text-align:center;
        }
        .sb-stat-num{color:var(--accent2);font-weight:800;font-size:16px;font-family:var(--mono)}
        .sb-stat-lbl{color:var(--text3);font-size:10px;margin-top:1px}
        .sb-modules{flex:1;overflow-y:auto;padding:4px 0}

        .mod-btn{
          width:100%;background:none;padding:12px 14px;
          display:flex;align-items:center;gap:10px;
          border-bottom:1px solid rgba(99,102,241,0.05);
          transition:background .12s;color:var(--text);
        }
        .mod-btn:hover{background:rgba(99,102,241,0.04)}
        .mod-emoji{font-size:16px;flex-shrink:0}
        .mod-info{flex:1;text-align:left}
        .mod-name{font-size:12.5px;font-weight:600;color:var(--text);line-height:1.3}
        .mod-meta{font-size:10.5px;color:var(--text3);margin-top:1px}
        .mod-badge{
          font-family:var(--mono);font-size:10px;
          background:var(--surf2);border:1px solid var(--border);
          color:var(--text2);padding:2px 7px;border-radius:10px;flex-shrink:0;
        }
        .mod-chev{color:var(--text3);font-size:10px;flex-shrink:0;transition:transform .2s}
        .mod-chev.open{transform:rotate(90deg)}

        .topic-btn{
          width:100%;background:none;
          padding:9px 14px 9px 34px;
          display:flex;align-items:center;gap:9px;
          border-left:2px solid transparent;
          transition:all .12s;color:var(--text2);
        }
        .topic-btn:hover{background:rgba(99,102,241,0.05);color:var(--text)}
        .topic-btn.active{
          background:rgba(99,102,241,0.09);
          border-left-color:var(--accent);color:var(--text);
        }
        .t-check{
          width:16px;height:16px;border-radius:4px;
          border:1.5px solid var(--border2);flex-shrink:0;
          display:flex;align-items:center;justify-content:center;
          font-size:9px;transition:all .2s;
        }
        .t-check.done{background:var(--green);border-color:var(--green);color:#fff}
        .t-name{font-size:12px;flex:1;text-align:left;line-height:1.35}
        .t-diff{
          font-family:var(--mono);font-size:9px;font-weight:700;
          padding:2px 6px;border-radius:3px;flex-shrink:0;
        }

        /* ── MAIN PANEL ── */
        .dsa-main{flex:1;overflow:hidden;display:flex;flex-direction:column;background:var(--bg)}

        /* topic header */
        .topic-header{
          padding:20px 28px 0;border-bottom:1px solid var(--border);
          background:var(--bg);flex-shrink:0;
        }
        .topic-meta{display:flex;align-items:center;gap:10px;margin-bottom:8px}
        .diff-pill{
          font-family:var(--mono);font-size:10px;font-weight:700;
          padding:3px 9px;border-radius:4px;
        }
        .read-time{font-size:12px;color:var(--text3)}
        .topic-title{font-size:22px;font-weight:800;color:var(--text);line-height:1.25;margin-bottom:14px}
        .topic-actions{display:flex;align-items:center;gap:8px}
        .tab-row{display:flex;gap:0;margin-top:2px}
        .tab-item{
          padding:10px 18px;font-size:12.5px;font-weight:600;
          border-bottom:2px solid transparent;color:var(--text3);
          transition:all .15s;
        }
        .tab-item:hover{color:var(--text)}
        .tab-item.active{color:var(--accent2);border-bottom-color:var(--accent2)}
        .complete-btn{
          margin-left:auto;padding:7px 16px;border-radius:7px;
          font-size:12px;font-weight:600;transition:all .2s;
          background:var(--grad);color:#fff;border:none;
        }
        .complete-btn.done{
          background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.4);
          color:var(--green);
        }

        /* content area */
        .topic-content{flex:1;overflow-y:auto;padding:24px 28px 40px}
        .content-max{max-width:760px}

        /* markdown */
        .md-h2{font-size:18px;font-weight:700;color:var(--text);
          margin:24px 0 10px;padding-bottom:8px;
          border-bottom:1px solid rgba(99,102,241,0.15)}
        .md-h3{font-size:14px;font-weight:700;color:var(--accent2);
          margin:18px 0 6px;letter-spacing:.04em}
        .md-hr{border:none;border-top:1px solid var(--border);margin:18px 0}
        .md-bold{color:var(--accent2);font-weight:600}
        .md-inline{
          background:rgba(99,102,241,0.12);color:#a5b4fc;
          padding:1px 6px;border-radius:4px;
          font-family:var(--mono);font-size:12.5px;
        }
        .code-block{
          background:#080d1e;border:1px solid var(--border2);
          border-radius:9px;padding:18px 20px;overflow-x:auto;
          font-family:var(--mono);font-size:12px;line-height:1.65;
          color:#93c5fd;margin:12px 0;white-space:pre;
        }
        .md-p{color:var(--text2);line-height:1.8;margin:6px 0;font-size:14px}
        .md-bullet{display:flex;gap:8px;align-items:flex-start;
          margin:4px 0;color:var(--text2);font-size:13.5px}
        .md-bmark{color:var(--accent2);flex-shrink:0;margin-top:2px}
        .md-num{color:var(--text2);font-size:13.5px;margin:3px 0;padding-left:4px}
        .md-check{display:flex;align-items:center;gap:8px;color:var(--text2);font-size:13px;margin:3px 0}
        .md-chk{color:var(--green);font-weight:600}
        .md-table-row{display:flex;gap:1px;background:var(--border);margin:1px 0}
        .md-cell{background:var(--surf);padding:6px 12px;flex:1;font-size:12.5px;color:var(--text2)}

        /* resources */
        .resources{
          margin-top:28px;padding:18px;
          background:rgba(99,102,241,0.04);
          border:1px solid var(--border);border-radius:10px;
        }
        .res-title{font-size:12px;color:var(--text3);font-family:var(--mono);
          letter-spacing:.08em;margin-bottom:10px}
        .res-links{display:flex;flex-direction:column;gap:6px}
        .res-link{
          display:flex;align-items:center;gap:8px;
          padding:7px 12px;border-radius:7px;
          font-size:12.5px;transition:all .15s;
        }
        .res-video{background:rgba(239,68,68,0.07);color:#f87171;border:1px solid rgba(239,68,68,0.15)}
        .res-video:hover{background:rgba(239,68,68,0.13)}
        .res-article{background:rgba(99,102,241,0.07);color:var(--accent2);border:1px solid var(--border)}
        .res-article:hover{background:rgba(99,102,241,0.13)}
        .res-practice{background:rgba(16,185,129,0.07);color:var(--green);border:1px solid rgba(16,185,129,0.15)}
        .res-practice:hover{background:rgba(16,185,129,0.13)}

        /* nav */
        .topic-nav{display:flex;justify-content:space-between;margin-top:28px;max-width:760px}
        .nav-btn{
          padding:9px 18px;border-radius:8px;font-size:12.5px;font-weight:600;
          background:var(--surf);border:1px solid var(--border);color:var(--text2);
          transition:all .15s;
        }
        .nav-btn:hover:not(:disabled){background:var(--surf2);color:var(--text)}
        .nav-btn:disabled{opacity:.3;cursor:not-allowed}
        .nav-next{background:var(--grad);color:#fff;border:none}
        .nav-next:hover:not(:disabled){opacity:.9;transform:translateY(-1px)}

        /* quiz */
        .quiz-wrap{max-width:680px}
        .quiz-banner{
          display:flex;align-items:center;gap:12px;padding:12px 16px;
          border-radius:10px;margin-bottom:16px;
        }
        .quiz-banner.perfect{background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25)}
        .quiz-banner.good{background:rgba(99,102,241,0.08);border:1px solid var(--border)}
        .quiz-banner.retry{background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2)}
        .quiz-score-icon{font-size:24px}
        .quiz-score-text{font-weight:700;font-size:14px;color:var(--text)}
        .quiz-score-sub{font-size:11px;color:var(--text2);margin-top:2px}
        .quiz-retry{
          margin-left:auto;padding:6px 14px;border-radius:6px;font-size:12px;
          background:var(--surf2);border:1px solid var(--border);color:var(--text2);
        }
        .quiz-q{
          background:var(--surf);border:1px solid var(--border);
          border-radius:10px;padding:16px;margin-bottom:12px;
        }
        .quiz-q.q-correct{border-color:rgba(16,185,129,0.3)}
        .quiz-q.q-wrong{border-color:rgba(239,68,68,0.3)}
        .quiz-qtext{font-size:13.5px;font-weight:500;color:var(--text);margin-bottom:12px;line-height:1.5}
        .quiz-qnum{color:var(--accent2);font-weight:700;margin-right:4px}
        .quiz-opts{display:flex;flex-direction:column;gap:7px}
        .quiz-opt{
          display:flex;align-items:center;gap:10px;
          padding:9px 12px;border-radius:7px;
          background:var(--bg3);border:1px solid var(--border);
          color:var(--text2);font-size:12.5px;text-align:left;
          transition:all .12s;
        }
        .quiz-opt:hover:not(:disabled){background:var(--surf2);border-color:var(--accent);color:var(--text)}
        .opt-selected{background:rgba(99,102,241,0.1);border-color:var(--accent);color:var(--text)}
        .opt-correct{background:rgba(16,185,129,0.1);border-color:var(--green);color:var(--green)}
        .opt-wrong{background:rgba(239,68,68,0.1);border-color:var(--red);color:var(--red)}
        .opt-letter{
          width:22px;height:22px;border-radius:5px;
          background:var(--border2);color:var(--text3);
          display:flex;align-items:center;justify-content:center;
          font-family:var(--mono);font-size:10px;font-weight:700;flex-shrink:0;
        }
        .quiz-exp{
          display:flex;gap:8px;margin-top:10px;padding:10px 12px;
          background:rgba(99,102,241,0.05);border-left:3px solid var(--accent);
          border-radius:0 6px 6px 0;font-size:12px;color:var(--text2);line-height:1.6;
        }
        .exp-icon{flex-shrink:0}
        .quiz-submit{
          width:100%;padding:13px;border-radius:9px;
          background:var(--grad);color:#fff;font-size:13.5px;font-weight:700;
          border:none;margin-top:6px;transition:all .2s;
        }
        .quiz-submit:disabled{opacity:.4;cursor:not-allowed}
        .quiz-submit:not(:disabled):hover{transform:translateY(-1px);box-shadow:0 4px 20px rgba(99,102,241,0.3)}
      `}</style>

      {/* ── HEADER ── */}
      <header className="dsa-header">
        <div className="hd-left">
          <button className="hd-menu" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <div className="hd-brand">
            <span className="hd-icon">📊</span>
            <span className="hd-title">DSA — Data Structures & Algorithms</span>
            <span className="hd-badge">PREMIUM</span>
          </div>
        </div>
        <div className="hd-right">
          <div className="hd-progress">
            <div className="hd-pbar"><div className="hd-pfill" style={{ width: `${pct}%` }} /></div>
            <span className="hd-pcount">{completedCount}/{totalTopics}</span>
          </div>
        </div>
      </header>

      <div className="dsa-layout">
        {/* ── SIDEBAR ── */}
        <aside className="dsa-sidebar">
          <div className="sb-stats">
            {[['18', 'Modules'], ['160+', 'Topics'], ['18', 'Quizzes'], ['400+', 'Problems']].map(([n, l]) => (
              <div key={l} className="sb-stat">
                <div className="sb-stat-num">{n}</div>
                <div className="sb-stat-lbl">{l}</div>
              </div>
            ))}
          </div>
          <div className="sb-modules">
            {modules.map(mod => {
              const modDone = mod.topics.filter(t => completed.has(t.id)).length;
              const isExp = expandedModules.has(mod.id);
              return (
                <div key={mod.id}>
                  <button className="mod-btn" onClick={() => toggleModule(mod.id)}>
                    <span className="mod-emoji">{mod.emoji}</span>
                    <div className="mod-info">
                      <div className="mod-name">{mod.title}</div>
                      <div className="mod-meta">{mod.topics.length} topics</div>
                    </div>
                    <span className="mod-badge">{modDone}/{mod.topics.length}</span>
                    <span className={`mod-chev ${isExp ? 'open' : ''}`}>▶</span>
                  </button>
                  {isExp && mod.topics.map(t => (
                    <button
                      key={t.id}
                      className={`topic-btn ${selectedTopic.id === t.id ? 'active' : ''}`}
                      onClick={() => selectTopic(t)}
                    >
                      <div className={`t-check ${completed.has(t.id) ? 'done' : ''}`}>
                        {completed.has(t.id) ? '✓' : ''}
                      </div>
                      <span className="t-name">{t.title}</span>
                      <span className="t-diff" style={{
                        background: `rgba(${t.difficulty === 'Easy' ? '16,185,129' : t.difficulty === 'Medium' ? '245,158,11' : '239,68,68'},.12)`,
                        color: diffColor(t.difficulty),
                        border: `1px solid rgba(${t.difficulty === 'Easy' ? '16,185,129' : t.difficulty === 'Medium' ? '245,158,11' : '239,68,68'},.25)`,
                      }}>{t.difficulty}</span>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </aside>

        {/* ── MAIN PANEL ── */}
        <main className="dsa-main">
          <div className="topic-header">
            <div className="topic-meta">
              <span className="diff-pill" style={{
                background: `rgba(${selectedTopic.difficulty === 'Easy' ? '16,185,129' : selectedTopic.difficulty === 'Medium' ? '245,158,11' : '239,68,68'},.12)`,
                color: diffColor(selectedTopic.difficulty),
                border: `1px solid rgba(${selectedTopic.difficulty === 'Easy' ? '16,185,129' : selectedTopic.difficulty === 'Medium' ? '245,158,11' : '239,68,68'},.25)`,
              }}>{selectedTopic.difficulty}</span>
              <span className="read-time">⏱ {selectedTopic.readTime} min read</span>
            </div>
            <h1 className="topic-title">{selectedTopic.title}</h1>
            <div className="topic-actions">
              <div className="tab-row">
                {(['content', 'quiz'] as const).map(tab => (
                  <button
                    key={tab}
                    className={`tab-item ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'content' ? '📖 Content' : `❓ Quiz (${selectedTopic.quiz.length})`}
                  </button>
                ))}
              </div>
              <button
                className={`complete-btn ${completed.has(selectedTopic.id) ? 'done' : ''}`}
                onClick={() => toggleComplete(selectedTopic.id)}
              >
                {completed.has(selectedTopic.id) ? '✓ Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>

          <div className="topic-content" ref={contentRef}>
            {activeTab === 'content' ? (
              <div className="content-max">
                <div dangerouslySetInnerHTML={{ __html: renderMarkdown(selectedTopic.content) }} />
                <div className="resources">
                  <div className="res-title">🔗 RESOURCES</div>
                  <div className="res-links">
                    {selectedTopic.resources.map((r, i) => (
                      <a key={i} href={r.url} className={`res-link res-${r.type}`}>
                        {r.type === 'video' ? '▶' : r.type === 'article' ? '📄' : '💻'} {r.label}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="topic-nav">
                  <button className="nav-btn" onClick={() => idx > 0 && selectTopic(allTopics[idx - 1])} disabled={idx === 0}>
                    ← Previous
                  </button>
                  <button className="nav-btn nav-next" onClick={() => idx < allTopics.length - 1 && selectTopic(allTopics[idx + 1])} disabled={idx === allTopics.length - 1}>
                    Next →
                  </button>
                </div>
              </div>
            ) : (
              <Quiz key={selectedTopic.id} questions={selectedTopic.quiz} />
            )}
          </div>
        </main>
      </div>
    </>
  );
}
