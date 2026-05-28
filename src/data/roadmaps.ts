export interface RoadmapTopic {
  id: string;
  title: string;
  time: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export interface RoadmapWeek {
  id: string;
  title: string;
  topics: RoadmapTopic[];
}

export interface Roadmap {
  slug: string;
  title: string;
  description: string;
  weeks: RoadmapWeek[];
}

const w = (id: string, title: string, topics: [string, string, "Easy" | "Medium" | "Hard"][]): RoadmapWeek => ({
  id,
  title,
  topics: topics.map(([t, time, difficulty], i) => ({ id: `${id}-${i}`, title: t, time, difficulty })),
});

export const roadmaps: Roadmap[] = [
  {
    slug: "dsa-mastery",
    title: "DSA Mastery — 12 Weeks",
    description: "Master all major DSA topics from arrays to graphs and dynamic programming.",
    weeks: [
      w("w1", "Week 1: Arrays & Strings", [
        ["Two Pointer technique", "2h", "Medium"],
        ["Sliding Window pattern", "2h", "Medium"],
        ["Prefix Sum arrays", "1h", "Easy"],
        ["Kadane's algorithm (max subarray)", "1h", "Medium"],
        ["Dutch National Flag (sort 0s,1s,2s)", "1h", "Easy"],
        ["Array rotation techniques", "1h", "Easy"],
        ["String manipulation basics", "1.5h", "Easy"],
        ["Anagram detection", "45m", "Easy"],
        ["Palindrome check variants", "45m", "Easy"],
        ["Longest common prefix", "1h", "Easy"],
        ["String compression", "1h", "Medium"],
        ["Minimum window substring", "2h", "Hard"],
        ["Valid parentheses", "45m", "Easy"],
        ["Trapping rain water", "1.5h", "Hard"],
      ]),
      w("w2", "Week 2: Searching & Sorting", [
        ["Binary search (standard)", "1h", "Easy"],
        ["Binary search on answer", "2h", "Medium"],
        ["Search in rotated sorted array", "1.5h", "Medium"],
        ["Find first/last occurrence", "1h", "Medium"],
        ["Bubble/Selection/Insertion sort", "1h", "Easy"],
        ["Merge sort (divide & conquer)", "2h", "Medium"],
        ["Quick sort and partition", "2h", "Medium"],
        ["Counting sort (for bounded input)", "1h", "Easy"],
        ["K-th largest element", "1.5h", "Medium"],
        ["Meeting rooms / interval merge", "2h", "Medium"],
      ]),
      w("w3", "Week 3: Linked Lists", [
        ["Singly LL: insert, delete, traverse", "1.5h", "Easy"],
        ["Reverse a linked list", "45m", "Easy"],
        ["Detect cycle (Floyd's algorithm)", "1.5h", "Medium"],
        ["Find cycle start", "1.5h", "Medium"],
        ["Merge two sorted lists", "1h", "Easy"],
        ["Merge K sorted lists", "2h", "Hard"],
        ["Find middle of linked list", "30m", "Easy"],
        ["Remove Nth node from end", "1h", "Medium"],
        ["Intersection of two lists", "1h", "Medium"],
        ["Palindrome linked list", "1.5h", "Medium"],
        ["Copy list with random pointer", "2h", "Hard"],
        ["Flatten a multilevel LL", "2h", "Hard"],
      ]),
      w("w4", "Week 4: Stacks & Queues", [
        ["Stack: push/pop/peek, min-stack", "1h", "Easy"],
        ["Queue using two stacks", "1h", "Medium"],
        ["Valid parentheses (extended)", "30m", "Easy"],
        ["Daily temperatures (monotonic stack)", "1.5h", "Medium"],
        ["Largest rectangle in histogram", "2h", "Hard"],
        ["Sliding window maximum", "2h", "Hard"],
        ["Implement LRU Cache", "2.5h", "Hard"],
        ["Next greater element", "1.5h", "Medium"],
        ["Evaluate reverse Polish notation", "1h", "Medium"],
        ["Decode string", "1.5h", "Medium"],
      ]),
      w("w5", "Week 5: Trees Part 1", [
        ["Binary tree traversals (in/pre/post)", "1.5h", "Easy"],
        ["Level order traversal (BFS)", "1.5h", "Medium"],
        ["Height of binary tree", "30m", "Easy"],
        ["Diameter of binary tree", "1.5h", "Medium"],
        ["Lowest Common Ancestor", "1.5h", "Medium"],
        ["Path sum problems", "2h", "Medium"],
        ["Symmetric tree check", "1h", "Easy"],
        ["Invert binary tree", "30m", "Easy"],
        ["Binary tree to DLL", "2h", "Hard"],
        ["Serialize and deserialize BT", "2.5h", "Hard"],
        ["Zigzag level order", "1.5h", "Medium"],
        ["Right side view", "1.5h", "Medium"],
      ]),
      w("w6", "Week 6: Trees Part 2 — BST & Heaps", [
        ["BST: insert, delete, search", "1.5h", "Easy"],
        ["Validate BST", "1.5h", "Medium"],
        ["Kth smallest in BST", "1h", "Medium"],
        ["BST to sorted array & back", "1.5h", "Medium"],
        ["Min/Max heap operations", "1.5h", "Medium"],
        ["K largest elements using heap", "1.5h", "Medium"],
        ["Merge K sorted arrays", "2h", "Hard"],
        ["Top K frequent elements", "1.5h", "Medium"],
        ["Find median from data stream", "2.5h", "Hard"],
        ["Heap sort", "1.5h", "Medium"],
      ]),
      w("w7", "Week 7: Graphs", [
        ["Graph representation (adj list/matrix)", "1h", "Easy"],
        ["BFS traversal", "1.5h", "Medium"],
        ["DFS traversal", "1.5h", "Medium"],
        ["Number of islands", "1.5h", "Medium"],
        ["Connected components", "1h", "Medium"],
        ["Detect cycle (directed + undirected)", "2h", "Medium"],
        ["Topological sort (DFS + Kahn's)", "2h", "Medium"],
        ["Shortest path: BFS unweighted", "1.5h", "Medium"],
        ["Dijkstra's algorithm", "2.5h", "Hard"],
        ["Bellman-Ford", "2h", "Hard"],
        ["Floyd-Warshall", "2h", "Hard"],
        ["MST (Kruskal/Prim)", "2.5h", "Hard"],
        ["Union-Find (DSU)", "2h", "Medium"],
        ["Course schedule (topology)", "1.5h", "Medium"],
      ]),
      w("w8", "Week 8: Dynamic Programming Part 1", [
        ["Fibonacci (memo + tabulation)", "1.5h", "Easy"],
        ["Climbing stairs", "30m", "Easy"],
        ["House robber", "1h", "Medium"],
        ["Jump game", "1.5h", "Medium"],
        ["Coin change", "1.5h", "Medium"],
        ["Longest increasing subsequence", "2h", "Medium"],
        ["0/1 Knapsack", "2h", "Hard"],
        ["Subset sum", "2h", "Medium"],
        ["Partition equal subset sum", "2h", "Medium"],
        ["Target sum", "1.5h", "Medium"],
        ["Minimum path sum in grid", "1.5h", "Medium"],
        ["Unique paths", "1h", "Medium"],
      ]),
      w("w9", "Week 9: DP Part 2", [
        ["Longest common subsequence", "2h", "Hard"],
        ["Longest common substring", "1.5h", "Medium"],
        ["Edit distance", "2h", "Hard"],
        ["Matrix chain multiplication", "2.5h", "Hard"],
        ["Palindromic substrings", "2h", "Medium"],
        ["Burst balloons", "2.5h", "Hard"],
        ["Word break", "2h", "Medium"],
        ["Decode ways", "1.5h", "Medium"],
        ["Best time to buy/sell stock variants", "2h", "Medium"],
        ["Wildcard matching", "2.5h", "Hard"],
      ]),
      w("w10", "Week 10: Hashing & Advanced", [
        ["Two sum with HashMap", "30m", "Easy"],
        ["Subarray sum equals K", "1.5h", "Medium"],
        ["Longest subarray with sum K", "1.5h", "Medium"],
        ["Group anagrams", "1h", "Medium"],
        ["4Sum / kSum pattern", "2h", "Hard"],
        ["Count distinct elements in window", "2h", "Hard"],
        ["Trie: insert, search, startsWith", "2h", "Medium"],
        ["Implement Trie for word search", "2h", "Hard"],
      ]),
      w("w11", "Week 11: Backtracking", [
        ["Subsets / Power set", "1.5h", "Medium"],
        ["Permutations", "1.5h", "Medium"],
        ["Combinations", "1.5h", "Medium"],
        ["N-Queens", "2h", "Hard"],
        ["Sudoku solver", "2.5h", "Hard"],
        ["Word search in grid", "2h", "Medium"],
        ["Combination sum", "1.5h", "Medium"],
        ["Letter combinations of phone number", "1h", "Medium"],
      ]),
      w("w12", "Week 12: Mock Interviews & Revision", [
        ["Full mock: Array + String problems", "3h", "Hard"],
        ["Full mock: Trees + Graphs", "3h", "Hard"],
        ["Full mock: DP patterns", "3h", "Hard"],
        ["Company-specific OA simulation", "2h", "Medium"],
        ["Complexity analysis review", "1.5h", "Medium"],
        ["Final revision: weak areas", "3h", "Medium"],
      ]),
    ],
  },
  {
    slug: "web-dev",
    title: "Web Development — MERN (16 weeks)",
    description: "Full-stack MERN from HTML to deployed apps.",
    weeks: [
      w("w1", "HTML & CSS Deep Dive", [["Semantic HTML5", "2h", "Easy"], ["Flexbox & Grid", "3h", "Medium"], ["Responsive design", "2h", "Medium"], ["Tailwind CSS", "3h", "Medium"]]),
      w("w2", "JavaScript Mastery", [["ES6+ features", "2h", "Medium"], ["Closures & hoisting", "1.5h", "Medium"], ["Promises & async/await", "2h", "Medium"], ["DOM manipulation", "1.5h", "Easy"]]),
      w("w3", "React Fundamentals", [["JSX & components", "2h", "Easy"], ["Props & state", "1.5h", "Easy"], ["Hooks", "3h", "Medium"], ["React Router", "1.5h", "Medium"]]),
      w("w4", "Node + Express", [["Express routing", "2h", "Medium"], ["REST API design", "2h", "Medium"], ["JWT auth", "2h", "Hard"]]),
      w("w5", "MongoDB", [["CRUD with Mongoose", "2h", "Medium"], ["Schema design", "1.5h", "Medium"], ["Aggregation", "2h", "Hard"]]),
      w("w6", "Capstone — E-commerce", [["Plan & schema", "3h", "Medium"], ["Build frontend", "8h", "Medium"], ["Build backend", "8h", "Hard"], ["Deploy", "2h", "Medium"]]),
    ],
  },
  {
    slug: "ml-ai",
    title: "ML/AI — 20 Weeks",
    description: "From Python basics to deep learning and deployment.",
    weeks: [
      w("w1", "Python for ML", [["NumPy", "2h", "Easy"], ["Pandas", "3h", "Medium"], ["Matplotlib", "1.5h", "Easy"]]),
      w("w2", "Math Foundation", [["Linear algebra", "3h", "Medium"], ["Probability", "2h", "Medium"], ["Calculus basics", "2h", "Medium"]]),
      w("w3", "Supervised Learning", [["Linear regression", "2h", "Medium"], ["Logistic regression", "1.5h", "Medium"], ["Decision trees", "2h", "Medium"], ["Random forests", "2h", "Medium"]]),
      w("w4", "Neural Networks", [["Perceptrons", "2h", "Medium"], ["Backpropagation", "3h", "Hard"], ["TensorFlow basics", "3h", "Medium"]]),
      w("w5", "Deep Learning", [["CNNs", "3h", "Hard"], ["RNNs / LSTMs", "3h", "Hard"], ["Transfer learning", "2h", "Medium"]]),
    ],
  },
  {
    slug: "core-cs",
    title: "Core CS — OS+DBMS+CN+OOP (10 weeks)",
    description: "Must-know fundamentals for placements.",
    weeks: [
      w("w1", "OS — Processes", [["Process vs thread", "1h", "Easy"], ["Scheduling algorithms", "2h", "Medium"], ["Deadlocks", "2h", "Medium"]]),
      w("w2", "OS — Memory", [["Paging & segmentation", "2h", "Medium"], ["Virtual memory", "1.5h", "Medium"], ["Page replacement", "1.5h", "Medium"]]),
      w("w3", "DBMS Basics", [["ER diagrams", "1.5h", "Easy"], ["Normalization", "2h", "Medium"], ["SQL joins", "2h", "Medium"]]),
      w("w4", "DBMS Transactions", [["ACID properties", "1h", "Medium"], ["Concurrency control", "2h", "Hard"]]),
      w("w5", "Networks", [["OSI & TCP/IP", "2h", "Medium"], ["TCP vs UDP", "1h", "Easy"], ["DNS, HTTP, HTTPS", "1.5h", "Medium"]]),
      w("w6", "OOP", [["4 pillars", "1.5h", "Easy"], ["SOLID principles", "2h", "Medium"], ["Design patterns", "3h", "Hard"]]),
    ],
  },
  {
    slug: "sql",
    title: "SQL Mastery — 6 Weeks",
    description: "From basics to window functions and query optimization.",
    weeks: [
      w("w1", "SQL Basics", [["SELECT, WHERE, ORDER BY", "1h", "Easy"], ["Aggregates & GROUP BY", "1.5h", "Easy"], ["HAVING vs WHERE", "1h", "Easy"]]),
      w("w2", "Joins", [["INNER & OUTER joins", "1.5h", "Medium"], ["Self join", "1h", "Medium"], ["CROSS join", "30m", "Easy"]]),
      w("w3", "Subqueries", [["Scalar & correlated", "2h", "Medium"], ["EXISTS vs IN", "1h", "Medium"]]),
      w("w4", "Window Functions", [["ROW_NUMBER, RANK, DENSE_RANK", "2h", "Hard"], ["LAG / LEAD", "1.5h", "Hard"]]),
      w("w5", "Optimization", [["Indexes", "1.5h", "Medium"], ["EXPLAIN plans", "1.5h", "Hard"]]),
      w("w6", "Practice", [["LeetCode SQL 50", "5h", "Medium"]]),
    ],
  },
  {
    slug: "aptitude",
    title: "Aptitude — 4 Weeks",
    description: "Quant, logical, verbal — campus exam ready.",
    weeks: [
      w("w1", "Quant — Numbers", [["Percentages", "1h", "Easy"], ["Profit & loss", "1h", "Easy"], ["Time & work", "1.5h", "Medium"], ["Time & distance", "1.5h", "Medium"]]),
      w("w2", "Quant — Advanced", [["Averages & ratios", "1h", "Easy"], ["Pipes & cisterns", "1h", "Medium"], ["Probability", "1.5h", "Medium"]]),
      w("w3", "Logical Reasoning", [["Series & coding", "1h", "Easy"], ["Blood relations", "1h", "Easy"], ["Seating arrangement", "1.5h", "Medium"]]),
      w("w4", "Verbal", [["Reading comprehension", "1.5h", "Medium"], ["Sentence correction", "1h", "Easy"]]),
    ],
  },
  {
    slug: "system-design",
    title: "System Design — 8 Weeks",
    description: "Scalability, caching, sharding, microservices.",
    weeks: [
      w("w1", "Fundamentals", [["CAP theorem", "1h", "Medium"], ["Horizontal vs vertical scaling", "1h", "Easy"], ["Load balancing", "1.5h", "Medium"]]),
      w("w2", "Databases", [["SQL vs NoSQL", "1h", "Easy"], ["Sharding", "2h", "Hard"], ["Replication", "1.5h", "Medium"]]),
      w("w3", "Caching", [["Redis basics", "1.5h", "Medium"], ["Cache strategies", "1.5h", "Medium"]]),
      w("w4", "Case studies", [["URL shortener", "2h", "Medium"], ["News feed", "2h", "Hard"], ["Chat system", "2h", "Hard"]]),
    ],
  },
  {
    slug: "lld",
    title: "Low-Level Design — 8 Weeks",
    description: "OOP design patterns and machine coding rounds.",
    weeks: [
      w("w1", "OOP Refresher", [["Encapsulation & abstraction", "1h", "Easy"], ["Inheritance & polymorphism", "1.5h", "Medium"]]),
      w("w2", "SOLID", [["Single responsibility", "1h", "Medium"], ["Open/closed", "1h", "Medium"], ["DIP", "1h", "Hard"]]),
      w("w3", "Creational patterns", [["Singleton", "1h", "Medium"], ["Factory", "1.5h", "Medium"], ["Builder", "1.5h", "Medium"]]),
      w("w4", "Behavioral patterns", [["Observer", "1.5h", "Medium"], ["Strategy", "1.5h", "Medium"], ["Command", "1h", "Medium"]]),
      w("w5", "Machine coding cases", [["Parking lot", "3h", "Hard"], ["BookMyShow", "3h", "Hard"], ["Splitwise", "3h", "Hard"]]),
    ],
  },
  {
    slug: "devops",
    title: "DevOps — 10 Weeks",
    description: "Git, Docker, CI/CD, cloud basics.",
    weeks: [
      w("w1", "Git", [["Basics", "1h", "Easy"], ["Branching", "1h", "Easy"], ["Rebase & merge", "1.5h", "Medium"]]),
      w("w2", "Docker", [["Containers & images", "2h", "Medium"], ["Dockerfile", "1.5h", "Medium"], ["Compose", "1.5h", "Medium"]]),
      w("w3", "CI/CD", [["GitHub Actions", "2h", "Medium"], ["Pipelines", "1.5h", "Medium"]]),
      w("w4", "Cloud", [["AWS basics", "3h", "Medium"], ["EC2, S3, RDS", "2h", "Medium"]]),
    ],
  },
  {
    slug: "competitive-programming",
    title: "Competitive Programming — 24 Weeks",
    description: "Codeforces, ICPC-style problem solving.",
    weeks: [
      w("w1", "Basics", [["I/O & complexity", "1h", "Easy"], ["STL essentials", "2h", "Medium"]]),
      w("w2", "Math", [["GCD/LCM", "1h", "Medium"], ["Modular arithmetic", "2h", "Hard"], ["Sieve of Eratosthenes", "1.5h", "Medium"]]),
      w("w3", "Number theory", [["Modular exponentiation", "1.5h", "Hard"], ["Euler's totient", "2h", "Hard"]]),
      w("w4", "Advanced data structures", [["Segment tree", "3h", "Hard"], ["Fenwick tree", "2h", "Hard"], ["Sparse table", "2h", "Hard"]]),
    ],
  },
];

export const getRoadmap = (slug: string) => roadmaps.find((r) => r.slug === slug);
