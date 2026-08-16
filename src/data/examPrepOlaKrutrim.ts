import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * Ola & Krutrim (SDE-1, ML Engineer) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/ola-krutrim-prep
 */
export const olaKrutrimPrep: ExamPrepCompany = {
  slug: "ola-krutrim-prep",
  name: "Ola & Krutrim",
  domain: "olacabs.com",
  brandColor: "#B4D80B",
  category: "Indian Unicorn",
  role: "SDE-1, ML Engineer",
  examMode: "Online assessment (2–4 coding problems) + Technical (DSA, System Design, ML) + Hiring Manager",
  totalSummary: "SDE-1 focus: DSA, geospatial systems, and distributed services. ML Engineer focus: Python, SQL, ML fundamentals, LLM fine-tuning, and mobility-specific AI cases like ETA and demand forecasting.",
  seoTitle: "Ola & Krutrim SDE-1 & ML Engineer Interview Prep Guide 2026 | CodeStudio",
  seoDescription: "Complete Ola & Krutrim 2026 prep guide: SDE-1 mobility system design, ML Engineer LLM and ETA cases, coding assessment patterns, 8-week roadmap, and sample question banks.",
  h1: "Ola & Krutrim SDE-1 & ML Engineer — Hiring Structure, Syllabus & 8-Week Prep Plan",
  intro: "Ola and Krutrim offer opportunities at the intersection of mobility and AI. Ola's engineering team focuses on large-scale geospatial systems, ride-matching, and pricing engines. Krutrim, India's AI unicorn, focuses on foundational LLMs, AI cloud infrastructure, and Indic-language processing. This guide provides a detailed preparation path for both software and machine learning tracks.",
  examStructure: [
    { name: "SDE-1 · Online Assessment", questions: "2–4 problems", time: "90–120 min", type: "DSA + Mobility Logic", difficulty: "Medium–Hard" },
    { name: "SDE-1 · DSA Interview", questions: "1–2 problems", time: "45–60 min", type: "Live Coding & Optimization", difficulty: "Medium–Hard" },
    { name: "SDE-1 · System Design", questions: "1–2 cases", time: "45–60 min", type: "Geospatial & Distributed Services", difficulty: "Hard" },
    { name: "ML · Coding/SQL Assessment", questions: "Mixed", time: "90 min", type: "Python, DSA, SQL", difficulty: "Medium" },
    { name: "ML · Fundamentals Round", questions: "Varies", time: "45–60 min", type: "Stats, Modeling, Evaluation", difficulty: "Medium–Hard" },
    { name: "ML · Applied/Systems Round", questions: "1–2 cases", time: "60 min", type: "Model Training & Serving at Scale", difficulty: "Hard" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 — Core DSA & Backend",
      groups: [
        { title: "Advanced Arrays & Strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Sorting-based optimization", "Subarrays & subsequences", "Coordinate compression", "Minimum window", "String matching (KMP/Rabin-Karp)"] },
        { title: "Graphs & Mobility", items: ["BFS & DFS", "Connected components", "Cycle detection", "Topological sort", "Dijkstra (Route optimization)", "Minimum spanning tree", "DSU", "Multi-source BFS", "A* search basics", "Geohashing basics"] },
        { title: "Dynamic Programming", items: ["House robber", "Coin change", "0/1 Knapsack", "Subset sum", "Grid DP", "LIS", "LCS", "Edit distance", "Stock buy-sell", "Interval DP", "Tree DP"] },
        { title: "Backend Systems", items: ["REST & gRPC", "Microservices", "Load balancing", "Caching strategies", "DB Indexing & Sharding", "Message queues (Kafka/RabbitMQ)", "CAP Theorem", "Idempotency", "Rate limiting", "Observability (Logs, Metrics, Traces)"] },
      ],
    },
    {
      section: "2. ML Engineer — Modeling & Systems",
      groups: [
        { title: "Mathematics", items: ["Bayes’ theorem", "Random variables", "Expectation & Variance", "Common distributions", "Sampling techniques", "Hypothesis testing", "p-values", "A/B testing", "Central limit theorem", "Correlation vs Causation"] },
        { title: "Machine Learning Core", items: ["Linear & Logistic Regression", "Decision Trees & Random Forests", "Gradient Boosting (XGBoost/LightGBM)", "Clustering (K-Means/DBSCAN)", "PCA", "Feature Engineering", "Regularization (L1/L2)", "Cross-validation", "Model Calibration"] },
        { title: "Deep Learning & LLMs", items: ["Backpropagation", "Activation functions", "Optimizers (Adam/SGD)", "CNNs & RNNs", "Transformers", "Self-Attention Mechanism", "Tokenization (BPE/SentencePiece)", "LLM Fine-tuning (PEFT/LoRA)", "RAG Systems", "Quantization & Distillation"] },
        { title: "ML Systems", items: ["Data/Feature pipelines", "Model Serving (Latency vs Throughput)", "Online vs Batch Inference", "Monitoring & Drift detection", "GPU utilization", "Vector databases", "A/B testing for models"] },
      ],
    },
    {
      section: "3. Mobility & AI Specialty",
      groups: [
        { title: "Ola Specialty", items: ["Haversine distance", "Nearest-neighbor search", "Quadtrees & R-trees", "Spatial indexing", "Bipartite matching", "Demand-supply balancing", "Surge-pricing logic", "ETA prediction"] },
        { title: "Krutrim Specialty", items: ["Indic-language challenges", "Multilingual tokenization", "Causal language modeling", "Safety & Red teaming", "Large-scale inference", "Indic-language evaluation", "Low-resource NLP"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Geospatial Indexing", detail: "Implementing search for nearest drivers using Geohashes or Quadtrees." },
    { topic: "Ride-Booking State Machine", detail: "Handling transitions between requested, assigned, started, and completed states reliably." },
    { topic: "ETA Prediction Models", detail: "Using historical traffic, distance, and real-time conditions in a regression or deep learning framework." },
    { topic: "Transformer Complexity", detail: "Understanding O(n²d) attention complexity and its impact on long-context inference." },
    { topic: "Idempotent Payment Processing", detail: "Ensuring ride payments are processed exactly once despite retries or network failures." },
    { topic: "Demand Forecasting", detail: "Time-series forecasting to position drivers in high-demand areas before peak hours." },
  ],
  resources: [
    {
      group: "DSA & Coding",
      links: [
        { label: "LeetCode — Ola Tagged", url: "https://leetcode.com/company/ola/" },
        { label: "GeeksforGeeks Ola Archive", url: "https://www.geeksforgeeks.org/ola-cabs-interview-experience/" },
        { label: "CodeStudio SDE Sheet", url: "/dsa-sheets" },
      ],
    },
    {
      group: "ML & AI",
      links: [
        { label: "DeepLearning.AI — NLP Specialization", url: "https://www.deeplearning.ai/courses/natural-language-processing-specialization/" },
        { label: "Hugging Face — LLM Course", url: "https://huggingface.co/learn/nlp-course/" },
        { label: "Machine Learning Systems Design", url: "https://huyenchip.com/machine-learning-systems-design/" },
      ],
    },
    {
      group: "System Design",
      links: [
        { label: "Uber Engineering Blog (Relevant for Ola)", url: "https://www.uber.com/en-IN/blog/engineering/" },
        { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Maximum subarray sum", "Smallest missing positive integer", "Product of array except self", "Minimum swaps to sort", "Merge intervals", "Subarray sum equals K", "Longest consecutive sequence"] },
    { group: "Lists, Stacks & Queues", items: ["Reverse linked list", "Reverse in groups of k", "Detect cycle and entry point", "Clone list with random pointers", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding window maximum"] },
    { group: "Trees & Graphs", items: ["Lowest common ancestor", "Validate BST", "Serialize & deserialize binary tree", "Number of islands", "Shortest path in weighted graph (Dijkstra)", "Word ladder", "Course schedule (Topological sort)", "Bipartite graph check"] },
    { group: "DP & Matrix", items: ["Edit distance", "Coin change", "Longest increasing subsequence", "House robber", "Stock buy-sell with cooldown", "Search in a 2D matrix", "Set matrix zeroes", "Rotate image"] },
  ],
  sampleQuestions: [
    {
      group: "SDE-1 (Mobility Logic)",
      items: [
        "Design a system to find the top 5 nearest drivers to a customer's location.",
        "How would you handle race conditions when two customers try to book the last available cab?",
        "Implement a function to compute the Haversine distance between two sets of coordinates.",
        "Design a trip-state management service that handles network drops and app kills.",
        "How would you optimize route calculation for 100 delivery points (Traveling Salesman variation)?",
      ],
    },
    {
      group: "ML Engineer (Modeling & Systems)",
      items: [
        "How would you handle delayed labels in an ETA prediction model?",
        "Explain the tradeoff between precision and recall in a fraud detection system for ride cancellations.",
        "How would you detect data drift in a production demand-forecasting model?",
        "Describe how you would build a RAG system for Krutrim's customer support bot.",
        "What are the challenges of tokenizing Indic languages like Hindi or Tamil compared to English?",
        "How would you reduce the latency of an LLM inference service?",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Ride Analytics",
      queries: [
        { label: "High-frequency riders", sql: "SELECT user_id, COUNT(ride_id) as ride_count\nFROM rides\nWHERE ride_time > NOW() - INTERVAL '30 days'\nGROUP BY user_id\nHAVING COUNT(ride_id) > 10;" },
        { label: "Daily revenue growth", sql: "SELECT date, \n       revenue, \n       LAG(revenue) OVER (ORDER BY date) as prev_revenue\nFROM daily_stats;" },
      ],
    },
    {
      category: "Driver Performance",
      queries: [
        { label: "Top drivers by rating in each city", sql: "SELECT city, driver_id, rating\nFROM (\n  SELECT city, driver_id, rating, \n         RANK() OVER (PARTITION BY city ORDER BY rating DESC) as rnk\n  FROM drivers\n) t\nWHERE rnk <= 5;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "What is a Geospatial Index (e.g., GIST in Postgres)?", a: "A specialized index used to optimize queries involving spatial data like points, polygons, and distances." },
    { q: "Explain Eventual Consistency in a distributed ride-booking system.", a: "It ensures that if no new updates are made, eventually all accesses will return the last updated value, often used for non-critical data like driver profile updates." },
    { q: "Why use NoSQL (like Cassandra) for location tracking?", a: "To handle the high write volume of frequent GPS updates from thousands of drivers simultaneously." },
  ],
  oopConcepts: [
    { term: "Strategy Pattern", detail: "Used in pricing engines to switch between 'Standard', 'Surge', and 'Discount' pricing algorithms dynamically." },
    { term: "Observer Pattern", detail: "Used to notify riders, drivers, and internal systems when a ride state changes (e.g., Driver Reached)." },
    { term: "Singleton Pattern", detail: "Often used for managing connections to a global configuration or database pool." },
  ],
  oopSnippets: [
    {
      title: "Simple Trip State Machine",
      language: "java",
      code: "enum TripStatus { REQUESTED, ASSIGNED, ARRIVED, STARTED, COMPLETED, CANCELLED }\n\nclass Trip {\n    private TripStatus status = TripStatus.REQUESTED;\n    \n    public synchronized void updateStatus(TripStatus next) {\n        if (isValidTransition(status, next)) {\n            this.status = next;\n            notifyParticipants();\n        }\n    }\n    \n    private boolean isValidTransition(TripStatus from, TripStatus to) {\n        // Logic to prevent illegal moves like STARTED -> REQUESTED\n        return true; \n    }\n}"
    },
    {
      title: "Haversine Distance (approximate)",
      language: "cpp",
      code: "double haversine(double lat1, double lon1, double lat2, double lon2) {\n    double dLat = (lat2 - lat1) * M_PI / 180.0;\n    double dLon = (lon2 - lon1) * M_PI / 180.0;\n    lat1 = lat1 * M_PI / 180.0;\n    lat2 = lat2 * M_PI / 180.0;\n    double a = pow(sin(dLat/2), 2) + pow(sin(dLon/2), 2) * cos(lat1) * cos(lat2);\n    double c = 2 * asin(sqrt(a));\n    return 6371 * c; // Earth radius in km\n}"
    }
  ],
  osBasics: [
    { title: "Concurrency for Mobility", points: ["Handling thousands of concurrent GPS pings", "Optimistic vs Pessimistic locking for cab assignment", "Thread safety in shared driver-pools", "Distributed locks using Redis or Zookeeper"] },
    { title: "Memory & Performance", points: ["Garbage collection tuning for low-latency services", "Memory-mapped files for fast geospatial lookups", "CPU-bound vs I/O-bound microservices"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "DSA Basics & Statistics", daily: ["Arrays, Strings, Hashing", "Probability & Distributions basics"], goal: "Solidify the fundamental problem-solving tools." },
    { week: "Week 2", title: "Advanced DSA & ML Core", daily: ["Linked Lists, Stacks, Queues", "Linear/Logistic Regression & Decision Trees"], goal: "Understand core structures and basic modeling." },
    { week: "Week 3", title: "Graphs & Deep Learning", daily: ["BFS, DFS, Dijkstra", "Neural Networks & Backpropagation"], goal: "Master graph algorithms and DL foundations." },
    { week: "Week 4", title: "System Design & ML Systems", daily: ["Load Balancers, Caching", "Model Serving & Pipelines"], goal: "Learn how to build systems that scale." },
    { week: "Week 5", title: "DP & NLP/LLMs", daily: ["Dynamic Programming", "Transformers & Tokenization"], goal: "Solve complex optimization problems and AI architectures." },
    { week: "Week 6", title: "Mobility & Applied AI Cases", daily: ["Geospatial Indexing", "ETA & Demand Forecasting cases"], goal: "Deep dive into Ola/Krutrim specific business logic." },
    { week: "Week 7", title: "SQL, LLD & AI Infrastructure", daily: ["Advanced SQL & Window Functions", "GPU scheduling & Vector DBs"], goal: "Practice data manipulation and specialized infra." },
    { week: "Week 8", title: "Full Mocks & Review", daily: ["2 DSA mocks, 1 Design mock", "Behavioral prep (STAR method)"], goal: "Final polish and confidence building." },
  ],
  examDayStrategy: [
    { section: "Online Assessment", target: "Solve 2/3 problems fully; optimize later. Use helper functions for coordinates." },
    { section: "DSA Interview", target: "Communicate thought process clearly. Ask about scale and edge cases (e.g., zero distance)." },
    { section: "Design/ML Round", target: "Start with high-level components. Discuss trade-offs (e.g., Latency vs Accuracy)." },
  ],
  codingTimeSplit: ["10 min: Clarification & Approach", "30 min: Implementation", "10 min: Testing & Optimization"],
  interviewProcess: [
    { title: "SDE-1 Track", points: ["Recruiter Screen", "Coding Assessment", "2x Technical (DSA + Design)", "Hiring Manager (Culture/Product)"] },
    { title: "ML Engineer Track", points: ["Resume Review", "Coding/Math Assessment", "ML Fundamentals Round", "Applied ML/Systems Case Round", "Leadership Conversation"] },
  ],
  mocks: [
    { title: "Ola SDE-1 Mock", details: ["3 Coding problems (1 Easy, 2 Medium)", "1 System Design case (Ride Matching)"] },
    { title: "Krutrim ML Mock", details: ["ML MCQ set (Stats/DL)", "1 LLM Case study (Indic RAG)"] },
  ],
  finalChecklist: [
    "Mastered Dijkstra and A* for routing?",
    "Understood Geohashing and Spatial Indexing?",
    "Know the architecture of Transformers and Attention?",
    "Can explain Haversine formula and its use case?",
    "Prepared 'Ownership' and 'Ambiguity' stories for HM round?",
  ],
  faqs: [
    { q: "Is Krutrim's process different from Ola's?", a: "Yes, Krutrim focuses more on AI infrastructure and LLM research, while Ola focuses on mobility services and geospatial backend." },
    { q: "How much weight is given to projects?", a: "Highly significant. Experience with high-scale distributed systems or state-of-the-art ML models (especially Indic-language ones) is a major plus." },
  ],
};
