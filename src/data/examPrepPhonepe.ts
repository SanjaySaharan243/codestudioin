import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * PhonePe (SDE-1, Product Analyst, Data Science) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/phonepe-prep
 */
export const phonepePrep: ExamPrepCompany = {
  slug: "phonepe-prep",
  name: "PhonePe",
  domain: "phonepe.com",
  brandColor: "#5F259F",
  category: "Indian Unicorn",
  role: "SDE-1, Product Analyst, Data Science",
  examMode: "Online assessment (DSA/SQL/Stats) + machine coding + technical/design interviews",
  totalSummary: "SDE-1: focus on DSA, machine coding, and payment-system reliability. Product Analyst: focus on SQL, funnels, and experimentation. Data Science: focus on statistics, ML production, and fraud risk.",
  seoTitle: "PhonePe SDE-1, Product Analyst & Data Science Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete PhonePe 2026 prep: SDE-1 machine coding and payment design, Product Analyst SQL and case studies, Data Science ML and fraud detection — syllabus, questions and 8-week plan.",
  h1: "PhonePe SDE-1, Product Analyst & Data Science — Hiring Structure, Syllabus & 8-Week Prep Plan 2026",
  intro:
    "PhonePe is a premier Indian fintech unicorn with a high bar for engineering and analytics. The SDE-1 track emphasizes machine coding and reliable, scalable payment systems. The Product Analyst track focuses on SQL, experimentation, and business metrics, while Data Science centers on ML production, fraud detection, and statistics. This guide provides a role-specific breakdown of the syllabus, interview process, and practice questions.",
  examStructure: [
    { name: "SDE-1 · Online assessment", questions: "2–3 problems", time: "60–90 min", type: "DSA + SQL", difficulty: "Medium–Hard" },
    { name: "SDE-1 · Machine coding", questions: "1 live task", time: "60–90 min", type: "Modular, testable code implementation", difficulty: "Hard" },
    { name: "Product Analyst · Assessment", questions: "Mixed", time: "Timed", type: "SQL, aptitude, data interpretation", difficulty: "Medium" },
    { name: "Data Science · Assessment", questions: "Mixed", time: "Timed", type: "Coding, SQL, statistics", difficulty: "Medium–Hard" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 — DSA & Machine Coding",
      groups: [
        { title: "Core DSA", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimization", "Coordinate compression", "Subarrays & subsequences", "Trie", "Segment Trees", "Multi-source BFS", "Strongly connected components"] },
        { title: "Machine Coding Tasks", items: ["Rate limiter", "Inventory service", "Wallet ledger", "Notification engine", "Payment retry system", "Order or transaction service", "LRU cache", "Job scheduler"] },
        { title: "System Design (LLD/HLD)", items: ["UPI payment flow", "Transaction state machine", "Idempotency", "Double-entry accounting", "Atomic updates", "Eventual consistency", "Reconciliation", "Audit trails", "Encryption & Auth"] },
      ],
    },
    {
      section: "2. Product Analyst — SQL & Metrics",
      groups: [
        { title: "SQL Proficiency", items: ["Joins & Aggregations", "Window functions (Rank, Lead, Lag)", "CTEs", "Date-time manipulation", "Conditional aggregation", "Cohort analysis", "Funnel analysis", "Retention queries", "Query optimization"] },
        { title: "Product Metrics", items: ["MAU/DAU", "Activation rate", "Transaction success rate", "Average transaction value", "Take rate", "Churn & Retention", "CAC & LTV", "Fraud & Refund rates", "Support contact rate"] },
        { title: "Experimentation", items: ["A/B testing design", "Sample size determination", "P-values & Significance", "Guardrail metrics", "Selection bias", "Counter-metrics"] },
      ],
    },
    {
      section: "3. Data Science — Stats & ML",
      groups: [
        { title: "Statistics & Probability", items: ["Bayes’ theorem", "Random variables", "Hypothesis testing", "Confidence intervals", "Central limit theorem", "Correlation vs Causation", "Bootstrap", "Bias-Variance tradeoff"] },
        { title: "Machine Learning", items: ["Linear & Logistic regression", "Decision trees & Random forests", "Gradient boosting (XGBoost)", "Clustering & PCA", "Class imbalance handling", "Regularization", "Cross-validation", "Model calibration"] },
        { title: "ML Systems & Production", items: ["Feature stores", "Feature engineering (Velocity, Graph)", "Online inference", "Model monitoring & drift", "Delayed fraud labels", "Model explainability", "Manual review queues"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Idempotent payment design", detail: "Ensuring a request applied twice does not double-charge; core to SDE rounds." },
    { topic: "Transaction success rate analysis", detail: "Segmenting drops by bank, method, device, or geography to find root causes." },
    { topic: "Fraud detection metrics", detail: "Why accuracy fails (imbalance) and focusing on Precision, Recall, and PR-AUC." },
    { topic: "Wallet ledger (Double-entry)", detail: "Maintaining append-only events rather than just a balance field for auditability." },
    { topic: "Shortest path in networks", detail: "BFS/Dijkstra applied to settlement or payment graphs." },
    { topic: "A/B testing pitfalls", detail: "Understanding p-hacking, selection bias, and choosing the right success metrics." },
  ],
  resources: [
    {
      group: "Coding & Design",
      links: [
        { label: "LeetCode — PhonePe Tagged", url: "https://leetcode.com/company/phonepe/" },
        { label: "High Scalability — Payment Systems", url: "http://highscalability.com/" },
        { label: "CodeStudio Machine Coding Track", url: "/vault/course/machine-coding" },
      ],
    },
    {
      group: "Analytics & SQL",
      links: [
        { label: "SQL for Product Analytics", url: "https://mode.com/sql-tutorial/" },
        { label: "Trustworthy Online Experiments (Kohavi)", url: "https://experimentguide.com/" },
        { label: "StrataScratch SQL Practice", url: "https://www.stratascratch.com/" },
      ],
    },
    {
      group: "Data Science & ML",
      links: [
        { label: "Applied ML at PhonePe", url: "https://blog.phonepe.com/" },
        { label: "Kaggle — Fraud Detection Datasets", url: "https://www.kaggle.com/c/ieee-fraud-detection" },
        { label: "Machine Learning Engineering (Burkov)", url: "http://www.mlebook.com/" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Minimum window substring", "Maximum subarray sum", "Product of array except self", "Smallest missing positive integer", "Group anagrams", "Subarray sum K", "Merge intervals", "Longest consecutive sequence"] },
    { group: "Lists & Stacks", items: ["Reverse in groups of k", "Find cycle-entry node", "Clone random-pointer list", "Largest rectangle in histogram", "Sliding-window maximum", "Min stack", "Next greater element"] },
    { group: "Trees & Graphs", items: ["Serialize & deserialize tree", "Lowest common ancestor", "Validate BST", "Root-to-leaf sums", "Number of islands", "Shortest path (Dijkstra)", "Strongly connected components", "Topological sort"] },
    { group: "DP & Heaps", items: ["House robber", "Coin change", "0/1 knapsack", "Edit distance", "Stock buy-sell", "Bitmask DP basics", "Top K items (Heap)", "LRU Cache implementation"] },
  ],
  sampleQuestions: [
    {
      group: "SDE-1 Design & Logic",
      items: [
        "Design an idempotent payment API.",
        "Implement a rate limiter (Token Bucket or Leaky Bucket).",
        "Design a wallet ledger using double-entry principles.",
        "Design a notification system with retries and deduplication.",
        "Find the shortest path in a settlement graph.",
        "Implement an O(1) LRU Cache.",
      ],
    },
    {
      group: "Product Analyst Cases",
      items: [
        "UPI success rate dropped by 5%. How would you investigate?",
        "New-user activation declined after a product change. What do you check?",
        "How would you measure the effectiveness of a cashback program?",
        "How would you detect users abusing referral bonuses?",
        "What metrics would you track for a new 'Wallet-to-Bank' feature?",
        "How do you handle missing labels in transaction data?",
      ],
    },
    {
      group: "Data Science & Stats",
      items: [
        "How would you handle highly imbalanced data (0.1% fraud)?",
        "Explain Bayes' Theorem in the context of fraud detection.",
        "How do you choose a threshold for a fraud model given false-positive costs?",
        "What is model drift and how do you monitor it?",
        "How do you prevent data leakage in time-series transaction models?",
        "Explain the difference between L1 and L2 regularization.",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Growth & Retention",
      queries: [
        { label: "Monthly cohort retention", sql: "WITH first_month AS (\n  SELECT user_id, DATE_TRUNC('month', MIN(transaction_time)) AS cohort_month\n  FROM transactions WHERE status = 'SUCCESS'\n  GROUP BY user_id\n),\nactivity AS (\n  SELECT DISTINCT user_id, DATE_TRUNC('month', transaction_time) AS activity_month\n  FROM transactions WHERE status = 'SUCCESS'\n)\nSELECT f.cohort_month, a.activity_month, COUNT(DISTINCT a.user_id) AS active_users\nFROM first_month f JOIN activity a ON f.user_id = a.user_id\nGROUP BY 1, 2;" },
        { label: "Repeat users check", sql: "SELECT user_id\nFROM transactions\nWHERE status = 'SUCCESS'\nGROUP BY user_id\nHAVING COUNT(DISTINCT transaction_id) > 1;" },
      ],
    },
    {
      category: "Performance Metrics",
      queries: [
        { label: "Daily success rate", sql: "SELECT DATE(transaction_time) AS txn_date,\n  100.0 * SUM(CASE WHEN status = 'SUCCESS' THEN 1 ELSE 0 END) / COUNT(*) AS success_rate\nFROM transactions\nGROUP BY 1 ORDER BY 1;" },
        { label: "First successful transaction", sql: "SELECT user_id, MIN(transaction_time) AS first_success_time\nFROM transactions\nWHERE status = 'SUCCESS'\nGROUP BY user_id;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is the importance of 'idempotency' in payments?", a: "It ensures that if an API request is retried (e.g., due to network timeout), the transaction is only processed once, preventing duplicate charges." },
    { q: "Why use a ledger instead of a simple balance column?", a: "A ledger provides a full audit trail of every credit and debit, allowing for reconciliation and verification of the current balance at any point in time." },
    { q: "How do you handle 'Race Conditions' in a wallet system?", a: "Using database transactions with appropriate isolation levels (like Serializable) or row-level locks (SELECT FOR UPDATE) to ensure balance updates are atomic." },
    { q: "What is a 'Dirty Read'?", a: "When a transaction reads data that has been modified by another transaction but not yet committed; dangerous in financial systems." },
  ],
  oopConcepts: [
    { term: "Interface-first design", detail: "Crucial for machine coding; defining clean interfaces for Services and Repositories before implementation." },
    { term: "State Machine Pattern", detail: "Used to manage complex transaction lifecycles (INITIATED -> PENDING -> SUCCESS/FAILED)." },
    { term: "Strategy Pattern", detail: "Useful for handling different payment methods (UPI, Card, Wallet) with a unified interface." },
    { term: "SOLID Principles", detail: "PhonePe evaluates machine coding heavily on Single Responsibility and Open-Closed principles." },
  ],
  oopSnippets: [
    {
      title: "Transaction State Machine (Conceptual Java)",
      language: "java",
      code: "public enum TransactionStatus {\n    INITIATED, PENDING, SUCCESS, FAILED, REFUNDED\n}\n\npublic class Transaction {\n    private String id;\n    private TransactionStatus status;\n    private String idempotencyKey;\n\n    public void updateStatus(TransactionStatus newStatus) {\n        // Validate state transition logic\n        if (isValidTransition(this.status, newStatus)) {\n            this.status = newStatus;\n        }\n    }\n}"
    },
    {
      title: "Rate Limiter Interface",
      language: "java",
      code: "public interface RateLimiter {\n    /**\n     * @return true if the request is allowed, false otherwise\n     */\n    boolean allowRequest(String clientId);\n}"
    },
    {
      title: "Funnel Conversion SQL",
      language: "sql",
      code: "SELECT \n    stage, \n    COUNT(DISTINCT user_id) AS users,\n    LAG(COUNT(DISTINCT user_id)) OVER (ORDER BY stage_order) AS prev_stage_users\nFROM funnel_events\nGROUP BY stage, stage_order;"
    }
  ],
  osBasics: [
    { title: "Reliability & Concurrency", points: ["Thread-safe balance updates", "Distributed locking for multi-node systems", "Atomic operations vs eventual consistency", "Optimistic vs Pessimistic locking in DBs", "Handling network timeouts and retries"] },
    { title: "ML Production (for Data Science)", points: ["Serving latency (online inference)", "Batch vs Real-time feature generation", "Feature store consistency", "Model versioning and rollbacks", "Logging model inputs for offline debugging"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "Track Foundations", daily: ["SDE: Arrays & Strings | PA: SQL Basics | DS: Stats"], goal: "Establish core language/tooling proficiency." },
    { week: "Week 2", title: "Intermediate Algorithms & Data", daily: ["SDE: Linked Lists & Stacks | PA: Aggregations | DS: Regression"], goal: "Master common coding patterns and basic modeling." },
    { week: "Week 3", title: "Advanced Logic & Window Functions", daily: ["SDE: Trees & Graphs | PA: Window Functions | DS: Feature Eng"], goal: "Handle complex data relationships." },
    { week: "Week 4", title: "Machine Coding & Imbalance", daily: ["SDE: LLD Basics | PA: Python/Pandas | DS: Imbalance handling"], goal: "Implement small systems and handle real-world data issues." },
    { week: "Week 5", title: "System Design & Experiments", daily: ["SDE: HLD & DP | PA: Metrics | DS: A/B Testing"], goal: "Design for scale and scientific measurement." },
    { week: "Week 6", title: "Fintech Specialization", daily: ["SDE: Payment flow design | PA: Case studies | DS: Fraud cases"], goal: "Understand domain-specific challenges." },
    { week: "Week 7", title: "Mocks & Refinement", daily: ["Live machine coding practice | SQL speed tests | ML system design"], goal: "Build interview confidence." },
    { week: "Week 8", title: "Final Sprints", daily: ["Timed OAs | Technical & Behavioral mocks | Revision"], goal: "Ensure readiness for the actual assessment." },
  ],
  examDayStrategy: [
    { section: "Machine Coding", target: "Spend first 10 mins on design/interfaces; ensure code is runnable and testable." },
    { section: "SQL Assessment", target: "Read schema carefully; handle NULLs and duplicate records explicitly." },
    { section: "DSA Round", target: "Start with brute force, then optimize; discuss time/space complexity clearly." },
    { section: "Product Case", target: "Ask clarifying questions about the goal before proposing metrics." },
  ],
  codingTimeSplit: ["15% Design & Clarification", "60% Implementation (Happy Path + Validation)", "15% Testing & Edge Cases", "10% Complexity Analysis & Scaling Discussion"],
  interviewProcess: [
    { title: "SDE-1 Track", points: ["OA (DSA + SQL)", "Machine Coding (60-90 min)", "DSA Interview (Problem solving)", "LLD/System Design (Payment focus)", "Hiring Manager (Fit & Ownership)"] },
    { title: "Product Analyst Track", points: ["Assessment (Aptitude + SQL)", "SQL/Data Interview", "Product Case Study", "Analytical/Business Round", "HR Round"] },
    { title: "Data Science Track", points: ["Resume Screen", "Technical Assessment (SQL + Coding)", "ML Technical Round", "Business Case (Fraud/Risk)", "ML System Round", "Managerial Round"] },
  ],
  mocks: [
    { title: "SDE Machine Coding Mock", details: ["Build a simple Rate Limiter in 90 mins.", "Requirements: Support different strategies, handle multiple clients, thread-safe implementation."] },
    { title: "Analyst Case Mock", details: ["Analyze a 5% drop in transaction success rate.", "Identify 3 primary dimensions for segmentation.", "Propose a fix and a measurement plan."] },
  ],
  finalChecklist: [
    "I understand the double-entry accounting principle.",
    "I can design an idempotent API.",
    "I can write SQL window functions for cohort analysis.",
    "I understand how to handle class imbalance in ML.",
    "I can explain the difference between precision and recall in fraud detection.",
    "I have implemented at least two machine coding problems from scratch."
  ],
  faqs: [
    { q: "Does PhonePe focus more on HLD or LLD for SDE-1?", a: "For SDE-1, the focus is heavily on LLD and Machine Coding. You should be able to produce working, modular code for a small system." },
    { q: "Is SQL mandatory for SDE roles?", a: "Yes, PhonePe often includes a SQL question in the online assessment even for SDE roles, as their engineering involves heavy transaction processing." },
    { q: "What is the most important metric for PhonePe?", a: "Transaction Success Rate (TSR) is central to their business, along with MAU and Fraud Rate." }
  ],
};
