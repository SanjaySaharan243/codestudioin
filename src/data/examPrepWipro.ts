import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Wipro (Elite NLTH / Turbo / Project Engineer) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/wipro
 */
export const wipro: ExamPrepCompany = {
  slug: "wipro",
  name: "Wipro",
  domain: "wipro.com",
  brandColor: "#341F6B",
  category: "IT Services",
  role: "Project Engineer (Elite NLTH) · Turbo / Junior Associate SE",
  examMode: "Non-adaptive online assessment (Aptitude + Written Communication + Coding)",
  totalSummary:
    "~48 min aptitude (Quant + Logical + Verbal) + 20 min essay + 60 min coding (2 problems) — roughly 128 minutes total, followed by interviews",
  seoTitle: "Wipro Elite NLTH & Turbo Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Wipro 2026 guide for Elite NLTH (Project Engineer) and Turbo (Junior Associate SE): exam pattern, aptitude + essay + coding structure, syllabus, PYQs, formulas, DSA problem bank, SQL/OOP practice and a 6-week prep plan.",
  h1: "Wipro Elite NLTH & Turbo — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "Wipro hires through two closely related tracks — Elite NLTH for Project Engineers and Turbo for Junior Associate Software Engineers. Both share a similar backbone: an aptitude block covering quant, logical and verbal reasoning, a written communication (essay) task, and a two-problem coding round, followed by a technical and HR interview (sometimes with a voice/communication assessment). This guide covers the exact section split, syllabus, formulas, previous-year questions, ready-to-use code and a 6-week roadmap.",
  examStructure: [
    { name: "Quantitative Ability", questions: "12–16", time: "Part of 48-min aptitude block", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "Logical Reasoning", questions: "12–14", time: "Part of 48-min aptitude block", type: "MCQ", difficulty: "Medium" },
    { name: "Verbal Ability", questions: "18–22", time: "Part of 48-min aptitude block", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "Written Communication (Essay)", questions: "1 essay", time: "20 min", type: "Descriptive writing", difficulty: "Non-technical, scored" },
    { name: "Coding Assessment", questions: "2 problems", time: "60 min", type: "Coding", difficulty: "Easy–Medium (Elite) / Medium (Turbo)" },
  ],
  syllabusSections: [
    {
      section: "1. Overall Structure — Elite NLTH vs Turbo",
      groups: [
        {
          title: "Elite NLTH (Project Engineer)",
          items: [
            "≈48 min aptitude: ~12–16 Quant, ~12–14 Logical, ~18–22 Verbal",
            "20 min written communication (essay, ~200–300 words)",
            "60 min coding — 2 problems",
            "Some drives add a voice/communication assessment before interviews",
          ],
        },
        {
          title: "Turbo / Junior Associate SE",
          items: [
            "Similar 16 Quant / 14 Logical / 18 Verbal split reported most often",
            "Higher coding expectation and stronger technical screening",
            "One essay task, two coding problems (~60 min)",
            "Additional business discussion or technical interview round in some drives",
          ],
        },
        {
          title: "Older paper formats (for concept practice only)",
          items: [
            "60 questions in 70 minutes: technical + logical + verbal MCQs",
            "20 technical MCQs + 20 logical + 20 verbal, all within 70 minutes, coding as a separate round",
          ],
        },
      ],
    },
    {
      section: "2. Quantitative Ability",
      groups: [
        {
          title: "Core topics",
          items: [
            "Number system, HCF & LCM, divisibility and remainders",
            "Percentages, profit/loss/discount",
            "Ratio & proportion, averages, mixtures & allegations",
            "Simple & compound interest",
            "Time, speed & distance; trains, boats & streams",
            "Time & work, pipes & cisterns, ages",
            "Permutation & combination, probability",
            "Algebraic equations, geometry & mensuration, data interpretation, clocks & calendars",
          ],
        },
      ],
    },
    {
      section: "3. Logical Reasoning",
      groups: [
        {
          title: "Core topics",
          items: [
            "Number & letter series, coding-decoding, analogy, odd one out",
            "Blood relations, direction sense, seating arrangements, puzzles",
            "Syllogisms, statement & conclusion, statement & assumption, data sufficiency",
            "Venn diagrams, ranking & ordering, cubes & dice, calendar/clock reasoning, input-output",
          ],
        },
        {
          title: "Quick solving rules",
          items: [
            "Blood relations — draw a family tree",
            "Direction problems — use x/y coordinates",
            "Arrangements — place fixed positions first",
            "Syllogisms — use set (Venn) diagrams",
            "Data sufficiency — decide sufficiency, don't over-solve",
            "Series — check differences, ratios, squares, cubes, alternating terms",
          ],
        },
      ],
    },
    {
      section: "4. Verbal Ability",
      groups: [
        {
          title: "Topics",
          items: [
            "Reading comprehension, sentence correction, error spotting",
            "Sentence completion, fill in the blanks, para jumbles",
            "Synonyms & antonyms, vocabulary in context",
            "Articles, prepositions, conjunctions, tenses, subject–verb agreement",
            "Pronouns, modifiers, active/passive voice, direct/indirect speech, idioms, one-word substitution",
          ],
        },
        {
          title: "Grammar checklist",
          items: [
            "Each, every, neither, either — singular verbs",
            "Keep subject and verb consistent; use parallel structure in lists",
            "'Fewer' for countable nouns, 'less' for uncountable nouns",
            "Avoid dangling modifiers; check preposition necessity",
            "In para jumbles, spot the introductory sentence and pronoun references",
          ],
        },
      ],
    },
    {
      section: "5. Written Communication (Essay, 20 min)",
      groups: [
        {
          title: "What is evaluated",
          items: ["Grammar", "Coherence", "Vocabulary", "Organisation", "Ability to express an opinion", "Professional tone", "Examples and supporting arguments"],
        },
        {
          title: "Structure & sample topics",
          items: [
            "4 paragraphs: introduction, main argument, counterpoint/example, conclusion",
            "Target 200–300 words; avoid slang, excessive headings, unsupported statistics",
            "Sample: Is AI a threat or opportunity? / WFH vs office / social media & students",
            "Sample: data privacy, online education, automation & employment, EVs in India, cybersecurity",
          ],
        },
      ],
    },
    {
      section: "6. Coding — Project Engineer vs Turbo",
      groups: [
        {
          title: "Project Engineer basics",
          items: [
            "Input/output, conditions, loops, functions",
            "Arrays, strings, sorting, searching, frequency counting",
            "Basic math, pattern printing, recursion basics",
            "Two-pointer problems, simple hashing, matrix traversal",
          ],
        },
        {
          title: "Turbo / Junior Associate SE additions",
          items: [
            "Prefix sums, sliding window, hash maps",
            "Binary search, linked lists, stacks & queues",
            "Recursion & backtracking, trees & BSTs, BFS/DFS",
            "Greedy algorithms, dynamic programming, heap/priority queue, intervals, GCD & modular arithmetic",
          ],
        },
        {
          title: "Allowed languages",
          items: ["C", "C++", "Java", "Python"],
        },
      ],
    },
    {
      section: "7. Technical MCQs & Pseudocode (older Elite/Turbo papers)",
      groups: [
        {
          title: "Topics",
          items: [
            "C/C++/Java basics, operators & precedence, loops, functions",
            "Arrays, strings, pointers/references, recursion",
            "Output prediction, sorting & searching, OOP, basic data structures, time complexity",
          ],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Aptitude speed", detail: "48-minute combined Quant + Logical + Verbal block rewards speed; percentages, time-work, series and RC repeat every drive." },
    { topic: "Essay writing", detail: "20-minute essay on tech/social topics — grammar, coherence and a clear four-paragraph structure matter more than length." },
    { topic: "Sum of odd factors / perfect square / triangle count", detail: "Classic Wipro-specific coding questions reported across Turbo drives." },
    { topic: "Kadane's max subarray & balanced brackets", detail: "Frequently reused coding patterns for both Elite and Turbo coding rounds." },
    { topic: "Subarray sum with negatives", detail: "Prefix sum + hash map pattern for arrays containing negative numbers." },
    { topic: "Number of islands (BFS/DFS)", detail: "Common intermediate-level Turbo coding question using grid traversal." },
    { topic: "Minimum coins (DP)", detail: "Classic dynamic-programming question for Turbo-level rounds." },
    { topic: "Process vs thread, polymorphism, normalization", detail: "Recurring technical-interview theory questions for both Project Engineer and Turbo." },
  ],
  resources: [
    {
      group: "Aptitude & Reasoning",
      links: [
        { label: "IndiaBIX Aptitude (free)", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta Wipro dashboard", url: "https://prepinsta.com/wipro/" },
      ],
    },
    {
      group: "Written communication",
      links: [
        { label: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
        { label: "GFG Essay & written English practice", url: "https://www.geeksforgeeks.org/english-grammar-notes/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode (filter by company: Wipro)", url: "https://leetcode.com/problemset/all/" },
        { label: "GFG Wipro coding questions", url: "https://www.geeksforgeeks.org/wipro-interview-experience/" },
        { label: "HackerRank easy–medium problems", url: "https://www.hackerrank.com/domains/algorithms" },
      ],
    },
    {
      group: "Interview experiences",
      links: [
        { label: "GFG Wipro interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/wipro/" },
        { label: "LinkedIn — search 'Wipro Elite NLTH interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=wipro%20elite%20nlth%20interview%20experience" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy — Project Engineer level (10)",
      items: [
        "Sum of odd factors of n",
        "Check whether n is a perfect square",
        "Count digits, reverse a number",
        "Check palindrome number/string",
        "Find Armstrong numbers in a range",
        "Second-largest element in an array",
        "Count character frequencies in a string",
        "Remove duplicate characters from a string",
        "Rotate an array by k positions",
        "Pattern printing — number and star patterns",
      ],
    },
    {
      group: "Medium — Turbo level (10)",
      items: [
        "Number of possible triangles from given side lengths",
        "First non-repeating character in a string",
        "Maximum subarray sum (Kadane's algorithm)",
        "Balanced brackets using a stack",
        "Count subarrays with sum K (with negatives) using prefix sum + hash map",
        "Two Sum using hashing",
        "Binary search on a sorted array or on the answer",
        "Detect a cycle in a linked list",
        "Reverse a linked list",
        "Count possible triangles with two-pointer technique",
      ],
    },
    {
      group: "Hard — Turbo/JASE stretch problems (8)",
      items: [
        "Minimum coins to make a value (DP)",
        "Number of islands (BFS/DFS on a grid)",
        "Longest substring without repeating characters (sliding window)",
        "Topological sort for dependency resolution",
        "Shortest path in an unweighted graph (BFS)",
        "Disjoint Set Union for repeated connectivity queries",
        "Range sum queries using prefix sum",
        "Range update/query using a Fenwick or segment tree",
      ],
    },
    {
      group: "Fundamentals to code from memory (8)",
      items: [
        "Bubble, selection and insertion sort",
        "Linear and binary search",
        "Prime check in O(√n)",
        "GCD using the Euclidean algorithm",
        "Find the missing number using the n(n+1)/2 formula",
        "Reverse words in a sentence",
        "Anagram check using sorting or hashing",
        "Count vowels and consonants",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Aptitude PYQs",
      items: [
        "A train 180 m long crosses a pole in 9 seconds — speed = 72 km/h",
        "Article marked 25% above cost, sold at 10% discount — profit = 12.5%",
        "A and B complete work in 12 and 18 days — combined time = 7.2 days",
        "Series 4, 9, 16, 25, 36, ? — next term = 49",
        "If CODE is coded as DPEF, how is JAVA coded? → KBWB",
      ],
    },
    {
      group: "Reasoning & verbal PYQs",
      items: [
        "All testers are engineers; some engineers are programmers — can we conclude some testers are programmers? → No",
        "Choose the correct sentence: 'Neither of the solutions are valid' vs 'Neither of the solutions is valid' → the second",
        "Arrange logically: requirements, design, implementation, testing, deployment",
      ],
    },
    {
      group: "Technical output-prediction",
      items: [
        "int x = 2; for (i=1;i<=3;i++) x = x*i; cout<<x; → Output: 12",
        "for (int i = 1; i <= n; i *= 2) cout << i; → Time complexity O(log n)",
      ],
    },
    {
      group: "Coding PYQs",
      items: [
        "Sum of odd factors of n (e.g. n=12 → factors 1,3 → answer 4)",
        "Check perfect square without floating-point precision errors",
        "Count triangles from side lengths using sorting + two pointers",
        "Count subarrays with sum K in an array with negative values",
        "Minimum number of coins to make a target value",
      ],
    },
    {
      group: "HR & technical interview questions",
      items: [
        "Difference between process and thread",
        "What is polymorphism? Explain virtual functions",
        "Difference between primary key and foreign key; what is normalization?",
        "Write a query using JOIN and GROUP BY",
        "What is a deadlock? Explain stack vs heap memory",
        "Explain your project's architecture and your individual contribution",
        "Why Wipro? Are you comfortable relocating or working in shifts?",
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
      category: "Subqueries",
      queries: [
        { label: "Second-highest salary", sql: "SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);" },
        { label: "Employees above average", sql: "SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is normalization?", a: "Structuring tables through 1NF, 2NF, 3NF and BCNF to remove redundancy and update anomalies." },
    { q: "Primary key vs foreign key?", a: "Primary key uniquely identifies a row in its own table; a foreign key references the primary key of another table." },
    { q: "What is a deadlock?", a: "A cycle of processes each waiting on a resource held by another, satisfying mutual exclusion, hold-and-wait, no preemption and circular wait." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process, making context switching cheaper." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
    { q: "Stack vs heap memory?", a: "Stack stores function calls and local variables with automatic cleanup; heap stores dynamically allocated memory managed manually or by GC." },
    { q: "What is indexing?", a: "A lookup structure that speeds up reads at the cost of storage and slower writes/updates." },
    { q: "TCP vs UDP?", a: "TCP is connection-oriented and reliable; UDP is connectionless and faster but without delivery guarantees." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Keep fields private and expose controlled accessors, e.g. a Bank class with a private balance and deposit()/getBalance()." },
    { term: "Abstraction", detail: "Expose only essential features and hide implementation behind interfaces or abstract classes." },
    { term: "Inheritance", detail: "Derive a Child class from a Parent to reuse and extend behaviour." },
    { term: "Polymorphism", detail: "Compile-time overloading versus runtime overriding (virtual functions in C++, overriding in Java/Python)." },
    { term: "Class vs object", detail: "A class is the blueprint; an object is an instance holding its own state." },
    { term: "Virtual functions", detail: "Enable runtime dispatch in C++; base class pointer calls the derived class implementation." },
    { term: "Time complexity basics", detail: "Linear search O(n), binary search O(log n), nested loops O(n²), Kadane's algorithm O(n)." },
    { term: "Recursion vs iteration", detail: "Recursion trades stack space for cleaner code on divide-and-conquer problems like binary search and tree traversal." },
  ],
  oopSnippets: [
    {
      title: "1. Sum of odd factors (C++)",
      language: "cpp",
      code: "long long sumOfOddFactors(long long n) {\n    long long sum = 0;\n    for (long long i = 1; i * i <= n; i++) {\n        if (n % i == 0) {\n            if (i % 2 != 0) sum += i;\n            long long other = n / i;\n            if (other != i && other % 2 != 0) sum += other;\n        }\n    }\n    return sum;\n}",
    },
    {
      title: "2. Perfect square check (C++)",
      language: "cpp",
      code: "bool isPerfectSquare(long long n) {\n    long long r = (long long)sqrt((double)n);\n    for (long long i = max(0LL, r - 2); i <= r + 2; i++) {\n        if (i * i == n) return true;\n    }\n    return false;\n}",
    },
    {
      title: "3. Number of triangles (C++)",
      language: "cpp",
      code: "int countTriangles(vector<int>& a) {\n    sort(a.begin(), a.end());\n    int n = a.size(), count = 0;\n    for (int k = n - 1; k >= 2; k--) {\n        int i = 0, j = k - 1;\n        while (i < j) {\n            if (a[i] + a[j] > a[k]) { count += (j - i); j--; }\n            else i++;\n        }\n    }\n    return count;\n}",
    },
    {
      title: "4. Kadane's maximum subarray (C++)",
      language: "cpp",
      code: "long long maxSubArraySum(vector<int>& a) {\n    long long best = a[0], current = a[0];\n    for (size_t i = 1; i < a.size(); i++) {\n        current = max((long long)a[i], current + a[i]);\n        best = max(best, current);\n    }\n    return best;\n}",
    },
    {
      title: "5. Balanced brackets (C++)",
      language: "cpp",
      code: "bool isBalanced(string s) {\n    stack<char> st;\n    for (char c : s) {\n        if (c == '(' || c == '[' || c == '{') st.push(c);\n        else {\n            if (st.empty()) return false;\n            char top = st.top(); st.pop();\n            if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{')) return false;\n        }\n    }\n    return st.empty();\n}",
    },
    {
      title: "6. Count subarrays with sum K (C++)",
      language: "cpp",
      code: "long long countSubarraysWithSumK(vector<int>& a, long long k) {\n    unordered_map<long long, int> mp;\n    mp[0] = 1;\n    long long sum = 0, answer = 0;\n    for (int x : a) {\n        sum += x;\n        answer += mp[sum - k];\n        mp[sum]++;\n    }\n    return answer;\n}",
    },
    {
      title: "7. Minimum coins (DP, C++)",
      language: "cpp",
      code: "int minCoins(vector<int>& coins, int amount) {\n    vector<int> dp(amount + 1, INT_MAX);\n    dp[0] = 0;\n    for (int x = 1; x <= amount; x++) {\n        for (int c : coins) {\n            if (c <= x && dp[x - c] != INT_MAX) dp[x] = min(dp[x], dp[x - c] + 1);\n        }\n    }\n    return dp[amount] == INT_MAX ? -1 : dp[amount];\n}",
    },
    {
      title: "8. Number of islands — BFS (C++)",
      language: "cpp",
      code: "int numIslands(vector<vector<char>>& grid) {\n    int rows = grid.size(), cols = grid[0].size(), count = 0;\n    vector<pair<int,int>> dirs = {{0,1},{0,-1},{1,0},{-1,0}};\n    for (int r = 0; r < rows; r++) {\n        for (int c = 0; c < cols; c++) {\n            if (grid[r][c] == '1') {\n                count++;\n                queue<pair<int,int>> q;\n                q.push({r, c});\n                grid[r][c] = '0';\n                while (!q.empty()) {\n                    auto [cr, cc] = q.front(); q.pop();\n                    for (auto& d : dirs) {\n                        int nr = cr + d.first, nc = cc + d.second;\n                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == '1') {\n                            grid[nr][nc] = '0';\n                            q.push({nr, nc});\n                        }\n                    }\n                }\n            }\n        }\n    }\n    return count;\n}",
    },
    {
      title: "9. Encapsulation & abstraction (Java)",
      language: "java",
      code: "class BankAccount {\n    private double balance;\n    public void deposit(double amount) { balance += amount; }\n    public double getBalance() { return balance; }\n}",
    },
    {
      title: "10. Reverse a linked list (Java)",
      language: "java",
      code: "class ListNode {\n    int val;\n    ListNode next;\n    ListNode(int val) { this.val = val; }\n}\n\nListNode reverseList(ListNode head) {\n    ListNode prev = null;\n    while (head != null) {\n        ListNode next = head.next;\n        head.next = prev;\n        prev = head;\n        head = next;\n    }\n    return prev;\n}",
    },
  ],
  osBasics: [
    {
      title: "Process & Threads",
      points: [
        "Process has its own memory space; threads within a process share memory.",
        "Context switching between processes is costlier than between threads.",
        "Mutex vs semaphore; race conditions when shared resources are unsynchronised.",
      ],
    },
    {
      title: "Scheduling & Deadlock",
      points: [
        "FCFS, SJF, SRTF, Round Robin, Priority scheduling.",
        "Priority scheduling can cause starvation unless ageing is used.",
        "Deadlock requires mutual exclusion, hold-and-wait, no preemption and circular wait.",
      ],
    },
    {
      title: "Memory Management",
      points: [
        "Paging uses fixed-size pages; segmentation uses variable-size logical divisions.",
        "Virtual memory relies on demand paging and page replacement (FIFO, LRU, Optimal).",
        "Cache stores frequently accessed data to reduce access time.",
      ],
    },
    {
      title: "Networking basics",
      points: [
        "OSI layers and TCP/IP model responsibilities.",
        "TCP (connection-oriented, reliable) vs UDP (connectionless, fast).",
        "Three-way handshake, DNS resolution, HTTP/HTTPS ports.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "Percentages, ratios, number system, grammar & C++ basics",
      daily: ["1 hr Quant (percentages, ratios, number system)", "45 min Verbal (grammar + RC)", "1 hr C/C++ basics + OOP fundamentals"],
      goal: "Comfortable with core arithmetic and basic C++ syntax including loops and functions.",
    },
    {
      week: "Week 2",
      title: "Profit-loss, time-work, speed-distance, series & coding-decoding",
      daily: ["1 hr Quant (profit-loss, time-work, speed-distance)", "45 min Logical (series, coding-decoding)", "1 hr coding: arrays & strings easy problems"],
      goal: "Solve 80%+ of GFG Easy array/string problems and quant PYQs within time.",
    },
    {
      week: "Week 3",
      title: "Puzzles, arrangements, RC, arrays, strings, sorting & hashing",
      daily: ["45 min puzzles & seating arrangements", "30 min RC practice", "1.5 hr coding: sorting, searching, hashing"],
      goal: "Solve seating-arrangement puzzles under 5 minutes and hashing problems confidently.",
    },
    {
      week: "Week 4",
      title: "Linked lists, stacks, queues, recursion, binary search, two pointers",
      daily: ["1.5 hr coding: linked lists, stacks/queues, recursion", "30 min essay writing practice (1 essay/day)"],
      goal: "Reverse a linked list, detect cycles, and write a clean 20-minute essay.",
    },
    {
      week: "Week 5",
      title: "Trees, graphs, greedy, DP and two timed coding problems",
      daily: ["1 problem on trees/graphs (BFS/DFS)", "1 DP problem", "One full 60-minute 2-problem coding mock"],
      goal: "Solve one medium DP/graph problem daily within 25–30 minutes.",
    },
    {
      week: "Week 6",
      title: "Full mocks, essays, technical MCQs, interview & project revision",
      daily: ["One full 128-minute simulation (aptitude + essay + coding)", "Revise OOP, DBMS, OS theory", "Mock technical + HR interview"],
      goal: "Complete two full timed simulations and explain your project fluently.",
    },
  ],
  examDayStrategy: [
    { section: "Quantitative Ability", target: "Aim 10+/16 in ~15 min; skip lengthy DI sets on first pass." },
    { section: "Logical Reasoning", target: "Aim 10+/14 in ~13 min; solve series and coding-decoding first." },
    { section: "Verbal Ability", target: "Aim 15+/20 in ~18 min; answer RC direct questions first." },
    { section: "Essay", target: "Plan for 2 minutes, write for 16 minutes, review for 2 minutes." },
    { section: "Coding", target: "Solve the easier problem first (~25 min); leave 5 minutes for edge-case testing." },
  ],
  codingTimeSplit: [
    "Read both problems — ~3 min",
    "Solve the easier problem first — ~25 min",
    "Second problem — ~28 min",
    "Edge cases and re-runs — ~4 min",
  ],
  interviewProcess: [
    {
      title: "Technical Interview — Project Engineer",
      points: [
        "C/C++/Java fundamentals, arrays and strings, basic DSA",
        "OOP: inheritance, polymorphism, encapsulation with examples",
        "DBMS and SQL basics; OS basics (process vs thread, deadlock)",
        "Networking basics; explain your project and basic debugging",
      ],
    },
    {
      title: "Technical Interview — Turbo / Junior Associate SE",
      points: [
        "Medium-level DSA: recursion, backtracking, trees, graphs, DP",
        "SQL joins, grouping and subqueries; transactions and normalization",
        "Processes, threads and deadlocks; HTTP, DNS and TCP/IP",
        "Git and project architecture discussion",
      ],
    },
    {
      title: "HR Interview — all roles",
      points: [
        "Tell me about yourself; why Wipro?",
        "Explain your project's architecture and individual contribution",
        "Are you comfortable relocating or working in shifts?",
        "Strengths, weaknesses and career goals",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full Aptitude Block", details: ["16 Quant + 14 Logical + 18 Verbal in 48 minutes", "Target 70%+ overall with no section left blank"] },
    { title: "Mock 2 — Essay Sprint", details: ["Write 3 essays on different topics, 20 minutes each", "Review for grammar, coherence and structure"] },
    { title: "Mock 3 — Coding Round", details: ["2 problems in 60 minutes at Turbo-level difficulty", "Test with empty, single-element and duplicate inputs"] },
    { title: "Mock 4 — Full Simulation", details: ["Aptitude + Essay + Coding in one 128-minute session", "Use a strict timer; no breaks during sections"] },
    { title: "Mock 5 — Interview Simulation", details: ["20 min technical (OOP, SQL, OS, DSA)", "10 min HR covering relocation, shifts and project story"] },
  ],
  finalChecklist: [
    "Must-do: percentages, profit & loss, time-work, speed-distance formulas memorised",
    "Must-do: 3+ practice essays written and reviewed for structure and grammar",
    "Must-do: arrays, strings, sorting, searching and recursion coded from memory",
    "Must-do: sum of odd factors, perfect square check, triangle counting, Kadane's algorithm practiced",
    "Should-do: linked lists, trees, graphs (BFS/DFS) and one DP pattern for Turbo",
    "Should-do: SQL joins, normalization and OS scheduling/deadlock theory reviewed",
    "Interview: project story, OOP pillars and DBMS basics ready to explain clearly",
  ],
  faqs: [
    {
      q: "What is the Wipro Elite NLTH exam pattern in 2026?",
      a: "A non-adaptive online assessment with roughly 48 minutes of combined Quant, Logical and Verbal aptitude, a 20-minute written communication essay and a 60-minute coding round with 2 problems — about 128 minutes total, followed by technical and HR interviews.",
    },
    {
      q: "What is the difference between Elite NLTH and Turbo?",
      a: "Elite NLTH hires for Project Engineer with an easier coding bar, while Turbo (Junior Associate SE) expects stronger coding, a tougher technical interview and sometimes an additional business discussion or voice assessment round.",
    },
    {
      q: "How is the essay in the Wipro test scored?",
      a: "It evaluates grammar, coherence, vocabulary, organisation and the ability to express an opinion with supporting arguments. Aim for a 4-paragraph, 200–300 word structure on a tech or social topic.",
    },
    {
      q: "Which languages are allowed in the Wipro coding round?",
      a: "C, C++, Java and Python are commonly supported across Elite NLTH and Turbo drives.",
    },
    {
      q: "Should I prepare for Elite NLTH or Turbo-level coding?",
      a: "Prepare for Turbo-level coding since it also covers Project Engineer requirements — prioritise aptitude speed, coding accuracy, essay writing and clear communication, since Wipro's recent formats evaluate all four rather than coding alone.",
    },
    {
      q: "Is there negative marking in the Wipro aptitude section?",
      a: "Most recent drives report no strict negative marking, but always confirm instructions on your specific test screen since formats vary by drive and location.",
    },
  ],
};
