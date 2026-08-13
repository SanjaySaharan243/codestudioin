import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Mphasis (Software Engineer Trainee) exam-structure dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/mphasis
 */
export const mphasis: ExamPrepCompany = {
  slug: "mphasis",
  name: "Mphasis",
  domain: "mphasis.com",
  brandColor: "#E4002B",
  category: "IT Services",
  role: "Software Engineer Trainee",
  examMode: "Online assessment (Quant + Logical + Verbal + Programming MCQs, sometimes coding) + Communication/SVAR + Technical + HR Interview",
  totalSummary: "~95 questions / 120 min (25 Quant + 25 Logical + 25 Verbal + 20 Programming MCQs) or a shorter AMCAT-style variant, plus 1–2 coding problems in some drives, communication/SVAR round, technical interview and HR interview",
  seoTitle: "Mphasis Software Engineer Trainee Exam Pattern, Syllabus & Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Mphasis Software Engineer Trainee 2026 guide: 95-question/120-minute assessment pattern, quant/logical/verbal/programming syllabus, coding questions, SVAR communication round, SQL/OOP/OS revision, PYQs and a 6-week prep plan.",
  h1: "Mphasis Software Engineer Trainee — Exam Pattern, Syllabus & Complete Preparation Guide 2026",
  intro:
    "Mphasis hires Software Engineer Trainees through an online aptitude/technical assessment, followed by a communication test (often SVAR/spoken-English), a technical interview and an HR interview. The most commonly reported written pattern is 95 questions in 120 minutes across quantitative ability, logical reasoning, verbal ability and programming MCQs, though some drives add 1–2 coding problems or use a shorter AMCAT-style format. This guide covers every section, the full syllabus, representative questions, ready code, SQL/OOP/OS revision and a week-by-week plan.",
  examStructure: [
    { name: "Quantitative Ability", questions: "25", time: "35 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "Logical Reasoning", questions: "25", time: "35 min", type: "MCQ", difficulty: "Medium" },
    { name: "Verbal Ability", questions: "25", time: "25 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "Computer Programming / Technical MCQs", questions: "20", time: "25 min", type: "MCQ", difficulty: "Medium" },
    { name: "Coding (some drives)", questions: "1–2 problems", time: "Varies", type: "Coding", difficulty: "Easy–Medium" },
    { name: "Communication / SVAR", questions: "Varies", time: "Varies", type: "Spoken English assessment", difficulty: "Elimination" },
    { name: "Technical + HR Interview", questions: "Varies", time: "Varies", type: "Interview", difficulty: "Elimination" },
  ],
  syllabusSections: [
    {
      section: "1. Quantitative Ability (25 Qs, 35 min)",
      groups: [
        { title: "Core arithmetic", items: ["Number system", "HCF and LCM", "Divisibility and remainders", "Decimals and fractions", "Percentages", "Profit, loss and discount", "Ratio and proportion", "Averages", "Mixtures and allegations"] },
        { title: "Advanced & applied", items: ["Simple and compound interest", "Time and work, pipes and cisterns", "Time, speed and distance; trains, boats and streams", "Ages", "Probability", "Permutation and combination", "Algebra, geometry and mensuration", "Data interpretation", "Clocks and calendars"] },
      ],
    },
    {
      section: "2. Logical Reasoning (25 Qs, 35 min)",
      groups: [
        { title: "Verbal reasoning", items: ["Number and letter series", "Coding-decoding", "Analogy and classification", "Blood relations", "Direction sense", "Ranking and ordering", "Seating arrangements", "Syllogisms", "Statement & conclusion / assumption", "Data sufficiency"] },
        { title: "Non-verbal & puzzles", items: ["Venn diagrams", "Clocks and calendars", "Cubes and dice", "Puzzles", "Logical word sequence", "Input-output reasoning", "Non-verbal reasoning"] },
      ],
    },
    {
      section: "3. Verbal Ability (25 Qs, 25 min)",
      groups: [
        { title: "Comprehension & grammar", items: ["Reading comprehension", "Sentence correction", "Error spotting", "Sentence completion", "Fill in the blanks", "Para jumbles", "Synonyms and antonyms", "Contextual vocabulary"] },
        { title: "Grammar rules", items: ["Articles and prepositions", "Tenses", "Subject-verb agreement", "Active and passive voice", "Direct and indirect speech", "Idioms and phrases", "One-word substitution"] },
      ],
    },
    {
      section: "4. Computer Programming & Technical MCQs (20 Qs, 25 min)",
      groups: [
        { title: "Programming fundamentals", items: ["Variables and data types", "Operators", "Conditional statements", "Loops", "Functions", "Arrays and strings", "Pointers and references", "Recursion", "Sorting and searching", "Bitwise operators", "Output tracing and debugging"] },
        { title: "CS fundamentals (DSA)", items: ["Arrays, strings, linked lists", "Stacks, queues, hash maps", "Trees, BSTs, heaps, graphs", "Sorting, searching, recursion", "Greedy and dynamic programming", "BFS and DFS"] },
        { title: "OOP", items: ["Class and object", "Encapsulation, abstraction", "Inheritance, polymorphism", "Constructor/destructor", "Function overloading and overriding", "Virtual functions", "Abstract class vs interface", "Static members, access modifiers"] },
        { title: "DBMS & SQL", items: ["Primary, foreign and candidate keys", "Functional dependency", "Normalisation", "SQL joins", "GROUP BY / HAVING", "Aggregate functions", "Subqueries", "Indexing, transactions, ACID", "Serialisability, deadlocks, views"] },
        { title: "OS & networks", items: ["Process and thread, context switching", "CPU scheduling, synchronisation", "Mutex and semaphore, deadlock", "Paging, segmentation, virtual memory", "OSI/TCP-IP models, TCP vs UDP", "IP addressing, DNS, DHCP, ARP", "HTTP/HTTPS, routing, three-way handshake"] },
      ],
    },
    {
      section: "5. Coding (when included)",
      groups: [
        { title: "Easy topics", items: ["Reverse a number", "Palindrome number or string", "Prime check", "Armstrong number", "Factorial and Fibonacci", "GCD and LCM", "Sum of digits", "Largest and smallest array element", "Second-largest distinct element", "Frequency of characters", "Remove duplicates", "Array rotation", "Matrix transpose", "Pattern printing"] },
        { title: "Medium topics", items: ["Two-sum", "Maximum subarray sum", "Longest substring without repetition", "Sliding window", "Prefix sums", "Binary search", "Merge intervals", "Balanced parentheses", "Linked-list reversal, cycle detection", "Tree traversal", "Number of islands", "Coin change", "Subarray sum K", "Longest increasing subsequence"] },
      ],
    },
    {
      section: "6. Communication / SVAR",
      groups: [
        {
          title: "What it evaluates",
          items: [
            "Listening comprehension",
            "Pronunciation and fluency",
            "Spoken English structure and clarity",
            "Grammar in spoken responses",
            "Confidence under a timed spoken format",
          ],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Quant formula-based problems", detail: "Train speed, profit/loss with successive changes, time & work combined rate and averages after removal recur every drive." },
    { topic: "Series & coding-decoding", detail: "Number/letter series and coding-decoding patterns (e.g. MIND → NJOE style shift ciphers) are consistently reported." },
    { topic: "Syllogisms & statement-conclusion", detail: "All/Some statement pairs testing whether a conclusion 'follows' — practise drawing Venn diagrams quickly." },
    { topic: "Output tracing in C/C++", detail: "Integer division vs modulus, pre/post increment and nested-loop complexity dominate programming MCQs." },
    { topic: "Second-largest / first non-repeating problems", detail: "Array and string classics asked in both the coding round and technical interview." },
    { topic: "SQL second-highest salary", detail: "The subquery pattern is a recurring technical-interview and MCQ favourite." },
    { topic: "OOP four pillars", detail: "Overloading vs overriding and abstraction vs encapsulation are frequently asked with real-life examples." },
    { topic: "SVAR / spoken English", detail: "Clear pronunciation and fluent, grammatically correct responses are critical — treat it as an elimination round." },
  ],
  resources: [
    {
      group: "Aptitude, Logical & Verbal",
      links: [
        { label: "IndiaBIX Aptitude & Reasoning", url: "https://www.indiabix.com" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
        { label: "PrepInsta Mphasis dashboard", url: "https://prepinsta.com/mphasis/" },
      ],
    },
    {
      group: "Programming & CS fundamentals",
      links: [
        { label: "GFG Data Structures & Algorithms", url: "https://www.geeksforgeeks.org/data-structures/" },
        { label: "GFG OOPs concepts", url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/" },
        { label: "GFG DBMS & SQL", url: "https://www.geeksforgeeks.org/dbms/" },
        { label: "GFG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { label: "GFG Computer Networks", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
      ],
    },
    {
      group: "Coding practice",
      links: [
        { label: "LeetCode Easy–Medium", url: "https://leetcode.com/problemset/all/?difficulty=EASY" },
        { label: "GFG Mphasis interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/mphasis/" },
        { label: "HackerRank algorithms", url: "https://www.hackerrank.com/domains/algorithms" },
      ],
    },
    {
      group: "Communication / SVAR practice",
      links: [
        { label: "Duolingo English Test practice (similar spoken format)", url: "https://englishtest.duolingo.com/practice" },
        { label: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
      ],
    },
    {
      group: "Official & interview experiences",
      links: [
        { label: "Mphasis Careers", url: "https://careers.mphasis.com/" },
        { label: "LinkedIn — search 'Mphasis interview experience 2026'", url: "https://www.linkedin.com/search/results/content/?keywords=mphasis%20interview%20experience" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Easy (10)",
      items: [
        "Reverse a number",
        "Palindrome number or string",
        "Prime check in O(√n)",
        "Armstrong number in a range",
        "Factorial and Fibonacci",
        "GCD and LCM of two numbers",
        "Sum of digits of a number",
        "Largest and smallest element in an array",
        "Second-largest distinct element",
        "Frequency of each character",
      ],
    },
    {
      group: "Easy–Medium (8)",
      items: [
        "Remove duplicate characters from a string",
        "Array rotation by k",
        "Matrix transpose",
        "Count vowels and consonants",
        "Pattern printing",
        "First non-repeating character",
        "Maximum subarray sum (Kadane's algorithm)",
        "Balanced brackets using a stack",
      ],
    },
    {
      group: "Medium (10)",
      items: [
        "Two-sum with hashing",
        "Longest substring without repeating characters",
        "Sliding window problems",
        "Prefix sum based range queries",
        "Binary search and its variants",
        "Merge intervals",
        "Linked-list reversal and cycle detection",
        "Tree traversal (inorder, preorder, postorder)",
        "Number of islands (BFS/DFS)",
        "Coin change — minimum coins",
      ],
    },
    {
      group: "Advanced practice (6)",
      items: [
        "Subarray sum equals K (prefix sum + hashing)",
        "Longest increasing subsequence",
        "0/1 knapsack basics",
        "Topological sorting for dependency problems",
        "Binary search on the answer",
        "Priority queue / heap based top-k problems",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Quantitative ability PYQs",
      items: [
        "A train 180 m long crosses a pole in 9 seconds → speed = 72 km/h",
        "Marked 30% above cost, sold at 10% discount → profit % = 1.30×0.9 − 1 = 17%",
        "A finishes in 12 days, B in 18 days → together 1/12 + 1/18 = 5/36 → 7.2 days",
        "Average of 5 numbers is 28; removing one drops average to 25 → removed number = 5×28 − 4×25 = 40",
        "Series 3, 8, 15, 24, 35, ? → differences 5,7,9,11,13 → next = 48",
        "Bag has 5 red and 3 blue balls; draw 2 without replacement → P(both red) = 5/14",
      ],
    },
    {
      group: "Logical reasoning PYQs",
      items: [
        "MIND coded as NJOE (shift +1) → TREE coded as → USFF",
        "Walk 5 km north, turn right 3 km, turn right 5 km → net displacement = 3 km east",
        "All programmers are logical; some logical people are gamers → 'some programmers are gamers' does NOT follow",
        "Series 2, 6, 12, 20, 30, ? → differences 4,6,8,10 → next = 42",
        "Seating arrangement: identify which missing relative-position constraint is needed to fully determine the arrangement",
      ],
    },
    {
      group: "Verbal ability PYQs",
      items: [
        "Choose the correct sentence: 'Neither of the solutions is valid.' (singular verb with neither)",
        "Closest meaning of 'mitigate' → reduce the severity",
        "Logical ordering: Requirements analysed → code written → code tested → application deployed",
        "Identify the error: subject-verb agreement, article usage, or preposition misuse in a given sentence",
      ],
    },
    {
      group: "Programming / Technical MCQs",
      items: [
        "Which data structure follows LIFO? → Stack",
        "Which traversal of a BST gives sorted order? → Inorder",
        "Which normal form removes partial dependency? → Second Normal Form",
        "Which protocol is connection-oriented? → TCP",
        "Average lookup complexity of a hash table? → O(1)",
        "int x = 3; for (int i = 1; i <= 3; i++) x *= i; cout << x; → Output: 18",
        "Nested loop for i in range(n): for j in range(i, n): ... → Complexity O(n^2)",
      ],
    },
    {
      group: "Interview & HR questions",
      items: [
        "Tell me about yourself and explain your project architecture",
        "What was your individual contribution to the project?",
        "Why Mphasis? Are you willing to relocate and comfortable with shifts?",
        "Difference between overloading and overriding",
        "What happens when a URL is entered into a browser?",
        "What are your strengths and weaknesses?",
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
        { label: "Nth highest salary (N = 3)", sql: "SELECT DISTINCT salary\nFROM employees\nORDER BY salary DESC\nLIMIT 1 OFFSET 2;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "WHERE vs HAVING?", a: "WHERE filters rows before grouping; HAVING filters groups after GROUP BY and may use aggregates." },
    { q: "INNER JOIN vs LEFT JOIN?", a: "INNER keeps only matching rows; LEFT keeps all left-table rows with NULLs where there is no match." },
    { q: "What is normalisation?", a: "Structuring tables through 1NF, 2NF, 3NF and BCNF to remove redundancy and update anomalies." },
    { q: "Primary key vs unique key?", a: "Primary key: one per table, never NULL. Unique key: several allowed and may hold one NULL." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability — the guarantees of a reliable transaction." },
    { q: "What is serialisability?", a: "A schedule of concurrent transactions is serialisable if its outcome equals some serial (one-at-a-time) execution." },
    { q: "What is a deadlock?", a: "A cycle of processes each waiting on a resource held by another; avoided via ordering, timeouts or detection." },
    { q: "Process vs thread?", a: "A process has its own memory space; threads share the memory of their parent process." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Keep fields private and expose controlled accessors — e.g. a Bank class with a private balance and deposit()/getBalance()." },
    { term: "Abstraction", detail: "Show only what matters and hide implementation behind interfaces or abstract classes." },
    { term: "Inheritance", detail: "Derive Child from Parent to reuse behaviour and extend it with new methods." },
    { term: "Polymorphism", detail: "Compile-time overloading versus runtime overriding (virtual functions in C++, method overriding in Python/Java)." },
    { term: "Function overloading vs overriding", detail: "Overloading: same name, different parameters, resolved at compile time. Overriding: subclass redefines a parent method, resolved at runtime." },
    { term: "Constructor & destructor", detail: "Constructor initialises an object; destructor releases resources when it goes out of scope." },
    { term: "Virtual functions", detail: "Enable runtime dispatch in C++; mark overrides with the override keyword." },
    { term: "Abstract class vs interface", detail: "Abstract class can hold partial implementation; interface declares only method signatures for full multiple-inheritance-style contracts." },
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
      title: "4. Count subarrays with sum K (C++)",
      language: "cpp",
      code: "long long countSubarraysWithSumK(vector<int>& a, long long k) {\n    unordered_map<long long, int> freq;\n    freq[0] = 1;\n    long long sum = 0, answer = 0;\n    for (int x : a) {\n        sum += x;\n        answer += freq[sum - k];\n        freq[sum]++;\n    }\n    return answer;\n}",
    },
    {
      title: "5. Balanced brackets (C++)",
      language: "cpp",
      code: "bool isBalanced(string s) {\n    stack<char> st;\n    unordered_map<char, char> match = {{')','('}, {'}','{'}, {']','['}};\n    for (char c : s) {\n        if (c == '(' || c == '{' || c == '[') st.push(c);\n        else if (match.count(c)) {\n            if (st.empty() || st.top() != match[c]) return false;\n            st.pop();\n        }\n    }\n    return st.empty();\n}",
    },
    {
      title: "6. Number of islands — BFS (C++)",
      language: "cpp",
      code: "int numIslands(vector<vector<char>>& grid) {\n    int rows = grid.size(), cols = grid[0].size(), count = 0;\n    vector<vector<bool>> visited(rows, vector<bool>(cols, false));\n    int dx[] = {0,0,1,-1}, dy[] = {1,-1,0,0};\n    for (int i = 0; i < rows; i++) {\n        for (int j = 0; j < cols; j++) {\n            if (grid[i][j] == '1' && !visited[i][j]) {\n                count++;\n                queue<pair<int,int>> q;\n                q.push({i, j});\n                visited[i][j] = true;\n                while (!q.empty()) {\n                    auto [r, c] = q.front(); q.pop();\n                    for (int d = 0; d < 4; d++) {\n                        int nr = r + dx[d], nc = c + dy[d];\n                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&\n                            grid[nr][nc] == '1' && !visited[nr][nc]) {\n                            visited[nr][nc] = true;\n                            q.push({nr, nc});\n                        }\n                    }\n                }\n            }\n        }\n    }\n    return count;\n}",
    },
    {
      title: "7. Linked-list reversal & cycle detection (C++)",
      language: "cpp",
      code: "struct Node { int val; Node* next; };\n\nNode* reverseList(Node* head) {\n    Node* prev = nullptr;\n    while (head) {\n        Node* next = head->next;\n        head->next = prev;\n        prev = head;\n        head = next;\n    }\n    return prev;\n}\n\nbool hasCycle(Node* head) {\n    Node* slow = head; Node* fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) return true;\n    }\n    return false;\n}",
    },
    {
      title: "8. Prime, GCD and Armstrong (C++)",
      language: "cpp",
      code: "bool isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;\n    return true;\n}\n\nint gcd(int a, int b) {\n    while (b) { int t = b; b = a % b; a = t; }\n    return a;\n}\n\nbool isArmstrong(int n) {\n    int original = n, sum = 0;\n    while (n > 0) { int d = n % 10; sum += d * d * d; n /= 10; }\n    return sum == original;\n}",
    },
    {
      title: "9. Bank account — encapsulation & inheritance (Python)",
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
        "CPU scheduling algorithms and their trade-offs.",
        "Synchronisation with mutex versus semaphore; race conditions.",
        "Deadlock and its four necessary conditions.",
        "Paging, segmentation, virtual memory and page replacement.",
      ],
    },
    {
      title: "Computer Networks",
      points: [
        "OSI and TCP/IP models and layer responsibilities.",
        "TCP (connection-oriented, reliable) versus UDP (connectionless, fast).",
        "IP addressing, DNS, DHCP and ARP.",
        "HTTP/HTTPS, routing and the three-way handshake.",
        "Congestion control and basic network security concepts.",
      ],
    },
    {
      title: "DBMS Essentials",
      points: [
        "Primary, foreign and candidate keys; functional dependency.",
        "Normal forms: 1NF, 2NF, 3NF, BCNF.",
        "Joins, GROUP BY/HAVING, aggregate functions and subqueries.",
        "Indexing, transactions, ACID properties and serialisability.",
        "Views as virtual tables built on a SELECT query.",
      ],
    },
    {
      title: "Communication / SVAR expectations",
      points: [
        "Clear pronunciation and steady pace rather than rushed speech.",
        "Grammatically correct, complete sentences in spoken answers.",
        "Structured responses: intro, 1–2 points, conclusion.",
        "Active listening — many tasks require repeating or answering based on audio prompts.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "Quant & Grammar Foundation",
      daily: ["45 minutes quantitative aptitude", "35 minutes logical reasoning", "25 minutes verbal ability", "Revise one formula sheet section"],
      goal: "Finish number system, percentages, profit & loss, SI/CI, time & work and core grammar rules.",
    },
    {
      week: "Week 2",
      title: "Reasoning & Series Practice",
      daily: ["Series, coding-decoding and blood relations sets", "Syllogisms and statement-conclusion practice", "Seating arrangement puzzles", "20 verbal RC/error-spotting questions"],
      goal: "Solve reasoning puzzles within 90 seconds each and identify syllogism traps confidently.",
    },
    {
      week: "Week 3",
      title: "Programming MCQs & Output Tracing",
      daily: ["45 minutes programming MCQs", "20+ output-prediction questions", "Revise OOP pillars", "10 DBMS/SQL theory questions"],
      goal: "Trace any loop, recursion or pointer question in under a minute; recall OOP concepts fluently.",
    },
    {
      week: "Week 4",
      title: "CS Fundamentals — OS, Networks, DBMS",
      daily: ["30 minutes OS topics", "30 minutes computer networks", "30 minutes SQL query practice", "Revise one DSA topic"],
      goal: "Comfortable answering scheduling, deadlock, OSI layer and normalisation questions without notes.",
    },
    {
      week: "Week 5",
      title: "Coding & DSA",
      daily: ["60 minutes coding and DSA", "5 easy array/string/math problems", "2 medium problems (sliding window, hashing, binary search)", "1 linked-list or tree problem"],
      goal: "50+ easy problems and 20+ medium problems solved from memory, including Kadane's and subarray-sum-K.",
    },
    {
      week: "Week 6",
      title: "Full Mocks + Communication + Interview Prep",
      daily: ["One full 120-minute timed mock", "20 minutes spoken-English/SVAR practice", "One peer mock technical interview", "Revise project story and OOP/DBMS/OS answers"],
      goal: "Two full assessment simulations completed, clear spoken English and a rehearsed project explanation.",
    },
  ],
  examDayStrategy: [
    { section: "Quantitative Ability (25 Qs)", target: "35 min — solve direct-formula questions first, skip long DI sets initially." },
    { section: "Logical Reasoning (25 Qs)", target: "35 min — attempt series and coding-decoding fast, save puzzles for later." },
    { section: "Verbal Ability (25 Qs)", target: "25 min — answer grammar and vocabulary MCQs quickly, budget time for RC passages." },
    { section: "Programming MCQs (20 Qs)", target: "25 min — trace output questions on paper before selecting an option." },
    { section: "Coding (if included)", target: "Attempt the easier problem first; test edge cases before submitting." },
    { section: "Communication / SVAR", target: "Speak clearly at a steady pace; structure answers with intro–point–conclusion." },
  ],
  codingTimeSplit: [
    "Read all problems first — ~3 min",
    "Solve the easier problem — ~20–25 min",
    "Second problem (if given) — ~20–25 min",
    "Edge cases and re-runs (empty input, duplicates, negatives) — ~5 min",
    "Full correct submissions matter more in the technical interview follow-up than raw speed",
  ],
  interviewProcess: [
    {
      title: "Technical Interview",
      points: [
        "Explain your project architecture and your individual contribution.",
        "Which programming language do you prefer, and why?",
        "OOP: explain the four pillars; difference between overloading and overriding.",
        "Reverse a linked list; detect a cycle in a linked list.",
        "Find the first non-repeating character; explain binary search.",
        "DBMS: what is normalisation; write a query for the second-highest salary; ACID properties.",
        "OS & networks: process vs thread, deadlock, TCP vs UDP, what happens when a URL is entered into a browser.",
      ],
    },
    {
      title: "HR Interview",
      points: [
        "Why Mphasis? Tell me about yourself.",
        "Are you willing to relocate and comfortable with shifts?",
        "What are your strengths and weaknesses?",
        "Describe a challenge you faced in a project and how you solved it.",
        "Where do you see yourself in five years?",
      ],
    },
  ],
  mocks: [
    { title: "Mock 1 — Full Written Assessment", details: ["95 questions in 120 minutes with the exact section split", "Target 70%+ overall with no section left blank"] },
    { title: "Mock 2 — Programming MCQ & Output Tracing Sprint", details: ["20 output-prediction questions in 25 minutes", "Trace on paper; log every mistake by category (increment, scope, recursion)"] },
    { title: "Mock 3 — Coding Round", details: ["1–2 problems in 45 minutes at easy-to-medium difficulty", "Test with empty, single-element and duplicate inputs"] },
    { title: "Mock 4 — Communication / SVAR Simulation", details: ["Record short spoken answers to 5 topics", "Review for filler words, pace and grammar accuracy"] },
    { title: "Mock 5 — Interview Simulation", details: ["25 min technical covering OOP, DBMS, OS, networks and project", "15 min HR covering shifts, relocation and motivation"] },
  ],
  finalChecklist: [
    "Must-do: number system, percentages, profit & loss, SI/CI, time & work, speed–time–distance formulas memorised",
    "Must-do: series, coding-decoding, syllogisms and seating-arrangement techniques practised",
    "Must-do: grammar rules — subject-verb agreement, articles, prepositions, active/passive voice",
    "Must-do: 20+ programming output-tracing questions solved correctly under time",
    "Must-do: OOP four pillars, DBMS normalisation and a second-highest-salary SQL query ready",
    "Should-do: linked lists, trees, BFS/DFS, sliding window and hashing problems practised",
    "Should-do: at least one full 120-minute timed mock completed",
    "Interview & communication: rehearsed project story and clear, grammatically correct spoken answers",
  ],
  faqs: [
    {
      q: "What is the Mphasis Software Engineer Trainee exam pattern in 2026?",
      a: "The most commonly reported pattern is 95 questions in 120 minutes — 25 quantitative ability, 25 logical reasoning, 25 verbal ability and 20 programming/technical MCQs. Some drives add 1–2 coding problems or use a shorter AMCAT-style variant, so prepare for both formats.",
    },
    {
      q: "Does Mphasis have a coding round?",
      a: "It depends on the drive. A recent Mphasis experience reported 30 aptitude, 30 logical, 20 programming MCQs and two coding problems in round one, while other drives report an AMCAT-style test without dedicated coding. Prepare basic-to-medium coding regardless.",
    },
    {
      q: "What is the Mphasis communication / SVAR round?",
      a: "A spoken-English assessment testing listening, pronunciation, fluency and grammar in spoken responses. It can appear before or after the technical interview depending on the campus drive, and is treated as an important, often elimination, stage.",
    },
    {
      q: "What topics matter most for the Mphasis technical interview?",
      a: "Your project architecture and contribution, OOP four pillars, DBMS normalisation and SQL (especially the second-highest-salary query), OS basics (process vs thread, deadlock, scheduling) and networking basics (TCP vs UDP, what happens after a URL is entered in a browser).",
    },
    {
      q: "How should I split my time in the Mphasis written test?",
      a: "Roughly match the given time per section — 35 min quant, 35 min logical, 25 min verbal, 25 min programming MCQs — and bank easy, formula-based questions first before spending time on lengthy DI sets or puzzles.",
    },
    {
      q: "Is an internship or certification an advantage for Mphasis hiring?",
      a: "The written assessment and interviews focus primarily on aptitude, CS fundamentals, coding and communication. Relevant certifications or internships can strengthen your profile discussion but are not a substitute for solid fundamentals across all sections.",
    },
  ],
};
