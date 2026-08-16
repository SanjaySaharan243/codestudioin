import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Meesho (SDE-1) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/meesho-prep
 */
export const meeshoPrep: ExamPrepCompany = {
  slug: "meesho-prep",
  name: "Meesho",
  domain: "meesho.com",
  brandColor: "#F43397",
  category: "Indian Unicorn",
  role: "SDE-1",
  examMode: "Online assessment (3 coding problems) + Technical interviews (DSA, Machine Coding, LLD/System Design)",
  totalSummary: "3 coding problems in 90–165 min (Medium–Hard) · Machine coding round · LLD/System design · Hiring manager round.",
  seoTitle: "Meesho SDE-1 Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Meesho 2026 SDE-1 prep: Online assessment pattern, machine coding tasks, DSA syllabus focusing on graphs and digit DP, LLD topics, and a structured 8-week plan.",
  h1: "Meesho SDE-1 — Hiring Structure, Syllabus & 8-Week Prep Plan 2026",
  intro:
    "Meesho hires SDE-1s through a rigorous process that goes beyond standard DSA. The journey includes a challenging online assessment (often featuring Graph and Digit DP), a machine-coding round where you build working software, and design discussions focused on e-commerce scalability, idempotency, and fault tolerance.",
  examStructure: [
    { name: "Online assessment", questions: "3 coding problems (+ optional MCQs)", time: "90–165 min", type: "DSA (Med–Hard)", difficulty: "Hard" },
    { name: "Machine coding", questions: "1 project task", time: "60–90 min", type: "Build working software + LLD", difficulty: "Medium–Hard" },
    { name: "DSA interview", questions: "1–2 problems", time: "45–90 min", type: "Live coding & optimization", difficulty: "Hard" },
    { name: "LLD / system design", questions: "Varies", time: "45–60 min", type: "Interfaces, scalability, trade-offs", difficulty: "Medium–Hard" },
    { name: "Hiring manager", questions: "Varies", time: "30–60 min", type: "Ownership, impact, culture", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. DSA & Problem Solving",
      groups: [
        { title: "Arrays & strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Subarrays & subsequences", "Frequency counting", "Minimum window substring", "String hashing", "Coordinate compression"] },
        { title: "Linked lists", items: ["Reverse in groups of k", "Detect & find cycle entry", "Merge k sorted lists", "Clone list with random pointers", "Flatten multilevel list", "Palindrome check"] },
        { title: "Stacks & queues", items: ["Monotonic stack", "Largest rectangle in histogram", "Sliding window maximum", "Min stack", "Expression evaluation", "Task scheduler design"] },
        { title: "Trees & BSTs", items: ["Lowest common ancestor", "Serialize & deserialize", "Maximum path sum", "Tree views", "Vertical & boundary traversal", "Binary lifting basics"] },
        { title: "Graphs (High weightage)", items: ["BFS & DFS", "Multi-source BFS", "0–1 BFS", "Cycle detection (Directed/Undirected)", "Topological sort", "Dijkstra’s algorithm", "DSU", "Number of islands", "Word ladder", "Bridges & articulation points"] },
        { title: "Dynamic programming", items: ["Digit DP (Reported in OAs)", "1D & Grid DP", "0/1 & Unbounded knapsack", "Subset sum", "Edit distance", "Stock buy-sell", "Tree DP", "Bitmask DP"] },
      ],
    },
    {
      section: "2. Machine Coding & Design",
      groups: [
        { title: "LLD principles", items: ["SOLID principles", "Class design & interfaces", "Factory pattern", "Strategy pattern", "Observer pattern", "Repository pattern", "State pattern", "Dependency injection", "Thread safety", "Unit testing"] },
        { title: "System design (E-commerce focus)", items: ["Cart & checkout lifecycle", "Inventory reservation with expiry", "Idempotency in APIs", "Payment retries & callbacks", "Scalable product search", "Notification service", "Flash-sale handling", "Consistency vs Availability (CAP)"] },
      ],
    },
    {
      section: "3. Core CS & Engineering",
      groups: [
        { title: "DBMS", items: ["ACID properties", "Indexing strategies", "Transactions & isolation levels", "Joins & window functions", "Normalisation", "Deadlocks", "Sharding & replication basics"] },
        { title: "OS & networking", items: ["Process vs Thread", "Race conditions & Mutex/Semaphore", "Paging & virtual memory", "TCP vs UDP", "HTTP/HTTPS", "Load balancing", "Caching & message queues"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Graph multi-source BFS", detail: "Used for reachability and shortest distance in delivery networks with multiple starting points." },
    { topic: "Digit DP constraints", detail: "Frequently reported in recent assessments: counting numbers with digit sums or specific adjacent digit rules." },
    { topic: "Machine coding (Social Feed)", detail: "Implementing follow/unfollow and fetching top N posts using efficient data structures (Heaps + Graphs)." },
    { topic: "API Idempotency", detail: "How to prevent duplicate orders or charges during network failures—a common design question." },
    { topic: "Inventory locking", detail: "Mechanisms to prevent overselling the same item during high-concurrency events (Flash sales)." },
  ],
  resources: [
    {
      group: "DSA practice",
      links: [
        { label: "LeetCode — Meesho tagged", url: "https://leetcode.com/company/meesho/" },
        { label: "GFG Meesho interview archive", url: "https://www.geeksforgeeks.org/meesho-interview-experience/" },
        { label: "CodeStudio Digit DP guide", url: "/vault/dsa/digit-dp" },
      ],
    },
    {
      group: "Machine coding & LLD",
      links: [
        { label: "Educative — LLD patterns", url: "https://www.educative.io/courses/grokking-the-low-level-design-interview-case-studies" },
        { label: "CodeStudio Machine Coding prep", url: "/vault/machine-coding" },
      ],
    },
    {
      group: "System design",
      links: [
        { label: "High Scalability — E-commerce cases", url: "http://highscalability.com/" },
        { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & strings", items: ["Smallest missing positive integer", "Product of array except self", "Minimum window substring", "Longest consecutive sequence", "Group anagrams", "Subarray sum equals K"] },
    { group: "Linked lists & stacks", items: ["Reverse in groups of k", "Clone list with random pointers", "Next greater element", "Largest rectangle in histogram", "Sliding window maximum"] },
    { group: "Trees & graphs", items: ["Lowest common ancestor", "Serialize & deserialize", "Number of islands", "Course schedule", "Word ladder", "Dijkstra's shortest path"] },
    { group: "DP & advanced", items: ["Digit DP: Count numbers with digit sum K", "Edit distance", "Longest increasing subsequence", "LRU cache implementation", "Trie: Prefix matching"] },
  ],
  sampleQuestions: [
    {
      group: "Coding assessment style",
      items: [
        "Find reachability in a graph with constraints on specific edges (Multi-source BFS/DFS).",
        "Count numbers in range [L, R] where no two adjacent digits are same (Digit DP).",
        "Find the minimum swaps required to sort an array using cycle decomposition.",
        "Implement a social media feed with follow/unfollow and getTopPosts(N).",
        "Detect a cycle in a directed graph using DFS colouring.",
      ],
    },
    {
      group: "Design & LLD tasks",
      items: [
        "Design a Splitwise-like expense sharing application.",
        "Design a parking lot management system with different vehicle types.",
        "Design an e-commerce checkout system handling inventory reservation and payment callbacks.",
        "How would you handle a payment service outage in an order lifecycle?",
        "Explain how you would scale product search for millions of users.",
      ],
    },
    {
      group: "Core CS & HR",
      items: [
        "Explain ACID properties with a banking transaction example.",
        "What is a race condition? How do you prevent it using semaphores?",
        "Difference between process and thread context switching.",
        "Describe a time you took ownership of a critical failure and resolved it.",
        "Why do you want to join Meesho’s engineering team?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Order Analysis",
      queries: [
        { label: "Top spending users", sql: "SELECT user_id, SUM(order_amount)\nFROM orders\nWHERE status = 'DELIVERED'\nGROUP BY user_id\nORDER BY SUM(order_amount) DESC\nLIMIT 10;" },
        { label: "Monthly growth rate", sql: "SELECT DATE_TRUNC('month', order_date) AS month,\n       COUNT(*) AS total_orders,\n       LAG(COUNT(*)) OVER (ORDER BY DATE_TRUNC('month', order_date)) AS prev_month_orders\nFROM orders\nGROUP BY 1;" },
      ],
    },
    {
      category: "Inventory & Sellers",
      queries: [
        { label: "Out of stock items by seller", sql: "SELECT seller_id, COUNT(*)\nFROM inventory\nWHERE stock_quantity = 0\nGROUP BY seller_id\nHAVING COUNT(*) > 5;" },
        { label: "Seller ranking by city", sql: "SELECT seller_name, city, rating,\n       RANK() OVER (PARTITION BY city ORDER BY rating DESC) as city_rank\nFROM sellers;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is the purpose of a Write-Ahead Log (WAL)?", a: "It ensures atomicity and durability by logging changes to a stable storage before applying them to the database." },
    { q: "Explain the difference between optimistic and pessimistic locking.", a: "Optimistic assumes no conflict and checks at commit; pessimistic locks the record immediately to prevent any concurrent access." },
    { q: "What is database sharding?", a: "Horizontal partitioning of a database into smaller, faster, more easily managed parts called shards." },
    { q: "Why use indexing?", a: "To speed up data retrieval at the cost of slower writes and additional storage space." },
  ],
  oopConcepts: [
    { term: "Composition vs Inheritance", detail: "Meesho rounds probe why 'has-a' (composition) is often preferred over 'is-a' (inheritance) for flexible design." },
    { term: "Strategy Pattern", detail: "Used to define a family of algorithms (e.g., different discount calculations) and make them interchangeable." },
    { term: "Observer Pattern", detail: "Ideal for notification systems where multiple services need to react to an order state change." },
    { term: "Interface Segregation", detail: "Ensuring a class doesn't have to implement methods it doesn't use, keeping the system clean." },
  ],
  oopSnippets: [
    {
      title: "LRU Cache (Hash Map + Doubly Linked List)",
      language: "java",
      code: "class LRUCache {\n    Node head, tail;\n    Map<Integer, Node> map;\n    int capacity;\n\n    public int get(int key) {\n        if (!map.containsKey(key)) return -1;\n        Node node = map.get(key);\n        remove(node);\n        addToHead(node);\n        return node.value;\n    }\n\n    public void put(int key, int value) {\n        if (map.containsKey(key)) remove(map.get(key));\n        if (map.size() == capacity) {\n            map.remove(tail.key);\n            remove(tail);\n        }\n        Node newNode = new Node(key, value);\n        map.put(key, newNode);\n        addToHead(newNode);\n    }\n}" },
    {
      title: "Social Feed Skeleton (Max-Heap for Top Posts)",
      language: "java",
      code: "class FeedService {\n    Map<Integer, Set<Integer>> following = new HashMap<>();\n    Map<Integer, List<Post>> userPosts = new HashMap<>();\n\n    public List<Post> getFeed(int userId, int n) {\n        PriorityQueue<Post> pq = new PriorityQueue<>((a, b) -> b.timestamp - a.timestamp);\n        for (int followedId : following.getOrDefault(userId, new HashSet<>())) {\n            pq.addAll(userPosts.getOrDefault(followedId, new ArrayList<>()));\n        }\n        List<Post> result = new ArrayList<>();\n        while (n-- > 0 && !pq.isEmpty()) result.add(pq.poll());\n        return result;\n    }\n}" },
  ],
  osBasics: [
    { title: "Concurrency & Deadlocks", points: ["Mutual Exclusion", "Hold and Wait", "No Preemption", "Circular Wait", "Prevention: Resource ordering or Banker's algorithm"] },
    { title: "Memory Management", points: ["Paging vs Segmentation", "Thrashing", "Virtual memory implementation", "LRU Page Replacement"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "Arrays & Strings", daily: ["Two pointers, Sliding window, Hashing", "Solve 15 Med-Hard problems"], goal: "Master basic data manipulation and string algorithms." },
    { week: "Week 2", title: "Linked Lists & Stacks", daily: ["Groups of K, cycle detection, Monotonic stack", "Implement LRU Cache"], goal: "Understand memory pointers and linear structures." },
    { week: "Week 3", title: "Trees & Heaps", daily: ["LCA, Serialisation, Tree DP basics", "Solve Top-K problems"], goal: "Master recursive thinking and priority queues." },
    { week: "Week 4", title: "Graphs (Deep Dive)", daily: ["Multi-source BFS, Dijkstra, DSU, Topological sort", "Solve 10 graph problems"], goal: "Build confidence in graph traversal and connectivity." },
    { week: "Week 5", title: "Dynamic Programming", daily: ["Grid DP, Knapsack, Digit DP", "Focus on state transitions"], goal: "Master complex state management and range counting." },
    { week: "Week 6", title: "Machine Coding", daily: ["Build Splitwise or Parking Lot from scratch", "Focus on LLD and SOLID"], goal: "Create clean, testable, and working software." },
    { week: "Week 7", title: "System Design & Core CS", daily: ["E-commerce lifecycle, Idempotency, DBMS, OS", "Distributed system basics"], goal: "Learn to scale systems and reason about trade-offs." },
    { week: "Week 8", title: "Revision & Mocks", daily: ["Timed OAs (3 problems in 90 min)", "Mock interviews & HR prep"], goal: "Refine speed and communication skills." },
  ],
  examDayStrategy: [
    { section: "Problem 1 (Medium)", target: "Finish in 25-30 minutes." },
    { section: "Problem 2 (Medium/Hard)", target: "Allocate 40-45 minutes." },
    { section: "Problem 3 (Hard/Graph/DP)", target: "Reserve 60 minutes for complex logic and debugging." },
  ],
  codingTimeSplit: ["25m", "45m", "60m"],
  interviewProcess: [
    { title: "Technical Intensity", points: ["Strong focus on code quality in machine coding", "DSA rounds probe edge cases and time/space optimization", "Design rounds test product thinking alongside engineering"] },
  ],
  mocks: [
    { title: "Assessment Mock", details: ["3 Problems: 1 Graph (Hard), 1 String (Med), 1 DP (Med)", "90-minute timer"] },
    { title: "Machine Coding Mock", details: ["Build a 'Mini E-commerce Order Tracker'", "Time: 90 minutes", "Requirement: Working code + LLD Diagram"] },
  ],
  finalChecklist: [
    "Practised Digit DP?",
    "Can implement LRU Cache in 10 mins?",
    "SOLID principles examples ready?",
    "Machine coding patterns (Splitwise/Social Feed) memorized?",
    "E-commerce order flow (Cart -> Payment -> Delivery) understood?",
  ],
  faqs: [
    { q: "Is Meesho SDE-1 harder than other unicorns?", a: "Yes, Meesho is known for asking advanced topics like Digit DP and multi-source BFS even for junior roles." },
    { q: "What is the most important round?", a: "Both the OA and Machine Coding are high-filtering rounds. Strong design skills are required in later stages." },
  ],
};
