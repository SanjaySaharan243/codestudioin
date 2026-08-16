import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Postman (Associate Software Engineer) prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/postman-prep
 */
export const postmanPrep: ExamPrepCompany = {
  slug: "postman-prep",
  name: "Postman",
  domain: "postman.com",
  brandColor: "#FF6C37",
  category: "Indian Unicorn",
  role: "Associate Software Engineer",
  examMode: "Resume screen, recruiter screen, online coding/take-home, technical interview, machine coding, system design, cross-functional/product round, hiring manager/bar raiser",
  totalSummary: "A product-engineering process focusing on DSA (Medium-Hard), API development (REST), machine coding (clean architecture), and developer-tool system design.",
  seoTitle: "Postman Associate Software Engineer (ASE) Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Postman 2026 prep: ASE hiring process, API design, machine coding, DSA syllabus, REST fundamentals, and a 6-week roadmap for product-engineering roles.",
  h1: "Postman Associate Software Engineer — Hiring Structure, Syllabus & 6-Week Prep Plan 2026",
  intro:
    "Postman hires for product-engineering roles with a focus on DSA, API development, machine coding, and developer experience. The process evaluates your ability to build reliable, scalable developer tools. This guide covers the end-to-end technical and product-thinking requirements sourced from recent engineering reports.",
  examStructure: [
    { name: "Recruiter screen", questions: "Mixed", time: "20–30 min", type: "Background & fit", difficulty: "Easy" },
    { name: "Online coding / Take-home", questions: "2 problems / 1 project", time: "60–90 min", type: "DSA or Implementation", difficulty: "Medium–Hard" },
    { name: "Technical interview", questions: "2–3 topics", time: "45–60 min", type: "DSA & Project deep-dive", difficulty: "Medium–Hard" },
    { name: "Machine coding", questions: "1 problem", time: "45–60 min", type: "Implementation & Tests", difficulty: "Hard" },
    { name: "System design", questions: "1 scenario", time: "45–60 min", type: "Scale & Reliability", difficulty: "Hard" },
    { name: "Product thinking", questions: "Varies", time: "30–45 min", type: "Developer Experience", difficulty: "Medium" },
    { name: "Hiring manager", questions: "Varies", time: "30–60 min", type: "Ownership & Impact", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. DSA & Core Programming",
      groups: [
        { title: "Arrays & Strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Subarrays & subsequences", "Frequency counting", "Palindromes", "Anagrams", "String matching", "Minimum window", "Coordinate compression"] },
        { title: "Advanced Structures", items: ["Reverse linked list", "Reverse in groups of k", "Detect and locate cycle", "Merge sorted lists", "Clone random-pointer list", "Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum", "Expression evaluation"] },
        { title: "Trees & Graphs", items: ["Recursive & iterative traversals", "Level order", "Height & diameter", "Lowest common ancestor", "Validate BST", "Serialize & deserialize", "BFS & DFS", "Connected components", "Cycle detection", "Topological sorting", "Dijkstra’s algorithm", "DSU", "Strongly connected components", "Multi-source BFS"] },
        { title: "Dynamic Programming", items: ["House robber", "Coin change", "0/1 knapsack", "Subset sum", "Grid DP", "LIS / LCS", "Edit distance", "Stock buy-sell", "Partition DP", "Tree DP"] },
      ],
    },
    {
      section: "2. API & Postman Engineering",
      groups: [
        { title: "HTTP & REST Fundamentals", items: ["GET, POST, PUT, PATCH, DELETE", "Idempotency", "Safe vs unsafe methods", "Status codes (2xx, 4xx, 5xx)", "Headers & Cookies", "Query & path parameters", "Pagination", "Filtering & sorting", "CORS & Webhooks", "API versioning"] },
        { title: "Postman Tool Knowledge", items: ["Collections & Workspaces", "Environments & Variables", "Pre-request & Test scripts", "Collection Runner", "Monitors & Mock servers", "Newman CLI", "CI/CD integration", "OAuth 2.0 & Auth methods", "Chained requests", "Data-driven testing"] },
        { title: "Developer Tool Design", items: ["API collection-sharing service", "Mock-server service", "API documentation generator", "Request-history system", "Webhook delivery system", "API gateway", "Rate limiter", "Collaboration & comments service"] },
      ],
    },
    {
      section: "3. Design & Reliability",
      groups: [
        { title: "Low-Level Design", items: ["SOLID principles", "Composition vs inheritance", "Design patterns (Factory, Strategy, Observer, State)", "Repository pattern", "Dependency injection", "Thread safety", "Extensibility", "Unit-testable design"] },
        { title: "System Design Concepts", items: ["Horizontal scaling", "Load balancing", "Caching strategies", "Database indexing & sharding", "Replication", "Message queues & Pub/Sub", "Eventual consistency", "CAP theorem", "Circuit breakers", "Backpressure", "Observability (Metrics, Logs, Traces)"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "LRU Cache", detail: "O(1) implementation using Hash map + doubly linked list." },
    { topic: "Idempotency", detail: "Ensuring repeated API requests produce the same state; critical for reliability." },
    { topic: "Rate Limiting", detail: "Token bucket, leaky bucket, or sliding window algorithms for service protection." },
    { topic: "Concurrent Edits", detail: "Handling shared workspace updates with versioning and optimistic locking." },
    { topic: "Circuit Breakers", detail: "Resilience mechanism to stop calls to failing dependencies." },
    { topic: "Shortest Weighted Path", detail: "Dijkstra’s algorithm applications in network tools." },
  ],
  resources: [
    {
      group: "Domain Knowledge",
      links: [
        { label: "Postman Learning Center", url: "https://learning.postman.com/docs/getting-started/introduction/" },
        { label: "Postman API Platform", url: "https://www.postman.com/product/api-platform/" },
        { label: "Postman Engineering Blog", url: "https://blog.postman.com/engineering/" },
      ],
    },
    {
      group: "Technical Foundations",
      links: [
        { label: "REST API Tutorial", url: "https://restfulapi.net/" },
        { label: "CodeStudio System Design Course", url: "/vault/course/hld" },
        { label: "CodeStudio LLD Course", url: "/vault/course/lld" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Minimum window substring", "Maximum subarray sum", "Product of array except self", "Smallest missing positive integer", "Group anagrams", "Merge intervals", "Longest consecutive sequence"] },
    { group: "Lists & Stacks", items: ["Reverse in groups of k", "Detect cycle", "Merge k sorted lists", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum"] },
    { group: "Trees & Graphs", items: ["Serialize & deserialize binary tree", "Lowest common ancestor", "Number of islands", "Course schedule (Topological sort)", "Shortest path in weighted graph", "Word ladder"] },
    { group: "Dynamic Programming", items: ["Edit distance", "Coin change", "Longest increasing subsequence", "House robber", "Stock buy-sell", "Partition equal subset sum"] },
  ],
  sampleQuestions: [
    {
      group: "Technical Interview",
      items: [
        "What is the difference between PUT and PATCH?",
        "What makes an API idempotent?",
        "How would you handle API rate limiting?",
        "How would you secure environment variables containing secrets?",
        "How would you debug a slow API?",
        "What is a circuit breaker and when is it used?",
        "What happens when a URL is entered into a browser?",
        "How do you test an API (Status, Schema, Negative cases)?",
      ],
    },
    {
      group: "Machine Coding Scenarios",
      items: [
        "Implement an LRU cache with O(1) time complexity.",
        "Implement an in-memory key-value store with TTL (Time-to-Live).",
        "Build an API-monitoring scheduler with worker pools and retries.",
        "Design a webhook-delivery system with dead-letter queues.",
        "Create a mock-server configuration service with route matching.",
        "Design a rate limiter (Token bucket or sliding window).",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Analytics & Monitoring",
      queries: [
        { label: "Identify top 10 users by request volume", sql: "SELECT user_id, COUNT(*) as req_count\nFROM api_logs\nGROUP BY user_id\nORDER BY req_count DESC\nLIMIT 10;" },
        { label: "Find endpoints with high failure rates (>5%)", sql: "SELECT endpoint,\n       SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END) * 100.0 / COUNT(*) as failure_rate\nFROM api_logs\nGROUP BY endpoint\nHAVING failure_rate > 5;" },
        { label: "Calculate average latency per workspace", sql: "SELECT workspace_id, AVG(latency_ms) as avg_latency\nFROM api_requests\nGROUP BY workspace_id;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What does 429 status code represent?", a: "Too Many Requests - indicates rate limiting has been triggered." },
    { q: "Difference between 401 and 403?", a: "401 is Unauthenticated (identity missing); 403 is Forbidden (identity known but lacks permission)." },
    { q: "What is the purpose of a 201 status code?", a: "Resource Created - indicates the request succeeded and a new resource was created." },
    { q: "What is eventual consistency?", a: "A consistency model where data will eventually be the same across all nodes, but may differ temporarily (common in distributed systems)." },
  ],
  oopConcepts: [
    { term: "SOLID Principles", detail: "Design principles for building maintainable and scalable software." },
    { term: "Strategy Pattern", detail: "Encapsulating algorithms (e.g., different Auth types) to make them interchangeable." },
    { term: "Observer Pattern", detail: "Defining a one-to-many dependency so objects are notified of state changes (e.g., Webhooks)." },
    { term: "Repository Pattern", detail: "Mediating between the domain and data mapping layers for cleaner persistence." },
  ],
  oopSnippets: [
    {
      title: "Postman Test Script & Environment Setting",
      language: "java",
      code: "pm.test(\"Status code is 200\", function () {\n    pm.response.to.have.status(200);\n});\n\nconst body = pm.response.json();\npm.environment.set(\"auth_token\", body.token);"
    },
    {
      title: "LRU Cache Skeleton (C++)",
      language: "cpp",
      code: "class LRUCache {\n    struct Node { int key, val; Node *prev, *next; };\n    unordered_map<int, Node*> cache;\n    int capacity;\npublic:\n    LRUCache(int cap) : capacity(cap) {}\n    int get(int key) { /* O(1) logic */ }\n    void put(int key, int value) { /* O(1) logic */ }\n};"
    }
  ],
  osBasics: [
    { title: "Core Systems", points: ["Process vs Thread", "Memory management & Garbage collection", "Concurrency & Locks", "Thread safety", "File and network I/O", "Exception handling"] },
    { title: "Reliability & Networking", points: ["DNS resolution & TLS handshake", "HTTP/1.1 vs HTTP/2", "TCP vs UDP performance", "Distributed tracing & Latency decomposition", "Observability: Metrics, logs, traces"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "DSA Foundations", daily: ["Arrays, strings, hashing, sorting, and complexity analysis"], goal: "Master core problem-solving patterns." },
    { week: "Week 2", title: "Advanced DSA", daily: ["Sliding window, prefix sums, binary search, and linked lists"], goal: "Improve efficiency in search/manipulation." },
    { week: "Week 3", title: "Data Structures", daily: ["Stacks, queues, trees, graphs, and heaps"], goal: "Handle non-linear data and graph algorithms." },
    { week: "Week 4", title: "CS Fundamentals", daily: ["DP, OOP, DBMS, OS, and Networks"], goal: "Solidify theoretical engineering foundations." },
    { week: "Week 5", title: "API & Design", daily: ["HTTP, REST, API testing, machine coding, and LLD"], goal: "Focus on domain-specific engineering skills." },
    { week: "Week 6", title: "Final Review", daily: ["System design, mock assessments, and behavioural STAR stories"], goal: "Synthesize skills for high-level rounds." },
  ],
  examDayStrategy: [
    { section: "DSA Round", target: "Focus on correctness, edge cases, and time/space complexity optimization." },
    { section: "Machine Coding", target: "Prioritize code structure, readability, and writing unit tests." },
    { section: "System Design", target: "Clarify functional/non-functional requirements before proposing architecture." },
  ],
  codingTimeSplit: ["90 min: DSA", "45 min: API & HTTP concepts", "45 min: Machine coding / LLD", "30 min: CS fundamentals"],
  interviewProcess: [
    { title: "Evaluation Pillars", points: ["Correctness & Edge cases", "Code design & Readability", "Testing coverage", "Product thinking & Developer experience"] },
  ],
  mocks: [
    { title: "ASE Mock Assessment", details: ["2 DSA problems (Medium/Hard)", "API mini-project task", "System design (e.g., Rate Limiter)"] },
  ],
  finalChecklist: [
    "Clarify functional requirements for machine coding",
    "Identify entities and define clean interfaces",
    "Select optimal data structures (e.g., Map + List for LRU)",
    "Implement core flow and add error handling",
    "Write unit tests and explain complexity",
    "Discuss persistence and concurrency handling",
  ],
  faqs: [
    { q: "Is there an aptitude section in Postman ASE hiring?", a: "No, the process is product-engineering focused, emphasizing coding, design, and domain knowledge." },
    { q: "What is the most important skill for Postman?", a: "A mix of strong DSA skills and deep understanding of API/HTTP internals." },
  ],
};
