import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { roadmapCourses } from "@/data/problems";
import {
  Code,
  Database,
  Server,
  Laptop,
  Layers,
  BookOpen,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  GraduationCap,
  Briefcase,
  Rocket,
  Target,
  CheckCircle,
  MapPin,
  Clock,
  BarChart3,
  Search,
  Plus,
  Brain,
  Globe,
  Cpu,
  Calculator,
  Wrench,
  Cloud,
  Swords,
  ClipboardList,
  FlaskConical,
  Trophy,
  ArrowRight,
  Zap,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { RoadmapPreview } from "@/components/homepage/RoadmapPreview";

// ── Data ────────────────────────────────────────────────────────────
const courseCategories = [
  { title: "Python", icon: Code, color: "text-blue-400", bgColor: "bg-blue-500/10", courses: roadmapCourses.python },
  { title: "Data Structures & Algorithms", icon: Layers, color: "text-green-400", bgColor: "bg-green-500/10", courses: roadmapCourses.dsa },
  { title: "Object-Oriented Design", icon: BookOpen, color: "text-purple-400", bgColor: "bg-purple-500/10", courses: roadmapCourses.oop },
  { title: "Databases", icon: Database, color: "text-orange-400", bgColor: "bg-orange-500/10", courses: roadmapCourses.databases },
  { title: "System Design", icon: Server, color: "text-pink-400", bgColor: "bg-pink-500/10", courses: roadmapCourses.systemDesign },
  { title: "Full Stack", icon: Laptop, color: "text-primary", bgColor: "bg-primary/10", courses: roadmapCourses.fullStack },
];

const yearlyRoadmap = [
  {
    year: "Year 1", title: "Build Strong Foundations", goal: "Become clear with basics & comfortable with coding",
    icon: GraduationCap, color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-500/30",
    focusAreas: [
      { title: "Learn one programming language deeply", description: "(C++ / Java / Python) - Java recommended" },
      { title: "Master fundamentals", items: ["Variables, loops, functions, arrays, strings", "Time & space complexity basics"] },
      { title: "Start DSA slowly", description: "Arrays, strings, linked lists" },
      { title: "Build simple projects", items: ["Portfolio website", "Basic calculator", "Weather app"] },
      { title: "Community & Networking", description: "Join tech communities, hackathons, college coding clubs" },
      { title: "Online Presence", description: "Make LinkedIn + GitHub active from Day 1" },
    ],
  },
  {
    year: "Year 2", title: "DSA + Development + Internship Prep", goal: "Become internship-ready",
    icon: Briefcase, color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30",
    focusAreas: [
      { title: "Start serious DSA", items: ["Recursion, backtracking", "Stacks, queues", "Trees, BST", "Hashing & sliding window"] },
      { title: "Build 2-3 solid projects", description: "(any one tech is also fine)", items: ["MERN project", "Android app", "AI/ML beginner project"] },
      { title: "Competitive programming", description: "LeetCode/GFG regular practice" },
      { title: "Apply for open-source programs", items: ["GSoC", "LF Mentorship", "GirlsScript, Script Winter of Code"] },
      { title: "Resume Preparation", description: "Start preparing a good resume" },
    ],
  },
  {
    year: "Year 3", title: "Internship + Advanced Concepts + System Design Basics", goal: "Crack internship → convert to PPO",
    icon: Rocket, color: "text-purple-400", bgColor: "bg-purple-500/10", borderColor: "border-purple-500/30",
    focusAreas: [
      { title: "DSA at peak", description: "LeetCode 300+ level problems" },
      { title: "Learn core CS subjects", items: ["Operating Systems", "DBMS", "CN", "OOPs in depth"] },
      { title: "Build 1 major project", description: "(end-to-end, deploy it)", items: ["Scalable MERN app", "ML/AI real-world model", "Mobile app"] },
      { title: "Learn basic System Design", items: ["HLD fundamentals", "Cache, load balancing, sharding, queues"] },
      { title: "Internship Applications", description: "Prepare & apply aggressively for SDE internships" },
    ],
  },
  {
    year: "Year 4", title: "Full Placement Prep", goal: "Strong resume + interview mastery",
    icon: Target, color: "text-orange-400", bgColor: "bg-orange-500/10", borderColor: "border-orange-500/30",
    focusAreas: [
      { title: "Complete DSA (top 150 patterns)", items: ["Graphs", "DP", "Tries", "Heaps", "Segment Tree (optional)"] },
      { title: "Build résumé around", items: ["1-2 high-impact projects", "Internship experience", "Open-source contributions"] },
      { title: "Mock interviews", description: "1-2 every week" },
      { title: "Learn deeper System Design", description: "(for big companies)", items: ["URL shortener", "Instagram feed", "WhatsApp chat service", "Food delivery system"] },
      { title: "Apply on", items: ["Careers pages", "LinkedIn", "Referrals", "Hiring Challenges"] },
    ],
  },
];

type DifficultyLevel = "Easy" | "Easy-Medium" | "Medium" | "Hard";

interface SyllabusModule {
  title: string;
  topics: string[];
}

interface RoadmapCard {
  title: string;
  icon: React.ElementType;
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
}

const roadmapCards: RoadmapCard[] = [
  {
    title: "DSA Mastery", icon: Brain, category: "DSA",
    description: "Master all major DSA topics from arrays to graphs, dynamic programming, and advanced trees.",
    duration: "12 weeks", difficulty: "Hard", goal: "FAANG Interviews", prereq: "Basic C++/Java",
    color: "text-red-400", bgColor: "bg-red-500/10", borderColor: "border-red-500/30",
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
      { title: "14. Graphs", topics: ["BFS & DFS", "Cycle Detection", "Topological Sort", "Dijkstra's Algorithm", "Bellman-Ford", "Floyd-Warshall", "MST (Kruskal, Prim)", "Bridges & Articulation Points"] },
      { title: "15. Dynamic Programming", topics: ["0/1 Knapsack", "Longest Common Subsequence", "Longest Increasing Subsequence", "Matrix Chain Multiplication", "Coin Change", "Edit Distance", "DP on Trees", "DP on Grids", "Bitmask DP"] },
      { title: "16. Tries", topics: ["Insert & Search", "Auto-complete", "Word Break Problem", "Maximum XOR", "Count Distinct Substrings"] },
      { title: "17. Segment Trees & BIT", topics: ["Range Sum Query", "Range Min/Max Query", "Lazy Propagation", "Fenwick Tree (BIT)", "Count of Smaller Numbers After Self"] },
      { title: "18. Interview Masterclass", topics: ["Top 50 FAANG patterns", "Mock Interview Strategy", "Communication Tips", "Time Management in Interviews"] },
    ],
  },
  {
    title: "Web Development — MERN Stack", icon: Globe, category: "Web Dev",
    description: "Build full-stack apps with MongoDB, Express, React & Node.js from scratch to deployment.",
    duration: "16 weeks", difficulty: "Medium", goal: "Full Stack Dev Role", prereq: "HTML, CSS, JS basics",
    color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-500/30",
    syllabus: [
      { title: "1. HTML & CSS Deep Dive", topics: ["Semantic HTML5", "Flexbox & CSS Grid", "Responsive Design", "CSS Variables & Animations", "Tailwind CSS"] },
      { title: "2. JavaScript Mastery", topics: ["ES6+ Features", "Closures & Hoisting", "Promises & Async/Await", "DOM Manipulation", "Event Loop", "Prototypes & Classes"] },
      { title: "3. React Fundamentals", topics: ["JSX & Components", "Props & State", "Hooks (useState, useEffect, useRef)", "Context API", "React Router", "Conditional Rendering"] },
      { title: "4. Advanced React", topics: ["Custom Hooks", "useReducer & useMemo", "React Query / TanStack Query", "Error Boundaries", "Lazy Loading & Suspense", "Performance Optimization"] },
      { title: "5. TypeScript", topics: ["Types & Interfaces", "Generics", "Type Guards", "Utility Types", "TypeScript with React"] },
      { title: "6. Node.js & Express", topics: ["Node.js Basics & Event Loop", "Express Routing & Middleware", "REST API Design", "Error Handling", "File Uploads (Multer)", "Authentication (JWT, bcrypt)"] },
      { title: "7. MongoDB & Mongoose", topics: ["CRUD Operations", "Schema Design", "Indexing & Aggregation", "Mongoose Models & Validation", "Population & References"] },
      { title: "8. Authentication & Security", topics: ["JWT Tokens", "OAuth 2.0 (Google, GitHub)", "Session Management", "CORS & Helmet", "Rate Limiting", "Input Validation"] },
      { title: "9. State Management", topics: ["Redux Toolkit", "Zustand", "Global vs Local State", "Redux Thunk & Saga basics"] },
      { title: "10. Testing", topics: ["Jest Basics", "React Testing Library", "API Testing (Supertest)", "E2E Testing (Cypress basics)"] },
      { title: "11. Deployment & DevOps", topics: ["Git & GitHub Workflow", "Vercel / Netlify (Frontend)", "Railway / Render (Backend)", "Environment Variables", "CI/CD Basics", "Docker Introduction"] },
      { title: "12. Capstone Projects", topics: ["Full-Stack E-commerce App", "Real-time Chat App (Socket.io)", "Blog Platform with Auth", "Portfolio Website"] },
    ],
  },
  {
    title: "Machine Learning & AI", icon: Cpu, category: "ML/AI",
    description: "From Python basics to neural networks, NLP, and real-world ML project deployment.",
    duration: "20 weeks", difficulty: "Hard", goal: "ML Engineer Role", prereq: "Python, basic math",
    color: "text-purple-400", bgColor: "bg-purple-500/10", borderColor: "border-purple-500/30",
    syllabus: [
      { title: "1. Python for ML", topics: ["NumPy & Arrays", "Pandas DataFrames", "Matplotlib & Seaborn", "Data Cleaning & Preprocessing"] },
      { title: "2. Mathematics Foundation", topics: ["Linear Algebra (Vectors, Matrices)", "Probability & Statistics", "Calculus (Derivatives, Gradients)", "Bayes' Theorem"] },
      { title: "3. Exploratory Data Analysis", topics: ["Data Visualization", "Feature Engineering", "Handling Missing Data", "Outlier Detection", "Correlation Analysis"] },
      { title: "4. Supervised Learning", topics: ["Linear Regression", "Logistic Regression", "Decision Trees & Random Forest", "SVM", "KNN", "Naive Bayes", "Gradient Boosting (XGBoost, LightGBM)"] },
      { title: "5. Unsupervised Learning", topics: ["K-Means Clustering", "Hierarchical Clustering", "PCA (Dimensionality Reduction)", "DBSCAN", "Association Rules"] },
      { title: "6. Model Evaluation", topics: ["Train/Test Split & Cross-Validation", "Confusion Matrix, Precision, Recall, F1", "ROC-AUC Curve", "Bias-Variance Tradeoff", "Hyperparameter Tuning (Grid/Random Search)"] },
      { title: "7. Neural Networks Basics", topics: ["Perceptrons & Activation Functions", "Forward & Backpropagation", "Loss Functions & Optimizers", "TensorFlow / Keras Basics", "PyTorch Basics"] },
      { title: "8. Deep Learning", topics: ["CNNs (Image Classification)", "RNNs & LSTMs (Sequence Data)", "Transfer Learning", "GANs Introduction", "Autoencoders"] },
      { title: "9. Natural Language Processing", topics: ["Text Preprocessing (Tokenization, Stemming)", "Bag of Words & TF-IDF", "Word Embeddings (Word2Vec, GloVe)", "Transformers & BERT", "Sentiment Analysis Project"] },
      { title: "10. Computer Vision", topics: ["Image Preprocessing", "Object Detection (YOLO basics)", "Image Segmentation", "OpenCV Essentials", "Face Detection Project"] },
      { title: "11. MLOps & Deployment", topics: ["Model Serialization (Pickle, Joblib)", "Flask / FastAPI for ML APIs", "Docker for ML", "MLflow Basics", "Cloud Deployment (AWS SageMaker / GCP)"] },
      { title: "12. Capstone Projects", topics: ["House Price Prediction", "Movie Recommendation System", "Chatbot with NLP", "Image Classifier (CNN)", "End-to-End ML Pipeline"] },
    ],
  },
  {
    title: "System Design & HLD", icon: Server, category: "System Design",
    description: "Learn distributed systems, load balancing, caching, database sharding & microservices.",
    duration: "8 weeks", difficulty: "Hard", goal: "Senior SDE Interviews", prereq: "DSA + Backend basics",
    color: "text-pink-400", bgColor: "bg-pink-500/10", borderColor: "border-pink-500/30",
    syllabus: [
      { title: "1. Fundamentals", topics: ["Client-Server Architecture", "Horizontal vs Vertical Scaling", "Latency vs Throughput", "CAP Theorem", "ACID vs BASE"] },
      { title: "2. Networking & Protocols", topics: ["DNS, HTTP/HTTPS", "TCP vs UDP", "WebSockets", "REST vs GraphQL vs gRPC", "CDNs"] },
      { title: "3. Databases", topics: ["SQL vs NoSQL", "Database Indexing", "Sharding & Partitioning", "Replication (Master-Slave, Multi-Master)", "Consistent Hashing"] },
      { title: "4. Caching", topics: ["Cache Strategies (Write-Through, Write-Back)", "Redis & Memcached", "Cache Eviction Policies (LRU, LFU)", "CDN Caching", "Application-level Caching"] },
      { title: "5. Message Queues & Streaming", topics: ["Kafka Basics", "RabbitMQ", "Pub/Sub Pattern", "Event-Driven Architecture", "Dead Letter Queues"] },
      { title: "6. Load Balancing & Proxies", topics: ["Round Robin, Least Connections", "L4 vs L7 Load Balancing", "Reverse Proxy (Nginx)", "API Gateway", "Rate Limiting & Throttling"] },
      { title: "7. Microservices", topics: ["Monolith vs Microservices", "Service Discovery", "API Gateway Pattern", "Circuit Breaker", "Saga Pattern", "Inter-service Communication"] },
      { title: "8. Real-World System Designs", topics: ["URL Shortener (Bit.ly)", "Instagram / Twitter Feed", "WhatsApp Chat System", "Uber / Ride-sharing", "YouTube / Netflix Streaming", "Google Docs (Collaborative Editing)", "E-commerce (Amazon scale)", "Notification System"] },
    ],
  },
  {
    title: "Core CS Subjects", icon: BookOpen, category: "Core CS",
    description: "OS, DBMS, Computer Networks, and OOP — the must-know subjects for placements.",
    duration: "10 weeks", difficulty: "Medium", goal: "Campus + Off-campus", prereq: "None",
    color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30",
    syllabus: [
      { title: "1. Object-Oriented Programming", topics: ["Classes & Objects", "Encapsulation & Abstraction", "Inheritance & Polymorphism", "SOLID Principles", "Design Patterns Intro"] },
      { title: "2. Operating Systems — Processes", topics: ["Process vs Thread", "Process Scheduling (FCFS, SJF, RR, Priority)", "Context Switching", "Inter-Process Communication", "Deadlocks (Detection, Prevention, Avoidance)"] },
      { title: "3. OS — Memory Management", topics: ["Paging & Segmentation", "Virtual Memory", "Page Replacement (FIFO, LRU, Optimal)", "Thrashing", "Memory Allocation (First Fit, Best Fit)"] },
      { title: "4. OS — File Systems & Synchronization", topics: ["File Allocation Methods", "Disk Scheduling (SCAN, C-SCAN, SSTF)", "Semaphores & Mutex", "Producer-Consumer Problem", "Reader-Writer Problem"] },
      { title: "5. DBMS — Fundamentals", topics: ["ER Diagrams & Schema Design", "Normalization (1NF, 2NF, 3NF, BCNF)", "Keys (Primary, Foreign, Candidate, Super)", "SQL Queries (Joins, Subqueries, Aggregations)", "Views & Indexes"] },
      { title: "6. DBMS — Transactions & Concurrency", topics: ["ACID Properties", "Serializability", "Conflict & View Serializability", "Two-Phase Locking", "Deadlock in DBMS", "Recovery Techniques (Log-based, Checkpointing)"] },
      { title: "7. Computer Networks — Basics", topics: ["OSI & TCP/IP Model", "IP Addressing & Subnetting", "MAC Address & ARP", "DNS & DHCP", "HTTP, HTTPS, FTP, SMTP"] },
      { title: "8. CN — Transport & Application Layer", topics: ["TCP vs UDP", "TCP 3-Way Handshake", "Flow Control & Congestion Control", "Sliding Window Protocol", "Sockets & Port Numbers"] },
      { title: "9. CN — Network & Data Link Layer", topics: ["Routing Algorithms (Dijkstra, Bellman-Ford)", "NAT & Firewalls", "Error Detection (CRC, Checksum)", "Ethernet & Wi-Fi", "VLANs & Switching"] },
      { title: "10. Interview Prep — CS Fundamentals", topics: ["Top 50 OS Questions", "Top 50 DBMS Questions", "Top 50 CN Questions", "OOP Interview Patterns", "CS Subjects Rapid Revision"] },
    ],
  },
  {
    title: "SQL & Data Engineering", icon: Database, category: "Core CS",
    description: "SQL mastery from basics to window functions, query optimization, and ETL pipelines.",
    duration: "6 weeks", difficulty: "Easy-Medium", goal: "Data Analyst/Engineer", prereq: "Basic programming",
    color: "text-orange-400", bgColor: "bg-orange-500/10", borderColor: "border-orange-500/30",
    syllabus: [
      { title: "1. SQL Basics", topics: ["SELECT, WHERE, ORDER BY", "INSERT, UPDATE, DELETE", "Data Types", "DISTINCT, LIMIT, OFFSET", "Aliases & Comments"] },
      { title: "2. Filtering & Aggregation", topics: ["AND, OR, NOT, IN, BETWEEN", "LIKE & Wildcards", "GROUP BY & HAVING", "COUNT, SUM, AVG, MIN, MAX", "NULL Handling (IS NULL, COALESCE)"] },
      { title: "3. Joins & Subqueries", topics: ["INNER JOIN, LEFT JOIN, RIGHT JOIN", "FULL OUTER JOIN, CROSS JOIN", "Self Join", "Correlated & Non-Correlated Subqueries", "EXISTS vs IN"] },
      { title: "4. Advanced SQL", topics: ["Window Functions (ROW_NUMBER, RANK, DENSE_RANK)", "LEAD, LAG, NTILE", "CTEs (Common Table Expressions)", "Recursive CTEs", "CASE Statements & Pivoting"] },
      { title: "5. Query Optimization", topics: ["EXPLAIN & Query Plans", "Indexing (B-Tree, Hash)", "Query Optimization Techniques", "Partitioning", "Denormalization Trade-offs"] },
      { title: "6. Database Design", topics: ["ER Modeling", "Normalization (1NF–BCNF)", "Star Schema & Snowflake Schema", "Slowly Changing Dimensions"] },
      { title: "7. ETL & Data Pipelines", topics: ["Extract, Transform, Load Concepts", "Data Warehousing Basics", "Apache Airflow Introduction", "Batch vs Stream Processing", "Data Quality & Validation"] },
      { title: "8. Practice & Projects", topics: ["SQL Interview Questions (Top 100)", "E-commerce Analytics Dashboard", "Employee Database Analysis", "Real-time Data Pipeline Project"] },
    ],
  },
  {
    title: "Aptitude & Reasoning", icon: Calculator, category: "Aptitude",
    description: "Quantitative aptitude, logical reasoning, and verbal ability for placement aptitude rounds.",
    duration: "4 weeks", difficulty: "Easy", goal: "Clear Aptitude Rounds", prereq: "None",
    color: "text-teal-400", bgColor: "bg-teal-500/10", borderColor: "border-teal-500/30",
    syllabus: [
      { title: "1. Number System & Arithmetic", topics: ["HCF & LCM", "Divisibility Rules", "Percentages", "Profit & Loss", "Simple & Compound Interest"] },
      { title: "2. Algebra & Ratios", topics: ["Ratio & Proportion", "Mixtures & Alligation", "Averages", "Ages Problems", "Partnerships"] },
      { title: "3. Time, Speed & Work", topics: ["Time & Distance", "Trains & Boats", "Time & Work", "Pipes & Cisterns", "Relative Speed"] },
      { title: "4. Geometry & Mensuration", topics: ["Triangles & Circles", "Area & Perimeter", "Volume & Surface Area", "Coordinate Geometry Basics", "Trigonometry Basics"] },
      { title: "5. Permutations & Probability", topics: ["Permutations & Combinations", "Probability Basics", "Dice & Cards Problems", "Conditional Probability", "Bayes' Theorem"] },
      { title: "6. Logical Reasoning", topics: ["Blood Relations", "Seating Arrangements", "Syllogisms", "Coding-Decoding", "Direction Sense", "Puzzles"] },
      { title: "7. Verbal Ability", topics: ["Reading Comprehension", "Para Jumbles", "Sentence Correction", "Vocabulary & Synonyms/Antonyms", "Fill in the Blanks"] },
      { title: "8. Mock Tests & Practice", topics: ["TCS NQT Pattern", "Infosys InfyTQ Pattern", "Wipro NLTH Pattern", "Cognizant GenC Pattern", "Full-Length Mock Tests"] },
    ],
  },
  {
    title: "Low Level Design", icon: Wrench, category: "System Design",
    description: "SOLID principles, design patterns, and building real OOP systems like parking lot, elevator.",
    duration: "8 weeks", difficulty: "Hard", goal: "SDE-2+ Interviews", prereq: "OOP + DSA basics",
    color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30",
    syllabus: [
      { title: "1. OOP Foundations", topics: ["Classes, Objects, Constructors", "Encapsulation & Abstraction", "Inheritance & Polymorphism", "Interfaces & Abstract Classes", "Composition vs Inheritance"] },
      { title: "2. SOLID Principles", topics: ["Single Responsibility", "Open/Closed Principle", "Liskov Substitution", "Interface Segregation", "Dependency Inversion"] },
      { title: "3. Creational Patterns", topics: ["Singleton", "Factory & Abstract Factory", "Builder Pattern", "Prototype Pattern"] },
      { title: "4. Structural Patterns", topics: ["Adapter Pattern", "Decorator Pattern", "Facade Pattern", "Proxy Pattern", "Composite Pattern"] },
      { title: "5. Behavioral Patterns", topics: ["Observer Pattern", "Strategy Pattern", "Command Pattern", "State Pattern", "Chain of Responsibility", "Iterator Pattern"] },
      { title: "6. UML & Class Diagrams", topics: ["Class Diagrams", "Sequence Diagrams", "Use Case Diagrams", "Relationships (Association, Aggregation, Composition)"] },
      { title: "7. Real-World LLD Problems", topics: ["Parking Lot System", "Elevator System", "Library Management", "Tic-Tac-Toe Game", "Snake & Ladder", "Splitwise (Expense Sharing)", "BookMyShow (Ticket Booking)"] },
      { title: "8. Advanced LLD", topics: ["Vending Machine", "ATM System", "Hotel Booking System", "Chess Game", "Food Delivery App", "LRU Cache Implementation", "Rate Limiter Design"] },
    ],
  },
  {
    title: "DevOps & Cloud Basics", icon: Cloud, category: "Web Dev",
    description: "Docker, Kubernetes, CI/CD pipelines, AWS/GCP basics for modern development workflows.",
    duration: "10 weeks", difficulty: "Medium", goal: "Cloud/DevOps Roles", prereq: "Linux basics, Git",
    color: "text-cyan-400", bgColor: "bg-cyan-500/10", borderColor: "border-cyan-500/30",
    syllabus: [
      { title: "1. Linux & Shell Scripting", topics: ["Linux File System", "Common Commands (grep, awk, sed)", "File Permissions & Users", "Shell Scripting Basics", "Cron Jobs & Automation"] },
      { title: "2. Git & Version Control", topics: ["Git Branching Strategies", "Merge vs Rebase", "Git Hooks", "Pull Requests & Code Review", "Monorepo vs Polyrepo"] },
      { title: "3. Docker", topics: ["Containers vs VMs", "Dockerfile & Images", "Docker Compose", "Volumes & Networking", "Multi-stage Builds", "Docker Hub & Registry"] },
      { title: "4. Kubernetes", topics: ["Pods, Services, Deployments", "ReplicaSets & Scaling", "ConfigMaps & Secrets", "Ingress & Load Balancing", "Helm Charts Intro", "K8s Architecture (Master, Worker Nodes)"] },
      { title: "5. CI/CD Pipelines", topics: ["GitHub Actions", "Jenkins Basics", "GitLab CI/CD", "Build, Test, Deploy Stages", "Artifact Management"] },
      { title: "6. Cloud — AWS Basics", topics: ["EC2, S3, RDS", "IAM & Security Groups", "Lambda (Serverless)", "CloudFront & Route 53", "VPC & Subnets"] },
      { title: "7. Cloud — GCP & Azure Intro", topics: ["GCP Compute & Storage", "Cloud Functions", "Azure App Service", "Multi-Cloud Strategy", "Cost Optimization"] },
      { title: "8. Monitoring & Infrastructure as Code", topics: ["Terraform Basics", "Ansible Introduction", "Prometheus & Grafana", "ELK Stack (Logging)", "Alerting & Incident Response"] },
    ],
  },
  {
    title: "Competitive Programming", icon: Swords, category: "DSA",
    description: "Advanced problem solving — segment trees, graph algorithms, number theory for CP contests.",
    duration: "24 weeks", difficulty: "Hard", goal: "CF/LC Expert", prereq: "Strong DSA foundation",
    color: "text-yellow-400", bgColor: "bg-yellow-500/10", borderColor: "border-yellow-500/30",
    syllabus: [
      { title: "1. Number Theory", topics: ["Primes & Sieve of Eratosthenes", "GCD (Euclidean Algorithm)", "Modular Arithmetic", "Fermat's Little Theorem", "Chinese Remainder Theorem", "Euler's Totient Function"] },
      { title: "2. Combinatorics", topics: ["nCr & nPr with Modular Inverse", "Stars and Bars", "Catalan Numbers", "Inclusion-Exclusion Principle", "Pigeonhole Principle"] },
      { title: "3. Advanced Graph Algorithms", topics: ["Strongly Connected Components (Tarjan, Kosaraju)", "Bridges & Articulation Points", "Euler Path & Circuit", "Max Flow (Ford-Fulkerson)", "Bipartite Matching", "LCA (Binary Lifting)"] },
      { title: "4. Advanced Trees", topics: ["Segment Trees with Lazy Propagation", "Fenwick Tree (BIT)", "Merge Sort Tree", "Heavy-Light Decomposition", "Centroid Decomposition", "Persistent Segment Trees"] },
      { title: "5. String Algorithms", topics: ["KMP & Z-Algorithm", "Rabin-Karp Hashing", "Suffix Array & LCP", "Aho-Corasick", "Trie-based Problems", "Manacher's Algorithm"] },
      { title: "6. Advanced DP", topics: ["DP with Bitmask", "Digit DP", "DP on Trees", "Convex Hull Trick", "Knuth Optimization", "Divide and Conquer DP", "SOS DP"] },
      { title: "7. Geometry", topics: ["Convex Hull (Graham Scan, Andrew's)", "Line Sweep", "Point in Polygon", "Closest Pair of Points", "Area of Polygon"] },
      { title: "8. Game Theory & Misc", topics: ["Sprague-Grundy Theorem", "Nim Game", "Matrix Exponentiation", "FFT (Fast Fourier Transform)", "Mo's Algorithm", "Square Root Decomposition"] },
      { title: "9. Contest Strategy", topics: ["Codeforces Rating Strategy", "Time Management in Contests", "Reading Problems Efficiently", "Debugging Under Pressure", "Upsolving Techniques"] },
    ],
  },
];

