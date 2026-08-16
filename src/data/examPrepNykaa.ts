import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Nykaa (Software Engineer & Analytics) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/nykaa-prep
 */
export const nykaaPrep: ExamPrepCompany = {
  slug: "nykaa-prep",
  name: "Nykaa",
  domain: "nykaa.com",
  brandColor: "#FC2779",
  category: "Indian Unicorn",
  role: "Software Engineer, Analytics",
  examMode: "Online assessment (DSA / SQL-aptitude) + technical rounds (DSA/Design or Data/Stats) + hiring manager",
  totalSummary: "Software: 2 medium problems in 90 min (DSA + Design) · Analytics: SQL-heavy assessment (Window functions, metrics) + business cases.",
  seoTitle: "Nykaa Software Engineer & Analytics Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Nykaa 2026 prep: Software Engineer DSA and system design patterns, Analytics SQL and e-commerce metrics syllabus — full topic lists, previous-year-style questions and an 8-week plan.",
  h1: "Nykaa Software Engineer & Analytics — Hiring Structure, Syllabus & 8-Week Prep Plan 2026",
  intro:
    "Nykaa hires for Software Engineering and Analytics through specialized tracks. Software roles focus on DSA, low-level design (catalogue, cart, inventory) and system scalability. Analytics roles are SQL-intensive, covering window functions, cohort analysis, e-commerce metrics (GMV, AOV, returns) and business cases. Prepare for the beauty-tech giant using the roadmap below.",
  examStructure: [
    { name: "Software Engineer · Online assessment", questions: "2 problems", time: "90 min", type: "Easy-to-medium/medium DSA", difficulty: "Medium" },
    { name: "Software Engineer · DSA interview", questions: "1–2 problems", time: "45–60 min", type: "Coding and complexity", difficulty: "Medium–Hard" },
    { name: "Software Engineer · Technical / design round", questions: "Varies", time: "45–60 min", type: "LLD, APIs, product scenarios", difficulty: "Hard" },
    { name: "Software Engineer · Hiring manager", questions: "Varies", time: "30–45 min", type: "Projects & practical thinking", difficulty: "Medium" },
    { name: "Analytics · Online assessment", questions: "Mixed", time: "Timed", type: "SQL, aptitude and data interpretation", difficulty: "Medium" },
    { name: "Analytics · Technical / data round", questions: "Mixed", time: "45–60 min", type: "SQL, Python/pandas and statistics", difficulty: "Medium–Hard" },
    { name: "Analytics · Business case", questions: "1–2 cases", time: "45–60 min", type: "Revenue, returns, inventory, marketing", difficulty: "Hard" },
  ],
  syllabusSections: [
    {
      section: "1. Software Engineer — DSA & Design",
      groups: [
        { title: "Arrays & strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Subarrays & subsequences", "Palindromes", "Anagrams", "Minimum window", "Duplicate product detection"] },
        { title: "Linked lists & stacks", items: ["Reverse linked list", "Reverse in groups of k", "Detect a cycle", "Merge sorted lists", "Clone random-pointer list", "Balanced parentheses", "Min stack", "Next greater element", "Sliding-window maximum"] },
        { title: "Trees & graphs", items: ["Height & diameter", "Lowest common ancestor", "Validate BST", "Serialize & deserialize", "BFS & DFS", "Cycle detection", "Topological sorting", "Dijkstra", "Category-hierarchy traversal"] },
        { title: "Dynamic programming", items: ["House robber", "Coin change", "Knapsack", "Subset sum", "LIS & LCS", "Edit distance", "Stock buy-sell", "Partition DP"] },
        { title: "LLD & system design", items: ["SOLID principles", "Factory & Strategy patterns", "Observer & State patterns", "Dependency injection", "Shopping cart system", "Product catalogue", "Inventory reservation", "Discount/coupon engine", "Notification service"] },
      ],
    },
    {
      section: "2. Analytics — SQL, Python & statistics",
      groups: [
        { title: "SQL mastery", items: ["Joins & Aggregation", "Subqueries & CTEs", "Window functions (ROW_NUMBER, RANK, NTILE)", "LAG & LEAD", "Date & time functions", "Conditional aggregation", "Cohort & Funnel analysis", "Retention & Running totals"] },
        { title: "Python & pandas", items: ["Lists, dicts, sets", "NumPy", "pandas groupby", "merge & join", "pivot_table", "Filtering & Sorting", "Missing-value handling", "Date conversion", "Aggregation basics"] },
        { title: "Statistics", items: ["Mean, median, mode", "Variance & SD", "Percentiles", "Probability", "A/B testing", "P-values & Statistical power", "Type I & Type II errors", "Correlation vs Causation", "Regression basics"] },
        { title: "E-commerce metrics", items: ["GMV & Revenue", "Add-to-cart rate", "Checkout conversion", "Customer lifetime value (LTV)", "CAC", "Return & Cancellation rates", "Stockout rate", "Inventory turnover", "Shade availability (Beauty specific)"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Category hierarchy traversal", detail: "DFS/BFS problems involving product trees or multi-level brand groupings." },
    { topic: "SQL window functions", detail: "ROW_NUMBER, RANK, and NTILE appear frequently in the Analytics online assessment." },
    { topic: "Inventory reservation design", detail: "LLD round focus on temporary locks, expiry, concurrency and out-of-stock handling." },
    { topic: "Trending products", detail: "Sliding window with frequency maps to identify bestsellers within time K." },
    { topic: "Return rate calculations", detail: "Conditional aggregation to identify sellers or categories with high returns (>6%)." },
    { topic: "Product recommendation", detail: "Design discussions covering embeddings, candidate generation, and ranking for beauty shoppers." },
  ],
  resources: [
    {
      group: "Software Engineering",
      links: [
        { label: "LeetCode Nykaa Tagged", url: "https://leetcode.com/company/nykaa/" },
        { label: "GFG Nykaa Interview Archive", url: "https://www.geeksforgeeks.org/nykaa-interview-experience/" },
        { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
      ],
    },
    {
      group: "Analytics & Data",
      links: [
        { label: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
        { label: "StrataScratch SQL Practice", url: "https://www.stratascratch.com/" },
        { label: "A/B Testing Guide", url: "https://hbr.org/2017/09/the-surprising-power-of-online-experiments" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Maximum subarray sum", "Smallest missing positive integer", "Product of array except self", "Merge intervals", "Longest consecutive sequence"] },
    { group: "Lists & Stacks", items: ["Reverse in groups of k", "Detect cycle", "Merge k sorted lists", "Min stack", "Next greater element", "Largest rectangle in histogram"] },
    { group: "Trees & Graphs", items: ["Lowest common ancestor", "Serialize & deserialize tree", "Number of islands", "Course schedule (Topological sort)", "Dijkstra's shortest path"] },
    { group: "DP", items: ["Edit distance", "Coin change", "Longest increasing subsequence", "Partition equal subset sum", "Stock buy-sell with cooldown"] },
  ],
  sampleQuestions: [
    {
      group: "Software Engineer",
      items: [
        "Find the minimum discount required to clear overstock (Binary search on answer).",
        "Find trending products within the last K minutes (Sliding window + frequency map).",
        "Traverse a product-category hierarchy using DFS/BFS.",
        "Design a shopping cart with add/remove and coupon validation logic.",
        "Design an inventory-reservation system handling temporary locks and concurrency.",
        "Find the second-largest distinct product price in one pass.",
      ],
    },
    {
      group: "Analytics",
      items: [
        "Find top 5 products by revenue in the last two months.",
        "Identify customers who purchased from more than four different cities.",
        "Find products that never received a return request (Left join / NOT EXISTS).",
        "Calculate average cart value per customer for the last three months.",
        "Identify customers who made at least two purchases every month for six months.",
        "Find products with revenue higher than their category-average revenue.",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Revenue & Ranking",
      queries: [
        { label: "Top products", sql: "SELECT product_id, SUM(amount) AS total_revenue\nFROM orders\nWHERE order_date >= CURRENT_DATE - INTERVAL '2 months'\nGROUP BY product_id\nORDER BY total_revenue DESC\nLIMIT 5;" },
        { label: "Best brand by category", sql: "WITH brand_orders AS (\n    SELECT p.category, p.brand, COUNT(*) AS order_count\n    FROM orders o\n    JOIN products p ON o.product_id = p.product_id\n    GROUP BY p.category, p.brand\n),\nranked AS (\n    SELECT category, brand, order_count,\n    RANK() OVER (PARTITION BY category ORDER BY order_count DESC) AS rnk\n    FROM brand_orders\n)\nSELECT category, brand, order_count FROM ranked WHERE rnk = 1;" },
      ],
    },
    {
      category: "Behavioural analysis",
      queries: [
        { label: "High return sellers", sql: "SELECT seller_id\nFROM orders\nGROUP BY seller_id\nHAVING 1.0 * SUM(CASE WHEN return_status = 'Returned' THEN 1 ELSE 0 END) / COUNT(*) > 0.06;" },
        { label: "Consecutive day buyers", sql: "WITH customer_days AS (\n    SELECT DISTINCT customer_id, order_date FROM orders\n),\nwith_lag AS (\n    SELECT customer_id, order_date,\n    LAG(order_date, 1) OVER (PARTITION BY customer_id ORDER BY order_date) AS d1,\n    LAG(order_date, 2) OVER (PARTITION BY customer_id ORDER BY order_date) AS d2\n    FROM customer_days\n)\nSELECT DISTINCT customer_id FROM with_lag\nWHERE order_date - d1 = INTERVAL '1 day' AND d1 - d2 = INTERVAL '1 day';" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is the use of NTILE(4) in SQL?", a: "It divides the result set into four roughly equal groups or quartiles for distribution analysis." },
    { q: "How to handle returns in SQL revenue calculation?", a: "Use conditional aggregation (CASE WHEN) to subtract returned amounts or filter out 'Returned' status." },
    { q: "Why use CTEs for cohort analysis?", a: "They improve readability when defining the initial user-cohort and joining it with subsequent transaction periods." },
    { q: "Difference between RANK and DENSE_RANK?", a: "RANK leaves gaps in sequence after ties; DENSE_RANK provides continuous numbers without gaps." },
  ],
  oopConcepts: [
    { term: "Composition over Inheritance", detail: "Nykaa design rounds prefer building complex products (variants, shades) by composing objects rather than deep hierarchies." },
    { term: "SOLID Principles", detail: "Critical for designing extensible coupon and discount engines that support multiple rules." },
    { term: "State Pattern", detail: "Used to model order lifecycles: Placed, Reserved, PaymentPending, Shipped, Delivered, Returned." },
    { term: "Strategy Pattern", detail: "Ideal for implementing multiple pricing or recommendation strategies that can be swapped at runtime." },
  ],
  oopSnippets: [
    {
      title: "Binary search for minimum discount",
      language: "cpp",
      code: "int minDiscount(vector<int>& stock, int targetClearance) {\n    int low = 0, high = 100, ans = 100;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (isFeasible(stock, mid, targetClearance)) {\n            ans = mid;\n            high = mid - 1;\n        } else {\n            low = mid + 1;\n        }\n    }\n    return ans;\n}" },
    {
      title: "Python Category Summary (pandas)",
      language: "java",
      code: "# Aggregating revenue, orders, and AOV by category\ncategory_summary = (\n    orders.groupby(\"category\", as_index=False)\n          .agg(\n              revenue=(\"amount\", \"sum\"),\n              orders=(\"order_id\", \"nunique\"),\n              avg_order_value=(\"amount\", \"mean\")\n          )\n          .sort_values(\"revenue\", ascending=False)\n)" },
  ],
  osBasics: [
    { title: "Concurrency & Locks", points: ["Inventory race conditions", "Optimistic vs Pessimistic locking", "Temporary reservation expiry", "Atomic updates for stock counts"] },
    { title: "Distributed Systems basics", points: ["Idempotent payments", "CDN for product images", "Caching bestselling categories", "Notification retries and backoff"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "SE: Arrays & Strings | Analytics: SQL basics", daily: ["6 DSA problems / 10 SQL queries"], goal: "Master basic e-commerce table structures and string manipulation." },
    { week: "Week 2", title: "SE: Sliding window & Binary search | Analytics: Joins & Dates", daily: ["6 problems / 10 date-heavy queries"], goal: "Handle trending products and time-based revenue analysis." },
    { week: "Week 3", title: "SE: Lists, Stacks, Queues | Analytics: Window functions", daily: ["5 problems / 8 window function tasks"], goal: "Learn ranking, quartiles, and running totals." },
    { week: "Week 4", title: "SE: Trees & Graphs | Analytics: Python/pandas", daily: ["5 hierarchy problems / 2 pandas notebooks"], goal: "Manage category trees and large-scale data cleaning." },
    { week: "Week 5", title: "SE: Dynamic Programming | Analytics: Statistics", daily: ["5 DP problems / stats revision"], goal: "Optimize complex decisions and learn A/B testing basics." },
    { week: "Week 6", title: "SE: OOP & LLD | Analytics: Product metrics", daily: ["1 LLD design / metric definitions"], goal: "Design cart systems and understand GMV/CAC/LTV." },
    { week: "Week 7", title: "SE: System Design | Analytics: Business cases", daily: ["1 system HLD / 2 business cases"], goal: "Explain recommendation engines and return-rate anomalies." },
    { week: "Week 8", title: "Timed OAs and Mock Interviews", daily: ["1 timed test / 1 mock round"], goal: "Simulate the pressure of a 90-minute coding assessment." },
  ],
  examDayStrategy: [
    { section: "Online Assessment", target: "For SE: Code the simplest DSA problem first to secure marks, then tackle the LLD/Hard problem. For Analytics: Validate window function edge cases." },
    { section: "Technical Rounds", target: "Start with brute force, then optimize. For design, always clarify the scale and variant requirements (size, color, shade)." },
    { section: "Business Cases", target: "Structure answers using: Problem → Metrics → Funnel Analysis → Hypotheses → Recommendation." },
  ],
  codingTimeSplit: [
    "Software Engineer: 90 min DSA + 45 min timed coding + 45 min LLD + 30 min CS Fundamentals",
    "Analytics: 60 min SQL + 30 min Python/pandas + 30 min Statistics + 45 min Case Analysis",
  ],
  interviewProcess: [
    { title: "Software Engineer", points: ["Online assessment (2 coding problems, 90 min)", "DSA interview (coding and complexity)", "Technical/Design round (LLD, APIs, product scenarios)", "Hiring manager (Practical thinking and ownership)", "HR/Culture fit"] },
    { title: "Analytics", points: ["Online assessment (SQL, aptitude, data interpretation)", "Technical/Data round (SQL, Python, statistics)", "Business case (Revenue, returns, inventory, marketing)", "Managerial/HR round"] },
  ],
  mocks: [
    { title: "SE Mock: E-commerce DSA", details: ["2 problems in 90 min", "Include 1 hierarchy traversal", "Include 1 sliding window problem"] },
    { title: "Analytics Mock: SQL Mastery", details: ["10 queries in 60 min", "Focus on RANK, LAG, and conditional sums", "Return rate analysis task"] },
  ],
  finalChecklist: [
    "Can design a thread-safe inventory reservation system",
    "Fluent with ROW_NUMBER, RANK, and NTILE in SQL",
    "Understand the difference between GMV, Revenue, and Contribution Margin",
    "Can explain the 'Cold Start' problem in recommendations",
    "Practised A/B testing terminology (P-values, Significance)",
    "Can traverse category hierarchies using recursive DFS",
  ],
  faqs: [
    { q: "Is Nykaa's OA hard?", a: "It typically features medium-level DSA problems, but time management for two 45-minute problems is key." },
    { q: "How important is SQL for Software Engineers?", a: "Mostly basic to medium; however, Analytics candidates must master advanced window functions." },
    { q: "What is a 'shade matching' problem?", a: "A beauty-specific recommendation problem involving product Trial/Sample conversion and skin-type filtering." },
  ],
};
