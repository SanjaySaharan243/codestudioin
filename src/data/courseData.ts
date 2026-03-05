export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Resource {
  label: string;
  url: string;
  type: "video" | "article" | "practice";
}

export interface Topic {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  readTime: number;
  content: string;
  resources: Resource[];
  quiz: QuizQuestion[];
}

export interface Module {
  id: number;
  title: string;
  emoji: string;
  topics: Topic[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  stats: string[];
  syllabusLink: string;
  modules: Module[];
}

// Helper to generate sample topics for any module
const generateTopics = (moduleId: number, topicNames: string[]): Topic[] =>
  topicNames.map((name, i) => ({
    id: moduleId * 100 + i + 1,
    title: name,
    difficulty: (["Easy", "Medium", "Hard"] as const)[i % 3],
    readTime: 8 + (i % 5) * 3,
    content: `## ${name}\n\nThis topic covers the fundamentals and advanced concepts of **${name}**. Understanding this is crucial for technical interviews and real-world applications.\n\n### Key Ideas\n\n- Core concept behind ${name}\n- Common patterns and approaches\n- Time and space complexity analysis\n- Edge cases to watch out for\n\n### Detailed Explanation\n\nWhen approaching ${name}, it's important to break the problem into smaller parts. Start by understanding the base case, then build up to the general solution.\n\n\`\`\`java\n// Example approach for ${name}\npublic void solve() {\n    // Step 1: Initialize\n    // Step 2: Process\n    // Step 3: Return result\n}\n\`\`\`\n\n### Common Mistakes\n\n- Not handling edge cases (empty input, single element)\n- Off-by-one errors in loop bounds\n- Forgetting to consider negative numbers\n\n---\n\n**Practice Tip:** Try solving 2-3 problems related to ${name} before moving on.`,
    resources: [
      { label: `${name} - Video Explanation`, url: "https://youtube.com", type: "video" },
      { label: `${name} - Detailed Article`, url: "https://geeksforgeeks.org", type: "article" },
      { label: `Practice: ${name}`, url: "https://leetcode.com", type: "practice" },
    ],
    quiz: [
      {
        q: `What is the primary use case of ${name}?`,
        options: ["Sorting data efficiently", "Searching in optimal time", "Optimizing space usage", "Pattern recognition"],
        answer: i % 4,
        explanation: `${name} is commonly used in scenarios requiring efficient problem-solving techniques.`,
      },
      {
        q: `What is the typical time complexity for ${name}?`,
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: (i + 1) % 4,
        explanation: `The complexity depends on the specific implementation and data structure used.`,
      },
    ],
  }));

export const allCourses: Course[] = [
  {
    id: "dsa",
    title: "DSA (Data Structures & Algorithms)",
    category: "DSA",
    categoryColor: "amber",
    stats: ["18 Modules", "160+ Topics", "18 Quizzes", "400+ Problems"],
    syllabusLink: "https://docs.google.com/document/d/1bMJdIGb4oXgQm6VloMSfWvbr1Ww4a-3w/edit",
    modules: [
      { id: 1, title: "Arrays & Strings", emoji: "📊", topics: generateTopics(1, ["Two Pointer Technique", "Sliding Window", "Prefix Sum", "Kadane's Algorithm", "Dutch National Flag", "Array Rotation", "Matrix Traversal", "String Matching", "Anagram Check"]) },
      { id: 2, title: "Searching & Sorting", emoji: "🔍", topics: generateTopics(2, ["Binary Search", "Merge Sort", "Quick Sort", "Heap Sort", "Counting Sort", "Search in Rotated Array", "Aggressive Cows", "Book Allocation"]) },
      { id: 3, title: "Linked Lists", emoji: "🔗", topics: generateTopics(3, ["Singly Linked List", "Doubly Linked List", "Cycle Detection", "Reverse a Linked List", "Merge Two Sorted Lists", "LRU Cache", "Flatten a Linked List"]) },
      { id: 4, title: "Stacks & Queues", emoji: "📚", topics: generateTopics(4, ["Stack Using Array", "Queue Using Stack", "Next Greater Element", "Valid Parentheses", "Min Stack", "Sliding Window Maximum", "Celebrity Problem"]) },
      { id: 5, title: "Trees", emoji: "🌳", topics: generateTopics(5, ["Binary Tree Traversals", "BST Operations", "Height of Tree", "Lowest Common Ancestor", "Diameter of Tree", "Level Order Traversal", "Serialize/Deserialize", "Morris Traversal"]) },
      { id: 6, title: "Graphs", emoji: "🕸️", topics: generateTopics(6, ["BFS & DFS", "Dijkstra's Algorithm", "Topological Sort", "Union Find", "Kruskal's MST", "Bellman-Ford", "Floyd-Warshall", "Cycle Detection in Graph"]) },
      { id: 7, title: "Dynamic Programming", emoji: "🧠", topics: generateTopics(7, ["Fibonacci Variants", "0/1 Knapsack", "Longest Common Subsequence", "Longest Increasing Subsequence", "Matrix Chain Multiplication", "Coin Change", "Edit Distance", "Partition Equal Subset"]) },
      { id: 8, title: "Recursion & Backtracking", emoji: "🔄", topics: generateTopics(8, ["Subset Generation", "Permutations", "N-Queens", "Sudoku Solver", "Rat in a Maze", "Word Search", "Combination Sum"]) },
      { id: 9, title: "Greedy Algorithms", emoji: "💰", topics: generateTopics(9, ["Activity Selection", "Fractional Knapsack", "Job Scheduling", "Huffman Coding", "Minimum Platforms", "Candy Distribution"]) },
      { id: 10, title: "Hashing", emoji: "#️⃣", topics: generateTopics(10, ["Hash Maps", "Hash Sets", "Two Sum", "Group Anagrams", "Longest Consecutive Sequence", "Subarray Sum Equals K"]) },
      { id: 11, title: "Heaps & Priority Queues", emoji: "⛰️", topics: generateTopics(11, ["Min Heap", "Max Heap", "Kth Largest Element", "Merge K Sorted Lists", "Top K Frequent Elements", "Median in Stream"]) },
      { id: 12, title: "Tries", emoji: "🌲", topics: generateTopics(12, ["Trie Implementation", "Word Search II", "Auto-Complete", "Longest Common Prefix", "Count Distinct Substrings"]) },
      { id: 13, title: "Segment Trees", emoji: "🎯", topics: generateTopics(13, ["Range Sum Query", "Range Min Query", "Lazy Propagation", "Interval Updates"]) },
      { id: 14, title: "Bit Manipulation", emoji: "🔢", topics: generateTopics(14, ["Single Number", "Power of Two", "Counting Bits", "XOR Queries", "Subset using Bits"]) },
      { id: 15, title: "Math & Number Theory", emoji: "🔣", topics: generateTopics(15, ["GCD & LCM", "Sieve of Eratosthenes", "Modular Arithmetic", "Fast Exponentiation", "Catalan Numbers"]) },
      { id: 16, title: "String Algorithms", emoji: "✏️", topics: generateTopics(16, ["KMP Algorithm", "Rabin-Karp", "Z-Algorithm", "Manacher's Algorithm", "Suffix Arrays"]) },
      { id: 17, title: "Advanced DP", emoji: "🧩", topics: generateTopics(17, ["DP on Trees", "DP with Bitmask", "Digit DP", "Profile DP", "SOS DP"]) },
      { id: 18, title: "Miscellaneous", emoji: "🎲", topics: generateTopics(18, ["Reservoir Sampling", "Bloom Filters", "Skip Lists", "Disjoint Set Union"]) },
    ],
  },
  {
    id: "dsa-quick-revision",
    title: "DSA Quick Revision",
    category: "DSA",
    categoryColor: "amber",
    stats: ["12 Modules", "70+ Rapid Topics", "12 Practice Tests"],
    syllabusLink: "https://docs.google.com/document/d/1d82DxUc3dg5N760Hx5a_xbsXu6MOQigT/edit",
    modules: [
      { id: 1, title: "Array Revision", emoji: "📊", topics: generateTopics(1, ["Array Basics Recap", "Subarray Problems", "Two Pointer Recap"]) },
      { id: 2, title: "String Revision", emoji: "✏️", topics: generateTopics(2, ["String Basics", "Pattern Matching Quick", "Palindrome Problems"]) },
      { id: 3, title: "Linked List Revision", emoji: "🔗", topics: generateTopics(3, ["LL Operations Recap", "Fast & Slow Pointer", "Merge & Sort LL"]) },
      { id: 4, title: "Stack & Queue Revision", emoji: "📚", topics: generateTopics(4, ["Stack Applications", "Queue Variants", "Monotonic Stack"]) },
      { id: 5, title: "Tree Revision", emoji: "🌳", topics: generateTopics(5, ["Tree Traversals Recap", "BST Properties", "Tree DP Basics"]) },
      { id: 6, title: "Graph Revision", emoji: "🕸️", topics: generateTopics(6, ["BFS/DFS Recap", "Shortest Path Recap", "MST Recap"]) },
      { id: 7, title: "DP Revision", emoji: "🧠", topics: generateTopics(7, ["1D DP Recap", "2D DP Recap", "Subsequence DP"]) },
      { id: 8, title: "Greedy Revision", emoji: "💰", topics: generateTopics(8, ["Greedy Patterns", "Interval Scheduling", "Activity Selection"]) },
      { id: 9, title: "Hashing Revision", emoji: "#️⃣", topics: generateTopics(9, ["HashMap Usage", "Frequency Count", "Window + Hash"]) },
      { id: 10, title: "Heap Revision", emoji: "⛰️", topics: generateTopics(10, ["Heap Basics Recap", "Top K Pattern", "Merge Sorted"]) },
      { id: 11, title: "Bit Manipulation Revision", emoji: "🔢", topics: generateTopics(11, ["Bit Tricks", "XOR Properties", "Bitmask DP"]) },
      { id: 12, title: "Math Revision", emoji: "🔣", topics: generateTopics(12, ["Number Theory Recap", "Combinatorics", "Probability"]) },
    ],
  },
  {
    id: "sql",
    title: "SQL",
    category: "Core CS",
    categoryColor: "blue",
    stats: ["12 Modules", "100+ Topics", "Quizzes & Practice"],
    syllabusLink: "https://docs.google.com/document/d/150oUq39t8c9EoCi1fkmtdXExFVwlhbeM/edit",
    modules: [
      { id: 1, title: "SQL Basics", emoji: "📝", topics: generateTopics(1, ["SELECT Queries", "WHERE Clause", "ORDER BY & LIMIT", "DISTINCT & Aliases"]) },
      { id: 2, title: "Filtering & Functions", emoji: "🔧", topics: generateTopics(2, ["AND, OR, NOT", "IN, BETWEEN, LIKE", "Aggregate Functions", "GROUP BY & HAVING"]) },
      { id: 3, title: "Joins", emoji: "🔗", topics: generateTopics(3, ["INNER JOIN", "LEFT & RIGHT JOIN", "FULL OUTER JOIN", "Self Join", "Cross Join"]) },
      { id: 4, title: "Subqueries", emoji: "🎯", topics: generateTopics(4, ["Scalar Subqueries", "Correlated Subqueries", "EXISTS & NOT EXISTS", "IN vs JOIN"]) },
      { id: 5, title: "Data Manipulation", emoji: "✏️", topics: generateTopics(5, ["INSERT", "UPDATE", "DELETE", "MERGE/UPSERT"]) },
      { id: 6, title: "DDL & Constraints", emoji: "🏗️", topics: generateTopics(6, ["CREATE TABLE", "ALTER TABLE", "Primary & Foreign Keys", "CHECK & UNIQUE"]) },
      { id: 7, title: "Advanced SQL", emoji: "🚀", topics: generateTopics(7, ["Window Functions", "CTEs", "Recursive Queries", "Pivoting Data"]) },
      { id: 8, title: "Indexing & Optimization", emoji: "⚡", topics: generateTopics(8, ["Index Types", "Query Execution Plan", "Query Optimization", "Covering Index"]) },
      { id: 9, title: "Transactions", emoji: "🔒", topics: generateTopics(9, ["ACID Properties", "Isolation Levels", "Deadlocks", "Savepoints"]) },
      { id: 10, title: "Views & Stored Procedures", emoji: "👁️", topics: generateTopics(10, ["Creating Views", "Materialized Views", "Stored Procedures", "Functions vs Procedures"]) },
      { id: 11, title: "Normalization", emoji: "📐", topics: generateTopics(11, ["1NF, 2NF, 3NF", "BCNF", "Denormalization", "Schema Design"]) },
      { id: 12, title: "Practice Problems", emoji: "💡", topics: generateTopics(12, ["Easy SQL Problems", "Medium SQL Problems", "Hard SQL Problems", "Interview Scenarios"]) },
    ],
  },
  {
    id: "lld",
    title: "LLD (Low Level Design)",
    category: "Design",
    categoryColor: "purple",
    stats: ["8 Modules", "46 Topics", "23 Patterns", "14 Projects"],
    syllabusLink: "https://docs.google.com/document/d/1HLE1aNPu8zTtQO0rFFKSDA6OnQmfieCH/edit",
    modules: [
      { id: 1, title: "OOP Principles", emoji: "🏗️", topics: generateTopics(1, ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism", "SOLID Principles"]) },
      { id: 2, title: "Creational Patterns", emoji: "🔨", topics: generateTopics(2, ["Singleton", "Factory Method", "Abstract Factory", "Builder", "Prototype"]) },
      { id: 3, title: "Structural Patterns", emoji: "🧱", topics: generateTopics(3, ["Adapter", "Bridge", "Composite", "Decorator", "Facade", "Proxy"]) },
      { id: 4, title: "Behavioral Patterns", emoji: "🎭", topics: generateTopics(4, ["Observer", "Strategy", "Command", "State", "Template Method", "Iterator", "Mediator"]) },
      { id: 5, title: "Real-World LLD Projects", emoji: "🚀", topics: generateTopics(5, ["Parking Lot System", "Library Management", "Elevator System", "Tic-Tac-Toe", "ATM Machine"]) },
      { id: 6, title: "Advanced LLD", emoji: "⚙️", topics: generateTopics(6, ["Cache System Design", "Rate Limiter", "URL Shortener", "File System Design"]) },
      { id: 7, title: "Concurrency Patterns", emoji: "🔄", topics: generateTopics(7, ["Producer-Consumer", "Reader-Writer Lock", "Thread Pool", "Semaphores"]) },
      { id: 8, title: "LLD Interview Practice", emoji: "🎯", topics: generateTopics(8, ["Snake & Ladder", "BookMyShow", "Splitwise", "Chess Game", "Vending Machine"]) },
    ],
  },
  {
    id: "hld",
    title: "HLD (High Level Design)",
    category: "Design",
    categoryColor: "purple",
    stats: ["12 Modules", "80+ Concepts", "10+ Case Studies"],
    syllabusLink: "https://docs.google.com/document/d/1r1uFse4__cT3d1UiQq9n5G7_g7p21w_l/edit",
    modules: [
      { id: 1, title: "System Design Basics", emoji: "🌐", topics: generateTopics(1, ["Scalability", "Availability", "Consistency", "CAP Theorem", "Load Balancing"]) },
      { id: 2, title: "Storage & Databases", emoji: "💾", topics: generateTopics(2, ["SQL vs NoSQL", "Sharding", "Replication", "Partitioning", "Caching Strategies"]) },
      { id: 3, title: "Networking", emoji: "🌍", topics: generateTopics(3, ["DNS", "CDN", "API Gateway", "WebSockets", "Long Polling"]) },
      { id: 4, title: "Distributed Systems", emoji: "🔗", topics: generateTopics(4, ["Consensus Algorithms", "Distributed Caching", "Message Queues", "Event-Driven Architecture"]) },
      { id: 5, title: "Case Study: URL Shortener", emoji: "🔗", topics: generateTopics(5, ["Requirements", "API Design", "Database Schema", "Scaling Strategy"]) },
      { id: 6, title: "Case Study: Twitter", emoji: "🐦", topics: generateTopics(6, ["Feed Generation", "Fan-out Strategy", "Caching Layer", "Search Service"]) },
      { id: 7, title: "Case Study: WhatsApp", emoji: "💬", topics: generateTopics(7, ["Message Delivery", "Group Messaging", "End-to-End Encryption", "Presence System"]) },
      { id: 8, title: "Case Study: YouTube", emoji: "▶️", topics: generateTopics(8, ["Video Upload Pipeline", "Transcoding", "CDN Strategy", "Recommendation Engine"]) },
      { id: 9, title: "Case Study: Uber", emoji: "🚗", topics: generateTopics(9, ["Location Tracking", "Matching Service", "Pricing Engine", "Map Service"]) },
      { id: 10, title: "Microservices", emoji: "🧩", topics: generateTopics(10, ["Service Discovery", "API Gateway Pattern", "Circuit Breaker", "Saga Pattern"]) },
      { id: 11, title: "Security & Auth", emoji: "🔐", topics: generateTopics(11, ["OAuth 2.0", "JWT", "Rate Limiting", "HTTPS & TLS"]) },
      { id: 12, title: "Mock Interviews", emoji: "🎤", topics: generateTopics(12, ["Design Instagram", "Design Dropbox", "Design Netflix", "Design Slack"]) },
    ],
  },
  {
    id: "os",
    title: "Operating Systems",
    category: "Core CS",
    categoryColor: "blue",
    stats: ["9 Modules", "55+ Topics", "9 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1rm7W-Du4rG4aGWKcwf2s1WQGsRrUu2LA/edit",
    modules: [
      { id: 1, title: "Introduction to OS", emoji: "🖥️", topics: generateTopics(1, ["What is an OS", "Types of OS", "System Calls", "OS Architecture"]) },
      { id: 2, title: "Process Management", emoji: "⚙️", topics: generateTopics(2, ["Process vs Thread", "Process States", "Context Switching", "IPC Mechanisms", "Multithreading"]) },
      { id: 3, title: "CPU Scheduling", emoji: "📅", topics: generateTopics(3, ["FCFS", "SJF", "Round Robin", "Priority Scheduling", "MLFQ"]) },
      { id: 4, title: "Synchronization", emoji: "🔄", topics: generateTopics(4, ["Race Conditions", "Mutex & Semaphore", "Deadlock", "Producer-Consumer", "Readers-Writers"]) },
      { id: 5, title: "Memory Management", emoji: "🧠", topics: generateTopics(5, ["Paging", "Segmentation", "Virtual Memory", "Page Replacement", "TLB"]) },
      { id: 6, title: "File Systems", emoji: "📁", topics: generateTopics(6, ["File Organization", "Directory Structure", "Allocation Methods", "Free Space Management"]) },
      { id: 7, title: "I/O Management", emoji: "🔌", topics: generateTopics(7, ["I/O Devices", "DMA", "Disk Scheduling", "RAID"]) },
      { id: 8, title: "Security & Protection", emoji: "🔒", topics: generateTopics(8, ["Access Control", "Authentication", "Encryption Basics", "Malware Types"]) },
      { id: 9, title: "Advanced Topics", emoji: "🚀", topics: generateTopics(9, ["Distributed OS", "Real-Time OS", "Virtualization", "Containerization"]) },
    ],
  },
  {
    id: "dbms",
    title: "DBMS",
    category: "Core CS",
    categoryColor: "blue",
    stats: ["14 Modules", "94 Topics", "14 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/12tnEAyuWBxMj8SvRyTyKkvRDTGlOzcOj/edit",
    modules: [
      { id: 1, title: "Introduction to DBMS", emoji: "📦", topics: generateTopics(1, ["What is DBMS", "File System vs DBMS", "DBMS Architecture", "Data Models"]) },
      { id: 2, title: "ER Modeling", emoji: "📐", topics: generateTopics(2, ["Entities & Attributes", "Relationships", "ER Diagrams", "Generalization & Specialization"]) },
      { id: 3, title: "Relational Model", emoji: "📊", topics: generateTopics(3, ["Relations", "Keys", "Relational Algebra", "Tuple Relational Calculus"]) },
      { id: 4, title: "SQL Fundamentals", emoji: "💻", topics: generateTopics(4, ["DDL & DML", "Aggregate Functions", "Joins", "Subqueries"]) },
      { id: 5, title: "Normalization", emoji: "📏", topics: generateTopics(5, ["Functional Dependencies", "1NF to 3NF", "BCNF", "Multivalued Dependencies"]) },
      { id: 6, title: "Transactions", emoji: "🔄", topics: generateTopics(6, ["ACID Properties", "Transaction States", "Serializability", "Conflict & View"]) },
      { id: 7, title: "Concurrency Control", emoji: "🔐", topics: generateTopics(7, ["Lock-Based Protocols", "Two-Phase Locking", "Timestamp Ordering", "MVCC"]) },
      { id: 8, title: "Recovery", emoji: "💾", topics: generateTopics(8, ["Log-Based Recovery", "Checkpoints", "Shadow Paging", "ARIES Algorithm"]) },
      { id: 9, title: "Indexing", emoji: "📑", topics: generateTopics(9, ["Primary & Secondary Index", "B-Trees", "B+ Trees", "Hashing"]) },
      { id: 10, title: "File Organization", emoji: "📁", topics: generateTopics(10, ["Heap Files", "Sorted Files", "Hashed Files", "Clustered Files"]) },
      { id: 11, title: "Query Processing", emoji: "⚡", topics: generateTopics(11, ["Query Parsing", "Optimization", "Execution Plans", "Cost Estimation"]) },
      { id: 12, title: "NoSQL", emoji: "🌐", topics: generateTopics(12, ["Key-Value Stores", "Document Databases", "Column Family", "Graph Databases"]) },
      { id: 13, title: "Distributed Databases", emoji: "🔗", topics: generateTopics(13, ["Fragmentation", "Replication", "CAP Theorem", "Two-Phase Commit"]) },
      { id: 14, title: "Interview Questions", emoji: "🎯", topics: generateTopics(14, ["Top 50 DBMS Questions", "Scenario-Based Questions", "Design Questions"]) },
    ],
  },
  {
    id: "cn",
    title: "Computer Networks",
    category: "Core CS",
    categoryColor: "blue",
    stats: ["10 Modules", "55+ Topics", "10 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1RDmmhriw4muhmDfuaVFlFdb0oB88afgC/edit",
    modules: [
      { id: 1, title: "Network Basics", emoji: "🌐", topics: generateTopics(1, ["Types of Networks", "Network Topologies", "OSI Model", "TCP/IP Model"]) },
      { id: 2, title: "Physical Layer", emoji: "🔌", topics: generateTopics(2, ["Transmission Media", "Multiplexing", "Switching Techniques"]) },
      { id: 3, title: "Data Link Layer", emoji: "🔗", topics: generateTopics(3, ["Framing", "Error Detection", "Flow Control", "MAC Protocols"]) },
      { id: 4, title: "Network Layer", emoji: "🗺️", topics: generateTopics(4, ["IP Addressing", "Subnetting", "Routing Algorithms", "IPv6"]) },
      { id: 5, title: "Transport Layer", emoji: "📦", topics: generateTopics(5, ["TCP vs UDP", "Three-Way Handshake", "Congestion Control", "Flow Control"]) },
      { id: 6, title: "Application Layer", emoji: "📱", topics: generateTopics(6, ["HTTP/HTTPS", "DNS", "SMTP & FTP", "DHCP"]) },
      { id: 7, title: "Network Security", emoji: "🔒", topics: generateTopics(7, ["Firewalls", "VPN", "SSL/TLS", "Encryption"]) },
      { id: 8, title: "Wireless Networks", emoji: "📡", topics: generateTopics(8, ["Wi-Fi", "Bluetooth", "Cellular Networks", "IoT"]) },
      { id: 9, title: "Socket Programming", emoji: "🔧", topics: generateTopics(9, ["TCP Sockets", "UDP Sockets", "Client-Server Model"]) },
      { id: 10, title: "Interview Prep", emoji: "🎯", topics: generateTopics(10, ["Top CN Questions", "Scenario-Based", "Protocol Comparisons"]) },
    ],
  },
  {
    id: "oops",
    title: "Object-Oriented Programming",
    category: "Core CS",
    categoryColor: "blue",
    stats: ["6 Modules", "30+ Topics", "Quizzes & Practice"],
    syllabusLink: "https://docs.google.com/document/d/1aLhTnSbuVO9U-mY_CHWg7R1yozinvRB5/edit",
    modules: [
      { id: 1, title: "OOP Basics", emoji: "🏗️", topics: generateTopics(1, ["Classes & Objects", "Constructors & Destructors", "Access Modifiers", "Static Members"]) },
      { id: 2, title: "Inheritance", emoji: "🧬", topics: generateTopics(2, ["Single Inheritance", "Multiple Inheritance", "Multilevel Inheritance", "Diamond Problem"]) },
      { id: 3, title: "Polymorphism", emoji: "🎭", topics: generateTopics(3, ["Method Overloading", "Method Overriding", "Runtime Polymorphism", "Virtual Functions"]) },
      { id: 4, title: "Abstraction & Encapsulation", emoji: "📦", topics: generateTopics(4, ["Abstract Classes", "Interfaces", "Encapsulation Best Practices", "Getters & Setters"]) },
      { id: 5, title: "Advanced OOP", emoji: "🚀", topics: generateTopics(5, ["Design Principles (SOLID)", "Composition vs Inheritance", "Dependency Injection", "Exception Handling"]) },
      { id: 6, title: "OOP Interview Questions", emoji: "🎯", topics: generateTopics(6, ["Top 50 OOP Questions", "Code-Based Questions", "Scenario Design", "Language-Specific Differences"]) },
    ],
  },
  {
    id: "logical-reasoning",
    title: "Logical Reasoning",
    category: "Aptitude",
    categoryColor: "green",
    stats: ["12 Modules", "85+ Topics", "12 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1HGDi3pm7PjTg_g5p3_qs_RIGUf39yIIS/edit",
    modules: [
      { id: 1, title: "Number Series", emoji: "🔢", topics: generateTopics(1, ["Arithmetic Series", "Geometric Series", "Mixed Series", "Pattern Recognition"]) },
      { id: 2, title: "Coding-Decoding", emoji: "🔐", topics: generateTopics(2, ["Letter Coding", "Number Coding", "Substitution Coding"]) },
      { id: 3, title: "Blood Relations", emoji: "👨‍👩‍👧", topics: generateTopics(3, ["Family Tree Problems", "Coded Blood Relations", "Mixed Problems"]) },
      { id: 4, title: "Direction Sense", emoji: "🧭", topics: generateTopics(4, ["Basic Directions", "Shadow Problems", "Complex Navigation"]) },
      { id: 5, title: "Syllogisms", emoji: "📖", topics: generateTopics(5, ["All/Some/No Statements", "Venn Diagram Method", "Possibility Cases"]) },
      { id: 6, title: "Seating Arrangement", emoji: "🪑", topics: generateTopics(6, ["Linear Arrangement", "Circular Arrangement", "Complex Arrangements"]) },
      { id: 7, title: "Puzzles", emoji: "🧩", topics: generateTopics(7, ["Floor-Based Puzzles", "Scheduling Puzzles", "Distribution Puzzles"]) },
      { id: 8, title: "Data Sufficiency", emoji: "📊", topics: generateTopics(8, ["Statement Analysis", "Combined Sufficiency", "Trick Questions"]) },
      { id: 9, title: "Inequalities", emoji: "⚖️", topics: generateTopics(9, ["Coded Inequalities", "Direct Inequalities", "Mixed Problems"]) },
      { id: 10, title: "Input-Output", emoji: "🔄", topics: generateTopics(10, ["Machine Input", "Word Rearrangement", "Number Rearrangement"]) },
      { id: 11, title: "Cubes & Dice", emoji: "🎲", topics: generateTopics(11, ["Painted Cubes", "Dice Orientation", "Combined Problems"]) },
      { id: 12, title: "Mock Tests", emoji: "📝", topics: generateTopics(12, ["Practice Set 1", "Practice Set 2", "Practice Set 3", "Full Mock Test"]) },
    ],
  },
  {
    id: "quantitative-aptitude",
    title: "Quantitative Aptitude",
    category: "Aptitude",
    categoryColor: "green",
    stats: ["14 Modules", "110+ Topics", "14 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1_YOcED3mV_HXoIfJpXPbDFjM9gd7eZ1y/edit",
    modules: [
      { id: 1, title: "Number System", emoji: "🔢", topics: generateTopics(1, ["Divisibility", "HCF & LCM", "Remainder Theorem", "Factors"]) },
      { id: 2, title: "Percentages", emoji: "📊", topics: generateTopics(2, ["Basic Percentages", "Successive Percentages", "Population Problems"]) },
      { id: 3, title: "Profit & Loss", emoji: "💰", topics: generateTopics(3, ["Basic P&L", "Discount", "Marked Price", "Successive Discounts"]) },
      { id: 4, title: "Simple & Compound Interest", emoji: "🏦", topics: generateTopics(4, ["Simple Interest", "Compound Interest", "Mixed Problems"]) },
      { id: 5, title: "Ratio & Proportion", emoji: "⚖️", topics: generateTopics(5, ["Ratios", "Proportions", "Mixture & Alligation"]) },
      { id: 6, title: "Time & Work", emoji: "⏱️", topics: generateTopics(6, ["Basic Work Problems", "Pipes & Cisterns", "Efficiency Problems"]) },
      { id: 7, title: "Speed, Time & Distance", emoji: "🚂", topics: generateTopics(7, ["Basic STD", "Trains", "Boats & Streams", "Relative Speed"]) },
      { id: 8, title: "Averages", emoji: "📈", topics: generateTopics(8, ["Weighted Average", "Running Average", "Age Problems"]) },
      { id: 9, title: "Algebra", emoji: "🔣", topics: generateTopics(9, ["Linear Equations", "Quadratic Equations", "Inequalities"]) },
      { id: 10, title: "Geometry", emoji: "📐", topics: generateTopics(10, ["Triangles", "Circles", "Quadrilaterals", "Coordinate Geometry"]) },
      { id: 11, title: "Permutation & Combination", emoji: "🎯", topics: generateTopics(11, ["Permutations", "Combinations", "Circular Permutations"]) },
      { id: 12, title: "Probability", emoji: "🎲", topics: generateTopics(12, ["Basic Probability", "Conditional Probability", "Bayes' Theorem"]) },
      { id: 13, title: "Data Interpretation", emoji: "📉", topics: generateTopics(13, ["Tables", "Bar Graphs", "Pie Charts", "Line Graphs"]) },
      { id: 14, title: "Practice Tests", emoji: "📝", topics: generateTopics(14, ["Set 1", "Set 2", "Set 3", "Full Mock"]) },
    ],
  },
  {
    id: "verbal-ability",
    title: "Verbal Ability",
    category: "Aptitude",
    categoryColor: "green",
    stats: ["12 Modules", "95+ Topics", "12 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1bAc08AA1mkXDa2vkKr1hiRgtO4zXMVHS/edit",
    modules: [
      { id: 1, title: "Reading Comprehension", emoji: "📖", topics: generateTopics(1, ["Main Idea", "Inference Questions", "Tone & Purpose", "Vocabulary in Context"]) },
      { id: 2, title: "Grammar", emoji: "✏️", topics: generateTopics(2, ["Subject-Verb Agreement", "Tenses", "Articles", "Prepositions"]) },
      { id: 3, title: "Sentence Correction", emoji: "🔧", topics: generateTopics(3, ["Error Spotting", "Sentence Improvement", "Parallelism"]) },
      { id: 4, title: "Vocabulary", emoji: "📚", topics: generateTopics(4, ["Synonyms", "Antonyms", "Analogies", "One-Word Substitutions"]) },
      { id: 5, title: "Para Jumbles", emoji: "🔀", topics: generateTopics(5, ["Sentence Rearrangement", "Paragraph Completion", "Coherence"]) },
      { id: 6, title: "Fill in the Blanks", emoji: "📝", topics: generateTopics(6, ["Single Blank", "Double Blank", "Cloze Test"]) },
      { id: 7, title: "Idioms & Phrases", emoji: "💬", topics: generateTopics(7, ["Common Idioms", "Phrasal Verbs", "Proverbs"]) },
      { id: 8, title: "Critical Reasoning", emoji: "🧠", topics: generateTopics(8, ["Strengthen/Weaken", "Assumption", "Conclusion"]) },
      { id: 9, title: "Precis Writing", emoji: "📄", topics: generateTopics(9, ["Summary Techniques", "Key Point Extraction", "Practice"]) },
      { id: 10, title: "Letter & Email Writing", emoji: "✉️", topics: generateTopics(10, ["Formal Letters", "Informal Letters", "Email Etiquette"]) },
      { id: 11, title: "Essay Writing", emoji: "📰", topics: generateTopics(11, ["Structure", "Common Topics", "Practice Essays"]) },
      { id: 12, title: "Mock Tests", emoji: "🎯", topics: generateTopics(12, ["Verbal Set 1", "Verbal Set 2", "Full Verbal Mock"]) },
    ],
  },
  {
    id: "hr-interview",
    title: "HR Interview Preparation",
    category: "Soft Skills",
    categoryColor: "rose",
    stats: ["10 Modules", "120+ Questions", "Mock Interviews"],
    syllabusLink: "https://docs.google.com/document/d/16rA_MLBenJ3i7KyI7uM-AY_NZWespEAf/edit",
    modules: [
      { id: 1, title: "Introduction & Self-Presentation", emoji: "👋", topics: generateTopics(1, ["Tell Me About Yourself", "Walk Me Through Your Resume", "Elevator Pitch", "First Impressions"]) },
      { id: 2, title: "Strengths & Weaknesses", emoji: "💪", topics: generateTopics(2, ["Identifying Strengths", "Framing Weaknesses", "STAR Method", "Real Examples"]) },
      { id: 3, title: "Behavioral Questions", emoji: "🎭", topics: generateTopics(3, ["Leadership Examples", "Teamwork Scenarios", "Conflict Resolution", "Failure & Learning"]) },
      { id: 4, title: "Technical HR Questions", emoji: "💻", topics: generateTopics(4, ["Why This Company?", "Why This Role?", "Career Goals", "Salary Negotiation"]) },
      { id: 5, title: "Situational Questions", emoji: "🎯", topics: generateTopics(5, ["Pressure Handling", "Deadline Management", "Priority Setting", "Ethical Dilemmas"]) },
      { id: 6, title: "Company Research", emoji: "🔍", topics: generateTopics(6, ["Researching Companies", "Understanding Culture", "Product Knowledge", "Industry Awareness"]) },
      { id: 7, title: "Communication Skills", emoji: "🗣️", topics: generateTopics(7, ["Body Language", "Active Listening", "Clarity of Speech", "Confidence Building"]) },
      { id: 8, title: "Group Discussion", emoji: "👥", topics: generateTopics(8, ["GD Techniques", "Leading a GD", "Counter Arguments", "Summarizing"]) },
      { id: 9, title: "Resume-Based Questions", emoji: "📄", topics: generateTopics(9, ["Project Discussion", "Explaining Gaps", "Skill Justification", "Academic Questions"]) },
      { id: 10, title: "Mock HR Rounds", emoji: "🎤", topics: generateTopics(10, ["Mock Round 1", "Mock Round 2", "Mock Round 3", "Feedback Analysis"]) },
    ],
  },
  {
    id: "company-tracks",
    title: "Company-Specific Tracks",
    category: "Soft Skills",
    categoryColor: "rose",
    stats: ["8 Tracks", "Structured Roadmaps", "Mock Tests"],
    syllabusLink: "https://docs.google.com/document/d/1RwsM9xQY5ojMueTdtU8EkU1O2mqhnlQB/edit",
    modules: [
      { id: 1, title: "TCS Preparation", emoji: "🏢", topics: generateTopics(1, ["TCS NQT Pattern", "Aptitude for TCS", "Coding Round Tips", "Interview Experience"]) },
      { id: 2, title: "Infosys Preparation", emoji: "🏢", topics: generateTopics(2, ["InfyTQ Pattern", "Pseudo Code Questions", "Infosys SP/DSE", "Hands-on Programming"]) },
      { id: 3, title: "Wipro Preparation", emoji: "🏢", topics: generateTopics(3, ["NLTH Pattern", "Wipro Coding Round", "Aptitude Focus Areas", "Essay Writing"]) },
      { id: 4, title: "Cognizant Preparation", emoji: "🏢", topics: generateTopics(4, ["GenC Pattern", "Automata Fix", "Communication Test", "Interview Tips"]) },
      { id: 5, title: "Capgemini Preparation", emoji: "🏢", topics: generateTopics(5, ["Game-Based Aptitude", "Pseudo Code", "Coding Assessment", "Technical Interview"]) },
      { id: 6, title: "Accenture Preparation", emoji: "🏢", topics: generateTopics(6, ["Cognitive Assessment", "Coding Test", "Communication Assessment", "Interview Round"]) },
      { id: 7, title: "Amazon/FAANG Prep", emoji: "🌟", topics: generateTopics(7, ["Leadership Principles", "DSA Focus Areas", "System Design Basics", "Behavioral Round"]) },
      { id: 8, title: "Google/Microsoft Prep", emoji: "🌟", topics: generateTopics(8, ["Problem Solving Approach", "Coding Interview Pattern", "System Design Round", "Culture Fit"]) },
    ],
  },
];

// Map from course card index to course ID
export const courseIdMap: Record<number, string> = {};
allCourses.forEach((c, i) => { courseIdMap[i] = c.id; });

export const getCourseById = (id: string): Course | undefined => allCourses.find(c => c.id === id);
