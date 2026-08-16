import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Google (SWE Intern & University Hire L3) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/google-prep
 */
export const googlePrep: ExamPrepCompany = {
  slug: "google-prep",
  name: "Google",
  domain: "google.com",
  brandColor: "#4285F4",
  category: "Big Tech / Product",
  role: "SWE Intern, SWE University Hire (L3)",
  examMode: "Online assessment (for interns) + multiple technical coding rounds + system design (L3) + Googliness/behavioural",
  totalSummary: "Intern: 2 coding rounds (45–60 min). L3: 1 phone screen + 4–5 on-site rounds (2–3 coding, 1 system design, 1 behavioural).",
  seoTitle: "Google SWE Intern & L3 University Hire Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete Google 2026 prep: SWE Intern and L3 hiring structure, coding syllabus (DSA), lightweight system design, Googliness/behavioural questions, and 6-month roadmap.",
  h1: "Google SWE Intern & University Hire (L3) — Hiring Process, Syllabus & Prep Roadmap",
  intro:
    "Preparing for Google requires high-bar DSA and problem-solving skills. The process for Interns and L3 University Hires involves rigorous coding interviews, algorithmic depth, and for L3, lightweight system design and the famous 'Googliness' behavioural evaluation. Use the patterns and roadmap below to structure your prep.",
  examStructure: [
    { name: "SWE Intern · Technical Interviews", questions: "2 rounds", time: "45–60 min each", type: "DSA / Algorithms", difficulty: "Medium" },
    { name: "L3 · Technical Phone Screen", questions: "1 round", time: "45 min", type: "DSA / Problem Solving", difficulty: "Medium" },
    { name: "L3 · On-site Coding", questions: "2–3 rounds", time: "45–60 min each", type: "DSA / Follow-ups", difficulty: "Medium–Hard" },
    { name: "L3 · System Design", questions: "1 round", time: "45–60 min", type: "Lightweight Architecture", difficulty: "Medium" },
    { name: "L3 · Googliness & Leadership", questions: "1 round", time: "45 min", type: "Behavioural (STAR)", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. Coding Mastery (DSA)",
      groups: [
        { title: "Arrays & Strings", items: ["Prefix sums", "Two pointers", "Sliding window", "Hashing", "Subarrays & subsequences", "Palindromes", "Anagrams", "String matching", "Coordinate compression", "In-place manipulation"] },
        { title: "Linked Lists, Stacks & Queues", items: ["Reverse linked list", "Reverse in groups of k", "Detect cycle & entry point", "Merge k sorted lists", "Clone random-pointer list", "Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum"] },
        { title: "Trees & BSTs", items: ["Recursive & iterative traversals", "Level-order traversal", "Height & diameter", "Lowest common ancestor", "Validate BST", "Serialize & deserialize", "Build tree from traversals", "Maximum path sum", "Tree views", "Binary lifting basics"] },
        { title: "Graphs", items: ["BFS & DFS", "Connected components", "Cycle detection", "Bipartite graph", "Topological sorting", "Course scheduling", "Dijkstra & Bellman-Ford", "Minimum spanning tree", "DSU", "Strongly connected components", "Bridges & articulation points", "Multi-source BFS"] },
        { title: "Dynamic Programming", items: ["1D & Grid DP", "House robber", "Coin change", "0/1 knapsack", "LIS & LCS", "Edit distance", "Word break", "Stock buy-sell", "Partition & Interval DP", "Tree DP", "Bitmask & Digit DP"] },
        { title: "Advanced Data Structures", items: ["Heaps (Top K elements)", "Median from data stream", "Trie (Autocomplete)", "Segment tree", "Fenwick tree", "LRU cache", "Union-find"] },
      ],
    },
    {
      section: "2. L3 System Design & CS Core",
      groups: [
        { title: "System Design Basics", items: ["URL shortener", "Rate limiter", "Notification service", "Distributed cache", "File storage", "Search autocomplete", "Chat system", "News feed", "API gateway", "Scalability & Load balancing", "Replication & Partitioning"] },
        { title: "Operating Systems", items: ["Process vs Thread", "Context switching", "Scheduling algorithms", "Mutex & Semaphore", "Deadlock", "Paging & Virtual memory", "Race conditions"] },
        { title: "DBMS", items: ["Keys & Normalisation", "Joins", "Indexing", "Transactions & ACID", "Isolation levels", "Serialisability", "Query optimisation"] },
        { title: "Networking", items: ["TCP vs UDP", "HTTP/HTTPS", "DNS", "TLS", "Load balancing", "Caching", "REST vs RPC", "Rate limiting", "Retries & timeouts"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Sliding Window", detail: "Longest substring condition and minimum window problems are high-frequency patterns." },
    { topic: "Graph BFS/DFS", detail: "Shortest unweighted path, cycle detection, and grid-based connectivity problems." },
    { topic: "Heaps / Priority Queue", detail: "Top K items and maintaining a median from a data stream using two heaps." },
    { topic: "Tries", detail: "Essential for prefix matching, word search, and autocomplete system design." },
    { topic: "Segment/Fenwick Trees", detail: "Common in hard follow-ups for range query and point update scenarios." },
    { topic: "Googliness (STAR)", detail: "Behavioural evaluation focusing on leadership, ambiguity, and team collaboration." },
  ],
  resources: [
    {
      group: "DSA Practice",
      links: [
        { label: "LeetCode — Google tagged problems", url: "https://leetcode.com/company/google/" },
        { label: "GeeksforGeeks Google Archive", url: "https://www.geeksforgeeks.org/google-interview-experience-preparation/" },
        { label: "CodeStudio DSA sheets", url: "/dsa-sheets" },
      ],
    },
    {
      group: "System Design (L3)",
      links: [
        { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
        { label: "High Scalability Blog", url: "http://highscalability.com/" },
        { label: "Grokking the System Design Interview", url: "https://www.educative.io/courses/grokking-the-system-design-interview" },
      ],
    },
    {
      group: "Behavioural",
      links: [
        { label: "Google Careers — Googliness", url: "https://www.google.com/about/careers/applications/how-we-hire/" },
        { label: "STAR Method Guide", url: "https://www.themuse.com/advice/star-method-interview-questions" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repeating characters", "Minimum window substring", "Product of array except self", "Smallest missing positive integer", "Merge intervals", "Trapping rainwater", "Longest consecutive sequence"] },
    { group: "Trees & Graphs", items: ["Lowest common ancestor", "Serialize & deserialize binary tree", "Maximum path sum", "Number of islands", "Course schedule", "Word ladder", "Clone graph", "Shortest path in weighted graph"] },
    { group: "DP & Heaps", items: ["Edit distance", "Word break", "Median from data stream", "Top K frequent elements", "Merge K sorted lists", "House robber", "Stock buy-sell"] },
    { group: "Backtracking", items: ["N-Queens", "Word search", "Generate parentheses", "Palindrome partitioning"] },
  ],
  sampleQuestions: [
    {
      group: "Coding (Google-style)",
      items: [
        "Find the smallest missing positive integer in O(n) time and O(1) space.",
        "Find the minimum window in a string containing all characters of another string.",
        "Find the median from a stream of numbers using two heaps.",
        "Implement an autocomplete system using a Trie and a ranking structure.",
        "Determine whether a directed graph contains a cycle using DFS colouring.",
        "Clone a graph using BFS/DFS with an old-to-new node map.",
      ],
    },
    {
      group: "System Design (L3)",
      items: [
        "Design a rate limiter (Token bucket or Leaky bucket approach).",
        "Design a distributed lock (Consider ownership, expiry, and idempotency).",
        "Design a URL shortener with high availability.",
        "Design a notification service supporting multiple channels.",
        "How would you scale a search autocomplete system for 100k queries per second?",
      ],
    },
    {
      group: "Googliness / Behavioural",
      items: [
        "Tell me about a difficult technical problem you solved.",
        "Tell me about a time you disagreed with a teammate's approach.",
        "Describe a failure and what you learned from it.",
        "Tell me about a time you took initiative to improve a process.",
        "Why Google? Why this specific technical area?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Data Analysis",
      queries: [
        { label: "Second highest salary", sql: "SELECT MAX(salary) FROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);" },
        { label: "Department-wise average salary", sql: "SELECT dept_id, AVG(salary)\nFROM employees\nGROUP BY dept_id\nHAVING AVG(salary) > 50000;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is the difference between a Clustered and Non-Clustered index?", a: "A clustered index defines the physical order of data in the table, while a non-clustered index is a separate structure that points to the data." },
    { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation, and Durability - the fundamental properties for reliable database transactions." },
    { q: "What is Database Normalisation?", a: "The process of organising data to reduce redundancy and improve data integrity (1NF, 2NF, 3NF, BCNF)." },
  ],
  oopConcepts: [
    { term: "Polymorphism", detail: "Ability of an object or function to take on multiple forms, e.g., method overloading (compile-time) and overriding (run-time)." },
    { term: "Encapsulation", detail: "Restricting direct access to data members and using getter/setter methods to maintain state integrity." },
    { term: "Interface vs Abstract Class", detail: "Interfaces define a contract (what to do), while abstract classes can provide partial implementation (how to do)." },
  ],
  oopSnippets: [
    {
      title: "LRU Cache (Hash Map + Doubly Linked List)",
      language: "java",
      code: "class LRUCache {\n    class Node {\n        int key, value;\n        Node prev, next;\n    }\n    private Map<Integer, Node> map = new HashMap<>();\n    private Node head, tail;\n    private int capacity;\n\n    public int get(int key) {\n        if (!map.containsKey(key)) return -1;\n        Node node = map.get(key);\n        remove(node);\n        addAtHead(node);\n        return node.value;\n    }\n\n    public void put(int key, int value) {\n        if (map.containsKey(key)) remove(map.get(key));\n        if (map.size() == capacity) {\n            map.remove(tail.prev.key);\n            remove(tail.prev);\n        }\n        Node newNode = new Node();\n        newNode.key = key; newNode.value = value;\n        map.put(key, newNode);\n        addAtHead(newNode);\n    }\n}" },
    {
      title: "Trie Implementation (Insert/Search)",
      language: "cpp",
      code: "class TrieNode {\npublic:\n    TrieNode* children[26];\n    bool isEndOfWord;\n    TrieNode() {\n        isEndOfWord = false;\n        for (int i = 0; i < 26; i++) children[i] = nullptr;\n    }\n};\n\nclass Trie {\n    TrieNode* root;\npublic:\n    Trie() { root = new TrieNode(); }\n    void insert(string word) {\n        TrieNode* curr = root;\n        for (char c : word) {\n            if (!curr->children[c - 'a']) curr->children[c - 'a'] = new TrieNode();\n            curr = curr->children[c - 'a'];\n        }\n        curr->isEndOfWord = true;\n    }\n};" },
  ],
  osBasics: [
    { title: "Concurrency & OS", points: ["Process vs Thread memory sharing", "Mutex vs Semaphore for synchronisation", "Deadlock conditions (Circular Wait, No Preemption, etc.)", "Paging and Virtual Memory management", "Context switching overhead"] },
  ],
  weekRoadmap: [
    { week: "Phase 1", title: "Core DSA (Arrays, Strings, LL)", daily: ["2–3 problems on sliding window, two pointers, and linked list reversal"], goal: "Master linear data structures and complexity analysis." },
    { week: "Phase 2", title: "Non-Linear DS (Trees, Graphs)", daily: ["BFS/DFS on trees/grids, LCA, and topological sort"], goal: "Understand hierarchical and networked data processing." },
    { week: "Phase 3", title: "Optimization (DP, Heaps)", daily: ["Common DP patterns (Knapsack, LCS) and Heap-based problems"], goal: "Solve complex optimization and top-K element problems." },
    { week: "Phase 4", title: "Advanced & Design (L3)", daily: ["Segment trees, Tries, and System Design basics"], goal: "Prepare for hard follow-ups and architectural discussions." },
    { week: "Phase 5", title: "Googliness & Mocks", daily: ["STAR story preparation and 45-min timed mock interviews"], goal: "Refine communication and behavioural responses." },
  ],
  examDayStrategy: [
    { section: "Coding Rounds", target: "Ask clarifying questions → Brute force → Optimise → Dry run. Think out loud constantly." },
    { section: "System Design", target: "Define requirements first. Draw high-level blocks. Discuss trade-offs and failures." },
    { section: "Googliness", target: "Use STAR. Focus on your specific contribution and what you learned from failures." },
  ],
  codingTimeSplit: ["5 min: Clarification", "10 min: Logic/Pseudocode", "20 min: Coding", "10 min: Testing"],
  interviewProcess: [
    { title: "Recruiter / Phone Screen", points: ["Initial screening for DSA", "Communication check", "Basic problem solving"] },
    { title: "On-site Loop", points: ["Deep-dive DSA with hard follow-ups", "System design (L3)", "Googliness / Cultural fit"] },
    { title: "Hiring Committee", points: ["Independent packet review", "Final hiring recommendation based on all rounds"] },
  ],
  mocks: [
    { title: "Google Coding Mock (Medium-Hard)", details: ["Two problems", "45 mins each", "Focus on optimal O-notation"] },
    { title: "L3 System Design Mock", details: ["Design a rate limiter", "Scalability discussion", "Trade-off analysis"] },
  ],
  finalChecklist: ["String/Array patterns", "Graph algorithms", "STAR stories ready", "System design fundamentals revised", "Big O complexity fluency"],
  faqs: [
    { q: "Is LeetCode enough for Google?", a: "Yes, but focus on the 'why' and be prepared for multiple follow-up constraints." },
    { q: "How important is communication?", a: "Crucial. Google evaluates 'how' you solve the problem as much as the solution itself." },
    { q: "What is a 'Googliness' round?", a: "A behavioural round assessing leadership, ethics, and ability to handle ambiguity." },
  ],
};
