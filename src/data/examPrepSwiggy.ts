import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Swiggy (SDE-1, SDET, Product Analyst) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/swiggy-prep
 */
export const swiggyPrep: ExamPrepCompany = {
  slug: "swiggy-prep",
  name: "Swiggy",
  domain: "swiggy.com",
  brandColor: "#FC8019",
  category: "Indian Unicorn",
  role: "SDE-1, SDET, Product Analyst",
  examMode: "Online assessment (coding / Java + automation / SQL-case) + technical, design and manager rounds",
  totalSummary: "SDE-1: 2–3 problems in 60–90 min (DSA + SQL/API) · SDET: ~2 hr Java, automation & SQL · Product Analyst: SQL, aptitude, product case",
  seoTitle: "Swiggy SDE-1, SDET & Product Analyst Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Swiggy 2026 prep: SDE-1 coding assessment pattern, SDET automation and API syllabus, Product Analyst SQL and product-case rounds — full topic lists, previous-year-style questions and an 8-week plan per role.",
  h1: "Swiggy SDE-1, SDET & Product Analyst — Hiring Structure, Syllabus & 8-Week Prep Plan 2026",
  intro:
    "Swiggy hires freshers through three distinct tracks. SDE-1 is a product-company DSA process with coding, technical problem solving and product-oriented design discussion. SDET combines DSA with automation, API, mobile and quality engineering. Product Analyst focuses on SQL, statistics, experimentation, product metrics and business cases. Use the role-wise structure and question banks below.",
  examStructure: [
    { name: "SDE-1 · Online assessment", questions: "2–3 problems", time: "60–90 min", type: "DSA + SQL / API processing", difficulty: "Medium–Hard" },
    { name: "SDE-1 · DSA interview", questions: "1–2 problems", time: "45–60 min", type: "Live coding", difficulty: "Medium–Hard" },
    { name: "SDE-1 · Technical / design round", questions: "Varies", time: "60 min", type: "LLD, DBMS, APIs, project", difficulty: "Hard" },
    { name: "SDE-1 · Hiring manager / bar raiser", questions: "Varies", time: "45 min", type: "Product thinking & ownership", difficulty: "Medium" },
    { name: "SDET · Online assessment", questions: "Mixed", time: "~120 min", type: "Java/programming, automation scenarios, SQL", difficulty: "Medium" },
    { name: "SDET · Technical rounds (x2)", questions: "Varies", time: "45–60 min each", type: "Core Java, DSA, framework, API & test design", difficulty: "Medium–Hard" },
    { name: "Product Analyst · Online assessment", questions: "Mixed", time: "Timed", type: "SQL, aptitude, data interpretation, metrics", difficulty: "Medium" },
    { name: "Product Analyst · Case interview", questions: "1–2 cases", time: "45–60 min", type: "Funnel, retention, marketplace analysis", difficulty: "Medium–Hard" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 — DSA core",
      groups: [
        { title: "Arrays & strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Subarrays & subsequences", "Palindromes", "Anagrams", "Pattern matching", "String frequency", "Minimum window problems"] },
        { title: "Linked lists", items: ["Reverse a list", "Reverse in groups of k", "Detect a cycle", "Cycle-entry point", "Middle node", "Merge sorted lists", "Merge k sorted lists", "Palindrome linked list", "Clone list with random pointers"] },
        { title: "Stacks & queues", items: ["Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum", "Queue using stacks", "Stack using queues", "Monotonic stack"] },
        { title: "Trees & BSTs", items: ["Recursive & iterative traversals", "Level-order traversal", "Height & diameter", "Lowest common ancestor", "Validate BST", "Serialize & deserialize", "Build tree from traversals", "Root-to-leaf sums", "Maximum path sum", "Vertical & boundary traversal", "Tree views"] },
        { title: "Graphs", items: ["BFS & DFS", "Connected components", "Cycle detection", "Bipartite graph", "Topological sort", "Course scheduling", "Shortest unweighted path", "Dijkstra", "Minimum spanning tree", "DSU", "Number of islands", "Word ladder", "Strongly connected components"] },
        { title: "Dynamic programming", items: ["House robber", "Coin change", "0/1 knapsack", "Subset sum", "Grid DP", "Longest increasing subsequence", "Longest common subsequence", "Edit distance", "Stock buy–sell", "Partition DP", "Interval DP basics", "Tree DP basics"] },
        { title: "SQL & API / data processing", items: ["Joins", "Aggregation", "Window functions", "Common table expressions", "Date functions", "JSON parsing", "Pagination", "Sorting API results", "Filtering records", "Handling missing fields", "Rate limits & retries", "HTTP status codes", "Authentication basics"] },
      ],
    },
    {
      section: "2. SDET — programming, automation & API",
      groups: [
        { title: "Programming & DSA", items: ["Java or Python in depth", "OOP", "Collections", "Strings & arrays", "Hash maps", "Sorting & searching", "Linked lists", "Stacks & queues", "Recursion", "Basic trees & graphs", "Time complexity", "Exception handling", "File handling", "Multithreading basics"] },
        { title: "Automation", items: ["Selenium or Playwright", "Locators, CSS selectors & XPath", "Explicit vs implicit waits", "Page Object Model", "Data-driven testing", "Keyword-driven testing", "TestNG or JUnit", "Fixtures & setup/teardown", "Parallel execution", "Screenshots & logs", "Test reports", "CI/CD integration", "Flaky-test analysis", "Test data management", "Mocking & stubbing"] },
        { title: "API testing", items: ["GET, POST, PUT, PATCH, DELETE", "Status codes", "Headers & cookies", "Authentication", "JSON schema", "Contract testing", "Idempotency", "Pagination", "Retry behaviour", "Timeout behaviour", "Rate limiting", "Negative testing", "Postman / REST-assured", "API automation in Java or Python"] },
        { title: "Mobile & product testing scenarios", items: ["Food search", "Restaurant availability", "Cart", "Coupons", "Payment success & failure", "Refund", "Order cancellation", "Live order tracking", "Notifications", "Weak network", "App backgrounding", "Location permissions", "Device fragmentation", "Duplicate payment requests", "Out-of-stock items"] },
      ],
    },
    {
      section: "3. Product Analyst — SQL, Python, statistics & metrics",
      groups: [
        { title: "SQL", items: ["SELECT, WHERE, ORDER BY", "GROUP BY & HAVING", "Inner, left & self joins", "Subqueries", "CTEs", "Window functions", "ROW_NUMBER, RANK, DENSE_RANK", "LAG & LEAD", "Date & time functions", "Conditional aggregation", "Null handling", "Duplicate detection", "Cohort analysis", "Funnel analysis", "Retention analysis"] },
        { title: "Python & pandas", items: ["Lists, dictionaries, sets", "Functions & comprehensions", "NumPy", "pandas DataFrames", "groupby", "merge & join", "pivot_table", "Filtering & sorting", "Duplicate removal", "Missing-value handling", "Date conversion", "Aggregation", "Basic charts"] },
        { title: "Statistics", items: ["Mean, median, mode", "Variance & standard deviation", "Percentiles", "Probability", "Sampling", "Confidence intervals", "Hypothesis testing", "A/B testing", "Statistical significance", "Type I & Type II errors", "Correlation vs causation", "Regression basics", "Outlier analysis", "Skewed distributions"] },
        { title: "Marketplace metrics", items: ["Conversion rate", "Search-to-order conversion", "Add-to-cart rate", "Checkout completion", "Average order value", "CAC & LTV", "Repeat purchase rate", "Retention & churn", "Cancellation rate", "Refund rate", "Delivery time", "On-time delivery %", "Restaurant acceptance rate", "Rider assignment time", "Order defect rate", "GMV", "Contribution margin", "Discount burn"] },
        { title: "Product case framework", items: ["Define the problem and metric", "Clarify the user segment", "Break the funnel into stages", "Check data quality", "Identify possible causes", "Prioritise hypotheses", "Design analysis or experiment", "Recommend action", "Define success metrics"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Graph BFS on grids", detail: "Number-of-islands and shortest-path-in-a-delivery-network problems appear repeatedly." },
    { topic: "Binary tree path sums", detail: "Sum of numbers formed by root-to-leaf paths, identical trees and diameter." },
    { topic: "Edit distance & string DP", detail: "Reported in live DSA rounds along with sliding-window and prefix-sum problems." },
    { topic: "Sorted-matrix search", detail: "Row-wise and column-wise sorted matrix search in O(m + n) from the top-right corner." },
    { topic: "Maximum product subarray", detail: "Track running max and min because a negative value flips them." },
    { topic: "Hard SQL query in the OA", detail: "One reported assessment combined a medium string problem, an API-response processing task and a hard SQL query." },
    { topic: "Automation waits & flaky tests", detail: "SDET rounds probe implicit vs explicit waits, locator strategy and debugging randomly failing tests." },
    { topic: "Payment & refund test design", detail: "Idempotency, duplicate-charge prevention, timeout and reconciliation scenarios." },
  ],
  resources: [
    {
      group: "DSA practice",
      links: [
        { label: "LeetCode — Swiggy tagged problems", url: "https://leetcode.com/company/swiggy/" },
        { label: "GeeksforGeeks Swiggy interview archive", url: "https://www.geeksforgeeks.org/swiggy-interview-experience/" },
        { label: "CodeStudio DSA sheets", url: "/dsa-sheets" },
      ],
    },
    {
      group: "SDET / automation",
      links: [
        { label: "Selenium documentation", url: "https://www.selenium.dev/documentation/" },
        { label: "Playwright docs", url: "https://playwright.dev/docs/intro" },
        { label: "REST Assured guide", url: "https://rest-assured.io/" },
        { label: "Appium docs", url: "https://appium.io/docs/en/latest/" },
      ],
    },
    {
      group: "SQL & analytics",
      links: [
        { label: "Mode SQL tutorial", url: "https://mode.com/sql-tutorial/" },
        { label: "StrataScratch practice", url: "https://www.stratascratch.com/" },
        { label: "pandas user guide", url: "https://pandas.pydata.org/docs/user_guide/index.html" },
      ],
    },
    {
      group: "Design",
      links: [
        { label: "CodeStudio LLD course", url: "/vault/course/lld" },
        { label: "CodeStudio HLD course", url: "/vault/course/hld" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & strings", items: ["Longest substring without repeated characters", "Minimum window substring", "Maximum subarray sum", "Product of array except self", "Smallest missing positive integer", "Group anagrams", "Subarray sum equals K", "Merge intervals"] },
    { group: "Linked lists & stacks", items: ["Reverse in groups of k", "Detect cycle and entry node", "Merge k sorted lists", "Palindrome linked list", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum"] },
    { group: "Trees & graphs", items: ["Sum of root-to-leaf numbers", "Identical trees", "Lowest common ancestor", "Serialize & deserialize", "Number of islands", "Shortest path in weighted graph (Dijkstra)", "Course schedule", "Word ladder"] },
    { group: "DP & matrix", items: ["Edit distance", "Maximum product subarray", "Search in row/column-sorted matrix", "Coin change", "0/1 knapsack", "Longest common subsequence", "House robber", "Stock buy & sell"] },
  ],
  sampleQuestions: [
    {
      group: "SDE-1 previous-year-style",
      items: [
        "Find the number of islands in a binary matrix (BFS or DFS).",
        "Find the shortest path in a weighted delivery network (Dijkstra).",
        "Find the sum of numbers formed by root-to-leaf paths (DFS carrying the current number).",
        "Find the edit distance between two strings (DP).",
        "Search in a row-wise and column-wise sorted matrix — O(m + n) from the top-right corner.",
        "Find the maximum product subarray by tracking current max and min.",
        "Design a job scheduler supporting add, cancel, suspend, resume, queue and priority execution.",
        "Process an API response: filter, paginate and handle missing fields.",
      ],
    },
    {
      group: "SDET questions",
      items: [
        "Explain your automation framework end-to-end.",
        "How do you handle flaky tests?",
        "Difference between implicit and explicit waits.",
        "How do you choose what to automate?",
        "How would you test a payment failure and a retry?",
        "How would you test live delivery tracking?",
        "How do you validate an order API and test idempotency?",
        "How do you handle OTP in automation?",
        "How would you test weak-network behaviour and app backgrounding?",
        "How do you reduce regression time?",
        "How do you decide whether a defect is critical?",
        "Write code to remove duplicates from an array.",
      ],
    },
    {
      group: "Product Analyst questions",
      items: [
        "Delivery delays increased by 20% — how would you investigate? (city, restaurant, rider, time slot, distance, weather, demand, assignment time, preparation time, data quality)",
        "Sales increased but profit fell — what could explain it? (discounts, category mix, delivery cost, returns, cancellations, CAC, restaurant commission)",
        "How would you measure retention? Define a cohort, take the first order date, measure returns in later periods and segment by city, channel and customer type.",
        "How would you detect fake reviews? (review timing, account age, order history, repeated phrases, rating distribution, device/IP patterns, verified purchases)",
        "Find users who ordered more than once in the same week.",
        "How would you handle missing values in order data?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Customer behaviour",
      queries: [
        { label: "Repeat users", sql: "SELECT user_id\nFROM orders\nGROUP BY user_id\nHAVING COUNT(DISTINCT order_id) > 1;" },
        { label: "Weekly repeat orders", sql: "SELECT user_id,\n       DATE_TRUNC('week', order_time) AS order_week\nFROM orders\nGROUP BY user_id, DATE_TRUNC('week', order_time)\nHAVING COUNT(*) > 1;" },
      ],
    },
    {
      category: "Marketplace ranking",
      queries: [
        { label: "Rank restaurants by city", sql: "SELECT city,\n       restaurant_id,\n       revenue,\n       RANK() OVER (\n           PARTITION BY city\n           ORDER BY revenue DESC\n       ) AS city_rank\nFROM restaurant_revenue;" },
        { label: "Category revenue & order summary", sql: "SELECT category,\n       SUM(revenue) AS revenue,\n       COUNT(DISTINCT order_id) AS orders\nFROM orders\nGROUP BY category\nORDER BY revenue DESC;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What does DATE_TRUNC('week', ts) return?", a: "The timestamp truncated to the start of the week — used for weekly cohort and repeat-order analysis." },
    { q: "RANK vs DENSE_RANK vs ROW_NUMBER?", a: "RANK skips numbers after ties, DENSE_RANK does not, ROW_NUMBER always increments regardless of ties." },
    { q: "How do you compute retention in SQL?", a: "Build a first-order cohort per user, then join later activity periods and count returning users per cohort." },
    { q: "Why prefer a CTE over nested subqueries?", a: "Readability and reuse of intermediate steps in funnel or cohort pipelines." },
    { q: "What is a self join used for?", a: "Comparing rows in the same table — e.g. consecutive orders for the same user." },
    { q: "How do you handle NULLs in aggregation?", a: "COUNT ignores NULLs, SUM/AVG skip them; use COALESCE deliberately and report missingness separately." },
  ],
  oopConcepts: [
    { term: "Interface-first design", detail: "A job scheduler round expects an interface (add, cancel, suspend, resume) before any implementation detail." },
    { term: "State machine", detail: "Model order/job lifecycles explicitly — created, queued, running, cancelled, completed." },
    { term: "Page Object Model", detail: "SDET pattern: one class per page exposing behaviour, keeping locators out of tests." },
    { term: "Dependency injection", detail: "Inject drivers, clients and test data so tests stay isolated and parallelisable." },
    { term: "Idempotency", detail: "Same request applied twice must not double-charge or duplicate an order — core to payment testing." },
  ],
  oopSnippets: [
    {
      title: "Job scheduler skeleton (priority queue + state machine)",
      language: "java",
      code: "enum JobState { QUEUED, RUNNING, SUSPENDED, CANCELLED, DONE }\n\nclass Job implements Comparable<Job> {\n    final String id;\n    final int priority;\n    JobState state = JobState.QUEUED;\n\n    Job(String id, int priority) { this.id = id; this.priority = priority; }\n\n    public int compareTo(Job other) { return Integer.compare(other.priority, this.priority); }\n}\n\ninterface Scheduler {\n    void add(Job job);\n    void cancel(String jobId);\n    void suspend(String jobId);\n    void resume(String jobId);\n    Job next();            // highest priority, non-suspended, non-cancelled\n}" },
    {
      title: "Search in a row/column-sorted matrix — O(m + n)",
      language: "cpp",
      code: "bool searchMatrix(vector<vector<int>>& m, int target) {\n    if (m.empty()) return false;\n    int r = 0, c = (int)m[0].size() - 1;\n    while (r < (int)m.size() && c >= 0) {\n        if (m[r][c] == target) return true;\n        if (m[r][c] > target) --c;\n        else ++r;\n    }\n    return false;\n}" },
    {
      title: "Funnel conversion query",
      language: "sql",
      code: "SELECT stage,\n       COUNT(DISTINCT user_id) AS users,\n       ROUND(100.0 * COUNT(DISTINCT user_id)\n             / MAX(COUNT(DISTINCT user_id)) OVER (), 2) AS pct_of_top\nFROM funnel_events\nGROUP BY stage\nORDER BY users DESC;" },
  ],
  osBasics: [
    { title: "OS & concurrency for SDE/SDET", points: ["Process vs thread", "Thread safety and locks", "Deadlock conditions", "Multithreading in Java (ExecutorService)", "Timeouts and retries", "Memory management basics"] },
    { title: "Reliability topics for design rounds", points: ["Idempotent APIs", "Retry with backoff", "Rate limiting", "Caching and invalidation", "Consistency during order state changes", "Observability: logs, metrics, traces"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "SDE: arrays, strings, hashing · SDET: Java/Python & OOP · PA: SQL basics", daily: ["6 problems / 1 automation exercise / 10 SQL queries"], goal: "Set the foundation for your chosen track." },
    { week: "Week 2", title: "SDE: sliding window, prefix sums, binary search · SDET: Selenium/Playwright · PA: joins & aggregation", daily: ["6 pattern problems / 1 automation script / 10 SQL queries"], goal: "Fluency in the highest-frequency patterns." },
    { week: "Week 3", title: "SDE: linked lists, stacks, queues · SDET: TestNG/JUnit & POM · PA: window functions", daily: ["5 problems / framework refactor / 8 window-function queries"], goal: "Write clean, structured code and queries." },
    { week: "Week 4", title: "SDE: trees & heaps · SDET: API & JSON testing · PA: Python/pandas", daily: ["5 problems / 10 API cases / 2 pandas notebooks"], goal: "Cover the tree and API question banks." },
    { week: "Week 5", title: "SDE: graphs & DSU · SDET: mobile & payment testing · PA: statistics", daily: ["5 graph problems / 10 payment scenarios / stats revision"], goal: "Handle graph modelling and payment edge cases." },
    { week: "Week 6", title: "SDE: DP & greedy · SDET: CI/CD & flaky tests · PA: funnels & retention", daily: ["5 DP problems / pipeline setup / 2 funnel analyses"], goal: "Complete the hardest technical block." },
    { week: "Week 7", title: "SDE: LLD & mock coding · SDET: end-to-end product scenarios · PA: product cases", daily: ["1 LLD write-up / 1 full E2E suite / 2 cases"], goal: "Practise explaining trade-offs out loud." },
    { week: "Week 8", title: "Timed OAs and mock interviews for all tracks", daily: ["1 timed assessment", "1 mock interview", "Resume & project revision"], goal: "Simulate the real process end-to-end." },
  ],
  examDayStrategy: [
    { section: "Online assessment", target: "Scan all problems, bank the easiest, then split remaining time between the medium and hard problem." },
    { section: "SQL question in the OA", target: "Write the aggregation first, then layer window functions; verify on a small mental sample." },
    { section: "DSA interview", target: "Clarify → brute force → optimise → complexity → dry run → edge cases → clean code → test." },
    { section: "SDET round", target: "Anchor every answer in a real scenario: search, cart, coupon, payment, refund, tracking." },
    { section: "Product case", target: "Define metric → segment → funnel → data quality → hypotheses → analysis/experiment → recommendation." },
  ],
  codingTimeSplit: [
    "SDE-1: 2 hours DSA daily + 45 min timed coding + 30 min CS fundamentals + 30 min project/LLD",
    "SDET: 60 min coding/DSA + 60 min automation + 45 min API testing + 30 min product scenarios",
    "Product Analyst: 60 min SQL + 45 min Python/pandas + 30 min statistics + 45 min cases & metrics",
  ],
  interviewProcess: [
    { title: "SDE-1", points: ["Online assessment — 2–3 coding problems (DSA, SQL or API processing)", "DSA interview — algorithms, correctness, complexity", "Technical / design round — LLD, DBMS, APIs, trade-offs", "Hiring manager / bar raiser — product thinking and ownership", "HR / final discussion"] },
    { title: "SDET", points: ["Online assessment — Java/programming, automation scenarios, SQL (~2 hours)", "Technical round 1 — core Java, DSA, automation basics", "Technical round 2 — framework, API and test design", "System/design round — test architecture, automation strategy, reliability", "HR / hiring manager"] },
    { title: "Product Analyst", points: ["Online assessment — SQL, aptitude, data interpretation, product metrics", "Technical/data interview — SQL, Python/pandas, statistics", "Product case interview — funnel, retention, delivery, growth, marketplace", "Hiring manager — communication and business judgement", "HR round"] },
  ],
  mocks: [
    { title: "Mock 1 — SDE-1 assessment", details: ["3 problems in 90 minutes", "Include one SQL or API-processing task", "Partial scoring mindset"] },
    { title: "Mock 2 — SDET assessment", details: ["Java coding + automation scenario + SQL optimisation", "2 hours, no reference material", "Review flaky-test reasoning"] },
    { title: "Mock 3 — Product Analyst", details: ["8 SQL queries in 60 minutes", "1 pandas cleaning task", "1 delivery-delay case with recommendation"] },
    { title: "Mock 4 — Design discussion", details: ["Design a job scheduler or order-tracking module", "Cover interfaces, states, failure handling", "45 minutes, spoken aloud"] },
  ],
  finalChecklist: [
    "Consistent on LeetCode medium before attempting hard problems",
    "Can implement BFS/DFS, Dijkstra, edit distance and matrix search from memory",
    "SDET: can explain your framework, waits strategy and flaky-test debugging",
    "SDET: payment, refund, weak-network and idempotency scenarios prepared",
    "Product Analyst: window functions, cohorts, funnels and retention queries fluent",
    "Know 20 marketplace metrics and their definitions",
    "Practised explaining trade-offs, not just final answers",
    "Grounded every example in orders, restaurants, riders, delivery, refunds and promotions",
  ],
  faqs: [
    { q: "How long is the Swiggy SDE-1 online assessment?", a: "Reports range from a 60-minute test with three questions to a 90-minute HackerRank/HackerEarth test with two or three problems — prepare for three medium-to-hard problems in 90 minutes." },
    { q: "Does the SDE assessment include SQL?", a: "Yes, some slots do. One reported test had a medium string problem, an API-response processing task and a hard SQL query." },
    { q: "What does the SDET assessment cover?", a: "Around two hours of Java/programming, automation scenario tasks and SQL optimisation, followed by framework, API and test-architecture rounds." },
    { q: "How much DSA does a Product Analyst need?", a: "Very little advanced DSA — SQL, statistics, experimentation and product metrics carry far more weight." },
    { q: "Which DSA topics repeat most?", a: "Graphs, trees, dynamic programming, sliding window, prefix sums, edit distance and shortest-path problems." },
  ],
};
