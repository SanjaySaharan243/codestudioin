import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Accenture (ASE / AASC / AEH) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/accenture
 */
export const accenture: ExamPrepCompany = {
  slug: "accenture",
  name: "Accenture",
  domain: "accenture.com",
  brandColor: "#A100FF",
  category: "Consulting / IT Services",
  role: "ASE ₹4.19–4.64 LPA · AASC ₹5.90–6.51 LPA · AEH ₹11.18 LPA",
  examMode: "HirePro (Cognitive + Technical MCQ, Coding, AI Communication, Interview)",
  totalSummary:
    "90 MCQs / 90 min + 2 coding problems / 45 min + communication assessment / 30 min + technical & HR interview (20–30 min)",
  seoTitle: "Accenture ASE, AASC & AEH Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Accenture 2026 guide: 4-round hiring process, 90-question cognitive & technical MCQ split, coding round difficulty by role (ASE/AASC/AEH), communication assessment sections, PYQs, formulas, code solutions and a 6-week prep plan.",
  h1: "Accenture ASE, AASC & AEH — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "Accenture's hiring process runs on HirePro across four rounds — a 90-minute cognitive + technical MCQ test, a 45-minute coding round, a 30-minute AI communication assessment and a combined technical + HR interview. This guide breaks down every section, the role-wise coding difficulty for ASE, AASC and AEH, previous-year question patterns, formulas, ready code in Python and C++, and a week-by-week plan.",
  examStructure: [
    { name: "Round 1 — Cognitive & Technical Assessment", questions: "90 (50 Cognitive + 40 Technical)", time: "90 min", type: "MCQ", difficulty: "Elimination" },
    { name: "Round 2 — Coding Assessment", questions: "2 problems", time: "45 min", type: "Coding", difficulty: "Elimination" },
    { name: "Round 3 — Communication Assessment", questions: "~20–25 tasks across 6 sections", time: "30 min", type: "AI speaking & listening", difficulty: "Non-elimination (score counts)" },
    { name: "Round 4 — Technical + HR Interview", questions: "Varies", time: "20–30 min", type: "Interview", difficulty: "Elimination" },
  ],
  syllabusSections: [
    {
      section: "1. Round 1 — Section-wise Distribution (90 Qs / 90 min)",
      groups: [
        { title: "English Ability (17 Qs)", items: ["Reading comprehension", "Synonyms & antonyms", "Sentence correction", "Para jumbles", "Error detection"] },
        { title: "Critical Reasoning & Problem Solving (18 Qs)", items: ["Logical reasoning", "Data interpretation", "Sequences & series", "Blood relations", "Directions"] },
        { title: "Abstract Reasoning (15 Qs)", items: ["Pattern recognition", "Figure series", "Analogies", "Odd-one-out"] },
        { title: "Common Applications & MS Office (12 Qs)", items: ["MS Word formatting", "Excel formulas & functions", "PowerPoint basics", "Common shortcuts"] },
        { title: "Pseudo Code (18 Qs)", items: ["Output prediction", "Loops & nested loops", "Conditionals", "Unary / binary operators", "Basic algorithms"] },
        { title: "Networking, Security & Cloud (10 Qs)", items: ["OSI model", "TCP/IP", "IP addressing", "Cloud service models", "Security concepts"] },
      ],
    },
    {
      section: "2. Quantitative Aptitude",
      groups: [
        { title: "Arithmetic", items: ["Number systems, HCF & LCM", "Percentages", "Profit & loss", "Simple and compound interest", "Time & work, pipes & cisterns", "Speed, time & distance"] },
        { title: "Advanced", items: ["Permutations & combinations", "Probability", "Averages & ratios", "Data interpretation sets"] },
      ],
    },
    {
      section: "3. Logical Reasoning",
      groups: [
        { title: "Core topics", items: ["Seating arrangements (linear, circular)", "Blood relations", "Coding–decoding", "Series completion", "Data sufficiency", "Statements & conclusions"] },
      ],
    },
    {
      section: "4. Technical MCQ Areas",
      groups: [
        { title: "Pseudo Code", items: ["for / while loops", "Nested loops", "Increment & decrement operators", "Conditional statements", "Array and string traces"] },
        { title: "Networking", items: ["OSI 7 layers", "TCP vs UDP", "IP classes and subnetting basics", "HTTP / HTTPS", "DNS"] },
        { title: "Cloud", items: ["SaaS, PaaS, IaaS", "Public vs private vs hybrid cloud", "Basic AWS / Azure concepts"] },
        { title: "Security", items: ["Firewalls", "Encryption", "Authentication", "Phishing and malware"] },
        { title: "MS Office", items: ["Excel: VLOOKUP, SUMIF, COUNTIF, IF", "Word formatting", "PowerPoint shortcuts"] },
      ],
    },
    {
      section: "5. Round 2 — Coding by Role",
      groups: [
        { title: "ASE (Easy + Easy-Medium)", items: ["Arrays", "Strings", "Basic math", "Pattern printing"] },
        { title: "AASC (Easy-Medium + Medium-Hard)", items: ["Array + string combinations", "Sliding window", "Hashing", "Two pointers"] },
        { title: "AEH (Medium + Medium-Hard)", items: ["Dynamic programming", "Graphs", "Advanced data structures", "SQL + DSA combination"] },
        { title: "Allowed languages", items: ["C", "C++", "Java", "Python", ".NET"] },
      ],
    },
    {
      section: "6. Round 3 — Communication Assessment (6 sections, 30 min)",
      groups: [
        { title: "Reading Sentences (8)", items: ["Read aloud clearly", "~15 seconds per sentence"] },
        { title: "Listening & Repeat (16)", items: ["Listen and repeat exactly", "Focus on word order and endings"] },
        { title: "Short Q&A (24)", items: ["One or two word answers", "~10 seconds each"] },
        { title: "Sentence Building (10)", items: ["Rearrange jumbled words", "~20 seconds each"] },
        { title: "Story Retelling (3)", items: ["Summarise a short story in 30 seconds", "Capture who, what, when, where, outcome"] },
        { title: "Speaking on a Topic (2)", items: ["Speak for 40 seconds", "Structure: intro → 2 points → conclusion"] },
      ],
    },
    {
      section: "7. Documentation & Eligibility Reminders",
      groups: [
        {
          title: "Before the drive",
          items: [
            "PAN card is mandatory and the photo must match Aadhaar",
            "Name must be consistent across academic documents, PAN and the registration form",
            "Declare an internship only if you hold the offer letter, certificate and salary slips",
            "Highlight certifications only if relevant (Salesforce, ServiceNow, Pega)",
            "Internships give no salary advantage and do not fast-track role allocation",
          ],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Pseudo code tracing", detail: "18 questions — loop tracing, nested loops, increment/decrement operators and output prediction dominate the technical half." },
    { topic: "Arithmetic core", detail: "Percentages, profit & loss, SI/CI, time & work and speed–time–distance repeat every slot." },
    { topic: "Abstract reasoning", detail: "Figure series, analogies and odd-one-out; speed matters more than depth (15 questions in ~10 minutes)." },
    { topic: "Excel functions", detail: "SUMIF, VLOOKUP, COUNTIF and shortcut keys such as Ctrl+Alt+V and Ctrl+Shift+L." },
    { topic: "Networking basics", detail: "OSI layer responsibilities, port numbers (80, 443, 21, 53), TCP vs UDP and DNS resolution." },
    { topic: "Array & string coding", detail: "Count odd/even, second largest, reverse, palindrome, anagram, Kadane's max subarray and array rotation." },
    { topic: "SQL for AEH", detail: "Second-highest salary via subquery, joins, GROUP BY with HAVING and query optimisation." },
    { topic: "Project deep dive", detail: "Every interview starts from the final-year project — role, stack, architecture and hardest bug." },
  ],
  resources: [
    {
      group: "Aptitude & Reasoning",
      links: [
        { label: "IndiaBIX Aptitude (free)", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta Accenture dashboard", url: "https://prepinsta.com/accenture/" },
      ],
    },
    {
      group: "Technical MCQs",
      links: [
        { label: "GFG Networking MCQs", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
        { label: "GFG Cloud Computing basics", url: "https://www.geeksforgeeks.org/cloud-computing/" },
        { label: "GFG Pseudo code practice", url: "https://www.geeksforgeeks.org/accenture-pseudo-code-questions/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode (filter by company: Accenture)", url: "https://leetcode.com/problemset/all/" },
        { label: "GFG Accenture coding questions", url: "https://www.geeksforgeeks.org/accenture-coding-questions/" },
        { label: "HackerRank easy–medium problems", url: "https://www.hackerrank.com/domains/algorithms" },
      ],
    },
    {
      group: "Communication assessment",
      links: [
        { label: "Duolingo English Test practice (similar format)", url: "https://englishtest.duolingo.com/practice" },
        { label: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
      ],
    },
    {
      group: "Interview experiences",
      links: [
        { label: "GFG Accenture interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/accenture/" },
        { label: "LinkedIn — search 'Accenture interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=accenture%20interview%20experience" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy — ASE level (10)",
      items: [
        "Count odd and even numbers in an array",
        "Reverse a string without built-ins",
        "Check whether a string is a palindrome",
        "Find the second largest and second smallest element",
        "Sum of digits of a number",
        "Factorial using recursion",
        "Fibonacci series up to n terms",
        "Check Armstrong numbers in a range",
        "Count vowels and consonants",
        "Pattern printing — pyramid, diamond, number triangle",
      ],
    },
    {
      group: "Medium — AASC level (10)",
      items: [
        "Two Sum and Three Sum variants",
        "Maximum subarray sum (Kadane's algorithm)",
        "Longest substring without repeating characters",
        "Rotate an array by k positions",
        "Merge two sorted arrays",
        "Valid parenthesis check",
        "Find duplicates in an array",
        "Longest palindromic substring",
        "Maximum product subarray",
        "Next permutation / container with most water",
      ],
    },
    {
      group: "Hard — AEH level (8)",
      items: [
        "Longest common subsequence (DP)",
        "0/1 knapsack",
        "Coin change — minimum coins",
        "Graph traversal: BFS and DFS",
        "Shortest path (Dijkstra basics)",
        "Sliding window — longest substring with k distinct characters",
        "Trie insert and search",
        "Segment tree range sum",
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
        "Count occurrences of each character",
        "Reverse words in a sentence",
        "Anagram check using sorting and hashing",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Pseudo code PYQs",
      items: [
        "for i = 1 to 5: if i % 2 == 0 then print(i) — Output: 2 4",
        "x = 5; for i = 1 to 3: x = x + i — Output: 11",
        "Nested loop star and number pattern output prediction",
        "Trace a while loop with a decrementing counter and an early break",
        "Predict output when a unary operator is used inside an array index",
      ],
    },
    {
      group: "Networking / Cloud / Security MCQs",
      items: [
        "Which OSI layer handles routing? → Network layer",
        "HTTP uses which port? → 80 (HTTPS → 443, FTP → 21, DNS → 53)",
        "What does DNS do? → Resolves a domain name to an IP address",
        "Which model gives ready-to-use software? → SaaS",
        "Which IP class covers 192–223? → Class C",
      ],
    },
    {
      group: "MS Office MCQs",
      items: [
        "Excel formula for a conditional sum → SUMIF",
        "Shortcut for paste special → Ctrl + Alt + V",
        "Enable filters in Excel → Ctrl + Shift + L",
        "Lookup a value in a table → VLOOKUP(lookup_value, table_array, col_index, FALSE)",
        "Undo and redo → Ctrl + Z and Ctrl + Y",
      ],
    },
    {
      group: "Quant worked examples",
      items: [
        "Salary rises ₹50,000 → ₹60,000: increase = (10000/50000)×100 = 20%",
        "+20% then −20% net change = 20 − 20 − 400/100 = −4%",
        "CP ₹800, SP ₹1000 → profit % = (200/800)×100 = 25%",
        "Sold at 20% loss for ₹640 → CP = 640×100/80 = ₹800",
        "120 km at 60 km/hr, return at 40 km/hr → average = 2×60×40/100 = 48 km/hr",
        "A in 10 days, B in 15 days → together 1/10 + 1/15 = 1/6 → 6 days",
        "Two dice, P(sum = 7) = 6/36 = 1/6",
      ],
    },
    {
      group: "HR questions",
      items: [
        "Tell me about yourself",
        "Why Accenture? What do you know about our business?",
        "Strengths and weaknesses",
        "Describe a time you faced conflict in a team",
        "Are you willing to relocate and work night shifts?",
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
      category: "Subqueries (AEH favourites)",
      queries: [
        { label: "Second-highest salary", sql: "SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);" },
        { label: "Employees above the overall average", sql: "SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "WHERE vs HAVING?", a: "WHERE filters rows before grouping; HAVING filters groups after GROUP BY and may use aggregates." },
    { q: "INNER JOIN vs LEFT JOIN?", a: "INNER keeps only matching rows; LEFT keeps all left-table rows with NULLs where there is no match." },
    { q: "What is normalisation?", a: "Structuring tables through 1NF, 2NF, 3NF and BCNF to remove redundancy and update anomalies." },
    { q: "Primary key vs unique key?", a: "Primary key: one per table, never NULL. Unique key: several allowed and may hold one NULL." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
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
    { term: "Constructor", detail: "Initialises an object; __init__ in Python, same-name method in C++/Java; can be overloaded." },
    { term: "Virtual functions", detail: "Enable runtime dispatch in C++; mark overrides with the override keyword." },
    { term: "Time complexity basics", detail: "Linear search O(n), binary search O(log n), bubble/selection/insertion O(n²), quicksort O(n log n) average." },
  ],
  oopSnippets: [
    {
      title: "1. Binary search (C++)",
      language: "cpp",
      code: "int binarySearch(int arr[], int n, int target) {\n    int left = 0, right = n - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (arr[mid] == target) return mid;\n        else if (arr[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}",
    },
    {
      title: "2. Kadane's maximum subarray (C++)",
      language: "cpp",
      code: "int maxSubArraySum(int arr[], int n) {\n    int maxSum = arr[0], cur = arr[0];\n    for (int i = 1; i < n; i++) {\n        cur = max(arr[i], cur + arr[i]);\n        maxSum = max(maxSum, cur);\n    }\n    return maxSum;\n}",
    },
    {
      title: "3. Two Sum with hashing (C++)",
      language: "cpp",
      code: "vector<int> twoSum(int arr[], int n, int target) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < n; i++) {\n        int complement = target - arr[i];\n        if (seen.count(complement)) return {seen[complement], i};\n        seen[arr[i]] = i;\n    }\n    return {};\n}",
    },
    {
      title: "4. Array rotation by k (C++)",
      language: "cpp",
      code: "void rotateArray(int arr[], int n, int k) {\n    k = k % n;\n    auto rev = [&](int s, int e) {\n        while (s < e) swap(arr[s++], arr[e--]);\n    };\n    rev(0, n - 1);\n    rev(0, k - 1);\n    rev(k, n - 1);\n}",
    },
    {
      title: "5. Second largest element (C++)",
      language: "cpp",
      code: "int secondLargest(int arr[], int n) {\n    if (n < 2) return -1;\n    int first = INT_MIN, second = INT_MIN;\n    for (int i = 0; i < n; i++) {\n        if (arr[i] > first) { second = first; first = arr[i]; }\n        else if (arr[i] > second && arr[i] != first) second = arr[i];\n    }\n    return second == INT_MIN ? -1 : second;\n}",
    },
    {
      title: "6. Palindrome and anagram checks (C++)",
      language: "cpp",
      code: "bool isPalindrome(string s) {\n    int l = 0, r = s.size() - 1;\n    while (l < r) if (s[l++] != s[r--]) return false;\n    return true;\n}\n\nbool isAnagram(string a, string b) {\n    if (a.size() != b.size()) return false;\n    sort(a.begin(), a.end());\n    sort(b.begin(), b.end());\n    return a == b;\n}",
    },
    {
      title: "7. Prime check, GCD and Armstrong (C++)",
      language: "cpp",
      code: "bool isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;\n    return true;\n}\n\nint gcd(int a, int b) {\n    while (b) { int t = b; b = a % b; a = t; }\n    return a;\n}\n\nbool isArmstrong(int n) {\n    int original = n, sum = 0;\n    while (n > 0) { int d = n % 10; sum += d * d * d; n /= 10; }\n    return sum == original;\n}",
    },
    {
      title: "8. Bubble / selection / insertion sort (Python)",
      language: "cpp",
      code: "def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr\n\ndef selection_sort(arr):\n    for i in range(len(arr)):\n        m = i\n        for j in range(i + 1, len(arr)):\n            if arr[j] < arr[m]:\n                m = j\n        arr[i], arr[m] = arr[m], arr[i]\n    return arr\n\ndef insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key, j = arr[i], i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n    return arr",
    },
    {
      title: "9. Strings and missing number (Python)",
      language: "cpp",
      code: "def count_vowels_consonants(s):\n    vowels = set('aeiouAEIOU')\n    v = c = 0\n    for ch in s:\n        if ch.isalpha():\n            if ch in vowels: v += 1\n            else: c += 1\n    return v, c\n\ndef reverse_words(s):\n    return ' '.join(s.split()[::-1])\n\ndef find_missing(arr, n):\n    return n * (n + 1) // 2 - sum(arr)",
    },
    {
      title: "10. OOP — inheritance, polymorphism, encapsulation (Python)",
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
      title: "Computer Networks",
      points: [
        "OSI layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.",
        "TCP (connection-oriented, reliable) versus UDP (connectionless, fast).",
        "Ports: HTTP 80, HTTPS 443, FTP 21, SMTP 25, DNS 53.",
        "IPv4 classes: A 1–126, B 128–191, C 192–223.",
        "DNS resolution flow and the three-way handshake.",
      ],
    },
    {
      title: "Cloud & Security",
      points: [
        "IaaS = raw infrastructure (AWS EC2); PaaS = development platform (Heroku, App Engine); SaaS = ready software (Gmail, Salesforce).",
        "Deployment models: public, private and hybrid cloud.",
        "Firewalls, encryption and authentication fundamentals.",
        "Common threats: phishing, malware, social engineering.",
      ],
    },
    {
      title: "Role-wise expectations",
      points: [
        "ASE (₹4.19–4.64 LPA): project explanation, OOP basics, DBMS normalisation and simple whiteboard coding.",
        "AASC (₹5.90–6.51 LPA): medium DSA approaches, indexing and transactions, virtual memory, scenario design questions.",
        "AEH (₹11.18 LPA): DP and graphs with complexity analysis, system design basics, complex SQL, full-stack awareness.",
        "Role allocation depends on coding-round performance, overall score, interview and academic profile.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1–2",
      title: "Aptitude & Reasoning Foundation",
      daily: ["50 quantitative questions", "50 reasoning questions", "Revise one formula sheet section", "10 abstract-reasoning puzzles"],
      goal: "Finish percentages, profit & loss, SI/CI, time & work, speed–time–distance, permutations, seating arrangements and blood relations.",
    },
    {
      week: "Week 3",
      title: "Technical MCQs",
      daily: ["20+ pseudo-code output questions", "OSI model and protocol revision", "Cloud and security definitions", "Excel formulas and shortcuts"],
      goal: "Be able to trace any loop in under a minute and answer networking/cloud MCQs from memory.",
    },
    {
      week: "Week 4–5",
      title: "Coding — Role Specific",
      daily: [
        "ASE: 5 array/string/math problems and one pattern",
        "AASC: 3 medium problems using sliding window, two pointers or hashing",
        "AEH: 2 DP or graph problems plus 3 SQL queries and one frontend task",
      ],
      goal: "ASE 50+ easy problems; AASC 30+ medium problems; AEH 15+ DP and 10+ graph problems with SQL joins and subqueries.",
    },
    {
      week: "Week 6",
      title: "Communication + Mock Interviews",
      daily: ["Read a news article aloud for 20 minutes", "Record HR answers and review fillers", "One peer mock interview", "One full timed simulation"],
      goal: "Clear speech with no fillers, a crisp project story, and two full 90-MCQ + 2-coding simulations completed.",
    },
  ],
  examDayStrategy: [
    { section: "English (17 Qs)", target: "15 min — skim passages, answer direct questions first." },
    { section: "Critical Reasoning (18 Qs)", target: "20 min — skip lengthy DI sets on the first pass." },
    { section: "Abstract Reasoning (15 Qs)", target: "10 min — quick pattern recognition, never over-think." },
    { section: "MS Office (12 Qs)", target: "8 min — direct factual questions, bank them fast." },
    { section: "Pseudo Code (18 Qs)", target: "25 min — trace on paper and watch loop conditions." },
    { section: "Networking / Cloud (10 Qs)", target: "12 min — eliminate obvious wrong options." },
    { section: "Buffer", target: "2–3 min review; aim for roughly 70–75% to unlock the coding round." },
  ],
  codingTimeSplit: [
    "Read both problems — ~3 min",
    "Solve the easier problem first — ~20 min",
    "Second problem — ~20 min",
    "Edge cases and re-runs — ~2 min",
    "Solving both problems raises the chance of AASC / AEH mapping",
  ],
  interviewProcess: [
    {
      title: "Technical Interview — ASE",
      points: [
        "Explain your final-year project: your role, challenges and tech stack.",
        "OOP basics: inheritance, polymorphism, encapsulation with examples.",
        "DBMS: normalisation and SQL queries (joins, GROUP BY).",
        "OS: process vs thread, deadlock, scheduling algorithms.",
        "Simple whiteboard coding: array manipulation or string reversal.",
      ],
    },
    {
      title: "Technical Interview — AASC",
      points: [
        "Project deep dive with architecture discussion.",
        "DSA: explain the approach for medium problems (sliding window, two pointers).",
        "DBMS: indexing, transactions and ACID properties.",
        "OS: virtual memory, paging and segmentation.",
        "Scenario based: 'How would you design X?'",
      ],
    },
    {
      title: "Technical Interview — AEH",
      points: [
        "Advanced project discussion: scalability and optimisation decisions.",
        "DSA: DP, graphs and trees with complexity analysis.",
        "System design basics: microservices, load balancing, caching.",
        "SQL: complex joins, subqueries and optimisation.",
        "Optimise a given solution and discuss time/space trade-offs.",
      ],
    },
    {
      title: "HR Interview — all roles",
      points: [
        "Tell me about yourself; why Accenture?",
        "Strengths and weaknesses with evidence.",
        "A time you faced conflict in a team.",
        "Willingness to relocate and work night shifts.",
        "What do you know about Accenture's business?",
        "Where do you see yourself in five years?",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full Round 1", details: ["90 MCQs in 90 minutes with the exact section split", "Target 70–75% overall with no section left blank"] },
    { title: "Mock 2 — Pseudo Code Sprint", details: ["30 output-prediction questions in 35 minutes", "Trace on paper; log every loop mistake"] },
    { title: "Mock 3 — Coding Round", details: ["2 problems in 45 minutes at your target role's difficulty", "Test with empty, single-element and duplicate inputs"] },
    { title: "Mock 4 — Communication Simulation", details: ["8 reading + 16 repeat + 24 Q&A + 10 sentence building + 3 retelling + 2 topics", "30 minutes, recorded and reviewed for fillers"] },
    { title: "Mock 5 — Interview Simulation", details: ["20 min technical + project", "10 min HR covering shifts, relocation and motivation"] },
  ],
  finalChecklist: [
    "Must-do: percentages, profit & loss, SI/CI, time & work, speed–time–distance formulas memorised",
    "Must-do: 20+ pseudo-code traces solved correctly under time",
    "Must-do: OSI layers, port numbers, TCP vs UDP, IaaS/PaaS/SaaS",
    "Must-do: arrays, strings, sorting, searching and math problems coded from memory",
    "Must-do: project story, OOP pillars and DBMS normalisation ready for the interview",
    "Should-do: sliding window, two pointers, hashing (AASC) and DP, graphs, SQL (AEH)",
    "Should-do: Excel formulas — SUMIF, VLOOKUP, COUNTIF — and common shortcuts",
    "Documents: PAN card matching Aadhaar, consistent name across all records, internship proof if declared",
  ],
  faqs: [
    {
      q: "What is the Accenture exam pattern in 2026?",
      a: "Four rounds on HirePro: Round 1 cognitive + technical assessment (90 MCQs in 90 minutes), Round 2 coding (2 problems in 45 minutes), Round 3 AI communication assessment (about 30 minutes, non-elimination but scored) and Round 4 a combined technical + HR interview of 20–30 minutes.",
    },
    {
      q: "How many marks are needed to unlock the Accenture coding round?",
      a: "Roughly 70–75% overall with sectional cutoffs. There are no individual section timers in Round 1, but each section has its own cutoff, so no section can be skipped.",
    },
    {
      q: "What is the difference between ASE, AASC and AEH?",
      a: "ASE (₹4.19–4.64 LPA) is the standard entry role with an easier coding round; AASC (₹5.90–6.51 LPA) expects medium-difficulty coding and stronger DSA; AEH (₹11.18 LPA) expects full-stack plus DSA and SQL with system-design awareness. Role mapping follows coding performance, overall score, interview and academic profile.",
    },
    {
      q: "Is the Accenture communication assessment an elimination round?",
      a: "No, it is non-elimination — but the score is added to your final interview score, so it directly affects role allocation.",
    },
    {
      q: "Which languages are allowed in the Accenture coding round?",
      a: "C, C++, Java, Python and .NET.",
    },
    {
      q: "Does an internship give a salary advantage at Accenture?",
      a: "No. Internships do not fast-track you or raise the package. Declare one only if you have the offer letter, certificate and salary slips, since documentation is verified.",
    },
  ],
};
