import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Myntra SDE-1 (Backend / Frontend) role-wise prep dataset.
 * Source: /mnt/user-uploads/pasted-2026-08-16T14-21-50-914Z.txt
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/myntra-prep
 */
export const myntraPrep: ExamPrepCompany = {
  slug: "myntra-prep",
  name: "Myntra",
  domain: "myntra.com",
  brandColor: "#FF3F6C",
  category: "Indian Unicorn",
  role: "SDE-1 (Backend / Frontend)",
  examMode: "Online assessment (coding + tech MCQs) + technical, LLD and hiring manager rounds",
  totalSummary: "2–3 DSA problems in 60–90 min + technical MCQs (10-20 min) followed by multiple interview rounds.",
  seoTitle: "Myntra SDE-1 Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Myntra 2026 SDE-1 prep: 60-90 min online assessment pattern, DSA syllabus, LLD design questions, SQL bank, and an 8-week roadmap for backend and frontend roles.",
  h1: "Myntra SDE-1 — Hiring Pattern, Technical Syllabus & 8-Week Prep Roadmap 2026",
  intro:
    "Myntra's SDE-1 hiring is a product-engineering focused process rather than a mass-recruitment aptitude exam. It starts with a rigorous coding assessment followed by multiple rounds covering DSA, Low-Level Design (LLD), CS fundamentals, and hiring manager discussions. This guide provides a comprehensive roadmap for both backend and frontend tracks, focusing on real-world engineering problem solving.",
  examStructure: [
    { name: "Online Coding", questions: "2–3 problems", time: "60–90 min", type: "Coding (DSA)", difficulty: "Medium–Hard" },
    { name: "Technical MCQs", questions: "10–20", time: "10–20 min", type: "MCQ (CS Fundamentals)", difficulty: "Medium" },
    { name: "DSA Interview", questions: "1–2 problems", time: "45–60 min", type: "Live Coding", difficulty: "Medium–Hard" },
    { name: "Technical / LLD Round", questions: "1–2 design tasks", time: "45–60 min", type: "LLD & Fundamentals", difficulty: "Hard" },
    { name: "Hiring Manager", questions: "Varies", time: "30–60 min", type: "Product & Ownership", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. Core DSA & Algorithms",
      groups: [
        { title: "Arrays & Strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Subarrays and subsequences", "Frequency counting", "Palindromes", "Anagrams", "String matching", "Minimum window"] },
        { title: "Linked Lists", items: ["Reverse (iterative/recursive)", "Reverse in groups of k", "Detect cycle", "Cycle-entry point", "Middle node", "Merge k sorted lists", "Palindrome check", "Clone with random pointers"] },
        { title: "Stacks & Queues", items: ["Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum", "Queue using stacks", "Monotonic stack", "Expression evaluation"] },
        { title: "Trees & Graphs", items: ["Height & diameter", "LCA", "Serialize & deserialize", "Build from traversals", "Root-to-leaf path sum", "Vertical & boundary traversal", "BFS & DFS", "Topological sort", "Dijkstra", "DSU", "Number of islands", "Word ladder"] },
        { title: "Dynamic Programming", items: ["House robber", "Coin change", "0/1 knapsack", "Longest increasing subsequence", "Edit distance", "Stock buy-sell series", "Grid DP", "Partition DP", "Tree DP basics"] },
      ],
    },
    {
      section: "2. Backend Specialization",
      groups: [
        { title: "Technologies", items: ["Java / Spring Boot", "Node.js", "REST APIs", "Microservices architecture"] },
        { title: "Engineering Fundamentals", items: ["Database indexing", "Caching (Redis)", "Messaging (Kafka/RabbitMQ)", "Resilience & Circuit breakers", "API design", "Idempotency"] },
      ],
    },
    {
      section: "3. Frontend Specialization",
      groups: [
        { title: "Core Web", items: ["JavaScript Fundamentals", "TypeScript", "React / Next.js", "State management (Redux/Context)"] },
        { title: "Performance & Rendering", items: ["Browser rendering pipeline", "DOM and events", "Performance optimisation", "Web Accessibility", "Frontend testing (Jest/Cypress)"] },
      ],
    },
    {
      section: "4. Low-Level Design (LLD)",
      groups: [
        { title: "OO Design", items: ["SOLID principles", "Design Patterns (Factory, Strategy, Observer, Singleton)", "Composition vs Inheritance", "Thread-safe classes"] },
        { title: "E-commerce Use Cases", items: ["Shopping cart system", "Product catalogue with filters", "Order management service", "Coupon engine", "Inventory reservation", "Notification service"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Minimum swaps to sort", detail: "Use cycle decomposition by mapping original indices after sorting a copy of the array." },
    { topic: "Longest consecutive sequence", detail: "Requires O(n) approach using a hash set to track sequence starts." },
    { topic: "Peak element discovery", detail: "Binary search application on unsorted arrays with specific property gradients." },
    { topic: "Directed graph cycle detection", detail: "Critical for dependency tracking; use DFS with recursion stack or Kahn's algorithm (BFS)." },
    { topic: "Maximum product subarray", detail: "Tricky DP because negative values can flip roles of current min and max." },
    { topic: "LRU Cache design", detail: "Standard LLD/DSA mix requiring Hash Map and Doubly Linked List for O(1) operations." },
  ],
  resources: [
    {
      group: "DSA & Coding",
      links: [
        { label: "LeetCode — Myntra Tagged", url: "https://leetcode.com/company/myntra/" },
        { label: "GeeksforGeeks Myntra Archive", url: "https://www.geeksforgeeks.org/myntra-interview-experience/" },
        { label: "CodeStudio DSA Sheets", url: "/dsa-sheets" },
      ],
    },
    {
      group: "System Design & LLD",
      links: [
        { label: "CodeStudio LLD Course", url: "/vault/course/lld" },
        { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
        { label: "Refactoring Guru (Patterns)", url: "https://refactoring.guru/design-patterns" },
      ],
    },
    {
      group: "Frontend & Backend",
      links: [
        { label: "MDN Web Docs", url: "https://developer.mozilla.org/" },
        { label: "Spring Boot Guide", url: "https://spring.io/guides" },
        { label: "Node.js Best Practices", url: "https://github.com/goldbergyoni/nodebestpractices" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Arrays & Strings (Top 10)",
      items: [
        "Smallest missing positive integer",
        "Longest substring without repetition",
        "Maximum subarray sum (Kadane)",
        "Product of array except self",
        "Group anagrams",
        "Minimum window substring",
        "Subarray sum equals K",
        "Merge intervals",
        "Minimum swaps to sort",
        "Longest consecutive sequence",
      ],
    },
    {
      group: "Advanced (Trees, Graphs, DP)",
      items: [
        "Lowest Common Ancestor (Binary Tree)",
        "Serialize and deserialize a binary tree",
        "Number of islands (Grid BFS/DFS)",
        "Dijkstra's shortest path algorithm",
        "Word ladder problem",
        "House robber / Coin change (DP)",
        "Edit distance (DP)",
        "Stock buy-sell series (I, II, III)",
        "Directed graph cycle detection",
        "LRU Cache implementation",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "DSA / Problem Solving",
      items: [
        "Find the number of ways to reach a target sum using given numbers (DP).",
        "Find a peak element in an array using O(log N) approach.",
        "Find the longest Fibonacci-like subsequence using DP and value-to-index mapping.",
        "Reverse a linked list in O(1) space and explain the complexity.",
        "Detect a cycle in a directed graph using DFS colouring.",
      ],
    },
    {
      group: "Low-Level Design (LLD)",
      items: [
        "Design a shopping-cart system supporting product variants, coupons, and inventory reservation.",
        "Design a product catalogue supporting size, colour, and brand filters with efficient pagination.",
        "Design a notification service with retries, rate limiting, and support for multiple channels (Email/SMS).",
        "Design a delivery-status tracker that handles eventual consistency and duplicate events.",
      ],
    },
    {
      group: "Technical Fundamentals",
      items: [
        "What happens when you enter a URL in a browser? (DNS to Rendering)",
        "Explain the difference between caching and database indexing.",
        "How do you handle price changes between a user adding an item to the cart and checking out?",
        "What is idempotency in an API and why is it important for payment systems?",
        "Explain the circuit breaker pattern in microservices.",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "E-commerce Queries",
      queries: [
        { label: "Second highest distinct price", sql: "SELECT MAX(price)\nFROM products\nWHERE price < (\n    SELECT MAX(price)\n    FROM products\n);" },
        { label: "Top products per category (Window Function)", sql: "SELECT category, product_id, sales,\n       RANK() OVER (\n           PARTITION BY category\n           ORDER BY sales DESC\n       ) AS rank_in_category\nFROM product_sales;" },
        { label: "Frequent buyers", sql: "SELECT user_id\nFROM orders\nGROUP BY user_id\nHAVING COUNT(*) > 3;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation, and Durability — ensuring reliable database transactions." },
    { q: "Difference between TCP and UDP?", a: "TCP is connection-oriented and reliable; UDP is connectionless and faster but unreliable." },
    { q: "What is database normalization?", a: "Organizing data to reduce redundancy and improve data integrity (1NF, 2NF, 3NF, BCNF)." },
    { q: "What is a deadlock?", a: "A situation where two or more processes are blocked forever, each waiting on the other." },
  ],
  oopConcepts: [
    { term: "SOLID Principles", detail: "Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, Dependency Inversion." },
    { term: "Composition vs Inheritance", detail: "Favoring composition allows for more flexible and decoupled code compared to deep inheritance hierarchies." },
    { term: "Design Patterns", detail: "Factory (object creation), Strategy (swapping algorithms), Observer (event systems), Singleton (guaranteed single instance)." },
    { term: "Thread Safety", detail: "Writing code that functions correctly during simultaneous execution by multiple threads." },
  ],
  oopSnippets: [
    {
      title: "LRU Cache Skeleton (Hash Map + Doubly Linked List)",
      language: "java",
      code: "class Node {\n    int key, value;\n    Node prev, next;\n}\n\nclass LRUCache {\n    private Map<Integer, Node> map = new HashMap<>();\n    private Node head, tail;\n    private int capacity;\n\n    public int get(int key) {\n        if (map.containsKey(key)) {\n            Node node = map.get(key);\n            moveToHead(node);\n            return node.value;\n        }\n        return -1;\n    }\n\n    public void put(int key, int value) {\n        // implementation of put with eviction logic\n    }\n}" },
    {
      title: "Strategy Pattern for Coupon Engine",
      language: "java",
      code: "interface DiscountStrategy {\n    double apply(double total);\n}\n\nclass PercentageDiscount implements DiscountStrategy {\n    private double percent;\n    public double apply(double total) { return total * (1 - percent/100); }\n}\n\nclass FlatDiscount implements DiscountStrategy {\n    private double amount;\n    public double apply(double total) { return total - amount; }\n}" },
  ],
  osBasics: [
    { title: "Process & Thread", points: ["Process vs Thread memory sharing", "Context switching overhead", "Thread safety mechanisms (Mutex, Semaphores)", "CPU scheduling algorithms"] },
    { title: "Networking for SDEs", points: ["HTTP/HTTPS differences", "TCP 3-way handshake", "REST API principles", "Load balancing strategies", "DNS resolution process"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "Arrays, Hashing & Complexity", daily: ["Solve 10 array problems (Prefix sum, Sliding window)", "Revise Time/Space complexity limits"], goal: "Master basic array manipulation and optimization." },
    { week: "Week 2", title: "Two Pointers & Binary Search", daily: ["Peak element, Search in rotated array", "Two sum variations"], goal: "Learn to handle sorted and structured data efficiently." },
    { week: "Week 3", title: "Linked Lists & Stacks/Queues", daily: ["Reverse in groups of k", "Largest rectangle in histogram", "Min stack"], goal: "Understand pointer manipulation and monotonic structures." },
    { week: "Week 4", title: "Trees & Recursion", daily: ["LCA, Diameter, Tree views", "Serialization/Deserialization"], goal: "Get comfortable with tree traversals and recursive thinking." },
    { week: "Week 5", title: "Graphs & Disjoint Sets", daily: ["Number of islands, Dijkstra", "Cycle detection in directed graphs"], goal: "Master connectivity and shortest path problems." },
    { week: "Week 6", title: "Dynamic Programming", daily: ["Coin change, Edit distance", "Stock buy-sell problems"], goal: "Identify overlapping subproblems and optimal substructure." },
    { week: "Week 7", title: "OO Design, DBMS & OS", daily: ["SOLID principles, Design Patterns", "SQL Window functions, ACID properties", "Process vs Threads"], goal: "Strengthen CS fundamentals and design thinking." },
    { week: "Week 8", title: "Mock Tests & LLD Practice", daily: ["Timed online assessments", "Design Shopping Cart / Notification Service", "Project walkthrough"], goal: "Simulate real interview conditions and refine communication." },
  ],
  examDayStrategy: [
    { section: "Brute Force First", target: "State the simple solution to clarify understanding before optimizing." },
    { section: "Constraint Check", target: "Identify N size to choose between O(N), O(N log N), or O(N^2)." },
    { section: "Test Cases", target: "Dry run with empty, single-element, and maximum-size inputs." },
    { section: "LLD Discussion", target: "Clarify requirements and identify entities before writing class diagrams." },
    { section: "Ownership (HM Round)", target: "Prepare a 2-minute and 10-minute version of your best project." },
  ],
  codingTimeSplit: ["45 min: Core DSA logic", "15 min: Edge case handling", "15 min: Code cleanup & modularity", "15 min: Complexity analysis"],
  interviewProcess: [
    { title: "Online Assessment", points: ["2-3 coding problems", "Medium to Hard difficulty", "Platform: Mettl / HackerRank"] },
    { title: "DSA Rounds", points: ["Live coding on shared editor", "Focus on clean code and logic optimization", "Constraint-heavy problems"] },
    { title: "LLD / Machine Coding", points: ["Design a functional component", "Focus on extensibility and SOLID principles", "May involve writing running code"] },
    { title: "Hiring Manager", points: ["Cultural fitment", "Past project deep-dive", "Product thinking scenarios"] },
  ],
  mocks: [
    { title: "Myntra Pattern Mock 1", details: ["1 Easy, 2 Medium DSA", "15 SQL MCQs", "Total 90 mins"] },
    { title: "LLD Design Mock", details: ["Design an Inventory Reservation system", "Handle race conditions", "Support multi-region filters"] },
  ],
  finalChecklist: [
    "Mastered Sliding Window and Two Pointers?",
    "Can explain LRU Cache implementation?",
    "Reviewed SOLID principles and 3-4 Design Patterns?",
    "Comfortable with SQL Joins and Window functions?",
    "Prepared 'Project Deep Dive' for HM round?",
    "Understood circuit breaker and idempotency concepts?",
  ],
  faqs: [
    { q: "Is Myntra's process different from mass-recruiters?", a: "Yes, it is product-company focused, prioritizing deep technical skills, LLD, and system design over generic aptitude." },
    { q: "What is the difficulty level of coding problems?", a: "Usually LeetCode Medium, with at least one problem pushing toward Hard difficulty." },
    { q: "Does Myntra ask for frontend-specific DSA?", a: "Frontend roles still involve standard DSA rounds, though problem contexts may lean toward string manipulation or DOM-like tree structures." },
  ],
};
