import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * NTT DATA (Software Engineer Associate) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/ntt-data
 */
export const nttdata: ExamPrepCompany = {
  slug: "ntt-data",
  name: "NTT DATA",
  domain: "nttdata.com",
  brandColor: "#0072C6",
  category: "IT Services",
  role: "Software Engineer Associate (Fresher)",
  examMode: "Online Assessment (AMCAT-style) + GD/Managerial Round + Technical Interview + HR Interview",
  totalSummary: "99 MCQs across English, Quant, Logical Reasoning and Computer Programming in ~120–130 minutes",
  seoTitle: "NTT DATA Software Engineer Associate Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete NTT DATA Software Engineer Associate 2026 guide: 99-question online assessment across English, Quant, Logical Reasoning and Programming, GD/managerial round, technical + HR interview, PYQs, formulas, code snippets and a week-wise prep plan.",
  h1: "NTT DATA Software Engineer Associate — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "NTT DATA's fresher hiring runs through four stages — an online assessment (English, Quantitative Ability, Logical Reasoning and Computer Programming), a group discussion or managerial communication round, a technical interview and an HR interview. This guide covers the exact section-wise question distribution, syllabus, previous-year-style questions, formulas, ready code and a week-by-week roadmap.",
  examStructure: [
    { name: "English Ability", questions: "25", time: "25 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "Quantitative Ability", questions: "25", time: "35 min", type: "MCQ", difficulty: "Medium" },
    { name: "Logical and Analytical Reasoning", questions: "24", time: "35 min", type: "MCQ", difficulty: "Medium" },
    { name: "Computer Programming", questions: "25", time: "25 min", type: "MCQ", difficulty: "Medium" },
    { name: "GD / Managerial Round", questions: "Group discussion", time: "Varies", type: "Communication", difficulty: "Elimination" },
    { name: "Technical + HR Interview", questions: "Varies", time: "20–30 min", type: "Interview", difficulty: "Elimination" },
  ],
  syllabusSections: [
    {
      section: "1. Online Assessment — Section-wise Distribution (99 Qs / ~120–130 min)",
      groups: [
        { title: "English Ability (25 Qs)", items: ["Reading comprehension", "Main idea & title", "Inference-based questions", "Vocabulary in context", "Synonyms & antonyms", "Sentence correction", "Error spotting", "Fill in the blanks", "Sentence completion", "Para jumbles"] },
        { title: "Quantitative Ability (25 Qs)", items: ["Number system, HCF & LCM", "Percentages, profit/loss, discount", "Ratio, proportion, averages", "Mixtures & allegations", "SI/CI, time & work, pipes & cisterns", "Time-speed-distance, trains, boats & streams", "Probability, permutation & combination", "Data interpretation"] },
        { title: "Logical and Analytical Reasoning (24 Qs)", items: ["Number & letter series", "Coding-decoding", "Analogy & classification", "Blood relations", "Direction sense", "Seating arrangement & puzzles", "Syllogisms, statement & conclusion", "Data sufficiency", "Cubes, dice & Venn diagrams"] },
        { title: "Computer Programming (25 Qs)", items: ["Variables, data types, operators", "Conditionals & loops", "Functions, arrays, strings", "Pointers, references, recursion", "Sorting & searching", "Bitwise operators & output prediction", "Time and space complexity", "C, C++, Java or Python fundamentals"] },
      ],
    },
    {
      section: "2. Core Computer Science (Interview Stage)",
      groups: [
        { title: "Data Structures & Algorithms", items: ["Arrays, strings, linked lists", "Stacks, queues, hash maps", "Trees, BSTs, heaps, graphs", "Sorting & searching", "Recursion, greedy, DP", "BFS/DFS", "Time and space complexity"] },
        { title: "OOP", items: ["Class & object", "Encapsulation & abstraction", "Inheritance & polymorphism", "Constructor/destructor", "Function overloading vs overriding", "Virtual functions, abstract classes, interfaces", "Access modifiers", "Static members"] },
        { title: "DBMS & SQL", items: ["Primary, foreign, candidate & composite keys", "Functional dependency", "1NF, 2NF, 3NF, BCNF", "SQL joins, aggregates", "GROUP BY / HAVING", "Subqueries, indexing", "Transactions, ACID, serialisability", "Deadlocks, views"] },
        { title: "Operating Systems", items: ["Process & thread, context switching", "CPU scheduling", "Synchronisation, mutex & semaphore", "Deadlock", "Paging, segmentation, virtual memory", "Page replacement", "File systems", "User mode vs kernel mode"] },
        { title: "Computer Networks & Unix", items: ["OSI & TCP/IP models", "TCP vs UDP", "IP addressing, DNS, DHCP, ARP", "HTTP/HTTPS, routing", "Three-way handshake, congestion control", "Linux commands, file permissions", "Processes and signals", "Pipes and redirection, shell basics"] },
      ],
    },
    {
      section: "3. Selection Process",
      groups: [
        {
          title: "Stages",
          items: [
            "Online written test — aptitude, English, reasoning and programming",
            "Group discussion / managerial round — communication, confidence, teamwork and reasoning",
            "Technical interview — programming, DSA, CS fundamentals, SQL and project",
            "HR interview — behaviour, relocation, joining and role fit",
          ],
        },
      ],
    },
    {
      section: "4. Pattern Caveats & Reminders",
      groups: [
        {
          title: "Before the drive",
          items: [
            "Public sources disagree slightly about total duration — expect 120–130 minutes",
            "Some drives use AMCAT or another third-party assessment platform",
            "The test may be sectional, so practise within individual section time limits",
            "Do not assume question counts or negative-marking rules stay identical across batches",
            "Use the instructions in your NTT DATA assessment email as the final authority",
          ],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Output tracing", detail: "Pre/post increment, integer division, modulus, nested loops, recursion, array indexing and pass-by-value vs pass-by-reference dominate the programming section." },
    { topic: "Arithmetic core", detail: "Percentages, profit & loss, SI/CI, time & work, time-speed-distance and averages repeat every slot." },
    { topic: "Logical series & coding-decoding", detail: "Number/letter series, coding-decoding and blood relations are near-guaranteed each drive." },
    { topic: "Reading comprehension & error spotting", detail: "English focuses on inference, vocabulary in context and grammar correctness." },
    { topic: "DBMS normalisation", detail: "1NF/2NF/3NF/BCNF and key types are staple technical-interview questions." },
    { topic: "OS scheduling & deadlock", detail: "FCFS, SJF, Round Robin and the four deadlock conditions are frequently asked." },
    { topic: "Networking basics", detail: "OSI layers, TCP vs UDP, DNS resolution and the three-way handshake." },
    { topic: "Project deep dive", detail: "Every technical interview starts from the final-year project — role, stack, architecture and challenges faced." },
  ],
  resources: [
    {
      group: "Aptitude & Reasoning",
      links: [
        { label: "IndiaBIX Aptitude (free)", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta NTT DATA dashboard", url: "https://prepinsta.com/ntt-data/" },
      ],
    },
    {
      group: "Computer Programming & CS",
      links: [
        { label: "GFG Data Structures & Algorithms", url: "https://www.geeksforgeeks.org/data-structures/" },
        { label: "GFG DBMS", url: "https://www.geeksforgeeks.org/dbms/" },
        { label: "GFG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { label: "GFG Computer Networks", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode Easy–Medium", url: "https://leetcode.com/problemset/all/?difficulty=EASY" },
        { label: "HackerRank Algorithms", url: "https://www.hackerrank.com/domains/algorithms" },
        { label: "GFG NTT DATA interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/ntt-data/" },
      ],
    },
    {
      group: "Interview experiences",
      links: [
        { label: "LinkedIn — search 'NTT DATA interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=ntt%20data%20interview%20experience" },
        { label: "GFG interview experience archive", url: "https://www.geeksforgeeks.org/category/interview-experiences/" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy — Foundations (10)",
      items: [
        "Reverse an array in-place",
        "Reverse a string without built-ins",
        "Check whether a string is a palindrome",
        "Find the second largest element",
        "Count vowels and consonants",
        "Sum of digits of a number",
        "Factorial using recursion",
        "Fibonacci series up to n terms",
        "Check Armstrong numbers in a range",
        "Find the missing number using n(n+1)/2",
      ],
    },
    {
      group: "Medium — Arrays & Strings (10)",
      items: [
        "Two Sum using hashing",
        "Maximum subarray sum (Kadane's algorithm)",
        "Longest substring without repeating characters",
        "Rotate an array by k positions",
        "Merge two sorted arrays",
        "Valid parenthesis check",
        "Find duplicates in an array",
        "Longest palindromic substring",
        "Anagram check using sorting and hashing",
        "Count occurrences of each character",
      ],
    },
    {
      group: "Trees, Graphs & Recursion (8)",
      items: [
        "Inorder, preorder, postorder traversal of a BST",
        "Level-order traversal (BFS)",
        "Height of a binary tree",
        "Graph traversal: BFS and DFS",
        "Detect a cycle in a graph",
        "Check if a binary tree is balanced",
        "Print all subsequences of a string",
        "Binary search (recursive)",
      ],
    },
    {
      group: "Fundamentals to code from memory (8)",
      items: [
        "Bubble, selection and insertion sort",
        "Linear and binary search",
        "Prime check in O(√n)",
        "GCD using the Euclidean algorithm",
        "Hash table lookup implementation basics",
        "Stack-based valid bracket matching",
        "Queue implementation using two stacks",
        "Simple LRU cache design discussion",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "English PYQs",
      items: [
        "Choose the correct sentence — 'Neither of the answers is correct' is grammatically right",
        "Closest meaning of 'mitigate' → Reduce the severity",
        "Logical arrangement: Requirements analysed → code written → code tested → application deployed",
        "In RC passages, an example is generally used to support or explain the author's argument",
      ],
    },
    {
      group: "Quantitative PYQs",
      items: [
        "A train 180 m long crosses a pole in 9 seconds → speed = 72 km/h",
        "Article marked 30% above cost, sold at 10% discount → profit = 17%",
        "A and B complete a job in 12 and 18 days → combined time = 7.2 days",
        "Average of five numbers is 28; after removing one it becomes 25 → removed number = 40",
        "Series 2, 6, 12, 20, 30, ? → next term = 42",
        "Bag has 5 red and 3 blue balls, draw 2 without replacement → P(both red) = 5/14",
      ],
    },
    {
      group: "Logical Reasoning PYQs",
      items: [
        "DATA coded as EBUB → CODE coded as DPEF",
        "Walk 5 km north, turn right 3 km, turn right 5 km → 3 km east of start",
        "All programmers are logical; some logical people are gamers → cannot conclude some programmers are gamers",
        "Seating arrangement with partial constraints → additional constraint needed to fix full order",
      ],
    },
    {
      group: "Programming & CS PYQs",
      items: [
        "Which data structure follows LIFO? → Stack",
        "Which BST traversal produces sorted order? → Inorder",
        "Which normal form removes partial dependency? → Second Normal Form (2NF)",
        "Which protocol is connection-oriented? → TCP",
        "Average lookup complexity of a hash table → O(1)",
        "int x=3; for(i=1;i<=3;i++) x*=i; cout<<x; → Output: 18",
        "Nested loop i from 0..n, j from i..n → time complexity O(n^2)",
        "Linux command to list files → ls; command to change directory → cd",
      ],
    },
    {
      group: "HR questions",
      items: [
        "Tell me about yourself",
        "Why NTT DATA? What do you know about the company?",
        "Strengths and weaknesses",
        "Describe a time you faced conflict in a team project",
        "Are you willing to relocate and work flexible shifts?",
        "Where do you see yourself in five years?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Basics & aggregation",
      queries: [
        { label: "Filter and sort", sql: "SELECT name, department\nFROM employees\nWHERE salary > 50000\nORDER BY salary DESC;" },
        { label: "Aggregates", sql: "SELECT COUNT(*) AS total,\n       AVG(salary) AS avg_salary,\n       MAX(salary) AS max_salary,\n       MIN(salary) AS min_salary\nFROM employees;" },
        { label: "GROUP BY with HAVING", sql: "SELECT department, AVG(salary) AS avg_salary\nFROM employees\nGROUP BY department\nHAVING MAX(salary) > 60000;" },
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
    { q: "WHERE vs HAVING?", a: "WHERE filters rows before grouping; HAVING filters groups after GROUP BY and may use aggregates." },
    { q: "What is a functional dependency?", a: "A relationship where one attribute uniquely determines another, used to derive normal forms." },
    { q: "What is normalisation?", a: "Structuring tables through 1NF, 2NF, 3NF and BCNF to remove redundancy and update anomalies." },
    { q: "Primary key vs candidate key?", a: "A candidate key is any minimal set of attributes that can uniquely identify a row; the primary key is the chosen candidate key." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
    { q: "What is an index?", a: "A lookup structure that speeds reads at the cost of storage and slower writes." },
    { q: "What is a deadlock?", a: "A condition where processes wait indefinitely for resources held by one another; requires mutual exclusion, hold-and-wait, no preemption and circular wait." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Keep fields private and expose controlled accessors — e.g. a Bank class with a private balance and deposit()/getBalance()." },
    { term: "Abstraction", detail: "Show only what matters and hide implementation behind interfaces or abstract classes." },
    { term: "Inheritance", detail: "Derive Child from Parent to reuse behaviour and extend it with new methods." },
    { term: "Polymorphism", detail: "Compile-time overloading versus runtime overriding (virtual functions in C++, method overriding in Python/Java)." },
    { term: "Class vs object", detail: "A class is the blueprint; an object is an instance holding its own state." },
    { term: "Constructor", detail: "Initialises an object; __init__ in Python, same-name method in C++/Java; can be overloaded." },
    { term: "Virtual functions", detail: "Enable runtime dispatch in C++; mark overrides with the override keyword." },
    { term: "Time complexity basics", detail: "Linear search O(n), binary search O(log n), bubble/selection/insertion O(n^2), quicksort O(n log n) average." },
  ],
  oopSnippets: [
    {
      title: "1. Binary search (C++)",
      language: "cpp",
      code: "int binarySearch(int arr[], int n, int target) {\n    int left = 0, right = n - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (arr[mid] == target) return mid;\n        else if (arr[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}",
    },
    {
      title: "2. Output tracing — division and modulus (C++)",
      language: "cpp",
      code: "int x = 5, y = 2;\ncout << x / y << \" \" << x % y;\n// Output: 2 1",
    },
    {
      title: "3. Doubling loop — log n complexity (C++)",
      language: "cpp",
      code: "for (int i = 1; i <= n; i *= 2)\n    cout << i;\n// Time complexity: O(log n)",
    },
    {
      title: "4. Kadane's maximum subarray (C++)",
      language: "cpp",
      code: "int maxSubArraySum(int arr[], int n) {\n    int maxSum = arr[0], cur = arr[0];\n    for (int i = 1; i < n; i++) {\n        cur = max(arr[i], cur + arr[i]);\n        maxSum = max(maxSum, cur);\n    }\n    return maxSum;\n}",
    },
    {
      title: "5. Two Sum with hashing (C++)",
      language: "cpp",
      code: "vector<int> twoSum(int arr[], int n, int target) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < n; i++) {\n        int complement = target - arr[i];\n        if (seen.count(complement)) return {seen[complement], i};\n        seen[arr[i]] = i;\n    }\n    return {};\n}",
    },
    {
      title: "6. BST inorder traversal (C++)",
      language: "cpp",
      code: "struct Node { int val; Node *left, *right; };\n\nvoid inorder(Node* root, vector<int>& out) {\n    if (!root) return;\n    inorder(root->left, out);\n    out.push_back(root->val);\n    inorder(root->right, out);\n}",
    },
    {
      title: "7. Prime check and GCD (C++)",
      language: "cpp",
      code: "bool isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;\n    return true;\n}\n\nint gcd(int a, int b) {\n    while (b) { int t = b; b = a % b; a = t; }\n    return a;\n}",
    },
    {
      title: "8. Bubble / selection / insertion sort (Python)",
      language: "cpp",
      code: "def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr\n\ndef insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key, j = arr[i], i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n    return arr",
    },
    {
      title: "9. Missing number and vowel count (Python)",
      language: "cpp",
      code: "def find_missing(arr, n):\n    return n * (n + 1) // 2 - sum(arr)\n\ndef count_vowels_consonants(s):\n    vowels = set('aeiouAEIOU')\n    v = c = 0\n    for ch in s:\n        if ch.isalpha():\n            if ch in vowels: v += 1\n            else: c += 1\n    return v, c",
    },
    {
      title: "10. OOP — inheritance and encapsulation (Python)",
      language: "cpp",
      code: "class Animal:\n    def sound(self):\n        print('Some sound')\n\nclass Dog(Animal):\n    def sound(self):\n        print('Bark')\n\nclass Bank:\n    def __init__(self):\n        self.__balance = 0        # private\n\n    def deposit(self, amount):\n        self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance",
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
        "Mutex versus semaphore; race conditions.",
      ],
    },
    {
      title: "Computer Networks & Unix",
      points: [
        "OSI layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.",
        "TCP (connection-oriented, reliable) versus UDP (connectionless, fast).",
        "Three-way handshake and congestion control basics.",
        "IP addressing, DNS, DHCP and ARP fundamentals.",
        "Common Linux commands: ls, cd, chmod; file permissions, processes and pipes.",
      ],
    },
    {
      title: "DBMS Essentials",
      points: [
        "Primary, foreign, candidate and composite keys.",
        "1NF, 2NF, 3NF and BCNF with examples.",
        "ACID properties and transaction isolation levels.",
        "Indexing strategies and when they help or hurt.",
        "Deadlocks in databases and how to avoid them.",
      ],
    },
    {
      title: "Role expectations",
      points: [
        "Software Engineer Associate: strong fundamentals in aptitude, programming output tracing and CS core subjects.",
        "Coding round performance and interview clarity drive final offer and project mapping.",
        "A clear final-year project narrative with technical depth is essential at the interview stage.",
        "Communication skills matter heavily in the GD/managerial round.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1–2",
      title: "Aptitude & Reasoning Foundation",
      daily: ["50 quantitative questions", "50 reasoning questions", "Revise one formula sheet section", "15 English grammar/vocabulary questions"],
      goal: "Finish percentages, profit & loss, SI/CI, time & work, speed-time-distance, permutations, seating arrangements and blood relations.",
    },
    {
      week: "Week 3",
      title: "Computer Programming MCQs",
      daily: ["20+ output-prediction questions", "Revise loops, recursion, pointers", "Practice bitwise operator questions", "Time & space complexity drills"],
      goal: "Be able to trace any loop or recursive call in under a minute and answer programming MCQs from memory.",
    },
    {
      week: "Week 4–5",
      title: "DSA, DBMS, OS & Networks (Interview Prep)",
      daily: [
        "5 array/string/tree problems from LeetCode/GFG",
        "Revise DBMS normalisation and write 3 SQL queries",
        "Revise OS scheduling and deadlock conditions",
        "Revise OSI layers, TCP/UDP and DNS resolution",
      ],
      goal: "50+ easy-medium DSA problems solved, DBMS/OS/Networks fundamentals interview-ready.",
    },
    {
      week: "Week 6",
      title: "GD, Mock Interviews & Final Revision",
      daily: ["Practice a group discussion topic aloud", "Record HR answers and review fillers", "One peer mock technical interview", "One full timed simulation of the 99-MCQ test"],
      goal: "Confident GD participation, a crisp project story, and a completed full-length mock assessment.",
    },
  ],
  examDayStrategy: [
    { section: "English Ability (25 Qs)", target: "25 min — skim passages, answer direct vocabulary/grammar questions first." },
    { section: "Quantitative Ability (25 Qs)", target: "35 min — solve familiar formula-based questions before DI sets." },
    { section: "Logical Reasoning (24 Qs)", target: "35 min — skip lengthy puzzles on the first pass, return if time remains." },
    { section: "Computer Programming (25 Qs)", target: "25 min — trace loops on paper, watch operator precedence." },
    { section: "Buffer", target: "5–10 min review; aim for a strong, balanced score across all four sections." },
  ],
  codingTimeSplit: [
    "Read the question carefully — note input/output format",
    "Trace sample inputs manually before coding",
    "Write the core logic first, then handle edge cases",
    "Test with empty, single-element and duplicate inputs",
    "Recheck operator precedence and loop boundaries before submitting",
  ],
  interviewProcess: [
    {
      title: "Technical Interview",
      points: [
        "Explain your final-year project: your role, challenges and tech stack.",
        "DSA: explain your approach for array/string/tree problems with complexity.",
        "OOP basics: inheritance, polymorphism, encapsulation with real examples.",
        "DBMS: normalisation, keys, and SQL queries (joins, GROUP BY, subqueries).",
        "OS: process vs thread, deadlock, scheduling algorithms.",
        "Networking: OSI layers, TCP vs UDP, DNS resolution.",
      ],
    },
    {
      title: "GD / Managerial Round",
      points: [
        "Current-affairs or technology-themed group discussion topics.",
        "Assessed on clarity, confidence, listening and structured argumentation.",
        "Avoid dominating the discussion; build on others' points constructively.",
        "Conclude with a clear summary if given the chance to close.",
      ],
    },
    {
      title: "HR Interview",
      points: [
        "Tell me about yourself; why NTT DATA?",
        "Strengths and weaknesses with evidence.",
        "A time you faced conflict in a team.",
        "Willingness to relocate and work flexible shifts.",
        "What do you know about NTT DATA's business and services?",
        "Where do you see yourself in five years?",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full Online Assessment", details: ["99 MCQs in 120 minutes with the exact section split", "Target a balanced score across all four sections"] },
    { title: "Mock 2 — Programming Output Sprint", details: ["30 output-prediction questions in 30 minutes", "Trace on paper; log every loop or pointer mistake"] },
    { title: "Mock 3 — DSA Practice Round", details: ["5 array/string/tree problems in 60 minutes", "Test with empty, single-element and duplicate inputs"] },
    { title: "Mock 4 — GD Simulation", details: ["One 15-minute group discussion with peers on a tech topic", "Record and review clarity, confidence and listening"] },
    { title: "Mock 5 — Interview Simulation", details: ["20 min technical + project deep dive", "10 min HR covering relocation, shifts and motivation"] },
  ],
  finalChecklist: [
    "Must-do: percentages, profit & loss, SI/CI, time & work, speed-time-distance formulas memorised",
    "Must-do: 20+ programming output traces solved correctly under time",
    "Must-do: OSI layers, TCP vs UDP, DNS resolution, IP addressing basics",
    "Must-do: arrays, strings, trees, sorting and searching coded from memory",
    "Must-do: project story, OOP pillars and DBMS normalisation ready for the interview",
    "Should-do: OS scheduling algorithms and deadlock conditions revised",
    "Should-do: GD practice on current technology and business topics",
    "Documents: consistent name and details across academic records and application form",
  ],
  faqs: [
    {
      q: "What is the NTT DATA Software Engineer Associate exam pattern in 2026?",
      a: "An online assessment with 99 MCQs (25 English, 25 Quant, 24 Logical Reasoning, 25 Computer Programming) in approximately 120–130 minutes, followed by a GD/managerial round, a technical interview and an HR interview.",
    },
    {
      q: "How is the Computer Programming section different from Quant or Reasoning?",
      a: "It focuses on output prediction, loops, recursion, pointers, arrays, strings and time/space complexity rather than general aptitude, and typically has 25 questions in 25 minutes.",
    },
    {
      q: "Is there negative marking in the NTT DATA assessment?",
      a: "Rules vary by batch and platform, so always confirm from your official assessment email or instructions screen before starting.",
    },
    {
      q: "What is asked in the NTT DATA technical interview?",
      a: "Your final-year project, DSA problem-solving approach, OOP concepts, DBMS normalisation and SQL queries, OS scheduling/deadlock, and basic networking concepts like OSI layers and TCP vs UDP.",
    },
    {
      q: "How important is the GD/managerial round?",
      a: "It is an elimination stage that tests communication, confidence, teamwork and structured reasoning — treat it with the same seriousness as the technical interview.",
    },
    {
      q: "Which programming languages can I use for the technical assessment?",
      a: "The Computer Programming MCQ section is language-agnostic (concepts in C, C++, Java or Python), while the interview typically lets you choose your strongest language for coding discussions.",
    },
  ],
};
