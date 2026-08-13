import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Flipkart (GRiD / SDE-1, Runway, PM Intern, Data Analyst) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/flipkart-prep
 */
export const flipkartPrep: ExamPrepCompany = {
  slug: "flipkart-prep",
  name: "Flipkart",
  domain: "flipkart.com",
  brandColor: "#2874F0",
  category: "Indian Unicorn",
  role: "GRiD / SDE-1, Runway, PM Intern, Data Analyst",
  examMode: "Role-specific online assessment (coding / MCQ / SQL-case) + multiple interviews",
  totalSummary: "SDE-1: 2–3 medium–hard coding problems in 90–120 min · Runway: ~30 MCQs + 2 DSA interviews · PM & Data Analyst: aptitude, SQL, case study",
  seoTitle: "Flipkart SDE-1, GRiD, Runway, PM & Data Analyst Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Flipkart 2026 prep: GRiD/SDE-1 coding pattern, Runway program structure, PM Internship cases and Data Analyst SQL rounds — full syllabus, previous-year-style questions, 8-week plans and a DSA pattern recognition sheet.",
  h1: "Flipkart GRiD / SDE-1, Runway, PM Intern & Data Analyst — Program-wise Pattern, Syllabus & Prep Plan 2026",
  intro:
    "Flipkart does not run one common fresher exam. GRiD/SDE-1 is heavily DSA and design oriented, Runway is an early-career DSA program, and PM Internship and Data Analyst assessments lean on aptitude, product/business thinking, SQL and case analysis. Prepare for each program separately using the structures, syllabus and question banks below.",
  examStructure: [
    { name: "SDE-1 · Online coding assessment", questions: "2–3 problems", time: "90–120 min", type: "Coding", difficulty: "Medium–Hard" },
    { name: "SDE-1 · Technical interview 1", questions: "1–2 problems", time: "45–60 min", type: "DSA + projects", difficulty: "Medium" },
    { name: "SDE-1 · Technical interview 2", questions: "1–2 problems", time: "45–60 min", type: "Advanced DSA + CS fundamentals", difficulty: "Hard" },
    { name: "SDE-1 · Hiring manager round", questions: "Varies", time: "30–45 min", type: "Behavioural / ownership", difficulty: "Medium" },
    { name: "Runway · Online MCQ quiz", questions: "~30", time: "Timed", type: "MCQ (coding, DSA, OOP, OS)", difficulty: "Easy–Medium" },
    { name: "Runway · Technical interviews (x2)", questions: "~2 DSA each", time: "45 min each", type: "Live coding", difficulty: "Medium" },
    { name: "PM Intern · Aptitude + product case", questions: "Varies", time: "Timed", type: "Quant, prioritisation, written case", difficulty: "Medium" },
    { name: "Data Analyst · Online assessment", questions: "Varies", time: "45–90 min", type: "Aptitude, SQL, data interpretation", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 & Runway — DSA core",
      groups: [
        { title: "Arrays & strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Frequency maps", "Sorting-based optimisation", "Subarrays & subsequences", "String hashing", "Palindromes", "Anagrams", "Pattern matching", "Longest substring problems"] },
        { title: "Linked lists", items: ["Reverse a list", "Reverse in groups of k", "Detect a cycle", "Find cycle-entry point", "Middle node", "Merge two sorted lists", "Merge k sorted lists", "Palindrome list", "Clone list with random pointers"] },
        { title: "Stacks & queues", items: ["Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum", "Queue using stacks", "Stack using queues", "Monotonic stack patterns"] },
        { title: "Trees & BSTs", items: ["Recursive & iterative traversals", "Level-order traversal", "Height & diameter", "Lowest common ancestor", "Validate BST", "Serialize & deserialize", "Build tree from traversals", "Boundary traversal", "Vertical order", "Maximum path sum", "Tree views", "BST insert/delete/search"] },
        { title: "Graphs", items: ["BFS & DFS", "Connected components", "Cycle detection", "Bipartite graph", "Topological sort", "Course scheduling", "Shortest path (unweighted)", "Dijkstra", "Minimum spanning tree", "Disjoint-set union", "Number of islands", "Word ladder", "Strongly connected components"] },
        { title: "Dynamic programming", items: ["1D DP", "Grid DP", "0/1 knapsack", "Unbounded knapsack", "Coin change", "Longest increasing subsequence", "Longest common subsequence", "Edit distance", "Partition DP", "Stock buy–sell", "House robber", "Interval DP basics", "Tree DP basics"] },
        { title: "Advanced (SDE-1)", items: ["Heaps & priority queues", "Trie", "Segment tree", "Fenwick tree", "Binary search on answer", "Bit manipulation", "Greedy proofs", "Range queries", "Caching & LRU cache", "Object-oriented design", "Basic LLD", "API & database design"] },
      ],
    },
    {
      section: "2. PM Internship — product sense & prioritisation",
      groups: [
        { title: "Product sense questions to master", items: ["Who is the target user?", "What problem are they facing?", "How frequently does it occur?", "What is the current workaround?", "What is the expected business value?", "How would you measure success?", "What trade-offs exist?", "What would you build first?"] },
        { title: "Product case framework", items: ["Clarify user and objective", "Segment users", "Identify pain points", "Prioritise the biggest pain point", "Propose a solution", "Define MVP scope", "Select success metrics", "Discuss risks and follow-up experiments"] },
        { title: "Prioritisation", items: ["Priority = (Reach × Impact × Confidence) / Effort", "RICE: Reach, Impact, Confidence, Effort", "Market-sizing estimation", "Root-cause analysis", "Written product proposal", "Business case interpretation"] },
        { title: "E-commerce metrics", items: ["Conversion rate", "Add-to-cart rate", "Checkout completion rate", "Average order value", "Customer acquisition cost", "Customer lifetime value", "Repeat purchase rate", "Churn", "Cancellation rate", "Return rate", "Delivery success rate", "Search-to-purchase conversion", "Seller fulfilment rate", "Net promoter score"] },
      ],
    },
    {
      section: "3. Data Analyst — SQL, Python & statistics",
      groups: [
        { title: "SQL", items: ["SELECT, WHERE, ORDER BY", "GROUP BY & HAVING", "Inner, left & self joins", "Subqueries", "Common table expressions", "Window functions", "ROW_NUMBER, RANK, DENSE_RANK", "LAG & LEAD", "Date functions", "Null handling", "Conditional aggregation", "Duplicate detection", "Cohort analysis", "Funnel analysis"] },
        { title: "Python & pandas", items: ["Lists, dictionaries, sets", "Functions & comprehensions", "NumPy arrays", "pandas Series & DataFrames", "read_csv", "groupby", "merge & join", "pivot_table", "Missing-value handling", "Duplicate removal", "Sorting & filtering", "Date conversion", "Aggregation", "Basic visualisation", "Descriptive statistics"] },
        { title: "Statistics", items: ["Mean, median, mode", "Variance & standard deviation", "Percentiles", "Correlation vs causation", "Probability", "Sampling", "Confidence intervals", "Hypothesis testing", "A/B testing", "Statistical significance", "Type I & Type II errors", "Regression basics", "Outliers", "Skewness"] },
      ],
    },
    {
      section: "4. Complexity targets (SDE-1)",
      groups: [
        {
          title: "Aim for these bounds",
          items: [
            "Array traversal — O(n)",
            "Sorting-based solution — O(n log n)",
            "Pair / frequency problem — O(n) average",
            "Tree traversal — O(n)",
            "Graph traversal — O(V + E)",
            "Dijkstra with heap — O((V + E) log V)",
            "Range query / update — O(log n)",
            "Binary search on answer — O(n log R)",
          ],
        },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Smallest missing positive integer", detail: "A classic Flipkart SDE question — expected in O(n) time and O(1) extra space using in-place cyclic placement." },
    { topic: "Sliding window & substring problems", detail: "Longest substring without repeating characters and minimum window substring repeat across slots." },
    { topic: "House-robber style DP", detail: "Reported as a coupon-selection problem: maximise discount without picking two consecutive coupons." },
    { topic: "LRU cache design", detail: "O(1) get and put using a hash map plus doubly linked list — also an LLD warm-up." },
    { topic: "Graph shortest paths", detail: "Delivery-route problems with non-negative weights map to Dijkstra with a heap." },
    { topic: "Two heaps / running median", detail: "Stream of product ratings, return median after each insertion." },
    { topic: "SQL window functions (Data Analyst)", detail: "Ranking products within categories and repeat-purchase detection are staples." },
    { topic: "Product prioritisation (PM)", detail: "RICE-style reasoning and metric selection matter more than a 'right' answer." },
  ],
  resources: [
    {
      group: "DSA practice",
      links: [
        { label: "LeetCode — Flipkart tagged problems", url: "https://leetcode.com/company/flipkart/" },
        { label: "GeeksforGeeks Flipkart interview archive", url: "https://www.geeksforgeeks.org/flipkart-interview-experience/" },
        { label: "CodeStudio DSA sheets", url: "/dsa-sheets" },
      ],
    },
    {
      group: "SQL & analytics",
      links: [
        { label: "Mode SQL tutorial", url: "https://mode.com/sql-tutorial/" },
        { label: "StrataScratch practice problems", url: "https://www.stratascratch.com/" },
        { label: "pandas user guide", url: "https://pandas.pydata.org/docs/user_guide/index.html" },
      ],
    },
    {
      group: "Product management",
      links: [
        { label: "Lenny's Newsletter — PM frameworks", url: "https://www.lennysnewsletter.com/" },
        { label: "Reforge product metrics primer", url: "https://www.reforge.com/blog" },
        { label: "CodeStudio interview experiences", url: "/company-problems" },
      ],
    },
    {
      group: "System design & LLD",
      links: [
        { label: "CodeStudio LLD course", url: "/vault/course/lld" },
        { label: "CodeStudio HLD course", url: "/vault/course/hld" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & strings", items: ["Smallest missing positive integer", "Longest substring without repeating characters", "Maximum subarray sum", "Merge intervals", "Group anagrams", "Minimum window substring", "Product of array except self", "Subarray sum equals K"] },
    { group: "Linked lists, stacks & heaps", items: ["Reverse nodes in k-groups", "Detect and remove cycle", "Merge k sorted lists", "LRU cache", "Sliding-window maximum", "Largest rectangle in histogram", "Median from a data stream", "Next greater element"] },
    { group: "Trees & graphs", items: ["Lowest common ancestor", "Serialize & deserialize binary tree", "Maximum path sum", "Number of islands", "Course schedule (topological sort)", "Dijkstra shortest path", "Word ladder", "Redundant connection (DSU)"] },
    { group: "Dynamic programming", items: ["House robber (coupon selection)", "Coin change", "0/1 knapsack", "Longest increasing subsequence", "Edit distance", "Partition equal subset sum", "Best time to buy & sell stock III", "Matrix chain / interval DP basics"] },
  ],
  sampleQuestions: [
    {
      group: "GRiD / SDE-1 previous-year-style",
      items: [
        "Find the smallest missing positive integer in an unsorted array — O(n) time, O(1) extra space.",
        "A customer picks coupons from an array but cannot pick two consecutive coupons — maximise the discount (house-robber DP).",
        "Design an LRU cache with O(1) get and put (hash map + doubly linked list).",
        "Find the shortest delivery route in a graph with non-negative edge weights (Dijkstra).",
        "Given product prices and a budget, maximise the number of products purchased (sort + prefix sums).",
        "Given a stream of product ratings, return the median after each insertion (two heaps).",
        "Find the lowest common manager of two employees in an organisation tree.",
        "Merge overlapping delivery time intervals.",
      ],
    },
    {
      group: "Runway-style MCQs",
      items: [
        "Which traversal of a BST gives sorted order? → Inorder.",
        "Average lookup complexity of a hash table? → O(1).",
        "Which data structure is used for BFS? → Queue.",
        "Which normal form removes partial dependency? → Second Normal Form (2NF).",
        "int x = 3; for (int i = 1; i <= 3; i++) x *= i; → prints 18.",
        "for (int i = 1; i <= n; i *= 2) → O(log n).",
      ],
    },
    {
      group: "PM Internship cases",
      items: [
        "Cart abandonment increased — what would you investigate first? (payment failures, delivery charges, login issues, stock/price changes, coupon rejection, page performance)",
        "Design a feature for users ordering groceries for the first time (segment → pain points → onboarding → simplified categories → trust signals → metrics).",
        "Improve delivery speed or return convenience? Clarify segment, objective and data, then compare reach, impact, confidence and effort.",
        "Why did conversion fall despite traffic increasing?",
        "How would you measure the success of a new recommendation system?",
        "Design a product for users with poor internet connectivity.",
      ],
    },
    {
      group: "Data Analyst questions",
      items: [
        "Find customers who placed more than one order in the same week (group by user + week, HAVING COUNT(*) > 1).",
        "How would you treat missing delivery dates? Diagnose why they are missing, distinguish MNAR from random, avoid blind imputation, report data quality separately.",
        "Sales increased but margins declined — which dimensions would you analyse? (category mix, discounts, logistics cost, return rate, seller mix, CAC, product margins)",
        "How would you identify fake reviews?",
        "Delivery delays increased by 15% — how would you investigate?",
        "How would you explain a dashboard to a non-technical stakeholder?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Aggregation & ranking",
      queries: [
        { label: "Second-highest salary", sql: "SELECT MAX(salary)\nFROM employees\nWHERE salary < (\n    SELECT MAX(salary) FROM employees\n);" },
        { label: "Top-selling category", sql: "SELECT category,\n       SUM(quantity) AS units_sold\nFROM orders\nGROUP BY category\nORDER BY units_sold DESC;" },
        { label: "Rank products within categories", sql: "SELECT product_id,\n       category,\n       sales,\n       RANK() OVER (\n           PARTITION BY category\n           ORDER BY sales DESC\n       ) AS category_rank\nFROM product_sales;" },
      ],
    },
    {
      category: "Customer behaviour",
      queries: [
        { label: "Repeat purchasers", sql: "SELECT user_id\nFROM orders\nGROUP BY user_id\nHAVING COUNT(DISTINCT order_id) > 1;" },
        { label: "Multiple orders in the same week", sql: "SELECT user_id,\n       DATE_TRUNC('week', order_time) AS order_week,\n       COUNT(*) AS orders\nFROM orders\nGROUP BY user_id, DATE_TRUNC('week', order_time)\nHAVING COUNT(*) > 1;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "Which normal form removes partial dependency?", a: "Second Normal Form (2NF)." },
    { q: "Difference between RANK and DENSE_RANK?", a: "RANK leaves gaps after ties; DENSE_RANK assigns consecutive ranks." },
    { q: "When does HAVING run compared to WHERE?", a: "WHERE filters rows before grouping; HAVING filters aggregated groups after GROUP BY." },
    { q: "What does a LEFT JOIN return when no match exists?", a: "All left-table rows with NULLs for right-table columns." },
    { q: "How do you detect duplicates in SQL?", a: "GROUP BY the candidate key and filter HAVING COUNT(*) > 1." },
    { q: "What is a CTE useful for?", a: "Naming intermediate result sets to make multi-step analytics queries readable and reusable." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Bundle data with the methods that operate on it and expose only validated behaviour — key for cart, pricing and coupon classes." },
    { term: "Abstraction", detail: "Expose intent (PaymentMethod.pay()) and hide implementation (UPI, card, wallet)." },
    { term: "Polymorphism", detail: "One interface, many implementations — discount strategies, notification channels, delivery modes." },
    { term: "Composition over inheritance", detail: "Prefer 'has-a' for order + pricing + delivery so behaviour can be swapped without deep hierarchies." },
    { term: "SOLID", detail: "Single responsibility, open/closed, Liskov, interface segregation, dependency inversion — asked directly in LLD rounds." },
  ],
  oopSnippets: [
    {
      title: "LRU cache skeleton (hash map + doubly linked list)",
      language: "cpp",
      code: "class LRUCache {\n    int cap;\n    list<pair<int,int>> dq;                       // front = most recent\n    unordered_map<int, list<pair<int,int>>::iterator> mp;\npublic:\n    LRUCache(int capacity) : cap(capacity) {}\n\n    int get(int key) {\n        if (!mp.count(key)) return -1;\n        dq.splice(dq.begin(), dq, mp[key]);\n        return mp[key]->second;\n    }\n\n    void put(int key, int value) {\n        if (mp.count(key)) { dq.erase(mp[key]); }\n        else if ((int)dq.size() == cap) {\n            mp.erase(dq.back().first);\n            dq.pop_back();\n        }\n        dq.push_front({key, value});\n        mp[key] = dq.begin();\n    }\n};" },
    {
      title: "Smallest missing positive integer — O(n) / O(1)",
      language: "cpp",
      code: "int firstMissingPositive(vector<int>& a) {\n    int n = a.size();\n    for (int i = 0; i < n; ++i) {\n        while (a[i] > 0 && a[i] <= n && a[a[i] - 1] != a[i])\n            swap(a[i], a[a[i] - 1]);\n    }\n    for (int i = 0; i < n; ++i)\n        if (a[i] != i + 1) return i + 1;\n    return n + 1;\n}" },
    {
      title: "Category revenue summary (pandas)",
      language: "sql",
      code: "-- pandas equivalent used in Data Analyst rounds\n-- sales_by_category = (\n--     df.groupby(\"category\", as_index=False)[\"sales\"]\n--       .sum()\n--       .sort_values(\"sales\", ascending=False)\n-- )\nSELECT category, SUM(sales) AS sales\nFROM orders\nGROUP BY category\nORDER BY sales DESC;" },
  ],
  osBasics: [
    { title: "Concepts asked in SDE interviews", points: ["Process vs thread", "Context switching", "Deadlock conditions and prevention", "Mutex vs semaphore", "Paging & virtual memory", "Producer–consumer problem"] },
    { title: "Systems knowledge for design rounds", points: ["Caching layers and eviction policies", "Idempotency for payment retries", "Rate limiting", "Consistency vs availability trade-offs", "Database indexing basics"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "Arrays, strings & complexity", daily: ["6–8 array/string problems", "Revise complexity analysis", "1 timed 45-min set"], goal: "Fluent with hashing, sorting-based optimisation and complexity reasoning." },
    { week: "Week 2", title: "Two pointers, sliding window, prefix sums, binary search", daily: ["6 pattern problems", "1 binary-search-on-answer problem"], goal: "Recognise window/prefix patterns from problem wording alone." },
    { week: "Week 3", title: "Linked lists, stacks, queues & heaps", daily: ["5 problems", "1 design problem (LRU / min stack)"], goal: "Write pointer-heavy code without bugs on the first attempt." },
    { week: "Week 4", title: "Trees, BSTs, recursion & backtracking", daily: ["5 tree problems", "1 backtracking problem"], goal: "Cover traversals, LCA, views, serialize/deserialize." },
    { week: "Week 5", title: "Graphs, BFS/DFS, topological sort & DSU", daily: ["5 graph problems", "Revise Dijkstra & MST"], goal: "Model any real-world problem as a graph quickly." },
    { week: "Week 6", title: "Dynamic programming & greedy", daily: ["5 DP problems", "1 greedy proof exercise"], goal: "Solve knapsack, LIS, LCS, edit distance and stock DP from scratch." },
    { week: "Week 7", title: "Tries, range queries, LLD & system-design basics", daily: ["3 advanced problems", "1 LLD design write-up"], goal: "Be able to design a small module end-to-end with classes and APIs." },
    { week: "Week 8", title: "Timed contests, mocks & project revision", daily: ["1 timed 90-min contest", "1 mock interview", "Project deep-dive prep"], goal: "Simulate the real assessment and polish project storytelling." },
  ],
  examDayStrategy: [
    { section: "Coding assessment (90–120 min)", target: "Read all problems first, solve the easiest fully, then attack partial scoring on the hardest." },
    { section: "Hidden test cases", target: "Handle empty input, single element, duplicates, negatives and overflow before submitting." },
    { section: "Technical interview", target: "Clarify constraints → brute force → optimise → complexity → dry run → edge cases → clean code." },
    { section: "PM case", target: "Clarify user & objective, segment, prioritise one pain point, propose MVP, define metrics, close with risks." },
    { section: "Data Analyst round", target: "Clarify the metric definition, check data quality, state approach, validate, convert insight into a recommendation." },
  ],
  codingTimeSplit: [
    "Problem 1 (easiest): 20–25 min — aim for full score",
    "Problem 2 (medium): 30–35 min — optimise only after a working solution",
    "Problem 3 (hard): 30–40 min — get partial credit with a brute force if needed",
    "Last 10 min: re-run edge cases and resubmit",
  ],
  interviewProcess: [
    { title: "SDE-1 / GRiD", points: ["Online coding assessment", "Technical interview 1 — DSA, projects, internships", "Technical interview 2 — advanced DSA, optimisation, CS fundamentals", "Hiring manager — behavioural, ownership, product thinking", "HR / final discussion — role fit, location, joining"] },
    { title: "Runway", points: ["Online MCQ quiz (~30 questions: coding, DSA, OOP, OS)", "Technical interview 1 — ~2 DSA problems", "Technical interview 2 — ~2 DSA problems", "Program or internship offer"] },
    { title: "PM Internship", points: ["Application & resume screening", "Aptitude / case assessment", "Product case or written response", "Product interview — users, metrics, trade-offs", "Hiring manager / HR"] },
    { title: "Data Analyst", points: ["Online assessment — aptitude, SQL, data interpretation", "Technical interview — SQL, Python, statistics", "Business case interview — e-commerce metrics", "HR / manager discussion"] },
  ],
  mocks: [
    { title: "Mock 1 — SDE-1 assessment simulation", details: ["3 problems in 90 minutes", "1 easy, 1 medium, 1 hard", "No editorial until submission", "Review complexity after each problem"] },
    { title: "Mock 2 — Runway quiz", details: ["30 MCQs in 30 minutes", "Coding output, DSA, OOP and OS mix", "Target 80%+ accuracy"] },
    { title: "Mock 3 — PM case", details: ["45-minute product case", "Written proposal in 20 minutes", "Metric definition and MVP scoping"] },
    { title: "Mock 4 — Data Analyst", details: ["6 SQL queries in 45 minutes", "1 pandas cleaning task", "1 e-commerce case with recommendation"] },
  ],
  finalChecklist: [
    "Can solve smallest-missing-positive and LRU cache from memory",
    "Comfortable with Dijkstra, topological sort and DSU implementations",
    "Know the complexity target table for each problem type",
    "Have 2 projects ready with architecture, trade-offs and hardest bug",
    "Practised 3 full-length timed coding assessments",
    "PM: RICE prioritisation and 15 e-commerce metrics memorised",
    "Data Analyst: window functions, cohort and funnel queries written from scratch",
    "Prepared behavioural stories for ownership, conflict and failure",
  ],
  faqs: [
    { q: "Is there one common Flipkart fresher exam?", a: "No. GRiD/SDE-1, Runway, PM Internship and Data Analyst are separate role-specific programs with different assessment formats, so prepare for the one you are applying to." },
    { q: "How hard is the SDE-1 online assessment?", a: "Reports describe two or three medium-to-hard DSA problems in 90–120 minutes with hidden test cases and partial scoring — some slots use three problems in 90 minutes." },
    { q: "What does the Runway quiz test?", a: "Roughly 30 easy-to-medium MCQs on coding, DSA, OOP and operating systems, followed by two DSA-focused technical interviews." },
    { q: "How much DSA do PM and Data Analyst roles need?", a: "Far less. Replace advanced DSA practice with product cases, SQL, Python/pandas, statistics and e-commerce metrics." },
    { q: "How is Flipkart different from IT-services mass hiring?", a: "It is substantially more DSA-heavy: expect medium-to-hard coding problems and multiple technical interviews instead of a single aptitude-led test." },
  ],
};
