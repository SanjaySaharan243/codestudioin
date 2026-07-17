import {
  Brain, Globe, Cpu, Server, BookOpen, Database, Calculator,
  Wrench, Cloud, Swords, Code, BarChart3, Laptop,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type DifficultyLevel = "Easy" | "Easy-Medium" | "Medium" | "Hard";

export interface SyllabusModule {
  title: string;
  topics: string[];
}

export interface RoadmapCard {
  slug: string;
  title: string;
  icon: LucideIcon;
  category: string;
  description: string;
  duration: string;
  difficulty: DifficultyLevel;
  goal: string;
  prereq: string;
  color: string;
  bgColor: string;
  borderColor: string;
  syllabus: SyllabusModule[];
  outcomes?: string[];
  resources?: { label: string; href: string }[];
}

export const roadmapCards: RoadmapCard[] = [
  {
    slug: "dsa-mastery",
    title: "DSA Mastery", icon: Brain, category: "DSA",
    description: "Master all major DSA topics from arrays to graphs, dynamic programming, and advanced trees.",
    duration: "12 weeks", difficulty: "Hard", goal: "FAANG Interviews", prereq: "Basic C++/Java",
    color: "text-red-400", bgColor: "bg-red-500/10", borderColor: "border-red-500/30",
    outcomes: [
      "Solve 300+ curated DSA problems across every major pattern",
      "Confidently attempt medium/hard problems in 30–45 mins",
      "Crack coding rounds at FAANG, Adobe, Uber, Atlassian",
    ],
    resources: [
      { label: "DSA Practice Sheet", href: "/dsa-101" },
      { label: "DSA Sheets Hub", href: "/dsa-sheets" },
      { label: "Premium DSA Course", href: "/syllabus/dsa" },
    ],
    syllabus: [
      { title: "1. Foundations & Complexity", topics: ["Time & Space Complexity", "Big-O, Omega, Theta", "Recursion basics", "Bit Manipulation"] },
      { title: "2. Arrays", topics: ["Kadane's Algorithm", "Two Pointers", "Sliding Window", "Prefix Sum", "Dutch National Flag", "Merge Intervals"] },
      { title: "3. Strings", topics: ["String Matching (KMP, Rabin-Karp)", "Anagram Problems", "Palindrome Checks", "Longest Substring Problems"] },
      { title: "4. Searching & Sorting", topics: ["Binary Search Variations", "Merge Sort", "Quick Sort", "Counting Sort", "Search in Rotated Array"] },
      { title: "5. Recursion & Backtracking", topics: ["Subsets & Permutations", "N-Queens", "Sudoku Solver", "Rat in a Maze", "Word Search"] },
      { title: "6. Linked Lists", topics: ["Singly & Doubly LL", "Reverse a LL", "Cycle Detection (Floyd's)", "Merge Two Sorted Lists", "LRU Cache"] },
      { title: "7. Stacks & Queues", topics: ["Next Greater Element", "Valid Parentheses", "Min Stack", "Sliding Window Maximum", "Circular Queue", "Monotonic Stack"] },
      { title: "8. Hashing", topics: ["HashMap & HashSet", "Two Sum / Three Sum", "Longest Consecutive Sequence", "Group Anagrams", "Subarray Sum Equals K"] },
      { title: "9. Binary Search on Answer", topics: ["Aggressive Cows", "Book Allocation", "Painter's Partition", "Koko Eating Bananas", "Split Array Largest Sum"] },
      { title: "10. Trees (Binary Trees)", topics: ["Traversals (Inorder, Pre, Post, Level)", "Height & Diameter", "LCA", "Zigzag Traversal", "Boundary Traversal", "Serialize & Deserialize"] },
      { title: "11. Binary Search Trees", topics: ["Insert, Delete, Search", "Validate BST", "Kth Smallest", "Floor & Ceil in BST", "BST from Preorder"] },
      { title: "12. Heaps & Priority Queues", topics: ["Min Heap / Max Heap", "Kth Largest Element", "Merge K Sorted Lists", "Top K Frequent Elements", "Median in a Stream"] },
      { title: "13. Greedy Algorithms", topics: ["Activity Selection", "Fractional Knapsack", "Job Sequencing", "Huffman Encoding", "Minimum Platforms"] },
      { title: "14. Graphs", topics: ["BFS & DFS", "Cycle Detection", "Topological Sort", "Dijkstra's", "Bellman-Ford", "Floyd-Warshall", "MST (Kruskal, Prim)", "Bridges & Articulation Points"] },
      { title: "15. Dynamic Programming", topics: ["0/1 Knapsack", "LCS", "LIS", "Matrix Chain Multiplication", "Coin Change", "Edit Distance", "DP on Trees", "DP on Grids", "Bitmask DP"] },
      { title: "16. Tries", topics: ["Insert & Search", "Auto-complete", "Word Break", "Maximum XOR", "Count Distinct Substrings"] },
      { title: "17. Segment Trees & BIT", topics: ["Range Sum Query", "Range Min/Max", "Lazy Propagation", "Fenwick Tree", "Count Smaller After Self"] },
      { title: "18. Interview Masterclass", topics: ["Top 50 FAANG patterns", "Mock Interview Strategy", "Communication Tips", "Time Management"] },
    ],
  },
  {
    slug: "web-dev-mern",
    title: "Web Development — MERN Stack", icon: Globe, category: "Web Dev",
    description: "Build full-stack apps with MongoDB, Express, React & Node.js from scratch to deployment.",
    duration: "16 weeks", difficulty: "Medium", goal: "Full Stack Dev Role", prereq: "HTML, CSS, JS basics",
    color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-500/30",
    outcomes: [
      "Ship 4+ production-ready full-stack apps to your portfolio",
      "Deploy on Vercel/Render with CI/CD",
      "Crack full-stack roles at product startups",
    ],
    resources: [
      { label: "Free Web Dev Course", href: "/courses/webdev" },
      { label: "Full Stack Premium Syllabus", href: "/syllabus/full-stack-web-development" },
    ],
    syllabus: [
      { title: "1. HTML & CSS Deep Dive", topics: ["Semantic HTML5", "Flexbox & CSS Grid", "Responsive Design", "CSS Variables & Animations", "Tailwind CSS"] },
      { title: "2. JavaScript Mastery", topics: ["ES6+ Features", "Closures & Hoisting", "Promises & Async/Await", "DOM Manipulation", "Event Loop", "Prototypes & Classes"] },
      { title: "3. React Fundamentals", topics: ["JSX & Components", "Props & State", "Hooks", "Context API", "React Router", "Conditional Rendering"] },
      { title: "4. Advanced React", topics: ["Custom Hooks", "useReducer & useMemo", "React Query", "Error Boundaries", "Lazy Loading & Suspense", "Performance"] },
      { title: "5. TypeScript", topics: ["Types & Interfaces", "Generics", "Type Guards", "Utility Types", "TypeScript with React"] },
      { title: "6. Node.js & Express", topics: ["Node Basics & Event Loop", "Express Routing & Middleware", "REST API Design", "Error Handling", "File Uploads", "JWT Auth"] },
      { title: "7. MongoDB & Mongoose", topics: ["CRUD", "Schema Design", "Indexing & Aggregation", "Models & Validation", "Population & References"] },
      { title: "8. Authentication & Security", topics: ["JWT", "OAuth (Google/GitHub)", "Sessions", "CORS & Helmet", "Rate Limiting", "Input Validation"] },
      { title: "9. State Management", topics: ["Redux Toolkit", "Zustand", "Global vs Local State", "Thunk & Saga basics"] },
      { title: "10. Testing", topics: ["Jest Basics", "React Testing Library", "API Testing (Supertest)", "E2E (Cypress basics)"] },
      { title: "11. Deployment & DevOps", topics: ["Git & GitHub Workflow", "Vercel / Netlify", "Railway / Render", "Env Vars", "CI/CD Basics", "Docker Intro"] },
      { title: "12. Capstone Projects", topics: ["Full-Stack E-commerce", "Real-time Chat (Socket.io)", "Blog with Auth", "Portfolio Site"] },
    ],
  },
  {
    slug: "machine-learning-ai",
    title: "Machine Learning & AI", icon: Cpu, category: "ML/AI",
    description: "From Python basics to neural networks, NLP, and real-world ML project deployment.",
    duration: "20 weeks", difficulty: "Hard", goal: "ML Engineer Role", prereq: "Python, basic math",
    color: "text-purple-400", bgColor: "bg-purple-500/10", borderColor: "border-purple-500/30",
    outcomes: ["Train & deploy real ML models", "Build 3 end-to-end AI projects", "Crack ML/Data roles"],
    resources: [
      { label: "ML Premium Syllabus", href: "/syllabus/machine-learning" },
      { label: "Data Science Syllabus", href: "/syllabus/data-science" },
    ],
    syllabus: [
      { title: "1. Python for ML", topics: ["NumPy & Arrays", "Pandas DataFrames", "Matplotlib & Seaborn", "Data Cleaning"] },
      { title: "2. Mathematics Foundation", topics: ["Linear Algebra", "Probability & Statistics", "Calculus", "Bayes' Theorem"] },
      { title: "3. Exploratory Data Analysis", topics: ["Visualization", "Feature Engineering", "Missing Data", "Outliers", "Correlation"] },
      { title: "4. Supervised Learning", topics: ["Linear/Logistic Regression", "Decision Trees & RF", "SVM", "KNN", "Naive Bayes", "XGBoost/LightGBM"] },
      { title: "5. Unsupervised Learning", topics: ["K-Means", "Hierarchical", "PCA", "DBSCAN", "Association Rules"] },
      { title: "6. Model Evaluation", topics: ["Cross-Validation", "Confusion Matrix, Precision, Recall, F1", "ROC-AUC", "Bias-Variance", "Hyperparameter Tuning"] },
      { title: "7. Neural Networks", topics: ["Perceptrons & Activations", "Forward/Backprop", "Loss & Optimizers", "TensorFlow/Keras", "PyTorch"] },
      { title: "8. Deep Learning", topics: ["CNNs", "RNNs & LSTMs", "Transfer Learning", "GANs", "Autoencoders"] },
      { title: "9. NLP", topics: ["Tokenization/Stemming", "BoW & TF-IDF", "Word2Vec/GloVe", "Transformers & BERT", "Sentiment Analysis"] },
      { title: "10. Computer Vision", topics: ["Image Preprocessing", "YOLO basics", "Segmentation", "OpenCV", "Face Detection"] },
      { title: "11. MLOps & Deployment", topics: ["Serialization", "Flask/FastAPI", "Docker for ML", "MLflow", "Cloud Deployment"] },
      { title: "12. Capstone Projects", topics: ["House Price Prediction", "Movie Recommender", "NLP Chatbot", "Image Classifier", "End-to-End Pipeline"] },
    ],
  },
  {
    slug: "system-design-hld",
    title: "System Design & HLD", icon: Server, category: "System Design",
    description: "Learn distributed systems, load balancing, caching, database sharding & microservices.",
    duration: "8 weeks", difficulty: "Hard", goal: "Senior SDE Interviews", prereq: "DSA + Backend basics",
    color: "text-pink-400", bgColor: "bg-pink-500/10", borderColor: "border-pink-500/30",
    outcomes: ["Design 10+ real-world systems", "Answer scalability questions confidently"],
    resources: [{ label: "HLD Premium Syllabus", href: "/syllabus/hld" }],
    syllabus: [
      { title: "1. Fundamentals", topics: ["Client-Server", "Horizontal vs Vertical Scaling", "Latency vs Throughput", "CAP Theorem", "ACID vs BASE"] },
      { title: "2. Networking & Protocols", topics: ["DNS, HTTP/HTTPS", "TCP vs UDP", "WebSockets", "REST vs GraphQL vs gRPC", "CDNs"] },
      { title: "3. Databases", topics: ["SQL vs NoSQL", "Indexing", "Sharding & Partitioning", "Replication", "Consistent Hashing"] },
      { title: "4. Caching", topics: ["Write-Through/Back", "Redis & Memcached", "LRU/LFU", "CDN Caching", "App-level Caching"] },
      { title: "5. Message Queues & Streaming", topics: ["Kafka", "RabbitMQ", "Pub/Sub", "Event-Driven", "Dead Letter Queues"] },
      { title: "6. Load Balancing & Proxies", topics: ["Round Robin, Least Connections", "L4 vs L7", "Nginx Reverse Proxy", "API Gateway", "Rate Limiting"] },
      { title: "7. Microservices", topics: ["Monolith vs Micro", "Service Discovery", "API Gateway", "Circuit Breaker", "Saga", "Inter-service comms"] },
      { title: "8. Real-World Designs", topics: ["URL Shortener", "Twitter Feed", "WhatsApp", "Uber", "YouTube/Netflix", "Google Docs", "E-commerce", "Notifications"] },
    ],
  },
  {
    slug: "core-cs",
    title: "Core CS Subjects", icon: BookOpen, category: "Core CS",
    description: "OS, DBMS, Computer Networks, and OOP — the must-know subjects for placements.",
    duration: "10 weeks", difficulty: "Medium", goal: "Campus + Off-campus", prereq: "None",
    color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30",
    outcomes: ["Answer 200+ interview questions on core CS", "Score higher in TCS/Infy/Wipro rounds"],
    resources: [
      { label: "OS Course", href: "/syllabus/os" },
      { label: "DBMS Course", href: "/syllabus/dbms" },
      { label: "CN Course", href: "/syllabus/cn" },
    ],
    syllabus: [
      { title: "1. Object-Oriented Programming", topics: ["Classes & Objects", "Encapsulation/Abstraction", "Inheritance/Polymorphism", "SOLID", "Design Patterns Intro"] },
      { title: "2. OS — Processes", topics: ["Process vs Thread", "Scheduling", "Context Switching", "IPC", "Deadlocks"] },
      { title: "3. OS — Memory", topics: ["Paging & Segmentation", "Virtual Memory", "Page Replacement", "Thrashing", "Allocation Strategies"] },
      { title: "4. OS — Files & Sync", topics: ["File Allocation", "Disk Scheduling", "Semaphores & Mutex", "Producer-Consumer", "Reader-Writer"] },
      { title: "5. DBMS — Fundamentals", topics: ["ER Diagrams", "Normalization", "Keys", "SQL Queries", "Views & Indexes"] },
      { title: "6. DBMS — Transactions", topics: ["ACID", "Serializability", "2PL", "Deadlock", "Recovery"] },
      { title: "7. CN — Basics", topics: ["OSI & TCP/IP", "IP & Subnetting", "MAC & ARP", "DNS & DHCP", "HTTP/HTTPS/FTP/SMTP"] },
      { title: "8. CN — Transport/App", topics: ["TCP vs UDP", "3-Way Handshake", "Flow & Congestion Control", "Sliding Window", "Sockets"] },
      { title: "9. CN — Network Layer", topics: ["Routing", "NAT & Firewalls", "Error Detection", "Ethernet & Wi-Fi", "VLANs"] },
      { title: "10. Interview Prep", topics: ["Top 50 OS Qs", "Top 50 DBMS Qs", "Top 50 CN Qs", "OOP Patterns", "Rapid Revision"] },
    ],
  },
  {
    slug: "sql-data-engineering",
    title: "SQL & Data Engineering", icon: Database, category: "Core CS",
    description: "SQL mastery from basics to window functions, query optimization, and ETL pipelines.",
    duration: "6 weeks", difficulty: "Easy-Medium", goal: "Data Analyst/Engineer", prereq: "Basic programming",
    color: "text-orange-400", bgColor: "bg-orange-500/10", borderColor: "border-orange-500/30",
    resources: [{ label: "SQL Premium Syllabus", href: "/syllabus/sql" }],
    syllabus: [
      { title: "1. SQL Basics", topics: ["SELECT, WHERE, ORDER BY", "INSERT, UPDATE, DELETE", "Data Types", "DISTINCT, LIMIT", "Aliases"] },
      { title: "2. Filtering & Aggregation", topics: ["AND/OR/NOT/IN/BETWEEN", "LIKE", "GROUP BY & HAVING", "COUNT/SUM/AVG/MIN/MAX", "NULL Handling"] },
      { title: "3. Joins & Subqueries", topics: ["INNER/LEFT/RIGHT JOIN", "FULL OUTER, CROSS", "Self Join", "Correlated Subqueries", "EXISTS vs IN"] },
      { title: "4. Advanced SQL", topics: ["Window Functions", "LEAD/LAG/NTILE", "CTEs", "Recursive CTEs", "CASE & Pivoting"] },
      { title: "5. Query Optimization", topics: ["EXPLAIN", "Indexing", "Optimization Techniques", "Partitioning", "Denormalization"] },
      { title: "6. Database Design", topics: ["ER Modeling", "Normalization", "Star/Snowflake Schema", "SCDs"] },
      { title: "7. ETL & Pipelines", topics: ["ETL Concepts", "Data Warehousing", "Airflow Intro", "Batch vs Stream", "Data Quality"] },
      { title: "8. Practice & Projects", topics: ["Top 100 Interview Qs", "E-commerce Dashboard", "Employee DB Analysis", "Real-time Pipeline"] },
    ],
  },
  {
    slug: "aptitude-reasoning",
    title: "Aptitude & Reasoning", icon: Calculator, category: "Aptitude",
    description: "Quantitative aptitude, logical reasoning, and verbal ability for placement aptitude rounds.",
    duration: "4 weeks", difficulty: "Easy", goal: "Clear Aptitude Rounds", prereq: "None",
    color: "text-teal-400", bgColor: "bg-teal-500/10", borderColor: "border-teal-500/30",
    resources: [
      { label: "Quantitative Aptitude", href: "/syllabus/quantitative-aptitude" },
      { label: "Logical Reasoning", href: "/syllabus/logical-reasoning" },
      { label: "Verbal Ability", href: "/syllabus/verbal-ability" },
    ],
    syllabus: [
      { title: "1. Number System & Arithmetic", topics: ["HCF & LCM", "Divisibility", "Percentages", "Profit & Loss", "SI & CI"] },
      { title: "2. Algebra & Ratios", topics: ["Ratio & Proportion", "Mixtures & Alligation", "Averages", "Ages", "Partnerships"] },
      { title: "3. Time, Speed & Work", topics: ["Time & Distance", "Trains & Boats", "Time & Work", "Pipes & Cisterns", "Relative Speed"] },
      { title: "4. Geometry & Mensuration", topics: ["Triangles & Circles", "Area/Perimeter", "Volume/SA", "Coordinate Geometry", "Trig Basics"] },
      { title: "5. Permutations & Probability", topics: ["P&C", "Probability", "Dice & Cards", "Conditional Probability", "Bayes"] },
      { title: "6. Logical Reasoning", topics: ["Blood Relations", "Seating", "Syllogisms", "Coding-Decoding", "Direction Sense", "Puzzles"] },
      { title: "7. Verbal Ability", topics: ["Reading Comprehension", "Para Jumbles", "Sentence Correction", "Vocab", "Fill in the Blanks"] },
      { title: "8. Mock Tests", topics: ["TCS NQT", "Infosys InfyTQ", "Wipro NLTH", "Cognizant GenC", "Full-length Mocks"] },
    ],
  },
  {
    slug: "low-level-design",
    title: "Low Level Design", icon: Wrench, category: "System Design",
    description: "SOLID principles, design patterns, and building real OOP systems like parking lot, elevator.",
    duration: "8 weeks", difficulty: "Hard", goal: "SDE-2+ Interviews", prereq: "OOP + DSA basics",
    color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30",
    resources: [{ label: "LLD Premium Syllabus", href: "/syllabus/lld" }],
    syllabus: [
      { title: "1. OOP Foundations", topics: ["Classes, Objects, Constructors", "Encapsulation & Abstraction", "Inheritance & Polymorphism", "Interfaces & Abstract Classes", "Composition vs Inheritance"] },
      { title: "2. SOLID Principles", topics: ["SRP", "OCP", "LSP", "ISP", "DIP"] },
      { title: "3. Creational Patterns", topics: ["Singleton", "Factory & Abstract Factory", "Builder", "Prototype"] },
      { title: "4. Structural Patterns", topics: ["Adapter", "Decorator", "Facade", "Proxy", "Composite"] },
      { title: "5. Behavioral Patterns", topics: ["Observer", "Strategy", "Command", "State", "Chain of Responsibility", "Iterator"] },
      { title: "6. UML & Diagrams", topics: ["Class Diagrams", "Sequence", "Use Case", "Relationships"] },
      { title: "7. Real-World LLD", topics: ["Parking Lot", "Elevator", "Library", "Tic-Tac-Toe", "Snake & Ladder", "Splitwise", "BookMyShow"] },
      { title: "8. Advanced LLD", topics: ["Vending Machine", "ATM", "Hotel Booking", "Chess", "Food Delivery", "LRU Cache", "Rate Limiter"] },
    ],
  },
  {
    slug: "devops-cloud",
    title: "DevOps & Cloud Basics", icon: Cloud, category: "Web Dev",
    description: "Docker, Kubernetes, CI/CD pipelines, AWS/GCP basics for modern development workflows.",
    duration: "10 weeks", difficulty: "Medium", goal: "Cloud/DevOps Roles", prereq: "Linux basics, Git",
    color: "text-cyan-400", bgColor: "bg-cyan-500/10", borderColor: "border-cyan-500/30",
    syllabus: [
      { title: "1. Linux & Shell Scripting", topics: ["Linux FS", "grep/awk/sed", "Permissions", "Shell Scripts", "Cron Jobs"] },
      { title: "2. Git & Version Control", topics: ["Branching Strategies", "Merge vs Rebase", "Hooks", "PR Review", "Monorepo vs Polyrepo"] },
      { title: "3. Docker", topics: ["Containers vs VMs", "Dockerfile & Images", "Compose", "Volumes/Networking", "Multi-stage Builds", "Registry"] },
      { title: "4. Kubernetes", topics: ["Pods, Services, Deployments", "ReplicaSets", "ConfigMaps & Secrets", "Ingress/LB", "Helm", "K8s Architecture"] },
      { title: "5. CI/CD Pipelines", topics: ["GitHub Actions", "Jenkins", "GitLab CI", "Build/Test/Deploy", "Artifacts"] },
      { title: "6. AWS Basics", topics: ["EC2, S3, RDS", "IAM & Security Groups", "Lambda", "CloudFront & Route53", "VPC & Subnets"] },
      { title: "7. GCP & Azure Intro", topics: ["GCP Compute/Storage", "Cloud Functions", "Azure App Service", "Multi-cloud", "Cost Optimization"] },
      { title: "8. Monitoring & IaC", topics: ["Terraform", "Ansible", "Prometheus & Grafana", "ELK Stack", "Alerting"] },
    ],
  },
  {
    slug: "competitive-programming",
    title: "Competitive Programming", icon: Swords, category: "DSA",
    description: "Advanced problem solving — segment trees, graph algorithms, number theory for CP contests.",
    duration: "24 weeks", difficulty: "Hard", goal: "CF/LC Expert", prereq: "Strong DSA foundation",
    color: "text-yellow-400", bgColor: "bg-yellow-500/10", borderColor: "border-yellow-500/30",
    syllabus: [
      { title: "1. Number Theory", topics: ["Primes & Sieve", "GCD (Euclidean)", "Modular Arithmetic", "Fermat's Little Theorem", "CRT", "Euler's Totient"] },
      { title: "2. Combinatorics", topics: ["nCr & nPr Mod Inverse", "Stars and Bars", "Catalan Numbers", "Inclusion-Exclusion", "Pigeonhole"] },
      { title: "3. Advanced Graphs", topics: ["SCC (Tarjan, Kosaraju)", "Bridges & Articulation", "Euler Path", "Max Flow", "Bipartite Matching", "LCA (Binary Lifting)"] },
      { title: "4. Advanced Trees", topics: ["Segment Trees + Lazy", "Fenwick Tree", "Merge Sort Tree", "HLD", "Centroid Decomposition", "Persistent Segment Trees"] },
      { title: "5. String Algorithms", topics: ["KMP & Z", "Rabin-Karp", "Suffix Array & LCP", "Aho-Corasick", "Trie Problems", "Manacher's"] },
      { title: "6. Advanced DP", topics: ["Bitmask DP", "Digit DP", "DP on Trees", "CHT", "Knuth Opt", "D&C DP", "SOS DP"] },
      { title: "7. Geometry", topics: ["Convex Hull", "Line Sweep", "Point in Polygon", "Closest Pair", "Polygon Area"] },
      { title: "8. Game Theory & Misc", topics: ["Sprague-Grundy", "Nim", "Matrix Exponentiation", "FFT", "Mo's Algorithm", "Sqrt Decomposition"] },
      { title: "9. Contest Strategy", topics: ["CF Rating Strategy", "Time Management", "Reading Problems", "Debugging Fast", "Upsolving"] },
    ],
  },
];

// ── Personas / Career Paths ──────────────────────────────────────
export interface PathMilestone {
  title: string;
  description: string;
  tasks: string[];
}

export interface PersonaPath {
  slug: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  timeline: string;
  color: string;
  bgColor: string;
  borderColor: string;
  recommended: string[];
  overview: string;
  milestones: PathMilestone[];
  outcomes: string[];
  relatedRoadmaps: string[]; // slugs from roadmapCards
  ctaLinks: { label: string; href: string }[];
}

export const personaPaths: PersonaPath[] = [
  {
    slug: "crack-faang",
    icon: Code, title: "I want to crack FAANG",
    tagline: "The rigorous 6–12 month prep path to Amazon, Google, Meta, Microsoft.",
    timeline: "6–12 months",
    color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-500/30",
    recommended: ["DSA Mastery", "System Design", "OS / DBMS / CN", "Behavioral"],
    overview: "FAANG interviews test deep problem-solving, systems thinking, and communication. This path builds all three, week by week.",
    milestones: [
      { title: "Months 1–3: DSA Foundation", description: "Master 15 core patterns end-to-end.", tasks: ["Arrays, Strings, Hashing", "Two Pointers & Sliding Window", "Recursion & Backtracking", "Trees & Graphs basics"] },
      { title: "Months 4–6: Advanced DSA", description: "Solve 200+ medium/hard problems.", tasks: ["DP (all patterns)", "Graphs (Dijkstra, MST, SCC)", "Tries, Segment Trees", "LeetCode contests weekly"] },
      { title: "Months 7–9: System Design + Core CS", description: "Build systems thinking.", tasks: ["HLD case studies (URL shortener, Twitter, Uber)", "OS/DBMS/CN revision", "OOP + LLD basics"] },
      { title: "Months 10–12: Interview Prep", description: "Mock interviews & applications.", tasks: ["2 mocks/week", "Behavioral (STAR method)", "Referrals & applications", "Salary negotiation"] },
    ],
    outcomes: ["300+ DSA solved", "Design 10 real systems", "5+ mock interviews", "FAANG-ready resume"],
    relatedRoadmaps: ["dsa-mastery", "system-design-hld", "core-cs"],
    ctaLinks: [{ label: "Start DSA Roadmap", href: "/roadmaps/card/dsa-mastery" }, { label: "System Design Course", href: "/syllabus/hld" }],
  },
  {
    slug: "web-dev-job",
    icon: Globe, title: "I want a web dev job",
    tagline: "MERN + deployment path. Portfolio-ready in 3–5 months.",
    timeline: "3–5 months",
    color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30",
    recommended: ["HTML / CSS / JS", "React", "Node + Express", "MongoDB", "DSA Basics", "Git"],
    overview: "Product startups hire on portfolio quality. Ship 3 solid full-stack projects with clean code and deploy them.",
    milestones: [
      { title: "Month 1: HTML/CSS/JS + Git", description: "Modern web fundamentals.", tasks: ["Semantic HTML", "Flexbox/Grid", "ES6+ JS", "Git & GitHub"] },
      { title: "Month 2: React", description: "Component thinking.", tasks: ["Hooks", "React Router", "React Query", "Tailwind CSS"] },
      { title: "Month 3: Backend", description: "Node + Express + Mongo.", tasks: ["REST APIs", "JWT Auth", "Mongoose", "Postman testing"] },
      { title: "Months 4–5: Projects + DSA Basics", description: "Portfolio + coding rounds.", tasks: ["3 full-stack apps deployed", "50 easy/medium DSA", "Resume + LinkedIn polish"] },
    ],
    outcomes: ["3 deployed apps", "GitHub with clean READMEs", "Portfolio site", "10+ interview calls"],
    relatedRoadmaps: ["web-dev-mern", "devops-cloud"],
    ctaLinks: [{ label: "Free Web Dev Course", href: "/courses/webdev" }, { label: "Full Stack Roadmap", href: "/roadmaps/card/web-dev-mern" }],
  },
  {
    slug: "data-analyst",
    icon: BarChart3, title: "I want a data / analyst role",
    tagline: "SQL + Excel + Python + BI tools. 2–4 month sprint.",
    timeline: "2–4 months",
    color: "text-purple-400", bgColor: "bg-purple-500/10", borderColor: "border-purple-500/30",
    recommended: ["Excel", "SQL", "Python (Pandas)", "Statistics", "Power BI / Tableau", "Aptitude"],
    overview: "Analyst roles reward pragmatic tool mastery + storytelling. Get comfortable with dashboards and case studies fast.",
    milestones: [
      { title: "Month 1: Excel + SQL", description: "Two must-have tools.", tasks: ["Pivot tables & VLOOKUP", "SQL basics + joins", "Window functions", "50 SQL LeetCode"] },
      { title: "Month 2: Python + Stats", description: "Pandas & fundamentals.", tasks: ["NumPy & Pandas", "Descriptive stats", "Probability basics", "Matplotlib/Seaborn"] },
      { title: "Month 3: BI Tools", description: "Dashboards that ship.", tasks: ["Power BI or Tableau", "DAX basics", "Story-telling with data", "3 dashboards"] },
      { title: "Month 4: Case Studies + Apply", description: "Land interviews.", tasks: ["3 end-to-end case studies", "Kaggle notebook", "Aptitude prep", "Referrals"] },
    ],
    outcomes: ["SQL 100+ Qs solved", "3 published dashboards", "1 Kaggle notebook", "Analyst-ready resume"],
    relatedRoadmaps: ["sql-data-engineering", "aptitude-reasoning"],
    ctaLinks: [{ label: "SQL Roadmap", href: "/roadmaps/card/sql-data-engineering" }],
  },
  {
    slug: "ai-ml-engineer",
    icon: Brain, title: "I want to be an AI / ML Engineer",
    tagline: "Python → ML → Deep Learning → LLMs. 6–9 months.",
    timeline: "6–9 months",
    color: "text-fuchsia-400", bgColor: "bg-fuchsia-500/10", borderColor: "border-fuchsia-500/30",
    recommended: ["Python", "Linear Algebra & Stats", "Pandas / NumPy", "Scikit-learn", "Deep Learning (PyTorch)", "LLMs & RAG"],
    overview: "ML roles reward both math intuition and shipping. Build models AND deploy them.",
    milestones: [
      { title: "Months 1–2: Python + Math", description: "Foundations.", tasks: ["NumPy, Pandas", "Linear algebra", "Probability & stats", "Calculus basics"] },
      { title: "Months 3–4: Classical ML", description: "Scikit-learn end-to-end.", tasks: ["Regression & classification", "Trees & RF, XGBoost", "Clustering, PCA", "Cross-validation"] },
      { title: "Months 5–6: Deep Learning", description: "PyTorch.", tasks: ["Neural nets", "CNNs, RNNs", "Transfer learning", "1 vision + 1 NLP project"] },
      { title: "Months 7–9: LLMs + Deployment", description: "Ship real AI.", tasks: ["Transformers", "RAG with LangChain", "FastAPI + Docker", "Cloud deployment"] },
    ],
    outcomes: ["4+ ML projects", "1 deployed LLM app", "Kaggle competition entry", "ML-ready portfolio"],
    relatedRoadmaps: ["machine-learning-ai"],
    ctaLinks: [{ label: "ML Syllabus", href: "/syllabus/machine-learning" }, { label: "ML Roadmap", href: "/roadmaps/card/machine-learning-ai" }],
  },
  {
    slug: "sde-role",
    icon: Cpu, title: "I want a Software Developer (SDE) role",
    tagline: "Broad SDE prep — DSA + OOP + one full-stack project. 4–6 months.",
    timeline: "4–6 months",
    color: "text-cyan-400", bgColor: "bg-cyan-500/10", borderColor: "border-cyan-500/30",
    recommended: ["Java / C++ / Python", "DSA", "OOP", "DBMS / SQL", "Git", "1 Full-stack Project"],
    overview: "The default 'software engineer' path — solid CS fundamentals + one shipped project.",
    milestones: [
      { title: "Months 1–2: Language + DSA", description: "Pick one language and go deep.", tasks: ["Java or Python fluency", "Arrays, Strings, LL", "Trees & Recursion", "50 easy + 50 medium"] },
      { title: "Months 3–4: OOP + DBMS", description: "Interview must-haves.", tasks: ["OOP with real examples", "SQL joins & subqueries", "Normalization", "ER diagrams"] },
      { title: "Month 5: Project", description: "One end-to-end project.", tasks: ["Choose stack", "Design & build", "Deploy & document", "Add to resume"] },
      { title: "Month 6: Applications", description: "Job search.", tasks: ["Resume review", "Mock interviews", "Referrals", "Aptitude prep"] },
    ],
    outcomes: ["150+ DSA problems", "1 shipped project", "Resume + LinkedIn ready", "10+ interviews"],
    relatedRoadmaps: ["dsa-mastery", "core-cs", "web-dev-mern"],
    ctaLinks: [{ label: "DSA Roadmap", href: "/roadmaps/card/dsa-mastery" }, { label: "Core CS", href: "/roadmaps/card/core-cs" }],
  },
  {
    slug: "devops-cloud-engineer",
    icon: Cloud, title: "I want a DevOps / Cloud Engineer role",
    tagline: "Linux → Docker → K8s → AWS. 4–7 months.",
    timeline: "4–7 months",
    color: "text-sky-400", bgColor: "bg-sky-500/10", borderColor: "border-sky-500/30",
    recommended: ["Linux & Bash", "Docker", "Kubernetes", "AWS / GCP", "CI/CD", "Terraform"],
    overview: "DevOps rewards systems + automation. Learn one cloud deeply and prove it with certifications.",
    milestones: [
      { title: "Month 1: Linux + Networking", description: "Foundations.", tasks: ["Bash scripting", "Networking basics", "SSH & permissions", "Systemd"] },
      { title: "Months 2–3: Docker + K8s", description: "Containers.", tasks: ["Dockerfile mastery", "Compose", "K8s pods/services", "Helm"] },
      { title: "Months 4–5: Cloud (AWS)", description: "Certification path.", tasks: ["EC2/S3/RDS/IAM", "VPC & Route53", "Lambda", "AWS SAA cert"] },
      { title: "Months 6–7: CI/CD + IaC", description: "Automate everything.", tasks: ["GitHub Actions", "Jenkins", "Terraform modules", "Monitoring setup"] },
    ],
    outcomes: ["1 cloud cert", "3 automated pipelines", "K8s deployed apps", "DevOps portfolio"],
    relatedRoadmaps: ["devops-cloud"],
    ctaLinks: [{ label: "DevOps Roadmap", href: "/roadmaps/card/devops-cloud" }],
  },
  {
    slug: "mobile-developer",
    icon: Laptop, title: "I want a Mobile App Developer role",
    tagline: "Flutter or React Native + Firebase. 3–5 months.",
    timeline: "3–5 months",
    color: "text-emerald-400", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-500/30",
    recommended: ["Dart + Flutter / React Native", "REST APIs", "Firebase", "State Management", "App Deployment"],
    overview: "Cross-platform is hot. Ship 2 apps to Play Store with real users.",
    milestones: [
      { title: "Month 1: Language + Framework", description: "Pick Flutter or RN.", tasks: ["Dart or JS/TS", "Widgets / Components", "Navigation", "Layouts"] },
      { title: "Month 2: State & APIs", description: "Real data.", tasks: ["Provider/Riverpod or Redux", "REST integration", "Local storage", "Auth flows"] },
      { title: "Month 3: Firebase", description: "Backend without a backend.", tasks: ["Auth", "Firestore", "Cloud Functions", "Push notifications"] },
      { title: "Months 4–5: Ship 2 Apps", description: "Play Store deployment.", tasks: ["Design + build", "Testing", "Publish to Play Store", "Portfolio"] },
    ],
    outcomes: ["2 published apps", "Real users", "Portfolio site", "Mobile-ready resume"],
    relatedRoadmaps: ["web-dev-mern"],
    ctaLinks: [{ label: "Web Dev Roadmap", href: "/roadmaps/card/web-dev-mern" }],
  },
  {
    slug: "backend-engineer",
    icon: Database, title: "I want a Backend Engineer role",
    tagline: "APIs + databases + system design. 4–6 months.",
    timeline: "4–6 months",
    color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30",
    recommended: ["Node.js / Spring / Django", "REST + GraphQL", "PostgreSQL", "Redis", "System Design", "Docker"],
    overview: "Backend engineers own reliability. Learn one framework deep + solid SQL + basic system design.",
    milestones: [
      { title: "Months 1–2: Framework + REST", description: "Pick one stack.", tasks: ["Node/Spring/Django", "REST design", "Middleware", "Testing"] },
      { title: "Month 3: Databases", description: "SQL + caching.", tasks: ["PostgreSQL deep", "Indexing", "Redis basics", "ORM patterns"] },
      { title: "Month 4: Advanced APIs", description: "GraphQL & auth.", tasks: ["GraphQL", "JWT + OAuth", "Rate limiting", "WebSockets"] },
      { title: "Months 5–6: System Design + Deploy", description: "Ship it.", tasks: ["HLD case studies", "Docker", "CI/CD", "1 backend project deployed"] },
    ],
    outcomes: ["1 API project deployed", "System design confidence", "Backend-ready resume"],
    relatedRoadmaps: ["web-dev-mern", "system-design-hld", "sql-data-engineering"],
    ctaLinks: [{ label: "System Design", href: "/roadmaps/card/system-design-hld" }, { label: "SQL Roadmap", href: "/roadmaps/card/sql-data-engineering" }],
  },
  {
    slug: "service-company",
    icon: Wrench, title: "I want a service-company job",
    tagline: "TCS / Infosys / Wipro focused prep. 2–3 months.",
    timeline: "2–3 months",
    color: "text-orange-400", bgColor: "bg-orange-500/10", borderColor: "border-orange-500/30",
    recommended: ["Aptitude", "C / Java basics", "DBMS & SQL", "Communication", "1 Mini Project"],
    overview: "Service company drives are aptitude-heavy. Clear aptitude + basic tech + one project is enough.",
    milestones: [
      { title: "Month 1: Aptitude", description: "The biggest filter.", tasks: ["Quant (all topics)", "Logical reasoning", "Verbal ability", "TCS NQT mocks"] },
      { title: "Month 2: Tech Basics", description: "Language + DBMS.", tasks: ["C or Java fluency", "OOP concepts", "SQL joins", "Basic DSA"] },
      { title: "Month 3: Project + Interview", description: "Final push.", tasks: ["1 mini project", "HR prep", "Communication practice", "Resume polish"] },
    ],
    outcomes: ["Cleared aptitude rounds", "Tech interview ready", "Communication polish", "1 project on resume"],
    relatedRoadmaps: ["aptitude-reasoning", "core-cs"],
    ctaLinks: [{ label: "3-Month Track", href: "/tracks/3-month" }, { label: "Aptitude Roadmap", href: "/roadmaps/card/aptitude-reasoning" }],
  },
];

export const getRoadmapCard = (slug: string) => roadmapCards.find((c) => c.slug === slug);
export const getPersonaPath = (slug: string) => personaPaths.find((p) => p.slug === slug);
