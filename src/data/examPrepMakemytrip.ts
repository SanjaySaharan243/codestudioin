import type { ExamPrepCompany } from "./examPrepCompanies";

/**
 * MakeMyTrip (SDE-1 and Product Analyst) role-wise prep dataset.
 * Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/makemytrip-prep
 */
export const makemytripPrep: ExamPrepCompany = {
  slug: "makemytrip-prep",
  name: "MakeMyTrip",
  domain: "makemytrip.com",
  brandColor: "#EB2026",
  category: "Indian Unicorn",
  role: "SDE-1, Product Analyst",
  examMode: "Online assessment (Coding / Aptitude + Coding) + Technical (DSA, OOSD) + Managerial rounds",
  totalSummary: "SDE-1: 90 min coding (2–3 problems) or 60 min (Aptitude + 3 coding) · Product Analyst: SQL, Python, funnels, retention & travel-business cases",
  seoTitle: "MakeMyTrip SDE-1 & Product Analyst Interview Prep Guide 2026 | CodeStudio",
  seoDescription:
    "Complete MakeMyTrip 2026 prep: SDE-1 coding assessment pattern, OOSD/Design syllabus, Product Analyst SQL and travel-case rounds — full topic lists, previous-year questions and an 8-week plan.",
  h1: "MakeMyTrip SDE-1 & Product Analyst — Hiring Structure, Syllabus & 8-Week Prep Plan 2026",
  intro:
    "MakeMyTrip hires freshers and early-career professionals through two distinct tracks. SDE-1 focuses on high-performance product engineering with rounds on DSA, Object-Oriented Design (OOSD), and travel-tech system design. Product Analyst candidates are evaluated on SQL, Python, experimentation (A/B testing), and business metrics specific to the travel marketplace like conversion funnels and retention.",
  examStructure: [
    { name: "SDE-1 · Online assessment", questions: "2–3 problems", time: "90 min", type: "Coding & Problem Solving", difficulty: "Medium–Hard" },
    { name: "SDE-1 · DSA interview", questions: "1–2 problems", time: "60 min", type: "Live algorithms & optimization", difficulty: "Medium–Hard" },
    { name: "SDE-1 · Design / OOSD round", questions: "1 scenario", time: "60 min", type: "OOSD & System thinking", difficulty: "Hard" },
    { name: "Product Analyst · Technical round", questions: "Mixed", time: "Timed", type: "SQL, Python, funnels, behavior", difficulty: "Medium" },
    { name: "Product Analyst · Case interview", questions: "1–2 cases", time: "45–60 min", type: "Booking conversion & metrics", difficulty: "Medium–Hard" },
    { name: "Common · Hiring manager", questions: "Varies", time: "45 min", type: "Culture, ownership & fit", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. SDE-1 — DSA & Engineering",
      groups: [
        { title: "Arrays & Strings", items: ["Prefix sums", "Difference arrays", "Two pointers", "Sliding window", "Hashing", "Subarrays & subsequences", "Frequency counting", "Palindromes", "Anagrams", "Minimum window", "Coordinate compression"] },
        { title: "Linked Lists & Stacks", items: ["Reverse in groups of k", "Detect a cycle", "Merge sorted lists", "Clone a random-pointer list", "Balanced parentheses", "Min stack", "Next greater element", "Largest rectangle in histogram", "Sliding-window maximum"] },
        { title: "Trees, Graphs & DP", items: ["Lowest common ancestor", "Validate BST", "Serialize & deserialize", "BFS and DFS", "Topological sorting", "Dijkstra", "Multi-source BFS", "House robber", "Coin change", "Knapsack", "LIS/LCS", "Edit distance"] },
        { title: "Travel-tech Algorithms", items: ["Shortest route between airports", "Nearest hotel/airport search", "Geospatial indexing", "Haversine distance", "Interval scheduling", "Calendar conflicts", "Dynamic pricing", "Inventory allocation"] },
      ],
    },
    {
      section: "2. SDE-1 — OOSD & System Design",
      groups: [
        { title: "OOP Fundamentals", items: ["Classes & Objects", "Encapsulation & Abstraction", "Inheritance & Polymorphism", "Composition vs Inheritance", "SOLID principles", "Factory pattern", "Strategy pattern", "Observer pattern", "State pattern", "Dependency injection"] },
        { title: "Design Scenarios", items: ["Hotel-booking system", "Flight-booking system", "Travel itinerary planner", "Coupon & discount engine", "Room-inventory service", "Cab-transfer system", "Cancellation & refund state machine", "LRU cache", "Rate limiter"] },
        { title: "Reliability & Concurrency", items: ["Room inventory race conditions", "Temporary reservation locking", "Payment timeout handling", "Idempotency in bookings", "Supplier inconsistency reconciliation", "Ticket issuance recovery"] },
      ],
    },
    {
      section: "3. Product Analyst — Data & Business",
      groups: [
        { title: "SQL & Analytics", items: ["Joins & Aggregations", "CTEs & Subqueries", "Window functions (RANK, LAG, LEAD)", "Date/Time functions", "Conditional aggregation", "Cohort analysis", "Funnel analysis", "Retention & Churn", "Running totals"] },
        { title: "Python & pandas", items: ["NumPy & pandas basics", "groupby & merge", "pivot_table", "Duplicate & missing-value handling", "Date & Time-zone conversion", "Basic visualization"] },
        { title: "Statistics & Experimentation", items: ["Mean, median, mode", "Variance & standard deviation", "Percentiles", "Probability & Sampling", "Hypothesis testing & p-values", "A/B testing", "Statistical power", "Type I & II errors"] },
        { title: "Travel Metrics", items: ["Search-to-detail conversion", "Detail-to-booking conversion", "Search abandonment", "Payment success rate", "Gross booking value", "Take rate", "CAC & LTV", "Room fill rate", "Supplier response time"] },
      ],
    },
  ],
  mostAskedTopics: [
    { topic: "Room inventory race conditions", detail: "How to handle concurrent booking requests for the last available room using locking or versioning." },
    { topic: "Minimum rooms for overlapping bookings", detail: "A classic interval problem requiring sorting start/end times or using a min-heap." },
    { topic: "Booking conversion decline", detail: "Root cause analysis of a 15% drop in bookings—segmenting by price, device, destination, and payment success." },
    { topic: "Cancellation/Refund state machine", detail: "Modeling states: booked, cancellation-requested, refund-pending, refunded, and failed." },
    { topic: "Idempotency in payments", detail: "Ensuring a retry after a timeout doesn't double-charge the user for the same flight/hotel." },
  ],
  resources: [
    {
      group: "SDE preparation",
      links: [
        { label: "MakeMyTrip Interview Experiences", url: "https://www.geeksforgeeks.org/makemytrip-interview-experience/" },
        { label: "LeetCode — MMT Tagged", url: "https://leetcode.com/company/makemytrip/" },
        { label: "Low Level Design Course", url: "/vault/course/lld" },
      ],
    },
    {
      group: "Product Analytics",
      links: [
        { label: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
        { label: "Product School — Analytics", url: "https://productschool.com/resources" },
        { label: "A/B Testing Guide", url: "https://hbr.org/2017/09/the-surprising-power-of-online-experiments" },
      ],
    },
  ],
  dsaProblems: [
    { group: "Arrays & Strings", items: ["Longest substring without repetition", "Maximum subarray sum", "Smallest missing positive integer", "Product of array except self", "Merge intervals", "Subarray sum equals K", "Longest consecutive sequence"] },
    { group: "Lists & Stacks", items: ["Reverse linked list in groups of k", "Detect a cycle in linked list", "Clone a random-pointer list", "Largest rectangle in histogram", "Sliding-window maximum", "Min stack"] },
    { group: "Trees & Graphs", items: ["Lowest common ancestor", "Serialize and deserialize a tree", "Shortest route between airports (Dijkstra)", "Find number of connected components", "Topological sort (Task scheduling)"] },
    { group: "DP & Matrix", items: ["Edit distance", "Stock buy-sell", "House robber", "Coin change", "0/1 Knapsack", "Minimum rooms for overlapping bookings"] },
  ],
  sampleQuestions: [
    {
      group: "SDE-1 Interview Questions",
      items: [
        "Design a hotel-room inventory system with concurrent booking support.",
        "Find the minimum number of rooms required for a given set of overlapping check-in/check-out timings.",
        "Implement a flight-booking service with seat-hold and timeout mechanisms.",
        "Implement an LRU cache for frequently searched hotel results.",
        "Design a cancellation/refund state machine with retry logic for failed refunds.",
        "Find the shortest route between two airports given a list of direct flight paths.",
      ],
    },
    {
      group: "Product Analyst Questions",
      items: [
        "Booking conversion declined by 15% overnight—how would you investigate the root cause?",
        "Search traffic rose by 10% but bookings fell by 5%. What could explain this discrepancy?",
        "How would you measure the success and incrementality of a seasonal coupon campaign?",
        "Hotel cancellations increased significantly in Goa. What data points would you analyze?",
        "Why might average booking value (ABV) increase while total booking volume falls?",
        "Design an A/B test for a new 'Fast Checkout' feature on the flight search page.",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Conversion & Funnels",
      queries: [
        { label: "Daily conversion rate", sql: "SELECT DATE(event_time) AS event_date,\n       100.0 * COUNT(DISTINCT CASE WHEN event = 'booking' THEN user_id END) \n       / NULLIF(COUNT(DISTINCT CASE WHEN event = 'search' THEN user_id END), 0) AS conversion_rate\nFROM travel_events\nGROUP BY 1;" },
        { label: "Booking funnel count", sql: "SELECT event,\n       COUNT(DISTINCT user_id) AS users\nFROM travel_events\nWHERE event IN ('search', 'detail', 'booking')\nGROUP BY event;" },
      ],
    },
    {
      category: "Customer Behaviour",
      queries: [
        { label: "Repeat travellers", sql: "SELECT user_id\nFROM bookings\nWHERE booking_status = 'COMPLETED'\nGROUP BY user_id\nHAVING COUNT(DISTINCT booking_id) > 1;" },
        { label: "Top 10 destinations", sql: "SELECT destination, COUNT(*) AS completed_bookings\nFROM bookings\nWHERE booking_status = 'COMPLETED'\nGROUP BY destination\nORDER BY completed_bookings DESC\nLIMIT 10;" },
      ],
    },
  ],
  dbmsMcqs: [
    { q: "How to handle inventory race conditions in a hotel booking DB?", a: "Use optimistic locking (version column) or pessimistic locking (SELECT FOR UPDATE) to ensure the same room isn't booked twice." },
    { q: "What is idempotency in payment APIs?", a: "Ensuring that the same request (with a unique ID) results in the same outcome, preventing multiple charges for a single booking." },
    { q: "Difference between RANK and DENSE_RANK?", a: "RANK leaves gaps in sequence after a tie; DENSE_RANK does not." },
    { q: "Why use a CTE for funnel analysis?", a: "It improves readability by breaking the funnel into separate steps (search, view, book) before final aggregation." },
  ],
  oopConcepts: [
    { term: "SOLID Principles", detail: "Applying Single Responsibility and Open-Closed principles to design maintainable booking services." },
    { term: "State Pattern", detail: "Used to manage complex lifecycles like Booking (PENDING → CONFIRMED → CANCELLED)." },
    { term: "Strategy Pattern", detail: "Applying different pricing or discount algorithms based on user segment or travel date." },
    { term: "Dependency Injection", detail: "Injecting different payment gateways (Stripe, Razorpay) into the booking service." },
  ],
  oopSnippets: [
    {
      title: "LRU Cache skeleton (for hotel searches)",
      language: "java",
      code: "class LRUCache {\n    private final int capacity;\n    private final Map<Integer, Node> map;\n    private final DoublyLinkedList list;\n\n    public Hotel get(int hotelId) {\n        if (!map.containsKey(hotelId)) return null;\n        Node node = map.get(hotelId);\n        list.moveToHead(node);\n        return node.hotel;\n    }\n\n    public void put(int hotelId, Hotel hotel) {\n        if (map.containsKey(hotelId)) {\n            Node node = map.get(hotelId);\n            node.hotel = hotel;\n            list.moveToHead(node);\n        } else {\n            if (map.size() == capacity) {\n                Node tail = list.removeTail();\n                map.remove(tail.id);\n            }\n            Node newNode = new Node(hotelId, hotel);\n            list.addHead(newNode);\n            map.put(hotelId, newNode);\n        }\n    }\n}" },
    {
      title: "Interval overlap check (min rooms required)",
      language: "cpp",
      code: "int minRooms(vector<pair<int, int>>& intervals) {\n    vector<int> start, end;\n    for (auto& p : intervals) {\n        start.push_back(p.first);\n        end.push_back(p.second);\n    }\n    sort(start.begin(), start.end());\n    sort(end.begin(), end.end());\n\n    int rooms = 0, max_rooms = 0, i = 0, j = 0;\n    while (i < start.size()) {\n        if (start[i] < end[j]) {\n            rooms++; i++;\n        } else {\n            rooms--; j++;\n        }\n        max_rooms = max(max_rooms, rooms);\n    }\n    return max_rooms;\n}" },
    {
      title: "pandas destination summary",
      language: "java", // Using java as placeholder for generic code block if python not highlighted
      code: "destination_summary = (\n    bookings[bookings['status'] == 'COMPLETED']\n    .groupby('destination', as_index=False)\n    .agg(\n        bookings=('booking_id', 'nunique'),\n        revenue=('revenue', 'sum'),\n        avg_value=('revenue', 'mean')\n    )\n    .sort_values('revenue', ascending=False)\n)" },
  ],
  osBasics: [
    { title: "Concurrency for Bookings", points: ["Thread-safe inventory updates", "Distributed locking for multi-node services", "Handling database connection pool exhaustion", "Timeouts for third-party airline APIs"] },
    { title: "Reliability Engineering", points: ["Idempotent API design", "Retry mechanisms with exponential backoff", "Graceful degradation (e.g., cached results if search service is slow)", "Circuit breakers for payment gateways"] },
  ],
  weekRoadmap: [
    { week: "Week 1", title: "Arrays, strings & travel funnels", daily: ["Solve 15 array/string problems", "SQL basics (SELECT, GROUP BY)", "Analyze MMT search-to-booking funnel"], goal: "Master core data manipulation." },
    { week: "Week 2", title: "Linked Lists & Advanced SQL", daily: ["LL cycle detection", "Window functions (RANK, LEAD)", "Cohort analysis queries"], goal: "Understand linear structures and analytical SQL." },
    { week: "Week 3", title: "Stacks, Trees & Python basics", daily: ["Balanced parentheses", "Tree traversals", "pandas DataFrame basics"], goal: "Advance to non-linear structures and data tools." },
    { week: "Week 4", title: "Graphs & Experimentation", daily: ["Dijkstra's for routes", "A/B testing concepts", "Statistical significance (p-values)"], goal: "Connect data points and understand testing." },
    { week: "Week 5", title: "Dynamic Programming & Product Cases", daily: ["LIS/LCS problems", "Booking conversion decline cases", "Search abandonment analysis"], goal: "Solve optimization and business root-cause problems." },
    { week: "Week 6", title: "OOSD & LLD", daily: ["SOLID principles", "Design a booking system", "State machines for refunds"], goal: "Build scalable object-oriented designs." },
    { week: "Week 7", title: "System Design & Business Metrics", daily: ["Scalable search architecture", "CAC/LTV calculation", "Dynamic pricing models"], goal: "Integrate components into high-level systems." },
    { week: "Week 8", title: "Mock Tests & Final Review", daily: ["90-min timed OA", "Product Analyst case interview prep", "Resume project deep-dive"], goal: "Build exam-day confidence." },
  ],
  examDayStrategy: [
    { section: "Coding OA", target: "Aim for 2/3 problems solved completely; handle edge cases for intervals." },
    { section: "Technical DSA", target: "Think aloud; focus on time complexity for Dijkstra or shortest path algorithms." },
    { section: "Design Round", target: "Clarify requirements first (room types, cancellation policies) before drawing classes." },
    { section: "Product Case", target: "Always segment the data (by city, app version, payment mode) to find the 'why'." },
  ],
  codingTimeSplit: ["15 min: Requirement gathering & edge cases", "45 min: Core logic implementation", "20 min: Optimization & memory checks", "10 min: Testing & dry run"],
  interviewProcess: [
    { title: "Resume Selection", points: ["Focus on scalable projects (SDE)", "Highlight data-driven decisions/Python projects (PA)"] },
    { title: "Online Assessment", points: ["Combination of DSA and Aptitude for campus", "90-minute coding for lateral hires"] },
    { title: "Technical Rounds", points: ["DSA-focused live coding", "In-depth Object Oriented Design discussion"] },
    { title: "Managerial Round", points: ["Conflict resolution", "Ownership of production issues", "Travel industry interest"] },
  ],
  mocks: [
    { title: "MakeMyTrip SDE-1 Mock", details: ["1 Medium String", "1 Hard DP (Intervals)", "1 Low Level Design (Parking/Booking)"] },
    { title: "MakeMyTrip Analyst Mock", details: ["3 SQL (Joins/Windows)", "1 Python Data Cleaning Task", "1 Business Case (Booking Drop)"] },
  ],
  finalChecklist: [
    "Master interval-based DSA problems",
    "Understand idempotency and distributed locking",
    "Prepare travel-specific SQL funnels",
    "Revise A/B testing and statistical significance",
    "Practice LLD for booking/inventory systems",
  ],
  faqs: [
    { q: "Is competitive programming necessary for MMT?", a: "Strong DSA and problem-solving skills are critical, but focus more on clean code and design for SDE-1." },
    { q: "What is the most important skill for a Product Analyst at MMT?", a: "A mix of strong SQL/Python skills and the ability to derive business insights from travel marketplace data." },
    { q: "Does MMT ask about System Design for freshers?", a: "Yes, freshers are expected to know Low-Level Design (LLD) and basic high-level components of a booking platform." },
  ],
};
