import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * HCLTech (GET / TechBee) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/hcltech
 */
export const hcltech: ExamPrepCompany = {
  slug: "hcltech",
  name: "HCLTech",
  domain: "hcltech.com",
  brandColor: "#0F7DC2",
  category: "IT Services",
  role: "Graduate Engineer Trainee (GET) · TechBee (post-Class-12)",
  examMode: "CoCubes / online assessment (Aptitude + Reasoning + Pseudocode/Technical + optional Coding) + Versant (TechBee only)",
  totalSummary:
    "GET: ~95 MCQs across 6 sections in ~110 min, optional coding. TechBee: ~77 MCQs across 5 sections in ~95 min, plus a Versant spoken-English test and interview.",
  seoTitle: "HCLTech GET & TechBee Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete HCLTech 2026 guide for Graduate Engineer Trainee (GET) and TechBee: exact section-wise exam pattern, syllabus, PYQs, formulas, DSA problem bank, SQL/OOP practice, Versant spoken-English tips and a week-by-week prep plan.",
  h1: "HCLTech GET & TechBee — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "HCLTech runs two distinct hiring tracks: Graduate Engineer Trainee (GET) for engineering graduates and TechBee for candidates straight out of Class 12. GET typically runs a 6-section CoCubes assessment (Verbal, Logical, Quant, Analytical, Critical Reasoning and Pseudocode) in about 110 minutes, sometimes followed by a coding round, then technical + HR interviews. TechBee runs a shorter aptitude + programming test, a Versant spoken-English assessment, and an interview discussion. This guide covers both syllabi, formulas, previous-year questions, ready code and a week-by-week roadmap.",
  examStructure: [
    { name: "Verbal Reasoning", questions: "15", time: "18 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "Logical Reasoning", questions: "15", time: "18 min", type: "MCQ", difficulty: "Medium" },
    { name: "Quantitative Aptitude", questions: "15", time: "18 min", type: "MCQ", difficulty: "Medium" },
    { name: "Analytical Reasoning", questions: "15", time: "18 min", type: "MCQ", difficulty: "Medium" },
    { name: "Critical Reasoning", questions: "15", time: "18 min", type: "MCQ", difficulty: "Medium" },
    { name: "Pseudocode", questions: "20", time: "20 min", type: "MCQ / Output prediction", difficulty: "Medium–Hard" },
  ],
  syllabusSections: [
    {
      section: "1. GET vs TechBee — Overview",
      groups: [
        {
          title: "GET (Graduate Engineer Trainee)",
          items: [
            "6-section CoCubes pattern: Verbal, Logical, Quant, Analytical, Critical Reasoning, Pseudocode — 95 Qs / 110 min",
            "Alternate older pattern: Quant, Verbal, Logical (15 each) + 20–30 Technical MCQs + optional 1–2 coding problems",
            "Followed by a technical interview plus HR interview",
          ],
        },
        {
          title: "TechBee (post-Class-12 program)",
          items: [
            "Online Career Aptitude Test → Versant spoken-English test → Interview discussion → Letter of Interest",
            "Common CBT pattern: Quant (15), Logical (15), Verbal & Non-Verbal (15), Computer Programming (30), Coding (2) — 77 Qs / 95 min",
            "Class XII completion required; Mathematics/Business Mathematics mandatory for IT roles with a minimum qualifying score",
          ],
        },
      ],
    },
    {
      section: "2. Quantitative Aptitude",
      groups: [
        {
          title: "Core topics",
          items: [
            "Number system, HCF & LCM, divisibility, remainders",
            "Percentages, profit/loss/discount, ratio & proportion, averages",
            "Mixtures & allegations, time & work, pipes & cisterns",
            "Time, speed & distance; trains, boats & streams; simple & compound interest; ages",
            "Probability, permutation & combination, algebra, geometry, mensuration, data interpretation, clocks & calendars",
          ],
        },
      ],
    },
    {
      section: "3. Logical & Analytical Reasoning",
      groups: [
        {
          title: "Logical reasoning",
          items: [
            "Number & letter series, coding-decoding, analogies, odd one out",
            "Blood relations, direction sense, seating arrangements, ranking & ordering",
            "Syllogisms, statement & conclusion/assumption, data sufficiency, Venn diagrams, calendars & clocks, cubes & dice, puzzles",
          ],
        },
        {
          title: "Analytical reasoning",
          items: [
            "Multi-condition arrangements, data-based puzzles, scheduling, selection problems",
            "Grouping & distribution, order & ranking, constraint satisfaction",
            "Table/chart reasoning, caselet interpretation, 'which statement must be true' questions",
          ],
        },
        {
          title: "Strategy",
          items: [
            "Convert each clue into a short condition and place fixed information first",
            "Mark impossible positions and branch only when necessary",
            "Eliminate options rather than solving every possibility",
          ],
        },
      ],
    },
    {
      section: "4. Critical Reasoning",
      groups: [
        {
          title: "Topics",
          items: [
            "Assumption, inference, strengthening/weakening an argument",
            "Cause and effect, statement and conclusion, course of action",
            "Fact vs opinion, necessary and sufficient conditions, argument evaluation",
          ],
        },
      ],
    },
    {
      section: "5. Pseudocode & Technical Logic (GET)",
      groups: [
        {
          title: "Topics",
          items: [
            "Operators & precedence, conditional statements, nested loops",
            "Arrays, strings, functions, recursion, pointers/references",
            "Searching, sorting, time complexity, bitwise operators, output tracing, C/C++/Java syntax",
          ],
        },
      ],
    },
    {
      section: "6. Computer Fundamentals (GET technical MCQs)",
      groups: [
        {
          title: "Data structures & OOP",
          items: ["Arrays, linked lists, stacks, queues, trees, BSTs, heaps, hash tables, graphs", "Class/object, encapsulation, abstraction, inheritance, polymorphism, constructors, overloading vs overriding, virtual functions, access modifiers, abstract classes vs interfaces"],
        },
        {
          title: "DBMS",
          items: ["Primary/foreign/candidate/super keys", "Functional dependency, 1NF–BCNF", "SQL joins, aggregation, GROUP BY/HAVING, indexing, transactions, ACID, serializability, deadlocks, views & stored procedures"],
        },
        {
          title: "Operating systems & networks",
          items: [
            "Process & thread, context switching, CPU scheduling, synchronisation, semaphores/mutexes, deadlock",
            "Paging, segmentation, virtual memory, page replacement, file systems, user vs kernel mode",
            "OSI/TCP-IP models, TCP vs UDP, IP addressing, DNS, HTTP/HTTPS, routing, ARP, DHCP, MAC address, three-way handshake, congestion control",
          ],
        },
      ],
    },
    {
      section: "7. TechBee-specific Syllabus",
      groups: [
        {
          title: "Quantitative aptitude (school-level to moderate)",
          items: ["Percentages, ratio & proportion, average, profit & loss, simple interest", "Time & work, speed & distance, number system, HCF & LCM, basic algebra, DI, probability fundamentals, geometry & mensuration"],
        },
        {
          title: "Logical reasoning & verbal",
          items: ["Number/alphabet series, coding-decoding, analogy, classification, direction sense, blood relations, ranking, syllogisms, puzzles, pattern recognition, non-verbal reasoning, spatial visualisation", "Basic grammar, vocabulary, sentence completion, synonyms/antonyms, RC, spelling, sentence correction"],
        },
        {
          title: "Computer programming (basic)",
          items: ["Variables & data types, input/output, operators, conditions, loops", "Arrays, strings, functions, basic recursion, sorting, searching, output prediction, simple time complexity"],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Pseudocode output tracing", detail: "20 questions on GET papers — loop tracing, operator precedence and increment/decrement output prediction dominate." },
    { topic: "Arithmetic core", detail: "Percentages, time & work, speed–time–distance and averages repeat across both GET and TechBee." },
    { topic: "Analytical & critical reasoning", detail: "Multi-condition arrangement puzzles and assumption/inference questions are unique to the GET 6-section format." },
    { topic: "SQL joins & normalization", detail: "GET technical interviews frequently ask to write a JOIN + GROUP BY query and explain 1NF–3NF." },
    { topic: "OS & networking basics", detail: "Process vs thread, deadlock conditions, OSI layers and TCP vs UDP are standard GET technical-MCQ topics." },
    { topic: "Basic programming for TechBee", detail: "Reverse a number, palindrome, Armstrong number, factorial, Fibonacci, GCD/LCM and pattern printing dominate TechBee coding." },
    { topic: "Versant spoken English (TechBee)", detail: "Pronunciation, fluency, listening and clarity are scored separately and matter for final selection." },
    { topic: "Project/academic discussion", detail: "GET interviews always start from your final-year or personal project — role, stack and your individual contribution." },
  ],
  resources: [
    {
      group: "Aptitude & Reasoning",
      links: [
        { label: "IndiaBIX Aptitude (free)", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta HCLTech dashboard", url: "https://prepinsta.com/hcl/" },
      ],
    },
    {
      group: "Technical MCQs & Pseudocode",
      links: [
        { label: "GFG Data Structures & Algorithms", url: "https://www.geeksforgeeks.org/data-structures/" },
        { label: "GFG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { label: "GFG DBMS & SQL", url: "https://www.geeksforgeeks.org/dbms/" },
        { label: "GFG Computer Networks", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode Easy–Medium", url: "https://leetcode.com/problemset/all/?difficulty=EASY" },
        { label: "GFG HCLTech interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/hcl/" },
        { label: "HackerRank basic algorithms", url: "https://www.hackerrank.com/domains/algorithms" },
      ],
    },
    {
      group: "TechBee spoken English (Versant)",
      links: [
        { label: "Duolingo English Test practice (similar format)", url: "https://englishtest.duolingo.com/practice" },
        { label: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
      ],
    },
    {
      group: "Official information",
      links: [
        { label: "HCLTech TechBee official portal", url: "https://www.hcltechbee.com/" },
        { label: "HCLTech careers", url: "https://www.hcltech.com/careers" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy — TechBee level (10)",
      items: [
        "Reverse a number",
        "Check palindrome number or string",
        "Prime number check",
        "Armstrong number check",
        "Factorial using recursion",
        "Fibonacci series up to n terms",
        "Sum of digits of a number",
        "GCD and LCM of two numbers",
        "Largest and smallest element in an array",
        "Second-largest element in an array",
      ],
    },
    {
      group: "Medium — GET level (10)",
      items: [
        "Frequency of characters in a string",
        "Remove duplicates from an array or string",
        "Array rotation by k positions",
        "Matrix transpose",
        "Count vowels and consonants",
        "Linear and binary search",
        "First non-repeating character",
        "Two Sum using hashing",
        "Reverse a linked list",
        "Merge two sorted arrays",
      ],
    },
    {
      group: "Hard — GET technical-interview level (8)",
      items: [
        "Longest common subsequence (DP)",
        "Detect a cycle in a linked list",
        "BFS and DFS graph traversal",
        "Shortest path in an unweighted graph (BFS)",
        "Maximum subarray sum (Kadane's algorithm)",
        "Balanced parentheses using a stack",
        "Sliding window — longest substring without repeating characters",
        "Trie insert and search",
      ],
    },
    {
      group: "Fundamentals to code from memory (8)",
      items: [
        "Bubble, selection and insertion sort",
        "Prime check in O(√n)",
        "GCD using the Euclidean algorithm",
        "Find the missing number using n(n+1)/2 formula",
        "Pattern printing — pyramid, diamond, number triangle",
        "Anagram check using sorting or hashing",
        "Count occurrences of each character",
        "Reverse words in a sentence",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "GET aptitude PYQs",
      items: [
        "A train 150 m long crosses a pole in 10 seconds — speed = 15 m/s = 54 km/h",
        "Average of six numbers is 24; removing one number makes the average 20 — removed number = 44",
        "A and B complete a job in 12 and 18 days — combined time = 7.2 days",
        "Series 2, 6, 12, 20, 30, ? — next term = 42",
        "If HCL is coded as ICM, how is TECH coded? → UFDI",
      ],
    },
    {
      group: "Pseudocode / output-prediction PYQs",
      items: [
        "int x = 5; cout << x/2 + x%2; → Output: 3",
        "Nested loop: for(i<n) for(j<n) cout<<i+j; → Time complexity O(n²)",
        "Which structure follows LIFO? → Stack",
        "Which normal form removes partial dependency? → Second Normal Form (2NF)",
        "Which protocol is connection-oriented? → TCP",
      ],
    },
    {
      group: "TechBee PYQs",
      items: [
        "Remainder when 125 is divided by 7 → 6",
        "Series 5, 10, 20, 40, ? → 80",
        "Walking north then turning right — facing direction → East",
        "int sum=0; for(i=1;i<=5;i++) sum+=i; cout<<sum; → Output: 15",
        "First index of an array in C++ → 0",
      ],
    },
    {
      group: "Verbal & grammar PYQs",
      items: [
        "Choose the correct sentence: 'He do his work daily' vs 'He does his work daily' → the second",
        "All databases contain records; some systems contain databases — can we conclude some systems contain records? → Yes",
      ],
    },
    {
      group: "HR & interview questions",
      items: [
        "Tell me about yourself; why HCLTech?",
        "Explain your academic or personal project and your individual contribution",
        "Are you willing to relocate and undergo training?",
        "Difference between process and thread; what is a deadlock?",
        "Write a query using JOIN and GROUP BY",
        "(TechBee) Family and academic background; understanding of the training program",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Basics & aggregation",
      queries: [
        { label: "Filter and sort", sql: "SELECT name, department\nFROM employees\nWHERE salary > 50000\nORDER BY salary DESC;" },
        { label: "Aggregates", sql: "SELECT COUNT(*) AS total,\n       AVG(salary) AS avg_salary,\n       MAX(salary) AS max_salary\nFROM employees;" },
        { label: "GROUP BY with HAVING", sql: "SELECT department, COUNT(*) AS emp_count\nFROM employees\nGROUP BY department\nHAVING COUNT(*) > 5;" },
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
    { q: "Primary key vs foreign key?", a: "A primary key uniquely identifies a row; a foreign key references the primary key of another table." },
    { q: "What is a deadlock?", a: "A cycle where processes wait indefinitely on resources, satisfying mutual exclusion, hold-and-wait, no preemption and circular wait." },
    { q: "Which normal form removes partial dependency?", a: "Second Normal Form (2NF) removes partial dependency on a composite primary key." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable database transaction." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process." },
    { q: "TCP vs UDP?", a: "TCP is connection-oriented and reliable; UDP is connectionless and faster with no delivery guarantee." },
    { q: "What is indexing?", a: "A lookup structure that speeds up reads at the cost of extra storage and slower writes." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Bundle data and methods in a class; keep fields private with public accessors." },
    { term: "Abstraction", detail: "Hide internal details, expose only essential features through interfaces or abstract classes." },
    { term: "Inheritance", detail: "Base class → derived class using 'extends' (Java) or ': public' (C++)." },
    { term: "Polymorphism", detail: "Compile-time overloading vs runtime overriding using virtual functions." },
    { term: "Constructor & overloading", detail: "Initialise an object; can be overloaded with different parameter lists." },
    { term: "Abstract class vs interface", detail: "Abstract class can have partial implementation; interface (Java) is fully abstract and supports multiple inheritance." },
    { term: "Access modifiers", detail: "private, protected, public — control visibility of members." },
    { term: "Time complexity basics", detail: "Linear search O(n), binary search O(log n), nested loops O(n²), Kadane's algorithm O(n)." },
  ],
  oopSnippets: [
    {
      title: "1. Encapsulation (Java)",
      language: "java",
      code: "class BankAccount {\n    private double balance;\n    public void deposit(double amount) { balance += amount; }\n    public double getBalance() { return balance; }\n}",
    },
    {
      title: "2. Inheritance & method overriding (Java)",
      language: "java",
      code: "class Animal {\n    void sound() { System.out.println(\"Some sound\"); }\n}\nclass Dog extends Animal {\n    void sound() { System.out.println(\"Bark\"); }\n}",
    },
    {
      title: "3. Abstract class (Java)",
      language: "java",
      code: "abstract class Shape {\n    abstract void draw();\n}\nclass Circle extends Shape {\n    void draw() { System.out.println(\"Circle\"); }\n}",
    },
    {
      title: "4. Interface (Java)",
      language: "java",
      code: "interface Drawable {\n    void draw();\n}\nclass Rectangle implements Drawable {\n    public void draw() { System.out.println(\"Rectangle\"); }\n}",
    },
    {
      title: "5. Virtual function (C++)",
      language: "cpp",
      code: "class Base {\npublic:\n    virtual void show() { cout << \"Base\"; }\n};\nclass Derived : public Base {\npublic:\n    void show() override { cout << \"Derived\"; }\n};",
    },
    {
      title: "6. Reverse a number & palindrome check (C++)",
      language: "cpp",
      code: "int reverseNumber(int n) {\n    int rev = 0;\n    while (n != 0) {\n        rev = rev * 10 + n % 10;\n        n /= 10;\n    }\n    return rev;\n}\n\nbool isPalindromeNumber(int n) {\n    return n == reverseNumber(n);\n}",
    },
    {
      title: "7. Armstrong number & GCD/LCM (C++)",
      language: "cpp",
      code: "bool isArmstrong(int n) {\n    int original = n, sum = 0, digits = to_string(n).size();\n    while (n > 0) {\n        int d = n % 10;\n        sum += pow(d, digits);\n        n /= 10;\n    }\n    return sum == original;\n}\n\nint gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }\nint lcm(int a, int b) { return (a / gcd(a, b)) * b; }",
    },
    {
      title: "8. Output tracing — increment/decrement (C++)",
      language: "cpp",
      code: "int x = 3, y = 4;\ncout << x++ + ++y;\n// Output: 8 -> old value of x (3) is used, y is incremented before use (5) -> 3+5=8",
    },
    {
      title: "9. Kadane's maximum subarray (C++)",
      language: "cpp",
      code: "long long maxSubArraySum(vector<int>& a) {\n    long long best = a[0], current = a[0];\n    for (size_t i = 1; i < a.size(); i++) {\n        current = max((long long)a[i], current + a[i]);\n        best = max(best, current);\n    }\n    return best;\n}",
    },
    {
      title: "10. Prime check & sorting (Python)",
      language: "cpp",
      code: "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\ndef bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr",
    },
  ],
  osBasics: [
    {
      title: "Process, threads & scheduling",
      points: [
        "Process has its own memory space; threads share the memory of their parent process.",
        "Context switching between threads is cheaper than between processes.",
        "Scheduling algorithms: FCFS, SJF, SRTF, Round Robin, Priority (can cause starvation without ageing).",
      ],
    },
    {
      title: "Deadlock & synchronisation",
      points: [
        "Four necessary conditions: mutual exclusion, hold and wait, no preemption, circular wait.",
        "Mutex vs semaphore; race conditions from unsynchronised shared resources.",
        "Deadlock avoidance via Banker's Algorithm; detection via Resource Allocation Graph.",
      ],
    },
    {
      title: "Memory management",
      points: [
        "Paging uses fixed-size pages; segmentation uses variable-size logical segments.",
        "Virtual memory relies on demand paging and page replacement (FIFO, LRU, Optimal).",
        "User mode vs kernel mode; file systems basics.",
      ],
    },
    {
      title: "Computer networks",
      points: [
        "OSI 7 layers and TCP/IP model responsibilities.",
        "TCP (connection-oriented, reliable) vs UDP (connectionless, fast); three-way handshake.",
        "DNS resolution, HTTP/HTTPS, ARP, DHCP, MAC address, congestion control basics.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "Percentages, ratios, averages, number system & grammar",
      daily: ["1 hr Quant (percentages, ratios, averages, number system)", "45 min Verbal (grammar + vocabulary)", "30 min basic programming syntax revision"],
      goal: "Comfortable with core arithmetic and basic C/C++/Java syntax.",
    },
    {
      week: "Week 2",
      title: "Profit-loss, time-work, speed-distance, series & coding-decoding",
      daily: ["1 hr Quant (profit-loss, time-work, speed-distance)", "45 min Logical reasoning (series, coding-decoding)", "1 hr easy coding: arrays, strings, patterns"],
      goal: "Solve quant and logical PYQs within the 18-minute per-section time budget.",
    },
    {
      week: "Week 3",
      title: "Arrangements, puzzles, analytical reasoning & pseudocode",
      daily: ["45 min analytical reasoning puzzles", "45 min critical reasoning (assumption, inference)", "45 min pseudocode output-prediction practice"],
      goal: "Solve multi-condition arrangement puzzles under 5 minutes and trace pseudocode confidently.",
    },
    {
      week: "Week 4",
      title: "C++, OOP, arrays, strings, sorting & searching",
      daily: ["1 hr coding: OOP concepts + snippets", "45 min sorting & searching implementation from memory", "30 min DBMS basics (keys, normalization)"],
      goal: "Write OOP snippets (encapsulation, inheritance, polymorphism) and implement 3 sorting algorithms from memory.",
    },
    {
      week: "Week 5",
      title: "DBMS, OS, networks, data structures & basic coding",
      daily: ["45 min DBMS (joins, normalization, ACID)", "45 min OS (scheduling, deadlock, memory)", "1 hr coding: linked lists, trees, graphs (BFS/DFS)"],
      goal: "Answer DBMS/OS technical MCQs confidently and code BFS/DFS traversal correctly.",
    },
    {
      week: "Week 6",
      title: "Full mocks, technical MCQs, coding practice & interviews",
      daily: ["One full 110-minute 6-section GET simulation (or 95-minute TechBee simulation)", "Revise OOP, DBMS, OS, networking theory", "Mock technical + HR interview; TechBee: Versant speaking practice"],
      goal: "Complete two full timed simulations and clearly explain your project or academic background.",
    },
  ],
  examDayStrategy: [
    { section: "Verbal Reasoning", target: "Aim 11+/15 in 16 min; answer RC direct questions first." },
    { section: "Logical Reasoning", target: "Aim 11+/15 in 16 min; solve series and coding-decoding first." },
    { section: "Quantitative Aptitude", target: "Aim 10+/15 in 16 min; skip lengthy DI sets on the first pass." },
    { section: "Analytical Reasoning", target: "Aim 10+/15 in 16 min; place fixed clues first in puzzles." },
    { section: "Critical Reasoning", target: "Aim 10+/15 in 16 min; distinguish assumption vs inference carefully." },
    { section: "Pseudocode", target: "Aim 14+/20 in 18 min; trace loops on paper for tricky operator precedence." },
  ],
  codingTimeSplit: [
    "Read the problem statement — ~3 min",
    "Solve the easier problem first — ~25 min",
    "Second problem (if present) — ~25 min",
    "Edge cases and re-runs — ~5 min",
  ],
  interviewProcess: [
    {
      title: "Technical Interview — GET",
      points: [
        "One programming language in depth; arrays, strings, linked lists and sorting",
        "OOP: inheritance, polymorphism, encapsulation, abstract classes vs interfaces",
        "DBMS and SQL: joins, normalization, ACID properties",
        "OS: process vs thread, scheduling, deadlock; computer networks basics",
        "Explain your academic or personal project and debug a small code snippet",
      ],
    },
    {
      title: "Assessment — TechBee",
      points: [
        "Basic programming: variables, loops, functions, simple recursion",
        "School-level aptitude: percentages, ratios, series, reasoning",
        "Versant spoken-English assessment: pronunciation, fluency, listening, clarity",
        "Interview discussion: self-introduction, family/academic background, why HCLTech, willingness to learn and relocate",
      ],
    },
    {
      title: "HR Interview — both tracks",
      points: [
        "Tell me about yourself; why HCLTech?",
        "Strengths and weaknesses with evidence",
        "Willingness to relocate and undergo training",
        "Understanding of the GET/TechBee program and career goals",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full GET Assessment", details: ["95 MCQs across 6 sections in 110 minutes with the exact section split", "Target 65%+ overall with no section left blank"] },
    { title: "Mock 2 — Full TechBee Assessment", details: ["77 MCQs across 5 sections in 95 minutes, plus 2 coding problems", "Practise under strict time limits per section"] },
    { title: "Mock 3 — Pseudocode & Technical Sprint", details: ["20 output-prediction questions in 20 minutes", "Log every loop/operator-precedence mistake"] },
    { title: "Mock 4 — Coding Round", details: ["1–2 problems at GET/TechBee difficulty in 30–60 minutes", "Test with empty, single-element and duplicate inputs"] },
    { title: "Mock 5 — Interview Simulation", details: ["20 min technical + project discussion (GET) or Versant + interview discussion (TechBee)", "10 min HR covering relocation, training and motivation"] },
  ],
  finalChecklist: [
    "Must-do: percentages, profit & loss, time-work, speed-distance formulas memorised",
    "Must-do: 20+ pseudocode output-prediction traces solved correctly under time (GET)",
    "Must-do: OOP pillars, DBMS keys/normalization, OS scheduling/deadlock revised",
    "Must-do: arrays, strings, sorting, searching and basic recursion coded from memory",
    "Should-do: linked lists, trees, graphs (BFS/DFS) and one DP pattern (GET stretch)",
    "TechBee-specific: Versant spoken-English practice (pronunciation, fluency, listening)",
    "Interview: project/academic story and 'why HCLTech' answer ready to explain clearly",
  ],
  faqs: [
    {
      q: "What is the HCLTech GET exam pattern in 2026?",
      a: "A commonly reported 6-section CoCubes assessment: Verbal Reasoning, Logical Reasoning, Quantitative Aptitude, Analytical Reasoning and Critical Reasoning (15 questions / 18 minutes each) plus Pseudocode (20 questions / 20 minutes) — 95 questions in about 110 minutes, sometimes followed by a coding round and then technical + HR interviews.",
    },
    {
      q: "What is the difference between GET and TechBee?",
      a: "GET is for engineering graduates and focuses on aptitude, reasoning, pseudocode and CS fundamentals. TechBee is an early-career program for Class-12 pass-outs, combining aptitude, basic programming, a Versant spoken-English test and an interview discussion — eligibility, exam and package structure differ.",
    },
    {
      q: "What is the TechBee exam pattern?",
      a: "A widely reported pattern has Quantitative Aptitude, Logical Reasoning and Verbal/Non-Verbal Ability (15 questions / 15 minutes each), Computer Programming (30 questions / 30 minutes) and Coding (2 problems / 20 minutes) — 77 questions in about 95 minutes, though sections can vary by batch and location.",
    },
    {
      q: "What is the Versant test in TechBee?",
      a: "Versant is a spoken-English assessment evaluating pronunciation, fluency, listening and clarity. It runs after the aptitude test and before the interview discussion, and it is a mandatory stage in HCLTech's official TechBee selection flow.",
    },
    {
      q: "Which languages are allowed in the HCLTech coding round?",
      a: "C, C++, Java and Python are commonly supported for both GET and TechBee coding rounds.",
    },
    {
      q: "Is Mathematics compulsory for TechBee?",
      a: "Yes — HCLTech's official TechBee registration page states that Mathematics or Business Mathematics in Class 12 is mandatory for IT roles, along with a minimum qualifying score.",
    },
  ],
};
