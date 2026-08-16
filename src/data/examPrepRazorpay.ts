import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Razorpay (SDE-1 and Junior Analyst) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/razorpay-prep
 */
export const razorpayPrep: ExamPrepCompany = {
  slug: "razorpay-prep",
  name: "Razorpay",
  domain: "razorpay.com",
  brandColor: "#0C2451",
  category: "Indian Unicorn",
  role: "SDE-1, Junior Analyst",
  examMode: "Online assessment (coding + MCQs) + live coding, machine coding/LLD and behavioral rounds",
  totalSummary: "SDE-1: 2–3 medium-hard coding problems (75–90 min) + Machine Coding/LLD. Junior Analyst: Written test (aptitude), GD, and scenario-based technical rounds.",
  seoTitle: "Razorpay SDE-1 & Junior Analyst Interview Prep Guide 2026 | CodeStudio",
  seoDescription: "Complete Razorpay 2026 prep: SDE-1 coding assessment, machine coding, LLD, and payment-system design. Junior Analyst aptitude, SQL, Excel, and fintech scenario rounds.",
  h1: "Razorpay SDE-1 & Junior Analyst — Hiring Structure, Syllabus & 8-Week Prep Plan 2026",
  intro: "Razorpay hiring focuses on fintech engineering for SDE-1 (DSA, LLD, and payment thinking) and analytical excellence for Junior Analysts (aptitude, SQL, and business scenario handling). This guide provides the full roadmap for both tracks.",
  examStructure: [
    { name: "SDE-1 · Online Assessment", questions: "2–3 problems + MCQs", time: "75–90 min", type: "DSA, OS, DBMS, OOP", difficulty: "Medium–Hard" },
    { name: "SDE-1 · DSA Technical Round", questions: "1–2 problems", time: "45–60 min", type: "Live coding & complexity", difficulty: "Hard" },
    { name: "SDE-1 · Machine Coding / LLD", questions: "1 project", time: "60–90 min", type: "Working in-memory system", difficulty: "Hard" },
    { name: "SDE-1 · System Design discussion", questions: "Varies", time: "45–60 min", type: "Payments, APIs, Reliability", difficulty: "Medium–Hard" },
    { name: "Junior Analyst · Written Test", questions: "Mixed", time: "Timed", type: "Aptitude & Logical Reasoning", difficulty: "Medium" },
    { name: "Junior Analyst · Technical Interview", questions: "Mixed", time: "45–60 min", type: "Excel, SQL & Analytics", difficulty: "Medium" },
    { name: "Junior Analyst · Scenario Interview", questions: "1–2 cases", time: "45–60 min", type: "Client handling & fintech logic", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 — DSA & Systems",
      groups: [
        { title: "Arrays & Strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimisation", "Coordinate compression", "Anagrams", "Palindromes", "Minimum window"] },
        { title: "Linked Lists & Stacks", items: ["Reverse in groups of k", "Cycle-entry node", "Clone random-pointer list", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum"] },
        { title: "Trees & Graphs", items: ["LCA", "Validate BST", "Serialize/Deserialize", "BFS & DFS", "Cycle detection", "Dijkstra", "DSU", "Strongly connected components", "Multi-source BFS"] },
        { title: "Dynamic Programming", items: ["House robber", "Coin change", "0/1 knapsack", "Subset sum", "Grid DP", "LIS / LCS", "Edit distance", "Stock buy-sell", "Partition/Interval DP", "Tree DP"] },
        { title: "System Design (Fintech)", items: ["Payment gateway", "UPI transaction service", "Wallet ledger", "Refund & Settlement system", "Fraud-rule engine", "Idempotent payment APIs", "Rate limiter", "Eventual consistency"] },
      ],
    },
    {
      section: "2. Junior Analyst — Aptitude & Data",
      groups: [
        { title: "Quantitative Aptitude", items: ["Percentages & Ratios", "Profit & Loss", "Time & Work", "Speed & Distance", "Probability", "Data Interpretation", "Basic Statistics"] },
        { title: "Logical Reasoning", items: ["Series & Coding-decoding", "Syllogisms", "Blood relations", "Puzzles", "Data sufficiency", "Analytical caselets"] },
        { title: "SQL & Analytics", items: ["Window functions (RANK, LAG, LEAD)", "CTEs & Subqueries", "Joins (Self, Inner, Left)", "Conditional aggregation", "Cohort analysis", "Duplicate detection"] },
        { title: "Excel & Fintech", items: ["VLOOKUP/XLOOKUP", "Pivot tables", "Reconciliation reports", "KYC & Merchant onboarding", "Chargebacks vs Refunds", "Risk scoring"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Idempotent payment APIs", detail: "Request keys to prevent duplicate charges during timeouts or retries." },
    { topic: "Wallet ledger design", detail: "Using append-only transaction records and double-entry accounting for auditability." },
    { topic: "LRU Cache O(1)", detail: "Frequently asked machine coding problem using Hash map plus Doubly Linked List." },
    { topic: "Transaction success investigation", detail: "Segmenting drops by bank, payment method, device, and error codes." },
    { topic: "Cycle detection in graphs", detail: "Crucial for identifying circular dependencies or fraud loops in settlement networks." },
  ],
  resources: [
    {
      group: "DSA & Coding",
      links: [
        { label: "LeetCode Razorpay Tagged", url: "https://leetcode.com/company/razorpay/" },
        { label: "GFG Razorpay Interview Archive", url: "https://www.geeksforgeeks.org/tag/razorpay/" },
        { label: "CodeStudio DSA Sheets", url: "/dsa-sheets" },
      ],
    },
    {
      group: "System & Fintech Design",
      links: [
        { label: "Razorpay Engineering Blog", url: "https://engineering.razorpay.com/" },
        { label: "High Scalability - Payment Systems", url: "http://highscalability.com/" },
        { label: "CodeStudio LLD Course", url: "/vault/course/lld" },
      ],
    },
    {
      group: "SQL & Analytics",
      links: [
        { label: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
        { label: "StrataScratch Fintech SQL", url: "https://www.stratascratch.com/" },
        { label: "Excel Jet (Pivot Tables)", url: "https://exceljet.net/" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Minimum window substring", "Maximum subarray sum", "Product of array except self", "Smallest missing positive", "Merge intervals"] },
    { group: "Lists & Stacks", items: ["Reverse in groups of k", "Detect cycle entry node", "Clone list with random pointers", "Largest rectangle in histogram", "Sliding window maximum"] },
    { group: "Graphs & DP", items: ["Shortest path in weighted graph", "Cycle detection", "Number of islands", "Edit distance", "Coin change", "Maximum product subarray"] },
    { group: "Logic & Sorting", items: ["Minimum swaps to sort", "Cycle decomposition", "Three sum", "Find missing and repeating"] },
  ],
  sampleQuestions: [
    {
      group: "SDE-1 Technical",
      items: [
        "Design an idempotent payment API with duplicate charge prevention.",
        "Implement a wallet ledger using double-entry accounting principles.",
        "Design a rate limiter using the Token Bucket algorithm.",
        "Find the shortest path in a settlement graph (BFS/Dijkstra).",
        "Explain transaction atomicity (ACID) in the context of a wallet debit/credit.",
      ],
    },
    {
      group: "Junior Analyst Case Studies",
      items: [
        "Success rate dropped from 96% to 89% — how do you investigate?",
        "How would you identify fraudulent transactions based on IP and velocity?",
        "What is the difference between a refund and a chargeback?",
        "How would you measure merchant onboarding success and time-to-activation?",
        "A merchant reports missing settlement records — how do you reconcile?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Transaction Metrics",
      queries: [
        { label: "Success rate per day", sql: "SELECT DATE(transaction_time) AS txn_date,\n       100.0 * SUM(CASE WHEN status = 'SUCCESS' THEN 1 ELSE 0 END) / COUNT(*) AS success_rate\nFROM transactions\nGROUP BY 1 ORDER BY 1;" },
        { label: "Failed txns by merchant", sql: "SELECT merchant_id, COUNT(*) AS failed_count\nFROM transactions WHERE status = 'FAILED'\nGROUP BY 1 ORDER BY 2 DESC;" },
      ],
    },
    {
      category: "Customer Behaviour",
      queries: [
        { label: "Repeat customers", sql: "SELECT user_id FROM transactions\nWHERE status = 'SUCCESS'\nGROUP BY user_id HAVING COUNT(DISTINCT transaction_id) > 1;" },
        { label: "Second highest amount", sql: "SELECT MAX(amount) FROM transactions\nWHERE amount < (SELECT MAX(amount) FROM transactions);" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is the purpose of an Idempotency-Key in APIs?", a: "To ensure that performing the same operation multiple times has the same effect as performing it once, preventing duplicate charges." },
    { q: "Explain RANK() vs DENSE_RANK() in SQL.", a: "RANK() leaves gaps in sequence after ties (1, 2, 2, 4), while DENSE_RANK() does not (1, 2, 2, 3)." },
    { q: "Why use append-only ledgers for balances?", a: "For full auditability and to avoid race conditions that occur when directly updating a mutable balance column." },
    { q: "What is eventual consistency in payments?", a: "A model where data across distributed nodes (like ledger and history) will eventually match, though they might be temporarily out of sync." },
  ],
  oopConcepts: [
    { term: "Strategy Pattern", detail: "Used to handle multiple payment methods (UPI, Card, NetBanking) with a common interface." },
    { term: "State Machine", detail: "Crucial for tracking transaction lifecycles: PENDING -> AUTHENTICATED -> SUCCESS/FAILED." },
    { term: "SOLID: Single Responsibility", detail: "Separating payment initiation from notification and settlement logic." },
    { term: "Composition over Inheritance", detail: "Building complex payment features by composing smaller, testable service components." },
  ],
  oopSnippets: [
    {
      title: "Idempotent Payment Handler",
      language: "java",
      code: "public class PaymentService {\n    public PaymentResult process(String idempotencyKey, PaymentRequest req) {\n        if (cache.exists(idempotencyKey)) {\n            return cache.get(idempotencyKey);\n        }\n        // Process transaction atomically\n        PaymentResult res = db.executeTransaction(() -> { ... });\n        cache.set(idempotencyKey, res);\n        return res;\n    }\n}"
    },
    {
      title: "Wallet Transaction Ledger",
      language: "sql",
      code: "-- Append-only ledger query\nINSERT INTO ledger (account_id, amount, type, txn_id, status)\nVALUES (?, ?, 'DEBIT', ?, 'PENDING');\n-- Double-entry match\nINSERT INTO ledger (account_id, amount, type, txn_id, status)\nVALUES (?, ?, 'CREDIT', ?, 'PENDING');"
    },
  ],
  osBasics: [
    { title: "Concurrency & Locking", points: ["Optimistic vs Pessimistic locking for wallet balances", "Handling race conditions in multi-threaded payment processing", "Distributed locks (Redis/Zookeeper) for critical sections"] },
    { title: "Network & Security", points: ["TLS/SSL for secure transactions", "Webhooks and callback security", "HMAC for request verification", "Handling network timeouts and retries"] },
  ],
  weekRoadmap: [
    { week: "Week 1-2", title: "DSA Foundations", daily: ["Arrays, Strings, Hashing", "Sliding Window & Two Pointers"], goal: "Master core logic required for the Online Assessment." },
    { week: "Week 3-4", title: "Advanced DSA & SQL", daily: ["Trees, Graphs, Dijkstra", "SQL Window Functions & Joins"], goal: "Prepare for live technical rounds and data analysis tasks." },
    { week: "Week 5-6", title: "System Design & Fintech", daily: ["LLD: Machine Coding practice", "HLD: Payment systems & Idempotency"], goal: "Build working in-memory systems and understand payment architecture." },
    { week: "Week 7-8", title: "Excel, Case Studies & Mocks", daily: ["Excel/Pivot tables for Analysts", "Timed Mock OAs and Culture rounds"], goal: "Finalize domain knowledge and improve communication for scenario rounds." },
  ],
  examDayStrategy: [
    { section: "Online Assessment", target: "Aim for 100% test case pass on 2 problems; partial on 3rd." },
    { section: "Machine Coding", target: "Focus on working code first, then apply SOLID/clean patterns." },
    { section: "Junior Analyst Written", target: "Prioritize accuracy over speed in Quant; leave no SQL question empty." },
  ],
  codingTimeSplit: ["15 min: Problem understanding & edge cases", "45 min: Core implementation", "15 min: Dry run & optimization"],
  interviewProcess: [
    { title: "Technical Evaluation", points: ["Resume Screening", "Online Assessment (Coding + CS Fundamentals)", "Technical Interview (DSA Focus)", "Machine Coding / LLD Interview"] },
    { title: "Final Rounds", points: ["System Design Discussion", "Hiring Manager / Culture Fit", "HR / Salary Negotiation"] },
  ],
  mocks: [
    { title: "SDE Mock Assessment", details: ["1 Medium String problem", "1 Hard Graph problem", "Implement a simple Rate Limiter"] },
    { title: "Analyst Mock Assessment", details: ["30 Aptitude MCQs", "5 SQL queries (Joins + Aggregates)", "1 Business Case: Investigate revenue drop"] },
  ],
  finalChecklist: [
    "Idempotency and duplicate payment prevention",
    "SQL Window functions (RANK, LAG, LEAD)",
    "Clean LLD for common patterns (Strategy, Factory)",
    "Fintech terminology (KYC, Settlement, Chargeback)",
    "ACID properties and Distributed systems basics",
  ],
  faqs: [
    { q: "Is System Design expected for SDE-1?", a: "Yes, basics of LLD and specific payment patterns like Idempotency and Ledgers are frequently asked." },
    { q: "What tools do Junior Analysts need?", a: "Strong proficiency in Excel (Pivot, VLOOKUP) and SQL is essential." },
    { q: "How hard is the Razorpay OA?", a: "It is considered competitive, typically requiring medium-to-hard LeetCode level proficiency." },
  ],
};
