import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Groww (SDE-1, Product Manager, Growth) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/groww-prep
 */
export const growwPrep: ExamPrepCompany = {
  slug: "groww-prep",
  name: "Groww",
  domain: "groww.in",
  brandColor: "#00D09C",
  category: "Finance & Quant",
  role: "SDE-1, Product Manager, Growth",
  examMode: "Online assessment (coding + MCQs) + technical, system design and manager rounds",
  totalSummary: "SDE-1: 1–2 DSA problems + MCQs in 60–90 min. PM: Case study + product/analytical rounds. Growth: Analytics assessment + experimentation cases.",
  seoTitle: "Groww SDE-1, Product Manager & Growth Interview Prep Guide 2026 | CodeStudio",
  seoDescription: "Complete Groww 2026 prep: SDE-1 coding patterns, PM product sense & strategy, Growth analytics and funnel optimization. Full syllabus, wealth-tech system design, and 8-week roadmap.",
  h1: "Groww SDE-1, Product Manager & Growth — Hiring Structure, Syllabus & Prep Plan 2026",
  intro: "Groww is a leading wealth-tech platform. Hiring for SDE-1 focuses on DSA and fintech system design. PM roles emphasize product sense and execution in trading/investing. Growth roles focus on experiment-led acquisition and retention. This guide covers all three tracks.",
  examStructure: [
    { name: "SDE-1 · Online assessment", questions: "1–2 problems + MCQs", time: "60–90 min", type: "DSA + CS Fundamentals", difficulty: "Medium" },
    { name: "SDE-1 · Technical round 1", questions: "1–2 problems", time: "45 min", type: "Live coding", difficulty: "Medium–Hard" },
    { name: "SDE-1 · Technical round 2", questions: "Varies", time: "60 min", type: "DSA or System Design", difficulty: "Hard" },
    { name: "PM · Case study", questions: "1 case", time: "Take-home", type: "Product sense & execution", difficulty: "Medium–Hard" },
    { name: "PM · Product rounds (x2)", questions: "Varies", time: "45 min each", type: "Sense, Analytical, Strategy", difficulty: "Hard" },
    { name: "Growth · Analytics assessment", questions: "Mixed", time: "Timed", type: "SQL & Data interpretation", difficulty: "Medium" },
    { name: "Growth · Case interview", questions: "1–2 cases", time: "45–60 min", type: "Acquisition & Retention", difficulty: "Medium–Hard" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 — DSA & Wealth-Tech Design",
      groups: [
        { title: "DSA Core", items: ["Prefix sums", "Two pointers", "Sliding window", "Hashing", "Subarrays & subsequences", "Frequency counting", "String matching", "Minimum window", "Coordinate compression", "Reverse LL in groups", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum", "Tree diameter", "LCA", "Validate BST", "Dijkstra", "DSU", "Topological sort", "State-based DP", "Knapsack", "Edit distance"] },
        { title: "System Design (Fintech focus)", items: ["Order-management system", "Portfolio calculator", "Trade-reconciliation", "SIP scheduler", "Watchlist service", "Market-data ingestion", "Payment & settlement", "KYC/onboarding workflow", "Fraud & risk monitoring", "Idempotency in payments", "Audit logs", "Reconciliation pipelines"] },
      ],
    },
    {
      section: "2. Product Manager — Sense & Strategy",
      groups: [
        { title: "Product Sense", items: ["Clarify user goals", "User segmentation", "Pain point identification", "MVP proposal", "Success metrics", "Risks & trade-offs", "Iteration strategy"] },
        { title: "Domain Knowledge", items: ["Stocks & Mutual Funds", "SIPs & ETFs", "IPOs & Digital Gold", "Fixed Deposits", "Trading mechanics", "Portfolio tracking", "KYC compliance", "Investor education"] },
      ],
    },
    {
      section: "3. Growth — Analytics & Experiments",
      groups: [
        { title: "Growth Funnel", items: ["Acquisition channels", "Registration efficiency", "KYC completion rate", "First investment activation", "Repeat investment retention", "Portfolio growth", "Churn analysis", "LTV & CAC"] },
        { title: "Experimentation", items: ["Control vs Treatment", "Primary & Guardrail metrics", "Statistical significance", "Sample size calculation", "Novelty effects", "Selection bias", "Experiment contamination", "Incentive cost analysis"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Order Management Design", detail: "Focus on state machines, validation, market hours, and failure recovery." },
    { topic: "Portfolio Calculation", detail: "Handling realized/unrealized P&L, corporate actions, and historical valuations." },
    { topic: "Trade Reconciliation", detail: "Internal ledger vs broker records, matching keys, and audit trails." },
    { topic: "KYC Funnel Optimization", detail: "Reducing drop-offs at document upload and verification steps." },
    { topic: "DP (Min-cost Tickets)", detail: "Dynamic programming over travel/investment days — frequently reported in OA." },
    { topic: "Kth Smallest in BST", detail: "Reported in SDE-1 live coding rounds." },
    { topic: "Incrementality in Growth", detail: "Measuring the true impact of referral or cashback campaigns." },
  ],
  resources: [
    {
      group: "DSA & Coding",
      links: [
        { label: "LeetCode — Wealth-tech tagged", url: "https://leetcode.com/company/groww/" },
        { label: "CodeStudio DSA Sheets", url: "/dsa-sheets" },
        { label: "GeeksforGeeks Groww Interview Prep", url: "https://www.geeksforgeeks.org/groww-interview-experience/" },
      ],
    },
    {
      group: "System Design",
      links: [
        { label: "Designing an Order Management System", url: "https://codeconfessions.substack.com/" },
        { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
      ],
    },
    {
      group: "Product & Growth",
      links: [
        { label: "Product Management Frameworks", url: "https://productschool.com/resources" },
        { label: "Growth Design Patterns", url: "https://growth.design/" },
        { label: "SQL for Data Analysis", url: "https://mode.com/sql-tutorial/" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Minimum window substring", "Maximum subarray sum", "Product of array except self", "Smallest missing positive integer", "Group anagrams", "Subarray sum K", "Merge intervals", "Minimum swaps to sort", "Longest consecutive sequence"] },
    { group: "Lists & Stacks", items: ["Reverse in groups of k", "Detect cycle", "Merge sorted lists", "Clone random-pointer list", "Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum"] },
    { group: "Trees & DP", items: ["Kth smallest in BST", "LCA of BST", "Diameter of binary tree", "Validate BST", "Serialize/Deserialize", "Minimum cost ticket DP", "Coin change variants", "Stock buy-sell (multiple transactions)", "House robber", "Edit distance"] },
  ],
  sampleQuestions: [
    {
      group: "SDE-1 Interview",
      items: [
        "Design a trade-reconciliation system between Groww and an external broker.",
        "Implement a portfolio calculator that tracks average buy price across multiple transactions.",
        "Solve the minimum-cost ticket problem using 1D DP.",
        "Find the kth-smallest element in a BST without extra space (Morris or augmented tree).",
        "Design a system to handle SIP schedules and monthly debits.",
        "How do you ensure idempotency in a payment-processing microservice?",
      ],
    },
    {
      group: "Product Manager Interview",
      items: [
        "Design a product to help first-time mutual-fund investors understand risk.",
        "KYC completion fell by 20% last week. How would you investigate?",
        "Should Groww prioritize stock trading or mutual fund SIPs for new users?",
        "Design a feature to improve portfolio engagement for long-term investors.",
        "How would you measure the success of a 'Stocks for Beginners' educational module?",
      ],
    },
    {
      group: "Growth Interview",
      items: [
        "New users are increasing but first investments are declining. Investigate the funnel.",
        "SIP activations rose but 3-month retention fell. What could be the cause?",
        "How would you identify users who are likely to make a second investment?",
        "Measure the impact of a cashback program using incrementality analysis.",
        "Why might AUM grow while monthly active users decline?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Customer Analytics",
      queries: [
        { label: "Retention by Cohort", sql: "SELECT first_investment_month, month_diff, COUNT(user_id)\nFROM user_cohorts\nGROUP BY 1, 2;" },
        { label: "Repeat Investors", sql: "SELECT user_id FROM investments\nGROUP BY user_id HAVING COUNT(*) > 1;" },
      ],
    },
    {
      category: "Portfolio Data",
      queries: [
        { label: "Average Purchase Price", sql: "SELECT user_id, instrument_id,\nSUM(price * quantity) / SUM(quantity) AS avg_price\nFROM transactions GROUP BY 1, 2;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is the importance of idempotency in trading systems?", a: "It ensures that if an order request is retried due to network failure, the user isn't charged twice or multiple orders aren't placed." },
    { q: "ACID vs BASE in wealth-tech?", a: "ACID is preferred for transactions and ledgers where consistency is non-negotiable; BASE might be used for non-critical notification logs." },
    { q: "How to handle race conditions in order placement?", a: "Using database transactions with appropriate isolation levels (Repeatable Read or Serializable) and optimistic/pessimistic locking." },
  ],
  oopConcepts: [
    { term: "Order State Machine", detail: "Explicitly modeling states: Created -> Validated -> Sent to Exchange -> Partially Executed -> Completed/Failed." },
    { term: "Audit Trail", detail: "Immutable log of every change to an order or portfolio state for compliance and debugging." },
    { term: "Eventual Consistency", detail: "Used in portfolio views where near-real-time updates are acceptable, but ledger must be strictly consistent." },
  ],
  oopSnippets: [
    {
      title: "Kth Smallest in BST (Inorder)",
      language: "java",
      code: "void kthSmallest(Node root, int k) {\n    if (root == null) return;\n    kthSmallest(root.left, k);\n    count++;\n    if (count == k) { result = root.data; return; }\n    kthSmallest(root.right, k);\n}"
    },
    {
      title: "Stock Buy-Sell (State-based DP)",
      language: "cpp",
      code: "int maxProfit(vector<int>& prices) {\n    int hold = -1e9, sell = 0;\n    for (int p : prices) {\n        hold = max(hold, -p);\n        sell = max(sell, hold + p);\n    }\n    return sell;\n}"
    }
  ],
  osBasics: [
    { title: "Concurrency for Trading", points: ["Thread pools for handling multiple market feeds", "Lock-free data structures for low-latency updates", "Handling timeouts in external broker APIs", "Deadlock prevention in transaction processing"] },
    { title: "Infrastructure", points: ["Message queues (Kafka) for reliable order processing", "Distributed tracing for payment flows", "High availability for critical trading services"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "Foundations & Funnels", daily: ["SDE: Arrays/Strings · PM: Product Frameworks · Growth: Funnel Metrics"], goal: "Master the basics of your track." },
    { week: "Week 2", title: "Advanced Logic", daily: ["SDE: Binary Search/Lists · PM: Segmentation · Growth: Acquisition"], goal: "Understand complex user behaviors and data structures." },
    { week: "Week 3", title: "Structures & Design", daily: ["SDE: Trees/Heaps · PM: Product Design · Growth: Retention"], goal: "Focus on hierarchical data and user engagement." },
    { week: "Week 4", title: "Connectivity & Growth", daily: ["SDE: Graphs · PM: Metrics · Growth: Experimentation"], goal: "Learn how systems and users interact at scale." },
    { week: "Week 5", title: "Optimization", daily: ["SDE: DP · PM: Financial Products · Growth: SQL Analysis"], goal: "Solve optimization problems and deep-dive into data." },
    { week: "Week 6", title: "System Thinking", daily: ["SDE: LLD/System Design · PM: Strategy · Growth: Case Studies"], goal: "Design end-to-end solutions for wealth-tech." },
    { week: "Week 7", title: "Domain Mastery", daily: ["SDE: Trading Systems · PM: Mock Cases · Growth: Analytics Mocks"], goal: "Simulate role-specific challenges." },
    { week: "Week 8", title: "Final Polish", daily: ["Timed OAs · Leadership stories · Portfolio Review"], goal: "Refine communication and speed." },
  ],
  examDayStrategy: [
    { section: "Online Assessment", target: "Finish MCQs in 15 min, dedicate 75 min to coding." },
    { section: "Technical Rounds", target: "Explain time complexity before writing code; handle edge cases for finance (zero/negative amounts)." },
    { section: "PM Case Study", target: "Prioritize user trust and regulatory compliance in your solution." },
  ],
  codingTimeSplit: ["10 min: Clarify requirements", "15 min: Pseudo-code & Complexity", "40 min: Implementation", "10 min: Dry run & Edge cases"],
  interviewProcess: [
    { title: "SDE-1 Process", points: ["OA (1.5h)", "Tech Round 1 (DSA)", "Tech Round 2 (DSA/LLD)", "EM Round (Projects/Culture)", "HR Round"] },
    { title: "PM Process", points: ["Recruiter Screen", "Take-home Case", "Product Sense Round", "Analytical/Execution Round", "Leadership Round"] },
  ],
  mocks: [
    { title: "Wealth-tech System Mock", details: ["Design an order system that handles 100k transactions/sec.", "Explain how to reconcile data if the external broker's API fails."] },
    { title: "Growth Analytics Mock", details: ["Analyze a 20% drop in KYC completion for iOS users in Tier-2 cities.", "Design an A/B test for a new SIP referral reward."] },
  ],
  finalChecklist: ["Mastered sliding window & DP", "Can design an Order Management System", "Understand Mutual Fund & Stock mechanics", "Know how to calculate Retention & Churn", "Ready with 3 behavioural stories on Ownership"],
  faqs: [
    { q: "Is fintech domain knowledge mandatory for SDE-1?", a: "Not strictly, but knowing how trading and portfolios work gives you a massive edge in design rounds." },
    { q: "What is the most important metric for Groww Growth?", a: "Retention and First-Investment Activation are critical for long-term AUM growth." },
  ],
};