const filterTabs = ["All", "DSA", "Web Dev", "ML/AI", "Core CS", "Aptitude", "System Design"];

const difficultyDots: Record<DifficultyLevel, { dots: number; color: string }> = {
  Easy: { dots: 1, color: "bg-green-400" },
  "Easy-Medium": { dots: 2, color: "bg-yellow-400" },
  Medium: { dots: 2, color: "bg-yellow-400" },
  Hard: { dots: 3, color: "bg-red-400" },
};

const timelineSteps = [
  { icon: Target, title: "Pick Your Goal", desc: "Choose your target role or company", color: "text-blue-400", bgColor: "bg-blue-500/10", borderTop: "border-t-blue-400" },
  { icon: ClipboardList, title: "Follow the Roadmap", desc: "Week-by-week structured plan", color: "text-green-400", bgColor: "bg-green-500/10", borderTop: "border-t-green-400" },
  { icon: FlaskConical, title: "Practice & Test", desc: "Quizzes, problems, mock tests", color: "text-purple-400", bgColor: "bg-purple-500/10", borderTop: "border-t-purple-400" },
  { icon: Trophy, title: "Get Placed", desc: "Apply with confidence", color: "text-amber-400", bgColor: "bg-amber-500/10", borderTop: "border-t-amber-400" },
];

