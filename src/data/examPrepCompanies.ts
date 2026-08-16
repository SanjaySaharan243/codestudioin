import { cognizant } from "./examPrepCognizant";
import { accenture } from "./examPrepAccenture";
import { tcs } from "./examPrepTcs";
import { infosys } from "./examPrepInfosys";
import { wipro } from "./examPrepWipro";
import { hcltech } from "./examPrepHcltech";
import { techMahindra } from "./examPrepTechMahindra";
import { ltimindtree } from "./examPrepLtimindtree";
import { capgemini } from "./examPrepCapgemini";
import { mphasis } from "./examPrepMphasis";
import { nttdata } from "./examPrepNttdata";
import { dxc } from "./examPrepDxc";
import { flipkartPrep } from "./examPrepFlipkart";
import { swiggyPrep } from "./examPrepSwiggy";
import { zomatoBlinkitPrep } from "./examPrepZomatoBlinkit";
import { myntraPrep } from "./examPrepMyntra";
import { meeshoPrep } from "./examPrepMeesho";
import { phonepePrep } from "./examPrepPhonepe";
import { razorpayPrep } from "./examPrepRazorpay";
import { credPrep } from "./examPrepCred";
import { postmanPrep } from "./examPrepPostman";
import { growwPrep } from "./examPrepGroww";
import { zerodhaPrep } from "./examPrepZerodha";
import { olaKrutrimPrep } from "./examPrepOlaKrutrim";
import { makemytripPrep } from "./examPrepMakemytrip";
import { nykaaPrep } from "./examPrepNykaa";
import { delhiveryPrep } from "./examPrepDelhivery";
import { googlePrep } from "./examPrepGoogle";
import { microsoftPrep } from "./examPrepMicrosoft";


// Exam-structure template data (Indian IT style assessments: HirePro / NQT / Elevate).
// Rendered by src/pages/CompanyExamPrep.tsx at /company-prep/:company

export interface ExamSection {
  name: string;
  questions: string;
  time: string;
  type: string;
  difficulty: string;
}
export interface SyllabusSection {
  section: string;
  groups: { title: string; items: string[] }[];
}
export interface ResourceLink {
  label: string;
  url: string;
  note?: string;
}
export interface CodeSnippet {
  title: string;
  language: "cpp" | "java" | "sql";
  code: string;
}
export interface SqlGroup {
  category: string;
  queries: { label?: string; sql: string }[];
}
export interface WeekPlan {
  week: string;
  title: string;
  daily: string[];
  goal: string;
}
export interface MockTest {
  title: string;
  details: string[];
}
export interface TextBlock {
  title: string;
  points: string[];
}

export interface ExamPrepCompany {
  slug: string;
  name: string;
  domain: string;
  brandColor: string;
  category: string;
  role: string;
  examMode: string;
  totalSummary: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  examStructure: ExamSection[];
  syllabusSections: SyllabusSection[];
  mostAskedTopics: { topic: string; detail: string }[];
  resources: { group: string; links: ResourceLink[] }[];
  dsaProblems: { group: string; items: string[] }[];
  sampleQuestions: { group: string; items: string[] }[];
  sqlQuestionBank: SqlGroup[];
  dbmsMcqs: { q: string; a: string }[];
  oopConcepts: { term: string; detail: string }[];
  oopSnippets: CodeSnippet[];
  osBasics: TextBlock[];
  weekRoadmap: WeekPlan[];
  examDayStrategy: { section: string; target: string }[];
  codingTimeSplit: string[];
  interviewProcess: TextBlock[];
  mocks: MockTest[];
  finalChecklist: string[];
  faqs: { q: string; a: string }[];
}

