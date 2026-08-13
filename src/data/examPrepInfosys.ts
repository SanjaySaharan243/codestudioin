import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Infosys (Systems Engineer / Digital Specialist Engineer / Specialist Programmer) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/infosys
 */
export const infosys: ExamPrepCompany = {
  slug: "infosys",
  name: "Infosys",
  domain: "infosys.com",
  brandColor: "#007CC3",
  category: "IT Services",
  role: "Systems Engineer (SE) · Digital Specialist Engineer (DSE) · Specialist Programmer (SP)",
  examMode: "Infosys online assessment — aptitude/pseudocode (SE) or long coding assessment (DSE/SP)",
  totalSummary:
    "SE: 5 sections / 54 questions / 100 min (Logical, Mathematical, Verbal, Pseudocode, Puzzle). DSE/SP: usually 3 coding problems (easy/medium/hard) in ~3 hours, followed by technical and HR interviews",
  seoTitle: "Infosys SE, DSE & SP Exam Pattern, Syllabus & Prep Roadmap 2026 | CodeStudio",
  seoDescription:
    "Complete Infosys 2026 guide: Systems Engineer's 5-section aptitude/pseudocode test, DSE/SP's long coding assessment, full syllabus with formulas, PYQ-style questions, 50+ DSA problems, SQL/DBMS/OOP revision and an 8-week prep roadmap.",
  h1: "Infosys SE, DSE & SP — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "Infosys runs two distinct hiring tracks: Systems Engineer (SE) usually starts with a 100-minute aptitude, verbal, pseudocode and puzzle assessment, while Digital Specialist Engineer (DSE) and Specialist Programmer (SP) are selected mainly through a long coding assessment (typically 3 problems in 3 hours) followed by live technical interviews. This guide covers the exact section-wise pattern, full syllabus with formulas, representative questions, ready code, SQL/DBMS/OOP revision and an 8-week roadmap. The official assessment email always overrides any public preparation resource, including this guide.",
  examStructure: [
    { name: "SE — Logical Reasoning", questions: "15", time: "25 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "SE — Mathematical Ability", questions: "10", time: "35 min", type: "MCQ", difficulty: "Medium" },
    { name: "SE — Verbal Ability", questions: "20", time: "20 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "SE — Pseudocode", questions: "5", time: "10 min", type: "MCQ", difficulty: "Medium" },
    { name: "SE — Puzzle Solving", questions: "4", time: "10 min", type: "MCQ", difficulty: "Medium–Hard" },
    { name: "DSE/SP — Coding Assessment", questions: "Usually 3 (easy, medium, hard)", time: "~3 hours", type: "Coding", difficulty: "Medium–Complex" },
  ],
  syllabusSections: [
    {
      section: "1. SE — Logical Reasoning (15 Qs, 25 min)",
      groups: [
        { title: "Series & coding-decoding", items: ["Arithmetic/geometric/alternating series", "Difference-of-difference series", "Alphabet shifting & reverse alphabet coding", "Position-based coding", "Symbol substitution", "Conditional coding"] },
        { title: "Arrangements & logic", items: ["Linear and circular seating", "Floor-based puzzles, scheduling, ranking, distribution", "Syllogism (set relationships)", "Blood relations (family tree)", "Data sufficiency", "Direction sense (coordinate method)"] },
      ],
    },
    {
      section: "2. SE — Mathematical Ability (10 Qs, 35 min)",
      groups: [
        { title: "Number theory & percentages", items: ["Divisibility rules, prime factorisation, HCF/LCM", "Remainders, unit digit, factor count, trailing zeroes, modular arithmetic", "Percentage change and successive percentage change formulas"] },
        { title: "Commercial & work-rate maths", items: ["Profit, loss and discount formulas", "Ratio and proportion", "Averages (including removed-value formula)", "Time and work, combined rate", "Time, speed and distance (average speed formula, km/h to m/s)", "Simple and compound interest"] },
        { title: "Combinatorics & DI", items: ["Permutation and combination (nPr, nCr)", "Probability (independent events)", "Data interpretation: tables, bar/pie/line graphs, caselets"] },
      ],
    },
    {
      section: "3. SE — Verbal Ability (20 Qs, 20 min)",
      groups: [
        { title: "Grammar", items: ["Subject-verb agreement", "Tenses, articles, prepositions, pronouns, conjunctions", "Modifiers", "Active/passive and direct/indirect speech", "Sentence correction"] },
        { title: "Comprehension & vocabulary", items: ["Fill in the blanks", "Para jumbles", "Reading comprehension (question-first strategy)", "Synonyms and antonyms", "Vocabulary in context"] },
      ],
    },
    {
      section: "4. SE — Pseudocode (5 Qs, 10 min)",
      groups: [
        { title: "Core focus areas", items: ["Loops and nested loops", "Conditions", "Arrays and strings", "Functions and recursion", "Bitwise operators", "Operator precedence", "Sorting and searching", "Time-complexity estimation"] },
        { title: "Precedence order", items: ["Parentheses", "Unary operators", "Multiplication, division, modulus", "Addition and subtraction", "Relational operators", "Equality operators", "Logical AND", "Logical OR", "Assignment"] },
      ],
    },
    {
      section: "5. SE — Puzzle Solving (4 Qs, 10 min)",
      groups: [
        { title: "Types", items: ["Numerical grids", "Missing numbers", "Figure completion", "Pattern recognition", "Arrangement puzzles", "Mathematical logic", "Visual sequence problems", "Data-based games"] },
      ],
    },
    {
      section: "6. DSE/SP — Coding syllabus (Easy)",
      groups: [
        { title: "Foundational topics", items: ["Array traversal", "Frequency counting", "Prefix sums", "Sorting", "Binary search", "Two pointers", "String reversal", "Palindrome checking", "Anagram checking", "Stack-based parentheses", "Linked-list reversal", "Basic recursion", "Basic tree traversal"] },
      ],
    },
    {
      section: "7. DSE/SP — Coding syllabus (Medium)",
      groups: [
        { title: "Core algorithms", items: ["Sliding window", "Hashing", "Greedy algorithms", "Interval merging", "BFS and DFS", "Topological sorting", "Heap and priority queue", "Binary search on answer", "Subset sum", "0/1 knapsack", "Longest common subsequence", "Longest increasing subsequence", "Grid dynamic programming", "Disjoint-set union"] },
      ],
    },
    {
      section: "8. DSE/SP — Coding syllabus (Hard/Complex — SP level)",
      groups: [
        { title: "Advanced topics", items: ["Tree DP and rerooting DP", "Heavy-light concepts", "Segment trees and Fenwick trees", "Dijkstra's algorithm and Bellman-Ford basics", "Minimum spanning tree", "Strongly connected components", "Bitmask DP", "Trie-based optimisation", "Range-query and offline queries", "String algorithms", "Meet-in-the-middle"] },
        { title: "Official sample-assessment style", items: ["Easy: Tree Beauty", "Medium: Good Subsequence with GCD", "Hard: Longest Non-Decreasing Subsequence with XOR", "Complex: Tree Edge Flipping with Pattern Matching"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Series & coding-decoding", detail: "First/second-difference series and alphabet-shift coding (A=1...Z=26) appear in nearly every SE slot." },
    { topic: "Percentages & successive change", detail: "Net change = a + b + ab/100 for successive percentage changes; a recurring SE quant favourite." },
    { topic: "Pseudocode output tracing", detail: "Operator precedence with unary increment/decrement (e.g. x++ + ++y) and nested-loop tracing." },
    { topic: "Seating arrangement & syllogism", detail: "Linear/circular seating and set-relationship syllogisms — draw the diagram before answering." },
    { topic: "Prefix sum & sliding window (DSE/SP)", detail: "Longest subarray with a target sum, subarray-based two-pointer and window problems." },
    { topic: "DP ladder (DSE/SP)", detail: "0/1 knapsack, LCS, LIS, grid DP and subset sum are the medium-tier backbone; tree DP and bitmask DP for SP." },
    { topic: "Graph algorithms (SP)", detail: "Dijkstra, MST (Kruskal/Prim with DSU), topological sort and SCC for higher-level problems." },
    { topic: "Interview — CS fundamentals & project", detail: "DSA approach explanation, DBMS/normalisation, OS threading and a deep dive into your project's architecture." },
  ],
  resources: [
    {
      group: "Aptitude & Reasoning (SE)",
      links: [
        { label: "IndiaBIX Aptitude", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "PrepInsta Infosys SE dashboard", url: "https://prepinsta.com/infosys/" },
        { label: "GFG Infosys placement papers", url: "https://www.geeksforgeeks.org/infosys-interview-experience/" },
      ],
    },
    {
      group: "Pseudocode & Puzzles",
      links: [
        { label: "GFG Pseudo Code Questions", url: "https://www.geeksforgeeks.org/pseudo-code-questions/" },
        { label: "GFG Puzzles", url: "https://www.geeksforgeeks.org/puzzles/" },
      ],
    },
    {
      group: "DSE/SP coding practice",
      links: [
        { label: "LeetCode (Medium–Hard tags)", url: "https://leetcode.com/problemset/all/" },
        { label: "GFG Infosys coding questions", url: "https://www.geeksforgeeks.org/infosys-coding-questions/" },
        { label: "Codeforces (for SP-level DP/graph practice)", url: "https://codeforces.com/problemset" },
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
        { label: "GFG Infosys interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/infosys/" },
        { label: "LinkedIn — search 'Infosys SP interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=infosys%20specialist%20programmer%20interview" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy — SE/DSE entry level (10)",
      items: [
        "Array traversal with frequency counting",
        "Prefix sum of an array",
        "Binary search (iterative)",
        "Two-pointer pair-sum check",
        "Reverse a string without built-ins",
        "Check whether a string is a palindrome",
        "Anagram check using sorting",
        "Balanced parentheses using a stack",
        "Reverse a linked list",
        "Level-order (basic) tree traversal",
      ],
    },
    {
      group: "Medium — DSE level (12)",
      items: [
        "Longest substring without repeating characters (sliding window)",
        "Two Sum / Three Sum using hashing",
        "Merge overlapping intervals",
        "BFS and DFS on a graph",
        "Topological sort of a DAG",
        "Kth largest element using a heap",
        "Binary search on the answer (minimize the maximum)",
        "Subset-sum feasibility",
        "0/1 knapsack",
        "Longest common subsequence",
        "Longest increasing subsequence",
        "Union-Find / disjoint-set union for connectivity",
      ],
    },
    {
      group: "Hard/Complex — SP level (10)",
      items: [
        "Tree DP: maximum path sum in a binary tree",
        "Rerooting DP for all-node subtree answers",
        "Segment tree with range sum/update",
        "Fenwick tree (BIT) for prefix sums",
        "Dijkstra's algorithm with a min-heap",
        "Bellman-Ford for negative-weight edges",
        "Minimum spanning tree (Kruskal with DSU)",
        "Strongly connected components (Tarjan/Kosaraju)",
        "Bitmask DP (e.g. travelling salesman subset DP)",
        "Trie-based prefix search and optimisation",
      ],
    },
    {
      group: "Fundamentals to code from memory (6)",
      items: [
        "Bubble, selection and insertion sort",
        "GCD using the Euclidean algorithm",
        "Prime check in O(√n)",
        "Count of divisors using prime factorisation",
        "Modular exponentiation",
        "Sieve of Eratosthenes",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Mathematical ability PYQs",
      items: [
        "LCM(a,b) × HCF(a,b) = a × b — used to find one number given the other, LCM and HCF",
        "Number of divisors of n = p1^a1 · p2^a2 ··· pk^ak is (a1+1)(a2+1)···(ak+1)",
        "Successive percentage changes a% and b%: net change = a + b + ab/100 (negative for decreases)",
        "SP = MP(1 − d/100); do not confuse discount %, profit % and markup %",
        "Average removed-value formula: x = (old average × n) − (new average × (n−1))",
        "Average speed for equal distances at speeds u and v: 2uv/(u+v)",
        "1 km/h = 5/18 m/s — always convert before solving train problems",
      ],
    },
    {
      group: "Logical reasoning PYQs",
      items: [
        "Number series: find first differences, then second differences; check multiplication/squares/cubes if that fails",
        "Coding-decoding: alphabet positions A=1 ... Z=26 for shift-based codes",
        "Syllogism: 'All A are B. Some B are C.' → you cannot conclude 'some A are C'",
        "Blood relations: draw a family tree and convert every statement into a relationship",
        "Data sufficiency: determine if Statement I alone, Statement II alone, both together, or neither is sufficient",
      ],
    },
    {
      group: "Pseudocode PYQs",
      items: [
        "int x = 5, y = 2; cout << x++ + ++y; → output is 8",
        "Trace a loop with a decrementing counter and an early break",
        "Predict output when a unary operator appears inside an array index",
        "Nested loop output prediction with mixed increment/decrement",
      ],
    },
    {
      group: "DSE/SP coding questions",
      items: [
        "Tree Beauty (easy, from the official sample assessment)",
        "Good Subsequence with GCD (medium, from the official sample assessment)",
        "Longest Non-Decreasing Subsequence with XOR (hard, from the official sample assessment)",
        "Tree Edge Flipping with Pattern Matching (complex, from the official sample assessment)",
        "Find the maximum length subarray whose sum equals K (prefix sum + hash map)",
        "Minimum number of coins for a target value (DP)",
        "Number of islands in a binary matrix (BFS/DFS)",
        "Weighted interval scheduling for maximum profit (sort + binary search + DP)",
      ],
    },
    {
      group: "Interview & HR questions",
      items: [
        "Explain your project architecture and your individual contribution",
        "Explain indexing in DBMS and the difference between clustered and non-clustered index",
        "Difference between a process and a thread",
        "Implement BFS or DFS on the whiteboard",
        "Why Infosys? Which role — SE, DSE or SP — are you targeting?",
        "Are you willing to relocate and take up rotational shifts?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Basics & aggregation",
      queries: [
        { label: "Filter and sort", sql: "SELECT name, department\nFROM employees\nWHERE salary > 50000\nORDER BY salary DESC;" },
        { label: "Aggregates", sql: "SELECT COUNT(*) AS total,\n       AVG(salary) AS avg_salary,\n       MAX(salary) AS max_salary\nFROM employees;" },
        { label: "GROUP BY with HAVING", sql: "SELECT department, COUNT(*) AS headcount\nFROM employees\nGROUP BY department\nHAVING COUNT(*) > 5;" },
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
      category: "Subqueries (DSE/SP favourites)",
      queries: [
        { label: "Second-highest salary", sql: "SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);" },
        { label: "Nth highest salary (N = 3)", sql: "SELECT DISTINCT salary\nFROM employees\nORDER BY salary DESC\nLIMIT 1 OFFSET 2;" },
        { label: "Employees without a department", sql: "SELECT name\nFROM employees\nWHERE dept_id NOT IN (SELECT id FROM departments);" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is normalization?", a: "Structuring tables through 1NF, 2NF, 3NF and BCNF to remove redundancy and update anomalies." },
    { q: "Primary key vs unique key?", a: "Primary key: one per table, never NULL. Unique key: several allowed and may hold one NULL." },
    { q: "What is indexing? Clustered vs non-clustered?", a: "An index speeds up reads; clustered index stores data in index order (one per table), non-clustered uses a separate structure (multiple allowed)." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
    { q: "INNER JOIN vs LEFT JOIN?", a: "INNER keeps only matching rows; LEFT keeps all left-table rows with NULLs where there is no match." },
    { q: "DELETE vs TRUNCATE vs DROP?", a: "DELETE removes selected rows (rollback-able); TRUNCATE clears all rows fast; DROP removes the table itself." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process." },
    { q: "What is a deadlock?", a: "A cyclic wait where processes hold resources needed by each other; prevented by breaking mutual exclusion, hold & wait, no preemption or circular wait." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Keep fields private and expose controlled accessors — bundling data with the methods that operate on it." },
    { term: "Abstraction", detail: "Expose only relevant behaviour through interfaces or abstract classes, hiding implementation detail." },
    { term: "Inheritance", detail: "Derive a Child class from a Parent to reuse and extend behaviour." },
    { term: "Polymorphism", detail: "Compile-time overloading vs runtime overriding — virtual functions enable dynamic dispatch in C++." },
    { term: "Class vs object", detail: "A class is the blueprint; an object is an instance holding its own state." },
    { term: "Disjoint-set union (DSU)", detail: "Union-Find with path compression and union by rank — core to Kruskal's MST and connectivity problems." },
    { term: "Time complexity basics", detail: "Array access O(1), balanced BST/binary search O(log n), merge sort O(n log n), BFS/DFS O(V+E), Dijkstra with heap O((V+E) log V)." },
    { term: "Bitmask DP", detail: "Represent subsets as bits of an integer to solve TSP-style or subset-assignment problems in O(2^n · n)." },
  ],
  oopSnippets: [
    {
      title: "1. Binary search on answer (C++)",
      language: "cpp",
      code: "bool canAchieve(vector<int>& arr, int mid) {\n    // problem-specific feasibility check\n    return true;\n}\n\nint binarySearchOnAnswer(vector<int>& arr, int lo, int hi) {\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (canAchieve(arr, mid)) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
    },
    {
      title: "2. Longest subarray with sum K (C++)",
      language: "cpp",
      code: "int longestSubarraySumK(vector<int>& arr, int k) {\n    unordered_map<int, int> firstIndex;\n    int sum = 0, maxLen = 0;\n    for (int i = 0; i < (int)arr.size(); i++) {\n        sum += arr[i];\n        if (sum == k) maxLen = i + 1;\n        if (firstIndex.count(sum - k))\n            maxLen = max(maxLen, i - firstIndex[sum - k]);\n        if (!firstIndex.count(sum)) firstIndex[sum] = i;\n    }\n    return maxLen;\n}",
    },
    {
      title: "3. Longest common subsequence (C++)",
      language: "cpp",
      code: "int lcs(string& a, string& b) {\n    int n = a.size(), m = b.size();\n    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= m; j++) {\n            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;\n            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n        }\n    }\n    return dp[n][m];\n}",
    },
    {
      title: "4. Disjoint-set union with path compression (C++)",
      language: "cpp",
      code: "struct DSU {\n    vector<int> parent, rank_;\n    DSU(int n) : parent(n), rank_(n, 0) {\n        for (int i = 0; i < n; i++) parent[i] = i;\n    }\n    int find(int x) {\n        if (parent[x] != x) parent[x] = find(parent[x]);\n        return parent[x];\n    }\n    void unite(int a, int b) {\n        int ra = find(a), rb = find(b);\n        if (ra == rb) return;\n        if (rank_[ra] < rank_[rb]) swap(ra, rb);\n        parent[rb] = ra;\n        if (rank_[ra] == rank_[rb]) rank_[ra]++;\n    }\n};",
    },
    {
      title: "5. Kruskal's minimum spanning tree (C++)",
      language: "cpp",
      code: "int kruskalMST(int n, vector<array<int,3>>& edges) {\n    // edges: {weight, u, v}\n    sort(edges.begin(), edges.end());\n    DSU dsu(n);\n    int cost = 0;\n    for (auto& [w, u, v] : edges) {\n        if (dsu.find(u) != dsu.find(v)) {\n            dsu.unite(u, v);\n            cost += w;\n        }\n    }\n    return cost;\n}",
    },
    {
      title: "6. Fenwick tree / Binary Indexed Tree (C++)",
      language: "cpp",
      code: "struct Fenwick {\n    vector<int> tree;\n    int n;\n    Fenwick(int n) : n(n), tree(n + 1, 0) {}\n    void update(int i, int delta) {\n        for (++i; i <= n; i += i & (-i)) tree[i] += delta;\n    }\n    int query(int i) {\n        int sum = 0;\n        for (++i; i > 0; i -= i & (-i)) sum += tree[i];\n        return sum;\n    }\n};",
    },
    {
      title: "7. Topological sort (Kahn's algorithm, C++)",
      language: "cpp",
      code: "vector<int> topoSort(int n, vector<vector<int>>& adj) {\n    vector<int> indegree(n, 0), order;\n    for (int u = 0; u < n; u++)\n        for (int v : adj[u]) indegree[v]++;\n    queue<int> q;\n    for (int i = 0; i < n; i++) if (indegree[i] == 0) q.push(i);\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        order.push_back(u);\n        for (int v : adj[u]) if (--indegree[v] == 0) q.push(v);\n    }\n    return order;\n}",
    },
    {
      title: "8. Bitmask DP — subset sum count (C++)",
      language: "cpp",
      code: "int countSubsetsWithSum(vector<int>& arr, int target) {\n    int n = arr.size();\n    vector<vector<int>> dp(n + 1, vector<int>(target + 1, 0));\n    for (int i = 0; i <= n; i++) dp[i][0] = 1;\n    for (int i = 1; i <= n; i++) {\n        for (int s = 0; s <= target; s++) {\n            dp[i][s] = dp[i - 1][s];\n            if (arr[i - 1] <= s) dp[i][s] += dp[i - 1][s - arr[i - 1]];\n        }\n    }\n    return dp[n][target];\n}",
    },
    {
      title: "9. Bank class — encapsulation (Python)",
      language: "cpp",
      code: "class Bank:\n    def __init__(self):\n        self.__balance = 0        # private\n\n    def deposit(self, amount):\n        self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance",
    },
    {
      title: "10. Trie insert and search (Python)",
      language: "cpp",
      code: "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_end = False\n\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word):\n        node = self.root\n        for ch in word:\n            node = node.children.setdefault(ch, TrieNode())\n        node.is_end = True\n\n    def search(self, word):\n        node = self.root\n        for ch in word:\n            if ch not in node.children:\n                return False\n            node = node.children[ch]\n        return node.is_end",
    },
  ],
  osBasics: [
    {
      title: "Operating Systems",
      points: [
        "Process versus thread and the cost of context switching.",
        "Deadlock and its four necessary conditions.",
        "Paging, segmentation and virtual memory.",
        "Scheduling: FCFS, SJF, SRTF, Round Robin, Priority.",
        "Mutex versus semaphore; race conditions — common DSE/SP interview questions.",
      ],
    },
    {
      title: "DBMS & Transactions",
      points: [
        "Normalisation up to BCNF; keys (primary, unique, foreign).",
        "Indexing (clustered vs non-clustered) and query optimisation.",
        "ACID guarantees and isolation levels.",
        "SQL joins, subqueries and aggregate functions with GROUP BY/HAVING.",
      ],
    },
    {
      title: "Complexity cheat sheet",
      points: [
        "Array access O(1); hash-table average lookup O(1).",
        "Balanced BST lookup and binary search O(log n).",
        "Merge sort O(n log n); heap insertion/deletion O(log n).",
        "BFS/DFS O(V+E); Dijkstra with heap O((V+E) log V).",
        "Segment-tree query/update O(log n).",
      ],
    },
    {
      title: "Role-wise expectations",
      points: [
        "SE: aptitude, reasoning, verbal, puzzle and pseudocode strength; basic CS fundamentals in the technical interview.",
        "DSE: solid coding assessment performance plus DSA and CS fundamentals in the technical interview.",
        "SP: advanced coding assessment, live coding rounds and a deep technical interview covering graph algorithms, DP and system design awareness.",
        "The strongest preparation target is SP level — it automatically covers DSE and SE requirements.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "C++ STL & fundamentals",
      daily: ["C++ STL: vector, string, map, set, stack, queue", "Complexity analysis basics", "Arrays and strings practice", "Number system revision"],
      goal: "Be comfortable with STL containers and basic array/string manipulation.",
    },
    {
      week: "Week 2",
      title: "Sorting & searching",
      daily: ["Sorting algorithms and custom comparators", "Binary search and binary search on answer", "Hashing patterns", "Two pointers and sliding window"],
      goal: "Solve 15+ easy-medium array/string problems using these techniques.",
    },
    {
      week: "Week 3",
      title: "Linked lists, stacks, recursion",
      daily: ["Linked list operations and reversal", "Stack/queue-based problems", "Recursion and backtracking", "Basic tree traversal"],
      goal: "Code linked-list and recursive problems from memory without hints.",
    },
    {
      week: "Week 4",
      title: "Trees, heaps, graphs (part 1)",
      daily: ["BST operations", "Heap and priority queue", "BFS and DFS", "Tree height/diameter problems"],
      goal: "Implement BFS/DFS and heap-based problems confidently.",
    },
    {
      week: "Week 5",
      title: "Greedy, DSU, topological sort",
      daily: ["Greedy algorithms and interval merging", "Disjoint-set union", "Topological sorting", "Mixed graph practice"],
      goal: "Solve 10+ medium graph/greedy problems.",
    },
    {
      week: "Week 6",
      title: "Dynamic programming",
      daily: ["1D DP and grid DP", "0/1 knapsack", "Longest increasing subsequence", "Longest common subsequence"],
      goal: "Build a mental DP recognition checklist (choose/not choose, capacity, prefix).",
    },
    {
      week: "Week 7",
      title: "Advanced graphs & data structures (SP)",
      daily: ["Dijkstra and Bellman-Ford", "Segment tree and Fenwick tree", "Tries", "Bitmask DP basics"],
      goal: "Attempt 5+ SP-level problems combining two concepts, as in the official sample assessment.",
    },
    {
      week: "Week 8",
      title: "Full mocks & interview revision",
      daily: ["One full mock (SE pattern or DSE/SP coding assessment)", "Previous-year-style coding sets", "DBMS/OOP/OS revision", "Project and resume walkthrough"],
      goal: "Complete at least three full mocks and revise the one-page cheat sheet cold.",
    },
  ],
  examDayStrategy: [
    { section: "SE — Logical Reasoning (25 min)", target: "Complete easy series/coding-decoding questions first; return to puzzles later." },
    { section: "SE — Mathematical Ability (35 min)", target: "Reserve enough time here since it is the longest section; don't rush DI sets." },
    { section: "SE — Verbal Ability (20 min)", target: "Answer grammar/vocabulary questions fast; read RC questions before the passage." },
    { section: "SE — Pseudocode (10 min)", target: "Trace every variable on paper; never guess output without tracing." },
    { section: "SE — Puzzle Solving (10 min)", target: "Skip lengthy puzzles and return later — they can consume disproportionate time." },
    { section: "DSE/SP — Coding (≈3 hrs)", target: "Read all problems first; solve and submit the easy one early, then medium, then attempt hard/complex last." },
  ],
  codingTimeSplit: [
    "Read all problems and identify difficulty — ~10 min",
    "Solve the easy problem completely and submit early — ~30–40 min",
    "Medium problem — brute-force to optimised approach — ~50–60 min",
    "Hard/complex problem after securing easy + medium test cases — ~60–70 min",
    "Test edge cases: min/max n, duplicates, all-equal values, sorted/reverse-sorted, negatives, disconnected graphs, deep trees, overflow",
  ],
  interviewProcess: [
    {
      title: "Technical Interview — Systems Engineer",
      points: [
        "Basic CS fundamentals: OOP, DBMS, OS.",
        "Simple coding: array/string manipulation, sorting.",
        "SQL basics: joins, GROUP BY, simple subqueries.",
        "Explain your academic project — role, stack, outcome.",
        "General aptitude follow-up if the written score was borderline.",
      ],
    },
    {
      title: "Technical Interview — Digital Specialist Engineer",
      points: [
        "Explain your approach for the coding assessment problems in detail.",
        "DSA fundamentals: hashing, sliding window, trees, graphs, DP.",
        "SQL joins, subqueries, normalization and transactions.",
        "OS: processes, threads, deadlocks, memory management.",
        "Project deep dive with technology choices justified.",
      ],
    },
    {
      title: "Technical Interview — Specialist Programmer",
      points: [
        "Live coding round covering graph algorithms and advanced DP.",
        "Discuss complexity trade-offs for your submitted solutions.",
        "System design basics: scalability, caching, database indexing.",
        "Concurrency and security fundamentals.",
        "Deep architecture discussion of your most complex project.",
      ],
    },
    {
      title: "HR round — all roles",
      points: [
        "Why Infosys? What do you know about the organisation?",
        "Which role — SE, DSE or SP — are you targeting and why?",
        "Are you willing to relocate and take up rotational shifts?",
        "Strengths, weaknesses and a time you faced team conflict.",
        "Where do you see yourself in five years?",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full SE Assessment", details: ["54 questions across 5 sections in 100 minutes, exact section split", "Target 75%+ overall with no section left blank"] },
    { title: "Mock 2 — Pseudocode & Puzzle Sprint", details: ["20 pseudocode + puzzle questions in 25 minutes", "Trace every variable on paper; log every mistake"] },
    { title: "Mock 3 — DSE Coding Round", details: ["2 problems (easy + medium) in 90 minutes", "Test with empty, single-element, duplicate and large inputs"] },
    { title: "Mock 4 — SP Coding Round", details: ["3 problems (easy, medium, hard) in 3 hours, official-sample-assessment style", "Aim to fully solve easy + medium and secure partial hard test cases"] },
    { title: "Mock 5 — Interview Simulation", details: ["20 min technical (role-specific) + project deep dive", "10 min HR covering shifts, relocation and role preference"] },
  ],
  finalChecklist: [
    "Must-do (SE): all logical reasoning, mathematical ability and verbal ability topics revised with formulas",
    "Must-do (SE): 20+ pseudocode output-tracing questions solved correctly under time",
    "Must-do (DSE/SP): array, string, sorting, searching, hashing and recursion coded from memory",
    "Must-do (DSE/SP): sliding window, 0/1 knapsack, LCS, LIS and grid DP solved without hints",
    "Should-do (SP): Dijkstra, DSU/Kruskal, segment tree, Fenwick tree and bitmask DP practised",
    "Should-do: complexity cheat sheet and DSA-recognition table (keyword → technique) memorised",
    "Project story, DBMS normalisation and OOP pillars ready for the technical interview",
    "Confirm your specific assessment's exact pattern from the official Infosys email — it overrides all public prep resources",
  ],
  faqs: [
    {
      q: "What is the Infosys Systems Engineer (SE) exam pattern in 2026?",
      a: "The commonly reported structure is 5 sections in 100 minutes: Logical Reasoning (15 Qs/25 min), Mathematical Ability (10 Qs/35 min), Verbal Ability (20 Qs/20 min), Pseudocode (5 Qs/10 min) and Puzzle Solving (4 Qs/10 min) — 54 questions total. Some drives use an older/different 120-minute variant with extra sections, so always check your specific test invitation.",
    },
    {
      q: "What is the DSE/SP coding assessment pattern?",
      a: "Recent reports commonly describe 3 coding problems (one easy, one medium, one hard) in about 3 hours, evaluated with hidden test cases and partial scoring. The official Infosys sample assessment shows an even broader difficulty ladder including a 'complex' fourth problem, so treat both patterns as possible.",
    },
    {
      q: "What is the difference between SE, DSE and SP?",
      a: "SE is the standard entry role selected mainly via the aptitude/pseudocode assessment. DSE is selected primarily through a coding assessment followed by a technical interview covering DSA and CS fundamentals. SP is the most advanced coding-focused track with live coding rounds and a deep technical interview on graph algorithms, DP and system design.",
    },
    {
      q: "Which languages can I use in the Infosys coding round?",
      a: "Usually C++, Java or Python, but always confirm the allowed languages from your specific test instructions since it can vary by drive.",
    },
    {
      q: "How hard are the DSE/SP problems really?",
      a: "The official sample assessment includes problems like 'Tree Beauty' (easy), 'Good Subsequence with GCD' (medium), 'Longest Non-Decreasing Subsequence with XOR' (hard) and 'Tree Edge Flipping with Pattern Matching' (complex) — a useful difficulty and topic reference, though your live test may not match exactly.",
    },
    {
      q: "Should I prepare for SP even if I'm targeting DSE or SE?",
      a: "Yes — SP-level preparation covers the DSE coding requirement and gives you the best chance across all three tracks, since it builds the deepest DSA and CS-fundamentals foundation.",
    },
  ],
};
