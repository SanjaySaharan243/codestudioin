// @ts-nocheck
// DSA -- Complete Placement Preparation in C++
// Premium Syllabus | 12 Modules
// Auto-generated data file

export const rawDsaPlacementModules = [
  {
    id: "m1",
    title: "DSA Foundations & C++ Toolkit",
    emoji: "🧰",
    topics: [
      {
        id: "t1_1",
        title: "What Are Data Structures and Algorithms?",
        difficulty: "Easy",
        readTime: 12,
        content: `## What Are Data Structures and Algorithms?

### Learning objective

By the end of this topic, you will be able to:

- Clearly define **data structure** and **algorithm** in your own words.
- Explain why the same problem can have multiple solutions with different performance.
- Recognize real-world examples of data structures and algorithms.
- Understand how this course is structured and how to use it effectively.

### Definition

**Data structure:** A way of organizing and storing data so that we can perform operations like access, insertion, deletion, searching, and updating efficiently.

**Algorithm:** A step-by-step procedure or a set of rules to solve a problem in a finite amount of time.

Think of it this way:

- **Data structure** = how you arrange your books on a shelf.
- **Algorithm** = the method you use to find a specific book quickly.

If your books are randomly thrown on a table, finding one will take longer. If they are arranged by subject and then alphabetically, you can find them much faster. The arrangement is the data structure; the method of searching is the algorithm.

### Why do we need them?

Consider this simple problem: *Given a list of student roll numbers, check whether a particular roll number exists.*

**Naive approach (no special structure):**
- Store roll numbers in a simple list.
- To check if 205 exists, start from the first element and go one by one.
- This works, but if you have 10,000 students, in the worst case you may check all 10,000 entries.

**Better approach (with a good data structure):**
- Store roll numbers in a hash set.
- Checking existence becomes almost instantaneous, regardless of how many students there are.

Same problem, different data structure -> very different performance.

### Real-world analogies

| Real-world scenario | Data structure | Algorithm |
|---|---|---|
| Contacts in your phone | List / Hash map | Search by name or number |
| Browser history | Stack (back button) | Push new page, pop on back |
| GPS route finding | Graph (roads, intersections) | Shortest path algorithm (e.g., Dijkstra) |
| Autocomplete in search | Trie (prefix tree) | Prefix search |
| Print queue in a lab | Queue | First-come, first-served scheduling |

These are not abstract ideas; they are used in every app and website you use daily.

### Input -> Data Structure -> Algorithm -> Output

A simple mental model:

\`\`\`text
Input (raw data)
      |
Data Structure (organized form)
      |
Algorithm (steps to solve the problem)
      |
Output (answer)
\`\`\`

**Example:** Find the maximum element in an array.

- **Input:** \`[7, 2, 9, 4]\`
- **Data structure:** Array (already given)
- **Algorithm:**
  1. Assume first element is maximum.
  2. Traverse the array.
  3. Update maximum whenever a larger element is found.
- **Output:** \`9\`

### Why "working code" is not always "good code"

In interviews and coding rounds, your code must be:

1. **Correct** -- gives right output for all valid inputs.
2. **Efficient** -- runs within time and memory limits.
3. **Readable** -- easy for others (and you) to understand and debug.
4. **Robust** -- handles edge cases and large inputs gracefully.

A brute-force solution that takes 10 seconds for one test case is not acceptable when the time limit is 1 second. That is why we study data structures and algorithms: to write code that scales.

### How this course is structured

This DSA course is built around patterns that repeatedly appear in coding rounds:

- Two pointers
- Sliding window
- Binary search (including binary search on answer)
- Recursion and backtracking templates
- Tree and graph traversals
- Dynamic programming families (1D, 2D, knapsack, etc.)

Each module moves from: **Idea -> Recognition cue -> Template -> Practice problems.**

Instead of a random collection of problems, you will learn to recognize the pattern in the first minute of reading a question. That is what separates candidates who solve 3 problems from those who solve 1 in a 90-minute round.

### Quick self-check (no code needed)

Answer these in your own words:

1. What is a data structure? Give one real-life example.
2. What is an algorithm? Give one everyday-life example.
3. Why can the same problem have multiple solutions with different performance?
4. Name one situation where a bad data structure choice can slow down an app.

If you can answer these clearly, you are ready for the next topic.`,
        resources: [{ label: "Big-O Cheat Sheet", url: "https://www.bigocheatsheet.com/", type: "article" }],
        quiz: [
          {
            q: "What best describes the relationship between a data structure and an algorithm?",
            options: [
              "They are the same thing",
              "A data structure organizes data; an algorithm is the set of steps that operates on it",
              "An algorithm always requires a database",
              "A data structure is only relevant for graphs",
            ],
            answer: 1,
            explanation:
              "A data structure organizes/stores data efficiently; an algorithm is the step-by-step procedure used to solve a problem, often operating on that data structure.",
          },
        ],
      },
      {
        id: "t1_2",
        title: "How to Read Problem Statements Like an Interviewer",
        difficulty: "Easy",
        readTime: 14,
        content: `## How to Read Problem Statements Like an Interviewer

### Learning objective

After this topic, you will be able to:

- Systematically read and interpret any DSA problem statement.
- Extract constraints and map them to acceptable time complexities.
- Identify hidden assumptions (duplicates, negatives, empty input, etc.).
- Build small examples before coding.

### A fixed process for every problem

Use this 9-step checklist every single time.

1. **Identify input and output**
   - What is given? (array, string, graph, number, etc.)
   - What must you return? (boolean, integer, list, count, etc.)
2. **Extract constraints**
   - Size of input: \`n\`, \`m\`, length of string, number of nodes, etc.
   - Value range: e.g., \`0 <= arr[i] <= 10^9\`
   - Time limit: usually 1-2 seconds in contests; in interviews, implied.
3. **Check whether order matters**
   - Does the problem care about original order?
   - Can you sort the input?
4. **Check for duplicates**
   - Are duplicate values allowed?
   - Do you need to handle them specially?
5. **Edge-value possibilities**
   - Negative numbers? Zero? Very large values (risk of overflow)? Empty input?
6. **Create small examples manually**
   - Make 2-3 tiny examples and solve them by hand.
   - Include at least one edge case (e.g., \`n = 1\`).
7. **Write a brute-force solution first (in your mind or on paper)**
   - What is the simplest way to solve it, even if slow? This becomes your baseline.
8. **Identify the bottleneck**
   - Which part makes it slow? Nested loops? Repeated scans? Re-computation?
9. **Think of patterns and optimizations**
   - Can sorting help? Can hashing reduce repeated work? Is this a two-pointer, sliding window, binary search, or DP problem?

### Constraint-to-complexity guide

This is one of the most important mental tools in interviews.

| Input size (n) | Usually acceptable complexity | Typical techniques |
|---|---|---|
| n <= 20 | O(2^n), O(n!) | Recursion, backtracking, bitmasking |
| n <= 500 | O(n^3) may be possible | DP on 3 parameters, Floyd-Warshall |
| n <= 10^4 | O(n^2) can sometimes work | DP on 2 parameters, simple nested loops |
| n <= 10^5 | O(n log n) or O(n) preferred | Sorting + linear scan, hashing, two pointers |
| n <= 10^6 | Usually O(n) | Single pass, prefix sums, sliding window |
| Very large range, few distinct values | O(k log k) or O(k) where k = distinct values | Hashing, coordinate compression |

**Example 1:** \`n <= 10^5\`, time limit 1 second. A nested loop solution with O(n^2) will do around 10^10 operations in the worst case, which is far too slow. You must aim for O(n log n) or O(n).

**Example 2:** \`n <= 20\`, find all subsets. Here, O(2^n) is fine because 2^20 is about 10^6, which easily runs within a second.

### Hidden assumptions to always check

Interviewers often leave some details implicit. Train yourself to ask or assume carefully:

- Can the array be empty? Can \`n = 1\`? Are values sorted?
- Are there negative numbers? Can the answer be -1 or 0?
- Is the graph connected? Can there be cycles?
- Are strings only lowercase English letters, or can they contain spaces/special characters?

If you are in a live interview, it is perfectly fine to ask:
> "Can the input array be empty?"
> "Are the values guaranteed to fit in a 32-bit integer?"
> "Is the graph connected, or can there be multiple components?"

### Worked example: interpreting a problem

**Problem statement (simplified):** Given an array of \`n\` integers, find the maximum sum of any contiguous subarray.

**Step 1 -- Input and output:** Input: array \`arr\` of size \`n\`. Output: a single integer -- maximum subarray sum.

**Step 2 -- Constraints:** Assume \`1 <= n <= 10^5\`, \`-10^9 <= arr[i] <= 10^9\`. This suggests O(n^2) is too slow; aim for O(n).

**Step 3 -- Order matters:** Yes, "contiguous subarray" depends on original order. You cannot sort.

**Step 4 -- Duplicates:** Allowed, but not special.

**Step 5 -- Edge values:** Negative numbers: yes. All negatives possible: yes. Large values: risk of overflow if you sum many elements -> use \`long long\` in C++.

**Step 6 -- Small examples:**
- \`[1, 2, 3]\` -> max subarray sum = 6 (entire array).
- \`[-2, 1, -3, 4, -1, 2, 1, -5, 4]\` -> answer is 6 from subarray \`[4, -1, 2, 1]\`.
- \`[-5, -2, -9]\` -> answer is -2 (single element).

**Step 7 -- Brute force:**

\`\`\`text
for each start i:
    for each end j >= i:
        compute sum from i to j
        update maximum
\`\`\`

This is O(n^2) or O(n^3) depending on implementation.

**Step 8 -- Bottleneck:** Repeatedly recomputing sums is wasteful.

**Step 9 -- Pattern:** This is a classic Kadane's algorithm problem (1D DP / greedy). It can be solved in O(n) using a running sum. You do not need to know Kadane's yet; the point is to see how reading the problem guides you toward an efficient pattern.

### Practice: interpret these (no code)

For each, write down: input/output, key constraints, one or two small examples, whether sorting is allowed, and any tricky edge cases.

1. Given a string, check if it is a palindrome.
2. Given an array, find if there exist two numbers whose sum is \`k\`.
3. Given \`n\` jobs with start and end times, find the maximum number of non-overlapping jobs.

Doing this mental exercise consistently will make your coding much faster and more accurate.`,
        resources: [],
        quiz: [
          {
            q: "If a problem has n <= 10^5 and a 1-second time limit, which complexity is generally safe?",
            options: ["O(2^n)", "O(n^3)", "O(n log n)", "O(n^2)"],
            answer: 2,
            explanation:
              "For n up to 10^5, O(n log n) or O(n) is typically required; O(n^2) (10^10 ops) is usually too slow.",
          },
        ],
      },
      {
        id: "t1_3",
        title: "Time Complexity: Big-O, Big-Theta, Big-Omega",
        difficulty: "Medium",
        readTime: 16,
        content: `## Time Complexity: Big-O, Big-Theta, Big-Omega

### Learning objective

After this topic, you will be able to:

- Explain what time complexity measures.
- Distinguish between Big-O, Big-Omega, and Big-Theta.
- Analyze simple loops and nested loops.
- Justify complexity choices in an interview.

### Intuition: why measure complexity?

Suppose you have two solutions for the same problem:

- Solution A takes 0.001 seconds for n = 100, but 10 seconds for n = 10^5.
- Solution B takes 0.002 seconds for n = 100, and 0.2 seconds for n = 10^5.

For small inputs, both feel instant. For large inputs, B is clearly better. Time complexity describes how runtime grows as input size grows, ignoring machine-specific constants.

### Formal definitions (plain English)

Let \`f(n)\` be the number of basic operations an algorithm performs for input size \`n\`.

- **Big-O (O): Upper bound.** "The algorithm will never take more than some constant times g(n) for large n." Used mostly to describe worst-case behavior.
- **Big-Omega (Omega): Lower bound.** "The algorithm will take at least some constant times g(n) for large n." Describes best-case or minimum work.
- **Big-Theta (Theta): Tight bound.** "The algorithm's growth is both upper- and lower-bounded by g(n)." Used when best and worst cases grow at the same rate.

You do not need to memorize formal inequalities for interviews; you need the intuition and ability to apply them.

### Common complexity classes

| Complexity | Name | Typical example |
|---|---|---|
| O(1) | Constant | Access \`arr[i]\` |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Single traversal |
| O(n log n) | Linearithmic | Merge sort, \`std::sort\` |
| O(n^2) | Quadratic | Two nested loops |
| O(2^n) | Exponential | Generating all subsets |
| O(n!) | Factorial | Generating all permutations |

In interviews, you will mostly reason about O(1), O(log n), O(n), O(n log n), O(n^2), and sometimes O(2^n).

### Analyzing simple code

**Example 1: Single loop**

\`\`\`cpp
int sum = 0;

for (int i = 0; i < n; i++) {
    sum += arr[i];
}
\`\`\`

The loop runs \`n\` times. Each iteration does constant work. Time complexity: **O(n)**.

**Example 2: Nested loops**

\`\`\`cpp
int count = 0;

for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        count++;
    }
}
\`\`\`

Outer loop: \`n\` iterations. Inner loop: \`n\` iterations for each outer iteration. Total operations: \`n * n = n^2\`. Time complexity: **O(n^2)**.

**Example 3: Triangular nested loops**

\`\`\`cpp
int count = 0;

for (int i = 0; i < n; i++) {
    for (int j = i; j < n; j++) {
        count++;
    }
}
\`\`\`

Number of operations: \`n + (n-1) + (n-2) + ... + 1 = n(n+1)/2\`. This is still **O(n^2)** because constants and lower-order terms are ignored.

### Best, average, and worst case

Consider linear search:

\`\`\`cpp
int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}
\`\`\`

- **Best case:** Target is at index 0 -> Omega(1).
- **Worst case:** Target not present or at last index -> O(n).
- **Average case:** On average, you check about n/2 elements -> still O(n).

For merge sort: Best, average, and worst case are all **Theta(n log n)** because the algorithm structure does not change with input order.

### Ignoring constants and lower-order terms

Time complexity focuses on growth rate, not exact operation counts.

- \`3n + 5\` -> O(n)
- \`0.1n^2 + 50n + 1000\` -> O(n^2)
- \`n^3 + n^2 + n\` -> O(n^3)

Constants like 3, 0.1, and lower-order terms like 50n become insignificant as n grows very large.

### Complexity of common operations (preview)

| Operation | Typical complexity |
|---|---|
| Access array by index | O(1) |
| Push to end of vector | O(1) amortized |
| Insert in middle of vector | O(n) |
| \`std::sort\` on n elements | O(n log n) |
| Linear search in array | O(n) |
| Binary search in sorted array | O(log n) |
| Search in \`map\` / \`set\` | O(log n) |
| Search in \`unordered_map\` / \`unordered_set\` | O(1) average, O(n) worst |

These will be covered in detail in the STL topic.

### How to explain complexity in an interview

A strong answer has three parts: state the complexity clearly, justify briefly (loops, recursion depth, data structure operations), and mention trade-offs if relevant (time vs space).

> "This solution runs in O(n log n) time because we sort the array once (O(n log n)) and then do a single linear scan (O(n)). The dominant term is O(n log n). It uses O(1) extra space if we sort in-place."

### Quick practice (no code)

Determine the time complexity:

1. A loop from 1 to n.
2. Two nested loops, both from 1 to n.
3. A loop from 1 to n, and inside it a loop from 1 to i.
4. Binary search on a sorted array of size n.
5. Generating all subsets of an array of size n.

**Answers:** 1) O(n)  2) O(n^2)  3) O(n^2) (triangular pattern)  4) O(log n)  5) O(2^n)`,
        resources: [{ label: "Big-O Cheat Sheet", url: "https://www.bigocheatsheet.com/", type: "article" }],
        quiz: [
          {
            q: "A loop from 1 to n, with an inner loop from 1 to i (triangular pattern), has time complexity:",
            options: ["O(n)", "O(n log n)", "O(n^2)", "O(2^n)"],
            answer: 2,
            explanation:
              "The total operations sum to n(n+1)/2, which simplifies to O(n^2) after dropping constants and lower-order terms.",
          },
        ],
      },
      {
        id: "t1_4",
        title: "Space Complexity and Memory Analysis",
        difficulty: "Easy",
        readTime: 10,
        content: `## Space Complexity and Memory Analysis

### Learning objective

After this topic, you will be able to:

- Define space complexity and auxiliary space.
- Distinguish between input space and extra memory.
- Analyze space usage of iterative and recursive solutions.
- Reason about in-place algorithms.

### Key definitions

- **Input space:** Memory used to store the input itself.
- **Auxiliary space:** Extra memory used by the algorithm, excluding input.
- **Space complexity:** Total memory used as a function of input size, often focusing on auxiliary space in interviews.
- **In-place algorithm:** Uses O(1) auxiliary space (ignoring recursion stack in many discussions).

### Example: reversing an array

**In-place version**

\`\`\`cpp
void reverseInPlace(vector<int>& arr) {
    int left = 0;
    int right = (int)arr.size() - 1;

    while (left < right) {
        swap(arr[left], arr[right]);
        left++;
        right--;
    }
}
\`\`\`

Time: O(n). Auxiliary space: O(1) (just two pointers)

**Using extra array**

\`\`\`cpp
vector<int> reverseWithExtra(const vector<int>& arr) {
    int n = (int)arr.size();
    vector<int> result(n);

    for (int i = 0; i < n; i++) {
        result[i] = arr[n - 1 - i];
    }

    return result;
}
\`\`\`

Time: O(n). Auxiliary space: O(n) (new vector of size n)

Both are correct, but the in-place version is more memory-efficient.

### Recursion and stack space

Each recursive call uses stack memory.

**Example: recursive sum**

\`\`\`cpp
long long recursiveSum(const vector<int>& arr, int index) {
    if (index == (int)arr.size()) {
        return 0;
    }

    return arr[index] + recursiveSum(arr, index + 1);
}
\`\`\`

Time: O(n). Auxiliary space: O(n) due to recursion stack depth.

In interviews, it is good to mention: "This recursive solution uses O(n) extra space for the call stack. An iterative version could reduce this to O(1)."

### When space matters

- Embedded systems or memory-constrained environments.
- Very large inputs where O(n) extra memory may cause memory limit exceeded (MLE).
- When comparing two solutions with similar time but different space.

Often, a small increase in space (like using a hash map) is worth a large decrease in time (from O(n^2) to O(n)).

### Quick practice

1. What is the auxiliary space of a standard iterative linear search?
2. What is the auxiliary space of merge sort (typical implementation)?
3. Is quick sort in-place? (Think about swaps and recursion stack.)

**Answers (brief):** 1) O(1)  2) O(n) (for temporary arrays during merge)  3) In-place in terms of array swaps (O(log n) stack on average), but not strictly O(1) due to recursion.`,
        resources: [],
        quiz: [
          {
            q: "A recursive function that recurses n times before returning uses how much auxiliary stack space?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
            answer: 2,
            explanation:
              "Each pending recursive call remains on the call stack until it returns, so a recursion depth of n uses O(n) auxiliary space.",
          },
        ],
      },
      {
        id: "t1_5",
        title: "Modern C++ for DSA (Interview-Ready Subset)",
        difficulty: "Medium",
        readTime: 20,
        content: `## Modern C++ for DSA (Interview-Ready Subset)

### Learning objective

After this topic, you will be able to:

- Choose appropriate C++ types (\`int\`, \`long long\`, etc.).
- Avoid common pitfalls like integer overflow.
- Use pass-by-reference correctly to avoid unnecessary copies.
- Write clean, contest-style C++ code.

You do not need all of C++; you need the interview-critical subset.

### Basic types and when to use them

| Type | Typical use |
|---|---|
| \`int\` | Values roughly within +/-2*10^9 |
| \`long long\` | Sums or values that can exceed \`int\` range |
| \`double\` / \`long double\` | Floating-point calculations |
| \`char\` | Single character |
| \`bool\` | True/false flags |
| \`string\` | Text data |

**Rule of thumb:** If values can be up to 10^9 and you might sum around 10^5 of them, use \`long long\` for the sum.

\`\`\`cpp
long long sum = 0;

for (int x : arr) {
    sum += x; // safe even if sum exceeds 2*10^9
}
\`\`\`

### Pass by value vs pass by reference

This is crucial for performance and correctness.

**Pass by value (creates a copy)**

\`\`\`cpp
void incrementByValue(vector<int> arr) {
    for (int& x : arr) {
        x++;
    }
    // original vector in caller is unchanged
}
\`\`\`

A full copy of the vector is made. Changes inside the function do not affect the original. Costly for large vectors.

**Pass by reference (works on original)**

\`\`\`cpp
void incrementByReference(vector<int>& arr) {
    for (int& x : arr) {
        x++;
    }
    // original vector is modified
}
\`\`\`

No copy; function operates on the original vector. Preferred when you intend to modify or want to avoid copying.

**Pass by const reference (read-only, no copy)**

\`\`\`cpp
int maxElement(const vector<int>& arr) {
    int mx = arr[0];

    for (int x : arr) {
        if (x > mx) mx = x;
    }

    return mx;
}
\`\`\`

No copy. Function cannot modify \`arr\`. Ideal for read-only access to large containers.

**Interview tip:** If a function takes a large container and does not need to modify it, use \`const T&\`. If it needs to modify, use \`T&\`. Avoid passing large containers by value unless you intentionally want a copy.

### Pointers and references (minimal but essential)

You do not need deep pointer arithmetic for most DSA interviews, but you must understand: a pointer stores a memory address; a reference is an alias for an existing variable.

**Reference example**

\`\`\`cpp
int x = 10;
int& ref = x;

ref = 20; // x is now 20
\`\`\`

In DSA, references are mostly used in function parameters and range-based loops:

\`\`\`cpp
for (int& x : arr) {
    x *= 2; // modifies original elements
}
\`\`\`

### const correctness

Using \`const\` where appropriate: prevents accidental modifications, communicates intent clearly, and can enable some compiler optimizations.

\`\`\`cpp
void printArray(const vector<int>& arr) {
    for (int x : arr) {
        cout << x << " ";
    }
}
\`\`\`

Here, \`arr\` cannot be modified inside \`printArray\`.

### struct vs class (practical view)

For DSA: use \`struct\` for simple data containers (nodes, intervals, points). Use \`class\` when you need encapsulation, inheritance, or methods with access control (rarely needed in coding rounds).

**Example: interval struct**

\`\`\`cpp
struct Interval {
    int start;
    int end;
};
\`\`\`

You can then have \`vector<Interval>\` and sort intervals using custom comparators.

### pair and tuple

**pair**

\`\`\`cpp
pair<int, int> p = {3, 5};
int a = p.first;
int b = p.second;
\`\`\`

Commonly used for storing \`(value, index)\`, \`(start, end)\` of intervals, or \`(distance, node)\` in graph algorithms.

**tuple (less common but useful)**

\`\`\`cpp
tuple<int, int, int> t = {1, 2, 3};
auto [x, y, z] = t; // structured binding (C++17)
\`\`\`

### Range-based loops and auto

**Range-based for loop**

\`\`\`cpp
vector<int> arr = {4, 1, 7};

for (int x : arr) {
    cout << x << " ";
}
\`\`\`

To modify elements:

\`\`\`cpp
for (int& x : arr) {
    x *= 2;
}
\`\`\`

**Using auto**

\`\`\`cpp
vector<pair<int, int>> jobs = {{1, 3}, {2, 5}, {4, 6}};

for (const auto& job : jobs) {
    cout << job.first << " " << job.second << "\\n";
}
\`\`\`

\`auto\` lets the compiler deduce the type, reducing verbosity.

### Custom comparators

Many problems require sorting with non-default order.

**Example: sort intervals by end time**

\`\`\`cpp
struct Interval {
    int start;
    int end;
};

bool compareByEnd(const Interval& a, const Interval& b) {
    return a.end < b.end;
}

int main() {
    vector<Interval> intervals = {{1, 3}, {2, 5}, {4, 6}};

    sort(intervals.begin(), intervals.end(), compareByEnd);

    return 0;
}
\`\`\`

Or using a lambda:

\`\`\`cpp
sort(intervals.begin(), intervals.end(),
     [](const Interval& a, const Interval& b) {
         return a.end < b.end;
     });
\`\`\`

### Minimal contest template

Most competitive programmers use a small template. Here is a clean, interview-friendly version:

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

using ll = long long;
using pii = pair<int, int>;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    vector<int> a(n);
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }

    // Your logic here

    return 0;
}
\`\`\`

\`ios::sync_with_stdio(false); cin.tie(nullptr);\` speeds up I/O. Type aliases (\`ll\`, \`pii\`) reduce typing and errors.`,
        resources: [],
        quiz: [
          {
            q: "Which function signature avoids copying a large vector while preventing modification inside the function?",
            options: [
              "void f(vector<int> arr)",
              "void f(vector<int>& arr)",
              "void f(const vector<int>& arr)",
              "void f(vector<int>* arr)",
            ],
            answer: 2,
            explanation:
              "`const vector<int>&` passes by reference (no copy) while preventing the function from modifying the original data.",
          },
        ],
      },
      {
        id: "t1_6",
        title: "STL Containers for Interviews",
        difficulty: "Medium",
        readTime: 22,
        content: `## STL Containers for Interviews

### Learning objective

After this topic, you will be able to:

- Choose the right STL container for a given problem.
- Recall time complexities of key operations.
- Use \`vector\`, \`string\`, \`stack\`, \`queue\`, \`deque\`, \`priority_queue\`, \`set\`, \`map\`, \`unordered_set\`, \`unordered_map\` confidently.

STL is your toolbox; knowing which tool to pick is half the battle.

### Sequence containers

**\`vector\` -- dynamic array**

Underlying structure: Dynamic array. Random access: O(1). \`push_back\`: O(1) amortized. Insert/erase in middle: O(n).

*When to use:* Default choice for lists of elements; when you need indexing and fast iteration.

\`\`\`cpp
vector<int> nums = {4, 1, 7};
nums.push_back(10);
int x = nums[2]; // 7
\`\`\`

**\`string\` -- character sequence**

Similar to \`vector<char>\` but specialized for text. Indexing: O(1). Concatenation: usually efficient, but repeated \`s = s + c\` in a loop can be O(n^2); prefer \`push_back\` or \`+=\` carefully.

\`\`\`cpp
string s = "hello";
s.push_back('!');
char c = s[0]; // 'h'
\`\`\`

**\`stack\` -- LIFO structure**

Operations: \`push\`, \`pop\`, \`top\`, \`empty\`, \`size\`. All in O(1).

*When to use:* Undo operations, valid parentheses, DFS implemented iteratively.

\`\`\`cpp
stack<int> st;
st.push(10);
st.push(20);
int topVal = st.top(); // 20
st.pop();
\`\`\`

**\`queue\` -- FIFO structure**

Operations: \`push\`, \`pop\`, \`front\`, \`empty\`, \`size\`. All in O(1).

*When to use:* BFS on graphs, level-order traversal of trees, task scheduling.

\`\`\`cpp
queue<int> q;
q.push(1);
q.push(2);
int f = q.front(); // 1
q.pop();
\`\`\`

**\`deque\` -- double-ended queue**

Supports \`push_front\`, \`push_back\`, \`pop_front\`, \`pop_back\` in O(1). Random access in O(1).

*When to use:* Sliding window maximum/minimum; when you need efficient operations at both ends.

\`\`\`cpp
deque<int> dq;
dq.push_back(5);
dq.push_front(3);
int x = dq.front(); // 3
\`\`\`

### Container adaptors

**\`priority_queue\` -- heap**

Default: max-heap. \`push\`: O(log n). \`pop\`: O(log n). \`top\`: O(1).

**Max-heap**

\`\`\`cpp
priority_queue<int> maxHeap;
maxHeap.push(10);
maxHeap.push(30);
maxHeap.push(20);
int mx = maxHeap.top(); // 30
\`\`\`

**Min-heap**

\`\`\`cpp
priority_queue<int, vector<int>, greater<int>> minHeap;
minHeap.push(10);
minHeap.push(30);
minHeap.push(20);
int mn = minHeap.top(); // 10
\`\`\`

*When to use:* Top-K problems, scheduling tasks by priority, Dijkstra's algorithm.

### Associative containers (ordered)

**\`set\` -- ordered unique elements**

Underlying structure: Balanced BST (typically red-black tree). Insert, erase, search: O(log n). Iteration yields elements in sorted order.

\`\`\`cpp
set<int> s;
s.insert(5);
s.insert(2);
s.insert(5); // duplicate ignored

for (int x : s) { // prints 2 5
    cout << x << " ";
}
\`\`\`

*When to use:* Need unique elements in sorted order; range queries on values.

**\`map\` -- ordered key-value pairs**

Underlying structure: Balanced BST. Operations: O(log n). Keys are unique and sorted.

\`\`\`cpp
map<string, int> freq;
freq["apple"]++;
freq["banana"]++;
freq["apple"]++;

for (const auto& [key, value] : freq) {
    cout << key << " " << value << "\\n";
}
// apple 2
// banana 1
\`\`\`

**Caution:** \`freq[key]\` inserts a default value if key does not exist. Use \`find\` if you only want to check existence.

### Unordered associative containers (hash-based)

**\`unordered_set\` -- unique elements, no order**

Average: O(1) insert, erase, search. Worst-case: O(n) (hash collisions).

\`\`\`cpp
unordered_set<int> us;
us.insert(5);
us.insert(10);

if (us.count(5)) {
    cout << "Found\\n";
}
\`\`\`

*When to use:* Fast membership checks; when order does not matter.

**\`unordered_map\` -- key-value, no order**

Average: O(1) operations. Worst-case: O(n).

\`\`\`cpp
unordered_map<int, int> freq;
vector<int> arr = {1, 2, 2, 3, 2};

for (int x : arr) {
    freq[x]++;
}

cout << freq[2]; // 3
\`\`\`

*When to use:* Frequency counting; fast lookups by key; two-sum style problems.

### Choosing the right container

| Need | Good choice |
|---|---|
| Simple list, indexing | \`vector\` |
| Unique sorted elements | \`set\` |
| Unique, fast lookup, order not needed | \`unordered_set\` |
| Sorted key-value | \`map\` |
| Fast key-value, order not needed | \`unordered_map\` |
| LIFO behavior | \`stack\` |
| FIFO behavior | \`queue\` |
| Operations at both ends | \`deque\` |
| Top-K / priority scheduling | \`priority_queue\` |

### Common pitfalls

- Using \`map\` when \`unordered_map\` is enough and vice versa.
- Forgetting that \`operator[]\` on \`map\`/\`unordered_map\` can insert.
- Assuming \`unordered_map\` is always O(1); in adversarial cases, it can degrade.
- Using \`vector\` for frequent middle insertions/deletions (use \`deque\` or rethink the approach).`,
        resources: [
          { label: "cppreference: Containers", url: "https://en.cppreference.com/w/cpp/container", type: "article" },
        ],
        quiz: [
          {
            q: "Which container gives average O(1) insert, lookup, and delete but no ordering guarantee?",
            options: ["set", "map", "unordered_map", "vector"],
            answer: 2,
            explanation:
              "unordered_map (and unordered_set) use hashing to achieve average O(1) operations, unlike map/set which are O(log n) balanced trees.",
          },
        ],
      },
      {
        id: "t1_7",
        title: "STL Algorithms, Iterators, and Comparators",
        difficulty: "Medium",
        readTime: 16,
        content: `## STL Algorithms, Iterators, and Comparators

### Learning objective

After this topic, you will be able to:

- Use key \`<algorithm>\` functions effectively.
- Understand iterators at a practical level.
- Write custom comparators for sorting and other operations.
- Avoid common mistakes with STL algorithms.

You do not need to implement every algorithm from scratch; using STL correctly is a skill in itself.

### Key \`<algorithm>\` functions

Include:

\`\`\`cpp
#include <algorithm>
\`\`\`

(Or simply \`#include <bits/stdc++.h>\` in contests.)

**sort**

\`\`\`cpp
vector<int> a = {5, 2, 9, 1};
sort(a.begin(), a.end()); // ascending
\`\`\`

Descending:

\`\`\`cpp
sort(a.begin(), a.end(), greater<int>());
\`\`\`

Custom comparator:

\`\`\`cpp
sort(a.begin(), a.end(), [](int x, int y) {
    return x > y; // descending
});
\`\`\`

Complexity: O(n log n).

**reverse**

\`\`\`cpp
reverse(a.begin(), a.end());
\`\`\`

Reverses the range in-place. O(n).

**min_element, max_element**

\`\`\`cpp
int mn = *min_element(a.begin(), a.end());
int mx = *max_element(a.begin(), a.end());
\`\`\`

Both O(n).

**lower_bound, upper_bound**

Work on sorted ranges.

\`\`\`cpp
vector<int> a = {1, 2, 2, 4, 6};

auto it = lower_bound(a.begin(), a.end(), 2);
// first position where value >= 2

auto it2 = upper_bound(a.begin(), a.end(), 2);
// first position where value > 2
\`\`\`

Complexity: O(log n). **Common mistake:** using them on unsorted arrays leads to incorrect results.

**binary_search**

\`\`\`cpp
bool exists = binary_search(a.begin(), a.end(), 4);
\`\`\`

Returns true if 4 is present. Requires sorted range. O(log n).

**next_permutation**

\`\`\`cpp
vector<int> p = {1, 2, 3};

next_permutation(p.begin(), p.end());
// p becomes {1, 3, 2}
\`\`\`

Generates the next lexicographical permutation. Useful in backtracking and combinatorics.

**accumulate**

\`\`\`cpp
vector<int> a = {1, 2, 3, 4};
long long sum = accumulate(a.begin(), a.end(), 0LL);
\`\`\`

Computes sum of range. O(n).

### Iterators (practical view)

An iterator is like a pointer to an element in a container. \`begin()\` -> iterator to first element. \`end()\` -> iterator past the last element (do not dereference).

\`\`\`cpp
for (auto it = a.begin(); it != a.end(); ++it) {
    cout << *it << " ";
}
\`\`\`

In modern C++, range-based loops are preferred for simplicity, but understanding iterators helps when using algorithms.

### Custom comparators

You already saw comparators with \`sort\`. They are functions (or lambdas) that define "which element should come first".

**Example: sort pairs by second value**

\`\`\`cpp
vector<pair<int, int>> jobs = {{1, 3}, {2, 5}, {4, 6}};

sort(jobs.begin(), jobs.end(),
     [](const pair<int, int>& a, const pair<int, int>& b) {
         return a.second < b.second;
     });
\`\`\`

Now \`jobs\` are sorted by end time.

### Erase-remove idiom

To remove all occurrences of a value from a vector:

\`\`\`cpp
vector<int> a = {1, 2, 2, 3, 2, 4};
int val = 2;

a.erase(remove(a.begin(), a.end(), val), a.end());

// a is now {1, 3, 4}
\`\`\`

\`remove\` shifts elements and returns an iterator to the new logical end. \`erase\` actually removes the trailing elements.

### Common mistakes

- Calling \`binary_search\`, \`lower_bound\`, or \`upper_bound\` on unsorted ranges.
- Dereferencing \`end()\` iterator.
- Forgetting to include \`<algorithm>\`.
- Assuming \`remove\` changes vector size by itself.`,
        resources: [],
        quiz: [
          {
            q: "What does `lower_bound(a.begin(), a.end(), x)` return on a sorted range?",
            options: [
              "An iterator to the last element equal to x",
              "An iterator to the first element >= x",
              "An iterator to the first element > x",
              "The index of x, or -1 if not found",
            ],
            answer: 1,
            explanation:
              "lower_bound returns an iterator to the first element not less than x (i.e., the first element >= x).",
          },
        ],
      },
      {
        id: "t1_8",
        title: "Debugging, Dry Runs, and Edge Cases",
        difficulty: "Easy",
        readTime: 14,
        content: `## Debugging, Dry Runs, and Edge Cases

### Learning objective

After this topic, you will be able to:

- Systematically dry run your code on small examples.
- Identify and fix common bugs.
- Design and test edge cases intentionally.
- Improve reliability in coding rounds and interviews.

### Why dry runs matter

Many bugs are not due to wrong logic in principle, but to small off-by-one errors, wrong loop bounds, or mishandled edge cases. A disciplined dry run catches these before you submit.

### Dry-run template

Pick a small example and simulate step-by-step. For a two-pointer problem (e.g., check if array has two numbers summing to \`k\`):

\`\`\`text
arr = [2, 7, 11, 15], k = 9
left = 0, right = 3

Step 1:
  sum = arr[0] + arr[3] = 2 + 15 = 17 > 9
  -> decrease right

Step 2:
  right = 2
  sum = 2 + 11 = 13 > 9
  -> decrease right

Step 3:
  right = 1
  sum = 2 + 7 = 9 == 9
  -> found
\`\`\`

Track: variable values at each step, condition checks, pointer movements.

### Common bug categories

1. **Index out of bounds** -- accessing \`arr[n]\` when valid indices are \`0..n-1\`; using \`right = n\` instead of \`n - 1\`.
2. **Off-by-one in loops** -- \`for (int i = 1; i <= n; i++)\` vs \`0..n-1\`; confusing inclusive/exclusive bounds.
3. **Wrong loop condition** -- \`while (left <= right)\` vs \`while (left < right)\`.
4. **Integer overflow** -- summing large \`int\` values into an \`int\`; multiplying two large \`int\`s.
5. **Uninitialized variables** -- using a variable before assigning a value.
6. **Incorrect base case in recursion** -- missing or wrong base case leads to infinite recursion or wrong results.
7. **Modifying while iterating** -- erasing from a vector while iterating with index incorrectly.

### Edge cases to always consider

Create a mental checklist:

- Empty input: empty array, empty string, no nodes in a graph.
- Single element: \`n = 1\` arrays, one-node trees/graphs.
- Two elements.
- All elements same.
- Already sorted / reverse sorted.
- All negative / all positive.
- Maximum possible values (overflow risk).
- Disconnected graph.
- Cycle in graph or linked list.
- No valid answer (e.g., no subarray with given sum).

In interviews, explicitly mention: "I'll also test edge cases like empty input, single element, all negatives, and maximum values to ensure correctness."

### Debugging checklist in a coding round

1. Re-read the problem statement and constraints.
2. Verify index bounds and loop conditions.
3. Check base cases in recursion.
4. Dry run on a small example by hand.
5. Add temporary prints (in practice) or mental traces.
6. Test with: minimal input, a typical case, an edge case.
7. Recheck time and space complexity.
8. Ensure you are returning the correct type and handling "no answer" cases.

### Building the habit

For every problem you solve in this course:

- Always dry run at least one example.
- Always think of 2-3 edge cases before submitting.
- After getting AC (accepted), revisit your code: can it be simplified? Did you handle all edge cases cleanly?

This discipline will drastically reduce wrong answers and time wasted in contests and interviews.

### Module 1 wrap-up

You now have:

- A clear conceptual foundation of data structures and algorithms.
- A systematic way to read and interpret problem statements.
- A solid grasp of time and space complexity.
- An interview-ready C++ toolkit (types, references, basic language features).
- Practical knowledge of STL containers and algorithms.
- A structured approach to debugging and edge-case testing.`,
        resources: [],
        quiz: [
          {
            q: "Which of these is NOT a recommended edge case to test?",
            options: [
              "Empty input",
              "Single element input",
              "Only inputs that match the example in the problem statement",
              "Maximum possible values (overflow risk)",
            ],
            answer: 2,
            explanation:
              "Relying only on the given example is risky; you should also test empty input, boundary sizes, extreme values, and other edge cases.",
          },
        ],
      },
      {
        id: "t1_9",
        title: "📝 Quiz — Foundations & C++ Toolkit",
        difficulty: "Easy",
        readTime: 6,
        content: `## Module 1 Quiz

Test your understanding of DSA foundations, problem reading, complexity analysis, and the modern C++ toolkit for interviews.`,
        resources: [],
        quiz: [
          {
            q: "Which pair correctly matches a real-world scenario to its data structure?",
            options: [
              "Browser back button -> Queue",
              "GPS shortest route -> Graph",
              "Print queue -> Stack",
              "Autocomplete -> Array only",
            ],
            answer: 1,
            explanation:
              "GPS route finding is modeled as a graph of roads/intersections, solved with shortest-path algorithms like Dijkstra's.",
          },
          {
            q: "For n <= 20, which complexity class is typically acceptable?",
            options: ["O(n^2)", "O(n log n)", "O(2^n)", "O(n)"],
            answer: 2,
            explanation:
              "With n <= 20, 2^20 (~10^6) operations are feasible within time limits, so exponential/backtracking solutions are fine.",
          },
          {
            q: "What is the time complexity of two nested loops each running n times?",
            options: ["O(n)", "O(n log n)", "O(n^2)", "O(2n)"],
            answer: 2,
            explanation: "n iterations of the outer loop times n iterations of the inner loop gives n*n = O(n^2).",
          },
          {
            q: "Which C++ passing style avoids copying a large vector but still allows modification of the original?",
            options: ["By value", "const reference", "Reference (T&)", "By pointer copy"],
            answer: 2,
            explanation:
              "Passing by reference (T&) avoids a copy and lets the function modify the caller's original data.",
          },
          {
            q: "Which STL container is best for frequency counting with fast average-case lookups?",
            options: ["vector", "set", "unordered_map", "deque"],
            answer: 2,
            explanation: "unordered_map gives average O(1) insert/lookup, ideal for frequency counting.",
          },
        ],
      },
    ],
  },
  {
    id: "m2",
    title: "Arrays, Strings & Core Patterns",
    emoji: "📊",
    topics: [
      {
        id: "t2_1",
        title: "Prefix Sum (Cumulative Sum)",
        difficulty: "Easy",
        readTime: 16,
        content: `## Module 2: Arrays, Strings & Core Patterns

This module is where pattern recognition truly begins. Arrays and strings are the most common input types in coding rounds, and a small set of powerful patterns -- **prefix sum, two pointers, and sliding window** -- can solve a huge fraction of interview problems.

By the end of this module, you will be able to:

- Recognize when a problem is an array/string pattern problem.
- Apply prefix sum, two pointers, and sliding window confidently.
- Implement clean C++17 solutions with correct complexity.
- Avoid classic bugs and explain your approach clearly in interviews.


---

## Topic 2.1 -- Prefix Sum (Cumulative Sum)

### Learning objective

After this topic, you will be able to:

- Define prefix sum and build a prefix sum array.
- Answer range-sum queries in O(1) after O(n) preprocessing.
- Use prefix sum to solve subarray-sum problems (including with hash maps).
- Recognize problems where prefix sum is the key idea.

### Definition

Prefix sum of an array \`arr\` is another array \`prefix\` where:

\`prefix[i] = arr[0] + arr[1] + ... + arr[i]\`

In other words, \`prefix[i]\` stores the sum of the first \`i+1\` elements.

### Why it exists

Many problems ask for the sum of a subarray \`arr[l..r]\` multiple times. Naively, each query takes O(r - l + 1) time. With many queries, this becomes slow. Prefix sum allows you to answer each query in O(1) after a one-time O(n) build. It also forms the basis for more advanced patterns (e.g., subarray sum = k, divisible by k, etc.).

### Core intuition

Instead of recomputing sums again and again, precompute cumulative sums once. Then:

\`sum(l, r) = prefix[r] - prefix[l - 1]\`

with the convention \`prefix[-1] = 0\`.

### Visual diagram

For array:

\`\`\`text
arr:    [3, 1, 4, 2, 5]
index:   0  1  2  3  4
\`\`\`

Prefix sum:

\`\`\`text
prefix: [3, 4, 8, 10, 15]
index:   0  1  2   3   4
\`\`\`

To get sum from index 1 to 3 (\`[1, 4, 2]\`): \`prefix[3] = 10\`, \`prefix[0] = 3\`, Sum = \`10 - 3 = 7\` -> correct.

### Types and variants

1. **Basic prefix sum** -- use when you need range sums on a static array.
2. **Prefix sum with hash map** -- use when you need to count subarrays with a given sum or property (e.g., sum = k, sum divisible by k).
3. **2D prefix sum (for matrices)** -- used for rectangle-sum queries (covered later in advanced modules).

### Operations

**Building prefix sum array**

\`\`\`cpp
vector<long long> buildPrefix(const vector<int>& arr) {
    int n = (int)arr.size();
    vector<long long> prefix(n);

    prefix[0] = arr[0];
    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}
\`\`\`

**Range sum query**

\`\`\`cpp
long long rangeSum(const vector<long long>& prefix, int l, int r) {
    if (l == 0) {
        return prefix[r];
    }
    return prefix[r] - prefix[l - 1];
}
\`\`\`

### C++ implementation (complete example)

Problem: Given an array and multiple queries \`(l, r)\`, return sum of \`arr[l..r]\`.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

using ll = long long;

vector<ll> buildPrefix(const vector<int>& arr) {
    int n = (int)arr.size();
    vector<ll> prefix(n);

    prefix[0] = arr[0];
    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}

ll rangeSum(const vector<ll>& prefix, int l, int r) {
    if (l == 0) return prefix[r];
    return prefix[r] - prefix[l - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;

    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    vector<ll> prefix = buildPrefix(arr);

    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << rangeSum(prefix, l, r) << "\\n";
    }

    return 0;
}
\`\`\`

### Dry run

Array: \`[3, 1, 4, 2, 5]\`. Queries: \`(1, 3)\`, \`(0, 4)\`, \`(2, 2)\`.

Build prefix: \`prefix[0]=3, prefix[1]=4, prefix[2]=8, prefix[3]=10, prefix[4]=15\`.

- Query \`(1, 3)\`: \`rangeSum = prefix[3] - prefix[0] = 10 - 3 = 7\` -> \`1+4+2 = 7\`. Correct.
- Query \`(0, 4)\`: \`rangeSum = prefix[4] = 15\` -> entire array sum.
- Query \`(2, 2)\`: \`rangeSum = prefix[2] - prefix[1] = 8 - 4 = 4\` -> element at index 2.

### Complexity table

| Operation | Time | Auxiliary space |
|---|---|---|
| Build prefix | O(n) | O(n) |
| Range sum query | O(1) | O(1) |

### Pattern recognition cues

Use prefix sum when the question says: "Find the sum of subarray from index l to r"; "Count subarrays with sum = k"; "Count subarrays with sum divisible by k"; "Find longest subarray with sum = k".

### Common mistakes

- Forgetting to use \`long long\` when sums can exceed \`int\`.
- Off-by-one errors in \`l\` and \`r\` (especially with 1-based vs 0-based indexing).
- Not handling \`l = 0\` separately in \`rangeSum\`.
- Using prefix sum on a mutable array without rebuilding (if array changes, prefix becomes invalid).

### Brute force -> optimized

**Brute force:** For each query \`(l, r)\`, loop from \`l\` to \`r\` and compute sum. Time per query: O(n) in worst case. For \`q\` queries: O(nq) -> too slow for large inputs.

**Optimized:** Precompute prefix sums once. Build: O(n). Each query: O(1). Total: O(n + q) -> easily passes.

### Practice set

**Easy:** Build a prefix sum array and print it; answer 5 range-sum queries on a fixed array.

**Medium:** Count subarrays with sum exactly \`k\` (prefix + hash map); find the longest subarray with sum = k.

**Hard:** Count subarrays with sum divisible by \`k\`; given +1/-1 array, find longest subarray with equal +1s and -1s.

**Challenge:** 2D version -- given a matrix, answer rectangle-sum queries using 2D prefix sum.

### Interview questions

**Conceptual:** What is prefix sum and why is it useful? How would you handle range-sum queries if the array is updated frequently? (Hint: think Fenwick tree / segment tree.)

**Coding:** Implement range-sum queries using prefix sum. Count subarrays with sum = k.`,
        resources: [{ label: "Practice: Prefix Sum", url: "https://leetcode.com/tag/prefix-sum/", type: "practice" }],
        quiz: [
          {
            q: "After building a prefix sum array in O(n), what is the time to answer one range-sum query?",
            options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
            answer: 2,
            explanation: "prefix[r] - prefix[l-1] gives the range sum in constant time once the prefix array is built.",
          },
        ],
      },
      {
        id: "t2_2",
        title: "Two Pointers Technique",
        difficulty: "Medium",
        readTime: 18,
        content: `## Topic 2.2 -- Two Pointers Technique

### Learning objective

After this topic, you will be able to:

- Identify problems suitable for two pointers.
- Implement both same-direction and opposite-direction two-pointer solutions.
- Avoid common index and condition bugs.
- Explain the monotonicity or invariant that makes two pointers valid.

### Definition

Two pointers is a technique where you maintain two indices (pointers) into an array or string and move them according to some rule to find a desired configuration (pair, subarray, window, etc.).

### Why it exists

Many array/string problems can be solved in O(n^2) using nested loops. Two pointers often reduce this to O(n) by exploiting sorted order, or monotonic behavior (as one pointer moves, some quantity changes predictably).

### Core intuition

Instead of trying all pairs or all subarrays, you intelligently move two pointers based on the current state: if sum is too small, increase it; if sum is too large, decrease it; if a condition is satisfied, record the answer and move accordingly.

### Visual diagram

**Opposite-direction two pointers** (e.g., two-sum in sorted array):

\`\`\`text
arr: [1, 2, 4, 7, 11, 15], target = 9
      L                 R

sum = 1 + 15 = 16 > 9 -> move R left

arr: [1, 2, 4, 7, 11, 15]
      L            R

sum = 1 + 11 = 12 > 9 -> move R left

arr: [1, 2, 4, 7, 11, 15]
      L       R

sum = 1 + 7 = 8 < 9 -> move L right

arr: [1, 2, 4, 7, 11, 15]
         L    R

sum = 2 + 7 = 9 -> found
\`\`\`

**Same-direction pointers** (e.g., longest subarray with condition): both move forward, with \`left\` lagging behind \`right\`. Common in subarray problems (longest/shortest subarray with property).

### Types and variants

1. **Opposite-direction pointers** -- start: \`left = 0\`, \`right = n - 1\`, move towards each other. Common in sorted arrays (two-sum, three-sum, pair with given sum).
2. **Same-direction pointers (sliding window variant)** -- both move forward, \`left\` lags behind \`right\`. Common in subarray problems.

### Operations (generic templates)

**Opposite-direction template**

\`\`\`cpp
int left = 0;
int right = n - 1;

while (left < right) {
    int current = f(arr[left], arr[right]);

    if (current == target) {
        return {left, right};
    } else if (current < target) {
        left++;
    } else {
        right--;
    }
}
\`\`\`

**Same-direction template**

\`\`\`cpp
int left = 0;

for (int right = 0; right < n; right++) {
    // include arr[right] in window

    while (conditionNotMet) {
        // shrink from left
        left++;
    }

    // update answer using [left, right]
}
\`\`\`

### C++ implementation (two-sum in sorted array)

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

pair<int, int> twoSumSorted(const vector<int>& arr, int target) {
    int left = 0;
    int right = (int)arr.size() - 1;

    while (left < right) {
        int sum = arr[left] + arr[right];

        if (sum == target) {
            return {left, right};
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return {-1, -1}; // not found
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, target;
    cin >> n >> target;

    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    auto [l, r] = twoSumSorted(arr, target);

    if (l == -1) {
        cout << "No pair found\\n";
    } else {
        cout << "Indices: " << l << " " << r << "\\n";
        cout << "Values: " << arr[l] << " " << arr[r] << "\\n";
    }

    return 0;
}
\`\`\`

### Dry run

Array: \`[1, 2, 4, 7, 11, 15]\`, target = 9.

- left=0(1), right=5(15) -> sum=16 > 9 -> right--
- left=0(1), right=4(11) -> sum=12 > 9 -> right--
- left=0(1), right=3(7) -> sum=8 < 9 -> left++
- left=1(2), right=3(7) -> sum=9 -> found indices (1, 3).

### Complexity table

| Variant | Time | Auxiliary space |
|---|---|---|
| Opposite-direction | O(n) | O(1) |
| Same-direction | O(n) | O(1) (or O(k) if using a map/set inside) |

### Pattern recognition cues

Use two pointers when: array is sorted and you need pairs/triplets with a given sum; you need longest/shortest subarray with some property; problem mentions "contiguous subarray" and constraints suggest O(n); you find yourself thinking "if I increase this, that property improves monotonically."

### Common mistakes

- Using two pointers on unsorted arrays for sum-based problems (invalidates logic).
- Wrong loop condition (\`left <= right\` vs \`left < right\`).
- Forgetting to move the correct pointer.
- Not handling "no solution" case.

### Brute force -> optimized

**Brute force:** Check all pairs with nested loops -> O(n^2).

**Optimized:** Sort (if not already sorted) and use two pointers. Sorting: O(n log n). Two pointers: O(n). Total: O(n log n) -- much better for large n. If array is already sorted, it becomes O(n).

### Practice set

**Easy:** Check if a sorted array has a pair with sum = k; check if a string is a palindrome using two pointers.

**Medium:** Remove duplicates from a sorted array in-place; find the shortest subarray with sum >= k (positive numbers).

**Hard:** 3Sum -- find all unique triplets that sum to zero; Container With Most Water.

**Challenge:** Count number of subarrays with sum <= k using two pointers (with constraints that allow it).

### Interview questions

**Conceptual:** When is the two-pointer technique valid? Why does sorting help in two-sum using two pointers?

**Coding:** Implement two-sum in a sorted array. Implement palindrome check using two pointers.`,
        resources: [
          { label: "Practice: Two Pointers", url: "https://leetcode.com/tag/two-pointers/", type: "practice" },
        ],
        quiz: [
          {
            q: "Why must the array be sorted (or have a monotonic property) for opposite-direction two pointers to find a target sum?",
            options: [
              "It isn't required at all",
              "So moving a pointer predictably increases or decreases the sum",
              "Because C++ requires sorted input for loops",
              "To reduce memory usage only",
            ],
            answer: 1,
            explanation:
              "Sorted order guarantees that moving left forward increases the sum and moving right backward decreases it, which is what makes the two-pointer search correct.",
          },
        ],
      },
      {
        id: "t2_3",
        title: "Sliding Window Technique",
        difficulty: "Medium",
        readTime: 18,
        content: `## Topic 2.3 -- Sliding Window Technique

### Learning objective

After this topic, you will be able to:

- Distinguish fixed-size and variable-size sliding windows.
- Implement sliding window solutions for sum/average/count problems.
- Combine sliding window with hash maps for distinct-element constraints.
- Avoid off-by-one and window-update bugs.

### Definition

Sliding window is a technique where you maintain a contiguous subarray (window) and slide it over the array, updating some aggregate (sum, count, etc.) incrementally instead of recomputing from scratch.

### Why it exists

Many problems ask for the best subarray of a given size or with a given property. Naive solutions recompute for each window, leading to O(n * k) or O(n^2). Sliding window updates the aggregate in O(1) as the window moves, achieving O(n) overall.

### Core intuition

Instead of recomputing sum/count for every window from scratch, you: compute the first window once, then for each step, subtract the element going out, add the element coming in, and update the answer.

### Visual diagram

Fixed-size window (k = 3):

\`\`\`text
arr: [2, 1, 5, 1, 3, 2], k = 3

Window 1: [2, 1, 5] -> sum = 8
Window 2: [1, 5, 1] -> sum = 8 - 2 + 1 = 7
Window 3: [5, 1, 3] -> sum = 7 - 1 + 5 = 11
Window 4: [1, 3, 2] -> sum = 11 - 5 + 2 = 8
\`\`\`

### Types and variants

1. **Fixed-size window** -- window length k is given. Examples: max sum subarray of size k, average of every k elements.
2. **Variable-size window** -- window expands and shrinks to satisfy a condition. Examples: longest subarray with sum <= k, smallest subarray with sum >= k, longest subarray with all distinct elements.
3. **Sliding window + hash map/set** -- track frequencies or distinct elements inside the window. Examples: longest subarray with at most k distinct elements, max sum of subarray of size k with all distinct elements.

### Operations (fixed-size template)

\`\`\`cpp
int n = (int)arr.size();
int k = /* window size */;

long long windowSum = 0;

// first window
for (int i = 0; i < k; i++) {
    windowSum += arr[i];
}

long long maxSum = windowSum;

// slide window
for (int i = k; i < n; i++) {
    windowSum += arr[i];       // add new element
    windowSum -= arr[i - k];   // remove old element
    maxSum = max(maxSum, windowSum);
}
\`\`\`

### C++ implementation (max sum subarray of size k)

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

long long maxSumSubarrayOfSizeK(const vector<int>& arr, int k) {
    int n = (int)arr.size();

    long long windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += arr[i];
    }

    long long maxSum = windowSum;

    for (int i = k; i < n; i++) {
        windowSum += arr[i];
        windowSum -= arr[i - k];
        maxSum = max(maxSum, windowSum);
    }

    return maxSum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;

    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    cout << maxSumSubarrayOfSizeK(arr, k) << "\\n";

    return 0;
}
\`\`\`

### Dry run

Array: \`[2, 1, 5, 1, 3, 2]\`, k = 3.

- First window \`[2, 1, 5]\` -> sum = 8, maxSum = 8.
- Slide to \`[1, 5, 1]\`: windowSum = 8 - 2 + 1 = 7, maxSum = 8.
- Slide to \`[5, 1, 3]\`: windowSum = 7 - 1 + 5 = 11, maxSum = 11.
- Slide to \`[1, 3, 2]\`: windowSum = 11 - 5 + 2 = 8, maxSum = 11.

Answer: **11**.

### Complexity table

| Variant | Time | Auxiliary space |
|---|---|---|
| Fixed-size window | O(n) | O(1) |
| Variable-size window | O(n) | O(1) (or O(k) / O(distinct) if using map/set) |

### Pattern recognition cues

Use sliding window when: "Subarray of size k with maximum/minimum sum/average"; "Longest/shortest subarray with sum <= / >= k"; "Longest subarray with all distinct elements"; "Maximum/minimum of something over all contiguous windows."

### Common mistakes

- Incorrect initial window (wrong indices).
- Forgetting to remove the element leaving the window.
- Off-by-one in loop bounds.
- Using sliding window when elements can be negative and the property is not monotonic (sometimes requires different techniques).

### Brute force -> optimized

**Brute force:** For each starting index, compute sum of next k elements -> O(n * k).

**Optimized:** Sliding window -> O(n) -- huge improvement when k is large.

### Practice set

**Easy:** Maximum sum subarray of size k; average of every subarray of size k.

**Medium:** Longest subarray with sum <= k (non-negative numbers); smallest subarray with sum >= k (positive numbers).

**Hard:** Longest subarray with at most k distinct elements; maximum sum of subarray of size k with all distinct elements.

**Challenge:** Longest substring without repeating characters (string version).

### Interview questions

**Conceptual:** What is the key idea behind sliding window? When can sliding window fail (e.g., with negatives)?

**Coding:** Implement maximum sum subarray of size k. Implement longest substring without repeating characters.`,
        resources: [
          {
            label: "Sliding Window Patterns",
            url: "https://leetcode.com/discuss/general-discussion/657507/",
            type: "article",
          },
        ],
        quiz: [
          {
            q: "In a fixed-size sliding window of size k, what is the correct update when moving from window [i-k, i-1] to [i-k+1, i]?",
            options: [
              "Recompute the sum of the new window from scratch",
              "windowSum += arr[i]; windowSum -= arr[i-k];",
              "windowSum += arr[i-k]; windowSum -= arr[i];",
              "windowSum *= 2",
            ],
            answer: 1,
            explanation:
              "You add the incoming element arr[i] and subtract the outgoing element arr[i-k], keeping the update O(1) per step.",
          },
        ],
      },
      {
        id: "t2_4",
        title: "Solved Coding Problems (Module 2 Focus)",
        difficulty: "Medium",
        readTime: 30,
        content: `## Solved Coding Problems (Module 2 Focus)

Below are 8 important problems solved in detail, using prefix sum, two pointers, and sliding window. Each includes intuition, C++ code, dry run, complexity, and pattern notes.

---

### Problem 1: Maximum Sum Subarray of Size K

**Statement:** Given an array of integers and an integer k, find the maximum sum of any contiguous subarray of size k.

**Pattern:** Sliding window (fixed size).

**Intuition:** Compute sum of first k elements, then slide the window by subtracting the element going out and adding the new element.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

long long maxSumSubarrayOfSizeK(const vector<int>& arr, int k) {
    int n = (int)arr.size();

    long long windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += arr[i];
    }

    long long maxSum = windowSum;

    for (int i = k; i < n; i++) {
        windowSum += arr[i];
        windowSum -= arr[i - k];
        maxSum = max(maxSum, windowSum);
    }

    return maxSum;
}
\`\`\`

**Dry run:** Array \`[2, 1, 5, 1, 3, 2]\`, k = 3. Windows: 8, 7, 11 (max), 8. Answer: **11**.

**Complexity:** Time O(n), Space O(1).

**Pattern cues:** "Subarray of size k", "maximum sum", "contiguous".

---

### Problem 2: Longest Subarray With Sum <= K (Non-Negative Numbers)

**Statement:** Given an array of non-negative integers and an integer k, find the length of the longest contiguous subarray with sum <= k.

**Pattern:** Sliding window (variable size).

**Intuition:** Expand right and add elements. If sum exceeds k, shrink from left until sum <= k. Track maximum window length.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int longestSubarraySumAtMostK(const vector<int>& arr, long long k) {
    int n = (int)arr.size();
    int left = 0;
    long long currentSum = 0;
    int maxLen = 0;

    for (int right = 0; right < n; right++) {
        currentSum += arr[right];

        while (currentSum > k && left <= right) {
            currentSum -= arr[left];
            left++;
        }

        maxLen = max(maxLen, right - left + 1);
    }

    return maxLen;
}
\`\`\`

**Dry run:** Array \`[1, 2, 3, 1, 1, 1]\`, k = 4. Final maximum length = **3** (\`[1,1,1]\`).

**Complexity:** Time O(n), Space O(1).

**Pattern cues:** "Longest subarray", "sum <= / >= k", non-negative or monotonic property.

---

### Problem 3: Count Subarrays With Sum = K

**Statement:** Given an array of integers (can be negative), count the number of contiguous subarrays with sum exactly equal to k.

**Pattern:** Prefix sum + hash map.

**Intuition:** Let \`prefix[i]\` be sum up to index i. A subarray \`(j+1..i)\` has sum k if \`prefix[i] - prefix[j] = k\`, i.e., \`prefix[j] = prefix[i] - k\`. Maintain a map from prefix sum to its frequency.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

long long countSubarraysWithSumK(const vector<int>& arr, long long k) {
    unordered_map<long long, int> freq;
    freq[0] = 1; // empty prefix

    long long prefixSum = 0;
    long long count = 0;

    for (int x : arr) {
        prefixSum += x;

        long long target = prefixSum - k;
        if (freq.count(target)) {
            count += freq[target];
        }

        freq[prefixSum]++;
    }

    return count;
}
\`\`\`

**Dry run:** Array \`[1, 1, 1]\`, k = 2. Subarrays: \`[1,1]\` (indices 0-1), \`[1,1]\` (indices 1-2) -> count = **2**.

**Complexity:** Time O(n) average, Space O(n).

**Pattern cues:** "Count subarrays with sum = k", array can have negatives.

---

### Problem 4: Subarray Sums Divisible by K

**Statement:** Given an array of integers and an integer k, count the number of contiguous subarrays whose sum is divisible by k.

**Pattern:** Prefix sum + modulo + hash map.

**Intuition:** A subarray \`(j+1..i)\` has sum divisible by k if \`prefix[i] % k == prefix[j] % k\`. Count how many times each remainder occurs.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

long long countSubarraysDivisibleByK(const vector<int>& arr, int k) {
    vector<int> freq(k, 0);
    freq[0] = 1; // empty prefix has remainder 0

    long long prefixSum = 0;
    long long count = 0;

    for (int x : arr) {
        prefixSum += x;

        int rem = ((prefixSum % k) + k) % k; // handle negatives
        count += freq[rem];
        freq[rem]++;
    }

    return count;
}
\`\`\`

**Dry run:** Array \`[4, 5, 0, -2, -3, 1]\`, k = 5. Total subarrays = **7**.

**Complexity:** Time O(n), Space O(k).

**Pattern cues:** "Subarray sum divisible by k", "count subarrays".

---

### Problem 5: Two Sum in Sorted Array

**Statement:** Given a sorted array and a target, find two numbers that add up to the target. Return their indices or values.

**Pattern:** Two pointers (opposite direction). (See Topic 2.2 for full code and dry run.)

**Complexity:** Time O(n), Space O(1).

**Pattern cues:** "Sorted array", "two numbers", "sum = target".

---

### Problem 6: Remove Duplicates From Sorted Array (In-Place)

**Statement:** Given a sorted array, remove duplicates in-place and return the new length. The first \`len\` elements should contain the unique elements in order.

**Pattern:** Two pointers (same direction).

**Intuition:** Use one pointer \`i\` for the position of the last unique element, and another \`j\` to scan.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int removeDuplicates(vector<int>& arr) {
    if (arr.empty()) return 0;

    int i = 0; // last unique index

    for (int j = 1; j < (int)arr.size(); j++) {
        if (arr[j] != arr[i]) {
            i++;
            arr[i] = arr[j];
        }
    }

    return i + 1;
}
\`\`\`

**Dry run:** Array \`[1, 1, 2, 2, 3]\`. New length = **3**, first 3 elements: \`[1, 2, 3]\`.

**Complexity:** Time O(n), Space O(1).

**Pattern cues:** "Sorted array", "remove duplicates", "in-place".

---

### Problem 7: Longest Substring Without Repeating Characters

**Statement:** Given a string, find the length of the longest substring without repeating characters.

**Pattern:** Sliding window + hash map/set.

**Intuition:** Maintain a window \`[left, right]\` with all unique characters. Use a map to store last seen index of each character. When a repeat is found, move \`left\` past the previous occurrence.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int lengthOfLongestSubstring(const string& s) {
    unordered_map<char, int> lastPos;
    int left = 0;
    int maxLen = 0;

    for (int right = 0; right < (int)s.size(); right++) {
        char c = s[right];

        if (lastPos.count(c)) {
            left = max(left, lastPos[c] + 1);
        }

        lastPos[c] = right;
        maxLen = max(maxLen, right - left + 1);
    }

    return maxLen;
}
\`\`\`

**Dry run:** String \`"abcabcbb"\`. Maximum length = **3** (\`"abc"\`).

**Complexity:** Time O(n), Space O(min(n, charset)).

**Pattern cues:** "Longest substring", "without repeating characters".

---

### Problem 8: Container With Most Water

**Statement:** Given n non-negative integers representing heights at each index, find two lines that together with the x-axis form a container that holds the most water.

**Pattern:** Two pointers (opposite direction).

**Intuition:** Start with the widest container (\`left = 0\`, \`right = n-1\`). Area = \`(right - left) * min(height[left], height[right])\`. Move the shorter line inward to potentially find a taller line.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int maxArea(const vector<int>& height) {
    int left = 0;
    int right = (int)height.size() - 1;
    int best = 0;

    while (left < right) {
        int h = min(height[left], height[right]);
        int w = right - left;
        best = max(best, h * w);

        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return best;
}
\`\`\`

**Dry run:** Heights \`[1, 8, 6, 2, 5, 4, 8, 3, 7]\`. Maximum area = **49**.

**Complexity:** Time O(n), Space O(1).

**Pattern cues:** "Two lines", "most water", "maximize area".`,
        resources: [
          {
            label: "Blind 75",
            url: "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions",
            type: "practice",
          },
        ],
        quiz: [
          {
            q: "To count subarrays with sum exactly k (array may contain negatives), the best approach is:",
            options: ["Two pointers", "Sliding window", "Prefix sum + hash map", "Sorting"],
            answer: 2,
            explanation:
              "Because negatives break monotonicity, prefix sum combined with a hash map (storing frequency of each prefix sum) is the reliable O(n) approach.",
          },
        ],
      },
      {
        id: "t2_5",
        title: "📝 Quiz — Arrays, Strings & Core Patterns",
        difficulty: "Easy",
        readTime: 6,
        content: `## Module 2 Quiz

Test your understanding of prefix sums, two pointers, and sliding window patterns.`,
        resources: [],
        quiz: [
          {
            q: "What is the time complexity of answering one range-sum query using prefix sum after preprocessing?",
            options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
            answer: 2,
            explanation: "O(1), since prefix[r] - prefix[l-1] is a constant-time operation.",
          },
          {
            q: 'Which technique is best for "longest substring without repeating characters"?',
            options: ["Prefix sum", "Two pointers only", "Sliding window + hash map", "Binary search"],
            answer: 2,
            explanation: "Sliding window with a hash map tracking last-seen indices solves this in O(n).",
          },
          {
            q: "In two-sum on a sorted array, what is the key condition to move the left pointer?",
            options: ["Sum > target", "Sum < target", "Sum = target", "Always move both"],
            answer: 1,
            explanation: "Sum < target (to increase the sum, since the array is sorted).",
          },
          {
            q: "For subarray sum divisible by k, what property do we use?",
            options: [
              "prefix[i] + prefix[j] divisible by k",
              "prefix[i] % k == prefix[j] % k",
              "prefix[i] - k == prefix[j]",
              "prefix[i] * prefix[j] divisible by k",
            ],
            answer: 1,
            explanation: "prefix[i] % k == prefix[j] % k identifies subarrays whose sum is divisible by k.",
          },
          {
            q: "Which of these is a fixed-size sliding window problem?",
            options: [
              "Longest subarray with sum <= k",
              "Maximum sum subarray of size k",
              "Count subarrays with sum = k",
              "Two sum in sorted array",
            ],
            answer: 1,
            explanation: "Maximum sum subarray of size k has a fixed window length, k.",
          },
        ],
      },
      {
        id: "t2_6",
        title: "Module 2 Revision Notes",
        difficulty: "Easy",
        readTime: 6,
        content: `## Module 2 Revision Notes (Condensed)

### Prefix sum

- \`prefix[i] = arr[0] + ... + arr[i]\`
- Range sum: \`prefix[r] - prefix[l-1]\`
- With hash map: count subarrays with sum = k or divisible by k.

### Two pointers

- Opposite direction: sorted array, pair/triplet sums.
- Same direction: longest/shortest subarray with property.
- Key: monotonicity or sorted order.

### Sliding window

- Fixed size: max/min sum of subarray of size k.
- Variable size: longest/shortest subarray with sum <= / >= k.
- With map/set: distinct-element constraints.

### Common patterns

- "Subarray sum = k" -> prefix + map.
- "Subarray sum divisible by k" -> prefix mod + freq array/map.
- "Longest substring without repeating" -> sliding window + map.
- "Two sum in sorted" -> two pointers.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m3",
    title: "Searching, Sorting & Hashing",
    emoji: "🔍",
    topics: [
      {
        id: "t3_1",
        title: "Linear Search and Binary Search",
        difficulty: "Easy",
        readTime: 16,
        content: `## Module 3: Searching, Sorting & Hashing

This module is the engine room of problem-solving. Almost every non-trivial DSA problem combines:

- A **searching** idea (linear, binary, or binary search on answer),
- A **sorting** step (to enable two pointers, greedy, or simpler logic),
- And/or a **hashing** technique (to trade space for time and turn O(n^2) into O(n)).

By the end of this module, you will be able to:

- Choose and implement the right searching technique for a problem.
- Understand, compare, and apply all major sorting algorithms.
- Recognize hashing patterns and know exactly when to use them.
- Solve medium-to-hard interview problems that combine these ideas.


---

## Topic 3.1 -- Linear Search and Binary Search

### Learning objective

After this topic, you will be able to:

- Implement linear and binary search correctly.
- Understand preconditions for binary search.
- Apply binary search on indices and on answer space.
- Avoid off-by-one and infinite-loop bugs.

### Definition

**Linear search:** Check each element one by one until you find the target or reach the end.

**Binary search:** On a sorted array, repeatedly halve the search range to find the target or a position satisfying a condition.

### Why it exists

Linear search is the baseline: simple but slow (O(n)). Binary search exploits sorted order to achieve O(log n), which is dramatically faster for large n. Many advanced patterns (binary search on answer, lower/upper bound) build on basic binary search.

### Core intuition

**Linear search:** No structure required. Works on any array/list.

**Binary search:** Requires sorted data or a monotonic predicate. At each step, discard half of the remaining candidates.

\`\`\`text
Sorted array: [1, 3, 5, 7, 9, 11, 13]
Target = 7

Step 1: mid = 3 -> arr[3] = 7 -> found
\`\`\`

If target were 10:

\`\`\`text
Step 1: mid = 3 -> 7 < 10 -> search right half [9, 11, 13]
Step 2: mid = 5 -> 11 > 10 -> search left half [9]
Step 3: mid = 4 -> 9 < 10 -> search right -> empty -> not found
\`\`\`

### Types and variants

1. **Standard binary search** -- find index of target.
2. **Lower bound** -- first element >= target.
3. **Upper bound** -- first element > target.
4. **Binary search on answer** -- search over possible answers, not array indices.

### Operations (templates)

**Iterative binary search (find target)**

\`\`\`cpp
int binarySearch(const vector<int>& arr, int target) {
    int left = 0;
    int right = (int)arr.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2; // avoid overflow

        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1; // not found
}
\`\`\`

**Lower bound (first index with value >= target)**

\`\`\`cpp
int lowerBound(const vector<int>& arr, int target) {
    int left = 0;
    int right = (int)arr.size(); // note: size, not size-1

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] >= target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left; // may be == size if all < target
}
\`\`\`

### C++ implementation (using STL)

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, target;
    cin >> n >> target;

    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    // assume sorted
    bool exists = binary_search(arr.begin(), arr.end(), target);
    auto lb = lower_bound(arr.begin(), arr.end(), target);
    auto ub = upper_bound(arr.begin(), arr.end(), target);

    cout << "Exists: " << exists << "\\n";
    if (lb != arr.end()) {
        cout << "Lower bound index: " << (lb - arr.begin()) << "\\n";
        cout << "Value: " << *lb << "\\n";
    }
    if (ub != arr.end()) {
        cout << "Upper bound index: " << (ub - arr.begin()) << "\\n";
        cout << "Value: " << *ub << "\\n";
    }

    return 0;
}
\`\`\`

### Dry run (lower bound)

Array: \`[1, 2, 2, 4, 6]\`, target = 2.

- left=0, right=5
- mid=2 -> arr[2]=2 >= 2 -> right=2
- mid=1 -> arr[1]=2 >= 2 -> right=1
- mid=0 -> arr[0]=1 < 2 -> left=1
- Loop ends (left==right==1)

Lower bound index = **1** (first 2).

### Complexity table

| Operation | Time | Auxiliary space |
|---|---|---|
| Linear search | O(n) | O(1) |
| Binary search (iterative) | O(log n) | O(1) |
| lower_bound / upper_bound | O(log n) | O(1) |

### Pattern recognition cues

**Use binary search** when: array is sorted and you need to find an element or position; you need first/last occurrence of a value; problem has a monotonic property ("if it works for x, it works for all larger/smaller x").

**Use binary search on answer** when: you are asked for minimum/maximum value satisfying a condition; you can check feasibility for a candidate answer in O(f(n)); the feasibility function is monotonic.

### Common mistakes

- Using binary search on unsorted data.
- Overflow in \`mid = (left + right) / 2\` for large indices (use \`left + (right - left) / 2\`).
- Wrong loop condition (\`left < right\` vs \`left <= right\`).
- Not handling "not found" case correctly.
- Infinite loops in lower/upper bound due to incorrect mid and update logic.

### Brute force -> optimized

**Brute force:** Linear search O(n).

**Optimized:** Binary search O(log n) on sorted data. For large n (e.g., 10^5), log n ~ 17, dramatically faster.

### Practice set

**Easy:** Implement linear search; implement binary search to find an element.

**Medium:** Find first and last occurrence of a target in a sorted array; find the insertion position for a target.

**Hard:** Search in a rotated sorted array; find the smallest divisor such that the sum of ceilings is <= threshold (binary search on answer).

### Interview questions

**Conceptual:** What are the preconditions for binary search? Explain the difference between lower bound and upper bound.

**Coding:** Implement binary search without using STL. Find the first bad version (classic binary search on answer).`,
        resources: [
          {
            label: "Binary Search Patterns",
            url: "https://leetcode.com/discuss/general-discussion/786126/",
            type: "article",
          },
        ],
        quiz: [
          {
            q: "Which of these is a precondition for standard binary search on an array?",
            options: [
              "The array must be sorted",
              "The array must have unique elements",
              "The array size must be a power of two",
              "The array must contain only positive numbers",
            ],
            answer: 0,
            explanation:
              "Binary search relies on sorted order (or an equivalent monotonic property) to safely discard half the search space at each step.",
          },
        ],
      },
      {
        id: "t3_2",
        title: "Binary Search on Answer",
        difficulty: "Medium",
        readTime: 18,
        content: `## Topic 3.2 -- Binary Search on Answer

### Learning objective

After this topic, you will be able to:

- Recognize optimization problems suitable for binary search on answer.
- Formulate a monotonic predicate function.
- Implement a robust template for minimum/maximum answer.

### Definition

Binary search on answer means searching over the range of possible answers instead of array indices. You define a predicate \`can(x)\` that returns true if answer \`x\` is feasible, and binary search over \`x\`.

### Why it exists

Many problems ask: "Minimum capacity such that...", "Maximum minimum distance...", "Smallest number of days to...". These are optimization problems with a monotonic feasibility condition.

### Core intuition

Instead of trying all possible answers, you:

1. Identify the range \`[low, high]\` of possible answers.
2. Define \`can(mid)\`: returns true if \`mid\` is feasible, false otherwise.
3. Binary search over \`[low, high]\` using \`can(mid)\`.

**Monotonicity:**
- For "minimum x such that condition holds": \`can(x)\` is \`false, false, ..., true, true, ...\`
- For "maximum x such that condition holds": \`can(x)\` is \`true, true, ..., false, false, ...\`

### Visual diagram

Example: Minimum eating speed \`k\` such that all piles are finished within \`h\` hours.

\`\`\`text
k:      1  2  3  4  5  6  7 ...
can(k): F  F  T  T  T  T  T ...

We want smallest k where can(k) = T
\`\`\`

Binary search narrows down to that boundary.

### Types and variants

1. **Minimize x such that can(x) is true** -- standard pattern: when \`can(x)\` becomes true and stays true.
2. **Maximize x such that can(x) is true** -- when \`can(x)\` is true up to some point, then false.
3. **Real-valued answers (with precision)** -- binary search on doubles with fixed iterations or epsilon.

### Operations (template)

**Minimize x**

\`\`\`cpp
bool can(long long x); // implement per problem

long long binarySearchOnAnswer(long long low, long long high) {
    long long ans = -1;

    while (low <= high) {
        long long mid = low + (high - low) / 2;

        if (can(mid)) {
            ans = mid;      // mid is feasible, try smaller
            high = mid - 1;
        } else {
            low = mid + 1;  // mid not feasible, need larger
        }
    }

    return ans;
}
\`\`\`

**Maximize x**

\`\`\`cpp
bool can(long long x);

long long binarySearchMax(long long low, long long high) {
    long long ans = -1;

    while (low <= high) {
        long long mid = low + (high - low) / 2;

        if (can(mid)) {
            ans = mid;      // mid feasible, try larger
            low = mid + 1;
        } else {
            high = mid - 1; // mid not feasible, need smaller
        }
    }

    return ans;
}
\`\`\`

### C++ implementation (example: Koko Eating Bananas)

Problem: Given piles and hours \`h\`, find minimum eating speed \`k\` such that all bananas are eaten within \`h\` hours.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

bool canFinish(const vector<int>& piles, long long h, long long k) {
    long long hours = 0;

    for (int p : piles) {
        hours += (p + k - 1) / k; // ceil(p / k)
        if (hours > h) return false;
    }

    return true;
}

int minEatingSpeed(const vector<int>& piles, int h) {
    long long low = 1;
    long long high = 1e9; // max pile size
    long long ans = high;

    while (low <= high) {
        long long mid = low + (high - low) / 2;

        if (canFinish(piles, h, mid)) {
            ans = mid;
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }

    return (int)ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, h;
    cin >> n >> h;

    vector<int> piles(n);
    for (int i = 0; i < n; i++) {
        cin >> piles[i];
    }

    cout << minEatingSpeed(piles, h) << "\\n";

    return 0;
}
\`\`\`

### Dry run

Piles: \`[3, 6, 7, 11]\`, h = 8.

- Try k=4: Hours = ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8 -> feasible.
- Try k=3: Hours = 1+2+3+4 = 10 -> not feasible.

Binary search converges to **k = 4**.

### Complexity table

| Component | Time | Space |
|---|---|---|
| Each \`can(x)\` check | O(n) | O(1) |
| Binary search steps | O(log(maxAnswer)) | O(1) |
| **Total** | **O(n log(maxAnswer))** | **O(1)** |

### Pattern recognition cues

Use binary search on answer when: problem asks for "minimum/maximum x such that..."; you can write a function \`can(x)\` that checks feasibility in polynomial time; feasibility is monotonic in x.

### Common mistakes

- Wrong monotonic direction (minimize vs maximize).
- Incorrect \`can(x)\` implementation.
- Too narrow or too wide search range.
- Not handling "no answer" case (if possible).

### Brute force -> optimized

**Brute force:** Try all possible x from low to high -> O(range * n).

**Optimized:** Binary search on answer -> O(n log(range)).

### Practice set

**Medium:** Minimum eating speed (Koko); minimum capacity to ship packages within d days.

**Hard:** Maximum minimum distance between m cows in stalls (aggressive cows); minimize maximum subarray sum when splitting into k subarrays.

### Interview questions

**Conceptual:** How do you identify that binary search on answer is applicable? What does monotonicity mean in this context?

**Coding:** Implement binary search on answer for a given \`can(x)\` function. Solve the "minimum days to make m bouquets" problem.`,
        resources: [],
        quiz: [
          {
            q: "Binary search on answer requires which property from the feasibility function can(x)?",
            options: ["It must be O(1)", "It must be monotonic", "It must return a double", "It must use recursion"],
            answer: 1,
            explanation:
              "The predicate can(x) must be monotonic (true for all x beyond some threshold, or false beyond it) for binary search to correctly converge.",
          },
        ],
      },
      {
        id: "t3_3",
        title: "Sorting Algorithms (Complete Reference)",
        difficulty: "Medium",
        readTime: 22,
        content: `## Topic 3.3 -- Sorting Algorithms (Complete Reference)

### Learning objective

After this topic, you will be able to:

- Understand and implement all major sorting algorithms.
- Compare them on time, space, stability, and use cases.
- Choose the right sort strategy for interviews and contests.
- Explain trade-offs clearly.

### Definition

Sorting is arranging elements in a specific order (usually non-decreasing).

### Why it exists

Sorted data enables binary search, two pointers, greedy strategies, and simpler reasoning about order. Many problems become trivial after sorting.

### Core intuition

Different algorithms use different strategies: repeated swapping (bubble, selection, insertion); divide and conquer (merge, quick); heap structure (heap sort); non-comparison based tricks (counting, radix, bucket).

### Visual diagram (high level)

**Bubble sort**

\`\`\`text
[5, 1, 4, 2, 8]

Pass 1:
[1, 5, 4, 2, 8]  (swap 5,1)
[1, 4, 5, 2, 8]  (swap 5,4)
[1, 4, 2, 5, 8]  (swap 5,2)
[1, 4, 2, 5, 8]  (no swap)
\`\`\`

**Merge sort**

\`\`\`text
[5, 1, 4, 2, 8]
   /         \\
[5,1,4]     [2,8]
 /   \\       /  \\
[5] [1,4]  [2]  [8]
     / \\
   [1] [4]

Merge back in sorted order.
\`\`\`

**Quick sort**

\`\`\`text
[5, 1, 4, 2, 8], pivot = 5

Partition:
[1, 4, 2] 5 [8]

Recursively sort [1,4,2] and [8].
\`\`\`

### Types and variants

**Comparison-based sorts:** Bubble sort, Selection sort, Insertion sort, Merge sort, Quick sort, Heap sort, Shell sort, Tim sort (used in Python/Java for objects).

**Non-comparison-based sorts:** Counting sort, Radix sort, Bucket sort.

### Complexity and properties table

| Algorithm | Best | Average | Worst | Space | Stable? | In-place? | Typical use |
|---|---|---|---|---|---|---|---|
| Bubble | O(n) | O(n^2) | O(n^2) | O(1) | Yes | Yes | Teaching, tiny n |
| Selection | O(n^2) | O(n^2) | O(n^2) | O(1) | No | Yes | Teaching |
| Insertion | O(n) | O(n^2) | O(n^2) | O(1) | Yes | Yes | Small/nearly sorted |
| **Merge** | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | No | Stable sort, external |
| **Quick** | O(n log n) | O(n log n) | O(n^2) | O(log n) | No | Yes | General-purpose (good pivot) |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No | Yes | When O(1) extra space needed |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes | No | Small integer range |
| Radix | O(nk) | O(nk) | O(nk) | O(n+k) | Yes | No | Fixed-length integers/strings |
| Bucket | O(n+k) avg | O(n+k) avg | O(n^2) worst | O(n) | Yes | No | Uniformly distributed data |

Notes: \`k\` = range of values (for counting/radix) or number of digits (for radix). Stability: equal elements preserve relative order.

### Operations (key algorithms)

**Bubble sort**

\`\`\`cpp
void bubbleSort(vector<int>& arr) {
    int n = (int)arr.size();
    bool swapped;

    for (int i = 0; i < n - 1; i++) {
        swapped = false;

        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }

        if (!swapped) break; // already sorted
    }
}
\`\`\`

**Insertion sort**

\`\`\`cpp
void insertionSort(vector<int>& arr) {
    int n = (int)arr.size();

    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}
\`\`\`

**Merge sort**

\`\`\`cpp
void merge(vector<int>& arr, int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    vector<int> L(n1), R(n2);

    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;

    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }

    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

void mergeSort(vector<int>& arr, int left, int right) {
    if (left >= right) return;

    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}
\`\`\`

**Quick sort (Lomuto partition)**

\`\`\`cpp
int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }

    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;

    int p = partition(arr, low, high);
    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
}
\`\`\`

**Heap sort (using STL heap)**

\`\`\`cpp
void heapSort(vector<int>& arr) {
    int n = (int)arr.size();

    // build max-heap
    make_heap(arr.begin(), arr.end());

    // repeatedly move max to end
    for (int i = n - 1; i > 0; i--) {
        pop_heap(arr.begin(), arr.begin() + i + 1);
    }
}
\`\`\`

**Counting sort (for small integer range)**

\`\`\`cpp
void countingSort(vector<int>& arr) {
    if (arr.empty()) return;

    int mn = *min_element(arr.begin(), arr.end());
    int mx = *max_element(arr.begin(), arr.end());
    int range = mx - mn + 1;

    vector<int> count(range, 0);
    for (int x : arr) {
        count[x - mn]++;
    }

    int idx = 0;
    for (int i = 0; i < range; i++) {
        while (count[i]--) {
            arr[idx++] = i + mn;
        }
    }
}
\`\`\`

### Dry run (merge sort on \`[5, 2, 9, 1]\`)

- Split: \`[5,2]\`, \`[9,1]\`
- Split: \`[5]\`, \`[2]\`, \`[9]\`, \`[1]\`
- Merge \`[5]\` and \`[2]\` -> \`[2,5]\`
- Merge \`[9]\` and \`[1]\` -> \`[1,9]\`
- Merge \`[2,5]\` and \`[1,9]\` -> \`[1,2,5,9]\`

### Pattern recognition cues

**Use sorting when:** problem becomes easier if data is ordered (two pointers, greedy); you need to group duplicates or find k-th element; you can afford O(n log n) and it simplifies logic drastically.

**Use counting/radix sort when:** values are integers in a small range; keys have fixed length (digits, characters).

### Common mistakes

- Using O(n^2) sorts on large n in contests.
- Assuming quick sort is always O(n log n) (worst-case O(n^2)).
- Forgetting stability requirements (e.g., when relative order matters).
- Implementing counting sort with wrong range or negative indices.

### Brute force -> optimized

Many problems: brute force is O(n^2) or complicated logic; sort + two pointers/greedy gives O(n log n) with clean logic. Example: 3Sum, meeting rooms, interval scheduling, etc.

### Practice set

**Easy:** Implement bubble sort and insertion sort; sort an array using \`std::sort\` with custom comparator.

**Medium:** Implement merge sort from scratch; implement quick sort with Lomuto or Hoare partition.

**Hard:** Sort an array of 0s, 1s, and 2s in one pass (Dutch national flag); implement counting sort for a given range.

### Interview questions

**Conceptual:** Compare merge sort and quick sort. When would you prefer counting sort over comparison-based sorts?

**Coding:** Implement merge sort. Sort colors (0/1/2) in one pass.`,
        resources: [{ label: "Sorting Visualizer", url: "https://visualgo.net/en/sorting", type: "article" }],
        quiz: [
          {
            q: "Which sorting algorithm has a worst-case time complexity of O(n^2) despite an average-case of O(n log n)?",
            options: ["Merge sort", "Quick sort", "Heap sort", "Counting sort"],
            answer: 1,
            explanation:
              "Quick sort degrades to O(n^2) with a consistently bad pivot choice (e.g., already-sorted input with last-element pivot).",
          },
        ],
      },
      {
        id: "t3_4",
        title: "Hashing: Concepts, Patterns, and When to Use",
        difficulty: "Easy",
        readTime: 18,
        content: `## Topic 3.4 -- Hashing: Concepts, Patterns, and When to Use

### Learning objective

After this topic, you will be able to:

- Explain how hash maps/sets work at a high level.
- Recognize core hashing patterns in interviews.
- Decide when to use hashing vs other techniques.
- Avoid common pitfalls with hashing.

### Definition

Hashing maps keys to indices in an array (buckets) using a hash function, enabling average O(1) insert, delete, and lookup. In C++: \`unordered_map<Key, Value>\` -- key-value store; \`unordered_set<Key>\` -- set of unique keys.

### Why it exists

Hashing trades space for time: instead of O(n) linear scan, you get O(1) average lookup. Enables patterns like complement lookup, frequency counting, and prefix-sum maps.

### Core intuition

Think of a hash map as a super-fast dictionary: you store \`(key -> value)\`, then later ask "Have I seen this key? What value did I store?" Many problems reduce to: "Have I seen a value that complements this one?", "How many times have I seen this value?", "What was the earliest index where this prefix sum occurred?"

### Visual diagram

Two-sum using hash map:

\`\`\`text
arr: [2, 7, 11, 15], target = 9

i = 0, x = 2
  need = 7, not in map
  map[2] = 0

i = 1, x = 7
  need = 2, found at index 0 -> pair (0, 1)
\`\`\`

### Types and variants (core patterns)

1. **Frequency counting** -- count occurrences of each element. Example: "Find the first non-repeating character."
2. **Complement lookup** -- for each x, check if \`target - x\` has been seen. Example: Two-sum, subarray sum = k.
3. **Prefix sum + hash map** -- store frequencies of prefix sums. Example: Count subarrays with sum = k, divisible by k.
4. **Grouping / canonical form** -- group by some transformed key. Example: Group anagrams (sort each word or count characters).
5. **Index mapping** -- store first/last index of each value. Example: Longest subarray with equal number of 0s and 1s (transform 0 -> -1).
6. **Sliding window + hash map/set** -- maintain counts of elements in current window. Example: Longest substring without repeating characters.

### Operations (typical usage)

**Frequency counting**

\`\`\`cpp
unordered_map<int, int> freq;

for (int x : arr) {
    freq[x]++;
}
\`\`\`

**Complement lookup (two-sum)**

\`\`\`cpp
unordered_map<int, int> pos; // value -> index

for (int i = 0; i < n; i++) {
    int need = target - arr[i];

    if (pos.count(need)) {
        return {pos[need], i};
    }

    pos[arr[i]] = i;
}
\`\`\`

**Prefix sum + map (subarray sum = k)**

\`\`\`cpp
unordered_map<long long, int> freq;
freq[0] = 1;

long long prefix = 0;
long long count = 0;

for (int x : arr) {
    prefix += x;
    long long need = prefix - k;

    if (freq.count(need)) {
        count += freq[need];
    }

    freq[prefix]++;
}
\`\`\`

### C++ implementation (group anagrams)

Problem: Given list of words, group anagrams together.

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

vector<vector<string>> groupAnagrams(const vector<string>& words) {
    unordered_map<string, vector<string>> groups;

    for (const string& s : words) {
        string key = s;
        sort(key.begin(), key.end()); // canonical form
        groups[key].push_back(s);
    }

    vector<vector<string>> result;
    for (auto& [key, group] : groups) {
        result.push_back(move(group));
    }

    return result;
}
\`\`\`

### Dry run (two-sum with hash map)

Array: \`[2, 7, 11, 15]\`, target = 9.

- i=0, x=2, need=7 -> not in map -> map[2]=0
- i=1, x=7, need=2 -> found at 0 -> return \`(0, 1)\`

### Complexity table

| Operation | Average time | Worst time | Space |
|---|---|---|---|
| Insert (map/set) | O(1) | O(n) | O(n) |
| Lookup | O(1) | O(n) | O(1) |
| Delete | O(1) | O(n) | O(1) |

In practice, average case is what you rely on in interviews.

### Pattern recognition cues (when to use hashing)

Use hashing when: you need fast membership checks ("have I seen this?"); you need frequency counts; you are doing complement lookup (two-sum style); you need to group by some property (anagrams, isomorphic strings); you are working with prefix sums and need to count subarrays; you need to reduce O(n^2) to O(n) by avoiding nested loops.

Typical phrases: "Find if there exists a pair...", "Count number of subarrays...", "Group words/strings...", "Find longest subarray/substring with...", "Check if two strings are isomorphic/anagrams..."

### Common mistakes

- Using \`operator[]\` on \`unordered_map\` when you only want to check existence (it inserts a default).
- Assuming O(1) worst-case (adversarial inputs can cause collisions).
- Forgetting to handle negative numbers or large sums (use \`long long\`).
- Not clearing maps between test cases in multi-test problems.
- Using hash maps when a simpler array/vector would suffice (e.g., small alphabet).

### Brute force -> optimized

**Two-sum:** Brute force: O(n^2) nested loops. Hash map: O(n) single pass.

**Subarray sum = k:** Brute force: O(n^2) over all subarrays. Prefix + map: O(n).

### Practice set

**Easy:** Two-sum using hash map; check if two strings are anagrams.

**Medium:** Group anagrams; count subarrays with sum = k; longest substring without repeating characters.

**Hard:** Longest consecutive sequence in an unsorted array; subarray sum divisible by k; 4Sum II (count quadruplets with sum = 0 using hash map).

### Interview questions

**Conceptual:** How does a hash map achieve average O(1) operations? What are the main hashing patterns you use in interviews?

**Coding:** Implement two-sum using a hash map. Group anagrams efficiently.`,
        resources: [{ label: "Hashing Practice", url: "https://leetcode.com/tag/hash-table/", type: "practice" }],
        quiz: [
          {
            q: "What is a risk of using operator[] on an unordered_map just to check if a key exists?",
            options: [
              "It throws an exception",
              "It silently inserts a default value for that key",
              "It sorts the map",
              "It is slower than a vector scan",
            ],
            answer: 1,
            explanation:
              "unordered_map's operator[] inserts a default-constructed value if the key doesn't exist, which can unintentionally grow the map. Use find() or count() to just check existence.",
          },
        ],
      },
      {
        id: "t3_5",
        title: "Solved Coding Problems (Module 3 Focus)",
        difficulty: "Medium",
        readTime: 32,
        content: `## Solved Coding Problems (Module 3 Focus)

Below are 10 important problems with detailed solutions, combining searching, sorting, and hashing.

---

### Problem 1: Two Sum

**Statement:** Given an array and a target, return indices of two numbers that add up to the target.

**Pattern:** Hashing (complement lookup).

**Intuition:** For each x, check if \`target - x\` has been seen.

\`\`\`cpp
vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> pos; // value -> index

    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];

        if (pos.count(need)) {
            return {pos[need], i};
        }

        pos[nums[i]] = i;
    }

    return {}; // no solution
}
\`\`\`

**Complexity:** Time O(n), Space O(n). **Pattern cues:** "Two numbers", "sum = target", unsorted array.

---

### Problem 2: 3Sum

**Statement:** Find all unique triplets that sum to zero.

**Pattern:** Sorting + two pointers.

**Intuition:** Sort the array. Fix one element, then use two pointers for the remaining two.

\`\`\`cpp
vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> result;
    int n = (int)nums.size();

    for (int i = 0; i < n; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue; // skip duplicates

        int left = i + 1;
        int right = n - 1;

        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];

            if (sum == 0) {
                result.push_back({nums[i], nums[left], nums[right]});
                left++;
                right--;

                while (left < right && nums[left] == nums[left - 1]) left++;
                while (left < right && nums[right] == nums[right + 1]) right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}
\`\`\`

**Complexity:** Time O(n^2), Space O(1) extra (ignoring output). **Pattern cues:** "Triplets", "sum = target", avoid duplicates.

---

### Problem 3: Subarray Sum Equals K

**Statement:** Count subarrays with sum exactly k. **Pattern:** Prefix sum + hash map. (See Topic 2 / Topic 3.4 for the full code.) **Complexity:** Time O(n), Space O(n).

---

### Problem 4: Group Anagrams

**Statement:** Group words that are anagrams. **Pattern:** Hashing (grouping by canonical form). (Full code shown in Topic 3.4.) **Complexity:** Time O(n * L log L) where L = max word length, Space O(n * L).

---

### Problem 5: Kth Largest Element in an Array

**Statement:** Find the kth largest element.

**Pattern:** Sorting (or Quickselect).

\`\`\`cpp
int findKthLargest(vector<int>& nums, int k) {
    sort(nums.begin(), nums.end(), greater<int>());
    return nums[k - 1];
}
\`\`\`

**Complexity:** Time O(n log n), Space O(1) extra. **Pattern cues:** "Kth largest/smallest", unsorted array.

---

### Problem 6: Merge Intervals

**Statement:** Given intervals, merge overlapping ones.

**Pattern:** Sorting + linear scan.

**Intuition:** Sort by start time, then merge overlapping intervals.

\`\`\`cpp
vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> result;

    for (const auto& interval : intervals) {
        if (result.empty() || result.back()[1] < interval[0]) {
            result.push_back(interval);
        } else {
            result.back()[1] = max(result.back()[1], interval[1]);
        }
    }

    return result;
}
\`\`\`

**Complexity:** Time O(n log n), Space O(n) for result. **Pattern cues:** "Intervals", "merge", "overlap".

---

### Problem 7: Longest Consecutive Sequence

**Statement:** Find length of longest consecutive elements sequence in an unsorted array.

**Pattern:** Hashing (set + smart start detection).

**Intuition:** Insert all elements into a set. For each x, if \`x-1\` is not present, x is a start of a sequence; expand forward.

\`\`\`cpp
int longestConsecutive(const vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int best = 0;

    for (int x : s) {
        if (!s.count(x - 1)) { // start of sequence
            int current = x;
            int length = 1;

            while (s.count(current + 1)) {
                current++;
                length++;
            }

            best = max(best, length);
        }
    }

    return best;
}
\`\`\`

**Complexity:** Time O(n) average, Space O(n). **Pattern cues:** "Consecutive", "unsorted", "longest sequence".

---

### Problem 8: Minimum Size Subarray Sum

**Statement:** Given array of positive integers and a target, find minimal length of a contiguous subarray with sum >= target.

**Pattern:** Sliding window.

\`\`\`cpp
int minSubArrayLen(int target, vector<int>& nums) {
    int n = (int)nums.size();
    int left = 0;
    long long sum = 0;
    int minLen = INT_MAX;

    for (int right = 0; right < n; right++) {
        sum += nums[right];

        while (sum >= target) {
            minLen = min(minLen, right - left + 1);
            sum -= nums[left];
            left++;
        }
    }

    return (minLen == INT_MAX ? 0 : minLen);
}
\`\`\`

**Complexity:** Time O(n), Space O(1). **Pattern cues:** "Minimum length", "sum >= target", positive numbers.

---

### Problem 9: Aggressive Cows (Binary Search on Answer)

**Statement:** Given stall positions and \`c\` cows, place cows so that the minimum distance between any two cows is maximized.

**Pattern:** Sorting + binary search on answer.

**Intuition:** Sort stalls. Binary search on distance \`d\`. \`can(d)\`: greedily place cows with at least \`d\` distance.

\`\`\`cpp
bool canPlace(const vector<int>& stalls, int c, int d) {
    int count = 1;
    int last = stalls[0];

    for (int i = 1; i < (int)stalls.size(); i++) {
        if (stalls[i] - last >= d) {
            count++;
            last = stalls[i];
            if (count == c) return true;
        }
    }

    return false;
}

int maxMinDistance(vector<int>& stalls, int c) {
    sort(stalls.begin(), stalls.end());

    int low = 0;
    int high = stalls.back() - stalls.front();
    int ans = 0;

    while (low <= high) {
        int mid = low + (high - low) / 2;

        if (canPlace(stalls, c, mid)) {
            ans = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return ans;
}
\`\`\`

**Complexity:** Time O(n log(range) + n log n), Space O(1). **Pattern cues:** "Maximize minimum distance", "place c items", monotonic feasibility.

---

### Problem 10: Top K Frequent Elements

**Statement:** Return the k most frequent elements.

**Pattern:** Hashing + sorting.

\`\`\`cpp
vector<int> topKFrequent(const vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    for (int x : nums) freq[x]++;

    vector<pair<int, int>> v; // (frequency, value)
    for (auto& [val, f] : freq) {
        v.push_back({f, val});
    }

    sort(v.begin(), v.end(), greater<pair<int, int>>());

    vector<int> result;
    for (int i = 0; i < k; i++) {
        result.push_back(v[i].second);
    }

    return result;
}
\`\`\`

**Complexity:** Time O(n + m log m) where m = number of distinct elements, Space O(m). **Pattern cues:** "Top k", "frequent", "most common".`,
        resources: [],
        quiz: [
          {
            q: 'In the "Aggressive Cows" problem, what is being binary-searched over?',
            options: [
              "The stall indices",
              "The number of cows",
              "The minimum distance between placed cows",
              "The array length",
            ],
            answer: 2,
            explanation:
              "We binary search over the candidate minimum distance d, using a greedy can(d) check to see if c cows can be placed with at least distance d apart.",
          },
        ],
      },
      {
        id: "t3_6",
        title: "📝 Quiz — Searching, Sorting & Hashing",
        difficulty: "Easy",
        readTime: 6,
        content: `## Module 3 Quiz

Test your understanding of searching techniques, sorting algorithms, and hashing patterns.`,
        resources: [],
        quiz: [
          {
            q: "Which sorting algorithm is stable and has O(n log n) worst-case time?",
            options: ["Quick sort", "Heap sort", "Merge sort", "Selection sort"],
            answer: 2,
            explanation: "Merge sort is stable and guarantees O(n log n) in the best, average, and worst cases.",
          },
          {
            q: "Binary search on answer is applicable when:",
            options: [
              "Array is sorted.",
              "Feasibility function is monotonic.",
              "Elements are distinct.",
              "Input size is small.",
            ],
            answer: 1,
            explanation: "The key requirement is a monotonic feasibility function can(x).",
          },
          {
            q: 'Which pattern is best for "count subarrays with sum = k"?',
            options: ["Two pointers", "Prefix sum + hash map", "Sorting", "Binary search"],
            answer: 1,
            explanation: "Prefix sum + hash map handles negative numbers correctly and runs in O(n).",
          },
          {
            q: "Time complexity of average lookup in unordered_map is:",
            options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
            answer: 2,
            explanation: "unordered_map gives O(1) average-case lookup via hashing.",
          },
          {
            q: "For small integer range sorting, which algorithm can be O(n)?",
            options: ["Quick sort", "Merge sort", "Counting sort", "Heap sort"],
            answer: 2,
            explanation:
              "Counting sort runs in O(n + k) where k is the value range, which is O(n) for a small, fixed range.",
          },
        ],
      },
      {
        id: "t3_7",
        title: "Module 3 Revision Notes",
        difficulty: "Easy",
        readTime: 6,
        content: `## Module 3 Revision Notes (Condensed)

### Searching

- Linear search: O(n), no preconditions.
- Binary search: O(log n), requires sorted data or monotonic predicate.
- Binary search on answer: optimize min/max x with monotonic \`can(x)\`.

### Sorting

- Comparison-based: bubble, insertion, selection (O(n^2)); merge, quick, heap (O(n log n)).
- Non-comparison: counting, radix, bucket (can be O(n) for special cases).
- Use \`std::sort\` in interviews; know merge and quick conceptually.

### Hashing patterns

- Frequency counting.
- Complement lookup (two-sum).
- Prefix sum + map (subarray sums).
- Grouping (anagrams, isomorphic).
- Sliding window + map/set (distinct elements).

### When to use hashing

- Need fast membership or frequency.
- Want to reduce O(n^2) to O(n).`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m4",
    title: "Linked Lists, Stacks, Queues & Deques",
    emoji: "🔗",
    topics: [
      {
        id: "m4_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Linked Lists, Stacks, Queues & Deques**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m5",
    title: "Recursion, Backtracking & Divide-and-Conquer",
    emoji: "🔁",
    topics: [
      {
        id: "m5_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Recursion, Backtracking & Divide-and-Conquer**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m6",
    title: "Bit Manipulation, Greedy & Intervals",
    emoji: "⚡",
    topics: [
      {
        id: "m6_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Bit Manipulation, Greedy & Intervals**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m7",
    title: "Trees, BSTs, Heaps & Tries",
    emoji: "🌳",
    topics: [
      {
        id: "m7_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Trees, BSTs, Heaps & Tries**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m8",
    title: "Graph Foundations & Traversal",
    emoji: "🕸️",
    topics: [
      {
        id: "m8_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Graph Foundations & Traversal**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m9",
    title: "Advanced Graph Algorithms",
    emoji: "🌍",
    topics: [
      {
        id: "m9_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Advanced Graph Algorithms**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m10",
    title: "Dynamic Programming",
    emoji: "🧮",
    topics: [
      {
        id: "m10_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Dynamic Programming**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m11",
    title: "Advanced DSA & String Algorithms",
    emoji: "🔬",
    topics: [
      {
        id: "m11_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Advanced DSA & String Algorithms**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
  {
    id: "m12",
    title: "Interview Mastery & Placement Practice",
    emoji: "🎯",
    topics: [
      {
        id: "m12_soon",
        title: "🚧 Coming Soon",
        difficulty: "Easy",
        readTime: 2,
        content: `## Coming Soon

This module (**Interview Mastery & Placement Practice**) is currently in production and will be added to the course shortly with the same depth and quality as the modules already available — full explanations, diagrams, C++17 implementations, dry runs, solved problems, and a quiz.

### What to expect

- Complete topic-by-topic breakdown
- Copyable, production-quality C++ code samples
- Dry runs and complexity tables
- Curated practice problems
- A module quiz to test your understanding

Check back soon, or continue with the modules that are already live.`,
        resources: [],
        quiz: [],
      },
    ],
  },
];
