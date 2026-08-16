import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * CRED (SDE-1, Growth, Data) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/cred-prep
 */
export const credPrep: ExamPrepCompany = {
  slug: "cred-prep",
  name: "CRED",
  domain: "cred.club",
  brandColor: "#0A0A0A",
  category: "Indian Unicorn",
  role: "SDE-1, Growth, Data",
  examMode: "Take-home assignment, live coding, or 90-min online assessment (OA) with 2–3 medium-hard problems",
  totalSummary: "SDE-1: DSA, machine coding (LLD), fintech system design. Growth: SQL, metrics, product case. Data: SQL, stats, Python, analytics case.",
  seoTitle: "CRED SDE-1, Growth & Data Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete CRED 2026 prep: SDE-1 DSA and machine coding patterns, Growth analytics and funnel frameworks, Data Science SQL and risk metrics — includes 8-week roadmap and previous-year-style questions.",
  h1: "CRED SDE-1, Growth & Data — Hiring Process, Syllabus & 8-Week Prep Plan 2026",
  intro:
    "CRED hires for SDE-1, Growth, and Data tracks through a selective process emphasizing practical engineering, product judgment, and business analytics. SDE-1 focuses on clean code (SOLID) and fintech systems. Growth roles focus on experiment design and the AARRR funnel. Data roles prioritize SQL, risk analysis, and customer behavior.",
  examStructure: [
    { name: "SDE-1 · OA / Take-home", questions: "2–3 problems", time: "90 min / 48 hr", type: "DSA / Engineering Quality", difficulty: "Medium–Hard" },
    { name: "SDE-1 · DSA & Puzzles", questions: "1–2 problems", time: "60–90 min", type: "Algorithms & Logic", difficulty: "Medium–Hard" },
    { name: "SDE-1 · Machine Coding", questions: "1 system", time: "90–120 min", type: "LLD & SOLID implementation", difficulty: "Hard" },
    { name: "SDE-1 · System Design", questions: "1 scenario", time: "45–90 min", type: "Fintech reliability & scalability", difficulty: "Hard" },
    { name: "Growth · Data Assessment", questions: "Mixed", time: "60–90 min", type: "SQL, Quant & Data Interpretation", difficulty: "Medium" },
    { name: "Growth · Case Interview", questions: "1–2 cases", time: "45–60 min", type: "Funnel & Experiment design", difficulty: "Medium–Hard" },
    { name: "Data · Online Test", questions: "Mixed", time: "Timed", type: "SQL, Stats, Python & Aptitude", difficulty: "Medium" },
    { name: "Data · Analytics Case", questions: "1 case", time: "60 min", type: "User behavior, Payment risk & Fraud", difficulty: "Medium–Hard" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 — Technical Core",
      groups: [
        { title: "DSA Advanced", items: ["Prefix sums", "Difference arrays", "Sliding window", "Hashing", "Coordinate compression", "Cycle decomposition", "Bipartite graphs", "Topological sort", "Dijkstra", "0–1 BFS", "Digit DP basics", "Segment trees basics"] },
        { title: "Machine Coding (LLD)", items: ["Contact management system", "Wallet ledger", "Coupon engine", "Rate limiter", "LRU cache", "Expense-sharing system", "In-memory data structures", "SOLID principles", "Unit testing", "Custom exceptions"] },
        { title: "Fintech System Design", items: ["Idempotent payment API", "Append-only ledger", "Transaction state machines", "Wallet & Transaction history", "Reconciliation services", "Fraud-rule engines", "Webhook reliability", "Retry with backoff"] },
      ],
    },
    {
      section: "2. Growth — Metrics & Funnels",
      groups: [
        { title: "Growth Funnel (AARRR)", items: ["Acquisition (App install)", "Activation (Eligibility/Membership)", "Engagement (Bill payments)", "Retention (Repeat payments)", "Monetisation (Lending/Rewards)", "Referral conversion"] },
        { title: "Metrics & Analytics", items: ["DAU / MAU", "Churn rate", "Customer Lifetime Value (LTV)", "Cost per Acquisition (CAC)", "Campaign ROI", "Average Revenue Per User (ARPU)", "Incremental revenue", "Incentive abuse monitoring"] },
        { title: "Experimentation", items: ["A/B Testing", "Control vs Treatment", "p-values & Statistical significance", "Type I & Type II errors", "Guardrail metrics", "Sample size calculation", "Novelty & Network effects"] },
      ],
    },
    {
      section: "3. Data — SQL, Python & Stats",
      groups: [
        { title: "SQL for Analytics", items: ["Window functions (RANK, LEAD, LAG)", "CTEs & Subqueries", "Cohort analysis", "Funnel queries", "Retention logic", "Gaps and islands", "Duplicate detection", "Conditional aggregation"] },
        { title: "Python & Statistics", items: ["Pandas pivot_table & groupby", "Missing value handling", "Mean/Median/Mode", "Variance & Std Dev", "Confidence intervals", "Hypothesis testing", "Correlation vs Causation", "Imbalanced classification (Fraud)"] },
        { title: "Risk & Fraud", items: ["Transaction velocity", "Device/IP signals", "Account age analysis", "Merchant risk", "Model drift", "Explainability", "False positive cost"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Idempotency in Payments", detail: "Ensuring a payment request applied twice doesn't double-charge; critical for fintech design." },
    { topic: "Machine Coding (SOLID)", detail: "Implementing systems like a Wallet or Contact Manager with clean, extensible OOP principles." },
    { topic: "A/B Testing Frameworks", detail: "Defining primary vs guardrail metrics and identifying statistical significance in growth experiments." },
    { topic: "Cohort Analysis (SQL)", detail: "Writing queries to track user retention and repeat bill payment behavior over months." },
    { topic: "Sliding Window Maximum", detail: "A frequent DSA problem involving monotonic queues or priority queues." },
    { topic: "Risk & Fraud Detection", detail: "Analyzing device signals and velocity patterns to detect reward or incentive abuse." },
  ],
  resources: [
    {
      group: "DSA & LLD",
      links: [
        { label: "LeetCode — CRED tagged", url: "https://leetcode.com/company/cred/" },
        { label: "Refactoring.Guru — SOLID Principles", url: "https://refactoring.guru/design-patterns/solid" },
        { label: "CodeStudio LLD Course", url: "/vault/course/lld" },
      ],
    },
    {
      group: "Fintech & Systems",
      links: [
        { label: "Stripe Engineering Blog (Payments)", url: "https://stripe.com/blog/engineering" },
        { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
      ],
    },
    {
      group: "Growth & Data",
      links: [
        { label: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
        { label: "Reforge Growth Series", url: "https://www.reforge.com/growth-series" },
        { label: "Pandas Documentation", url: "https://pandas.pydata.org/docs/" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Minimum window substring", "Maximum subarray sum (Kadane)", "Product of array except self", "Smallest missing positive integer", "Group anagrams", "Subarray sum equals K", "Merge intervals", "Minimum swaps to sort", "Longest consecutive sequence"] },
    { group: "Linked Lists & Stacks", items: ["Reverse in groups of k", "Detect cycle & entry node", "Merge sorted lists", "Clone list with random pointers", "Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding window maximum", "Queue using stacks"] },
    { group: "Trees & Graphs", items: ["Lowest common ancestor", "Validate BST", "Serialize & deserialize tree", "Root-to-leaf paths", "Number of islands", "Dijkstra's shortest path", "Cycle detection (Directed/Undirected)", "Bipartite graph check", "Topological sorting", "DSU implementations"] },
    { group: "DP & Heaps", items: ["House robber", "Coin change", "Longest increasing subsequence", "Edit distance", "Partition DP", "Top K elements", "Merge K sorted lists"] },
  ],
  sampleQuestions: [
    {
      group: "SDE-1 (Machine Coding & DSA)",
      items: [
        "Design a Contact Management System with search, group, and duplicate detection features.",
        "Design an idempotent payment API handling retries and duplicate callbacks.",
        "Implement a rate limiter using Token Bucket or Sliding Window.",
        "Design a cashback/rewards engine with eligibility rules and ledger reversals.",
        "Implement an LRU cache using a Hash map and Doubly Linked List.",
        "Find the minimum swaps to sort an array using cycle decomposition.",
      ],
    },
    {
      group: "Growth Case Studies",
      items: [
        "First bill payment conversion fell by 15%. How would you investigate? (Onboarding, eligibility, UI, segment analysis)",
        "Referral sign-ups increased but retained users declined. Why? (Incentive abuse, low-quality acquisition)",
        "How would you measure the incremental impact of a new cashback campaign?",
        "Should CRED prioritize acquisition or retention for the next quarter? Justify with metrics.",
      ],
    },
    {
      group: "Data & SQL Challenges",
      items: [
        "Write a SQL query to find users who made payments in three consecutive months.",
        "How would you investigate a sudden increase in payment failures? (Error codes, bank-wise split, app version)",
        "How do you handle missing financial records without silently imputing values?",
        "Identify users with reward abuse patterns (Multiple devices, high velocity, shared bank accounts).",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Customer Behavior",
      queries: [
        { label: "Repeat bill payments", sql: "SELECT user_id\nFROM bill_payments\nWHERE status = 'SUCCESS'\nGROUP BY user_id\nHAVING COUNT(DISTINCT payment_id) > 1;" },
        { label: "Monthly retention cohort", sql: "WITH first_payment AS (\n    SELECT user_id, DATE_TRUNC('month', MIN(payment_time)) AS cohort_month\n    FROM bill_payments WHERE status = 'SUCCESS' GROUP BY user_id\n),\nactivity AS (\n    SELECT DISTINCT user_id, DATE_TRUNC('month', payment_time) AS activity_month\n    FROM bill_payments WHERE status = 'SUCCESS'\n)\nSELECT f.cohort_month, a.activity_month, COUNT(DISTINCT a.user_id) AS active_users\nFROM first_payment f JOIN activity a ON f.user_id = a.user_id\nGROUP BY 1, 2;" },
      ],
    },
    {
      category: "Fraud Detection",
      queries: [
        { label: "Reward abuse detection", sql: "SELECT user_id, COUNT(*) AS reward_count,\n       COUNT(DISTINCT device_id) AS devices_used,\n       COUNT(DISTINCT bank_account_id) AS bank_accounts_used\nFROM rewards\nGROUP BY user_id\nHAVING COUNT(*) > 10 OR COUNT(DISTINCT device_id) > 3;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is an Idempotency Key?", a: "A unique value sent by the client to the server to ensure that the same operation is not performed more than once." },
    { q: "How do you handle 'Gaps and Islands' in SQL?", a: "Using window functions like ROW_NUMBER() minus a sequence to group consecutive records." },
    { q: "Why use an append-only ledger for payments?", a: "For auditability, immutability, and ensuring a clear transaction history without modifying existing records." },
    { q: "What is the cost of a False Positive in fraud detection?", a: "A legitimate customer being blocked, leading to poor user experience and lost revenue." },
  ],
  oopConcepts: [
    { term: "SOLID Principles", detail: "The foundation of CRED's machine coding round: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion." },
    { term: "Transaction State Machine", detail: "Modeling payment statuses (PENDING, SUCCESS, FAILED, REFUNDED) to ensure safe state transitions." },
    { term: "In-memory Indexing", detail: "Using appropriate data structures (HashMaps, Tries, Trees) to optimize search in LLD rounds." },
    { term: "Composition over Inheritance", detail: "Preferring building complex objects by combining simpler ones to increase flexibility." },
  ],
  oopSnippets: [
    {
      title: "Python/Pandas: Monthly Aggregation",
      language: "java",
      code: "# Equivalent logic in Python/Pandas\n# monthly = payments.assign(\n#     month=payments['payment_time'].dt.to_period('M')\n# ).groupby('month').agg({\n#     'user_id': 'nunique',\n#     'amount': 'sum'\n# })"
    },
    {
      title: "Idempotent API Logic (Skeleton)",
      language: "java",
      code: "public Response processPayment(Request req) {\n    String key = req.getIdempotencyKey();\n    if (ledger.exists(key)) return ledger.get(key);\n    \n    Transaction t = ledger.create(req);\n    Result res = gateway.charge(t);\n    ledger.update(t, res);\n    return res;\n}"
    }
  ],
  osBasics: [
    { title: "Atomicity & Concurrency", points: ["Handling race conditions in wallet balances", "Database locking strategies (Pessimistic vs Optimistic)", "Distributed transactions across services", "Ensuring consistency in high-concurrency fintech apps"] },
    { title: "Reliability & Performance", points: ["Rate limiting strategies", "Caching for high-read transaction history", "Background job processing for notifications", "Audit logging for every API state change"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "SDE: Arrays & Hashing | Growth: Metrics | Data: SQL Basics", daily: ["10 SQL basics", "5 Array problems", "Growth funnel mapping"], goal: "Establish core fundamentals for your track." },
    { week: "Week 2", title: "SDE: Sliding Window | Growth: Acquisition | Data: Joins", daily: ["Sliding window problems", "CAC/LTV analysis", "Complex Joins"], goal: "Master data retrieval and sequence logic." },
    { week: "Week 3", title: "SDE: LL & Stacks | Growth: Retention | Data: Window Func", daily: ["Reverse group K", "Retention cohort analysis", "Rank/Lead/Lag queries"], goal: "Understand temporal data and linear structures." },
    { week: "Week 4", title: "SDE: Trees & Graphs | Growth: Experiments | Data: Python", daily: ["Dijkstra's & BFS", "A/B test design", "Pandas groupby/merge"], goal: "Learn complex relationships and data manipulation." },
    { week: "Week 5", title: "SDE: DP | Growth: Rewards Case | Data: Stats", daily: ["LIS/LCS problems", "Cashback ROI case", "Hypothesis testing"], goal: "Optimize algorithms and business logic." },
    { week: "Week 6", title: "SDE: Machine Coding | Growth: Funnels | Data: Fraud", daily: ["LLD: Contact Manager", "Funnel drop analysis", "Risk modeling"], goal: "Apply skills to end-to-end scenarios." },
    { week: "Week 7", title: "SDE: Fintech Design | Growth: Mock Cases | Data: Mocks", daily: ["Payment gateway design", "Mock interviews", "Case study practice"], goal: "Synthesize knowledge for high-level rounds." },
    { week: "Week 8", title: "Final Review & Mocks", daily: ["Timed OAs", "Resume pitching", "Data storytelling"], goal: "Achieve interview readiness." },
  ],
  examDayStrategy: [
    { section: "Machine Coding", target: "Prioritize working code and SOLID principles over extra features." },
    { section: "DSA Round", target: "Think out loud, discuss complexity, and handle edge cases (nulls, empty inputs)." },
    { section: "Growth Case", target: "Structured thinking: Objective -> Funnel -> Hypotheses -> Experiment -> Metrics." },
    { section: "Data/SQL", target: "Verify join logic and null handling; explain the business impact of your data findings." },
  ],
  codingTimeSplit: ["Requirement clarification: 10 min", "Design & Interfaces: 20 min", "Core Implementation: 60 min", "Validation & Testing: 20 min", "Discussion & Extensibility: 10 min"],
  interviewProcess: [
    { title: "Selective Screening", points: ["Rigorous resume/profile screening", "High focus on project depth and engineering quality", "Recruiter screen for motivation and culture fit"] },
    { title: "Technical Evaluation", points: ["Take-home assignment or OA", "Live DSA and machine coding rounds", "Deep dive into core technology stack"] },
    { title: "Product & Culture", points: ["Product judgment and user empathy discussions", "Bar-raiser or managerial round for ownership", "Culture-fit interview (CRED values)"] },
  ],
  mocks: [
    { title: "SDE-1 Mock", details: ["90-min Machine Coding: Wallet System", "45-min DSA: Graphs & DP", "60-min System Design: Payment Gateway"] },
    { title: "Growth/Data Mock", details: ["60-min SQL & Case: User Retention Drop", "45-min Stats & A/B Testing", "45-min Product Thinking: Rewards Engine"] },
  ],
  finalChecklist: ["Mastered SOLID principles?", "Can write a Monthly Retention SQL query?", "Understood Idempotency in fintech?", "Practiced Sliding Window problems?", "Defined AARRR funnel for CRED?", "Reviewed Risk/Fraud analytics basics?"],
  faqs: [
    { q: "Does CRED focus on Competitive Programming?", a: "Partially; they value DSA but prioritize engineering quality (clean code, SOLID) and system design more than pure speed." },
    { q: "What language is preferred for Machine Coding?", a: "Java is common, but you can use Python or C++ as long as you follow clean OOP practices." },
    { q: "How important is the product case for non-tech roles?", a: "Crucial. You must understand CRED's specific business (credit cards, rewards, payments) and offer data-backed solutions." },
  ],
};
