import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Capgemini (Analyst / Software Engineer) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/capgemini
 */
export const capgemini: ExamPrepCompany = {
  slug: "capgemini",
  name: "Capgemini",
  domain: "capgemini.com",
  brandColor: "#0070AD",
  category: "IT Services",
  role: "Analyst & Software Engineer (Exceller-style hiring)",
  examMode: "Online assessment (Technical MCQ + Pseudocode, English, Game-based cognitive, PowerSkills, Coding) + Interviews",
  totalSummary: "~40 MCQs/pseudocode (40–50 min) + ~30 English (30 min) + 4 cognitive games (20–30 min) + PowerSkills (20–25 min) + 2 coding problems (45–90 min) + technical (20–35 min) + HR (10–20 min)",
  seoTitle: "Capgemini Analyst & Software Engineer Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Capgemini 2026 guide: 7-stage online assessment (technical MCQ/pseudocode, English, game-based cognitive ability, PowerSkills, coding), Analyst vs Software Engineer role mapping, coding questions, SQL/OOP/OS revision, PYQs and a 6-week prep plan.",
  h1: "Capgemini Analyst & Software Engineer — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "Capgemini's fresher hiring for Analyst and Software Engineer runs through a shared online assessment — technical MCQs and pseudocode, an English communication test, game-based cognitive ability, a PowerSkills behavioural section and two coding problems — followed by a technical interview and an HR interview. Role and package depend on your performance across every stage, not just clearing the cutoff. This guide covers every section, the syllabus, representative questions, ready code, SQL/OOP/OS revision and a week-by-week plan.",
  examStructure: [
    { name: "Round 1 — Technical MCQs & Pseudocode", questions: "~40", time: "40–50 min", type: "MCQ", difficulty: "Elimination" },
    { name: "Round 2 — English Communication", questions: "~30", time: "30 min", type: "MCQ / Listening", difficulty: "Elimination" },
    { name: "Round 3 — Game-based Cognitive Ability", questions: "4 games", time: "20–30 min", type: "Cognitive games", difficulty: "Elimination" },
    { name: "Round 4 — Behavioural / PowerSkills", questions: "Situational statements", time: "20–25 min", type: "Situational judgement", difficulty: "Non-elimination (scored)" },
    { name: "Round 5 — Coding Assessment", questions: "Usually 2 problems", time: "45–90 min", type: "Coding", difficulty: "Elimination" },
    { name: "Round 6 — Technical Interview", questions: "Varies", time: "20–35 min", type: "Interview", difficulty: "Elimination" },
    { name: "Round 7 — HR Interview", questions: "Varies", time: "10–20 min", type: "Interview", difficulty: "Elimination" },
  ],
  syllabusSections: [
    {
      section: "1. Technical MCQs & Pseudocode",
      groups: [
        { title: "Programming fundamentals", items: ["C, C++, Java or Python fundamentals", "Variables and data types", "Operators and precedence", "Conditions and loops", "Functions", "Arrays and strings", "Recursion", "Pointers and references", "OOP basics", "Bitwise operations"] },
        { title: "Output tracing focus", items: ["Pre-increment vs post-increment", "Integer division and modulus", "Nested loops", "Scope of variables", "Array indexing", "Pass-by-value vs pass-by-reference", "Static variables", "Logical & bitwise operators"] },
        { title: "DSA revision", items: ["Arrays, strings, linked lists", "Stacks, queues, hash maps", "Trees, BSTs, heaps, graphs", "Sorting and binary search", "Recursion & backtracking", "Greedy and dynamic programming", "BFS and DFS", "Time and space complexity"] },
      ],
    },
    {
      section: "2. English Communication",
      groups: [
        { title: "Written / grammar", items: ["Reading comprehension", "Sentence correction", "Error detection", "Fill in the blanks", "Sentence completion", "Para jumbles", "Synonyms and antonyms", "Articles, prepositions, tenses", "Subject-verb agreement", "Active/passive & direct/indirect speech"] },
        { title: "Listening", items: ["Grammar-based audio questions", "Listening comprehension"] },
      ],
    },
    {
      section: "3. Game-based Cognitive Ability (4 games)",
      groups: [
        { title: "What is measured", items: ["Working memory", "Pattern recognition", "Deductive reasoning", "Planning", "Numerical ability", "Attention & response speed", "Risk and reward decisions"] },
        { title: "Common game types", items: ["Grid memory (remember location/order of symbols)", "Pattern recognition (next/missing pattern)", "Numerical operations (reach a target)", "Deductive reasoning (infer a rule)", "Spatial rotation", "Working-memory sequence", "Planning game (fewest actions to a goal)"] },
      ],
    },
    {
      section: "4. Behavioural / PowerSkills",
      groups: [
        { title: "Traits evaluated", items: ["Teamwork", "Ownership", "Adaptability", "Integrity", "Customer orientation", "Learning attitude", "Communication", "Working under pressure", "Conflict handling", "Decision-making"] },
        { title: "Answer strategy", items: ["Communicate before escalating", "Take responsibility", "Ask for clarification when needed", "Accept feedback gracefully", "Follow ethical/organisational procedure", "Help the team without missing deadlines"] },
      ],
    },
    {
      section: "5. Coding Round",
      groups: [
        { title: "Easy topics", items: ["I/O, conditions and loops", "Number problems", "Arrays and strings", "Frequency counting", "Sorting and searching", "Basic math", "Pattern printing", "Matrix traversal"] },
        { title: "Medium topics", items: ["Two pointers", "Sliding window", "Prefix sums", "Hashing", "Binary search", "Linked lists, stacks, queues", "Recursion & backtracking", "Trees, BFS/DFS", "Greedy & basic DP", "Intervals", "Heap / priority queue"] },
      ],
    },
    {
      section: "6. Technical Interview Areas",
      groups: [
        { title: "OOP", items: ["Class vs object", "Encapsulation, abstraction", "Inheritance, polymorphism", "Constructor/destructor", "Overloading vs overriding", "Virtual functions, abstract classes, interfaces", "Access modifiers, static members"] },
        { title: "DBMS & SQL", items: ["Keys: primary, foreign, candidate, composite", "Functional dependency", "1NF, 2NF, 3NF, BCNF", "Joins, GROUP BY/HAVING", "Subqueries, indexes, transactions", "ACID properties, deadlocks, views"] },
        { title: "Operating systems", items: ["Process vs thread, context switching", "CPU scheduling", "Synchronisation, mutex/semaphore", "Deadlock", "Paging, segmentation, virtual memory", "Page replacement", "User mode vs kernel mode"] },
        { title: "Computer networks", items: ["OSI layers, TCP/IP model", "TCP vs UDP", "DNS, HTTP/HTTPS", "IP address, MAC address, DHCP, ARP", "Routing, three-way handshake", "Congestion control"] },
      ],
    },
    {
      section: "7. Role Interpretation & Documentation",
      groups: [
        {
          title: "Analyst vs Software Engineer",
          items: [
            "Analyst: strong aptitude, English, pseudocode and basic coding",
            "Software Engineer: strong technical MCQs, coding, DSA and CS fundamentals",
            "Higher package: usually stronger coding, technical interview and role-specific shortlisting",
            "Clearing the online assessment does not guarantee the higher package — coding score, interview, degree, skills and business needs all factor in",
          ],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Pseudocode output tracing", detail: "Pre/post increment, integer division vs modulus, nested loops, scope and pass-by-value vs reference dominate the technical MCQ half." },
    { topic: "Game-based cognitive tests", detail: "Grid memory, pattern recognition, deductive reasoning and planning games — accuracy over speed, avoid guessing hidden scoring rules." },
    { topic: "PowerSkills situational judgement", detail: "Consistent answers favouring communication, ownership and following process over escalation or shortcuts." },
    { topic: "Array & string coding", detail: "Second-largest distinct element, first non-repeating character, Kadane's max subarray, balanced brackets, subarray sum K." },
    { topic: "SQL second-highest salary", detail: "Classic subquery pattern asked repeatedly in both the coding round and technical interview." },
    { topic: "OOP fundamentals", detail: "Four pillars, overloading vs overriding, abstraction vs encapsulation, virtual functions." },
    { topic: "Networking basics", detail: "OSI layers, TCP vs UDP, three-way handshake, what happens after entering a URL in a browser." },
    { topic: "Project deep dive", detail: "Every technical interview opens with your final-year project, your individual contribution and the tech stack." },
  ],
  resources: [
    {
      group: "Aptitude & English",
      links: [
        { label: "IndiaBIX Aptitude (free)", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta Capgemini dashboard", url: "https://prepinsta.com/capgemini/" },
      ],
    },
    {
      group: "Technical MCQs & Pseudocode",
      links: [
        { label: "GFG Output prediction (C/C++)", url: "https://www.geeksforgeeks.org/c-output-questions-answers/" },
        { label: "Sanfoundry programming MCQs", url: "https://www.sanfoundry.com/c-programming-questions-answers/" },
        { label: "GFG Capgemini pseudo code questions", url: "https://www.geeksforgeeks.org/capgemini-pseudo-code-questions/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode (filter by company: Capgemini)", url: "https://leetcode.com/problemset/all/" },
        { label: "GFG Capgemini coding questions", url: "https://www.geeksforgeeks.org/capgemini-coding-questions/" },
        { label: "HackerRank easy–medium problems", url: "https://www.hackerrank.com/domains/algorithms" },
      ],
    },
    {
      group: "Game-based cognitive ability",
      links: [
        { label: "PrepInsta Capgemini game-based test guide", url: "https://prepinsta.com/capgemini-game-based-test/" },
        { label: "Sample brain-teaser & memory games practice", url: "https://www.arealme.com/" },
      ],
    },
    {
      group: "Interview experiences",
      links: [
        { label: "GFG Capgemini interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/capgemini/" },
        { label: "LinkedIn — search 'Capgemini interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=capgemini%20interview%20experience" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy (10)",
      items: [
        "Prime number check",
        "Armstrong number in a range",
        "Palindrome number and string",
        "Factorial using recursion",
        "Fibonacci series up to n terms",
        "Sum of digits of a number",
        "GCD and LCM of two numbers",
        "Reverse a number",
        "Second-largest distinct element",
        "Character frequency counting",
      ],
    },
    {
      group: "Easy–Medium (8)",
      items: [
        "Remove duplicate characters from a string",
        "Array rotation by k",
        "Matrix transpose",
        "Pattern printing — pyramid, diamond",
        "First non-repeating character",
        "Maximum subarray sum (Kadane's algorithm)",
        "Balanced brackets using a stack",
        "Merge two sorted arrays",
      ],
    },
    {
      group: "Medium (10)",
      items: [
        "Count subarrays with sum K (prefix sum + hashing)",
        "Number of islands (BFS/DFS)",
        "Merge overlapping intervals",
        "Two pointers — pair with target sum",
        "Sliding window — longest substring without repeats",
        "Binary search and its variants",
        "Linked list reversal and cycle detection",
        "Tree traversals (inorder, preorder, postorder)",
        "Coin change — minimum coins",
        "Priority queue / heap based top-k problems",
      ],
    },
    {
      group: "Fundamentals to code from memory (6)",
      items: [
        "Bubble, selection and insertion sort",
        "Linear and binary search",
        "Recursion base cases and stack depth",
        "Backtracking template (subsets, permutations)",
        "Greedy algorithm structure",
        "Basic dynamic programming (1D and 2D tables)",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Pseudocode & output tracing PYQs",
      items: [
        "int a = 5, b = 2; cout << a / b << \" \" << a % b; — Output: 2 1",
        "for (int i = 1; i <= n; i *= 2) cout << i; — Complexity: O(log n)",
        "int x = 3; for (int i = 1; i <= 3; i++) x *= i; cout << x; — Output: 18",
        "Nested loop complexity: for i in range(n): for j in range(i, n): ... — O(n^2)",
        "Trace pre-increment vs post-increment inside an array index expression",
      ],
    },
    {
      group: "Technical MCQs",
      items: [
        "Which data structure follows LIFO? → Stack",
        "Which traversal of a BST gives sorted order? → Inorder traversal",
        "Which normal form removes partial dependency? → Second Normal Form",
        "Which protocol is connection-oriented? → TCP",
        "Average lookup complexity of a hash table? → O(1)",
        "Which algorithm finds shortest paths in an unweighted graph? → BFS",
      ],
    },
    {
      group: "Quant worked examples",
      items: [
        "A train 180 m long crosses a pole in 9 seconds → speed = 180/9 = 20 m/s = 72 km/h",
        "Marked 25% above cost, sold at 10% discount → profit % = 1.25×0.9 − 1 = 12.5%",
        "A finishes in 12 days, B in 18 days → together 1/12 + 1/18 = 5/36 → 7.2 days",
        "Series 2, 6, 12, 20, 30, ? → differences 4,6,8,10,12 → next = 42",
        "CAP coded as DBQ (shift +1) → CODE coded as → DPEF",
      ],
    },
    {
      group: "Game-based cognitive ability strategy",
      items: [
        "Read every game's instructions fully before starting — the scoring rule is stated, not hidden",
        "For grid memory, group items into visual patterns instead of memorising each cell",
        "For deductive reasoning, test the simplest rule first (colour, shape, count) before combinations",
        "Accuracy beats speed; do not rush through numerical target games",
        "One mistake does not fail the whole game — keep a steady pace till the end",
      ],
    },
    {
      group: "HR / behavioural questions",
      items: [
        "Tell me about yourself",
        "Why Capgemini?",
        "Describe a time you disagreed with a teammate — how did you resolve it?",
        "Are you willing to relocate and work in shifts?",
        "Describe a time you learned a new technology quickly",
        "Where do you see yourself in five years?",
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
    { q: "WHERE vs HAVING?", a: "WHERE filters rows before grouping; HAVING filters groups after GROUP BY and may use aggregates." },
    { q: "INNER JOIN vs LEFT JOIN?", a: "INNER keeps only matching rows; LEFT keeps all left-table rows with NULLs where there is no match." },
    { q: "What is normalisation?", a: "Structuring tables through 1NF, 2NF, 3NF and BCNF to remove redundancy and update anomalies." },
    { q: "Primary key vs unique key?", a: "Primary key: one per table, never NULL. Unique key: several allowed and may hold one NULL." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
    { q: "What is a functional dependency?", a: "An attribute (or set) that uniquely determines another attribute's value in a relation — the basis for normal forms." },
    { q: "What is a deadlock?", a: "A cycle of processes each waiting on a resource held by another; prevented via ordering, timeouts or detection algorithms." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Keep fields private and expose controlled accessors — e.g. a Bank class with a private balance and deposit()/getBalance()." },
    { term: "Abstraction", detail: "Show only what matters and hide implementation behind interfaces or abstract classes." },
    { term: "Inheritance", detail: "Derive Child from Parent to reuse behaviour and extend it with new methods." },
    { term: "Polymorphism", detail: "Compile-time overloading versus runtime overriding (virtual functions in C++, method overriding in Python/Java)." },
    { term: "Overloading vs overriding", detail: "Overloading: same name, different parameters, resolved at compile time. Overriding: subclass redefines a parent method, resolved at runtime." },
    { term: "Constructor & destructor", detail: "Constructor initialises an object; destructor releases resources when it goes out of scope." },
    { term: "Virtual functions", detail: "Enable runtime dispatch in C++; mark overrides with the override keyword." },
    { term: "Abstract class vs interface", detail: "Abstract class can have partial implementation; interface (in most languages) declares only method signatures." },
  ],
  oopSnippets: [
    {
      title: "1. Second-largest distinct element (C++)",
      language: "cpp",
      code: "int secondLargest(vector<int>& a) {\n    long first = LONG_MIN, second = LONG_MIN;\n    for (int x : a) {\n        if (x > first) { second = first; first = x; }\n        else if (x > second && x != first) second = x;\n    }\n    return second == LONG_MIN ? -1 : second;\n}",
    },
    {
      title: "2. First non-repeating character (C++)",
      language: "cpp",
      code: "char firstNonRepeating(string s) {\n    int freq[256] = {0};\n    for (char c : s) freq[(unsigned char)c]++;\n    for (char c : s) if (freq[(unsigned char)c] == 1) return c;\n    return '\\0';\n}",
    },
    {
      title: "3. Maximum subarray sum — Kadane's algorithm (C++)",
      language: "cpp",
      code: "long long maxSubArraySum(vector<int>& a) {\n    long long current = a[0], best = a[0];\n    for (size_t i = 1; i < a.size(); i++) {\n        current = max((long long)a[i], current + a[i]);\n        best = max(best, current);\n    }\n    return best;\n}",
    },
    {
      title: "4. Balanced brackets (C++)",
      language: "cpp",
      code: "bool isBalanced(string s) {\n    stack<char> st;\n    unordered_map<char, char> match = {{')','('}, {'}','{'}, {']','['}};\n    for (char c : s) {\n        if (c == '(' || c == '{' || c == '[') st.push(c);\n        else if (match.count(c)) {\n            if (st.empty() || st.top() != match[c]) return false;\n            st.pop();\n        }\n    }\n    return st.empty();\n}",
    },
    {
      title: "5. Count subarrays with sum K (C++)",
      language: "cpp",
      code: "long long countSubarraysWithSumK(vector<int>& a, long long k) {\n    unordered_map<long long, int> freq;\n    freq[0] = 1;\n    long long sum = 0, answer = 0;\n    for (int x : a) {\n        sum += x;\n        answer += freq[sum - k];\n        freq[sum]++;\n    }\n    return answer;\n}",
    },
    {
      title: "6. Number of islands — BFS (C++)",
      language: "cpp",
      code: "int numIslands(vector<vector<char>>& grid) {\n    int rows = grid.size(), cols = grid[0].size(), count = 0;\n    vector<vector<bool>> visited(rows, vector<bool>(cols, false));\n    int dx[] = {0,0,1,-1}, dy[] = {1,-1,0,0};\n    for (int i = 0; i < rows; i++) {\n        for (int j = 0; j < cols; j++) {\n            if (grid[i][j] == '1' && !visited[i][j]) {\n                count++;\n                queue<pair<int,int>> q;\n                q.push({i, j});\n                visited[i][j] = true;\n                while (!q.empty()) {\n                    auto [r, c] = q.front(); q.pop();\n                    for (int d = 0; d < 4; d++) {\n                        int nr = r + dx[d], nc = c + dy[d];\n                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&\n                            grid[nr][nc] == '1' && !visited[nr][nc]) {\n                            visited[nr][nc] = true;\n                            q.push({nr, nc});\n                        }\n                    }\n                }\n            }\n        }\n    }\n    return count;\n}",
    },
    {
      title: "7. Merge overlapping intervals (C++)",
      language: "cpp",
      code: "vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {\n    sort(intervals.begin(), intervals.end());\n    vector<vector<int>> result;\n    for (auto& iv : intervals) {\n        if (!result.empty() && iv[0] <= result.back()[1]) {\n            result.back()[1] = max(result.back()[1], iv[1]);\n        } else {\n            result.push_back(iv);\n        }\n    }\n    return result;\n}",
    },
    {
      title: "8. Prime, GCD and Armstrong (C++)",
      language: "cpp",
      code: "bool isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;\n    return true;\n}\n\nint gcd(int a, int b) {\n    while (b) { int t = b; b = a % b; a = t; }\n    return a;\n}\n\nbool isArmstrong(int n) {\n    int original = n, sum = 0;\n    while (n > 0) { int d = n % 10; sum += d * d * d; n /= 10; }\n    return sum == original;\n}",
    },
    {
      title: "9. Bank account — encapsulation (Python)",
      language: "cpp",
      code: "class Bank:\n    def __init__(self):\n        self.__balance = 0        # private\n\n    def deposit(self, amount):\n        self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance\n\nclass Animal:\n    def sound(self):\n        print('Some sound')\n\nclass Dog(Animal):\n    def sound(self):\n        print('Bark')",
    },
    {
      title: "10. Sorting fundamentals (Python)",
      language: "cpp",
      code: "def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr\n\ndef insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key, j = arr[i], i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n    return arr",
    },
  ],
  osBasics: [
    {
      title: "Operating Systems",
      points: [
        "Process versus thread and the cost of context switching.",
        "CPU scheduling: FCFS, SJF, Round Robin, Priority.",
        "Synchronisation with mutex versus semaphore; race conditions.",
        "Deadlock and its four necessary conditions.",
        "Paging, segmentation, virtual memory and page replacement.",
      ],
    },
    {
      title: "Computer Networks",
      points: [
        "OSI layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.",
        "TCP (connection-oriented, reliable) versus UDP (connectionless, fast).",
        "DNS resolution flow, DHCP and ARP.",
        "Three-way handshake and congestion control.",
        "What happens after entering a URL in a browser — a favourite interview question.",
      ],
    },
    {
      title: "DBMS Essentials",
      points: [
        "Primary, foreign, candidate and composite keys.",
        "Normal forms: 1NF, 2NF, 3NF, BCNF and the anomalies each removes.",
        "Joins, GROUP BY/HAVING and subqueries.",
        "ACID properties and transaction isolation.",
        "Indexes speed reads but slow writes; use selectively.",
      ],
    },
    {
      title: "Role-wise expectations",
      points: [
        "Analyst track: strong aptitude, English communication, pseudocode tracing and easy coding.",
        "Software Engineer track: strong technical MCQs, medium coding, DSA and CS fundamentals.",
        "Both are assessed on the same test; role and package depend on overall performance, not just a pass/fail cutoff.",
        "Coding-round performance, technical interview, academic profile and business requirement all influence final role allocation.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "Aptitude & English Foundation",
      daily: ["40 quantitative questions", "30 verbal/grammar questions", "Revise one formula sheet section", "15 minutes of reading-aloud practice"],
      goal: "Finish percentages, profit & loss, SI/CI, time & work, speed–time–distance and core grammar rules.",
    },
    {
      week: "Week 2",
      title: "Pseudocode & Technical MCQs",
      daily: ["20+ output-prediction questions", "Revise OOP pillars", "Revise OS and networking basics", "10 DBMS/SQL theory questions"],
      goal: "Trace any loop, recursion or pointer question in under a minute.",
    },
    {
      week: "Week 3",
      title: "Game-based Cognitive Ability + PowerSkills",
      daily: ["2 timed memory/pattern games", "1 numerical-target game", "10 situational judgement scenarios", "Review one PowerSkills trait per day"],
      goal: "Comfortable with all four game types and consistent, process-driven behavioural answers.",
    },
    {
      week: "Week 4–5",
      title: "Coding — Easy to Medium",
      daily: ["5 easy array/string/math problems", "2 medium problems (two pointers, sliding window, hashing)", "1 SQL query practice set", "Revise one DSA topic (stacks, trees, graphs)"],
      goal: "50+ easy problems and 25+ medium problems solved from memory, including Kadane's, subarray-sum-K and number of islands.",
    },
    {
      week: "Week 6",
      title: "Mock Tests + Interview Prep",
      daily: ["One full timed mock (technical + English + games + coding)", "Record and review HR answers", "One peer mock technical interview", "Revise project story and OOP/DBMS/OS answers"],
      goal: "Two full assessment simulations completed and a crisp, rehearsed project explanation.",
    },
  ],
  examDayStrategy: [
    { section: "Technical MCQs & Pseudocode (~40 Qs)", target: "40–50 min — trace on paper, bank easy MCQs first." },
    { section: "English Communication (~30 Qs)", target: "30 min — read questions once, avoid overanalysing grammar edge cases." },
    { section: "Game-based Cognitive (4 games)", target: "20–30 min — read instructions fully, prioritise accuracy over speed." },
    { section: "PowerSkills (situational)", target: "20–25 min — pick the option that shows communication and ownership." },
    { section: "Coding (2 problems)", target: "45–90 min — attempt the easier problem first, test edge cases before submitting." },
    { section: "Buffer", target: "Keep 5 minutes to review flagged questions across sections." },
  ],
  codingTimeSplit: [
    "Read both problems — ~5 min",
    "Solve the easier problem first — ~30–35 min",
    "Second problem — ~30–40 min",
    "Edge cases and re-runs (empty input, duplicates, negatives) — ~10 min",
    "Solving both fully raises your chance of the Software Engineer mapping",
  ],
  interviewProcess: [
    {
      title: "Technical Interview",
      points: [
        "Explain your final-year project: your role, architecture and tech stack.",
        "OOP: explain the four pillars with examples; overloading vs overriding.",
        "DBMS: normalisation, keys, and a query for the second-highest salary.",
        "OS: process vs thread, deadlock, CPU scheduling.",
        "Networks: OSI layers, TCP vs UDP, three-way handshake, what happens after a URL is entered.",
        "Simple whiteboard coding: reverse a linked list, first non-repeating character, binary search.",
      ],
    },
    {
      title: "HR Interview",
      points: [
        "Tell me about yourself; why Capgemini?",
        "Which programming language do you prefer and why?",
        "Describe a time you disagreed with a teammate and how you resolved it.",
        "Describe a time you learned a new technology quickly.",
        "Are you willing to relocate and comfortable with shifts?",
        "Where do you see yourself in five years?",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Technical MCQ & Pseudocode Sprint", details: ["40 questions in 45 minutes", "Log every output-tracing mistake and revisit the rule"] },
    { title: "Mock 2 — English Communication", details: ["30 questions in 30 minutes covering grammar, RC and listening", "Review missed grammar rules immediately after"] },
    { title: "Mock 3 — Game-based Cognitive Simulation", details: ["Time 4 different game types back-to-back", "Focus on instructions and accuracy, not raw speed"] },
    { title: "Mock 4 — Coding Round", details: ["2 problems in 75 minutes at easy-to-medium difficulty", "Test with empty, single-element and duplicate inputs"] },
    { title: "Mock 5 — Interview Simulation", details: ["25 min technical covering OOP, DBMS, OS, networks and project", "15 min HR covering shifts, relocation and motivation"] },
  ],
  finalChecklist: [
    "Must-do: percentages, profit & loss, SI/CI, time & work, speed–time–distance formulas memorised",
    "Must-do: 20+ pseudocode traces solved correctly under time (increment/decrement, division, scope)",
    "Must-do: arrays, strings, sorting, searching and basic math problems coded from memory",
    "Must-do: OOP four pillars, DBMS normalisation and a second-highest-salary SQL query ready",
    "Must-do: OSI layers, TCP vs UDP, deadlock conditions and CPU scheduling basics",
    "Should-do: two pointers, sliding window, hashing, prefix sums and BFS/DFS practised",
    "Should-do: at least two full timed mocks covering every stage of the assessment",
    "Interview-ready: rehearsed project story with role, stack, architecture and hardest bug",
  ],
  faqs: [
    {
      q: "What is the Capgemini exam pattern in 2026?",
      a: "A multi-stage online assessment: technical MCQs and pseudocode (~40 Qs, 40–50 min), English communication (~30 Qs, 30 min), game-based cognitive ability (4 games, 20–30 min), a PowerSkills behavioural section (20–25 min) and usually 2 coding problems (45–90 min), followed by a technical interview and an HR interview.",
    },
    {
      q: "What is the difference between Analyst and Software Engineer hiring at Capgemini?",
      a: "Both roles are usually assessed through the same test. Analyst leans on strong aptitude, English and pseudocode with basic coding; Software Engineer expects stronger technical MCQs, coding and DSA. Final role and package depend on coding performance, overall score, interview and business requirement — not just clearing the cutoff.",
    },
    {
      q: "How hard is the Capgemini coding round?",
      a: "Usually easy to medium for Analyst-level hiring, with stronger candidates in the medium range considered for Software Engineer or higher tracks. Expect 2 problems in 45–90 minutes depending on the drive.",
    },
    {
      q: "What is the Capgemini game-based cognitive test?",
      a: "It replaces a conventional aptitude paper with 4 games measuring working memory, pattern recognition, deductive reasoning, planning and numerical ability. Read every instruction fully — accuracy matters more than speed, and there is no hidden scoring trick to reverse-engineer.",
    },
    {
      q: "Is the Capgemini PowerSkills/behavioural round an elimination round?",
      a: "It is generally non-elimination but scored, and it feeds into your overall profile alongside the interview, so answer consistently in favour of communication, ownership and following process.",
    },
    {
      q: "What should I revise for the Capgemini technical interview?",
      a: "Your final-year project in depth, OOP four pillars, DBMS normalisation and SQL (especially the second-highest-salary query), OS basics (process vs thread, deadlock, scheduling) and networking basics (OSI layers, TCP vs UDP, three-way handshake).",
    },
  ],
};
