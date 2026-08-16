import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Zerodha (Software Engineer) prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/zerodha-prep
 */
export const zerodhaPrep: ExamPrepCompany = {
  slug: "zerodha-prep",
  name: "Zerodha",
  domain: "zerodha.com",
  brandColor: "#387ED1",
  category: "Finance & Quant",
  role: "Software Engineer",
  examMode: "Online assessment / take-home coding + technical, system design and culture rounds",
  totalSummary: "Medium-hard DSA (1–2 problems in 60–90 min) + Machine coding (live or take-home) + Trading-domain system design & culture fit.",
  seoTitle: "Zerodha Software Engineer Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Zerodha 2026 prep: Medium-hard DSA, machine coding (OMS, Matching Engine), trading-domain system design (Kite-like architecture, low latency) and 8-week roadmap.",
  h1: "Zerodha Software Engineer — Hiring Process, Syllabus & 8-Week Prep Roadmap 2026",
  intro:
    "Zerodha is a product-first engineering team. Their process is highly selective, focusing on clean code, system design for high-concurrency trading, and deep curiosity about financial markets. This guide covers the DSA core, machine coding patterns, trading-domain mechanics, and a structured 8-week roadmap to crack the role.",
  examStructure: [
    { name: "Technical Screen", questions: "1 problem / task", time: "20–30 min", type: "DSA / Project walkthrough", difficulty: "Medium" },
    { name: "Online Assessment", questions: "1–2 problems", time: "60–90 min", type: "Coding (Algorithms & Debugging)", difficulty: "Medium–Hard" },
    { name: "Machine Coding", questions: "1 task", time: "90–120 min", type: "Live / Take-home (Clean Code)", difficulty: "Hard" },
    { name: "DSA Round", questions: "1–2 problems", time: "45–60 min", type: "Live coding & Complexity", difficulty: "Medium–Hard" },
    { name: "Domain & System Design", questions: "Case study", time: "45–60 min", type: "Trading systems, Latency, Reliability", difficulty: "Hard" },
    { name: "Culture / Leadership", questions: "Varies", time: "30–45 min", type: "Ownership & Communication", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. DSA Core",
      groups: [
        { title: "Arrays & Strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimization", "Subarrays & subsequences", "Frequency counting", "Palindromes", "Anagrams", "String matching", "Minimum window", "Coordinate compression"] },
        { title: "Linked Lists & Stacks", items: ["Reverse in groups of k", "Detect cycle entry node", "Merge sorted lists", "Clone random-pointer list", "Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum"] },
        { title: "Trees & Graphs", items: ["Traversals (Iterative)", "Level-order", "Lowest Common Ancestor", "Validate BST", "Serialize/Deserialize", "BFS & DFS", "Cycle detection", "Topological sort", "Dijkstra", "DSU", "Strongly Connected Components"] },
        { title: "Dynamic Programming", items: ["House robber", "Coin change", "0/1 Knapsack", "LIS & LCS", "Edit distance", "Stock buy-sell", "Partition DP", "Tree DP"] },
      ],
    },
    {
      section: "2. Trading-Domain & System Design",
      groups: [
        { title: "Market Mechanics", items: ["Market vs Limit vs Stop-loss orders", "Bid-Ask spread", "Liquidity & Slippage", "Market Depth", "Margin & Leverage", "Order Lifecycle (Validated -> Open -> Filled)"] },
        { title: "Kite-like Architecture", items: ["User Auth & KYC", "Instrument Catalogue", "Market-data feed (Streaming)", "Order Management Service (OMS)", "Risk & Margin service", "Exchange adapter", "Portfolio & Ledger"] },
        { title: "Low-Latency Systems", items: ["In-memory data structures", "Efficient serialization (Protobuf/gRPC)", "Non-blocking I/O", "Event-driven architecture", "Lock contention & Backpressure", "p99 Latency optimization", "Batching & Connection pooling"] },
      ],
    },
    {
      section: "3. CS Fundamentals",
      groups: [
        { title: "Operating Systems", items: ["Process vs Thread", "Thread safety & Race conditions", "Mutex vs Semaphore", "Concurrency basics", "Garbage collection impact"] },
        { title: "Networking & DBMS", items: ["TCP vs UDP (High-speed feeds)", "Database indexing", "ACID properties", "Isolation levels", "Eventual consistency", "Pub/Sub streaming"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Order Idempotency", detail: "Preventing duplicate orders using unique request keys and atomic persistence." },
    { topic: "Matching Engine Logic", detail: "Simulating high-speed bid/ask matching using priority queues and order-state management." },
    { topic: "Real-time Margin Calculation", detail: "Calculating risk and available funds during high market volatility." },
    { topic: "Market-data Fan-out", detail: "Distributing price updates to millions of clients with minimal latency." },
    { topic: "LRU Cache / Rate Limiter", detail: "Standard machine coding tasks focused on efficiency and thread safety." },
  ],
  resources: [
    {
      group: "DSA & Coding",
      links: [
        { label: "LeetCode Zerodha Track", url: "https://leetcode.com/problemset/all/?search=zerodha" },
        { label: "CodeStudio DSA Sheets", url: "/dsa-sheets" },
        { label: "Clean Code (Uncle Bob) Principles", url: "https://blog.cleancoder.com/" },
      ],
    },
    {
      group: "System Design & Trading",
      links: [
        { label: "Zerodha Tech Blog", url: "https://zerodha.tech/" },
        { label: "High Scalability Blog", url: "http://highscalability.com/" },
        { label: "Trading Terminal Design (Kite)", url: "https://zerodha.com/kite/" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Maximum subarray sum", "Smallest missing positive integer", "Product of array except self", "Minimum swaps to sort", "Merge intervals", "Group anagrams", "Subarray sum equals K", "Longest consecutive sequence"] },
    { group: "Advanced DSA", items: ["LRU Cache implementation", "Kth-smallest element in BST", "Detect cycle in directed graph", "Shortest path in weighted graph", "Maximum product subarray", "Trie for auto-complete", "Segment tree for range queries"] },
  ],
  sampleQuestions: [
    {
      group: "System Design Scenarios",
      items: [
        "Design an Order Management System (OMS) that handles 1M+ orders per minute.",
        "How would you distribute market prices to 10M concurrent users in real-time?",
        "Design a portfolio tracker that calculates realized/unrealized P&L in real-time.",
        "How do you handle exchange-side connection failure and state reconciliation?",
      ],
    },
    {
      group: "Technical Questions",
      items: [
        "What is the difference between TCP and UDP? When would you use UDP in trading?",
        "Explain the CAP theorem in the context of a ledger system.",
        "How do you ensure idempotency in a payment or order API?",
        "Describe a situation where you had to debug a low-level memory or concurrency issue.",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Ledger & Orders",
      queries: [
        { label: "User P&L summary", sql: "SELECT user_id, SUM(realized_pnl) FROM trades GROUP BY user_id;" },
        { label: "Unfilled orders count", sql: "SELECT instrument, COUNT(*) FROM orders WHERE status = 'OPEN' GROUP BY instrument;" },
        { label: "High-volume instruments", sql: "SELECT instrument_id, SUM(quantity) as vol FROM trades WHERE trade_time > NOW() - INTERVAL '1 hour' GROUP BY instrument_id ORDER BY vol DESC LIMIT 10;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is an Idempotency Key?", a: "A unique identifier sent by the client to ensure that the same request processed twice results in only one action (e.g., placing one order instead of two)." },
    { q: "Market Order vs Limit Order?", a: "Market orders prioritize execution speed at the best current price; limit orders prioritize price, executing only at a specified price or better." },
  ],
  oopConcepts: [
    { term: "State Machine", detail: "Modeling order lifecycles (Created -> Validated -> Open -> Filled) to ensure valid transitions." },
    { term: "Interface-based Design", detail: "Decoupling the trading engine from different exchange adapters using standard interfaces." },
  ],
  oopSnippets: [
    {
      title: "LRU Cache Skeleton (O(1))",
      language: "cpp",
      code: "class LRUCache {\n    int capacity;\n    list<pair<int, int>> cache; // {key, value}\n    unordered_map<int, list<pair<int, int>>::iterator> map;\npublic:\n    LRUCache(int cap) : capacity(cap) {}\n    int get(int key) {\n        if (map.find(key) == map.end()) return -1;\n        cache.splice(cache.begin(), cache, map[key]);\n        return map[key]->second;\n    }\n    void put(int key, int value) {\n        if (map.find(key) != map.end()) {\n            cache.splice(cache.begin(), cache, map[key]);\n            map[key]->second = value;\n            return;\n        }\n        if (cache.size() == capacity) {\n            map.erase(cache.back().first);\n            cache.pop_back();\n        }\n        cache.push_front({key, value});\n        map[key] = cache.begin();\n    }\n};"
    },
    {
      title: "Order State Machine Enum",
      language: "java",
      code: "public enum OrderStatus {\n    CREATED, VALIDATED, SUBMITTED, OPEN, PARTIALLY_FILLED, FILLED, CANCELLED, REJECTED;\n\n    public boolean isTerminal() {\n        return this == FILLED || this == CANCELLED || this == REJECTED;\n    }\n}"
    }
  ],
  osBasics: [
    { title: "Concurrency & Performance", points: ["Thread pools vs Event loops", "Mutex, Semaphores and Spinlocks", "Garbage collection tuning for low latency", "Backpressure handling in streaming data", "Memory-mapped files for logging"] },
  ],
  weekRoadmap: [
    { week: "Week 1-2", title: "DSA Fundamentals", daily: ["Arrays, Strings, Two-pointers, Sliding Window", "Solve 5-6 problems/day focus on clean code"], goal: "Master core logic and complexity analysis." },
    { week: "Week 3-4", title: "Advanced Structures", daily: ["Trees, Graphs, DSU, Dijkstra", "Solve hard problems on LeetCode/GFG"], goal: "Confidence in complex algorithms." },
    { week: "Week 5-6", title: "CS Core & Domain", daily: ["OS, Networking (TCP/UDP), DBMS (ACID, Indexes)", "Study Trading concepts (Order types, Margin)"], goal: "Build foundation for technical rounds." },
    { week: "Week 7-8", title: "Machine Coding & System Design", daily: ["Build LLD for OMS/Matching Engine", "Design Kite-like architecture", "Practice timed coding"], goal: "Prepare for high-pressure design rounds." },
  ],
  examDayStrategy: [
    { section: "Machine Coding", target: "Focus on readability, extensibility and 'Happy Path' first." },
    { section: "System Design", target: "Clarify non-functional requirements like latency and consistency early." },
  ],
  codingTimeSplit: ["90 min: DSA Core", "45 min: Machine Coding practice", "30 min: Trading Domain study"],
  interviewProcess: [
    { title: "Stage 1: Technical Screen", points: ["Initial screening of resume and 1–2 medium DSA problems."] },
    { title: "Stage 2: Machine Coding", points: ["Deep dive into code quality, entity design, and working implementation."] },
    { title: "Stage 3: Technical / Domain Design", points: ["Discussion on high-scale systems, latency, and trading mechanics."] },
  ],
  mocks: [
    { title: "Machine Coding Mock", details: ["Build a thread-safe Rate Limiter in 90 minutes.", "Build an Order Matching Engine with Price-Time priority."] },
    { title: "System Design Mock", details: ["Design a system to stream live stock prices to 1M clients.", "Design a trade reconciliation system for exchange mismatches."] },
  ],
  finalChecklist: [
    "Clean code principles (SOLID, DRY)",
    "Understanding of p99 latency",
    "Trading order types and life-cycle",
    "Concurrency and thread-safety patterns",
    "Portfolio and P&L calculation logic",
  ],
  faqs: [
    { q: "Does Zerodha hire freshers?", a: "Yes, but they are very selective. High-quality personal projects and open-source contributions are highly valued." },
    { q: "Which programming language is preferred?", a: "Zerodha uses many languages (Go, Python, C++). Language choice in interviews usually depends on the candidate, but low-level understanding is expected." },
  ],
};