const personas = [
  { icon: Code, title: "I want to crack FAANG", recommended: ["DSA Mastery", "System Design", "OS / DBMS / CN", "Behavioral"], timeline: "6–12 months", color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-500/30" },
  { icon: Globe, title: "I want a web dev job", recommended: ["HTML / CSS / JS", "React", "Node + Express", "MongoDB", "DSA Basics", "Git"], timeline: "3–5 months", color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30" },
  { icon: BarChart3, title: "I want a data / analyst role", recommended: ["Excel", "SQL", "Python (Pandas)", "Statistics", "Power BI / Tableau", "Aptitude"], timeline: "2–4 months", color: "text-purple-400", bgColor: "bg-purple-500/10", borderColor: "border-purple-500/30" },
  { icon: Brain, title: "I want to be an AI / ML Engineer", recommended: ["Python", "Linear Algebra & Stats", "Pandas / NumPy", "Scikit-learn", "Deep Learning (PyTorch)", "LLMs & RAG"], timeline: "6–9 months", color: "text-fuchsia-400", bgColor: "bg-fuchsia-500/10", borderColor: "border-fuchsia-500/30" },
  { icon: Cpu, title: "I want a Software Developer (SDE) role", recommended: ["Java / C++ / Python", "DSA", "OOP", "DBMS / SQL", "Git", "1 Full-stack Project"], timeline: "4–6 months", color: "text-cyan-400", bgColor: "bg-cyan-500/10", borderColor: "border-cyan-500/30" },
  { icon: Cloud, title: "I want a DevOps / Cloud Engineer role", recommended: ["Linux & Bash", "Docker", "Kubernetes", "AWS / GCP", "CI/CD", "Terraform"], timeline: "4–7 months", color: "text-sky-400", bgColor: "bg-sky-500/10", borderColor: "border-sky-500/30" },
  { icon: Laptop, title: "I want a Mobile App Developer role", recommended: ["Dart + Flutter / React Native", "REST APIs", "Firebase", "State Management", "App Deployment"], timeline: "3–5 months", color: "text-emerald-400", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-500/30" },
  { icon: Database, title: "I want a Backend Engineer role", recommended: ["Node.js / Spring / Django", "REST + GraphQL", "PostgreSQL", "Redis", "System Design", "Docker"], timeline: "4–6 months", color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30" },
  { icon: Wrench, title: "I want a service-company job", recommended: ["Aptitude", "C / Java basics", "DBMS & SQL", "Communication", "1 Mini Project"], timeline: "2–3 months", color: "text-orange-400", bgColor: "bg-orange-500/10", borderColor: "border-orange-500/30" },
];

const faqs = [
  { q: "Are these roadmaps beginner-friendly?", a: "Yes! Each roadmap starts from scratch with prerequisites clearly listed. Even if you're in 2nd year with no coding background, you can start." },
  { q: "How long does it take to complete a roadmap?", a: "Depending on your pace, DSA takes 8–12 weeks (2–3 hrs/day). Aptitude can be done in 3–4 weeks. We show estimated durations on each roadmap card." },
  { q: "Can I follow multiple roadmaps at once?", a: "We recommend picking 1 primary roadmap (DSA or Web Dev) and 1 supporting roadmap (Aptitude or Core CS) simultaneously." },
  { q: "Are roadmaps updated for current hiring trends?", a: "Yes, we update roadmaps every quarter based on company hiring patterns and student feedback." },
  { q: "Do roadmaps include practice problems?", a: "Free roadmaps show the learning path. Premium unlocks 450+ linked practice problems, quizzes, and mock tests at each node." },
];

// ── Component ───────────────────────────────────────────────────────
const Roadmaps = () => {
  const [activeTab, setActiveTab] = useState<"cards" | "yearly" | "courses">("cards");
  const [filter, setFilter] = useState("All");
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredCards = filter === "All" ? roadmapCards : roadmapCards.filter(c => c.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── HERO ─────────────────────────────────── */}
      <section className="pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-background dark:from-[#0a0e27] dark:via-[#0f172a] dark:to-[#1e1b4b]" />
        <div className="absolute inset-0 bg-grid-animated opacity-20 dark:opacity-30" />
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[150px] animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground">
            Your Step-by-Step Path to a{" "}
            <span className="gradient-text-neon">Tech Job</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
            Stop random grinding. Follow structured roadmaps used by 12,000+ students to crack Amazon, Google, Microsoft & more.
          </p>

          {/* Stat badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            {[
              { icon: MapPin, label: "10+ Roadmaps" },
              { icon: Clock, label: "Avg. 3–6 months to placement-ready" },
              { icon: CheckCircle, label: "Used by 700+ placed students" },
            ].map((s) => (
              <div key={s.label} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel text-sm font-medium text-foreground">
                <s.icon className="w-4 h-4 text-primary" />
                {s.label}
              </div>
            ))}
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filterTabs.map((t) => (
              <button
                key={t}
                onClick={() => { setFilter(t); setActiveTab("cards"); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW ROADMAPS WORK — Timeline ─────────── */}
      <section className="py-16 border-b border-border">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-12">
            How Roadmaps Work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* connector line (desktop) */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 border-t-2 border-dashed border-border" />

            {timelineSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="relative flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-full ${step.bgColor} flex items-center justify-center mb-4 relative z-10 border-2 ${step.borderTop.replace("border-t-", "border-")} bg-card`}>
                    <Icon className={`w-7 h-7 ${step.color}`} />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground italic border-t border-border pt-6 max-w-2xl mx-auto">
              "Most students who follow a structured roadmap get placed 2× faster than those who don't."
            </p>
          </div>
        </div>
      </section>

      {/* ── TAB NAVIGATION ───────────────────────── */}
      <section className="py-4 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto">
            {([
              { key: "cards" as const, icon: Layers, label: "Roadmap Cards" },
              { key: "yearly" as const, icon: GraduationCap, label: "4-Year Roadmap" },
              { key: "courses" as const, icon: BookOpen, label: "Course Progress" },
            ]).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeTab === tab.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROADMAP CARDS GRID ───────────────────── */}
      {activeTab === "cards" && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCards.map((card) => {
                const Icon = card.icon;
                const diff = difficultyDots[card.difficulty];
                return (
                  <div
                    key={card.title}
                    className={`p-6 rounded-2xl bg-card border ${card.borderColor} hover:border-primary/50 transition-all group`}
                  >
                    {/* top gradient banner */}
                    <div className={`h-2 rounded-full ${card.bgColor} mb-5`} />

                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${card.color}`} />
                      </div>
                      <span className={`px-2.5 py-0.5 text-xs rounded-full ${card.bgColor} ${card.color} font-medium`}>
                        {card.category}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-foreground mb-2">{card.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{card.description}</p>

                    {/* info rows */}
                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>Duration: <span className="text-foreground font-medium">{card.duration}</span></span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <BarChart3 className="w-4 h-4 text-primary" />
                        <span>Difficulty:</span>
                        <span className="flex gap-1">
                          {Array.from({ length: 3 }).map((_, i) => (
                            <span key={i} className={`w-2.5 h-2.5 rounded-full ${i < diff.dots ? diff.color : "bg-secondary"}`} />
                          ))}
                        </span>
                        <span className="text-foreground font-medium">{card.difficulty}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Target className="w-4 h-4 text-primary" />
                        <span>Goal: <span className="text-foreground font-medium">{card.goal}</span></span>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground mb-4">
                      <span className="font-medium text-foreground">Prereq:</span> {card.prereq}
                    </p>

                    {/* progress */}
                    <div className="mb-4">
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full w-0 bg-primary rounded-full" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">0% — Start Now</p>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setExpandedCard(expandedCard === card.title ? null : card.title)}
                        className="flex-1 text-center px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                      >
                        {expandedCard === card.title ? "Hide Syllabus" : "View Roadmap"}
                        <ChevronDown className={`w-4 h-4 transition-transform ${expandedCard === card.title ? "rotate-180" : ""}`} />
                      </button>
                      <button className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors flex items-center gap-1">
                        <Plus className="w-4 h-4" /> Add to Plan
                      </button>
                    </div>

                    {/* Expanded Syllabus */}
                    {expandedCard === card.title && (
                      <div className="mt-5 pt-5 border-t border-border space-y-3 max-h-[500px] overflow-y-auto pr-1">
                        <p className="text-xs font-bold text-primary uppercase tracking-wider mb-3">
                          📚 {card.syllabus.length} Modules • Full Syllabus
                        </p>
                        {card.syllabus.map((mod, mIdx) => (
                          <div key={mIdx} className="p-3 rounded-xl bg-secondary/50 border border-border">
                            <h4 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                              <span className={`w-6 h-6 rounded-md ${card.bgColor} flex items-center justify-center text-xs font-bold ${card.color}`}>
                                {mIdx + 1}
                              </span>
                              {mod.title.replace(/^\d+\.\s*/, '')}
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {mod.topics.map((topic, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-2 py-0.5 text-xs rounded-md bg-background border border-border text-muted-foreground"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 4-YEAR ROADMAP ───────────────────────── */}
      {activeTab === "yearly" && (
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                Complete 4-Year B.Tech Placement Roadmap
              </h2>
              <p className="text-muted-foreground">
                From freshman to placement-ready — follow this structured path.
              </p>
            </div>
            <div className="space-y-8">
              {yearlyRoadmap.map((year, idx) => {
                const Icon = year.icon;
                return (
                  <div key={idx} className={`p-6 md:p-8 rounded-2xl bg-card border ${year.borderColor} hover:border-primary/50 transition-all`}>
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${year.bgColor}`}>
                        <Icon className={`w-7 h-7 ${year.color}`} />
                      </div>
                      <div>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${year.bgColor} ${year.color}`}>{year.year}</span>
                        <h3 className="font-display font-bold text-2xl text-foreground mt-1">{year.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1"><span className="text-primary font-medium">Goal:</span> {year.goal}</p>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {year.focusAreas.map((area, areaIdx) => (
                        <div key={areaIdx} className="p-4 rounded-xl bg-secondary/50 border border-border">
                          <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                            <CheckCircle className={`w-4 h-4 ${year.color}`} />
                            {area.title}
                          </h4>
                          {area.description && <p className="text-sm text-muted-foreground mb-2">{area.description}</p>}
                          {area.items && (
                            <ul className="space-y-1">
                              {area.items.map((item, i) => (
                                <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />{item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── FREE LANGUAGE COURSES (always visible) ────────── */}
      <section className="py-12 border-t border-border bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-3">
              <Code className="w-4 h-4" />
              Free Programming Courses
            </div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">
              Master a Language — End-to-End
            </h2>
            <p className="text-muted-foreground">
              Self-paced course pages with topics, examples, and quick references.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              { name: "C Programming", href: "/courses/c", color: "from-emerald-500/20 to-teal-500/10", icon: "C" },
              { name: "C++ Complete", href: "/courses/cpp", color: "from-blue-500/20 to-indigo-500/10", icon: "C++" },
              { name: "Java Mastery", href: "/courses/java", color: "from-purple-500/20 to-pink-500/10", icon: "Ja" },
              { name: "Python Pro", href: "/courses/python", color: "from-yellow-500/20 to-amber-500/10", icon: "Py" },
              { name: "HTML & Web", href: "/courses/html", color: "from-green-500/20 to-lime-500/10", icon: "</>" },
            ].map((c) => (
              <Link
                key={c.name}
                to={c.href}
                className={`group rounded-2xl p-6 border border-border bg-gradient-to-br ${c.color} hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-xl`}
              >
                <div className="w-12 h-12 rounded-xl bg-background/80 backdrop-blur flex items-center justify-center mb-4 font-display font-bold text-primary text-lg group-hover:scale-110 transition-transform">
                  {c.icon}
                </div>
                <h4 className="text-lg font-bold text-foreground mb-1">{c.name}</h4>
                <div className="flex items-center gap-1 text-primary text-sm font-semibold mt-3">
                  Open Course
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSE PROGRESS ──────────────────────── */}
      {activeTab === "courses" && (
        <>
          <section className="py-8 border-b border-border">
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-xl text-foreground">Your Progress</h2>
                <p className="text-sm text-muted-foreground">Track your learning journey</p>
              </div>
              <Link to="/dsa-practice" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                Go to Practice <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground mb-8">Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {courseCategories.map((category, idx) => {
                  const Icon = category.icon;
                  const totalLessons = category.courses.reduce((acc, c) => acc + c.total, 0);
                  const completedLessons = category.courses.reduce((acc, c) => acc + c.completed, 0);
                  const progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
                  return (
                    <div key={idx} className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${category.bgColor}`}>
                          <Icon className={`w-6 h-6 ${category.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-display font-bold text-foreground">{category.title}</h3>
                          <p className="text-sm text-muted-foreground">{progress}% Complete</p>
                        </div>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden mb-4">
                        <div className="h-full bg-gradient-to-r from-primary to-blue-500 transition-all" style={{ width: `${progress}%` }} />
                      </div>
                      <div className="space-y-3">
                        {category.courses.map((course, cIdx) => {
                          const cp = course.total > 0 ? Math.round((course.completed / course.total) * 100) : 0;
                          return (
                            <a key={cIdx} href={course.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                              <div>
                                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{course.name}</p>
                                <p className="text-xs text-muted-foreground">{course.completed} / {course.total}</p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-muted-foreground">{cp}%</span>
                                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── Interactive Roadmap Preview ───────────── */}
      <RoadmapPreview />

      {/* ── WHICH PATH IS RIGHT FOR YOU? ─────────── */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
              Which Path Is Right For You?
            </h2>
            <p className="text-muted-foreground">Not sure where to start? Pick your goal.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personas.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className={`p-6 rounded-2xl bg-card border ${p.borderColor} hover:border-primary/50 transition-all text-center`}>
                  <div className={`w-16 h-16 rounded-full ${p.bgColor} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-8 h-8 ${p.color}`} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-3">{p.title}</h3>
                  <div className="flex flex-wrap gap-2 justify-center mb-3">
                    {p.recommended.map((r) => (
                      <span key={r} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">{r}</span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground mb-4">
                    <Clock className="w-3 h-3" /> {p.timeline}
                  </span>
                  <Link
                    to="/roadmaps"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors"
                  >
                    Start This Path <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────── */}
      <section className="py-16 border-t border-border">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground text-center mb-10">
            Common Questions About Roadmaps
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-bold text-foreground pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Practice CTA ─────────────────────────── */}
      <section className="py-12 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">Ready to Practice?</h2>
          <p className="text-muted-foreground mb-6">Apply what you've learned with our curated problem sets.</p>
          <Link to="/dsa-practice" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon">
            Start Practicing <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Roadmaps;
