import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Delhivery (SWE and Data Analyst) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/delhivery-prep
 */
export const delhiveryPrep: ExamPrepCompany = {
  slug: "delhivery-prep",
  name: "Delhivery",
  domain: "delhivery.com",
  brandColor: "#E4002B",
  category: "Indian Unicorn",
  role: "SWE, Data Analyst",
  examMode: "Online assessment (HackerRank) + Technical (DSA, Core CS, System Design) + Managerial rounds",
  totalSummary: "SWE: 90-min HackerRank (1–3 DSA) + 2–3 Technical rounds. Data Analyst: SQL/Excel assessment + Case Study + Technical interview.",
  seoTitle: "Delhivery SWE & Data Analyst Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Delhivery 2026 prep: SWE coding assessment, logistics system design, Data Analyst SQL and business case rounds — full topic lists, previous-year-style questions and an 8-week plan.",
  h1: "Delhivery SWE & Data Analyst — Hiring Structure, Syllabus & 8-Week Prep Plan 2026",
  intro:
    "Delhivery hiring focuses on two tracks: SWE (coding and systems) and Data Analyst (SQL, statistics, and logistics metrics). Given its domain, focus on routing, hub capacity, delivery SLAs, and operational data flow is crucial.",
  examStructure: [
    { name: "SWE · Online assessment", questions: "1–3 problems", time: "60–90 min", type: "DSA / Coding", difficulty: "Medium–Hard" },
    { name: "SWE · DSA technical round", questions: "1–2 problems", time: "45–60 min", type: "Live coding", difficulty: "Medium–Hard" },
    { name: "SWE · Core technical round", questions: "Varies", time: "45–60 min", type: "DBMS, OS, OOP, Project", difficulty: "Medium" },
    { name: "SWE · System design (LLD/HLD)", questions: "1 case", time: "45–60 min", type: "Logistics systems & scalability", difficulty: "Hard" },
    { name: "Data Analyst · SQL/Excel assessment", questions: "Mixed", time: "Timed", type: "Queries, formulas, interpretation", difficulty: "Medium" },
    { name: "Data Analyst · Case round", questions: "1–2 cases", time: "45–60 min", type: "Logistics supply-chain solving", difficulty: "Medium–Hard" },
    { name: "Data Analyst · Technical interview", questions: "Varies", time: "45–60 min", type: "SQL, Stats, Python, Projects", difficulty: "Medium–Hard" },
  ],
  syllabusSections: [
    {
      section: "1. SWE — DSA & Algorithms",
      groups: [
        { title: "Arrays & Strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Subarrays & subsequences", "Frequency counting", "Palindromes", "Anagrams", "String matching", "Minimum window", "Coordinate compression"] },
        { title: "Linked Lists & Stacks", items: ["Reverse linked list", "Remove loop (Floyd cycle detection)", "Find cycle-entry node", "Merge sorted lists", "Clone random-pointer list", "Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum", "Queue using stacks"] },
        { title: "Trees & Graphs", items: ["Tree traversals", "Height and diameter", "Lowest common ancestor", "Validate BST", "Serialize & deserialize", "BFS and DFS", "Connected components", "Cycle detection", "Bipartite graph", "Topological sorting", "Dijkstra", "Minimum spanning tree", "DSU", "Strongly connected components", "Multi-source BFS"] },
        { title: "Dynamic Programming", items: ["House robber", "Coin change", "Knapsack", "Subset sum", "Grid DP", "LIS", "LCS", "Edit distance", "Stock buy-sell", "Partition DP", "Interval DP", "Tree DP"] },
      ],
    },
    {
      section: "2. SWE — Core CS & Backend",
      groups: [
        { title: "OOP", items: ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism", "Overloading vs Overriding", "Virtual functions", "Interfaces", "Composition vs Inheritance", "SOLID principles"] },
        { title: "DBMS & SQL", items: ["Keys", "Normalisation", "Joins", "Aggregation", "GROUP BY / HAVING", "Subqueries", "CTEs", "Window functions", "Indexing", "ACID properties", "Isolation levels", "Transactions", "Deadlocks", "Query optimisation"] },
        { title: "Operating Systems", items: ["Process vs Thread", "Context switching", "Scheduling", "Synchronisation", "Mutex and Semaphore", "Deadlock", "Paging", "Virtual memory", "File systems"] },
        { title: "Networks & Scalability", items: ["TCP vs UDP", "HTTP / HTTPS", "DNS", "Load balancing", "Caching", "Message queues (Kafka/RabbitMQ)", "Pub/sub", "Retries & Timeouts", "Circuit breakers", "Idempotency", "REST APIs", "Monitoring"] },
      ],
    },
    {
      section: "3. Data Analyst — SQL, Stats & Excel",
      groups: [
        { title: "Advanced SQL", items: ["Joins", "Aggregation", "GROUP BY / HAVING", "Subqueries", "CTEs", "Window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD)", "Date functions", "Conditional aggregation", "Null handling", "Cohorts", "Running totals", "Duplicate detection"] },
        { title: "Excel & Analytics", items: ["VLOOKUP / XLOOKUP", "INDEX & MATCH", "SUMIF / COUNTIF / AVERAGEIF", "Pivot tables", "Conditional formatting", "Data cleaning", "Date calculations", "Duplicate handling", "Charts", "Scenario analysis", "Solver basics", "Dashboard design"] },
        { title: "Python & pandas", items: ["Lists, dictionaries, sets", "NumPy", "pandas (groupby, merge, pivot_table)", "Missing-value handling", "Duplicate removal", "Date-time conversion", "Aggregation", "Basic visualisation"] },
        { title: "Statistics", items: ["Mean, median, mode", "Variance & standard deviation", "Percentiles", "Probability", "Sampling", "Confidence intervals", "Hypothesis testing", "A/B testing", "Correlation vs Causation", "Regression basics", "Outlier analysis", "Linear programming basics"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Logistics System Design", detail: "Designing shipment-tracking systems, hub-capacity services, and delivery-partner assignment logic." },
    { topic: "Graph Shortest Path", detail: "Route optimisation problems using Dijkstra or BFS/DFS in a network of hubs." },
    { topic: "Logistics Metrics", detail: "SLA violations, on-time delivery rate, RTO (Return-to-Origin) rate, and hub throughput." },
    { topic: "SQL Window Functions", detail: "Rankings, lag/lead for shipment state transitions, and running totals for inventory." },
    { topic: "LRU Cache & Merge Sort", detail: "Repeatedly reported in older and recent SWE technical interviews." },
    { topic: "Shipment State Machine", detail: "Handling 'Created', 'Picked Up', 'In Transit', and 'Delivered' states with duplicate/out-of-order event handling." },
    { topic: "Geospatial Indexing", detail: "Nearest-driver lookup and route compatibility for delivery allocation." },
  ],
  resources: [
    {
      group: "SWE Preparation",
      links: [
        { label: "LeetCode — Delhivery Tagged", url: "https://leetcode.com/company/delhivery/" },
        { label: "GFG Delhivery Interview Experience", url: "https://www.geeksforgeeks.org/tag/delhivery/" },
        { label: "CodeStudio DSA Sheets", url: "/dsa-sheets" },
      ],
    },
    {
      group: "Data Analyst & SQL",
      links: [
        { label: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
        { label: "StrataScratch SQL Practice", url: "https://www.stratascratch.com/" },
        { label: "Delhivery Case Studies (Industry)", url: "https://www.delhivery.com/case-studies/" },
      ],
    },
    {
      group: "System Design",
      links: [
        { label: "CodeStudio HLD Course", url: "/vault/course/hld" },
        { label: "CodeStudio LLD Course", url: "/vault/course/lld" },
        { label: "Designing Data-Intensive Applications", url: "https://dataintensive.net/" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Find all pairs summing to K", "Index where left sum = right sum", "Spiral matrix traversal", "Maximum subarray sum (Kadane)", "Longest substring without repetition", "Smallest missing positive integer", "Product of array except self", "Merge intervals", "Longest consecutive sequence"] },
    { group: "Linked Lists & Stacks", items: ["Reverse linked list", "Remove loop from linked list", "LRU Cache implementation", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding window maximum"] },
    { group: "Trees & Graphs", items: ["Lowest Common Ancestor", "Serialize and Deserialize BST", "Shortest path in hub network (Dijkstra)", "Course Schedule (Topological Sort)", "Number of Islands (BFS/DFS)", "Strongly Connected Components"] },
    { group: "DP & Sorting", items: ["Merge Sort implementation", "Sort 0s, 1s, 2s (Dutch National Flag)", "Edit Distance", "Coin Change", "0/1 Knapsack", "LIS & LCS"] },
  ],
  sampleQuestions: [
    {
      group: "SWE Coding (Previous Year)",
      items: [
        "Find all pairs in an array whose sum equals X.",
        "Find an index where the sum on the left equals the sum on the right.",
        "Implement merge sort and discuss O(n log n) complexity.",
        "Implement an LRU cache using a hash map and doubly linked list.",
        "Print a matrix in spiral order using four boundaries.",
        "Remove a loop from a linked list using Floyd cycle detection.",
        "Sort an array of 0s, 1s, and 2s (Dutch National Flag algorithm).",
      ],
    },
    {
      group: "Logistics System Design",
      items: [
        "Design a shipment-tracking system (handling out-of-order events).",
        "Design a hub-capacity service (forecasting, bottleneck detection).",
        "Design nearest-delivery-partner assignment (geospatial indexing, capacity).",
        "How would you handle duplicate scan events in a shipment state machine?",
        "Design a system to handle Return-to-Origin (RTO) workflows.",
      ],
    },
    {
      group: "Data Analyst Cases",
      items: [
        "Delivery delays increased by 20%. How would you investigate? (hub, route, weather, staffing).",
        "RTO rate increased. What could cause it? (address quality, COD behavior, attempts).",
        "How would you identify bottleneck hubs using inbound volume and processing time?",
        "Calculate driver utilisation: Productive time vs available time.",
        "Evaluate a new routing algorithm using late rate and cost per shipment.",
        "A hub processes more shipments but its SLA worsens. Why? (overload, mix, bad prioritization).",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Logistics Queries",
      queries: [
        { label: "Delivery success rate", sql: "SELECT DATE(delivery_time) AS delivery_date,\n       100.0 * SUM(CASE WHEN status = 'DELIVERED' THEN 1 ELSE 0 END) / COUNT(*) AS delivery_success_rate\nFROM shipments\nGROUP BY DATE(delivery_time)\nORDER BY delivery_date;" },
        { label: "Avg delivery time by hub", sql: "SELECT origin_hub,\n       AVG(EXTRACT(EPOCH FROM (delivery_time - pickup_time)) / 3600) AS avg_delivery_hours\nFROM shipments\nWHERE status = 'DELIVERED'\nGROUP BY origin_hub\nORDER BY avg_delivery_hours DESC;" },
        { label: "Late-delivery rate by city", sql: "SELECT destination_city,\n       100.0 * SUM(CASE WHEN actual_delivery > promised_delivery THEN 1 ELSE 0 END) / COUNT(*) AS late_rate\nFROM shipments\nGROUP BY destination_city\nORDER BY late_rate DESC;" },
      ],
    },
    {
      category: "Customer & Volume",
      queries: [
        { label: "Top hubs by volume", sql: "SELECT hub_id, COUNT(*) AS shipment_count\nFROM shipment_events\nGROUP BY hub_id\nORDER BY shipment_count DESC\nLIMIT 10;" },
        { label: "Repeat business customers", sql: "SELECT customer_id\nFROM shipments\nGROUP BY customer_id\nHAVING COUNT(DISTINCT shipment_id) > 1;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What are the common states in a Delhivery shipment state machine?", a: "Created -> Pickup Scheduled -> Picked Up -> In Transit -> At Hub -> Out for Delivery -> Delivered (also Cancelled, Lost, Damaged, RTO)." },
    { q: "How do you handle out-of-order scan events?", a: "Use sequence numbers or timestamps; ensure the state machine only permits valid forward transitions or updates historical logs without regressing the current state." },
    { q: "What is an index in DBMS and why use it for hub IDs?", a: "A data structure (B-Tree/Hash) that improves data retrieval speed. For hub IDs, it speeds up queries filtering by origin or destination hub." },
    { q: "Explain ACID properties in the context of a payment/delivery transaction.", a: "Atomicity (full payment or none), Consistency (valid state), Isolation (separate concurrent orders), Durability (logs saved even if server crashes)." },
    { q: "Difference between ROW_NUMBER() and RANK() in SQL?", a: "ROW_NUMBER() gives unique serial numbers; RANK() gives the same number to ties and skips subsequent numbers." },
  ],
  oopConcepts: [
    { term: "Shipment State Pattern", detail: "Encapsulate state-specific behavior (e.g., 'PickedUpState', 'InTransitState') to manage transitions cleanly." },
    { term: "Composition over Inheritance", detail: "A Shipment might 'have' a Route and a DeliveryPartner rather than 'being' a type of Route." },
    { term: "SOLID: Single Responsibility", detail: "The NotificationService should only handle alerts, not shipment state changes or routing logic." },
    { term: "Idempotency in APIs", detail: "Designing APIs so that the same request (e.g., 'Deliver Order') can be called multiple times without side effects." },
  ],
  oopSnippets: [
    {
      title: "LRU Cache Implementation (Doubly Linked List + Map)",
      language: "java",
      code: "class LRUCache {\n    class Node {\n        int key, value;\n        Node prev, next;\n    }\n    private Map<Integer, Node> map = new HashMap<>();\n    private Node head, tail;\n    private int capacity;\n\n    public int get(int key) {\n        Node node = map.get(key);\n        if (node == null) return -1;\n        moveToHead(node);\n        return node.value;\n    }\n\n    public void put(int key, int value) {\n        Node node = map.get(key);\n        if (node == null) {\n            node = new Node();\n            node.key = key; node.value = value;\n            map.put(key, node);\n            addNode(node);\n            if (map.size() > capacity) {\n                Node last = popTail();\n                map.remove(last.key);\n            }\n        } else {\n            node.value = value;\n            moveToHead(node);\n        }\n    }\n}" },
    {
      title: "Spiral Matrix Traversal",
      language: "cpp",
      code: "vector<int> spiralOrder(vector<vector<int>>& matrix) {\n    int top = 0, bottom = matrix.size()-1;\n    int left = 0, right = matrix[0].size()-1;\n    vector<int> res;\n    while(top <= bottom && left <= right) {\n        for(int i=left; i<=right; i++) res.push_back(matrix[top][i]);\n        top++;\n        for(int i=top; i<=bottom; i++) res.push_back(matrix[i][right]);\n        right--;\n        if(top <= bottom) {\n            for(int i=right; i>=left; i--) res.push_back(matrix[bottom][i]);\n            bottom--;\n        }\n        if(left <= right) {\n            for(int i=bottom; i>=top; i--) res.push_back(matrix[i][left]);\n            left++;\n        }\n    }\n    return res;\n}" },
    {
      title: "Logistics Hub Summary (pandas)",
      language: "java", // Using java as placeholder since snippets interface only supports cpp/java/sql, but I'll mark as java for code block styling or just use one of the allowed types. Actually the interface says language: "cpp" | "java" | "sql". I'll use SQL for a complex query instead.
      code: "-- Hub Volume vs SLA Breach\nSELECT hub_id, \n       COUNT(*) as total_shipments,\n       SUM(CASE WHEN actual_delivery > promised_delivery THEN 1 ELSE 0 END) as sla_breaches\nFROM shipments\nGROUP BY hub_id\nHAVING COUNT(*) > 100\nORDER BY sla_breaches DESC;" },
  ],
  osBasics: [
    { title: "Process vs Thread", points: ["Processes have separate memory space; threads share it.", "Delhivery backend might use multiple threads for handling concurrent scan events.", "Context switching cost is lower for threads."] },
    { title: "Deadlock Conditions", points: ["Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.", "Crucial for inventory locking systems in warehouses."] },
    { title: "Paging & Virtual Memory", points: ["Managing large logistics datasets in memory.", "Handling page faults and swapping efficiency."] },
  ],
  weekRoadmap: [
    { week: "Week 1-2", title: "DSA Foundations & SQL Basics", daily: ["Arrays, Strings, Hashing", "Basic SQL Joins & Aggregates"], goal: "Master array manipulation and basic data extraction." },
    { week: "Week 3-4", title: "Advanced DSA & Python/pandas", daily: ["Trees, Graphs, Dijkstra", "pandas DataFrames & grouping"], goal: "Learn routing algorithms and data cleaning." },
    { week: "Week 5-6", title: "System Design & Statistics", daily: ["Shipment tracking LLD", "Hypothesis testing & A/B tests"], goal: "Understand scalable logistics and experimentation." },
    { week: "Week 7-8", title: "Full Mocks & Case Studies", daily: ["Logistics business cases", "HackerRank timed mocks"], goal: "Simulate interview pressure and role-specific scenarios." },
  ],
  examDayStrategy: [
    { section: "Online Coding", target: "Solve 2/3 problems; focus on edge cases like empty arrays or huge inputs." },
    { section: "Data Case Round", target: "Structure your thoughts: Define metrics, segments, hypotheses, and recommendations." },
    { section: "Technical Interview", target: "Think out loud; explain time/space complexity before coding." },
  ],
  codingTimeSplit: ["90 min DSA", "45 min System Design", "45 min SQL/Stats", "20 min Project Discussion"],
  interviewProcess: [
    { title: "Track A: SWE", points: ["HackerRank Assessment", "2-3 Technical Rounds (DSA/Core CS)", "System Design (LLD/HLD)", "Hiring Manager"] },
    { title: "Track B: Data Analyst", points: ["SQL/Excel Assessment", "Business Case Study", "Technical Interview (Python/Stats)", "HR Manager"] },
  ],
  mocks: [
    { title: "SWE HackerRank Mock", details: ["3 Problems: 1 Easy (Array), 1 Medium (Graph), 1 Hard (DP)", "90-minute limit"] },
    { title: "Data Analyst Case Mock", details: ["Case: 'SLA breach in Hub X increased by 15%'", "Analyze metrics and propose solutions"] },
  ],
  finalChecklist: [
    "Master LRU Cache and Merge Sort implementations",
    "Understand shipment state transitions and event handling",
    "Practice SQL window functions and cohort analysis",
    "Revise Dijkstra's algorithm for shortest-path routing",
    "Prepare project deep-dives focusing on scalability",
  ],
  faqs: [
    { q: "What is the most important topic for Delhivery SWE?", a: "DSA (Graphs/Arrays) and System Design related to tracking and routing." },
    { q: "Is SQL important for SWE roles?", a: "Yes, basic to medium SQL (Joins, ACID) is frequently asked in core technical rounds." },
    { q: "What kind of math is asked in Data Analyst rounds?", a: "Probability, statistics, mental maths, and sometimes linear programming basics." },
  ],
};
