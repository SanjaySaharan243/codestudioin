import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Tech Mahindra (ASE / Supercoder) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/tech-mahindra
 */
export const techMahindra: ExamPrepCompany = {
  slug: "tech-mahindra",
  name: "Tech Mahindra",
  domain: "techmahindra.com",
  brandColor: "#E4002B",
  category: "IT Services",
  role: "ASE (Regular) ~₹3.25–4 LPA · ASE Supercoder ~₹5.5 LPA (drives may quote ₹3.3–6.5 LPA)",
  examMode: "Online multi-stage assessment (Aptitude + Written Communication, Technical/Pseudocode + Coding, Psychometric, Conversational English, Interviews)",
  totalSummary:
    "36 MCQs + 1 essay / 60 min (Round 1) + technical MCQs, 2 coding problems and pseudocode/debugging + psychometric test (Round 2, ~90 min) + conversational assessment (~30 min, 7 modules) + technical interview (15–30 min) + HR interview",
  seoTitle: "Tech Mahindra ASE Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Tech Mahindra ASE 2026 guide: 5-round hiring process, aptitude & written communication pattern, technical MCQ + coding + psychometric round, conversational assessment, Supercoder pathway, PYQs, formulas, code templates and a 6-week prep plan.",
  h1: "Tech Mahindra ASE — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "Tech Mahindra's Associate Software Engineer (ASE) hiring runs through a multi-stage assessment — aptitude and written communication, a technical/pseudocode and coding round paired with a psychometric test, a conversational English assessment, and finally a technical and HR interview. Top performers in the regular rounds may additionally be routed into a higher-paying Supercoder assessment. This guide covers every round, the full syllabus, previous-year-style questions, formulas, ready code templates and a week-by-week plan.",
  examStructure: [
    { name: "Round 1 — Aptitude & Written Communication", questions: "36 MCQs + 1 essay/story", time: "60 min (some drives 60–90 min)", type: "MCQ + Writing", difficulty: "Elimination" },
    { name: "Round 2 — Technical, Coding & Psychometric", questions: "Technical MCQs + 2 coding problems + pseudocode/debugging + psychometric", time: "~90 min", type: "MCQ + Coding + Psychometric", difficulty: "Elimination" },
    { name: "Round 3 — Conversational Assessment", questions: "~7 communication modules", time: "~30 min", type: "AI speaking & listening", difficulty: "Elimination" },
    { name: "Round 4 — Technical Interview", questions: "Varies", time: "15–30 min", type: "Interview", difficulty: "Elimination" },
    { name: "Round 5 — HR Interview", questions: "Varies", time: "Varies", type: "Interview", difficulty: "Elimination" },
  ],
  syllabusSections: [
    {
      section: "1. Round 1 — Section-wise Distribution (36 MCQs + essay / 60 min)",
      groups: [
        { title: "Logical Ability (12 Qs, 15 min)", items: ["Number & alphabet series", "Coding-decoding", "Analogy & classification", "Blood relations", "Direction sense", "Seating arrangement", "Syllogisms", "Data sufficiency"] },
        { title: "Quantitative Ability (12 Qs, 15 min)", items: ["Percentages, profit & loss", "SI/CI", "Time & work, pipes & cisterns", "Time, speed & distance", "Probability", "Permutation & combination"] },
        { title: "English / Verbal Ability (12 Qs, 15 min)", items: ["Reading comprehension", "Sentence correction", "Error spotting", "Fill in the blanks", "Para jumbles", "Synonyms & antonyms"] },
        { title: "Essay / Story Writing (1 task, 15 min)", items: ["Structured 3–4 paragraph essay", "Topics on AI, WFH, education, privacy, teamwork", "Introduction → argument → example → conclusion"] },
      ],
    },
    {
      section: "2. Round 2 — Technical, Coding & Psychometric",
      groups: [
        { title: "Technical MCQs", items: ["Programming fundamentals", "DSA basics", "DBMS, OS, computer networks"] },
        { title: "Coding (usually 2 problems)", items: ["One easy problem", "One medium problem", "Arrays and strings", "Hidden test cases must pass"] },
        { title: "Pseudocode / Automata Fix", items: ["Trace incorrect logic", "Debug and fix faulty code", "Identify logical errors"] },
        { title: "Psychometric test", items: ["Work style and attitude", "Situational judgment", "Consistency across answers"] },
      ],
    },
    {
      section: "3. Round 3 — Conversational Assessment (~7 modules, 30 min)",
      groups: [
        { title: "Modules", items: ["Listening comprehension", "Sentence repetition", "Sentence formation", "Spoken responses", "Grammar-based audio questions", "Pronunciation & fluency", "Accent recognition", "Situational communication"] },
      ],
    },
    {
      section: "4. Core CS Subjects",
      groups: [
        { title: "Data Structures & Algorithms", items: ["Arrays, strings, linked lists", "Stacks, queues, hashing", "Trees, BSTs, heaps, graphs", "Sorting & searching", "Recursion, greedy, DP", "BFS and DFS"] },
        { title: "OOP", items: ["Class & object", "Encapsulation & abstraction", "Inheritance & polymorphism", "Constructor/destructor", "Overloading vs overriding", "Virtual functions, access modifiers", "Abstract classes & interfaces"] },
        { title: "DBMS & SQL", items: ["Primary/foreign/candidate keys", "Functional dependency & normalisation", "Joins, aggregate functions", "GROUP BY / HAVING", "Subqueries, indexing", "Transactions, ACID, serialisability", "Deadlock, views"] },
        { title: "Operating Systems", items: ["Process vs thread, context switching", "CPU scheduling", "Synchronisation, mutex & semaphore", "Deadlock", "Paging, segmentation, virtual memory", "User mode vs kernel mode"] },
        { title: "Computer Networks", items: ["OSI & TCP/IP model", "TCP vs UDP", "IP addressing, DNS, DHCP, ARP", "HTTP/HTTPS", "Routing, three-way handshake", "Congestion control, basic security"] },
      ],
    },
    {
      section: "5. Supercoder Pathway",
      groups: [
        { title: "Requirements for higher-paying track", items: ["Stronger DSA under time pressure", "Medium-level array and string problems", "Hashing, recursion", "Linked lists, trees", "Dynamic programming basics", "Debugging and optimisation"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Coding — both problems", detail: "Recent ASE interview experiences report one easy and one medium coding problem covering arrays and strings, with hidden test cases that must pass." },
    { topic: "Pseudocode / Automata Fix", detail: "Trace or debug faulty code — loops, conditionals and off-by-one errors are common." },
    { topic: "Output prediction pitfalls", detail: "Pre/post increment, integer division truncation, operator precedence (&& over ||), array indexing from zero." },
    { topic: "DSA recognition patterns", detail: "Kadane's algorithm, sliding window, two pointers, BFS/DFS, DP for coin change, topological sort for dependencies." },
    { topic: "DBMS normalisation & joins", detail: "Second Normal Form, foreign keys, INNER/LEFT joins asked repeatedly in technical MCQs and interviews." },
    { topic: "Psychometric consistency", detail: "Answer consistently around reliability, teamwork, ownership and adaptability — avoid extreme answers." },
    { topic: "Conversational assessment", detail: "Clear pronunciation, complete sentences, and continuing past small mistakes instead of restarting." },
    { topic: "Project + HR readiness", detail: "Every interview funnels into project explanation, relocation/shift willingness and 'Why Tech Mahindra?'." },
  ],
  resources: [
    {
      group: "Aptitude & Reasoning",
      links: [
        { label: "IndiaBIX Aptitude (free)", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta Tech Mahindra dashboard", url: "https://prepinsta.com/tech-mahindra/" },
      ],
    },
    {
      group: "Technical MCQs",
      links: [
        { label: "GFG Computer Networks Tutorials", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
        { label: "GFG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { label: "GFG DBMS", url: "https://www.geeksforgeeks.org/dbms/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode (filter easy–medium)", url: "https://leetcode.com/problemset/all/?difficulty=EASY" },
        { label: "GFG Tech Mahindra coding questions", url: "https://www.geeksforgeeks.org/tech-mahindra-interview-experience/" },
        { label: "HackerRank problem solving", url: "https://www.hackerrank.com/domains/algorithms" },
      ],
    },
    {
      group: "Communication assessment",
      links: [
        { label: "Duolingo English Test practice", url: "https://englishtest.duolingo.com/practice" },
        { label: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
      ],
    },
    {
      group: "Interview experiences",
      links: [
        { label: "GFG Tech Mahindra interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/tech-mahindra/" },
        { label: "LinkedIn — search 'Tech Mahindra ASE interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=tech%20mahindra%20ase%20interview%20experience" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy — ASE Round 2 level (8)",
      items: [
        "Second-largest distinct element (handle duplicates and negatives)",
        "First non-repeating character in a string",
        "Reverse a string / number",
        "Check palindrome",
        "Check prime",
        "Armstrong number check",
        "Factorial and Fibonacci",
        "GCD and LCM",
      ],
    },
    {
      group: "Medium — Supercoder level (8)",
      items: [
        "Maximum subarray sum (Kadane's algorithm)",
        "Balanced brackets using a stack",
        "Count triangles from an array (sort + two pointers)",
        "Longest substring without repeating characters",
        "Number of islands (DFS/BFS on grid)",
        "Minimum coins (dynamic programming)",
        "Two-sum with hashing",
        "Array rotation by k",
      ],
    },
    {
      group: "DSA recognition sheet (10)",
      items: [
        "Pair with target sum → hashing or two pointers",
        "Maximum contiguous sum → Kadane's algorithm",
        "Longest substring condition → sliding window",
        "Sorted search → binary search",
        "Balanced symbols → stack",
        "Shortest unweighted path → BFS",
        "Connected components → DFS/BFS",
        "Dependencies → topological sort",
        "Select or reject → dynamic programming",
        "Minimum possible maximum → binary search on answer",
      ],
    },
    {
      group: "Fundamentals to code from memory (6)",
      items: [
        "Bubble, selection and insertion sort",
        "Binary search (iterative and recursive)",
        "Prime check in O(√n)",
        "Sum of digits and digit reversal",
        "Count vowels and consonants",
        "Matrix transpose",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Aptitude PYQs",
      items: [
        "A train 180 m long crosses a pole in 9 seconds. Find its speed. → 20 m/s = 72 km/h",
        "An item is marked 40% above cost and sold at a 10% discount. Find the profit %. → 26%",
        "A and B finish a work in 12 and 18 days respectively. Find their combined time. → 7.2 days",
        "Find the next number: 3, 8, 15, 24, 35, ? → 48",
        "If TECH is coded as UFDI, how is JAVA coded? → KBWB",
      ],
    },
    {
      group: "Technical MCQs",
      items: [
        "Which data structure follows LIFO? → Stack",
        "Which traversal of a BST gives sorted order? → Inorder traversal",
        "Which normal form removes partial dependency? → Second Normal Form",
        "Which protocol is connection-oriented? → TCP",
        "Average complexity of lookup in an unordered_map? → O(1)",
      ],
    },
    {
      group: "Output prediction",
      items: [
        "int x = 5; cout << x / 2 + x % 2; → Output: 3",
        "for (int i = 1; i <= n; i *= 2) cout << i; → Complexity: O(log n)",
        "What is the purpose of a foreign key? → Establishes a relationship with a key in another table",
      ],
    },
    {
      group: "Verbal & logic",
      items: [
        "Statements: All developers are programmers. Some programmers are gamers. Can we conclude some developers are gamers? → No, it does not necessarily follow",
        "Choose the correct sentence: 'Neither of the answers is correct' is grammatically correct",
        "Arrange: requirements, coding, testing, design, deployment → Requirements → design → coding → testing → deployment",
      ],
    },
    {
      group: "HR questions",
      items: [
        "Tell me about yourself",
        "Why Tech Mahindra? Why should we hire you?",
        "Are you willing to relocate and work shifts?",
        "Explain your strengths and weaknesses",
        "Explain a difficult situation you handled",
        "Are you comfortable working on support or maintenance projects?",
        "Are you willing to sign training or service-related documents?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Basics & aggregation",
      queries: [
        { label: "Filter and sort", sql: "SELECT name, department\nFROM employees\nWHERE salary > 50000\nORDER BY salary DESC;" },
        { label: "Aggregates", sql: "SELECT COUNT(*) AS total,\n       AVG(salary) AS avg_salary,\n       MAX(salary) AS max_salary\nFROM employees;" },
        { label: "GROUP BY with HAVING", sql: "SELECT department, AVG(salary) AS avg_salary\nFROM employees\nGROUP BY department\nHAVING MAX(salary) > 60000;" },
      ],
    },
    {
      category: "Joins",
      queries: [
        { label: "INNER JOIN", sql: "SELECT e.name, d.department_name\nFROM employees e\nINNER JOIN departments d\n  ON e.dept_id = d.dept_id;" },
        { label: "LEFT JOIN", sql: "SELECT e.name, d.department_name\nFROM employees e\nLEFT JOIN departments d\n  ON e.dept_id = d.dept_id;" },
      ],
    },
    {
      category: "Subqueries",
      queries: [
        { label: "Second-highest salary", sql: "SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);" },
        { label: "Employees above the overall average", sql: "SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "Which normal form removes partial dependency?", a: "Second Normal Form (2NF) — it removes partial dependency of non-key attributes on part of a composite key." },
    { q: "What is the purpose of a foreign key?", a: "It establishes a relationship with a key (usually the primary key) in another table." },
    { q: "WHERE vs HAVING?", a: "WHERE filters rows before grouping; HAVING filters groups after GROUP BY and can use aggregates." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
    { q: "What is a deadlock?", a: "A state in which processes wait indefinitely for resources held by one another." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process, so context switching between threads is cheaper." },
    { q: "What is indexing used for?", a: "Speeding up data retrieval by creating a lookup structure, at the cost of extra storage and slower writes." },
    { q: "What is serialisability?", a: "A property ensuring that the outcome of concurrently executed transactions is equivalent to some serial execution order." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Keep fields private and expose controlled accessors, e.g. a Bank class with a private balance and deposit()/getBalance()." },
    { term: "Abstraction", detail: "Hide implementation details behind interfaces or abstract classes and expose only what matters." },
    { term: "Inheritance", detail: "Derive a Child class from a Parent class to reuse and extend behaviour." },
    { term: "Polymorphism", detail: "Compile-time overloading versus runtime overriding (virtual functions in C++)." },
    { term: "Constructor & destructor", detail: "Constructor initialises an object's state; destructor releases resources when the object goes out of scope." },
    { term: "Overloading vs overriding", detail: "Overloading changes the parameter list of a same-named method; overriding redefines a parent method in a subclass with the same signature." },
    { term: "Virtual functions", detail: "Enable runtime dispatch in C++; mark overrides with the override keyword." },
    { term: "Abstract classes vs interfaces", detail: "Abstract classes can have partial implementation; interfaces declare only method signatures for classes to implement." },
  ],
  oopSnippets: [
    {
      title: "1. Second-largest distinct element (C++)",
      language: "cpp",
      code: "int secondLargest(int arr[], int n) {\n    if (n < 2) return -1;\n    int first = INT_MIN, second = INT_MIN;\n    for (int i = 0; i < n; i++) {\n        if (arr[i] > first) { second = first; first = arr[i]; }\n        else if (arr[i] > second && arr[i] != first) second = arr[i];\n    }\n    return second == INT_MIN ? -1 : second;\n}",
    },
    {
      title: "2. First non-repeating character (C++)",
      language: "cpp",
      code: "char firstNonRepeating(string s) {\n    unordered_map<char, int> freq;\n    for (char c : s) freq[c]++;\n    for (char c : s) if (freq[c] == 1) return c;\n    return '\\0';\n}",
    },
    {
      title: "3. Maximum subarray sum — Kadane's algorithm (C++)",
      language: "cpp",
      code: "long long maxSubArraySum(vector<int>& a) {\n    long long current = a[0], best = a[0];\n    for (size_t i = 1; i < a.size(); i++) {\n        current = max((long long)a[i], current + a[i]);\n        best = max(best, current);\n    }\n    return best;\n}",
    },
    {
      title: "4. Balanced brackets using a stack (C++)",
      language: "cpp",
      code: "bool isBalanced(string s) {\n    stack<char> st;\n    for (char c : s) {\n        if (c == '(' || c == '{' || c == '[') st.push(c);\n        else {\n            if (st.empty()) return false;\n            char top = st.top(); st.pop();\n            if ((c == ')' && top != '(') || (c == '}' && top != '{') || (c == ']' && top != '[')) return false;\n        }\n    }\n    return st.empty();\n}",
    },
    {
      title: "5. Minimum coins — dynamic programming (C++)",
      language: "cpp",
      code: "int minCoins(vector<int>& coins, int x) {\n    vector<int> dp(x + 1, INT_MAX);\n    dp[0] = 0;\n    for (int i = 1; i <= x; i++)\n        for (int c : coins)\n            if (c <= i && dp[i - c] != INT_MAX)\n                dp[i] = min(dp[i], dp[i - c] + 1);\n    return dp[x] == INT_MAX ? -1 : dp[x];\n}",
    },
    {
      title: "6. Number of islands — BFS/DFS (C++)",
      language: "cpp",
      code: "void dfs(vector<vector<int>>& grid, int i, int j) {\n    if (i < 0 || j < 0 || i >= (int)grid.size() || j >= (int)grid[0].size() || grid[i][j] == 0) return;\n    grid[i][j] = 0;\n    dfs(grid, i + 1, j); dfs(grid, i - 1, j);\n    dfs(grid, i, j + 1); dfs(grid, i, j - 1);\n}\n\nint numIslands(vector<vector<int>>& grid) {\n    int count = 0;\n    for (int i = 0; i < (int)grid.size(); i++)\n        for (int j = 0; j < (int)grid[0].size(); j++)\n            if (grid[i][j] == 1) { count++; dfs(grid, i, j); }\n    return count;\n}",
    },
    {
      title: "7. Prime, GCD and Armstrong (Python)",
      language: "cpp",
      code: "def is_prime(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i += 1\n    return True\n\ndef gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\ndef is_armstrong(n):\n    original, total = n, 0\n    while n > 0:\n        d = n % 10\n        total += d ** 3\n        n //= 10\n    return total == original",
    },
    {
      title: "8. OOP — encapsulation and inheritance (Python)",
      language: "cpp",
      code: "class Animal:\n    def sound(self):\n        print('Some sound')\n\nclass Dog(Animal):\n    def sound(self):\n        print('Bark')\n\nclass Bank:\n    def __init__(self):\n        self.__balance = 0        # private\n\n    def deposit(self, amount):\n        self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance",
    },
  ],
  osBasics: [
    {
      title: "Operating Systems",
      points: [
        "Process versus thread and the cost of context switching.",
        "CPU scheduling: FCFS, SJF, SRTF, Round Robin, Priority.",
        "Synchronisation with mutex versus semaphore; race conditions.",
        "Deadlock and its necessary conditions.",
        "Paging, segmentation, virtual memory and page replacement.",
        "User mode versus kernel mode.",
      ],
    },
    {
      title: "Computer Networks",
      points: [
        "OSI model: Physical, Data Link, Network, Transport, Session, Presentation, Application.",
        "TCP (connection-oriented, reliable) versus UDP (connectionless, fast).",
        "IP addressing, DNS, DHCP and ARP.",
        "HTTP/HTTPS, routing and the three-way handshake.",
        "Congestion control and basic network security.",
      ],
    },
    {
      title: "Psychometric strategy",
      points: [
        "Designed to check consistency and workplace behaviour, not technical knowledge.",
        "Answer consistently around reliability, teamwork, ownership, willingness to learn, adaptability and calmness under pressure.",
        "Avoid extreme answers on every question.",
        "Do not present yourself as someone who refuses feedback or avoids responsibility.",
      ],
    },
    {
      title: "Conversational assessment strategy",
      points: [
        "Use a quiet room and a reliable microphone.",
        "Speak at a moderate speed without imitating an accent.",
        "Pronounce word endings clearly and listen completely before answering.",
        "Use short, grammatically complete sentences.",
        "If you make a small mistake, continue instead of restarting repeatedly.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "Aptitude Foundation",
      daily: ["Percentages, ratios, averages", "Basic grammar revision", "Basic C++ syntax practice"],
      goal: "Build fluency in percentages, ratios, averages, grammar basics and simple C++ programs.",
    },
    {
      week: "Week 2",
      title: "Aptitude & Reasoning Depth",
      daily: ["Profit-loss, time-work, speed-distance", "Number & letter series", "Coding-decoding drills"],
      goal: "Master profit-loss, time-work, speed-distance formulas and series/coding-decoding patterns.",
    },
    {
      week: "Week 3",
      title: "Reasoning + Verbal + Programming Basics",
      daily: ["Seating arrangements & puzzles", "Reading comprehension practice", "Arrays and strings coding"],
      goal: "Comfortably solve arrangement puzzles, RC passages and basic array/string problems.",
    },
    {
      week: "Week 4",
      title: "Core CS Subjects",
      daily: ["OOP concepts with examples", "DBMS normalisation and SQL", "OS and networking basics", "Sorting and searching implementations"],
      goal: "Be interview-ready on OOP, DBMS, OS, networks and be able to code sorting/searching from memory.",
    },
    {
      week: "Week 5",
      title: "DSA & Coding",
      daily: ["Linked lists, stacks, queues", "Recursion problems", "Trees and graphs", "2 coding problems daily"],
      goal: "Solve 30+ coding problems including one easy and one medium daily, matching the Round 2 format.",
    },
    {
      week: "Week 6",
      title: "Full Mocks + Communication + Interviews",
      daily: ["Full 60-minute Round 1 mock", "Essay writing practice", "Psychometric practice", "Mock technical + HR interview"],
      goal: "Complete at least two full-length mocks and two mock interviews with recorded feedback.",
    },
  ],
  examDayStrategy: [
    { section: "Logical Ability (12 Qs)", target: "15 min — solve series and coding-decoding first." },
    { section: "Quantitative Ability (12 Qs)", target: "15 min — bank easy percentage and SI/CI questions first." },
    { section: "English / Verbal (12 Qs)", target: "15 min — read questions before the passage to save time." },
    { section: "Essay / Story Writing", target: "15 min — 2 min plan, 9 min write, 2 min proofread, 2 min buffer." },
    { section: "Technical MCQs + Coding (Round 2)", target: "~90 min — read both coding problems first, solve the easier one fully before moving on." },
    { section: "Conversational Assessment", target: "30 min — speak clearly, complete every module, do not restart on small mistakes." },
  ],
  codingTimeSplit: [
    "Read both problems — ~3 min",
    "Solve the easier problem first — ~35 min",
    "Second (medium) problem — ~40 min",
    "Edge cases and hidden test-case checks — ~10 min",
    "Both problems passing hidden test cases is the key filter for this round",
  ],
  interviewProcess: [
    {
      title: "Technical Interview — ASE",
      points: [
        "Explain your project: your role, tech stack and one hard problem you solved.",
        "Programming language on your resume — write and trace small snippets.",
        "OOP: inheritance, polymorphism, encapsulation with real examples.",
        "DBMS and SQL: joins, GROUP BY, normalisation basics.",
        "OS and networks: process vs thread, TCP vs UDP, deadlock.",
        "Basic DSA: arrays, strings, sorting, searching, and a simple whiteboard problem.",
      ],
    },
    {
      title: "HR Interview",
      points: [
        "Tell me about yourself; why Tech Mahindra?",
        "Why should we hire you?",
        "Strengths and weaknesses.",
        "Willingness to relocate and work shifts.",
        "Comfort with support or maintenance projects.",
        "Willingness to sign training or service-related bonds.",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full Round 1", details: ["36 MCQs + essay in exactly 60 minutes", "Score at least 70% and complete the essay in full"] },
    { title: "Mock 2 — Technical + Coding Sprint", details: ["Technical MCQs plus 2 coding problems in 90 minutes", "Test both solutions against hidden-style edge cases"] },
    { title: "Mock 3 — Pseudocode / Debugging Drill", details: ["20 debugging/output-tracing problems in 30 minutes", "Log every mistake in an error notebook"] },
    { title: "Mock 4 — Conversational Simulation", details: ["7 modules recorded and self-reviewed", "Check pronunciation, fluency and completeness of sentences"] },
    { title: "Mock 5 — Interview Simulation", details: ["15–20 min technical + project deep dive", "10 min HR covering shifts, relocation and motivation"] },
  ],
  finalChecklist: [
    "Must-do: percentages, SI/CI, time-work, speed-distance formulas memorised",
    "Must-do: 20+ output-prediction and debugging problems solved under time",
    "Must-do: both coding problems (easy + medium) practised daily with edge cases",
    "Must-do: OOP pillars, DBMS normalisation, OS scheduling and TCP/UDP ready for interview",
    "Must-do: essay writing practised with a 15-minute structure",
    "Should-do: psychometric consistency practice — reliability, teamwork, adaptability",
    "Should-do: conversational assessment practice — read aloud daily for fluency",
    "Documents: consistent name across records, offer letters/certificates ready if declaring internships",
  ],
  faqs: [
    {
      q: "What is the Tech Mahindra ASE exam pattern in 2026?",
      a: "A five-round process: Round 1 aptitude and written communication (36 MCQs + essay in 60 minutes), Round 2 technical MCQs plus 2 coding problems and pseudocode/debugging with a psychometric test (~90 minutes), Round 3 conversational assessment (~30 minutes, 7 modules), Round 4 technical interview and Round 5 HR interview.",
    },
    {
      q: "How many coding problems are asked and how hard are they?",
      a: "Typically 2 problems — one easy and one medium — covering basic programming, arrays and strings. Both must pass hidden test cases, so testing edge cases matters more than speed alone.",
    },
    {
      q: "What is the Supercoder pathway?",
      a: "Top performers in the regular ASE rounds may be invited to a separate Supercoder assessment (excluding HR) that tests stronger DSA — hashing, recursion, linked lists, trees and basic dynamic programming — for a higher package around ₹5.5 LPA.",
    },
    {
      q: "Is the psychometric test scored for elimination?",
      a: "It checks consistency in workplace behaviour rather than technical knowledge. Answer consistently around reliability, teamwork and adaptability, and avoid picking extreme options on every question.",
    },
    {
      q: "What should I focus on for the conversational assessment?",
      a: "Use a quiet room, speak at a moderate pace without imitating an accent, pronounce word endings clearly, and continue instead of restarting if you make a small mistake.",
    },
    {
      q: "Which topics matter most for the technical interview?",
      a: "Your final-year project, the programming language on your resume, OOP concepts, DBMS/SQL basics, OS and networking fundamentals (process vs thread, TCP vs UDP, deadlock), and basic DSA on the whiteboard.",
    },
  ],
};
