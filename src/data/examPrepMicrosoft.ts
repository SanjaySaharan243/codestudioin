import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Microsoft (SWE Intern Explore/Engage, University Graduate) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/microsoft-prep
 */
export const microsoftPrep: ExamPrepCompany = {
  slug: "microsoft-prep",
  name: "Microsoft",
  domain: "microsoft.com",
  brandColor: "#00A4EF",
  category: "Big Tech / Product",
  role: "SWE Intern (Explore/Engage), SWE University Graduate",
  examMode: "Online Assessment (Codility/HackerRank) + Technical Interviews + Design + Behavioural (Final Loop)",
  totalSummary: "Intern: OA (60–90 min) + 2 Technical Interviews (45 min each). New Grad: OA + Technical Screen + Final Loop (4–5 rounds of coding, design, behavioural + 'As Appropriate' round).",
  seoTitle: "Microsoft SWE Intern & University Graduate Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Microsoft 2026 prep: SWE Intern (Explore/Engage) and University Graduate (New Grad) hiring process, DSA syllabus, LLD/HLD topics, behavioural principles, and 6-month roadmap.",
  h1: "Microsoft SWE Intern & University Graduate — Interview Pattern, Syllabus & Prep Roadmap 2026",
  intro:
    "Microsoft's hiring process for students and recent graduates focuses on strong DSA, clean coding, problem-solving, and alignment with their growth mindset culture. While Intern roles (Explore/Engage) prioritise learning potential and fundamentals, University Graduate roles include design and deep behavioural evaluation through the 'As Appropriate' (AA) round.",
  examStructure: [
    { name: "SWE Intern · Online Assessment", questions: "2–3 problems", time: "60–90 min", type: "Coding", difficulty: "Easy–Medium" },
    { name: "SWE Intern · Technical Interviews (x2)", questions: "1–2 problems each", time: "45 min each", type: "Coding & Fundamentals", difficulty: "Easy–Medium" },
    { name: "University Graduate · Online Assessment", questions: "2–3 problems", time: "60–90 min", type: "Coding", difficulty: "Medium" },
    { name: "University Graduate · Technical Screen", questions: "1–2 problems", time: "45–60 min", type: "Coding", difficulty: "Medium" },
    { name: "University Graduate · Final Loop (x4–5)", questions: "Varies", time: "45 min each", type: "Coding, Design, Behavioural", difficulty: "Medium–Hard" },
    { name: "University Graduate · As Appropriate (AA)", questions: "Varies", time: "45 min", type: "Final Decision / Culture", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. Coding Foundation",
      groups: [
        {
          title: "Arrays & Strings",
          items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Subarrays & subsequences", "Palindromes", "Anagrams", "String matching", "Minimum window", "Coordinate compression", "In-place array operations"],
        },
        {
          title: "Linked Lists, Stacks & Queues",
          items: ["Reverse linked list", "Reverse in groups of k", "Detect a cycle", "Find cycle-entry node", "Merge sorted lists", "Merge k sorted lists", "Clone random-pointer list", "Palindrome linked list", "Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum", "Queue using stacks", "Expression evaluation"],
        },
      ],
    },
    {
      section: "2. Advanced DSA",
      groups: [
        {
          title: "Trees & Graphs",
          items: ["Recursive and iterative traversals", "Level-order traversal", "Height and diameter", "Lowest common ancestor", "Validate BST", "Serialize and deserialize", "Build tree from traversals", "Root-to-leaf path sum", "Maximum path sum", "Vertical and boundary traversal", "Tree views", "BFS and DFS", "Connected components", "Cycle detection", "Topological sorting", "Course scheduling", "Shortest path (Dijkstra)", "DSU", "Strongly connected components"],
        },
        {
          title: "DP & Recursion",
          items: ["1D DP", "Grid DP", "House robber", "Coin change", "0/1 knapsack", "LIS & LCS", "Edit distance", "Word break", "Stock buy-sell", "Partition DP", "Tree DP", "Subsets & Permutations", "N-Queens", "Word search", "Sudoku solver"],
        },
        {
          title: "Advanced Structures",
          items: ["Heaps (Top K elements)", "Median from data stream", "Trie (Autocomplete)", "Segment tree", "Fenwick tree", "LRU cache", "Union-find"],
        },
      ],
    },
    {
      section: "3. Technical & Design",
      groups: [
        {
          title: "Core CS",
          items: ["OOP (Encapsulation, Polymorphism, SOLID)", "OS (Process vs Thread, Deadlocks, Paging, Mutex/Semaphore)", "DBMS (ACID, Normalisation, Indexing, Transactions)", "Networks (TCP/UDP, HTTP/HTTPS, DNS, Load Balancing)"],
        },
        {
          title: "Low-Level Design (LLD)",
          items: ["Parking lot", "Elevator system", "Library system", "Notification service", "LRU cache design", "Rate limiter", "Meeting-room scheduler", "Design patterns (Factory, Strategy, Observer, State)"],
        },
        {
          title: "Lightweight System Design",
          items: ["URL shortener", "Distributed cache", "Chat system", "Search autocomplete", "News feed", "Collaborative document service", "API gateway", "Metrics service"],
        },
      ],
    },
    {
      section: "4. Behavioural & Culture",
      groups: [
        {
          title: "Microsoft Principles",
          items: ["Growth mindset", "Customer focus", "Collaboration", "Ownership", "Inclusion", "Learning from failure"],
        },
        {
          title: "Project Preparation",
          items: ["Architecture & Data structures", "Individual contribution", "Biggest bug & trade-offs", "Complexity & Testing", "Deployment & Monitoring"],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Smallest missing positive", detail: "Target O(n) time and O(1) extra space using in-place placement." },
    { topic: "Minimum window substring", detail: "Classic sliding window problem with a frequency map." },
    { topic: "Median from a stream", detail: "Efficiently finding the median using two heaps (Min-heap and Max-heap)." },
    { topic: "Lowest Common Ancestor", detail: "Recursive traversal in binary trees to find the first common ancestor." },
    { topic: "Directed graph cycle", detail: "Cycle detection using DFS colouring or topological sort (Kahn's algorithm)." },
    { topic: "LRU Cache design", detail: "Combining a Hash map and a Doubly Linked List for O(1) access and update." },
    { topic: "STAR-format behavioural", detail: "Tell me about a difficult problem, a failure, or a disagreement with a teammate." },
    { topic: "Growth Mindset", detail: "Microsoft's core cultural value—show how you learn from feedback and failure." },
  ],
  resources: [
    {
      group: "DSA & Coding",
      links: [
        { label: "LeetCode Microsoft Tagged", url: "https://leetcode.com/company/microsoft/" },
        { label: "GFG Microsoft interview archive", url: "https://www.geeksforgeeks.org/microsoft-interview-experience/" },
        { label: "CodeStudio DSA Sheets", url: "/dsa-sheets" },
      ],
    },
    {
      group: "System & Low-Level Design",
      links: [
        { label: "CodeStudio LLD Course", url: "/vault/course/lld" },
        { label: "CodeStudio HLD Course", url: "/vault/course/hld" },
        { label: "Educative System Design", url: "https://www.educative.io/courses/grokking-modern-system-design-interview-for-engineers-or-managers" },
      ],
    },
    {
      group: "Culture & Careers",
      links: [
        { label: "Microsoft Careers Portal", url: "https://careers.microsoft.com/" },
        { label: "Microsoft Growth Mindset", url: "https://www.microsoft.com/en-us/about/corporate-values" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Arrays & Strings",
      items: [
        "Two-sum and three-sum",
        "Longest substring without repetition",
        "Minimum window substring",
        "Maximum subarray sum (Kadane)",
        "Product of array except self",
        "Smallest missing positive integer",
        "Group anagrams",
        "Subarray sum equals K",
        "Merge intervals",
        "Longest consecutive sequence",
        "Trapping rainwater",
        "Meeting rooms",
      ],
    },
    {
      group: "Linked Lists & Stacks",
      items: [
        "Reverse linked list",
        "Reverse in groups of k",
        "Detect a cycle",
        "Find cycle-entry node",
        "Merge sorted lists",
        "Merge k sorted lists",
        "Clone random-pointer list",
        "Palindrome linked list",
        "Balanced parentheses",
        "Min stack",
        "Next greater element",
        "Largest rectangle in histogram",
        "Sliding-window maximum",
      ],
    },
    {
      group: "Trees & Graphs",
      items: [
        "Level-order traversal",
        "Height and diameter of tree",
        "Lowest common ancestor",
        "Validate BST",
        "Serialize and deserialize binary tree",
        "Build tree from traversals",
        "Number of islands",
        "Shortest path in weighted graph (Dijkstra)",
        "Course scheduling",
        "Directed graph cycle detection",
        "Word ladder",
      ],
    },
    {
      group: "DP & Recursion",
      items: [
        "House robber",
        "Coin change",
        "0/1 knapsack",
        "LIS and LCS",
        "Edit distance",
        "Word break",
        "Subsets and Permutations",
        "N-Queens",
        "Word search",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Coding Problems",
      items: [
        "Find the smallest missing positive integer in O(n) time and O(1) space.",
        "Find the minimum window containing all characters of another string.",
        "Find the median from a stream using two heaps.",
        "Implement an autocomplete dictionary using a Trie plus ranking.",
        "Clone a graph using BFS/DFS with old-to-new mapping.",
        "Find the lowest common ancestor in a binary tree.",
        "Detect a cycle in a directed graph.",
        "Merge K sorted lists using a Min-heap.",
      ],
    },
    {
      group: "Technical & Design",
      items: [
        "Explain process versus thread and context switching.",
        "What is a race condition and how to prevent it?",
        "Difference between mutex and semaphore.",
        "What are ACID properties in DBMS?",
        "Explain database indexing and isolation levels.",
        "TCP versus UDP: when to use which?",
        "What happens after you enter a URL in the browser?",
        "Design a parking lot or an elevator system.",
        "Design a rate limiter using token bucket or leaky bucket.",
      ],
    },
    {
      group: "Behavioural (STAR format)",
      items: [
        "Tell me about a difficult technical problem you solved.",
        "Describe a time you disagreed with a teammate and how you handled it.",
        "Tell me about a failure and what you learned from it.",
        "Describe a time you took initiative on a project.",
        "Why Microsoft? Which product interests you the most?",
        "Describe a time you helped another person grow or succeed.",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Database Concepts",
      queries: [
        { label: "Basic selection", sql: "SELECT * FROM Employees WHERE Department = 'Azure' AND Salary > 100000;" },
        { label: "Join example", sql: "SELECT e.Name, d.DeptName\nFROM Employees e\nINNER JOIN Departments d ON e.DeptID = d.ID;" },
        { label: "Aggregation", sql: "SELECT Department, COUNT(*) as Headcount, AVG(Salary) as AvgSalary\nFROM Employees\nGROUP BY Department\nHAVING COUNT(*) > 10;" },
      ],
    },
    {
      category: "Schema & Constraints",
      queries: [
        { label: "Creating index", sql: "CREATE INDEX idx_user_email ON Users(Email);" },
        { label: "Unique constraint", sql: "ALTER TABLE Products ADD CONSTRAINT UC_ProductCode UNIQUE (Code);" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is the difference between Clustered and Non-Clustered indexing?", a: "Clustered index determines the physical order of data in the table (one per table), while Non-Clustered index creates a separate structure to point to the data." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation, and Durability—ensuring reliable database transactions." },
    { q: "What is a deadlock in DBMS?", a: "A situation where two or more transactions are waiting for each other to release locks, causing a circular dependency." },
    { q: "Explain database normalization.", a: "The process of organizing data to reduce redundancy and improve data integrity (1NF, 2NF, 3NF, BCNF)." },
  ],
  oopConcepts: [
    { term: "SOLID Principles", detail: "Single responsibility, Open-closed, Liskov substitution, Interface segregation, and Dependency inversion." },
    { term: "Composition vs Inheritance", detail: "Preferring composition (has-a) over inheritance (is-a) to build more flexible and decoupled systems." },
    { term: "Polymorphism", detail: "Allowing objects of different types to be treated as objects of a common base type, often via overriding or interfaces." },
    { term: "Dependency Injection", detail: "A design pattern where an object's dependencies are provided externally rather than created internally, enhancing testability." },
  ],
  oopSnippets: [
    {
      title: "Lowest Common Ancestor (Binary Tree)",
      language: "java",
      code: "public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n    if (root == null || root == p || root == q) return root;\n    TreeNode left = lowestCommonAncestor(root.left, p, q);\n    TreeNode right = lowestCommonAncestor(root.right, p, q);\n    if (left != null && right != null) return root;\n    return left != null ? left : right;\n}" },
    {
      title: "LRU Cache Skeleton (Hash Map + DLL)",
      language: "cpp",
      code: "class LRUCache {\n    int capacity;\n    list<pair<int, int>> cache;\n    unordered_map<int, list<pair<int, int>>::iterator> map;\npublic:\n    LRUCache(int cap) : capacity(cap) {}\n    int get(int key) {\n        if (map.find(key) == map.end()) return -1;\n        cache.splice(cache.begin(), cache, map[key]);\n        return map[key]->second;\n    }\n    void put(int key, int value) {\n        if (map.find(key) != map.end()) {\n            cache.splice(cache.begin(), cache, map[key]);\n            map[key]->second = value;\n            return;\n        }\n        if (cache.size() == capacity) {\n            map.erase(cache.back().first);\n            cache.pop_back();\n        }\n        cache.push_front({key, value});\n        map[key] = cache.begin();\n    }\n};" },
  ],
  osBasics: [
    { title: "Process & Thread Management", points: ["Process vs Thread: isolated memory vs shared memory space.", "Context switching: the overhead of saving and loading execution states.", "CPU Scheduling: FCFS, SJF, Round Robin, Priority scheduling."] },
    { title: "Memory & Synchronisation", points: ["Paging and Virtual Memory: mapping logical addresses to physical memory.", "Deadlock conditions: Mutual exclusion, Hold and wait, No preemption, Circular wait.", "Mutex vs Semaphore: binary lock vs counter-based resource management."] },
  ],
  weekRoadmap: [
    { week: "Months 1–2", title: "Foundation", daily: ["Arrays, Strings, Linked Lists, Stacks, Queues", "Time & Space Complexity analysis", "Easy-Medium LeetCode problems"], goal: "Master basic data structures and coding accuracy." },
    { week: "Months 3–4", title: "Advanced DSA", daily: ["Trees, Graphs, Heaps, Recursion, DP", "Graph traversals (BFS/DFS) and shortest paths", "Medium-Hard LeetCode problems"], goal: "Build strong problem-solving skills for complex algorithms." },
    { week: "Month 5", title: "Design & Fundamentals", daily: ["OOP, OS, DBMS, Networks", "Low-Level Design (LLD) patterns", "Lightweight System Design scenarios"], goal: "Bridge the gap between coding and engineering design." },
    { week: "Month 6", title: "Revision & Mocks", daily: ["Mock interviews", "Behavioural STAR-format stories", "Project deep-dives", "Timed Online Assessments"], goal: "Polish communication and handle high-pressure environments." },
  ],
  examDayStrategy: [
    { section: "Online Assessment", target: "Finish easy problems quickly to save time for the harder one; ensure all edge cases are handled." },
    { section: "Technical Rounds", target: "Think out loud; discuss your approach before coding; write clean, modular code with meaningful names." },
    { section: "Behavioural Rounds", target: "Be authentic; focus on 'I' (your contribution) but show collaboration; align with Microsoft's growth mindset." },
  ],
  codingTimeSplit: ["10 min: Clarify problem & discuss approach", "25 min: Coding with clean logic", "10 min: Dry run & edge cases"],
  interviewProcess: [
    { title: "Initial Screening", points: ["Recruiter check for eligibility and background.", "Possible brief technical screen."] },
    { title: "Online Assessment", points: ["2–3 coding problems on Codility or HackerRank.", "Focus on efficiency and correctness."] },
    { title: "Final Loop", points: ["4–5 virtual on-site interviews.", "Coding, System/Low-Level Design, and Behavioural evaluation.", "The 'As Appropriate' (AA) round with a senior lead/manager."] },
  ],
  mocks: [
    { title: "DSA Mock", details: ["45 min technical interview with 1 LeetCode Medium/Hard problem.", "Live coding and complexity discussion."] },
    { title: "Design Mock", details: ["Design a scalable service like a Rate Limiter or a Parking Lot.", "LLD class structure and SOLID principle application."] },
  ],
  finalChecklist: [
    "Clean coding without syntax errors",
    "Growth mindset evidence in all stories",
    "Deep understanding of resume projects",
    "Ability to explain trade-offs (e.g., Space vs Time)",
    "STAR format for behavioural answers",
    "Basic knowledge of Azure and Microsoft products",
  ],
  faqs: [
    { q: "Is Microsoft harder than other Big Tech?", a: "Microsoft has a high bar for coding and cultural fit (growth mindset), but the environment is very supportive of learning." },
    { q: "Does every role include system design?", a: "SWE Intern roles usually focus on DSA and LLD, while University Graduate roles often include lightweight system design." },
    { q: "What is the 'As Appropriate' round?", a: "It's a final interview with a senior leader who ensures consistency in hiring and focuses heavily on culture and long-term potential." },
  ],
};
