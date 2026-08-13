import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * DXC Technology (Associate Professional / Apprentice) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/dxc
 */
export const dxc: ExamPrepCompany = {
  slug: "dxc",
  name: "DXC Technology",
  domain: "dxc.com",
  brandColor: "#5F249F",
  category: "IT Services",
  role: "Associate Professional / Apprentice (Fresher)",
  examMode: "AMCAT-style Online Assessment + Automata Fix + WriteX Essay + Technical/HR Interview",
  totalSummary: "61 MCQs (English, Logical, Quant, Programming) + Automata Fix + WriteX essay in ~100 minutes",
  seoTitle: "DXC Technology Associate Professional & Apprentice Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete DXC Technology 2026 guide: 100-minute AMCAT-style assessment covering English, Logical, Quant, Programming MCQs, Automata Fix debugging and WriteX essay, plus technical + HR interview prep, PYQs, formulas, code snippets and a week-wise plan.",
  h1: "DXC Technology Associate Professional & Apprentice — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "DXC Technology's fresher hiring uses an AMCAT-style online assessment — English Ability, Logical Ability, Quantitative Ability, Computer Programming MCQs, Automata Fix debugging and a WriteX essay — followed by technical and HR interviews. This guide breaks down every section, the Associate Professional vs Apprentice emphasis, previous-year question patterns, formulas, debugging checklists and a week-by-week plan.",
  examStructure: [
    { name: "English Ability", questions: "12", time: "15 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "Logical Ability", questions: "14", time: "14 min", type: "MCQ", difficulty: "Medium" },
    { name: "Quantitative Ability", questions: "16", time: "16 min", type: "MCQ", difficulty: "Medium" },
    { name: "Computer Programming MCQs", questions: "12", time: "15 min", type: "MCQ", difficulty: "Medium" },
    { name: "Automata Fix", questions: "7", time: "20 min", type: "Debugging / Coding", difficulty: "Medium–Hard" },
    { name: "WriteX Essay", questions: "1 topic", time: "20 min", type: "Essay Writing", difficulty: "Non-elimination (scored)" },
    { name: "Technical + HR Interview", questions: "Varies", time: "20–30 min", type: "Interview", difficulty: "Elimination" },
  ],
  syllabusSections: [
    {
      section: "1. Online Assessment — Section-wise Distribution (61 MCQs + Essay / ~100 min)",
      groups: [
        { title: "English Ability (12 Qs)", items: ["Reading comprehension", "Vocabulary, synonyms & antonyms", "Sentence completion & improvement", "Error spotting", "Para jumbles", "Idioms & phrasal verbs", "Articles, prepositions, tenses"] },
        { title: "Logical Ability (14 Qs)", items: ["Coding-decoding", "Number & letter series", "Analogy & odd one out", "Blood relations", "Direction sense", "Seating & data arrangements", "Syllogisms, inequalities", "Data sufficiency & interpretation"] },
        { title: "Quantitative Ability (16 Qs)", items: ["Number system, HCF & LCM", "Simplification, surds & indices", "Equations, percentages", "Profit/loss/discount, partnership", "Averages, mixtures & allegations", "SI/CI, time & work, pipes & cisterns", "Time-speed-distance", "Permutation, combination, probability"] },
        { title: "Computer Programming MCQs (12 Qs)", items: ["Variables, data types, operators", "Conditions & loops", "Functions, arrays, strings, pointers", "Recursion, searching, sorting", "Pattern programming", "Output prediction & compilation", "Time complexity, OOP basics"] },
        { title: "Automata Fix (7 tasks)", items: ["Debugging broken code", "Completing missing code", "Reusing existing functions", "Correcting syntax and logical errors", "Implementing a small function", "Arrays, strings, loops, conditions", "Choice among C, C++ and Java"] },
        { title: "WriteX Essay (1 topic, 20 min)", items: ["Structured argument writing", "Introduction, main argument, counterpoint, conclusion", "Topics: AI & employment, remote work, cybersecurity, automation and jobs"] },
      ],
    },
    {
      section: "2. Core Computer Science (Interview Stage)",
      groups: [
        { title: "Data Structures & Algorithms", items: ["Arrays, strings, linked lists", "Stacks, queues, hashing", "Trees, BSTs, graphs (basic)", "Sorting & searching", "Recursion and basic DP"] },
        { title: "OOP", items: ["Classes & objects", "Inheritance & polymorphism", "Encapsulation & abstraction", "Access specifiers", "Virtual/static", "Abstract class vs interface"] },
        { title: "DBMS & SQL", items: ["ER model, normalisation", "Keys: primary, unique, foreign", "SQL joins (inner, left, right, full)", "Subqueries, aggregate functions", "GROUP BY / HAVING"] },
        { title: "Operating Systems", items: ["Process & threads", "Scheduling algorithms", "Deadlock conditions", "Memory management", "Paging & virtual memory"] },
        { title: "Programming Concepts", items: ["C/C++/Java basics", "Pointers (C++)", "Memory layout", "Recursion", "Time complexity basics"] },
      ],
    },
    {
      section: "3. Selection Process",
      groups: [
        {
          title: "Stages",
          items: [
            "Application screening — eligibility, academics, resume and skills",
            "Online assessment — aptitude, English, programming, debugging and writing",
            "Technical interview — programming, DSA, OOP, DBMS, OS, networks and project",
            "HR / behavioural interview — communication, flexibility, relocation and fit",
            "Offer and onboarding — background verification and joining formalities",
          ],
        },
      ],
    },
    {
      section: "4. Associate Professional vs Apprentice",
      groups: [
        {
          title: "Preparation emphasis",
          items: [
            "Associate Professional: aptitude, programming, Automata Fix, technical interview and project depth",
            "Apprentice: aptitude, English, programming basics, communication and learning attitude",
            "Higher package track: strong programming, debugging and technical-interview performance",
            "Package can vary by hiring drive, location and whether it is a direct role or apprenticeship-to-employment route",
          ],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Automata Fix debugging", detail: "Fixing broken code, correcting logical/syntax errors and completing missing functions in C, C++ or Java is the highest-weightage section for Associate Professional roles." },
    { topic: "Output tracing", detail: "Integer division, modulus, pre/post increment, nested loops, pointer arithmetic and short-circuit evaluation dominate the programming MCQs." },
    { topic: "Arithmetic core", detail: "Percentages, profit & loss, SI/CI, time & work and time-speed-distance repeat every slot." },
    { topic: "Logical series & coding-decoding", detail: "Number/letter series, coding-decoding and blood relations are near-guaranteed each drive." },
    { topic: "WriteX essay structure", detail: "A clear introduction, main argument, counterpoint/example and practical conclusion scores far better than unstructured writing." },
    { topic: "SQL joins", detail: "Inner, left, right, full outer joins and primary vs unique key distinctions are staple technical-interview questions." },
    { topic: "OOP theory + code", detail: "Encapsulation structure, access specifiers, abstract vs interface, with real-life examples." },
    { topic: "Project deep dive", detail: "Every technical interview starts from the final-year project — role, stack, architecture and hardest bug." },
  ],
  resources: [
    {
      group: "Aptitude & Verbal",
      links: [
        { label: "IndiaBIX (Quant, Logical, Verbal)", url: "https://www.indiabix.com" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta DXC dashboard", url: "https://prepinsta.com/dxc-technology/" },
      ],
    },
    {
      group: "Computer Programming & CS",
      links: [
        { label: "GFG Data Structures & Algorithms", url: "https://www.geeksforgeeks.org/data-structures/" },
        { label: "GFG OOPs", url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/" },
        { label: "GFG DBMS & SQL", url: "https://www.geeksforgeeks.org/dbms/" },
        { label: "GFG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/" },
      ],
    },
    {
      group: "Automata Fix / Debugging practice",
      links: [
        { label: "GFG debugging & output prediction", url: "https://www.geeksforgeeks.org/c-output-questions/" },
        { label: "HackerRank Debugging domain", url: "https://www.hackerrank.com/domains/algorithms" },
        { label: "Sanfoundry C/C++/Java MCQs", url: "https://www.sanfoundry.com/c-programming-questions-answers/" },
      ],
    },
    {
      group: "WriteX essay & interview experiences",
      links: [
        { label: "BBC Learning English (writing practice)", url: "https://www.bbc.co.uk/learningenglish" },
        { label: "GFG DXC interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/dxc-technology/" },
        { label: "LinkedIn — search 'DXC Technology interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=dxc%20technology%20interview%20experience" },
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
        "Frequency counter for each character",
        "Find the missing number using n(n+1)/2",
      ],
    },
    {
      group: "Medium — Arrays & Strings (10)",
      items: [
        "Two Sum using hashing",
        "Maximum subarray sum (Kadane's algorithm)",
        "Rotate an array by k positions",
        "Merge two sorted arrays",
        "Valid parenthesis check",
        "Find duplicates in an array",
        "Longest palindromic substring",
        "Anagram check using sorting and hashing",
        "Remove duplicates from a sorted array in-place",
        "Longest common prefix among N strings",
      ],
    },
    {
      group: "Automata Fix-style debugging (8)",
      items: [
        "Fix an off-by-one error in a loop boundary",
        "Fix a frequency counter that miscounts due to wrong array size",
        "Fix a recursive function missing a base case",
        "Fix a swap function passing by value instead of reference",
        "Fix an infinite loop caused by a missing increment",
        "Fix a string reversal function with an index error",
        "Fix a sorting function comparing the wrong indices",
        "Fix a class missing a constructor initialisation",
      ],
    },
    {
      group: "Fundamentals to code from memory (8)",
      items: [
        "Bubble, selection and insertion sort",
        "Linear and binary search",
        "Prime check in O(√n)",
        "GCD using the Euclidean algorithm",
        "Reverse words in a sentence",
        "Count occurrences of each character",
        "Check panagram (all 26 letters present)",
        "Stack-based valid bracket matching",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "English PYQs",
      items: [
        "Choose the correct sentence — 'Neither of the candidates is ready' is grammatically correct",
        "Closest meaning of 'mitigate' → Reduce the severity",
        "Logical arrangement: Requirements analysed → code written → code tested → application deployed",
        "A passage gives an example mainly to support or explain the central argument",
      ],
    },
    {
      group: "Logical PYQs",
      items: [
        "Series 3, 8, 15, 24, 35, ? → next term = 48",
        "DXC coded as EYD → CODE coded as DPEF",
        "Walk 5 km north, turn right 3 km, turn right 5 km → 3 km east of start",
        "All testers are engineers; some engineers are programmers → cannot conclude some testers are programmers",
      ],
    },
    {
      group: "Quantitative PYQs",
      items: [
        "A train 180 m long crosses a pole in 9 seconds → speed = 72 km/h",
        "Item marked 40% above cost, sold at 10% discount → profit = 26%",
        "A and B complete a job in 12 and 18 days → combined time = 7.2 days",
        "Series 2, 6, 12, 20, 30, ? → next term = 42",
        "Distinct arrangements of the word LEVEL → 30",
        "Bag has 5 red and 3 blue balls, draw 2 without replacement → P(both red) = 5/14",
      ],
    },
    {
      group: "Programming MCQ & Automata Fix PYQs",
      items: [
        "Which data structure follows LIFO? → Stack",
        "Which BST traversal produces sorted order? → Inorder",
        "Which normal form removes partial dependency? → Second Normal Form (2NF)",
        "int x=3; for(i=1;i<=3;i++) x*=i; cout<<x; → Output: 18",
        "Nested loop i from 0..n, j from i..n → time complexity O(n^2)",
        "if (x = 5) cout << \"Yes\"; → bug: = assigns 5 instead of comparing with ==",
        "Given a string, count frequency of each character and print the first non-repeating one — fix the broken frequency counter",
      ],
    },
    {
      group: "HR questions",
      items: [
        "Tell me about yourself",
        "Why DXC Technology? What do you know about our business?",
        "Strengths and weaknesses",
        "Describe a time you faced conflict in a team",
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
        { label: "RIGHT JOIN", sql: "SELECT e.name, d.department_name\nFROM employees e\nRIGHT JOIN departments d\n  ON e.dept_id = d.dept_id;" },
        { label: "FULL OUTER JOIN", sql: "SELECT e.name, d.department_name\nFROM employees e\nFULL OUTER JOIN departments d\n  ON e.dept_id = d.dept_id;" },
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
    { q: "Difference between INNER JOIN and LEFT JOIN?", a: "INNER keeps only matching rows from both tables; LEFT keeps all left-table rows with NULLs where there is no match." },
    { q: "What is normalisation?", a: "Structuring tables through 1NF, 2NF, 3NF and BCNF to remove redundancy and update anomalies." },
    { q: "Primary key vs unique key?", a: "Primary key: one per table, never NULL. Unique key: several allowed and may hold one NULL." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
    { q: "What is an ER model?", a: "A conceptual diagram representing entities, attributes and relationships before converting to relational tables." },
    { q: "What is an index?", a: "A lookup structure that speeds reads at the cost of storage and slower writes." },
    { q: "DELETE vs TRUNCATE vs DROP?", a: "DELETE removes selected rows and can be rolled back; TRUNCATE clears all rows quickly; DROP deletes the table itself." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Keep fields private and expose controlled accessors — e.g. a Bank class with a private balance and deposit()/getBalance()." },
    { term: "Abstraction", detail: "Show only what matters and hide implementation behind interfaces or abstract classes." },
    { term: "Inheritance", detail: "Derive Child from Parent to reuse behaviour and extend it with new methods." },
    { term: "Polymorphism", detail: "Compile-time overloading versus runtime overriding (virtual functions in C++, method overriding in Python/Java)." },
    { term: "Class vs object", detail: "A class is the blueprint; an object is an instance holding its own state." },
    { term: "Abstract class vs interface", detail: "An abstract class can have partial implementation; an interface (or pure abstract class) only declares behaviour." },
    { term: "Access specifiers", detail: "public, private and protected control visibility of members across classes and inheritance chains." },
    { term: "Static members", detail: "Belong to the class rather than any instance, shared across all objects." },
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
      code: "int a = 5, b = 2;\ncout << a / b << \" \" << a % b;\n// Output: 2 1",
    },
    {
      title: "3. Automata Fix — assignment vs comparison bug (C++)",
      language: "cpp",
      code: "// Buggy:\n// if (x = 5) cout << \"Yes\";\n// Fixed:\nif (x == 5) cout << \"Yes\";",
    },
    {
      title: "4. Automata Fix — frequency counter (C++)",
      language: "cpp",
      code: "char firstNonRepeating(string s) {\n    int freq[256] = {0};\n    for (char c : s) freq[(unsigned char)c]++;\n    for (char c : s) if (freq[(unsigned char)c] == 1) return c;\n    return '\\0';\n}",
    },
    {
      title: "5. Kadane's maximum subarray (C++)",
      language: "cpp",
      code: "int maxSubArraySum(int arr[], int n) {\n    int maxSum = arr[0], cur = arr[0];\n    for (int i = 1; i < n; i++) {\n        cur = max(arr[i], cur + arr[i]);\n        maxSum = max(maxSum, cur);\n    }\n    return maxSum;\n}",
    },
    {
      title: "6. Two Sum with hashing (C++)",
      language: "cpp",
      code: "vector<int> twoSum(int arr[], int n, int target) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < n; i++) {\n        int complement = target - arr[i];\n        if (seen.count(complement)) return {seen[complement], i};\n        seen[arr[i]] = i;\n    }\n    return {};\n}",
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
      title: "9. Panagram and vowel count (Python)",
      language: "cpp",
      code: "def is_panagram(s):\n    return set('abcdefghijklmnopqrstuvwxyz').issubset(set(s.lower()))\n\ndef count_vowels_consonants(s):\n    vowels = set('aeiouAEIOU')\n    v = c = 0\n    for ch in s:\n        if ch.isalpha():\n            if ch in vowels: v += 1\n            else: c += 1\n    return v, c",
    },
    {
      title: "10. OOP — inheritance, abstraction, encapsulation (Python)",
      language: "cpp",
      code: "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        pass\n\nclass Circle(Shape):\n    def __init__(self, r):\n        self.__r = r        # private\n\n    def area(self):\n        return 3.14159 * self.__r * self.__r",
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
        "Memory management basics and fragmentation.",
      ],
    },
    {
      title: "Computer Networks",
      points: [
        "OSI layers and their responsibilities.",
        "TCP (connection-oriented, reliable) versus UDP (connectionless, fast).",
        "Common ports: HTTP 80, HTTPS 443, FTP 21, DNS 53.",
        "DNS resolution flow and the three-way handshake.",
        "Basic firewall and encryption concepts.",
      ],
    },
    {
      title: "DBMS Essentials",
      points: [
        "ER model and normalisation up to BCNF.",
        "Primary, unique and foreign key distinctions.",
        "SQL joins: inner, left, right and full outer.",
        "Aggregate functions with GROUP BY and HAVING.",
        "ACID properties and transaction basics.",
      ],
    },
    {
      title: "Role-wise expectations",
      points: [
        "Associate Professional: strong Automata Fix debugging, solid programming MCQs and confident technical interview.",
        "Apprentice: aptitude, English fundamentals, basic programming and strong communication/learning attitude.",
        "WriteX essay quality reflects communication skill and is scored alongside interview performance.",
        "Package and role track depend on assessment scores, Automata Fix performance and interview evaluation.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1–2",
      title: "Aptitude, English & Logical Foundation",
      daily: ["40 quantitative questions", "40 logical reasoning questions", "15 English grammar/vocabulary questions", "Revise one formula sheet section"],
      goal: "Finish percentages, profit & loss, SI/CI, time & work, speed-time-distance, series, coding-decoding and blood relations.",
    },
    {
      week: "Week 3",
      title: "Computer Programming MCQs & Output Tracing",
      daily: ["20+ output-prediction questions", "Revise loops, recursion, pointers", "Practice operator precedence questions", "Basic OOP concept revision"],
      goal: "Be able to trace any loop or recursive call in under a minute and answer programming MCQs from memory.",
    },
    {
      week: "Week 4",
      title: "Automata Fix Debugging Practice",
      daily: ["3 debugging exercises in C/C++/Java", "Practice fixing loop boundary and array index bugs", "Practice implementing a small missing function", "Review common debugging checklist items"],
      goal: "Comfortably debug and complete 7 Automata Fix-style tasks within 20 minutes.",
    },
    {
      week: "Week 5",
      title: "DSA, DBMS, OS & WriteX Essay",
      daily: [
        "5 array/string problems from LeetCode/GFG",
        "Revise DBMS joins and write 3 SQL queries",
        "Revise OS scheduling and deadlock conditions",
        "Write one 20-minute WriteX practice essay",
      ],
      goal: "30+ easy-medium DSA problems solved, DBMS/OS fundamentals interview-ready, 3+ practice essays reviewed.",
    },
    {
      week: "Week 6",
      title: "Mock Interviews & Final Revision",
      daily: ["Record HR answers and review fillers", "One peer mock technical interview", "One full timed simulation of the assessment", "Revise the finalChecklist end-to-end"],
      goal: "A crisp project story, confident debugging speed, and one completed full-length mock assessment.",
    },
  ],
  examDayStrategy: [
    { section: "English Ability (12 Qs)", target: "15 min — answer direct vocabulary/grammar questions first." },
    { section: "Logical Ability (14 Qs)", target: "14 min — skip lengthy puzzles on the first pass, return if time remains." },
    { section: "Quantitative Ability (16 Qs)", target: "16 min — solve familiar formula-based questions before DI sets." },
    { section: "Computer Programming MCQs (12 Qs)", target: "15 min — trace loops on paper, watch operator precedence." },
    { section: "Automata Fix (7 tasks)", target: "20 min — fix compilation errors first, then logic errors." },
    { section: "WriteX Essay", target: "20 min — 2 min plan, 15 min write, 3 min proofread." },
  ],
  codingTimeSplit: [
    "Read the Automata Fix problem statement and existing code carefully — ~2 min",
    "Identify compilation errors first, then logic errors — ~5 min",
    "Implement the missing function or fix — ~8 min",
    "Test with empty, single-element and edge-case inputs — ~3 min",
    "Recheck loop boundaries, array indices and operator precedence — ~2 min",
  ],
  interviewProcess: [
    {
      title: "Technical Interview",
      points: [
        "Explain your final-year project: your role, challenges and tech stack.",
        "DSA: explain your approach for array/string problems with complexity.",
        "OOP basics: inheritance, polymorphism, encapsulation with real examples.",
        "DBMS: joins, normalisation, and SQL queries (GROUP BY, subqueries).",
        "OS: process vs thread, deadlock, scheduling algorithms.",
        "Debugging: walk through fixing a broken piece of code live.",
      ],
    },
    {
      title: "WriteX & Communication Assessment",
      points: [
        "Structure essays with introduction, main argument, counterpoint and conclusion.",
        "Avoid slang, unsupported statistics and overly long sentences.",
        "Practice common topics: AI & employment, remote work, cybersecurity, automation.",
        "Clarity and structure matter more than vocabulary complexity.",
      ],
    },
    {
      title: "HR Interview — all roles",
      points: [
        "Tell me about yourself; why DXC Technology?",
        "Strengths and weaknesses with evidence.",
        "A time you faced conflict in a team.",
        "Willingness to relocate and work flexible shifts.",
        "What do you know about DXC's business and services?",
        "Where do you see yourself in five years?",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full Online Assessment", details: ["61 MCQs + essay in 100 minutes with the exact section split", "Target a balanced score with no section left blank"] },
    { title: "Mock 2 — Programming Output Sprint", details: ["25 output-prediction questions in 25 minutes", "Trace on paper; log every loop or pointer mistake"] },
    { title: "Mock 3 — Automata Fix Practice", details: ["7 debugging tasks in 20 minutes at your target language", "Test with empty, single-element and edge-case inputs"] },
    { title: "Mock 4 — WriteX Simulation", details: ["One 20-minute timed essay on a random topic", "Review for structure, grammar and argument clarity"] },
    { title: "Mock 5 — Interview Simulation", details: ["20 min technical + project deep dive", "10 min HR covering shifts, relocation and motivation"] },
  ],
  finalChecklist: [
    "Must-do: percentages, profit & loss, SI/CI, time & work, speed-time-distance formulas memorised",
    "Must-do: 20+ programming output traces solved correctly under time",
    "Must-do: 10+ Automata Fix debugging exercises completed in C/C++/Java",
    "Must-do: arrays, strings, sorting and searching coded from memory",
    "Must-do: project story, OOP pillars and DBMS joins ready for the interview",
    "Should-do: 3+ WriteX practice essays written and reviewed for structure",
    "Should-do: OS scheduling algorithms and deadlock conditions revised",
    "Documents: resume, academic records and eligibility details consistent and verified",
  ],
  faqs: [
    {
      q: "What is the DXC Technology Associate Professional exam pattern in 2026?",
      a: "An AMCAT-style online assessment with 61 MCQs (12 English, 14 Logical, 16 Quant, 12 Programming), 7 Automata Fix debugging tasks and a WriteX essay, all within approximately 100 minutes, followed by technical and HR interviews.",
    },
    {
      q: "What is Automata Fix and why does it matter?",
      a: "Automata Fix is a debugging round where you fix broken code, complete missing functions or correct logical/syntax errors in C, C++ or Java. It is usually weighted more heavily than the programming MCQs for Associate Professional roles.",
    },
    {
      q: "What is the WriteX essay and how is it scored?",
      a: "WriteX is a 20-minute timed essay on a given topic, assessing structured writing and argumentation. It is scored and considered alongside the assessment and interview rather than being purely elimination-based.",
    },
    {
      q: "What is the difference between Associate Professional and Apprentice preparation?",
      a: "Associate Professional prep emphasizes aptitude, programming, Automata Fix and technical depth, while Apprentice prep emphasizes aptitude, English, programming basics and communication/learning attitude.",
    },
    {
      q: "Is there negative marking in the DXC assessment?",
      a: "Some past drives reported no negative marking, but rules can vary by batch and platform, so always confirm from your official assessment instructions before starting.",
    },
    {
      q: "Which languages are supported in the Automata Fix section?",
      a: "Reported DXC patterns commonly provide a choice among C, C++ and Java for Automata Fix tasks.",
    },
  ],
};
