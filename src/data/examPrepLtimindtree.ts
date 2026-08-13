import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * LTIMindtree (Graduate Engineer Trainee / GET) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/ltimindtree
 */
export const ltimindtree: ExamPrepCompany = {
  slug: "ltimindtree",
  name: "LTIMindtree",
  domain: "ltimindtree.com",
  brandColor: "#F26522",
  category: "IT Services",
  role: "Graduate Engineer Trainee (GET)",
  examMode: "AMCAT-based online assessment (Aptitude, English, Programming MCQs, Computer Science, Spoken English) + Interviews",
  totalSummary:
    "Approximately 111 questions across 6–7 sections in ~110–130 minutes, covering English comprehension, logical ability, basic analytical ability, quantitative ability, computer programming (25 Qs), computer science (20 Qs) and spoken English",
  seoTitle: "LTIMindtree GET Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete LTIMindtree GET 2026 guide: AMCAT-based online assessment pattern, 6–7 section breakdown, full syllabus, PYQs, formulas, coding templates, DSA recognition sheet and a 6-week prep plan.",
  h1: "LTIMindtree GET — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "LTIMindtree's Graduate Engineer Trainee (GET) hiring uses a broad AMCAT-based online assessment spanning aptitude, English comprehension, a large Computer Programming MCQ section, core computer science and a spoken-English module, followed by a technical interview and an HR/managerial interview. Because public patterns vary between 110, 120 and 130 minutes with six or seven sections, always confirm the exact structure from your official assessment invitation. This guide covers the full syllabus, previous-year-style questions, formulas, coding templates and a week-by-week plan.",
  examStructure: [
    { name: "English Comprehension", questions: "12", time: "15 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "Logical Ability", questions: "12", time: "15 min", type: "MCQ", difficulty: "Medium" },
    { name: "Basic Analytical Ability", questions: "10", time: "10 min", type: "MCQ", difficulty: "Medium" },
    { name: "Quantitative Ability", questions: "12", time: "15 min", type: "MCQ", difficulty: "Medium" },
    { name: "Computer Programming", questions: "25", time: "35 min", type: "MCQ", difficulty: "Medium–Hard" },
    { name: "Computer Science", questions: "20", time: "20 min", type: "MCQ", difficulty: "Medium" },
    { name: "Spoken English", questions: "~20 / multiple modules", time: "20 min", type: "AI speaking & listening", difficulty: "Elimination" },
  ],
  syllabusSections: [
    {
      section: "1. Round 1 — Online Assessment (~111 Qs / ~130 min, AMCAT-based)",
      groups: [
        { title: "English Comprehension (12 Qs)", items: ["Reading comprehension", "Main idea, tone and inference", "Vocabulary in context", "Sentence completion", "Para jumbles", "Error spotting"] },
        { title: "Logical Ability (12 Qs)", items: ["Number & letter series", "Coding-decoding", "Analogy & classification", "Blood relations", "Direction sense", "Seating arrangement", "Syllogisms", "Data sufficiency"] },
        { title: "Basic Analytical Ability (10 Qs)", items: ["Data interpretation with tables/charts", "Caselets", "Constraint-based arrangements", "Scheduling & selection", "Set-based problems", "Missing-data questions"] },
        { title: "Quantitative Ability (12 Qs)", items: ["Number system, HCF & LCM", "Percentages, profit/loss/discount", "SI/CI", "Time & work, pipes & cisterns", "Time, speed & distance", "Probability & permutation-combination"] },
        { title: "Computer Programming (25 Qs, 35 min)", items: ["Variables, operators, conditionals, loops", "Functions, arrays, strings", "Pointers, recursion", "Sorting, searching, complexity", "Output prediction", "C, C++, Java, Python fundamentals"] },
        { title: "Computer Science (20 Qs, 20 min)", items: ["Data structures & algorithms", "OOP", "DBMS", "Operating systems", "Computer networks"] },
        { title: "Spoken English (20 min)", items: ["Read aloud", "Listen and repeat", "Sentence arrangement", "Grammar & vocabulary", "Listening comprehension", "Speaking response"] },
      ],
    },
    {
      section: "2. Recruitment Process",
      groups: [
        {
          title: "Stages",
          items: [
            "Application and eligibility screening",
            "Pre-placement talk or company briefing",
            "Online assessment",
            "Spoken-English or communication assessment",
            "Technical interview",
            "HR or managerial interview",
            "Document verification and joining formalities",
          ],
        },
      ],
    },
    {
      section: "3. Computer Programming — Output Prediction Areas",
      groups: [
        { title: "Common traps", items: ["Pre-increment vs post-increment", "Integer division and modulus", "Nested loops and scope of variables", "Function calls and recursion", "Array indexing", "Operator precedence", "Pass-by-value vs pass-by-reference", "Static variables", "Pointer arithmetic"] },
      ],
    },
    {
      section: "4. Computer Science Core Subjects",
      groups: [
        { title: "Data Structures & Algorithms", items: ["Arrays, strings, linked lists", "Stacks, queues, hash tables", "Trees, BSTs, heaps, graphs", "Searching, sorting, recursion", "Greedy algorithms, dynamic programming", "BFS and DFS", "Time and space complexity"] },
        { title: "OOP", items: ["Class & object", "Encapsulation & abstraction", "Inheritance & polymorphism", "Constructors/destructors", "Function overloading & overriding", "Virtual functions", "Access modifiers, static members", "Abstract classes & interfaces"] },
        { title: "DBMS", items: ["Keys, functional dependency", "Normalisation", "SQL joins, aggregate functions", "GROUP BY / HAVING", "Subqueries, indexing", "Transactions, ACID, serialisability", "Deadlocks, views, stored procedures"] },
        { title: "Operating Systems", items: ["Process & thread, context switching", "Scheduling algorithms", "Synchronisation, mutexes & semaphores", "Deadlock", "Paging, segmentation, virtual memory", "Page replacement, file systems", "User mode vs kernel mode"] },
        { title: "Computer Networks", items: ["OSI & TCP/IP model", "TCP vs UDP", "IP addressing, DNS, DHCP, ARP", "HTTP/HTTPS, routing", "Three-way handshake", "Congestion control, basic network security"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Computer Programming output tracing", detail: "25 questions in 35 minutes — the single highest-value section; pre/post increment, integer division and nested loop tracing dominate." },
    { topic: "Computer Science fundamentals", detail: "20 questions covering DSA, OOP, DBMS, OS and networks together consume ~55 minutes with programming — the technical core of the exam." },
    { topic: "Quantitative core", detail: "Percentages, time-work, speed-distance and permutation-combination repeat across drives." },
    { topic: "Basic analytical ability", detail: "Puzzle-oriented data interpretation, caselets and constraint-based arrangements distinct from ordinary logical reasoning." },
    { topic: "DSA recognition patterns", detail: "Hashing/two pointers, Kadane's algorithm, sliding window, binary search, BFS/DFS, topological sort and DP show up as MCQ wording cues." },
    { topic: "DBMS joins & normalisation", detail: "INNER JOIN behaviour and Second Normal Form are asked repeatedly in both MCQs and interviews." },
    { topic: "Spoken English", detail: "Can eliminate technically strong candidates; fluency, pronunciation and complete sentences matter." },
    { topic: "Project + language depth", detail: "Interviewers focus on your project architecture, individual contribution and the one language you claim to know best." },
  ],
  resources: [
    {
      group: "Aptitude & Reasoning",
      links: [
        { label: "IndiaBIX Aptitude (free)", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta LTIMindtree dashboard", url: "https://prepinsta.com/ltimindtree/" },
      ],
    },
    {
      group: "Computer Programming & CS",
      links: [
        { label: "GFG Data Structures & Algorithms", url: "https://www.geeksforgeeks.org/data-structures/" },
        { label: "GFG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { label: "GFG DBMS", url: "https://www.geeksforgeeks.org/dbms/" },
        { label: "GFG Computer Networks", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode (Easy–Medium)", url: "https://leetcode.com/problemset/all/?difficulty=EASY" },
        { label: "HackerRank problem solving", url: "https://www.hackerrank.com/domains/algorithms" },
        { label: "GFG LTIMindtree interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/" },
      ],
    },
    {
      group: "Spoken English",
      links: [
        { label: "Duolingo English Test practice", url: "https://englishtest.duolingo.com/practice" },
        { label: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
      ],
    },
    {
      group: "Interview experiences",
      links: [
        { label: "GFG LTIMindtree interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/ltimindtree/" },
        { label: "LinkedIn — search 'LTIMindtree GET interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=ltimindtree%20get%20interview%20experience" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy — must-solve (14)",
      items: [
        "Reverse a number",
        "Check palindrome",
        "Check prime",
        "Armstrong number",
        "Factorial and Fibonacci",
        "GCD and LCM",
        "Sum of digits",
        "Count vowels",
        "Find maximum and minimum",
        "Find second-largest distinct element",
        "Reverse a string",
        "Count character frequency",
        "Remove duplicate characters",
        "Rotate an array",
      ],
    },
    {
      group: "Medium — must-solve (14)",
      items: [
        "Two-sum",
        "Maximum subarray sum",
        "Longest substring without repetition",
        "Merge intervals",
        "Valid parentheses",
        "Binary search",
        "First and last occurrence in sorted array",
        "Linked-list reversal",
        "Cycle detection in a linked list",
        "Level-order tree traversal",
        "Number of islands",
        "Coin change",
        "Longest increasing subsequence",
        "Subarray sum equal to K",
      ],
    },
    {
      group: "DSA recognition sheet (10)",
      items: [
        "Pair with target sum → hashing or two pointers",
        "Maximum contiguous sum → Kadane's algorithm",
        "Longest substring condition → sliding window",
        "Search in sorted data → binary search",
        "Balanced symbols → stack",
        "Shortest unweighted path → BFS",
        "Connected components → DFS/BFS",
        "Dependencies → topological sort",
        "Choose or reject elements → dynamic programming",
        "Repeated range sum → prefix sum",
      ],
    },
    {
      group: "Core templates to memorise (4)",
      items: [
        "Frequency counting with a hash map",
        "Prefix sum array construction",
        "Maximum subarray (Kadane's) template",
        "BFS with a distance array",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "English PYQs",
      items: [
        "Choose the correct sentence: 'Neither of the candidates is ready' is correct",
        "Choose the closest meaning of 'prudent' → Wise and careful",
        "Arrange logically: Requirements analysed → code written → code tested → application deployed",
        "In a reading passage, the author gives an example mainly to → Support or explain the central argument",
      ],
    },
    {
      group: "Logical & analytical PYQs",
      items: [
        "Find the next number: 3, 8, 15, 24, 35, ? → 48",
        "A person walks 5 km north, turns right and walks 3 km, then turns right and walks 5 km. Where from start? → 3 km east",
        "If CODE is coded as DPEF, how is JAVA coded? → KBWB",
        "All developers are programmers. Some programmers are testers. Can we conclude some developers are testers? → No, it does not necessarily follow",
      ],
    },
    {
      group: "Quantitative PYQs",
      items: [
        "A train 180 m long crosses a pole in 9 seconds. Find its speed → 72 km/h",
        "An article is marked 30% above cost and sold at a 10% discount. Find the profit % → 17%",
        "A and B complete a job in 12 and 18 days. Find their combined time → 7.2 days",
        "Average of five numbers is 28; removing one number makes the average 25. Find the removed number → 40",
        "Distinct arrangements of the word LEVEL → 30",
        "Bag has 5 red and 3 blue balls; probability both drawn (without replacement) are red → 5/14",
      ],
    },
    {
      group: "Computer Programming PYQs",
      items: [
        "int x=3; for(i=1;i<=3;i++) x*=i; cout<<x; → Output: 18",
        "int a=5; cout<<a++<<' '<<++a; → Output: 5 7",
        "Nested loop for(i=0;i<n;i++) for(j=i;j<n;j++) cout<<i+j; complexity → O(n²)",
        "Which data structure is used to implement recursion? → Stack",
        "Which sorting algorithm has average complexity O(n log n)? → Merge sort or average-case quicksort",
      ],
    },
    {
      group: "Computer Science PYQs",
      items: [
        "Which normal form removes partial dependency? → Second Normal Form",
        "Which protocol is connection-oriented? → TCP",
        "Difference between a process and a thread? → A process has its own address space; threads share it",
        "What is a deadlock? → Processes waiting indefinitely for resources held by one another",
        "What is polymorphism? → Same interface exhibiting different behaviour depending on the object",
        "What does an SQL INNER JOIN return? → Rows with matching values in both tables",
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
        { label: "Employees above the overall average", sql: "SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What does an SQL INNER JOIN return?", a: "Only the rows that have matching values in both joined tables." },
    { q: "Which normal form removes partial dependency?", a: "Second Normal Form (2NF)." },
    { q: "What is a deadlock?", a: "A state in which two or more processes wait indefinitely for resources held by one another." },
    { q: "Process vs thread?", a: "A process has its own address space; threads within a process share its address space and resources." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable database transaction." },
    { q: "What is indexing?", a: "A structure that speeds up data retrieval at the cost of extra storage and slower writes." },
    { q: "What is a stored procedure?", a: "A precompiled set of SQL statements stored in the database and invoked by name, improving reuse and performance." },
    { q: "What is serialisability?", a: "A guarantee that concurrent transaction execution produces the same result as some serial order of those transactions." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Bundle data and methods together and restrict direct access to internal state." },
    { term: "Abstraction", detail: "Expose only essential features through interfaces or abstract classes." },
    { term: "Inheritance", detail: "Derive a subclass from a superclass to reuse and extend behaviour." },
    { term: "Polymorphism", detail: "The same interface or operation exhibits different behaviour depending on the object or context." },
    { term: "Constructors & destructors", detail: "Constructors initialise objects; destructors release resources when objects go out of scope." },
    { term: "Function overloading vs overriding", detail: "Overloading varies the parameter list within a class; overriding redefines a parent method with the same signature in a subclass." },
    { term: "Virtual functions", detail: "Enable dynamic dispatch at runtime; essential for achieving polymorphism in C++." },
    { term: "Abstract classes vs interfaces", detail: "Abstract classes may include partial implementation; interfaces declare only method signatures." },
  ],
  oopSnippets: [
    {
      title: "1. Frequency counting (C++)",
      language: "cpp",
      code: "unordered_map<char, int> freq;\nfor (char c : s) freq[c]++;",
    },
    {
      title: "2. Prefix sum (C++)",
      language: "cpp",
      code: "vector<long long> pref(n + 1);\nfor (int i = 0; i < n; i++)\n    pref[i + 1] = pref[i] + a[i];",
    },
    {
      title: "3. Maximum subarray — Kadane's algorithm (C++)",
      language: "cpp",
      code: "long long current = a[0], best = a[0];\nfor (int i = 1; i < n; i++) {\n    current = max(1LL * a[i], current + a[i]);\n    best = max(best, current);\n}",
    },
    {
      title: "4. BFS with distance array (C++)",
      language: "cpp",
      code: "queue<int> q;\nvector<int> dist(n, -1);\nq.push(source);\ndist[source] = 0;\nwhile (!q.empty()) {\n    int u = q.front();\n    q.pop();\n    for (int v : graph[u]) {\n        if (dist[v] == -1) {\n            dist[v] = dist[u] + 1;\n            q.push(v);\n        }\n    }\n}",
    },
    {
      title: "5. Two-sum with hashing (C++)",
      language: "cpp",
      code: "vector<int> twoSum(vector<int>& arr, int target) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < (int)arr.size(); i++) {\n        int complement = target - arr[i];\n        if (seen.count(complement)) return {seen[complement], i};\n        seen[arr[i]] = i;\n    }\n    return {};\n}",
    },
    {
      title: "6. Reverse a linked list (C++)",
      language: "cpp",
      code: "struct Node { int val; Node* next; };\n\nNode* reverseList(Node* head) {\n    Node* prev = nullptr;\n    while (head) {\n        Node* next = head->next;\n        head->next = prev;\n        prev = head;\n        head = next;\n    }\n    return prev;\n}",
    },
    {
      title: "7. Coin change — minimum coins (Python)",
      language: "cpp",
      code: "def min_coins(coins, amount):\n    dp = [float('inf')] * (amount + 1)\n    dp[0] = 0\n    for i in range(1, amount + 1):\n        for c in coins:\n            if c <= i:\n                dp[i] = min(dp[i], dp[i - c] + 1)\n    return dp[amount] if dp[amount] != float('inf') else -1",
    },
    {
      title: "8. OOP — encapsulation and polymorphism (Python)",
      language: "cpp",
      code: "class Shape:\n    def area(self):\n        raise NotImplementedError\n\nclass Circle(Shape):\n    def __init__(self, r):\n        self.__radius = r        # private\n\n    def area(self):\n        return 3.14159 * self.__radius ** 2\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.__side = side\n\n    def area(self):\n        return self.__side ** 2",
    },
  ],
  osBasics: [
    {
      title: "Operating Systems",
      points: [
        "Process versus thread, context switching costs.",
        "CPU scheduling algorithms.",
        "Synchronisation with mutexes and semaphores.",
        "Deadlock and its conditions.",
        "Paging, segmentation, virtual memory, page replacement.",
        "File systems and user mode versus kernel mode.",
      ],
    },
    {
      title: "Computer Networks",
      points: [
        "OSI model and TCP/IP model layers.",
        "TCP versus UDP.",
        "IP addressing, DNS, DHCP and ARP.",
        "HTTP/HTTPS, routing and the three-way handshake.",
        "Congestion control and basic network security.",
      ],
    },
    {
      title: "Basic Analytical Ability",
      points: [
        "More puzzle-oriented than ordinary reasoning — data interpretation with tables and charts.",
        "Caselets, constraint-based arrangements and scheduling problems.",
        "Selection, grouping and ranking questions.",
        "Pattern recognition and figure/visual analysis.",
        "Logical deduction and missing-data questions.",
      ],
    },
    {
      title: "Spoken English preparation",
      points: [
        "Read an English article aloud for 10 minutes daily and record your voice.",
        "Avoid speaking too quickly; use complete sentences.",
        "Practise describing a picture or situation for 45–60 seconds.",
        "Listen to English news or technical explanations regularly.",
        "Do not try to imitate a foreign accent.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "Aptitude & Verbal Foundation",
      daily: ["Percentages, ratios, averages", "Grammar and vocabulary revision", "10 RC passages"],
      goal: "Build fluency in percentages, ratios, averages and core grammar/vocabulary.",
    },
    {
      week: "Week 2",
      title: "Aptitude & Reasoning Depth",
      daily: ["Profit-loss, time-work, speed-distance", "Number/letter series drills", "Seating arrangements & syllogisms"],
      goal: "Master profit-loss, time-work, speed-distance and series/arrangement reasoning patterns.",
    },
    {
      week: "Week 3",
      title: "Programming Basics",
      daily: ["C/C++/Java/Python syntax revision", "Loop and conditional output tracing", "Arrays and strings coding"],
      goal: "Trace any loop or conditional confidently and solve basic array/string problems.",
    },
    {
      week: "Week 4",
      title: "Core CS Subjects",
      daily: ["OOP concepts with examples", "DBMS normalisation and SQL joins", "OS scheduling and deadlock", "Networking OSI/TCP-UDP revision"],
      goal: "Be interview-ready on OOP, DBMS, OS and networks with 20 MCQs solved daily.",
    },
    {
      week: "Week 5",
      title: "DSA, Coding & Communication",
      daily: ["2 coding problems (1 easy + 1 medium)", "Output tracing practice", "10 minutes spoken English practice"],
      goal: "Solve 30+ coding problems total and complete daily spoken-English practice.",
    },
    {
      week: "Week 6",
      title: "Full Mocks & Interview Prep",
      daily: ["Full 120–130 minute timed mock", "Mock technical interview on project + one language", "Mock HR interview"],
      goal: "Complete at least four full-length timed mocks and two mock interviews.",
    },
  ],
  examDayStrategy: [
    { section: "English Comprehension (12 Qs)", target: "15 min — read questions before the passage." },
    { section: "Logical Ability (12 Qs)", target: "15 min — solve series and coding-decoding first." },
    { section: "Basic Analytical Ability (10 Qs)", target: "10 min — skip lengthy caselets on the first pass." },
    { section: "Quantitative Ability (12 Qs)", target: "15 min — bank direct percentage/SI-CI questions first." },
    { section: "Computer Programming (25 Qs)", target: "35 min — prioritise output-prediction questions, they are fast points." },
    { section: "Computer Science (20 Qs)", target: "20 min — answer DBMS/OS/networking definition questions immediately." },
    { section: "Spoken English", target: "20 min — speak clearly, complete every module without restarting." },
  ],
  codingTimeSplit: [
    "Read the problem statement fully — ~2 min",
    "Plan the approach using the DSA recognition sheet — ~5 min",
    "Implement the solution — ~15–20 min",
    "Test with edge cases (empty input, single element, duplicates) — ~5 min",
    "If a separate coding round exists, prioritise correctness over optimisation first",
  ],
  interviewProcess: [
    {
      title: "Technical Interview",
      points: [
        "Explain your project architecture and your individual contribution.",
        "Which programming language do you prefer, and why — be ready to write code in it.",
        "Difference between overloading and overriding; explain inheritance and polymorphism.",
        "Reverse a linked list; find the first non-repeating character.",
        "Explain indexing in DBMS; write a query using JOIN and GROUP BY.",
        "What are ACID properties; difference between process and thread; explain deadlock.",
        "TCP versus UDP; what happens when a URL is entered in a browser.",
      ],
    },
    {
      title: "HR / Managerial Interview",
      points: [
        "Tell me about yourself; why LTIMindtree?",
        "Are you willing to relocate?",
        "What are your strengths and weaknesses?",
        "How do you handle conflicting priorities in a team?",
        "Where do you see yourself in the next few years?",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full Online Assessment", details: ["~111 MCQs across 6–7 sections in 110–130 minutes", "Target strong accuracy on Computer Programming and Computer Science first"] },
    { title: "Mock 2 — Programming MCQ Sprint", details: ["25 output-prediction/programming MCQs in 35 minutes", "Log every incorrect trace in an error notebook"] },
    { title: "Mock 3 — Computer Science Sprint", details: ["20 DSA/OOP/DBMS/OS/networking MCQs in 20 minutes", "Review any topic scoring below 70%"] },
    { title: "Mock 4 — Coding Practice Set", details: ["4 problems (2 easy, 2 medium) with a 60-minute timer", "Test against edge cases before submitting"] },
    { title: "Mock 5 — Spoken English + Interview Simulation", details: ["20-minute spoken English module recorded and reviewed", "Mock technical + HR interview covering project and language depth"] },
  ],
  finalChecklist: [
    "Must-do: percentages, SI/CI, time-work, speed-distance formulas memorised",
    "Must-do: 25+ programming output-prediction questions solved correctly under time",
    "Must-do: OOP pillars, DBMS normalisation, OS scheduling and TCP/UDP concepts revised",
    "Must-do: DSA recognition sheet — hashing, Kadane's, sliding window, BFS/DFS, DP — internalised",
    "Must-do: daily spoken-English practice for fluency and pronunciation",
    "Should-do: basic analytical ability puzzles and caselets practised separately from logical reasoning",
    "Should-do: project architecture and individual contribution story prepared for the interview",
    "Confirm: exact section count, timing and navigation rules from the official assessment invitation before the exam",
  ],
  faqs: [
    {
      q: "What is the LTIMindtree GET exam pattern in 2026?",
      a: "An AMCAT-based online assessment with approximately 111 questions across six or seven sections — English Comprehension, Logical Ability, Basic Analytical Ability, Quantitative Ability, Computer Programming (25 Qs), Computer Science (20 Qs) and Spoken English — typically taking 110–130 minutes, followed by a technical interview and an HR/managerial interview.",
    },
    {
      q: "Is there a separate coding round at LTIMindtree?",
      a: "Not always. LTIMindtree frequently tests programming through the large Computer Programming MCQ section, but some hiring drives add a separate coding test or coding-based interview, so prepare hands-on coding regardless.",
    },
    {
      q: "Which section carries the most weight?",
      a: "Computer Programming (25 questions, 35 minutes) and Computer Science (20 questions, 20 minutes) together consume about 55 minutes and form the technical core of the assessment.",
    },
    {
      q: "Why does Spoken English matter if it's not a coding section?",
      a: "It can eliminate otherwise technically strong candidates. Fluency, pronunciation and complete sentence responses are assessed and are treated as an important filter.",
    },
    {
      q: "How many minutes should the whole assessment take?",
      a: "Public patterns report between approximately 110 and 130 minutes across six or seven sections; treat any range as a planning guide and follow your official assessment invitation for the exact structure.",
    },
    {
      q: "What should I prioritise for the technical interview?",
      a: "Master your project architecture and individual contribution, and be fluent in one programming language rather than superficially listing many technologies. Also revise DBMS joins, ACID properties, process vs thread, deadlock and TCP vs UDP.",
    },
  ],
};
