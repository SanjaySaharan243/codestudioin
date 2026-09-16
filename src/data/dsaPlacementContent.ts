// @ts-nocheck
// Condensed Placement-Focused DSA Syllabus
// 7 Modules | 30 Topics | 7 Quizzes

const quizFor = (moduleName: string) => [
  {
    q: `Which is the most placement-relevant reason to master ${moduleName}?`,
    options: [
      "It appears in almost every coding round",
      "It is only useful for research",
      "It is not testable",
      "It has no interview value",
    ],
    answer: 0,
    explanation: `${moduleName} concepts are directly tested in campus placements and SDE interviews.`,
  },
  {
    q: `Best strategy while solving a ${moduleName} problem in an interview?`,
    options: [
      "Jump straight to code",
      "Clarify → brute force → optimise → code → test",
      "Guess the answer",
      "Skip edge cases",
    ],
    answer: 1,
    explanation: "Interviewers evaluate structured problem-solving, not just correctness.",
  },
];

export const rawDsaPlacementModules = [
  // ─────────────────────────────────────────────
  {
    id: "m1",
    title: "Foundations & Linear Data Structures",
    emoji: "📊",
    topics: [
      {
        id: "t1_1",
        title: "Time & Space Complexity",
        difficulty: "Easy",
        readTime: 10,
        content: `## Time & Space Complexity

Time complexity tells how the running time grows as input size grows — **not the actual seconds** on your machine. We measure the number of basic operations as a function of \`n\`.

### Common Big-O classes

- **O(1)** — Constant (does not grow with n)
- **O(log n)** — Logarithmic (binary search, divide in half)
- **O(n)** — Linear (simple loops)
- **O(n log n)** — Efficient sorting (merge/quick sort)
- **O(n²)** — Nested loops
- **O(2ⁿ), O(n!)** — Brute-force / backtracking

### Example: simple loop
\`\`\`cpp
int sum = 0;
for (int i = 0; i < n; i++) sum += a[i];
// Time: O(n)  |  Space: O(1)
\`\`\`

### Space Complexity
Measures **extra memory** used by the algorithm.
- A few variables → O(1)
- Array of size n → O(n)
- 2D array n × m → O(n·m)

### Best, Average, Worst Case
Interviews almost always mean **worst case** when they say Big-O.

**Linear search:**
- Best: element at index 0 → O(1)
- Worst: not found → O(n)
- Reported: **O(n)**

### Quick check
Two independent loops from 0..n-1 → **O(n) + O(n) = O(n)** (constants dropped).`,
        resources: [
          { label: "Big-O Cheat Sheet", url: "https://www.bigocheatsheet.com/", type: "article" },
          {
            label: "Time Complexity — freeCodeCamp",
            url: "https://www.freecodecamp.org/news/big-o-notation-why-it-matters-and-why-it-doesnt-1674cfa8a23c/",
            type: "article",
          },
        ],
        quiz: [
          {
            q: "Time complexity of binary search?",
            options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
            answer: 1,
            explanation: "Binary search halves the search space each step → O(log n).",
          },
        ],
      },
      {
        id: "t1_2",
        title: "Arrays — Two-Pointer, Sliding Window, Prefix Sum",
        difficulty: "Easy",
        readTime: 15,
        content: `## Arrays — The Placement Powerhouse

Arrays are the base for most patterns: **two-pointer, sliding window, prefix sums, hashing**.

### Key facts
- Index access: **O(1)**
- Traversal: **O(n)**
- Insertion/deletion in middle: **O(n)** (shifting)

---

### 1. Two-Pointer — Pair Sum (Sorted Array)
\`\`\`cpp
pair<int,int> twoSum(vector<int>& nums, int target) {
    int l = 0, r = nums.size() - 1;
    while (l < r) {
        int s = nums[l] + nums[r];
        if (s == target) return {l, r};
        if (s < target) l++; else r--;
    }
    return {-1, -1};
}
\`\`\`

### 2. Sliding Window — Max Sum Subarray of size K
\`\`\`cpp
int maxSum(vector<int>& nums, int k) {
    int window = 0;
    for (int i = 0; i < k; i++) window += nums[i];
    int ans = window;
    for (int i = k; i < nums.size(); i++) {
        window += nums[i] - nums[i - k];
        ans = max(ans, window);
    }
    return ans;
}
\`\`\`

### 3. Prefix Sum — Range queries in O(1)
\`\`\`cpp
pref[i] = pref[i-1] + nums[i];
// rangeSum(l, r) = pref[r] - pref[l-1]
\`\`\`

### 4. Subarray Sum Equals K (Prefix + HashMap)
If current prefix sum is \`S\`, any earlier prefix \`S - k\` gives a valid subarray.

### Subarray vs Subsequence
- **Subarray** — contiguous
- **Subsequence** — order preserved, not contiguous

### Interview shortcuts
- Sorted array → **two pointers / binary search**
- Contiguous subarray → **sliding window / prefix sum**
- Count of subarrays → **prefix + hashmap**
- Pair/triplet → **sort + two pointers**

### Top problems
Two Sum II, Remove Duplicates, Container With Most Water, Max Sum Subarray of K, Min Size Subarray Sum, Longest Subarray with K Distinct, Subarray Sum = K, Product Except Self, Merge Intervals, Kadane's.`,
        resources: [
          {
            label: "Sliding Window Patterns",
            url: "https://leetcode.com/discuss/general-discussion/657507/",
            type: "article",
          },
          { label: "Practice: Arrays", url: "https://leetcode.com/tag/array/", type: "practice" },
        ],
        quiz: [
          {
            q: "Best pattern for range sum queries?",
            options: ["Sliding window", "Two pointers", "Prefix sum", "Backtracking"],
            answer: 2,
            explanation: "Prefix sums answer range queries in O(1) after O(n) preprocessing.",
          },
        ],
      },
      {
        id: "t1_3",
        title: "Strings — Patterns, Palindromes, Anagrams",
        difficulty: "Easy",
        readTime: 15,
        content: `## Strings

Treat a string as an **array of characters**. Most problems reduce to two-pointer, sliding window, or frequency counting.

### 1. Reverse a String (two pointer)
\`\`\`cpp
void reverse(string& s) {
    int l = 0, r = s.size() - 1;
    while (l < r) swap(s[l++], s[r--]);
}
\`\`\`

### 2. Palindrome Check
\`\`\`cpp
bool isPalindrome(string s) {
    int l = 0, r = s.size() - 1;
    while (l < r) if (s[l++] != s[r--]) return false;
    return true;
}
\`\`\`

### 3. Anagram Check (frequency map)
\`\`\`cpp
bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    vector<int> freq(26, 0);
    for (int i = 0; i < s.size(); i++) {
        freq[s[i]-'a']++;
        freq[t[i]-'a']--;
    }
    for (int x : freq) if (x) return false;
    return true;
}
\`\`\`

### 4. Longest Substring Without Repeating Characters (Sliding Window)
\`\`\`cpp
int lengthOfLongestSubstring(string s) {
    vector<int> last(256, -1);
    int l = 0, ans = 0;
    for (int r = 0; r < s.size(); r++) {
        if (last[s[r]] >= l) l = last[s[r]] + 1;
        last[s[r]] = r;
        ans = max(ans, r - l + 1);
    }
    return ans;
}
\`\`\`

### Interview shortcuts
- Repeated characters → **frequency map**
- Longest/shortest substring → **sliding window**
- Pattern matching → **KMP / Rabin-Karp**
- Cleanup/compare ends → **two pointers**

### Top problems
Reverse String, Valid Palindrome, Anagram, Group Anagrams, Longest Substring Without Repeat, Min Window Substring, Longest Repeating Char Replacement, strStr, Reverse Words, Count and Say.`,
        resources: [
          { label: "KMP Explained", url: "https://cp-algorithms.com/string/prefix-function.html", type: "article" },
          { label: "Practice: Strings", url: "https://leetcode.com/tag/string/", type: "practice" },
        ],
        quiz: [
          {
            q: "Anagram check is best done with?",
            options: ["Sorting only", "Frequency map", "Recursion", "Prefix sums"],
            answer: 1,
            explanation: "Frequency counting gives O(n) time vs O(n log n) for sorting.",
          },
        ],
      },
      {
        id: "t1_4",
        title: "Linked List — Reversal, Cycle Detection, Merge",
        difficulty: "Medium",
        readTime: 18,
        content: `## Linked List

Nodes are **not contiguous** — you cannot index directly. Every solution is about carefully moving pointers.

### Complexity mindset
- Access by position: **O(n)**
- Insert/delete at head: **O(1)**
- Insert/delete in middle: **O(n)**

### 1. Reverse a Linked List (must-know!)
\`\`\`cpp
Node* reverse(Node* head) {
    Node *prev = nullptr, *curr = head;
    while (curr) {
        Node* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}
\`\`\`

### 2. Find Middle (slow/fast)
\`\`\`cpp
Node* middle(Node* head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}
\`\`\`

### 3. Cycle Detection — Floyd's Algorithm
\`\`\`cpp
bool hasCycle(Node* head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}
\`\`\`

### 4. Merge Two Sorted Lists (dummy node pattern)
\`\`\`cpp
Node* merge(Node* l1, Node* l2) {
    Node dummy(0);
    Node* tail = &dummy;
    while (l1 && l2) {
        if (l1->data <= l2->data) { tail->next = l1; l1 = l1->next; }
        else { tail->next = l2; l2 = l2->next; }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}
\`\`\`

### Key patterns
- **Dummy node** — cleaner insert/merge
- **Slow/fast pointers** — middle, cycle
- **Prev/curr/next** — reversal
- **Two-list merge** — ordered lists

### Top problems
Reverse LL, Detect Cycle, Find Middle, Merge Two Sorted, Add Two Numbers, Remove Nth from End, Reverse in K-groups, Clone with Random Pointer, Merge Sort on LL, Intersection of Two LL.`,
        resources: [{ label: "Linked List Patterns", url: "https://leetcode.com/tag/linked-list/", type: "practice" }],
        quiz: [
          {
            q: "Best way to find the middle of a linked list in one pass?",
            options: ["Count then divide", "Slow/fast pointers", "Recursion", "Reverse it"],
            answer: 1,
            explanation: "Slow moves 1 step, fast moves 2 → when fast ends, slow is at middle.",
          },
        ],
      },
      {
        id: "t1_5",
        title: "Stack — Monotonic, Parentheses, Next Greater",
        difficulty: "Medium",
        readTime: 18,
        content: `## Stack (LIFO)

Used for **undo, expression evaluation, and monotonic patterns**.

### Core ops — all O(1)
push, pop, top, empty

### 1. Valid Parentheses
\`\`\`cpp
bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) return false;
            char t = st.top(); st.pop();
            if ((c==')'&&t!='(')||(c==']'&&t!='[')||(c=='}'&&t!='{')) return false;
        }
    }
    return st.empty();
}
\`\`\`

### 2. Next Greater Element (monotonic stack)
\`\`\`cpp
vector<int> nge(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, -1);
    stack<int> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && st.top() <= nums[i]) st.pop();
        if (!st.empty()) ans[i] = st.top();
        st.push(nums[i]);
    }
    return ans;
}
\`\`\`

### 3. Min Stack — getMin in O(1)
Use an auxiliary stack that stores running minimum.

### 4. Largest Rectangle in Histogram (Hard classic)
Monotonic increasing stack of indices. When current bar is smaller, pop and compute area with the popped bar as height.

### Interview shortcuts
- **Nearest greater/smaller** → monotonic stack
- **Matching symbols** → stack
- **Minimum so far** → min stack
- **Undo / nested processing** → stack

### Top problems
Valid Parentheses, Min Stack, Next Greater Element, Daily Temperatures, Stock Span, Largest Rectangle in Histogram, Evaluate RPN, Basic Calculator, Remove K Digits, Decode String.`,
        resources: [
          { label: "Monotonic Stack Guide", url: "https://leetcode.com/discuss/study-guide/2347639/", type: "article" },
        ],
        quiz: [
          {
            q: "Which problem is classic monotonic stack?",
            options: ["Binary Search", "Next Greater Element", "Merge Sort", "Kadane's"],
            answer: 1,
            explanation: "NGE is the canonical monotonic-stack pattern.",
          },
        ],
      },
      {
        id: "t1_6",
        title: "Queue & Deque — BFS, Circular Queue, Sliding Window Max",
        difficulty: "Medium",
        readTime: 12,
        content: `## Queue (FIFO) & Deque

### Uses
- **BFS traversal** in trees/graphs
- **Level-order** processing
- **Circular queue** for buffers
- **Deque** for sliding window maximum

### Sliding Window Maximum (Monotonic Deque)
\`\`\`cpp
vector<int> maxWindow(vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> ans;
    for (int i = 0; i < nums.size(); i++) {
        while (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] < nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}
\`\`\`

### Top problems
Implement Queue using Stacks, Circular Queue, Sliding Window Maximum, First Non-Repeating Character in Stream, Rotten Oranges (BFS).`,
        resources: [{ label: "Deque Patterns", url: "https://leetcode.com/tag/queue/", type: "practice" }],
        quiz: [
          {
            q: "Sliding Window Maximum is optimally solved with?",
            options: ["Stack", "Deque", "Heap only", "Prefix sum"],
            answer: 1,
            explanation: "Monotonic deque gives O(n) time.",
          },
        ],
      },
      {
        id: "t1_7",
        title: "📝 Quiz — Foundations & Linear DS",
        difficulty: "Easy",
        readTime: 5,
        content: `## Module 1 Quiz\n\nTest your understanding of complexity, arrays, strings, linked lists, stacks, and queues.`,
        resources: [],
        quiz: quizFor("Foundations & Linear DS"),
      },
    ],
  },

  // ─────────────────────────────────────────────
  {
    id: "m2",
    title: "Searching, Sorting & Hashing",
    emoji: "🔍",
    topics: [
      {
        id: "t2_1",
        title: "Searching — Linear, Binary, Binary Search on Answer",
        difficulty: "Medium",
        readTime: 12,
        content: `## Searching

### Linear Search — O(n)
Scan every element.

### Binary Search — O(log n)
Requires **sorted** array.
\`\`\`cpp
int binarySearch(vector<int>& a, int x) {
    int l = 0, r = a.size() - 1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (a[m] == x) return m;
        if (a[m] < x) l = m + 1;
        else r = m - 1;
    }
    return -1;
}
\`\`\`

### Binary Search on Answer (very common in placements)
When the answer lies in a numeric range and has a **monotonic predicate**:
- Koko Eating Bananas
- Ship Within D Days
- Split Array Largest Sum
- Aggressive Cows

**Template:**
\`\`\`cpp
int lo = minAns, hi = maxAns;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (feasible(mid)) hi = mid;
    else lo = mid + 1;
}
return lo;
\`\`\``,
        resources: [
          {
            label: "Binary Search Patterns",
            url: "https://leetcode.com/discuss/general-discussion/786126/",
            type: "article",
          },
        ],
        quiz: [
          {
            q: "Binary Search on Answer requires?",
            options: ["Sorted array", "Monotonic predicate", "Hashmap", "Recursion"],
            answer: 1,
            explanation: "The predicate f(x) must be monotonic to binary-search over the answer space.",
          },
        ],
      },
      {
        id: "t2_2",
        title: "Sorting — Merge, Quick, Comparisons",
        difficulty: "Medium",
        readTime: 15,
        content: `## Sorting Algorithms

| Algorithm | Time (avg) | Time (worst) | Space | Stable |
|-----------|-----------|--------------|-------|--------|
| Bubble    | O(n²)     | O(n²)        | O(1)  | Yes    |
| Selection | O(n²)     | O(n²)        | O(1)  | No     |
| Insertion | O(n²)     | O(n²)        | O(1)  | Yes    |
| **Merge** | O(n log n)| O(n log n)   | O(n)  | Yes    |
| **Quick** | O(n log n)| O(n²)        | O(log n)| No   |
| Heap      | O(n log n)| O(n log n)   | O(1)  | No     |

### Merge Sort — divide & conquer, stable
Split, sort halves, merge.

### Quick Sort — partition around pivot
Fast in practice; worst case with bad pivots.

### When to use what
- Interview default → **Merge Sort** if stability matters, else **Quick Sort**
- Small n → Insertion Sort
- Known small range integers → Counting Sort O(n+k)`,
        resources: [{ label: "Sorting Visualizer", url: "https://visualgo.net/en/sorting", type: "article" }],
        quiz: [
          {
            q: "Which sort has O(n²) worst case?",
            options: ["Merge Sort", "Quick Sort", "Heap Sort", "None"],
            answer: 1,
            explanation: "Quick Sort degrades to O(n²) with worst-case pivots.",
          },
        ],
      },
      {
        id: "t2_3",
        title: "Hashing — HashMap, HashSet, Frequency Counting",
        difficulty: "Easy",
        readTime: 12,
        content: `## Hashing

Average **O(1)** insert/lookup/delete — the workhorse of interview problems.

### Frequency Counting Pattern
\`\`\`cpp
unordered_map<int,int> freq;
for (int x : nums) freq[x]++;
\`\`\`

### Classic uses
- **Two Sum** — store complement
- **Group Anagrams** — key by sorted string
- **Longest Consecutive Sequence** — HashSet
- **Subarray Sum Equals K** — prefix sum + hashmap

### Collision resolution
- **Chaining** (linked lists per bucket)
- **Open addressing** (linear/quadratic probing)

### Interview rule
If alphabet is fixed (lowercase a-z), use \`int freq[26]\` — faster than hashmap.`,
        resources: [{ label: "Hashing Practice", url: "https://leetcode.com/tag/hash-table/", type: "practice" }],
        quiz: [
          {
            q: "Average-case lookup in a hash map?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 0,
            explanation: "Well-designed hash maps give O(1) average.",
          },
        ],
      },
      {
        id: "t2_4",
        title: "Two-Pointer & Sliding Window — Harder Patterns",
        difficulty: "Medium",
        readTime: 12,
        content: `## Two-Pointer & Sliding Window — Revisited

### Two-Pointer template
Sort → move l, r based on condition.

Classic: **3Sum**
\`\`\`cpp
sort(nums.begin(), nums.end());
for (int i = 0; i < n - 2; i++) {
    int l = i + 1, r = n - 1;
    while (l < r) {
        int s = nums[i] + nums[l] + nums[r];
        if (s == 0) { /* record */; l++; r--; }
        else if (s < 0) l++;
        else r--;
    }
}
\`\`\`

### Sliding Window (variable size) template
\`\`\`cpp
int l = 0;
for (int r = 0; r < n; r++) {
    add(nums[r]);
    while (invalid()) remove(nums[l++]);
    ans = max(ans, r - l + 1);
}
\`\`\`

### Top problems
3Sum, 4Sum, Container With Most Water, Trapping Rain Water, Longest Substring With At Most K Distinct, Minimum Window Substring.`,
        resources: [],
        quiz: [
          {
            q: "3Sum reduces to?",
            options: ["Sort + two pointers", "DP", "BFS", "Stack"],
            answer: 0,
            explanation: "Fix one element, use two pointers on the rest.",
          },
        ],
      },
      {
        id: "t2_5",
        title: "📝 Quiz — Search, Sort & Hash",
        difficulty: "Easy",
        readTime: 5,
        content: `## Module 2 Quiz`,
        resources: [],
        quiz: quizFor("Searching, Sorting & Hashing"),
      },
    ],
  },

  // ─────────────────────────────────────────────
  {
    id: "m3",
    title: "Recursion, Backtracking & Divide-and-Conquer",
    emoji: "🔁",
    topics: [
      {
        id: "t3_1",
        title: "Recursion — Base Case, Call Stack, Tail Recursion",
        difficulty: "Medium",
        readTime: 12,
        content: `## Recursion

Every recursion needs a **base case** and a **recursive step** that moves toward it.

### Template
\`\`\`cpp
int solve(state) {
    if (baseCase) return trivialAnswer;
    return combine(solve(smallerState));
}
\`\`\`

### Recursion Tree
Visualize calls as a tree. Time complexity = number of nodes × work per node.

### Classic examples
- Factorial, Fibonacci
- Sum of array, reverse string
- Tower of Hanoi
- Tree traversals`,
        resources: [],
        quiz: [
          {
            q: "What must every recursive function have?",
            options: ["A loop", "A base case", "A hashmap", "A stack"],
            answer: 1,
            explanation: "Without a base case, recursion is infinite.",
          },
        ],
      },
      {
        id: "t3_2",
        title: "Backtracking — Subsets, Permutations, N-Queens",
        difficulty: "Hard",
        readTime: 18,
        content: `## Backtracking

**Try → Recurse → Undo.** Explore all choices, backtrack on failure.

### Template
\`\`\`cpp
void backtrack(state, choices) {
    if (isSolution(state)) { record(state); return; }
    for (choice : choices) {
        apply(choice);
        backtrack(newState, remainingChoices);
        undo(choice);
    }
}
\`\`\`

### Subsets
\`\`\`cpp
void dfs(int i, vector<int>& cur, vector<int>& nums, vector<vector<int>>& ans) {
    if (i == nums.size()) { ans.push_back(cur); return; }
    dfs(i + 1, cur, nums, ans);           // skip
    cur.push_back(nums[i]);
    dfs(i + 1, cur, nums, ans);           // pick
    cur.pop_back();
}
\`\`\`

### Top problems
Subsets, Permutations, Combinations, Combination Sum, N-Queens, Sudoku Solver, Word Search, Palindrome Partitioning.`,
        resources: [],
        quiz: [
          {
            q: "N-Queens is solved using?",
            options: ["DP", "Backtracking", "BFS", "Prefix sum"],
            answer: 1,
            explanation: "Place queen → recurse → undo if invalid.",
          },
        ],
      },
      {
        id: "t3_3",
        title: "Divide & Conquer — Merge Sort, Master Theorem",
        difficulty: "Medium",
        readTime: 12,
        content: `## Divide & Conquer

**Divide** problem into smaller parts, **conquer** each, **combine**.

### Master Theorem
For T(n) = a·T(n/b) + f(n):
- If f(n) = O(n^(log_b(a) - ε)) → T(n) = Θ(n^log_b(a))
- If f(n) = Θ(n^log_b(a)) → T(n) = Θ(n^log_b(a) · log n)
- If f(n) = Ω(n^(log_b(a) + ε)) → T(n) = Θ(f(n))

### Examples
- Merge Sort: T(n) = 2T(n/2) + O(n) → **O(n log n)**
- Binary Search: T(n) = T(n/2) + O(1) → **O(log n)**
- Karatsuba: T(n) = 3T(n/2) + O(n) → **O(n^1.58)**`,
        resources: [],
        quiz: [
          {
            q: "Merge sort recurrence?",
            options: ["T(n)=T(n/2)+O(1)", "T(n)=2T(n/2)+O(n)", "T(n)=T(n-1)+O(n)", "T(n)=T(n/3)+O(1)"],
            answer: 1,
            explanation: "Two halves + linear merge.",
          },
        ],
      },
      {
        id: "t3_4",
        title: "Greedy Algorithms — Activity Selection, Interval Scheduling",
        difficulty: "Medium",
        readTime: 12,
        content: `## Greedy

Make the **locally optimal** choice at each step, hoping for a global optimum. Works when the problem has the **greedy-choice property** and **optimal substructure**.

### Classic Problems
- **Activity Selection** — sort by end time, pick non-overlapping
- **Fractional Knapsack** — sort by value/weight ratio
- **Huffman Coding**
- **Coin Change (Greedy)** — works only for canonical coin systems

### Activity Selection
\`\`\`cpp
sort(intervals.begin(), intervals.end(), [](auto& a, auto& b){ return a[1] < b[1]; });
int count = 1, end = intervals[0][1];
for (int i = 1; i < intervals.size(); i++) {
    if (intervals[i][0] >= end) { count++; end = intervals[i][1]; }
}
\`\`\`

### Warning
Greedy fails for **general Coin Change** (need DP).`,
        resources: [],
        quiz: [
          {
            q: "Activity selection sorts by?",
            options: ["Start time", "End time", "Duration", "Random"],
            answer: 1,
            explanation: "Earliest-finishing activities maximize remaining time.",
          },
        ],
      },
      {
        id: "t3_5",
        title: "📝 Quiz — Recursion & Backtracking",
        difficulty: "Easy",
        readTime: 5,
        content: `## Module 3 Quiz`,
        resources: [],
        quiz: quizFor("Recursion & Backtracking"),
      },
    ],
  },

  // ─────────────────────────────────────────────
  {
    id: "m4",
    title: "Trees & Binary Search Trees",
    emoji: "🌳",
    topics: [
      {
        id: "t4_1",
        title: "Binary Tree — Traversals, Height, Diameter",
        difficulty: "Medium",
        readTime: 15,
        content: `## Binary Tree

### Traversals
- **Inorder** (L → Root → R) — gives sorted order in BST
- **Preorder** (Root → L → R) — copy/serialize
- **Postorder** (L → R → Root) — delete/free
- **Level Order** (BFS with queue)

### Recursive Inorder
\`\`\`cpp
void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    cout << root->val;
    inorder(root->right);
}
\`\`\`

### Height
\`\`\`cpp
int height(Node* root) {
    if (!root) return 0;
    return 1 + max(height(root->left), height(root->right));
}
\`\`\`

### Diameter
Longest path between any two nodes = max of (leftHeight + rightHeight) across all nodes.

### Top problems
Traversals, Height, Diameter, LCA, Level Order, Zigzag, Serialize/Deserialize, Path Sum, Symmetric Tree.`,
        resources: [],
        quiz: [
          {
            q: "Level-order traversal uses?",
            options: ["Stack", "Queue", "Recursion only", "Heap"],
            answer: 1,
            explanation: "BFS with a queue.",
          },
        ],
      },
      {
        id: "t4_2",
        title: "BST — Search, Insert, Delete, Validate, Kth Smallest",
        difficulty: "Medium",
        readTime: 15,
        content: `## Binary Search Tree

**Property:** left < root < right.

### Search / Insert — O(h)
\`\`\`cpp
Node* insert(Node* root, int val) {
    if (!root) return new Node(val);
    if (val < root->val) root->left = insert(root->left, val);
    else root->right = insert(root->right, val);
    return root;
}
\`\`\`

### Delete
- No child → remove
- One child → replace with child
- Two children → replace with **inorder successor**

### Validate BST
Track min/max range while recursing.

### K-th Smallest
Inorder traversal → k-th visited node.`,
        resources: [],
        quiz: [
          {
            q: "Inorder traversal of BST gives?",
            options: ["Sorted order", "Reverse order", "Random", "Level order"],
            answer: 0,
            explanation: "Left → Root → Right visits values in ascending order.",
          },
        ],
      },
      {
        id: "t4_3",
        title: "Heaps & Priority Queue — Top-K, Heap Sort",
        difficulty: "Medium",
        readTime: 15,
        content: `## Heaps

**Complete binary tree** with heap property (min-heap or max-heap).

### Operations
- insert / delete: **O(log n)**
- top: **O(1)**
- build heap: **O(n)** (heapify)

### C++ Priority Queue
\`\`\`cpp
priority_queue<int> maxHeap;
priority_queue<int, vector<int>, greater<int>> minHeap;
\`\`\`

### Top-K Elements
Maintain min-heap of size k. If size > k, pop smallest.

### Heap Sort — O(n log n), in-place, not stable

### Classic problems
Kth Largest, Merge K Sorted Lists, Top K Frequent, Median from Data Stream (two heaps), Task Scheduler.`,
        resources: [],
        quiz: [
          {
            q: "Top-K largest — best DS?",
            options: ["Max-heap of all", "Min-heap of size k", "Sorted array", "Stack"],
            answer: 1,
            explanation: "Min-heap of size k → O(n log k) time.",
          },
        ],
      },
      {
        id: "t4_4",
        title: "Tries — Prefix Search, Autocomplete",
        difficulty: "Medium",
        readTime: 12,
        content: `## Trie (Prefix Tree)

Each node holds children map + isEnd flag.

### Uses
- Autocomplete / search suggestions
- Spell checkers
- IP routing (longest prefix match)
- Word puzzles

### Insert / Search — O(L) where L = word length
\`\`\`cpp
struct Trie {
    Trie* child[26] = {};
    bool end = false;
    void insert(string& w) {
        Trie* cur = this;
        for (char c : w) {
            if (!cur->child[c-'a']) cur->child[c-'a'] = new Trie();
            cur = cur->child[c-'a'];
        }
        cur->end = true;
    }
};
\`\`\`

### Top problems
Implement Trie, Word Search II, Longest Word in Dictionary, Replace Words, Design Search Autocomplete.`,
        resources: [],
        quiz: [
          {
            q: "Trie lookup complexity?",
            options: ["O(n)", "O(L)", "O(log n)", "O(n log n)"],
            answer: 1,
            explanation: "L = length of the query word, independent of dictionary size.",
          },
        ],
      },
      {
        id: "t4_5",
        title: "📝 Quiz — Trees & BSTs",
        difficulty: "Easy",
        readTime: 5,
        content: `## Module 4 Quiz`,
        resources: [],
        quiz: quizFor("Trees & BSTs"),
      },
    ],
  },

  // ─────────────────────────────────────────────
  {
    id: "m5",
    title: "Graph Algorithms",
    emoji: "🕸️",
    topics: [
      {
        id: "t5_1",
        title: "Graph Representation — Adjacency List vs Matrix",
        difficulty: "Easy",
        readTime: 10,
        content: `## Graph Representation

### Adjacency Matrix — O(V²) space
\`\`\`cpp
vector<vector<int>> mat(V, vector<int>(V, 0));
mat[u][v] = 1;
\`\`\`
Good for dense graphs.

### Adjacency List — O(V + E) space
\`\`\`cpp
vector<vector<int>> adj(V);
adj[u].push_back(v);
\`\`\`
**Default choice** for most interview problems.

### Directed vs Undirected, Weighted vs Unweighted
Match representation and algorithm to graph type.`,
        resources: [],
        quiz: [
          {
            q: "Default representation for sparse graphs?",
            options: ["Matrix", "Adjacency list", "Edge list only", "Hashmap of hashmaps"],
            answer: 1,
            explanation: "Adjacency list is O(V+E) space.",
          },
        ],
      },
      {
        id: "t5_2",
        title: "BFS & DFS — Traversal, Components, Cycle Detection",
        difficulty: "Medium",
        readTime: 15,
        content: `## BFS & DFS

### BFS — level order, queue, shortest path in unweighted graph
\`\`\`cpp
queue<int> q; q.push(src);
vector<bool> visited(V, false); visited[src] = true;
while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) if (!visited[v]) {
        visited[v] = true; q.push(v);
    }
}
\`\`\`

### DFS — stack/recursion, cycle detection, topological sort
\`\`\`cpp
void dfs(int u) {
    visited[u] = true;
    for (int v : adj[u]) if (!visited[v]) dfs(v);
}
\`\`\`

### Cycle Detection
- **Undirected:** DFS + parent check
- **Directed:** DFS + recursion stack (white/gray/black)

### Connected Components
Run DFS/BFS from every unvisited node; count starts.`,
        resources: [],
        quiz: [
          {
            q: "Shortest path in unweighted graph?",
            options: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"],
            answer: 1,
            explanation: "BFS explores by levels — first hit is shortest.",
          },
        ],
      },
      {
        id: "t5_3",
        title: "Shortest Path — Dijkstra, Bellman-Ford",
        difficulty: "Hard",
        readTime: 18,
        content: `## Shortest Path Algorithms

### Dijkstra — O((V+E) log V), non-negative weights
\`\`\`cpp
priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
vector<int> dist(V, INT_MAX);
dist[src] = 0; pq.push({0, src});
while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u]) {
        if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            pq.push({dist[v], v});
        }
    }
}
\`\`\`

### Bellman-Ford — O(V·E), handles **negative weights**, detects negative cycles

### Floyd-Warshall — O(V³), all-pairs shortest paths

### BFS — O(V+E), unweighted shortest path`,
        resources: [],
        quiz: [
          {
            q: "Dijkstra fails with?",
            options: ["Weighted edges", "Negative weights", "Directed edges", "Sparse graphs"],
            answer: 1,
            explanation: "Use Bellman-Ford for negative weights.",
          },
        ],
      },
      {
        id: "t5_4",
        title: "Topological Sort — Kahn's & DFS-based",
        difficulty: "Medium",
        readTime: 12,
        content: `## Topological Sort (DAG only)

### Kahn's Algorithm (BFS)
1. Compute in-degree of every node.
2. Push all 0-indegree nodes into queue.
3. Pop, add to result, decrement neighbors' in-degree.
4. If result size ≠ V → cycle exists.

### DFS-based
Do DFS, push node onto stack after visiting all descendants. Reverse stack = topological order.

### Uses
Course scheduling, build systems, task ordering.`,
        resources: [],
        quiz: [
          {
            q: "Topological sort works on?",
            options: ["Any graph", "DAG only", "Trees only", "Weighted graphs only"],
            answer: 1,
            explanation: "Requires Directed Acyclic Graph.",
          },
        ],
      },
      {
        id: "t5_5",
        title: "MST — Prim's & Kruskal's",
        difficulty: "Hard",
        readTime: 15,
        content: `## Minimum Spanning Tree

Tree covering all V vertices with minimum total edge weight (V - 1 edges).

### Prim's — grow tree from a start node using min-heap. O(E log V)
### Kruskal's — sort edges, add smallest that doesn't form cycle (use **Union-Find/DSU**). O(E log E)

### Union-Find (DSU) template
\`\`\`cpp
int parent[N], rank_[N];
int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }
void unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return;
    if (rank_[a] < rank_[b]) swap(a, b);
    parent[b] = a;
    if (rank_[a] == rank_[b]) rank_[a]++;
}
\`\`\``,
        resources: [],
        quiz: [
          {
            q: "Kruskal's uses which DS?",
            options: ["Heap only", "Union-Find (DSU)", "Trie", "Segment tree"],
            answer: 1,
            explanation: "DSU efficiently detects cycles when adding edges.",
          },
        ],
      },
      {
        id: "t5_6",
        title: "📝 Quiz — Graph Algorithms",
        difficulty: "Easy",
        readTime: 5,
        content: `## Module 5 Quiz`,
        resources: [],
        quiz: quizFor("Graph Algorithms"),
      },
    ],
  },

  // ─────────────────────────────────────────────
  {
    id: "m6",
    title: "Dynamic Programming",
    emoji: "🧮",
    topics: [
      {
        id: "t6_1",
        title: "DP Introduction — Overlapping Subproblems & Optimal Substructure",
        difficulty: "Medium",
        readTime: 12,
        content: `## Dynamic Programming

DP is used when a problem has:
1. **Overlapping Subproblems** — same subproblem computed multiple times.
2. **Optimal Substructure** — optimal solution built from optimal subsolutions.

### Two styles
- **Memoization (Top-Down)** — recursion + cache
- **Tabulation (Bottom-Up)** — iterative table

### Fibonacci comparison
\`\`\`cpp
// Naive recursion — O(2^n)
int fib(int n) { return n < 2 ? n : fib(n-1) + fib(n-2); }

// Memoized — O(n)
int fib(int n, vector<int>& dp) {
    if (n < 2) return n;
    if (dp[n] != -1) return dp[n];
    return dp[n] = fib(n-1, dp) + fib(n-2, dp);
}

// Tabulated — O(n) time, O(1) space
int fib(int n) {
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }
    return b;
}
\`\`\``,
        resources: [],
        quiz: [
          {
            q: "DP requires?",
            options: ["Sorted input", "Overlapping subproblems + optimal substructure", "A stack", "A hashmap"],
            answer: 1,
            explanation: "These two properties make DP applicable.",
          },
        ],
      },
      {
        id: "t6_2",
        title: "1D DP — Fibonacci, Climbing Stairs, House Robber, Coin Change",
        difficulty: "Medium",
        readTime: 15,
        content: `## 1D DP Patterns

### Climbing Stairs
\`dp[i] = dp[i-1] + dp[i-2]\`

### House Robber
\`dp[i] = max(dp[i-1], dp[i-2] + nums[i])\`

### Coin Change (min coins)
\`\`\`cpp
vector<int> dp(amount + 1, amount + 1);
dp[0] = 0;
for (int a = 1; a <= amount; a++)
    for (int c : coins)
        if (a >= c) dp[a] = min(dp[a], dp[a-c] + 1);
return dp[amount] > amount ? -1 : dp[amount];
\`\`\`

### Kadane's — Maximum Subarray Sum
\`\`\`cpp
int cur = nums[0], best = nums[0];
for (int i = 1; i < n; i++) {
    cur = max(nums[i], cur + nums[i]);
    best = max(best, cur);
}
\`\`\``,
        resources: [],
        quiz: [
          {
            q: "Kadane's algorithm solves?",
            options: ["Max subsequence", "Max subarray sum", "Longest palindrome", "Min path sum"],
            answer: 1,
            explanation: "Contiguous subarray with maximum sum in O(n).",
          },
        ],
      },
      {
        id: "t6_3",
        title: "2D DP — Grid Paths, LCS, Edit Distance",
        difficulty: "Hard",
        readTime: 18,
        content: `## 2D DP

### Unique Paths in Grid
\`dp[i][j] = dp[i-1][j] + dp[i][j-1]\`

### Longest Common Subsequence (LCS)
\`\`\`cpp
if (s1[i-1] == s2[j-1]) dp[i][j] = 1 + dp[i-1][j-1];
else dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
\`\`\`

### Edit Distance (Levenshtein)
\`\`\`cpp
if (s1[i-1] == s2[j-1]) dp[i][j] = dp[i-1][j-1];
else dp[i][j] = 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});
\`\`\`

### Top problems
Unique Paths, Min Path Sum, LCS, Edit Distance, Longest Palindromic Subsequence, Distinct Subsequences.`,
        resources: [],
        quiz: [
          {
            q: "LCS recurrence base?",
            options: ["dp[i][j] = dp[i-1][j-1] + 1 if match", "Always max of neighbors", "Sum of both strings", "None"],
            answer: 0,
            explanation: "On match, extend the diagonal by 1.",
          },
        ],
      },
      {
        id: "t6_4",
        title: "Knapsack Variants — 0/1, Unbounded, Subset Sum",
        difficulty: "Hard",
        readTime: 15,
        content: `## Knapsack

### 0/1 Knapsack
Each item taken at most once.
\`\`\`cpp
for (int i = 1; i <= n; i++)
    for (int w = 0; w <= W; w++) {
        dp[i][w] = dp[i-1][w];
        if (w >= wt[i-1])
            dp[i][w] = max(dp[i][w], dp[i-1][w-wt[i-1]] + val[i-1]);
    }
\`\`\`

### Unbounded Knapsack
Item can be picked unlimited times.

### Subset Sum
Can any subset sum to target? Boolean DP.

### Partition Equal Subset Sum
Subset sum = totalSum / 2.

### Coin Change (# ways)
Unbounded knapsack style.`,
        resources: [],
        quiz: [
          {
            q: "0/1 Knapsack allows?",
            options: ["Item taken multiple times", "Item at most once", "Fractional item", "Any weight"],
            answer: 1,
            explanation: "Each item is used 0 or 1 times.",
          },
        ],
      },
      {
        id: "t6_5",
        title: "Advanced DP — Intervals, Trees, Bitmask (Overview)",
        difficulty: "Hard",
        readTime: 15,
        content: `## Advanced DP Patterns

### DP on Intervals
Solve \`dp[i][j]\` for subarrays/substrings by growing length.
Examples: Matrix Chain Multiplication, Burst Balloons, Palindrome Partitioning.

### DP on Trees
Post-order DFS combining children answers.
Example: Maximum Path Sum in Binary Tree, House Robber III.

### Bitmask DP
State encoded as bitmask (subset of items).
Time: **O(2^n · n)** — feasible for n ≤ ~20.
Examples: Travelling Salesman, Assign Tasks, Shortest Superstring.

### Digit DP, DP on DAGs
Advanced but occasionally asked at top companies.`,
        resources: [],
        quiz: [
          {
            q: "Bitmask DP is feasible for n up to about?",
            options: ["10", "20", "100", "1000"],
            answer: 1,
            explanation: "2^20 ≈ 10^6, manageable within contest limits.",
          },
        ],
      },
      {
        id: "t6_6",
        title: "📝 Quiz — Dynamic Programming",
        difficulty: "Easy",
        readTime: 5,
        content: `## Module 6 Quiz`,
        resources: [],
        quiz: quizFor("Dynamic Programming"),
      },
    ],
  },

  // ─────────────────────────────────────────────
  {
    id: "m7",
    title: "Interview Strategy & Mixed Practice",
    emoji: "🎯",
    topics: [
      {
        id: "t7_1",
        title: "Problem-Solving Framework — Read → Clarify → Brute → Optimise → Code → Test",
        difficulty: "Easy",
        readTime: 10,
        content: `## The 6-Step Interview Framework

1. **Read** — read the problem twice, note constraints.
2. **Clarify** — ask about edge cases, input size, duplicates, ordering.
3. **Brute Force** — state the naive O(n²) or O(n³) solution first.
4. **Optimise** — think patterns: two-pointer, sliding window, hashmap, DP, greedy.
5. **Code** — clean, modular, meaningful names. Handle edge cases.
6. **Test** — dry-run with small input, empty input, single element, large input.

### Communicate throughout
Interviewers score **thinking** more than just the final answer.`,
        resources: [],
        quiz: [
          {
            q: "First step after reading a problem?",
            options: ["Start coding", "Clarify constraints", "Optimise", "Test"],
            answer: 1,
            explanation: "Clarify assumptions before designing a solution.",
          },
        ],
      },
      {
        id: "t7_2",
        title: "Pattern Recognition Guide",
        difficulty: "Medium",
        readTime: 12,
        content: `## Which Pattern to Apply?

| Problem Signal | Pattern |
|----------------|---------|
| Sorted array + pair/triplet | Two Pointers |
| Contiguous subarray/substring | Sliding Window |
| Range sum queries | Prefix Sum |
| Count of subarrays with sum K | Prefix Sum + HashMap |
| Shortest path (unweighted) | BFS |
| Shortest path (weighted, non-neg) | Dijkstra |
| Cycle in directed graph | DFS + recursion stack |
| Course schedule / ordering | Topological Sort |
| MST | Prim / Kruskal + DSU |
| Overlapping subproblems | DP |
| All subsets / permutations | Backtracking |
| Next greater / smaller | Monotonic Stack |
| Top K elements | Heap |
| Prefix search / autocomplete | Trie |
| Monotonic predicate on numeric answer | Binary Search on Answer |`,
        resources: [],
        quiz: [
          {
            q: "You need to count subarrays with sum K. Best pattern?",
            options: ["Sliding window", "Prefix sum + hashmap", "DP", "Backtracking"],
            answer: 1,
            explanation: "Prefix sum + hashmap gives O(n).",
          },
        ],
      },
      {
        id: "t7_3",
        title: "Top 50 Must-Solve Problems (Mapped to Modules)",
        difficulty: "Medium",
        readTime: 15,
        content: `## Curated Top 50 Placement Problems

### Arrays & Strings (10)
Two Sum · Best Time to Buy Sell Stock · Product Except Self · Kadane's Max Subarray · Merge Intervals · 3Sum · Container With Most Water · Longest Substring Without Repeat · Group Anagrams · Valid Palindrome

### Linked List (5)
Reverse Linked List · Merge Two Sorted Lists · Linked List Cycle · Reorder List · Remove Nth From End

### Stack & Queue (5)
Valid Parentheses · Min Stack · Daily Temperatures · Largest Rectangle in Histogram · Sliding Window Maximum

### Trees (7)
Inorder Traversal · Level Order · Max Depth · Diameter · LCA · Serialize/Deserialize · Validate BST

### Graphs (6)
Number of Islands · Course Schedule · Clone Graph · Word Ladder · Rotting Oranges · Network Delay Time (Dijkstra)

### DP (10)
Climbing Stairs · House Robber · Coin Change · LCS · Edit Distance · Unique Paths · Longest Increasing Subsequence · 0/1 Knapsack · Word Break · Partition Equal Subset Sum

### Heap / Trie / Search (7)
Kth Largest Element · Top K Frequent · Merge K Sorted Lists · Median from Data Stream · Implement Trie · Binary Search · Search in Rotated Sorted Array`,
        resources: [
          {
            label: "Blind 75",
            url: "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions",
            type: "practice",
          },
        ],
        quiz: [
          {
            q: "How many problems in the curated Top 50?",
            options: ["25", "50", "100", "150"],
            answer: 1,
            explanation: "50 hand-picked, module-mapped problems.",
          },
        ],
      },
      {
        id: "t7_4",
        title: "Time Management in Coding Rounds (90-Minute Playbook)",
        difficulty: "Easy",
        readTime: 10,
        content: `## 90-Minute Round Playbook

Typical round: **1 Easy + 1 Medium + 1 Hard**.

### Suggested split
- **Easy (15 min)** — solve fast, secure baseline score.
- **Medium (35 min)** — allocate most focused time.
- **Hard (30 min)** — attempt brute + partial optimisation for partial credit.
- **Buffer (10 min)** — testing, edge cases, submissions.

### Rules
1. **Don't get stuck.** If stuck for 10 min, move on and return.
2. **Submit partial solutions** — brute force still scores.
3. **Test on paper first** for tricky problems.
4. **Read all problems first (2 min)** — pick the order.
5. **Comment your thought process** — helps if problem needs explanation later.`,
        resources: [],
        quiz: [
          {
            q: "If stuck on a problem for 10 minutes, you should?",
            options: ["Keep trying", "Move on and return", "Give up entirely", "Copy someone"],
            answer: 1,
            explanation: "Time-boxing protects your overall score.",
          },
        ],
      },
      {
        id: "t7_5",
        title: "📝 Quiz — Interview Strategy",
        difficulty: "Easy",
        readTime: 5,
        content: `## Module 7 Quiz`,
        resources: [],
        quiz: quizFor("Interview Strategy"),
      },
    ],
  },
];