const virtusa: ExamPrepCompany = {
  slug: "virtusa",
  name: "Virtusa",
  domain: "virtusa.com",
  brandColor: "#0033A0",
  category: "Indian IT",
  role: "Regular Coder (5 LPA)",
  examMode: "HirePro (Adaptive, No Negative Marking)",
  totalSummary: "~54 MCQs + 4 coding problems in ~100 minutes (excluding breaks)",
  seoTitle: "Virtusa Regular Coder Exam Pattern, Syllabus & Prep Roadmap 2026 | CodeStudio",
  seoDescription:
    "Virtusa Regular Coder 2026: full HirePro exam pattern (10 aptitude, 30 CS fundamentals, 10 pseudo code, 4 coding in ~100 min), section-wise syllabus, 50+ DSA problems, 20+ SQL queries, 10 OOPs snippets and a 4-week prep roadmap.",
  h1: "Virtusa Regular Coder — Exam Pattern, Syllabus & 4-Week Prep Roadmap 2026",
  intro:
    "A complete, exam-focused roadmap to crack the Virtusa Regular Coder role from scratch — the exact HirePro exam structure, a prioritized topic list, free resources, a 4-week plan, and practice banks for DSA, SQL, OOPs and OS.",
  examStructure: [
    { name: "Aptitude", questions: "10", time: "10 min", type: "MCQ", difficulty: "Easy–Medium" },
    { name: "CS Fundamentals", questions: "30", time: "30 min", type: "MCQ", difficulty: "Medium" },
    { name: "Pseudo Code", questions: "10", time: "10 min", type: "MCQ", difficulty: "Medium" },
    { name: "Coding Challenge", questions: "4", time: "50 min", type: "Coding", difficulty: "Medium" },
  ],
  syllabusSections: [
    {
      section: "1. Aptitude (10 Qs, 10 min)",
      groups: [
        {
          title: "Quantitative",
          items: [
            "Number System",
            "Percentages",
            "Profit & Loss",
            "Averages",
            "Ratio & Proportion",
            "Time & Work",
            "Speed–Time–Distance",
            "Probability",
            "Permutations (basic)",
          ],
        },
        { title: "Logical Reasoning", items: ["Series", "Attention to Details", "Visual Reasoning", "Analytical Reasoning"] },
        {
          title: "Verbal",
          items: [
            "Reading Comprehension",
            "Grammar (Error Detection, Sentence Correction)",
            "Fill in the Blanks",
            "Para Jumbles",
            "Email / Essay Writing (high weightage)",
          ],
        },
      ],
    },
    {
      section: "2. CS Fundamentals (30 Qs, 30 min)",
      groups: [
        {
          title: "Data Structures",
          items: ["Arrays", "Strings", "Linked Lists", "Stacks", "Queues", "Trees", "Graphs (basic)", "Hashing"],
        },
        {
          title: "OOPs",
          items: [
            "Classes & Objects",
            "Inheritance",
            "Polymorphism",
            "Encapsulation",
            "Abstraction",
            "Access Specifiers",
            "Virtual / Static",
            "Abstract Class vs Interface",
          ],
        },
        {
          title: "Operating Systems",
          items: ["Process & Threads", "Scheduling", "Deadlock", "Memory Management", "Paging", "Virtual Memory"],
        },
        {
          title: "DBMS & SQL",
          items: [
            "ER Model",
            "Normalization",
            "Keys (Primary, Unique, Foreign)",
            "SQL Joins (Inner, Left, Right, Full)",
            "Subqueries",
            "Aggregate Functions",
            "GROUP BY / HAVING",
          ],
        },
        {
          title: "Programming Concepts",
          items: ["C / C++ / Java basics", "Pointers (C++)", "Memory Layout", "Recursion", "Time Complexity basics"],
        },
      ],
    },
    {
      section: "3. Pseudo Code (10 Qs, 10 min)",
      groups: [
        {
          title: "What is asked",
          items: [
            "Predict output of loops, conditionals and recursion",
            "Array / string manipulation tracing",
            "Identify logical and control-flow errors",
            "Basic time complexity reasoning",
          ],
        },
      ],
    },
    {
      section: "4. Coding Challenge (4 Qs, 50 min)",
      groups: [
        { title: "Arrays & Strings", items: ["Reversal", "Duplicates", "Rotation", "Frequency", "Substring checks"] },
        { title: "Sorting & Searching", items: ["Implement sorting", "Binary search concepts"] },
        { title: "Recursion", items: ["Simple recursive functions", "Base cases"] },
        { title: "OOP-based coding", items: ["Small design snippets", "Encapsulation snippets"] },
        { title: "Math / Number logic", items: ["Digit sum", "Perfect squares", "Parity checks"] },
      ],
    },
  ],
  mostAskedTopics: [
    {
      topic: "String manipulation",
      detail: "Remove duplicates, rearrange vowels/consonants, decode strings, panagram check, subsequence problems.",
    },
    {
      topic: "Array operations",
      detail: "Reverse, rotate, remove duplicates (sorted), count elements at same index after sorting, Kadane's max subarray sum.",
    },
    { topic: "SQL joins", detail: "Inner, Left/Right Outer, ON vs WHERE, Primary vs Unique key." },
    { topic: "OOPs theory + code", detail: "Encapsulation structure, access specifiers, abstract vs interface, real-life examples." },
    { topic: "Sorting comparison", detail: "Merge vs Quick Sort — when to use which." },
    { topic: "Recursion vs iteration", detail: "Pros/cons and writing simple recursive logic." },
    { topic: "OS basics", detail: "Scheduling algorithms and deadlock conditions." },
  ],
  resources: [
    {
      group: "Aptitude & Verbal",
      links: [
        { label: "IndiaBIX (Quant, Logical, Verbal)", url: "https://www.indiabix.com" },
        { label: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude/" },
      ],
    },
    {
      group: "CS Fundamentals",
      links: [
        { label: "GFG Data Structures & Algorithms", url: "https://www.geeksforgeeks.org/data-structures/" },
        { label: "GFG OOPs", url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/" },
        { label: "GFG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { label: "GFG DBMS & SQL", url: "https://www.geeksforgeeks.org/dbms/" },
        { label: "HackerRank SQL (basic–medium)", url: "https://www.hackerrank.com/domains/sql" },
      ],
    },
    {
      group: "Pseudo Code & Output Prediction",
      links: [
        { label: "GFG Pseudo Code Practice", url: "https://www.geeksforgeeks.org/pseudo-code-questions/" },
        { label: "Sanfoundry MCQs (C/C++/Java output)", url: "https://www.sanfoundry.com/c-programming-questions-answers/" },
      ],
    },
    {
      group: "Coding Practice & PYQs",
      links: [
        { label: "LeetCode Easy–Medium", url: "https://leetcode.com/problemset/all/?difficulty=EASY" },
        { label: "GFG Virtusa interview experiences", url: "https://www.geeksforgeeks.org/interview-experiences/virtusa/" },
        { label: "PrepInsta Virtusa PYQs", url: "https://prepinsta.com/virtusa/" },
      ],
    },
  ],
  dsaProblems: [
    {
      group: "Arrays (15)",
      items: [
        "Reverse an array (in-place)",
        "Remove duplicates from sorted array (in-place)",
        "Rotate array left by k",
        "Rotate array right by k",
        "Find max element in array",
        "Find second largest element",
        "Count occurrences of a number",
        "Check if array is sorted",
        "Move all zeros to end",
        "Find missing number in 1–N array",
        "Find duplicate in array (1–N)",
        "Majority element (> N/2)",
        "Two Sum (pair with given sum)",
        "Three Sum (triplets with sum = 0)",
        "Kadane's Algorithm (max subarray sum)",
      ],
    },
    {
      group: "Strings (15)",
      items: [
        "Reverse a string (in-place)",
        "Check if string is palindrome",
        "Remove duplicates from string (preserve order)",
        "Count vowels and consonants",
        "Check if two strings are anagrams",
        "Check if string B is substring of A",
        "Find first non-repeating character",
        "Find all permutations of a string",
        "Longest substring without repeating characters",
        "Count palindromic substrings",
        "Check panagram (all 26 letters)",
        "Rearrange vowels at odd, consonants at even indices",
        'Decode string: "3[a]2[bc]" → "aaabcbc"',
        "Count numeric substrings surrounded by lowercase",
        "Longest common prefix among N strings",
      ],
    },
    {
      group: "Sorting (10)",
      items: [
        "Bubble Sort (ascending)",
        "Selection Sort (ascending)",
        "Insertion Sort (ascending)",
        "Merge Sort (recursive)",
        "Quick Sort (recursive, pivot = last)",
        "Sort array of 0s, 1s, 2s (Dutch Flag)",
        "Sort array by frequency",
        "Sort array by parity (evens first, odds last)",
        "Sort array by absolute value",
        "Merge two sorted arrays (in-place if possible)",
      ],
    },
    {
      group: "Recursion (10)",
      items: [
        "Factorial of N",
        "Fibonacci (Nth term)",
        "Sum of first N natural numbers",
        "Power function (x^n)",
        "GCD of two numbers",
        "Check if array is sorted (recursive)",
        "Binary Search (recursive)",
        "Count zeros in sorted binary array",
        "Print all subsequences of a string",
        "Count all palindromic subsequences in a string",
      ],
    },
  ],
  sampleQuestions: [
    {
      group: "Core practice patterns",
      items: [
        "Reverse an array",
        "Remove duplicates from a string (preserve order)",
        "Remove duplicates from a sorted array (in-place)",
        "Rotate array left by k",
        "Maximum subarray sum (Kadane's algorithm)",
        "Check if B is a substring of A",
        "Count distinct years from text (DD-MM-YYYY)",
        "Most frequent character (return 0 if tie)",
        "Digit sum minimum from an array",
        "Check panagram (all 26 letters present)",
      ],
    },
    {
      group: "Recent 2025 questions",
      items: [
        "Rearranging vowels at odd indices, consonants at even indices",
        "Count elements staying at the same index after sorting",
        "Count valid numerical substrings surrounded by lowercase letters",
      ],
    },
    {
      group: "PYQ patterns & approach",
      items: [
        "Reverse Array — swap arr[i] with arr[n-1-i]",
        "Remove Duplicates (Sorted Array) — two-pointer, in-place",
        "Rotate Array Left by k — reverse first k, reverse rest, reverse all",
        "Remove Duplicates from String — hash set, preserve order",
        "Check Substring B in A — A.find(B) or two loops",
        "Count Distinct Years from Text — extract YYYY, store in set",
        "Most Frequent Character (0 if tie) — frequency array, track max + count",
        "Digit Sum Minimum — sum digits of each number, find min",
        "Panagram Check — boolean array of size 26",
        "Rearrange Vowels/Consonants — separate, then merge",
        "Count Elements at Same Index After Sorting — compare sorted vs original",
        "Valid Numerical Substrings — regex or manual lowercase-surround check",
      ],
    },
  ],
  sqlQuestionBank: [
    {
      category: "Basic Queries",
      queries: [
        { sql: "SELECT * FROM employees WHERE salary > 50000;" },
        { sql: "SELECT name, salary FROM employees ORDER BY salary DESC;" },
        { sql: "SELECT COUNT(*) FROM employees WHERE department = 'IT';" },
        { sql: "SELECT AVG(salary) FROM employees;" },
        { sql: "SELECT MAX(salary), MIN(salary) FROM employees;" },
      ],
    },
    {
      category: "Group By + Aggregates",
      queries: [
        { sql: "SELECT department, COUNT(*) FROM employees GROUP BY department;" },
        {
          sql: "SELECT department, AVG(salary)\nFROM employees\nGROUP BY department\nHAVING AVG(salary) > 60000;",
        },
        {
          sql: "SELECT department, SUM(salary)\nFROM employees\nGROUP BY department\nORDER BY SUM(salary) DESC;",
        },
        { label: "Departments with more than 5 employees", sql: "SELECT dept_id, COUNT(*)\nFROM employees\nGROUP BY dept_id\nHAVING COUNT(*) > 5;" },
      ],
    },
    {
      category: "Joins",
      queries: [
        { label: "Inner join", sql: "SELECT e.name, d.dept_name\nFROM employees e\nINNER JOIN departments d ON e.dept_id = d.id;" },
        { label: "Left join", sql: "SELECT e.name, d.dept_name\nFROM employees e\nLEFT JOIN departments d ON e.dept_id = d.id;" },
        { label: "Right join", sql: "SELECT e.name, d.dept_name\nFROM employees e\nRIGHT JOIN departments d ON e.dept_id = d.id;" },
        { label: "Full outer join", sql: "SELECT e.name, d.dept_name\nFROM employees e\nFULL OUTER JOIN departments d ON e.dept_id = d.id;" },
        { label: "Self join (employee → manager)", sql: "SELECT e.name, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.id;" },
        {
          label: "Employees earning more than their manager",
          sql: "SELECT e.name\nFROM employees e\nJOIN employees m ON e.manager_id = m.id\nWHERE e.salary > m.salary;",
        },
      ],
    },
    {
      category: "Subqueries",
      queries: [
        { sql: "SELECT name FROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);" },
        {
          sql: "SELECT name FROM employees\nWHERE dept_id IN (SELECT id FROM departments WHERE dept_name = 'IT');",
        },
        {
          sql: "SELECT name FROM employees\nWHERE NOT EXISTS (\n  SELECT 1 FROM departments WHERE departments.id = employees.dept_id\n);",
        },
        { label: "Employees without a department", sql: "SELECT name FROM employees\nWHERE dept_id NOT IN (SELECT id FROM departments);" },
      ],
    },
    {
      category: "Advanced",
      queries: [
        {
          label: "Second highest salary",
          sql: "SELECT MAX(salary) FROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);",
        },
        { label: "Nth highest salary (N = 3)", sql: "SELECT DISTINCT salary FROM employees\nORDER BY salary DESC\nLIMIT 1 OFFSET 2;" },
        { label: "Employees with the same salary", sql: "SELECT salary, COUNT(*) FROM employees\nGROUP BY salary\nHAVING COUNT(*) > 1;" },
        { label: "Duplicate emails", sql: "SELECT email, COUNT(*) FROM users\nGROUP BY email\nHAVING COUNT(*) > 1;" },
        {
          label: "★ Featured Virtusa PYQ — total matches played & won",
          sql: "WITH one AS (\n    SELECT teamA AS team FROM matches\n    UNION ALL\n    SELECT teamB AS team FROM matches\n),\ntwo AS (\n    SELECT team, COUNT(*) AS match_played FROM one GROUP BY team\n),\nthree AS (\n    SELECT winner AS team, COUNT(*) AS match_won FROM matches GROUP BY winner\n)\nSELECT a.team, a.match_played, COALESCE(b.match_won, 0) AS match_won\nFROM two a\nLEFT JOIN three b ON a.team = b.team\nORDER BY a.team;",
        },
      ],
    },
  ],
  dbmsMcqs: [
    {
      q: "Difference between INNER JOIN and LEFT JOIN?",
      a: "INNER: only matching rows from both tables. LEFT: all rows from the left table + matching rows from the right (NULL if no match).",
    },
    { q: "What is Normalization?", a: "Process to minimize redundancy and anomalies — 1NF, 2NF, 3NF, BCNF." },
    { q: "Primary vs Unique key?", a: "Primary: one per table, NOT NULL. Unique: multiple allowed, can have one NULL." },
    { q: "What is a View?", a: "A virtual table based on a SELECT query; it does not store data itself." },
    {
      q: "Clustered vs Non-Clustered Index?",
      a: "Clustered: data stored in index order (one per table). Non-clustered: separate index structure (multiple allowed).",
    },
    { q: "What is a Transaction? ACID?", a: "Transaction: an atomic set of operations. ACID: Atomicity, Consistency, Isolation, Durability." },
    {
      q: "Difference between DELETE and TRUNCATE?",
      a: "DELETE: DML, supports WHERE, logs each row. TRUNCATE: DDL, removes all rows, no WHERE, faster.",
    },
    { q: "What is a Foreign Key?", a: "An attribute that references the primary key of another table." },
    { q: "What is Caching?", a: "Storing frequently accessed data in fast memory to reduce access time." },
    { q: "Paging vs Segmentation?", a: "Paging: fixed-size pages, hardware-managed. Segmentation: variable-size segments, compiler-managed." },
  ],
  oopConcepts: [
    { term: "Encapsulation", detail: "Bundling data + methods in a class; private data with public methods." },
    { term: "Abstraction", detail: "Hiding internal details; exposing only essential features." },
    { term: "Inheritance", detail: "Base → Derived class; extends (Java), : public (C++)." },
    { term: "Polymorphism", detail: "Compile-time (overloading) vs runtime (overriding)." },
    { term: "Access Specifiers", detail: "private, protected, public." },
    { term: "Virtual Function", detail: "Base class function overridden in derived class (C++)." },
    { term: "Abstract Class", detail: "Cannot be instantiated; contains abstract methods." },
    { term: "Interface", detail: "All methods abstract (Java); enables multiple inheritance." },
  ],
  oopSnippets: [
    {
      title: "1. Encapsulation",
      language: "cpp",
      code: "class BankAccount {\nprivate:\n    double balance;\npublic:\n    void deposit(double amount) { balance += amount; }\n    double getBalance() { return balance; }\n};",
    },
    {
      title: "2. Inheritance",
      language: "cpp",
      code: 'class Animal { public: void eat() { cout << "Eating..."; } };\nclass Dog : public Animal { public: void bark() { cout << "Barking..."; } };',
    },
    {
      title: "3. Method Overriding",
      language: "java",
      code: 'class Parent { void show() { System.out.println("Parent"); } }\nclass Child extends Parent { void show() { System.out.println("Child"); } }',
    },
    {
      title: "4. Abstract Class",
      language: "java",
      code: 'abstract class Shape { abstract void draw(); }\nclass Circle extends Shape { void draw() { System.out.println("Circle"); } }',
    },
    {
      title: "5. Interface",
      language: "java",
      code: 'interface Drawable { void draw(); }\nclass Rectangle implements Drawable { public void draw() { System.out.println("Rectangle"); } }',
    },
    {
      title: "6. Virtual Function",
      language: "cpp",
      code: 'class Base { public: virtual void show() { cout << "Base"; } };\nclass Derived : public Base { public: void show() { cout << "Derived"; } };',
    },
    {
      title: "7. Access Specifiers",
      language: "cpp",
      code: "class Test {\nprivate: int a;\nprotected: int b;\npublic: int c;\n};",
    },
    {
      title: "8. Constructor + Copy Constructor",
      language: "cpp",
      code: "class Point {\n    int x, y;\npublic:\n    Point(int x, int y) : x(x), y(y) {}\n    Point(const Point &p) : x(p.x), y(p.y) {}\n};",
    },
    {
      title: "9. Static Member",
      language: "cpp",
      code: "class Counter {\n    static int count;\npublic:\n    Counter() { count++; }\n    static int getCount() { return count; }\n};\nint Counter::count = 0;",
    },
    {
      title: "10. Friend Function",
      language: "cpp",
      code: "class A {\n    int data;\n    friend void show(A obj);\n};\nvoid show(A obj) { cout << obj.data; }",
    },
  ],
  osBasics: [
    {
      title: "Scheduling Algorithms",
      points: [
        "FCFS — First-Come, First-Served (non-preemptive).",
        "SJF — Shortest Job First (optimal average waiting time).",
        "SRTF — Shortest Remaining Time First (preemptive SJF).",
        "Round Robin — time quantum-based preemptive.",
        "Priority Scheduling — based on priority (preemptive / non-preemptive).",
      ],
    },
    {
      title: "Deadlock",
      points: [
        "4 necessary conditions: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.",
        "Prevention: break any one of the four conditions.",
        "Avoidance: Banker's Algorithm.",
        "Detection + Recovery: Resource Allocation Graph.",
      ],
    },
    {
      title: "Memory Management",
      points: [
        "Paging — fixed-size pages; eliminates external fragmentation.",
        "Segmentation — variable-size segments; logical division.",
        "Virtual Memory — demand paging + page replacement (FIFO, LRU, Optimal).",
        "Cache — stores frequently accessed data; reduces access time.",
      ],
    },
  ],
  weekRoadmap: [
    {
      week: "Week 1",
      title: "Foundations + Aptitude",
      daily: [
        "1 hr Aptitude (Quant + Logical) + 1 hr Verbal (RC + Grammar)",
        "CS: OOPs (C++/Java) + basic Data Structures (Arrays, Strings, Linked Lists)",
        "Coding: 2 easy problems/day (Arrays, Strings)",
      ],
      goal: "Be comfortable with 80%+ of GFG Easy on Arrays/Strings.",
    },
    {
      week: "Week 2",
      title: "Core CS + Pseudo Code",
      daily: [
        "45 min Aptitude/Verbal, 1 hr CS (OS, DBMS), 1.5 hr Coding",
        "Focus: SQL Joins (10+ queries), OS basics, Pseudo Code output questions",
        "Coding: add Recursion and Sorting (Bubble, Insertion, Selection, Merge, Quick)",
        "PYQ start: solve 5–6 PYQ patterns from LetsCode/PrepInsta",
      ],
      goal: "Confidently write all join types and trace pseudo code without errors.",
    },
    {
      week: "Week 3",
      title: "Coding Intensive + Mocks",
      daily: [
        "2–3 coding problems (mix of easy + medium)",
        "1 full timed Aptitude + CS + Pseudo Code mock",
        "Revision: SQL Joins, OOPs theory, OS/DBMS MCQs",
        "PYQ: focus on recent 2025 string/array problems",
      ],
      goal: "Solve medium array/string problems within 12–15 minutes each.",
    },
    {
      week: "Week 4",
      title: "Final Push",
      daily: [
        "2 full online test simulations (timed sections)",
        "Coding: re-do all PYQ patterns; focus on speed & correctness",
        "Theory: quick notes on OOPs, OS, DBMS, sorting/searching",
        "Interview prep: practise OOPs + SQL questions aloud (20–30 min/day)",
      ],
      goal: "Hit target scores in a full HirePro simulation and explain answers aloud.",
    },
  ],
  examDayStrategy: [
    { section: "Aptitude", target: "Aim 8–9 / 10 in 8–9 min; don't overthink." },
    { section: "CS Fundamentals", target: "Target 25–28 / 30; skip only truly unknown questions." },
    { section: "Pseudo Code", target: "Target 7–9 / 10; trace carefully." },
    { section: "Coding", target: "Prioritize 3 fully correct solutions over 4 partial ones." },
  ],
  codingTimeSplit: [
    "Q1 — ~10 min (Easy: Array/String)",
    "Q2 — ~12 min (Easy–Medium: Sorting/Searching)",
    "Q3 — ~13 min (Medium: Recursion/Hashing)",
    "Q4 — ~15 min (Medium: String/Array logic)",
  ],
  interviewProcess: [
    {
      title: "Technical Interview (25–30 min)",
      points: [
        "OOPs concepts + code snippets (Encapsulation, Access Specifiers, Abstract vs Interface)",
        "SQL Joins — write queries (Inner, Right Outer examples)",
        "Sorting (Merge vs Quick), Recursion vs Iteration, basic algorithm choices",
        "OS: Scheduling, Deadlock, Memory concepts",
      ],
    },
    {
      title: "HR Interview (10–15 min)",
      points: ["Relocation flexibility", "Internships / projects explanation", "Why Virtusa?", "Bond agreement"],
    },
    {
      title: "Interview experience highlights (2023 on-campus)",
      points: [
        "Technical: encapsulation code, access specifiers, library design, Date methods (JS), sorting/searching choices, Merge vs Quick, recursion salary-increment problem, SQL Joins, Primary vs Unique key.",
        "HR: relocation, internships, project explanation, bond, language flexibility (Python/Java).",
      ],
    },
  ],
  mocks: [
    {
      title: "Mock 1 — Aptitude + CS + Pseudo Code",
      details: ["Aptitude: 10 Qs in 10 min (target 8–9 correct)", "CS MCQs: 30 Qs in 30 min (target 25–28 correct)", "Pseudo Code: 10 Qs in 10 min (target 7–9 correct)"],
    },
    {
      title: "Mock 2 — Coding Challenge",
      details: [
        "Q1: Easy (Array/String) — 10 min",
        "Q2: Easy–Medium (Sorting/Searching) — 12 min",
        "Q3: Medium (Recursion/Hashing) — 13 min",
        "Q4: Medium (String/Array logic) — 15 min",
      ],
    },
    {
      title: "Mock 3 — Full HirePro Simulation",
      details: ["Aptitude + CS + Pseudo Code + 4 Coding (100 min total)", "Use a strict timer; no breaks during sections"],
    },
    {
      title: "Mock 4 — Interview Simulation",
      details: ["Technical: 25 min (OOPs, SQL, OS, DSA)", "HR: 10 min (relocation, projects, bond, why Virtusa)"],
    },
  ],
  finalChecklist: [
    "50+ DSA problems solved (Arrays, Strings, Sorting, Recursion)",
    "20+ SQL queries practised (all join types, subqueries, group by)",
    "OOPs concepts + 10 coding snippets memorized",
    "OS basics (scheduling, deadlock, memory) revised",
    "3–4 full timed mocks completed",
    "10+ PYQ patterns solved (LetsCode/PrepInsta)",
    "SQL Joins + DBMS question bank reviewed",
  ],
  faqs: [
    {
      q: "What is the Virtusa Regular Coder exam pattern in 2026?",
      a: "Four sections on HirePro: Aptitude (10 Qs / 10 min), CS Fundamentals (30 Qs / 30 min), Pseudo Code (10 Qs / 10 min) and a Coding Challenge (4 problems / 50 min) — roughly 54 MCQs plus 4 coding problems in about 100 minutes. The test is adaptive with no negative marking.",
    },
    {
      q: "Is there negative marking in the Virtusa online test?",
      a: "No. The HirePro assessment used by Virtusa has no negative marking, so attempt every question you can reason about.",
    },
    {
      q: "What is the package for the Virtusa Regular Coder role?",
      a: "The Regular Coder role is offered at approximately 5 LPA.",
    },
    {
      q: "How long does it take to prepare for Virtusa from scratch?",
      a: "Four focused weeks are enough: Week 1 foundations + aptitude, Week 2 core CS + pseudo code, Week 3 coding intensive + mocks, Week 4 final push with full timed simulations.",
    },
    {
      q: "What comes after the Virtusa online test?",
      a: "A technical interview of 25–30 minutes covering OOPs, SQL joins, sorting, recursion and OS, followed by a 10–15 minute HR round on relocation, projects, motivation and the bond agreement.",
    },
  ],
};

export const examPrepCompanies: ExamPrepCompany[] = [
  virtusa,
  cognizant,
  accenture,
  tcs,
  infosys,
  wipro,
  hcltech,
  techMahindra,
  ltimindtree,
  capgemini,
  mphasis,
  nttdata,
  dxc,
  flipkartPrep,
  swiggyPrep,
  zomatoBlinkitPrep,
  myntraPrep,
  meeshoPrep,
  phonepePrep,
  razorpayPrep,
  credPrep,
  postmanPrep,
  growwPrep,
  zerodhaPrep,
  olaKrutrimPrep,
  makemytripPrep,
  nykaaPrep,
  delhiveryPrep,
  googlePrep,
  microsoftPrep,
];

export const getExamPrepCompany = (slug: string) => examPrepCompanies.find((c) => c.slug === slug);
