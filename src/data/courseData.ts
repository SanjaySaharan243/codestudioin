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
  id: string | number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  readTime: number;
  content: string;
  resources: Resource[];
  quiz: QuizQuestion[];
}

export interface Module {
  id: string | number;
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

// Import detailed DSA course
import { dsaCourse } from "./dsaCourseData";

// Helper to generate sample topics for other courses
const generateTopics = (moduleId: number, topicNames: string[], courseContext: string): Topic[] =>
  topicNames.map((name, i) => ({
    id: moduleId * 100 + i + 1,
    title: name,
    difficulty: (["Easy", "Medium", "Hard"] as const)[i % 3],
    readTime: 8 + (i % 5) * 3,
    content: `## ${name}\n\nThis topic covers the fundamentals and advanced concepts of **${name}** in the context of ${courseContext}.\n\n### Key Concepts\n\n- Core principles of ${name}\n- Practical applications and examples\n- Common interview questions\n- Best practices and patterns\n\n### Detailed Explanation\n\nUnderstanding ${name} is crucial for technical interviews and real-world applications. This topic builds upon foundational concepts and prepares you for advanced scenarios.\n\n\`\`\`\n// Example code for ${name}\nfunction example() {\n  // Implementation details\n  return result;\n}\n\`\`\`\n\n### Common Mistakes\n\n- Not understanding edge cases\n- Overlooking time/space complexity\n- Missing key implementation details\n\n---\n\n**Practice Tip:** Work through 2-3 related problems before moving on.`,
    resources: [
      { label: `${name} - Video Tutorial`, url: "https://youtube.com", type: "video" },
      { label: `${name} - Detailed Article`, url: "https://geeksforgeeks.org", type: "article" },
      { label: `Practice: ${name}`, url: "https://leetcode.com", type: "practice" },
    ],
    quiz: [
      {
        q: `What is a key concept in ${name}?`,
        options: ["Concept A", "Concept B", "Concept C", "Concept D"],
        answer: i % 4,
        explanation: `Understanding the fundamentals of ${name} is essential for mastering this topic.`,
      },
      {
        q: `What is the typical approach for ${name}?`,
        options: ["Approach 1", "Approach 2", "Approach 3", "Approach 4"],
        answer: (i + 1) % 4,
        explanation: `The approach depends on the specific requirements and constraints of the problem.`,
      },
    ],
  }));

export const allCourses: Course[] = [
  dsaCourse,
  {
    id: "dsa-quick-revision",
    title: "DSA Quick Revision",
    category: "DSA",
    categoryColor: "amber",
    stats: ["12 Modules", "70+ Rapid Topics", "12 Practice Tests"],
    syllabusLink: "https://docs.google.com/document/d/1d82DxUc3dg5N760Hx5a_xbsXu6MOQigT/edit",
    modules: [
      { id: 1, title: "Array Revision", emoji: "📊", topics: generateTopics(1, ["Array Basics Recap", "Subarray Problems", "Two Pointer Recap"], "DSA Quick Revision") },
      { id: 2, title: "String Revision", emoji: "✏️", topics: generateTopics(2, ["String Basics", "Pattern Matching Quick", "Palindrome Problems"], "DSA Quick Revision") },
      { id: 3, title: "Linked List Revision", emoji: "🔗", topics: generateTopics(3, ["LL Operations Recap", "Fast & Slow Pointer", "Merge & Sort LL"], "DSA Quick Revision") },
      { id: 4, title: "Stack & Queue Revision", emoji: "📚", topics: generateTopics(4, ["Stack Applications", "Queue Variants", "Monotonic Stack"], "DSA Quick Revision") },
      { id: 5, title: "Tree Revision", emoji: "🌳", topics: generateTopics(5, ["Tree Traversals Recap", "BST Properties", "Tree DP Basics"], "DSA Quick Revision") },
      { id: 6, title: "Graph Revision", emoji: "🕸️", topics: generateTopics(6, ["BFS/DFS Recap", "Shortest Path Recap", "MST Recap"], "DSA Quick Revision") },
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
      { id: 1, title: "SQL Basics", emoji: "📝", topics: generateTopics(1, ["SELECT Queries", "WHERE Clause", "ORDER BY & LIMIT", "DISTINCT & Aliases"], "SQL") },
      { id: 2, title: "Filtering & Functions", emoji: "🔧", topics: generateTopics(2, ["AND, OR, NOT", "IN, BETWEEN, LIKE", "Aggregate Functions", "GROUP BY & HAVING"], "SQL") },
      { id: 3, title: "Joins", emoji: "🔗", topics: generateTopics(3, ["INNER JOIN", "LEFT & RIGHT JOIN", "FULL OUTER JOIN", "Self Join"], "SQL") },
      { id: 4, title: "Subqueries", emoji: "🎯", topics: generateTopics(4, ["Scalar Subqueries", "Correlated Subqueries", "EXISTS & NOT EXISTS"], "SQL") },
      { id: 5, title: "Advanced SQL", emoji: "🚀", topics: generateTopics(5, ["Window Functions", "CTEs", "Recursive Queries", "Pivoting Data"], "SQL") },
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
      { id: 1, title: "OOP Principles", emoji: "🏗️", topics: generateTopics(1, ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism", "SOLID Principles"], "LLD") },
      { id: 2, title: "Creational Patterns", emoji: "🔨", topics: generateTopics(2, ["Singleton", "Factory Method", "Abstract Factory", "Builder", "Prototype"], "LLD") },
      { id: 3, title: "Structural Patterns", emoji: "🧱", topics: generateTopics(3, ["Adapter", "Bridge", "Composite", "Decorator", "Facade", "Proxy"], "LLD") },
      { id: 4, title: "Behavioral Patterns", emoji: "🎭", topics: generateTopics(4, ["Observer", "Strategy", "Command", "State", "Template Method"], "LLD") },
      { id: 5, title: "LLD Projects", emoji: "🚀", topics: generateTopics(5, ["Parking Lot System", "Library Management", "Elevator System", "ATM Machine"], "LLD") },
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
      { id: 1, title: "System Design Basics", emoji: "🌐", topics: generateTopics(1, ["Scalability", "Availability", "Consistency", "CAP Theorem", "Load Balancing"], "HLD") },
      { id: 2, title: "Storage & Databases", emoji: "💾", topics: generateTopics(2, ["SQL vs NoSQL", "Sharding", "Replication", "Caching Strategies"], "HLD") },
      { id: 3, title: "Case Study: URL Shortener", emoji: "🔗", topics: generateTopics(3, ["Requirements", "API Design", "Database Schema", "Scaling"], "HLD") },
      { id: 4, title: "Case Study: Twitter", emoji: "🐦", topics: generateTopics(4, ["Feed Generation", "Fan-out Strategy", "Caching Layer"], "HLD") },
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
      { id: 1, title: "Introduction to OS", emoji: "🖥️", topics: generateTopics(1, ["What is an OS", "Types of OS", "System Calls", "OS Architecture"], "Operating Systems") },
      { id: 2, title: "Process Management", emoji: "⚙️", topics: generateTopics(2, ["Process vs Thread", "Process States", "Context Switching", "IPC"], "Operating Systems") },
      { id: 3, title: "CPU Scheduling", emoji: "📅", topics: generateTopics(3, ["FCFS", "SJF", "Round Robin", "Priority Scheduling"], "Operating Systems") },
      { id: 4, title: "Memory Management", emoji: "🧠", topics: generateTopics(4, ["Paging", "Segmentation", "Virtual Memory", "Page Replacement"], "Operating Systems") },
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
      { id: 1, title: "Introduction to DBMS", emoji: "📦", topics: generateTopics(1, ["What is DBMS", "File System vs DBMS", "DBMS Architecture"], "DBMS") },
      { id: 2, title: "ER Modeling", emoji: "📐", topics: generateTopics(2, ["Entities & Attributes", "Relationships", "ER Diagrams"], "DBMS") },
      { id: 3, title: "Normalization", emoji: "📏", topics: generateTopics(3, ["1NF, 2NF, 3NF", "BCNF", "Denormalization"], "DBMS") },
      { id: 4, title: "Transactions", emoji: "🔄", topics: generateTopics(4, ["ACID Properties", "Serializability", "Concurrency Control"], "DBMS") },
    ],
  },
  {
    id: "cn",
    title: "Computer Networks",
    category: "Core CS",
    categoryColor: "blue",
    stats: ["10 Modules", "55+ Topics", "10 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1abc123/edit",
    modules: [
      { id: 1, title: "Network Basics", emoji: "🌐", topics: generateTopics(1, ["OSI Model", "TCP/IP Model", "Network Topologies"], "Computer Networks") },
      { id: 2, title: "Application Layer", emoji: "📱", topics: generateTopics(2, ["HTTP/HTTPS", "DNS", "Email Protocols"], "Computer Networks") },
      { id: 3, title: "Transport Layer", emoji: "🚚", topics: generateTopics(3, ["TCP", "UDP", "Flow Control", "Congestion Control"], "Computer Networks") },
    ],
  },
  {
    id: "oops",
    title: "Object-Oriented Programming",
    category: "Core CS",
    categoryColor: "blue",
    stats: ["6 Modules", "30+ Topics", "Quizzes & Practice"],
    syllabusLink: "https://docs.google.com/document/d/1def456/edit",
    modules: [
      { id: 1, title: "OOP Fundamentals", emoji: "🏗️", topics: generateTopics(1, ["Classes & Objects", "Encapsulation", "Abstraction"], "OOP") },
      { id: 2, title: "Inheritance & Polymorphism", emoji: "🧬", topics: generateTopics(2, ["Types of Inheritance", "Method Overriding", "Polymorphism"], "OOP") },
    ],
  },
  {
    id: "logical-reasoning",
    title: "Logical Reasoning",
    category: "Aptitude",
    categoryColor: "green",
    stats: ["12 Modules", "85+ Topics", "12 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1ghi789/edit",
    modules: [
      { id: 1, title: "Verbal Reasoning", emoji: "🧩", topics: generateTopics(1, ["Syllogisms", "Blood Relations", "Coding-Decoding"], "Logical Reasoning") },
      { id: 2, title: "Non-Verbal Reasoning", emoji: "🔷", topics: generateTopics(2, ["Pattern Recognition", "Figure Series", "Mirror Images"], "Logical Reasoning") },
    ],
  },
  {
    id: "quantitative-aptitude",
    title: "Quantitative Aptitude",
    category: "Aptitude",
    categoryColor: "green",
    stats: ["14 Modules", "110+ Topics", "14 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1jkl012/edit",
    modules: [
      { id: 1, title: "Number System", emoji: "🔢", topics: generateTopics(1, ["HCF & LCM", "Divisibility", "Remainders"], "Quantitative Aptitude") },
      { id: 2, title: "Percentages & Ratios", emoji: "📊", topics: generateTopics(2, ["Percentage Basics", "Profit & Loss", "Ratio & Proportion"], "Quantitative Aptitude") },
    ],
  },
  {
    id: "verbal-ability",
    title: "Verbal Ability",
    category: "Aptitude",
    categoryColor: "green",
    stats: ["12 Modules", "95+ Topics", "12 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1mno345/edit",
    modules: [
      { id: 1, title: "Grammar", emoji: "📝", topics: generateTopics(1, ["Parts of Speech", "Tenses", "Subject-Verb Agreement"], "Verbal Ability") },
      { id: 2, title: "Vocabulary", emoji: "📚", topics: generateTopics(2, ["Synonyms & Antonyms", "Idioms", "One Word Substitution"], "Verbal Ability") },
    ],
  },
  {
    id: "hr-interview",
    title: "HR Interview Preparation",
    category: "Soft Skills",
    categoryColor: "pink",
    stats: ["10 Modules", "120+ Questions", "Mock Interviews"],
    syllabusLink: "https://docs.google.com/document/d/1pqr678/edit",
    modules: [
      { id: 1, title: "Tell Me About Yourself", emoji: "👤", topics: generateTopics(1, ["Introduction Framework", "STAR Method", "Common Variations"], "HR Interview") },
      { id: 2, title: "Behavioral Questions", emoji: "🎯", topics: generateTopics(2, ["Teamwork", "Leadership", "Conflict Resolution"], "HR Interview") },
    ],
  },
  {
    id: "company-tracks",
    title: "Company-Specific Tracks",
    category: "Soft Skills",
    categoryColor: "pink",
    stats: ["8 Tracks", "Structured Roadmaps", "Mock Tests"],
    syllabusLink: "https://docs.google.com/document/d/1stu901/edit",
    modules: [
      { id: 1, title: "Google Preparation", emoji: "🔍", topics: generateTopics(1, ["Interview Process", "Coding Rounds", "System Design"], "Google") },
      { id: 2, title: "Amazon Preparation", emoji: "📦", topics: generateTopics(2, ["Leadership Principles", "Bar Raiser", "Technical Rounds"], "Amazon") },
    ],
  },
];

export const getCourseById = (id: string): Course | undefined => {
  return allCourses.find(course => course.id === id);
};

export const courseIdMap: Record<string, string> = {
  dsa: "dsa",
  "dsa-quick-revision": "dsa-quick-revision",
  sql: "sql",
  lld: "lld",
  hld: "hld",
  os: "os",
  dbms: "dbms",
  cn: "cn",
  oops: "oops",
  "logical-reasoning": "logical-reasoning",
  "quantitative-aptitude": "quantitative-aptitude",
  "verbal-ability": "verbal-ability",
  "hr-interview": "hr-interview",
  "company-tracks": "company-tracks",
};
