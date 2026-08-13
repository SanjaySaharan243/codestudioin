import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * TCS National Qualifier Test (NQT) — Ninja / Digital / Prime exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/tcs
 */
export const tcs: ExamPrepCompany = {
  slug: "tcs",
  name: "TCS",
  domain: "tcs.com",
  brandColor: "#0070C0",
  category: "IT Services",
  role: "Ninja (entry) · Digital · Prime (senior/high-package roles)",
  examMode: "TCS iON National Qualifier Test (NQT) — Foundation + Advanced sections",
  totalSummary:
    "5 sections / ~82 questions / 190 minutes: Foundation (Numerical, Verbal, Reasoning) + Advanced (Quant & Reasoning, Coding) followed by technical, managerial and HR interviews",
  seoTitle: "TCS NQT Exam Pattern, Syllabus & Prep Roadmap 2026 (Ninja/Digital/Prime) | CodeStudio",
  seoDescription:
    "Complete TCS NQT 2026 guide: the integrated Foundation + Advanced exam structure, section-wise syllabus, role-wise expectations for Ninja, Digital and Prime, PYQ-style aptitude and coding questions, SQL, DBMS, OOPs, OS revision and a 6-week prep plan.",
  h1: "TCS NQT — Ninja, Digital & Prime Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "TCS hires freshers through the National Qualifier Test (NQT) on TCS iON — a single integrated test with a Foundation part (Numerical, Verbal, Reasoning) and an Advanced part (Advanced Quant/Reasoning + Coding) that together decide whether you're mapped to Ninja, Digital or Prime. This guide covers the full section-wise pattern, syllabus, role-wise interview expectations, PYQ-style questions, ready code, SQL/DBMS/OOP revision and a week-by-week roadmap.",
  examStructure: [
    { name: "Part A — Numerical Ability", questions: "~20", time: "25 min", type: "MCQ", difficulty: "Foundation" },
    { name: "Part A — Verbal Ability", questions: "~25", time: "25 min", type: "MCQ", difficulty: "Foundation" },
    { name: "Part A — Reasoning Ability", questions: "~20", time: "25 min", type: "MCQ", difficulty: "Foundation" },
    { name: "Part B — Advanced Quant & Reasoning", questions: "~15", time: "25 min", type: "MCQ", difficulty: "Advanced (Digital/Prime)" },
    { name: "Part B — Advanced Coding", questions: "2 problems", time: "90 min", type: "Coding", difficulty: "Advanced (Digital/Prime)" },
  ],
  syllabusSections: [
    {
      section: "1. Foundation — Numerical Ability (~20 Qs, 25 min)",
      groups: [
        { title: "Arithmetic core", items: ["Number system, divisibility, remainders", "HCF and LCM", "Percentages", "Profit, loss and discount", "Ratio and proportion", "Averages and weighted averages"] },
        { title: "Applied topics", items: ["Mixtures and allegations", "Time, speed and distance", "Time and work, pipes & cisterns", "Simple and compound interest", "Ages", "Algebraic equations"] },
        { title: "Advanced arithmetic", items: ["Geometry, mensuration and areas", "Permutation and combination", "Probability", "Series and progressions", "Clocks and calendars", "Data interpretation, mean/median/mode/variance"] },
      ],
    },
    {
      section: "2. Foundation — Verbal Ability (~25 Qs, 25 min)",
      groups: [
        { title: "Comprehension & correction", items: ["Reading comprehension", "Sentence completion", "Error detection", "Sentence correction", "Fill in the blanks", "Para jumbles", "Sentence arrangement"] },
        { title: "Vocabulary & grammar", items: ["Synonyms and antonyms", "Idioms and phrases", "Vocabulary in context", "Articles, prepositions, conjunctions", "Subject-verb agreement", "Tenses", "Active/passive, direct/indirect speech", "Pronouns and modifiers", "One-word substitution", "Paragraph completion"] },
      ],
    },
    {
      section: "3. Foundation — Reasoning Ability (~20 Qs, 25 min)",
      groups: [
        { title: "Verbal reasoning", items: ["Number and letter series", "Coding-decoding", "Blood relations", "Direction sense", "Syllogisms", "Statement and conclusion / assumption", "Data sufficiency", "Odd one out", "Logical sequence"] },
        { title: "Non-verbal / arrangement", items: ["Seating arrangement", "Data arrangement", "Puzzles", "Venn diagrams", "Cubes and dice", "Paper folding and cutting", "Figure-based reasoning", "Data interpretation"] },
      ],
    },
    {
      section: "4. Advanced Quant & Reasoning (~15 Qs, 25 min — Digital/Prime)",
      groups: [
        { title: "Harder variants", items: ["Multi-step arithmetic", "Advanced probability", "Permutation and combination", "Complex seating arrangements", "Data sufficiency", "Caselet-based data interpretation", "Logical deduction", "Series and progressions", "Geometry-based reasoning", "Clocks and calendars", "Cryptarithms", "Optimization-style aptitude"] },
      ],
    },
    {
      section: "5. Advanced Coding (2 problems, 90 min)",
      groups: [
        { title: "Programming basics", items: ["Input/output", "Operators, conditions, loops", "Functions"] },
        { title: "Arrays & strings", items: ["Prefix sums", "Two pointers", "Sliding window", "Frequency counting", "Palindromes, anagrams, substring processing"] },
        { title: "Sorting, searching & hashing", items: ["Binary search", "Custom sorting", "Frequency maps", "Pair-sum patterns"] },
        { title: "Recursion & linked structures", items: ["Subsequences, permutations, combinations", "Linked list reversal, cycle detection, merging"] },
        { title: "Trees, graphs & DP", items: ["Traversals, height, diameter, BST operations", "BFS, DFS, connected components, shortest paths", "Greedy scheduling/intervals", "1D/grid/subsequence DP, knapsack-style problems"] },
        { title: "Math & bit manipulation", items: ["GCD, primes, factors, modular arithmetic, digit problems", "XOR, masks, set bits, powers of two"] },
      ],
    },
    {
      section: "6. Role-wise expectations & process",
      groups: [
        {
          title: "Selection stages",
          items: ["Online assessment (NQT)", "Technical interview", "Managerial / management discussion (where applicable)", "HR interview and document verification"],
        },
        {
          title: "Role mapping",
          items: [
            "Ninja: application development & maintenance — strong Foundation, basic-to-moderate technical fundamentals",
            "Digital: development, integration, modern tech — strong Foundation + good Advanced section + solid DSA/OOP/DBMS",
            "Prime: complex projects, advanced algorithms, system design — very strong Advanced section, deep DSA and CS fundamentals",
          ],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Speed-time-distance & time-work", detail: "Train crossing pole/platform, average speed for equal distances, combined work rate — these repeat every drive." },
    { topic: "Series & progressions", detail: "Find the next number in a sequence using first/second differences, multiplication or alternating patterns." },
    { topic: "Blood relations & coding-decoding", detail: "Family-tree diagrams and letter-shift codes (e.g. CAT → DBU pattern) are near-guaranteed in reasoning." },
    { topic: "Reading comprehension & sentence correction", detail: "Subject-verb agreement, tenses and 'neither...nor' style single-correct-option questions." },
    { topic: "Pseudo code / output tracing", detail: "Loop tracing, operator precedence and unary increment/decrement inside expressions." },
    { topic: "Advanced coding — arrays & DP", detail: "Longest subarray with sum K, minimum coins, number of islands, longest increasing subsequence, shortest path in a grid." },
    { topic: "DBMS & OOP for interviews", detail: "Normalisation (1NF/2NF/3NF), vector vs list vs deque, virtual functions and runtime polymorphism." },
    { topic: "Project & HR round", detail: "Explain your project architecture, your individual contribution, willingness to relocate and 'why TCS'." },
  ],
  resources: [
    {
      group: "Aptitude & Reasoning",
      links: [
        { label: "IndiaBIX Aptitude (free)", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "GeeksforGeeks Aptitude for TCS NQT", url: "https://www.geeksforgeeks.org/tcs-nqt/" },
        { label: "PrepInsta TCS NQT dashboard", url: "https://prepinsta.com/tcs-nqt/" },
      ],
    },
    {
      group: "Verbal & Pseudo Code",
      links: [
        { label: "GFG Verbal Ability practice", url: "https://www.geeksforgeeks.org/verbal-ability/" },
        { label: "GFG Pseudo Code Questions", url: "https://www.geeksforgeeks.org/pseudo-code-questions/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode (Easy–Medium tags)", url: "https://leetcode.com/problemset/all/" },
        { label: "GFG TCS NQT coding questions", url: "https://www.geeksforgeeks.org/tcs-coding-questions/" },
        { label: "HackerRank algorithms domain", url: "https://www.hackerrank.com/domains/algorithms" },
      ],
    },
    {
      group: "CS fundamentals",
      links: [
        { label: "GFG DBMS", url: "https://www.geeksforgeeks.org/dbms/" },
        { label: "GFG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { label: "GFG OOPs concepts", url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/" },
      ],
    },
    {
      group: "Interview experiences",
      links: [
        { label: "GFG TCS interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/tcs/" },
        { label: "LinkedIn — search 'TCS NQT interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=tcs%20nqt%20interview%20experience" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Ninja level (10)",
      items: [
        "Second-largest distinct element in an array",
        "First character in a string that occurs exactly once",
        "Rotate an array to the right by k positions in O(1) extra space",
        "Balanced parentheses check for (), {}, []",
        "Remove duplicate characters preserving first occurrence",
        "Reverse a linked list",
        "Detect a cycle in a linked list",
        "Sum of digits and digit reversal",
        "Check Armstrong number",
        "Pattern printing — pyramid, diamond",
      ],
    },
    {
      group: "Digital level (10)",
      items: [
        "Longest subarray with sum K (prefix sum + hash map)",
        "Minimum number of coins for a target value (DP)",
        "Number of islands in a binary matrix (BFS/DFS)",
        "Longest increasing subsequence (O(n²) DP or O(n log n) tails)",
        "Shortest path in a grid avoiding blocked cells (BFS)",
        "Merge two sorted linked lists",
        "Level-order traversal of a binary tree",
        "Topological sort of a DAG",
        "Sliding window maximum",
        "Subset sum feasibility",
      ],
    },
    {
      group: "Prime level (8)",
      items: [
        "Weighted interval scheduling (sort + binary search + DP)",
        "Shortest path with weighted edges (Dijkstra)",
        "Minimum spanning network (Kruskal with DSU or Prim's)",
        "Diameter of a binary tree (DFS/tree DP)",
        "Partition array into two equal-sum subsets (subset-sum DP)",
        "0/1 knapsack",
        "Longest common subsequence",
        "Cycle detection in a directed graph",
      ],
    },
    {
      group: "Fundamentals to code from memory (8)",
      items: [
        "Bubble, selection and insertion sort",
        "Binary search (iterative and recursive)",
        "GCD using the Euclidean algorithm",
        "Prime check in O(√n)",
        "Reverse a string / check palindrome",
        "Anagram check using sorting and hashing",
        "Find the missing number using n(n+1)/2",
        "Print all subsequences of a string",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Numerical ability PYQs",
      items: [
        "A train 180 m long crosses a pole in 9 seconds → speed = 20 m/s = 72 km/h",
        "Marked 40% above cost, 10% discount given → profit % = 26%",
        "Average of 5 numbers is 28; after removing one it becomes 25 → removed number = 40",
        "A finishes in 12 days, B in 18 days → together = 36/5 = 7.2 days",
        "Bag has 5 red, 3 blue balls; draw 2 without replacement → P(both red) = 5/8 × 4/7 = 5/14",
        "Series 3, 8, 15, 24, 35, ? → 48 (differences 5, 7, 9, 11, 13)",
        "Distinct arrangements of the letters of LEVEL → 5!/(2!2!) = 30",
      ],
    },
    {
      group: "Reasoning ability PYQs",
      items: [
        "Walk 5 km north, turn right 3 km, turn right 5 km → 3 km east of start",
        "If CAT is coded as DBU, how is DOG coded? → EPH",
        "All programmers are logical; some logical people are gamers → conclusion 'some programmers are gamers' does NOT necessarily follow",
        "5 people in a row with partial position clues → identify what extra information is still needed",
        "A is brother of B, C is mother of B, D is father of C → D is maternal grandfather of A",
      ],
    },
    {
      group: "Verbal ability PYQs",
      items: [
        "Choose the correct sentence: 'Neither of the answers is correct' (singular verb with 'neither')",
        "Arrange logically: requirements analysed → code written → algorithm tested → software deployed",
        "Closest meaning of 'mitigate' → to reduce the severity",
      ],
    },
    {
      group: "Pseudo code / output tracing",
      items: [
        "int x = 5, y = 2; cout << x++ + ++y; → output is 8 (original x used first, y incremented before use)",
        "Trace nested loops with increment operators inside array indices",
        "Operator precedence order: parentheses → unary → * / % → + − → relational → equality → && → || → assignment",
      ],
    },
    {
      group: "Interview questions",
      items: [
        "Explain the difference between a process and a thread",
        "What is normalization? Explain 1NF, 2NF and 3NF",
        "Difference between vector, list and deque in C++",
        "Explain virtual functions and runtime polymorphism",
        "What happens when a URL is entered into a browser?",
        "Explain your project architecture and your individual contribution",
        "Why TCS? Are you willing to relocate?",
        "Which role — Ninja, Digital or Prime — are you targeting?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Basics & aggregation",
      queries: [
        { label: "Filter and sort", sql: "SELECT name, department\nFROM employees\nWHERE salary > 50000\nORDER BY salary DESC;" },
        { label: "Aggregates", sql: "SELECT COUNT(*) AS total,\n       AVG(salary) AS avg_salary,\n       MAX(salary) AS max_salary\nFROM employees;" },
        { label: "GROUP BY with HAVING", sql: "SELECT department, AVG(salary) AS avg_salary\nFROM employees\nGROUP BY department\nHAVING AVG(salary) > 60000;" },
      ],
    },
    {
      category: "Joins",
      queries: [
        { label: "INNER JOIN", sql: "SELECT e.name, d.department_name\nFROM employees e\nINNER JOIN departments d\n  ON e.dept_id = d.dept_id;" },
        { label: "LEFT JOIN", sql: "SELECT e.name, d.department_name\nFROM employees e\nLEFT JOIN departments d\n  ON e.dept_id = d.dept_id;" },
        { label: "SELF JOIN — employee and manager", sql: "SELECT e1.name AS employee, e2.name AS manager\nFROM employees e1\nJOIN employees e2\n  ON e1.manager_id = e2.emp_id;" },
      ],
    },
    {
      category: "Subqueries & transactions (Digital/Prime)",
      queries: [
        { label: "Second-highest salary", sql: "SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);" },
        { label: "Employees above department average", sql: "SELECT e.name, e.salary\nFROM employees e\nWHERE e.salary > (\n  SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id\n);" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is normalization?", a: "Structuring tables through 1NF, 2NF, 3NF and BCNF to remove redundancy and update anomalies." },
    { q: "Primary key vs unique key?", a: "Primary key: one per table, never NULL. Unique key: several allowed and may hold one NULL." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
    { q: "What is indexing?", a: "A lookup structure that speeds reads at the cost of storage and slower writes; used heavily in Digital/Prime interviews." },
    { q: "DELETE vs TRUNCATE vs DROP?", a: "DELETE removes selected rows (rollback-able); TRUNCATE clears all rows fast; DROP removes the table itself." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process — a classic TCS interview question." },
    { q: "What is a deadlock and its four conditions?", a: "Mutual exclusion, hold and wait, no preemption, circular wait — all four must hold simultaneously." },
    { q: "Explain paging vs segmentation.", a: "Paging divides memory into fixed-size frames; segmentation divides it into variable-size logical segments." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Keep fields private and expose controlled accessors — bundling data with the methods that operate on it." },
    { term: "Abstraction", detail: "Expose only relevant behaviour through interfaces/abstract classes, hiding implementation detail." },
    { term: "Inheritance", detail: "Derive a Child class from a Parent to reuse and extend behaviour." },
    { term: "Polymorphism", detail: "Compile-time overloading vs runtime overriding — virtual functions in C++ enable dynamic dispatch." },
    { term: "Virtual functions", detail: "Declared with `virtual` in the base class and marked `override` in derived classes for runtime polymorphism." },
    { term: "vector vs list vs deque", detail: "vector: contiguous, fast random access; list: doubly linked, fast insert/delete; deque: fast insert/delete at both ends." },
    { term: "Constructor & destructor", detail: "Constructor initialises an object (can be overloaded); destructor releases resources when the object goes out of scope." },
    { term: "Time complexity basics", detail: "Linear search O(n), binary search O(log n), bubble/selection/insertion O(n²), merge/quicksort O(n log n) average." },
  ],
  oopSnippets: [
    {
      title: "1. Binary search (C++)",
      language: "cpp",
      code: "int binarySearch(int arr[], int n, int target) {\n    int left = 0, right = n - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (arr[mid] == target) return mid;\n        else if (arr[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}",
    },
    {
      title: "2. Longest subarray with sum K (C++)",
      language: "cpp",
      code: "int longestSubarraySumK(vector<int>& arr, int k) {\n    unordered_map<int, int> firstIndex;\n    int sum = 0, maxLen = 0;\n    for (int i = 0; i < (int)arr.size(); i++) {\n        sum += arr[i];\n        if (sum == k) maxLen = i + 1;\n        if (firstIndex.count(sum - k))\n            maxLen = max(maxLen, i - firstIndex[sum - k]);\n        if (!firstIndex.count(sum)) firstIndex[sum] = i;\n    }\n    return maxLen;\n}",
    },
    {
      title: "3. Number of islands — BFS (C++)",
      language: "cpp",
      code: "int numIslands(vector<vector<char>>& grid) {\n    int rows = grid.size(), cols = grid[0].size(), count = 0;\n    vector<vector<bool>> visited(rows, vector<bool>(cols, false));\n    int dx[] = {0, 0, 1, -1}, dy[] = {1, -1, 0, 0};\n    for (int r = 0; r < rows; r++) {\n        for (int c = 0; c < cols; c++) {\n            if (grid[r][c] == '1' && !visited[r][c]) {\n                count++;\n                queue<pair<int,int>> q;\n                q.push({r, c});\n                visited[r][c] = true;\n                while (!q.empty()) {\n                    auto [cr, cc] = q.front(); q.pop();\n                    for (int d = 0; d < 4; d++) {\n                        int nr = cr + dx[d], nc = cc + dy[d];\n                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&\n                            grid[nr][nc] == '1' && !visited[nr][nc]) {\n                            visited[nr][nc] = true;\n                            q.push({nr, nc});\n                        }\n                    }\n                }\n            }\n        }\n    }\n    return count;\n}",
    },
    {
      title: "4. Longest increasing subsequence — O(n log n) (C++)",
      language: "cpp",
      code: "int lengthOfLIS(vector<int>& nums) {\n    vector<int> tails;\n    for (int x : nums) {\n        auto it = lower_bound(tails.begin(), tails.end(), x);\n        if (it == tails.end()) tails.push_back(x);\n        else *it = x;\n    }\n    return tails.size();\n}",
    },
    {
      title: "5. Minimum coins — DP (C++)",
      language: "cpp",
      code: "int minCoins(vector<int>& coins, int amount) {\n    vector<int> dp(amount + 1, INT_MAX);\n    dp[0] = 0;\n    for (int i = 1; i <= amount; i++) {\n        for (int c : coins) {\n            if (c <= i && dp[i - c] != INT_MAX)\n                dp[i] = min(dp[i], dp[i - c] + 1);\n        }\n    }\n    return dp[amount] == INT_MAX ? -1 : dp[amount];\n}",
    },
    {
      title: "6. Reverse a linked list (C++)",
      language: "cpp",
      code: "struct Node { int val; Node* next; };\n\nNode* reverseList(Node* head) {\n    Node* prev = nullptr;\n    while (head) {\n        Node* next = head->next;\n        head->next = prev;\n        prev = head;\n        head = next;\n    }\n    return prev;\n}",
    },
    {
      title: "7. Dijkstra's shortest path (C++)",
      language: "cpp",
      code: "vector<int> dijkstra(int n, vector<vector<pair<int,int>>>& adj, int src) {\n    vector<int> dist(n, INT_MAX);\n    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;\n    dist[src] = 0;\n    pq.push({0, src});\n    while (!pq.empty()) {\n        auto [d, u] = pq.top(); pq.pop();\n        if (d > dist[u]) continue;\n        for (auto& [v, w] : adj[u]) {\n            if (dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n                pq.push({dist[v], v});\n            }\n        }\n    }\n    return dist;\n}",
    },
    {
      title: "8. 0/1 Knapsack (C++)",
      language: "cpp",
      code: "int knapsack(vector<int>& wt, vector<int>& val, int W) {\n    int n = wt.size();\n    vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));\n    for (int i = 1; i <= n; i++) {\n        for (int w = 0; w <= W; w++) {\n            dp[i][w] = dp[i - 1][w];\n            if (wt[i - 1] <= w)\n                dp[i][w] = max(dp[i][w], dp[i - 1][w - wt[i - 1]] + val[i - 1]);\n        }\n    }\n    return dp[n][W];\n}",
    },
    {
      title: "9. Bank class — encapsulation (Python)",
      language: "cpp",
      code: "class Bank:\n    def __init__(self):\n        self.__balance = 0        # private\n\n    def deposit(self, amount):\n        self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance",
    },
    {
      title: "10. Animal / Dog — inheritance & polymorphism (Python)",
      language: "cpp",
      code: "class Animal:\n    def sound(self):\n        print('Some sound')\n\nclass Dog(Animal):\n    def sound(self):\n        print('Bark')\n\na = Dog()\na.sound()  # runtime polymorphism -> 'Bark'",
    },
  ],
  osBasics: [
    {
      title: "Operating Systems",
      points: [
        "Process versus thread and the cost of context switching.",
        "Deadlock and its four necessary conditions: mutual exclusion, hold & wait, no preemption, circular wait.",
        "Paging, segmentation and virtual memory.",
        "Scheduling: FCFS, SJF, SRTF, Round Robin, Priority.",
        "Mutex versus semaphore; race conditions.",
      ],
    },
    {
      title: "DBMS & Networking",
      points: [
        "Normalisation up to BCNF and why redundancy causes update anomalies.",
        "Indexing (clustered vs non-clustered) and transaction ACID guarantees.",
        "REST APIs and what happens when a URL is entered into a browser.",
        "Git basics: commit, branch, merge, pull request workflow.",
        "OSI layers and TCP vs UDP for general awareness.",
      ],
    },
    {
      title: "C++ / language pitfalls",
      points: [
        "vector, string, map, unordered_map, set, stack, queue, priority_queue usage.",
        "Sorting with custom comparators and lambda functions.",
        "Pass-by-reference to avoid unnecessary copies.",
        "Watch integer overflow; use long long for large sums/products.",
        "Fast I/O: ios::sync_with_stdio(false); cin.tie(nullptr);",
      ],
    },
    {
      title: "Role-wise expectations",
      points: [
        "Ninja: C++ fundamentals, OOP, arrays/strings/basic DSA, SQL, DBMS/OS basics, project and resume.",
        "Digital: medium DSA, recursion/backtracking, trees/graphs, DP, SQL joins/grouping/subqueries, normalization, OS processes/threads, REST APIs, Git.",
        "Prime: harder DSA/optimization, graph algorithms/advanced DP, design principles, scalability/caching, indexing/transactions, concurrency, security fundamentals.",
        "Target Prime-level preparation even if your minimum goal is Ninja — it automatically covers Digital and Ninja requirements.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "Foundation basics",
      daily: ["Number system, percentages, ratios, averages", "Grammar fundamentals and vocabulary", "Series, coding-decoding, directions, blood relations", "C++ syntax, loops, functions, arrays and strings"],
      goal: "Solve 20–30 timed questions daily and be comfortable with every Foundation topic area.",
    },
    {
      week: "Week 2",
      title: "Arithmetic and core DSA",
      daily: ["Profit/loss, mixtures, time-work, speed-distance", "Reading comprehension and sentence correction", "Syllogisms, seating arrangements, data sufficiency", "Sorting, binary search, hashing, two pointers"],
      goal: "Solve at least 10 easy-to-medium coding problems and clear Foundation mocks above 80%.",
    },
    {
      week: "Week 3",
      title: "Intermediate DSA",
      daily: ["Probability, permutation-combination, geometry, DI", "Para jumbles and vocabulary revision", "Puzzles and arrangements", "Linked lists, stacks, queues, recursion, backtracking"],
      goal: "Complete two coding problems in 90 minutes every alternate day.",
    },
    {
      week: "Week 4",
      title: "Advanced coding",
      daily: ["Trees and BSTs", "Graph BFS/DFS", "Greedy algorithms", "Basic dynamic programming", "Prefix sums, sliding window, monotonic stack"],
      goal: "Solve previous-year-style coding sets confidently within time.",
    },
    {
      week: "Week 5",
      title: "Prime/Digital upgrade",
      daily: ["Dijkstra, DSU, minimum spanning trees", "Knapsack, LIS, LCS, grid DP, partition DP", "Complexity analysis", "OOP, DBMS, SQL, OS and computer networks"],
      goal: "Begin interview preparation for your project and be fluent explaining its architecture.",
    },
    {
      week: "Week 6",
      title: "Mock-test phase",
      daily: ["One full 190-minute mock every alternate day", "Maintain an error notebook: concept, calculation, misread, time-management, edge-case errors", "Revise formulas and frequently used C++ templates", "One peer or recorded mock interview"],
      goal: "Take at least four complete 190-minute mocks and analyse every wrong answer.",
    },
  ],
  examDayStrategy: [
    { section: "Numerical Ability (25 min)", target: "Attempt direct-calculation questions first; skip lengthy DI sets on the first pass." },
    { section: "Verbal Ability (25 min)", target: "Answer grammar/vocabulary MCQs fast; read RC passages' questions before the passage." },
    { section: "Reasoning Ability (25 min)", target: "Bank series and blood-relation questions quickly; save time for puzzles." },
    { section: "Advanced Quant & Reasoning (25 min)", target: "Attempt only if targeting Digital/Prime; prioritise questions you can solve in under 90 seconds." },
    { section: "Advanced Coding (90 min)", target: "Read both problems first (~3 min); solve the easier one completely, then the harder one; leave 5 min for edge-case testing." },
    { section: "Buffer", target: "Finish Foundation sections quickly but accurately since coding separates Digital/Prime performance." },
  ],
  codingTimeSplit: [
    "Read both problems and note constraints — ~5 min",
    "Solve the easier problem first, complete with I/O — ~35 min",
    "Second (harder) problem — brute-force first, then optimise — ~40 min",
    "Edge cases: empty input, single element, duplicates, large n — ~8 min",
    "Final review and re-run — ~2 min",
  ],
  interviewProcess: [
    {
      title: "Technical Interview — Ninja",
      points: [
        "C++ fundamentals: STL containers, pointers, memory layout.",
        "OOP concepts: inheritance, polymorphism, encapsulation with examples.",
        "Arrays, strings and basic DSA — simple whiteboard coding.",
        "SQL queries and DBMS basics (keys, normalisation).",
        "Your project and resume — role, tech stack, challenges.",
      ],
    },
    {
      title: "Technical Interview — Digital",
      points: [
        "Medium-level DSA: recursion, backtracking, trees, graphs, dynamic programming.",
        "SQL joins, grouping and subqueries; normalization and transactions.",
        "OS: processes, threads, deadlocks and memory management.",
        "REST APIs, Git workflow and your technology stack.",
        "Project deep dive with design decisions explained.",
      ],
    },
    {
      title: "Technical Interview — Prime",
      points: [
        "Harder DSA and optimization; graph algorithms and advanced DP.",
        "Design principles, scalability and caching strategies.",
        "Database indexing and transaction isolation levels.",
        "Concurrency basics and security fundamentals.",
        "Detailed architecture discussion of your most complex project.",
      ],
    },
    {
      title: "Managerial & HR round — all roles",
      points: [
        "Why TCS? What do you know about the organisation?",
        "Are you willing to relocate and work flexible shifts?",
        "Which role — Ninja, Digital or Prime — are you targeting and why?",
        "Explain your project architecture and individual contribution.",
        "Strengths, weaknesses and a time you handled team conflict.",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full Foundation", details: ["Numerical + Verbal + Reasoning, 75 min, exact section split", "Target 80%+ to comfortably clear Foundation cutoffs"] },
    { title: "Mock 2 — Advanced Quant & Reasoning Sprint", details: ["15 questions in 25 minutes at Digital/Prime difficulty", "Log every question that took over 90 seconds"] },
    { title: "Mock 3 — Coding Round", details: ["2 problems in 90 minutes at your target role's difficulty", "Test with empty, single-element, duplicate and large inputs"] },
    { title: "Mock 4 — Full 190-minute Simulation", details: ["All 5 sections back-to-back with breaks as per the real drive", "Review sectional cutoffs and time overruns afterward"] },
    { title: "Mock 5 — Interview Simulation", details: ["20 min technical (role-specific) + project deep dive", "10 min HR covering relocation, shifts and motivation"] },
  ],
  finalChecklist: [
    "Must-do: percentages, profit & loss, SI/CI, time & work, speed-time-distance formulas memorised",
    "Must-do: 20+ pseudo-code/output-tracing questions solved correctly under time",
    "Must-do: arrays, strings, sorting, searching, hashing and recursion coded from memory",
    "Must-do: project story, OOP pillars and DBMS normalisation ready for the interview",
    "Should-do (Digital/Prime): trees, graphs, DP, SQL joins/subqueries, Dijkstra, DSU",
    "Should-do: complexity cheat sheet — O(1), O(log n), O(n log n), O(V+E) for common operations",
    "Take at least four full 190-minute mocks and maintain an error notebook",
    "Verify your specific drive's instructions from TCS/TCS iON before the exam — patterns and role mapping can change",
  ],
  faqs: [
    {
      q: "What is the TCS NQT exam pattern in 2026?",
      a: "An integrated test on TCS iON with a Foundation part (Numerical, Verbal, Reasoning — about 75 minutes) and an Advanced part (Advanced Quant & Reasoning plus Coding — about 115 minutes), totalling roughly 190 minutes and 82 questions, followed by technical, managerial and HR interviews.",
    },
    {
      q: "What is the difference between Ninja, Digital and Prime?",
      a: "Ninja is the standard entry role focused on application development and maintenance. Digital expects strong Advanced-section performance plus solid DSA/OOP/DBMS for development and integration work. Prime targets complex projects, advanced algorithms and system design, requiring the strongest Advanced-section and coding performance. Role mapping depends on test score, coding performance, interview and academic profile.",
    },
    {
      q: "Is there negative marking in the TCS NQT?",
      a: "TCS has not officially confirmed a universal negative-marking scheme in recent announcements; treat older claims as outdated and always verify your specific drive's instructions.",
    },
    {
      q: "Should everyone attempt the Advanced section?",
      a: "Yes — candidates aspiring to Digital or Prime should attempt the Advanced Quant/Reasoning and Coding sections, since Ninja-only aspirants can focus primarily on Foundation but attempting Advanced never hurts.",
    },
    {
      q: "Which languages can I use in the coding round?",
      a: "TCS NQT typically supports C, C++, Java and Python for the Advanced Coding section; always confirm allowed languages from your specific test instructions.",
    },
    {
      q: "How many coding problems are there and how difficult are they?",
      a: "Usually 2 problems in 90 minutes. Ninja-level problems are easy (arrays, strings, basic recursion); Digital-level problems involve prefix sums, DP and graphs; Prime-level problems include weighted scheduling, Dijkstra, MST and tree DP.",
    },
  ],
};
