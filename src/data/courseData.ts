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
// Import DSA Quick Revision course
import { dsaQuickRevisionCourse } from "./dsaQuickRevisionCourseData";

// Helper to generate sample topics for other courses
const generateTopics = (moduleId: number, topicNames: string[], courseContext: string): Topic[] =>
  topicNames.map((name, i) => ({
    id: moduleId * 100 + i + 1,
    title: name,
    difficulty: (["Easy", "Medium", "Hard"] as const)[i % 3],
    readTime: 8 + (i % 5) * 3,
    content: `## ${name}\n\nThis topic covers the fundamentals and advanced concepts of **${name}** in the context of ${courseContext}.\n\n### Key Concepts\n\n- Core principles of ${name}\n- Practical applications and examples\n- Common interview questions\n- Best practices and patterns\n\n### Detailed Explanation\n\nUnderstanding ${name} is crucial for technical interviews and real-world applications. This topic builds upon foundational concepts and prepares you for advanced scenarios.\n\n\`\`\`\n// Example code for ${name}\nfunction example() {\n  // Implementation details\n  return result;\n}\n\`\`\`\n\n### Common Mistakes\n\n- Not understanding edge cases\n- Overlooking time/space complexity\n- Missing key implementation details\n\n---\n\n**Practice Tip:** Work through 2-3 related problems before moving on.`,
    resources: [
      { label: `${name} - Video Tutorial`, url: "https://youtube.com", type: "video" as const },
      { label: `${name} - Detailed Article`, url: "https://geeksforgeeks.org", type: "article" as const },
      { label: `Practice: ${name}`, url: "https://leetcode.com", type: "practice" as const },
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
  dsaQuickRevisionCourse,
  {
    id: "sql",
    title: "SQL",
    category: "Core CS",
    categoryColor: "blue",
    stats: ["6 Modules", "26 Topics", "6 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1RSI-a7FuTbNIbz66_8U8cJPLGIrEN7z0/edit",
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
    stats: ["6 Modules", "28 Topics", "6 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1Q3-i8g2LjYjuYjDHfAX2WDq6D2ftOoYH/edit",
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
    stats: ["7 Modules", "30 Topics", "7 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1-35jTUbOuhVdWGEviL2wmNH7idXbIz3-/edit",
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
    stats: ["6 Modules", "27 Topics", "6 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1Nm08mgmnx0q0bc6YsEJ7r1TWPfRCrEwE/edit",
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
    stats: ["6 Modules", "26 Topics", "6 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1WZ_4HhKPGQy5t1zTgf0LTXW_-hZms6DQ/edit",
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
    stats: ["6 Modules", "25 Topics", "6 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/10_CWPKzMfhjOOlLuGngq48uSa7dJ5zxN/edit",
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
    stats: ["5 Modules", "23 Topics", "5 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1spSCspdqMMTYZlFBkamHX64_LeQZ7QMg/edit",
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
    stats: ["6 Modules", "24 Topics", "6 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1ixvSDmqQV7HrVucRx7t-FdTPVKlR_kJ1/edit",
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
    stats: ["7 Modules", "29 Topics", "7 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1mHc5kcJ9aXdHIApPHHzu1iR6Ub-cLdTZ/edit",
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
    stats: ["6 Modules", "25 Topics", "6 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1wTvD5cWhrrZAjSHu8rIZmghfoSbR7qRS/edit",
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
    stats: ["6 Modules", "28 Topics", "6 Practice Exercises"],
    syllabusLink: "https://docs.google.com/document/d/18cL5riQWv_f0CR-vgtPj0pwaYHepYMGr/edit",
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
    stats: ["8 Modules", "30 Topics", "8 Mock Tests"],
    syllabusLink: "https://docs.google.com/document/d/1HJG4UznPbbPMFeQWw1WnWVAuxLOoD2vE/edit",
    modules: [
      { id: 1, title: "Google Preparation", emoji: "🔍", topics: generateTopics(1, ["Interview Process", "Coding Rounds", "System Design"], "Google") },
      { id: 2, title: "Amazon Preparation", emoji: "📦", topics: generateTopics(2, ["Leadership Principles", "Bar Raiser", "Technical Rounds"], "Amazon") },
    ],
  },
  {
    id: "ml",
    title: "Machine Learning",
    category: "Industry",
    categoryColor: "purple",
    stats: ["7 Modules", "29 Topics", "7 Practice Exercises"],
    syllabusLink: "",
    modules: [
      { id: 1, title: "Introduction to ML", emoji: "🤖", topics: generateTopics(1, ["What is ML", "Types of ML", "ML Workflow"], "Machine Learning") },
      { id: 2, title: "Supervised Learning", emoji: "📈", topics: generateTopics(2, ["Regression", "Classification", "Evaluation Metrics"], "Machine Learning") },
    ],
  },
  {
    id: "data-science",
    title: "Data Science",
    category: "Industry",
    categoryColor: "purple",
    stats: ["8 Modules", "30 Topics", "8 Practice Exercises"],
    syllabusLink: "",
    modules: [
      { id: 1, title: "Introduction to Data Science", emoji: "📊", topics: generateTopics(1, ["What is Data Science", "DS Lifecycle", "Types of Data"], "Data Science") },
      { id: 2, title: "Python for DS", emoji: "🐍", topics: generateTopics(2, ["NumPy", "Pandas", "Jupyter"], "Data Science") },
    ],
  },
  {
    id: "full-stack-web-development",
    title: "Full Stack Web Development",
    category: "Industry",
    categoryColor: "green",
    stats: ["14 Modules", "84 Topics", "14 Quizzes"],
    syllabusLink: "https://docs.google.com/document/d/1aFM5xhA4vKn-8-5p1qAaPi8v7MumhMOveFUsNGk-LXg/edit",
    modules: [
      { id: 1, title: "Introduction to Full Stack Development", emoji: "🚀", topics: generateTopics(1, ["Full Stack Overview", "Front vs Back", "Tools & Setup", "Architecture", "Workflow"], "Full Stack") },
      { id: 2, title: "HTML Basics", emoji: "📄", topics: generateTopics(2, ["Structure", "Tags & Attributes", "Forms", "Tables", "Semantic HTML"], "Full Stack") },
      { id: 3, title: "CSS Basics", emoji: "🎨", topics: generateTopics(3, ["Selectors", "Box Model", "Flexbox", "Grid", "Responsive"], "Full Stack") },
      { id: 4, title: "JavaScript Basics", emoji: "⚡", topics: generateTopics(4, ["Variables", "Functions", "Arrays", "Objects", "DOM"], "Full Stack") },
      { id: 5, title: "Advanced JavaScript & DOM", emoji: "🧠", topics: generateTopics(5, ["Closures", "Async/Await", "Fetch API", "Events", "ES6+"], "Full Stack") },
      { id: 6, title: "React Basics", emoji: "⚛️", topics: generateTopics(6, ["JSX", "Components", "Props", "State", "Events"], "Full Stack") },
      { id: 7, title: "React Hooks in Detail", emoji: "🪝", topics: generateTopics(7, ["useState", "useEffect", "useContext", "useMemo", "Custom Hooks"], "Full Stack") },
      { id: 8, title: "React Router & State Management", emoji: "🧭", topics: generateTopics(8, ["Routing", "Params", "Context API", "Redux Basics", "Zustand"], "Full Stack") },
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
  ml: "ml",
  "data-science": "data-science",
};
