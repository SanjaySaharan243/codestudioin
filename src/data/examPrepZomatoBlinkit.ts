import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Zomato & Blinkit (SDE-1, Product Analyst, Operations) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/zomato-blinkit-prep
 */
export const zomatoBlinkitPrep: ExamPrepCompany = {
  slug: "zomato-blinkit-prep",
  name: "Zomato & Blinkit",
  domain: "zomato.com",
  brandColor: "#E23744",
  category: "Indian Unicorn",
  role: "SDE-1, Product Analyst, Operations",
  examMode: "Online assessment (DSA / SQL + aptitude / case) + technical, LLD, business and HR rounds",
  totalSummary: "SDE-1: 2–3 DSA/debugging problems in 75–90 min · Product Analyst: aptitude + SQL (query writing) + case · Ops: aptitude/case + managerial rounds",
  seoTitle: "Zomato & Blinkit SDE-1, Product Analyst & Operations Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Zomato and Blinkit 2026 prep: SDE-1 DSA and LLD pattern, Product Analyst aptitude + SQL assessment, Operations case rounds — role-wise syllabus, marketplace and dark-store metrics, previous-year-style questions and 8-week plans.",
  h1: "Zomato & Blinkit SDE-1, Product Analyst & Operations — Structure, Syllabus & Prep Plan 2026",
  intro:
    "Zomato and Blinkit hire across three very different tracks. SDE-1 is a product-company process dominated by DSA, debugging, low-level design and project depth. Product Analyst focuses on SQL, analytics, product cases and estimation. Operations roles test execution, marketplace metrics, communication and business problem solving. Prepare for your track using the structures and question banks below.",
  examStructure: [
    { name: "SDE-1 · Online assessment", questions: "2–3 problems", time: "75–90 min", type: "DSA / debugging", difficulty: "Medium–Hard" },
    { name: "SDE-1 · Recruiter screen", questions: "Varies", time: "20–30 min", type: "Background & role fit", difficulty: "Easy" },
    { name: "SDE-1 · Technical round 1", questions: "1–2 problems", time: "45–60 min", type: "Live coding, complexity", difficulty: "Medium" },
    { name: "SDE-1 · Technical round 2", questions: "Varies", time: "60 min", type: "DSA + LLD + project deep dive", difficulty: "Hard" },
    { name: "SDE-1 · Hiring manager / bar raiser", questions: "Varies", time: "30–45 min", type: "Ownership & product thinking", difficulty: "Medium" },
    { name: "Product Analyst · Online assessment", questions: "~25 aptitude + ~9 SQL", time: "Timed", type: "Aptitude, SQL MCQ + query writing", difficulty: "Medium" },
    { name: "Product Analyst · Case & business round", questions: "1–2 cases", time: "45–60 min", type: "Funnels, retention, estimation", difficulty: "Medium–Hard" },
    { name: "Operations · Aptitude / case assessment", questions: "Varies", time: "Timed", type: "Numerical reasoning + operational judgement", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 — DSA core",
      groups: [
        { title: "Arrays & strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Subarrays & subsequences", "Palindromes", "Anagrams", "String frequency", "Pattern matching", "Minimum window problems"] },
        { title: "Linked lists", items: ["Reverse a list", "Reverse in groups of k", "Detect a cycle", "Cycle-entry node", "Middle node", "Merge two sorted lists", "Merge k sorted lists", "Palindrome linked list", "Clone list with random pointers"] },
        { title: "Stacks & queues", items: ["Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum", "Queue using stacks", "Stack using queues", "Monotonic stack"] },
        { title: "Trees & BSTs", items: ["Recursive & iterative traversals", "Level-order traversal", "Height & diameter", "Lowest common ancestor", "Validate BST", "Serialize & deserialize", "Build tree from traversals", "Root-to-leaf path problems", "Maximum path sum", "Vertical & boundary traversal", "Tree views"] },
        { title: "Graphs", items: ["BFS & DFS", "Connected components", "Cycle detection", "Bipartite graph", "Topological sort", "Shortest path", "Dijkstra", "Minimum spanning tree", "DSU", "Number of islands", "Word ladder", "Strongly connected components"] },
        { title: "Dynamic programming", items: ["House robber", "Coin change", "0/1 knapsack", "Subset sum", "Grid DP", "Longest increasing subsequence", "Longest common subsequence", "Edit distance", "Stock buy–sell", "Partition DP", "Interval DP basics", "Tree DP basics"] },
      ],
    },
    {
      section: "2. SDE-1 — low-level & product design",
      groups: [
        { title: "LLD fundamentals", items: ["Class identification", "Interfaces", "Composition vs inheritance", "SOLID principles", "Design patterns", "Thread safety", "Validation", "Error handling", "Extensibility", "Unit-testable design"] },
        { title: "Likely LLD questions", items: ["Design a restaurant menu system (size, crust, toppings, configuration)", "Design a food-ordering system", "Design a parking lot", "Design a coupon engine", "Design a delivery-partner assignment module", "Design a notification service", "Design a rate limiter", "Design an inventory-reservation service", "Design an order state machine"] },
        { title: "Ordering-platform components", items: ["User service", "Restaurant or dark-store service", "Product/menu catalogue", "Search", "Cart", "Pricing", "Coupon service", "Order service", "Payment", "Inventory", "Delivery allocation", "Notifications", "Tracking", "Refunds"] },
        { title: "Design questions to rehearse", items: ["How do you prevent selling an out-of-stock item?", "How do you handle duplicate payment requests?", "How do you retry a failed delivery assignment?", "How do you maintain order-state consistency?", "How do you handle a store going offline?", "How do you update delivery status in near real time?", "How do you prevent coupon abuse?", "How do you handle festival traffic spikes?"] },
        { title: "Blinkit-specific emphasis", items: ["Real-time inventory", "Search and availability", "Order allocation", "Warehousing", "Delivery tracking", "Low-latency APIs", "Consistency and failure handling"] },
      ],
    },
    {
      section: "3. Product Analyst — SQL, Python, statistics & metrics",
      groups: [
        { title: "SQL", items: ["SELECT, WHERE, ORDER BY", "GROUP BY & HAVING", "Inner, left & self joins", "Subqueries", "CTEs", "Window functions", "ROW_NUMBER, RANK, DENSE_RANK", "LAG & LEAD", "Date-time functions", "Conditional aggregation", "Null handling", "Duplicate detection", "Cohort analysis", "Funnel analysis", "Retention analysis"] },
        { title: "Python & pandas", items: ["Lists, dictionaries, sets", "Functions & comprehensions", "NumPy", "pandas DataFrames", "groupby", "merge & join", "pivot_table", "Filtering & sorting", "Duplicate removal", "Missing-value treatment", "Date conversion", "Aggregation", "Basic visualisation"] },
        { title: "Statistics", items: ["Mean, median, mode", "Variance & standard deviation", "Percentiles", "Probability", "Sampling", "Confidence intervals", "Hypothesis testing", "A/B testing", "Statistical significance", "Type I & Type II errors", "Correlation vs causation", "Regression basics", "Outlier analysis", "Skewed distributions"] },
        { title: "Customer funnel", items: ["App open", "Search", "Restaurant/store view", "Product/menu view", "Add to cart", "Checkout", "Payment success", "Order placement", "Delivery completion", "Repeat order"] },
        { title: "Marketplace metrics", items: ["Conversion rate", "Search-to-order conversion", "Add-to-cart rate", "Average order value", "CAC & LTV", "Repeat purchase rate", "Retention & churn", "Cancellation rate", "Refund rate", "Delivery time", "On-time delivery rate", "Restaurant acceptance rate", "Rider assignment time", "Order defect rate", "GMV", "Contribution margin"] },
        { title: "Blinkit dark-store metrics", items: ["Fill rate", "Inventory accuracy", "Stockout rate", "Picking time", "Packing time", "Order-to-dispatch time", "Average delivery time", "Item substitution rate", "Basket size", "Repeat purchase rate", "Delivery-partner utilisation", "Store-level contribution margin", "Wastage/spoilage rate"] },
      ],
    },
    {
      section: "4. Operations — execution & marketplace problem solving",
      groups: [
        { title: "Core topics", items: ["Last-mile delivery", "Supply and demand", "Inventory availability", "Store or restaurant operations", "Delivery-partner utilisation", "Route and zone planning", "Peak-hour staffing", "SLA monitoring", "Incident management", "Escalation handling", "Merchant & delivery-partner coordination", "Customer complaint resolution", "Excel & basic data analysis", "Daily reporting", "Workforce planning", "Root-cause analysis"] },
        { title: "Formulas to memorise", items: ["On-time delivery rate = orders delivered on time / total delivered orders × 100", "Fill rate = fulfilled item quantity / ordered item quantity × 100", "Cancellation rate = cancelled orders / total orders × 100", "Utilisation = productive time / available time × 100"] },
        { title: "Operations case framework", items: ["Verify whether the metric definition changed", "Segment by zone, time, store, restaurant, rider and order type", "Separate preparation, assignment and travel time", "Check demand spikes, weather, traffic and staffing", "Identify the largest contributor", "Apply a short-term fix", "Propose a long-term process improvement", "Define monitoring metrics"] },
        { title: "Roles this covers", items: ["Operations Associate", "City Operations Associate", "Field Operations", "Delivery Operations", "Restaurant / merchant operations", "Blinkit dark-store operations", "Supply or category operations"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Minimum swaps to sort", detail: "Cycle decomposition after mapping values to sorted positions — reported in recent SDE discussions." },
    { topic: "Restaurant menu LLD", detail: "Menu items with size, crust, topping and configuration variations — composition and pricing rules." },
    { topic: "Banner scheduling with frequency caps", detail: "Priority queue plus frequency tracking inside a time window." },
    { topic: "Root-to-leaf path sums", detail: "DFS carrying the current value — a repeated tree question." },
    { topic: "Customer ordering streaks (SQL)", detail: "Row-number gap trick on distinct order dates — reported in Product Analyst interviews." },
    { topic: "Window functions + date-time SQL", detail: "A Zomato Product Analyst assessment reportedly had 25 aptitude and 9 SQL questions including 4 query-writing problems." },
    { topic: "Delivery-partner churn analysis", detail: "Active days, completed orders, earnings, wait time, incentives, zone difficulty, app issues and seasonality." },
    { topic: "Ops root-cause decomposition", detail: "Split delays into preparation, assignment and travel time before proposing fixes." },
  ],
  resources: [
    {
      group: "DSA practice",
      links: [
        { label: "LeetCode — Zomato tagged problems", url: "https://leetcode.com/company/zomato/" },
        { label: "GeeksforGeeks Zomato interview archive", url: "https://www.geeksforgeeks.org/zomato-interview-experience/" },
        { label: "CodeStudio DSA sheets", url: "/dsa-sheets" },
      ],
    },
    {
      group: "Design",
      links: [
        { label: "CodeStudio LLD course", url: "/vault/course/lld" },
        { label: "CodeStudio HLD course", url: "/vault/course/hld" },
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
      group: "Operations & business",
      links: [
        { label: "Zomato / Blinkit investor updates (metrics language)", url: "https://www.zomato.com/investor-relations/financials" },
        { label: "CodeStudio aptitude course", url: "/vault/course/quantitative-aptitude" },
        { label: "CodeStudio HR interview course", url: "/vault/course/hr-interview" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & strings", items: ["Minimum swaps to sort an array", "Longest substring without repetition", "Maximum subarray sum", "Product of array except self", "Smallest missing positive integer", "Group anagrams", "Subarray sum equals K", "Merge intervals", "Minimum window substring"] },
    { group: "Linked lists & stacks", items: ["Reverse in groups of k", "Detect cycle and entry node", "Merge k sorted lists", "Palindrome linked list", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum"] },
    { group: "Trees & graphs", items: ["Sum of root-to-leaf numbers", "Lowest common ancestor", "Serialize & deserialize", "Maximum path sum", "Number of islands", "Dijkstra shortest path", "Topological sort", "DSU connectivity"] },
    { group: "DP & design", items: ["House robber", "Coin change", "Longest common subsequence", "Edit distance", "Banner scheduling with frequency limit", "Inventory-reservation service", "Rate limiter", "LRU cache"] },
  ],
  sampleQuestions: [
    {
      group: "SDE-1 previous-year-style",
      items: [
        "Find the minimum number of swaps needed to sort an array (cycle decomposition).",
        "Design a restaurant menu system supporting size, crust, toppings and custom configurations.",
        "Schedule promotional banners with a maximum display frequency (priority queue + frequency window).",
        "Find the sum of all numbers formed from root-to-leaf paths in a binary tree.",
        "Find the longest common subsequence of two strings.",
        "Design an inventory-reservation service for Blinkit — temporary reservation, expiry, idempotency, concurrent updates and out-of-stock handling.",
        "How would you prevent duplicate payment requests from creating two orders?",
        "How would you keep order state consistent when a store goes offline mid-order?",
      ],
    },
    {
      group: "Product Analyst questions",
      items: [
        "Orders are stable but completed deliveries are falling — how would you investigate? (cancellation, restaurant rejection, rider availability, payment failure, delivery delays, data-quality changes)",
        "Blinkit's stockout rate increased in one city — what would you analyse? (forecast accuracy, supplier delays, store inventory, replenishment timing, high-demand SKUs, inventory accuracy)",
        "How would you measure customer retention? Build first-order cohorts, track repeat ordering and segment by city, category and channel.",
        "Why might average order value increase while conversion falls?",
        "How would you detect delivery-partner churn?",
        "Write a query for the longest customer ordering streak.",
        "Estimate the number of daily food-delivery orders in a metro city (market sizing).",
      ],
    },
    {
      group: "Operations questions",
      items: [
        "What would you do if delivery delays increased during dinner peak?",
        "How would you handle a sudden shortage of delivery partners?",
        "A dark store has frequent stockouts — how would you investigate?",
        "How would you improve picker productivity?",
        "How would you handle an angry restaurant partner?",
        "A delivery partner refuses orders from a particular zone — what would you do?",
        "How would you plan operations for a festival or rainy weekend?",
        "How would you decide between adding more workers and improving the process?",
        "What daily dashboard would you build for a city manager?",
        "How would you balance cost and delivery speed?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Customer behaviour",
      queries: [
        { label: "Customers with multiple orders", sql: "SELECT user_id\nFROM orders\nGROUP BY user_id\nHAVING COUNT(DISTINCT order_id) > 1;" },
        { label: "Longest customer ordering streak", sql: "WITH ordered_days AS (\n    SELECT DISTINCT\n           user_id,\n           DATE(order_time) AS order_day\n    FROM orders\n),\nnumbered AS (\n    SELECT user_id,\n           order_day,\n           order_day\n           - INTERVAL '1 day' *\n             ROW_NUMBER() OVER (\n                 PARTITION BY user_id\n                 ORDER BY order_day\n             ) AS grp\n    FROM ordered_days\n)\nSELECT user_id,\n       COUNT(*) AS streak_length\nFROM numbered\nGROUP BY user_id, grp\nORDER BY streak_length DESC;" },
      ],
    },
    {
      category: "Store & city performance",
      queries: [
        { label: "Top stores by city", sql: "SELECT city,\n       store_id,\n       revenue,\n       RANK() OVER (\n           PARTITION BY city\n           ORDER BY revenue DESC\n       ) AS city_rank\nFROM store_revenue;" },
        { label: "City order & AOV summary", sql: "SELECT city,\n       COUNT(DISTINCT order_id) AS orders,\n       SUM(revenue) AS revenue,\n       AVG(revenue) AS avg_order_value\nFROM orders\nGROUP BY city\nORDER BY revenue DESC;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "How do you find consecutive-day streaks in SQL?", a: "Subtract ROW_NUMBER() (per user, ordered by date) as days from the date; equal results form one streak group." },
    { q: "What is DATE_TRUNC used for in analytics?", a: "Bucketing timestamps into day/week/month for cohort, funnel and trend analysis." },
    { q: "Difference between HAVING and WHERE?", a: "WHERE filters rows before aggregation; HAVING filters aggregated groups." },
    { q: "Why use a window function instead of a self join?", a: "Window functions compute per-partition ranks and lags in one pass without duplicating rows." },
    { q: "How do you handle duplicate order rows?", a: "Deduplicate on the natural key with ROW_NUMBER() and keep the latest record." },
    { q: "How do you compute fill rate in SQL?", a: "SUM(fulfilled_qty) / SUM(ordered_qty) × 100, grouped by store or city." },
  ],
  oopConcepts: [
    { term: "Composition for menu configuration", detail: "A menu item composes size, crust and topping options plus pricing rules instead of subclassing every combination." },
    { term: "State machine for orders", detail: "Placed → confirmed → picked → dispatched → delivered / cancelled, with legal transitions enforced in one place." },
    { term: "Idempotency keys", detail: "Duplicate payment or reservation requests with the same key must not create two effects." },
    { term: "Reservation with expiry", detail: "Inventory is held temporarily and released on timeout to avoid overselling in dark stores." },
    { term: "SOLID", detail: "Single responsibility and open/closed keep the coupon engine and pricing rules extensible." },
  ],
  oopSnippets: [
    {
      title: "Minimum swaps to sort — cycle decomposition",
      language: "cpp",
      code: "int minSwaps(vector<int> a) {\n    int n = a.size(), swaps = 0;\n    vector<pair<int,int>> v(n);\n    for (int i = 0; i < n; ++i) v[i] = {a[i], i};\n    sort(v.begin(), v.end());\n    vector<bool> vis(n, false);\n    for (int i = 0; i < n; ++i) {\n        if (vis[i] || v[i].second == i) continue;\n        int cycle = 0, j = i;\n        while (!vis[j]) { vis[j] = true; j = v[j].second; ++cycle; }\n        swaps += cycle - 1;\n    }\n    return swaps;\n}" },
    {
      title: "Inventory reservation service (interface sketch)",
      language: "java",
      code: "interface InventoryService {\n    // idempotent: same reservationId returns the same result\n    Reservation reserve(String reservationId, String storeId, Map<String,Integer> items, Duration ttl);\n    void commit(String reservationId);   // on payment success\n    void release(String reservationId);  // on failure or TTL expiry\n    int available(String storeId, String sku);\n}\n\n// Concurrency: use per-(store, sku) row locks or atomic decrements,\n// reject when available < requested, and expire stale reservations via a sweeper." },
    {
      title: "Fill rate & on-time delivery by city",
      language: "sql",
      code: "SELECT city,\n       ROUND(100.0 * SUM(fulfilled_qty) / NULLIF(SUM(ordered_qty), 0), 2) AS fill_rate,\n       ROUND(100.0 * SUM(CASE WHEN delivered_at <= promised_at THEN 1 ELSE 0 END)\n             / NULLIF(COUNT(*), 0), 2) AS on_time_pct\nFROM order_items\nGROUP BY city\nORDER BY fill_rate;" },
  ],
  osBasics: [
    { title: "Systems topics for SDE rounds", points: ["Process vs thread", "Locks and thread safety", "Deadlock conditions", "Caching and eviction", "Rate limiting", "Retry with backoff and idempotency"] },
    { title: "Data & reliability", points: ["Indexing basics", "Transactions and isolation levels", "Eventual consistency in order tracking", "Queue-based decoupling", "Handling festival traffic spikes"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "SDE: arrays, strings, hashing · PA: SQL basics · Ops: operations metrics", daily: ["6 problems / 10 queries / metric definitions"], goal: "Lock in fundamentals for your track." },
    { week: "Week 2", title: "SDE: sliding window, prefix sums, binary search · PA: joins & aggregation · Ops: delivery funnel", daily: ["6 problems / 10 queries / 1 funnel breakdown"], goal: "Pattern recognition and funnel thinking." },
    { week: "Week 3", title: "SDE: linked lists, stacks, queues · PA: window functions · Ops: inventory & staffing", daily: ["5 problems / 8 window queries / 1 staffing plan"], goal: "Handle pointer code and analytic SQL." },
    { week: "Week 4", title: "SDE: trees, heaps, recursion · PA: Python/pandas · Ops: SLA & incident handling", daily: ["5 problems / 2 notebooks / 1 incident write-up"], goal: "Cover tree questions and data cleaning." },
    { week: "Week 5", title: "SDE: graphs, DSU, shortest paths · PA: statistics & A/B tests · Ops: root-cause analysis", daily: ["5 graph problems / stats revision / 1 RCA"], goal: "Model problems and reason with data." },
    { week: "Week 6", title: "SDE: DP & greedy · PA: product cases · Ops: city/store cases", daily: ["5 DP problems / 2 cases / 2 ops cases"], goal: "Complete the hardest block for each track." },
    { week: "Week 7", title: "SDE: LLD & product system design · PA: mock SQL & estimation · Ops: mock interviews", daily: ["1 LLD write-up / 1 mock test / 1 mock interview"], goal: "Practise structured, spoken answers." },
    { week: "Week 8", title: "Timed coding, interviews, resume & business cases", daily: ["1 timed assessment", "1 mock interview", "Resume and project polish"], goal: "Be interview-ready end-to-end." },
  ],
  examDayStrategy: [
    { section: "SDE assessment (75–90 min)", target: "Bank the easiest problem fully, then split the rest; debugging problems reward careful reading over speed." },
    { section: "Product Analyst assessment", target: "Clear the 25 aptitude questions fast, then spend the bulk of the time on the 4 query-writing problems." },
    { section: "SQL query writing", target: "Write the CTE skeleton first, then add window functions; state assumptions about date grain." },
    { section: "Ops case", target: "Verify the metric definition, segment, decompose the timeline, name the biggest contributor, propose a fix and a monitor." },
    { section: "LLD round", target: "Entities → interfaces → state transitions → extensibility → failure handling → tests." },
  ],
  codingTimeSplit: [
    "SDE-1: 2 hours DSA + 45 min timed coding + 30 min CS fundamentals + 30 min LLD/project",
    "Product Analyst: 60 min SQL + 45 min pandas + 30 min statistics + 45 min cases and estimation",
    "Operations: 45 min aptitude + 45 min metrics & Excel + 30 min case practice + 30 min communication drills",
  ],
  interviewProcess: [
    { title: "SDE-1", points: ["Online assessment — 2–3 DSA/debugging problems (75–90 min)", "Recruiter or phone screen", "Technical round 1 — live coding and complexity", "Technical round 2 — DSA, LLD and project deep dive", "Hiring manager / bar raiser — ownership, product thinking, culture", "HR / final round"] },
    { title: "Product Analyst", points: ["Online assessment — aptitude, SQL and case study", "Technical/data interview — SQL, Python, statistics, resume", "Product case round — funnels, retention, growth, marketplace metrics", "Business or hiring manager round — estimation, prioritisation, communication", "Culture / HR round"] },
    { title: "Operations", points: ["Application screening — education, communication, location flexibility", "Aptitude or case assessment — numerical reasoning and operational judgement", "Managerial interview — execution, prioritisation, problem solving", "Business/operations round — city, store, delivery or merchant scenarios", "HR — shifts, relocation, targets and expectations"] },
  ],
  mocks: [
    { title: "Mock 1 — SDE assessment", details: ["3 problems in 90 minutes", "Include one debugging problem", "Review complexity after each"] },
    { title: "Mock 2 — LLD discussion", details: ["Design the restaurant menu or inventory-reservation service", "45 minutes, spoken aloud", "Cover states, concurrency and extensibility"] },
    { title: "Mock 3 — Product Analyst assessment", details: ["25 aptitude questions + 5 SQL MCQs + 4 query-writing problems", "Timed, no reference material", "Include a streak and a cohort query"] },
    { title: "Mock 4 — Ops case", details: ["Delivery delays up 20% in one city", "Segment, decompose, recommend", "Present a one-page daily dashboard"] },
  ],
  finalChecklist: [
    "Can write minimum swaps, LCS, edit distance and root-to-leaf sums from memory",
    "Prepared one LLD design end-to-end with classes, states and trade-offs",
    "Know how to prevent overselling, duplicate payments and coupon abuse",
    "Product Analyst: streak, cohort, funnel and retention queries written from scratch",
    "Know Zomato marketplace and Blinkit dark-store metric lists",
    "Ops: four core formulas and the case framework memorised",
    "Two projects ready with architecture, decisions and hardest bug",
    "Practised communicating conclusions in business language",
  ],
  faqs: [
    { q: "Do Zomato and Blinkit share one hiring process?", a: "Preparation overlaps heavily, but roles differ: SDE-1 is DSA plus design, Product Analyst is SQL and cases, Operations is execution and marketplace problem solving. Blinkit engineering additionally emphasises real-time inventory, allocation and low-latency APIs." },
    { q: "What does the SDE-1 online assessment look like?", a: "Reports describe two to three DSA or debugging problems in roughly 75–90 minutes, followed by multiple technical rounds, a managerial/culture-fit round and HR." },
    { q: "What was in the Product Analyst assessment?", a: "One reported assessment had 25 aptitude questions and 9 SQL questions — five MCQs and four query-writing problems — with interviews covering window functions, date-time operations and a detailed resume discussion." },
    { q: "Which LLD questions are most likely?", a: "Restaurant menu system with size/crust/topping variations, coupon engine, delivery-partner assignment, notification service, rate limiter and inventory reservation." },
    { q: "How should Operations candidates prepare?", a: "Focus on delivery and dark-store metrics, the four core formulas, root-cause decomposition, Excel/basic analysis and clear communication under pressure." },
  ],
};
