import type { CourseModule } from "./courseModuleTypes";

export const dbmsPlacementModules: CourseModule[] = [
  {
    id: "dbmsPlacementModules-m1",
    number: 1,
    title: "DBMS Fundamentals",
    emoji: "\ud83e\uddf1",
    summary: "1. What is DBMS? Title: Database Management System Definition: A DBMS is software that helps you store, organize, retrieve, and manage data efficiently. It acts as an interface between users/applicati",
    content: `## Module 1 — DBMS Fundamentals

1. What is DBMS?
Title: Database Management System
Definition:
A DBMS is software that helps you store, organize, retrieve, and manage data efficiently. It acts as an interface between users/applications and the database, so you do not have to handle raw files directly.
Why it exists:
A file system can store data, but it becomes hard to search, update, share, and protect as the data grows. A DBMS solves this by providing structured storage, query support, concurrency control, integrity checks, backup, and recovery.
Advantages over file systems:
Reduced data redundancy and inconsistency.
Better data sharing across users and applications.
Data integrity through constraints.
Security through access control.
Backup and recovery support.
Concurrent access with transaction management.
Simple example:
In a file system, student records might be stored in separate spreadsheets for admissions, fees, and exams, causing duplication. In a DBMS, the same student can be stored once and referenced across tables.
Interview answer style:
"A DBMS is a software system that manages databases, provides controlled access to data, and supports efficient retrieval, updates, security, and transactions."

2. Types of DBMS
Title: DBMS categories
Definition:
DBMS types describe how data is structured and stored.
2.1 Hierarchical DBMS
Data is organized like a tree, where each child has one parent. It is simple but rigid, and it works best for strict one-to-many relationships.
2.2 Relational DBMS
Data is stored in tables (relations) with rows and columns. Relationships between tables are represented using keys. This is the most common model in placements and real-world applications.
2.3 NoSQL DBMS
Data is stored in non-tabular forms such as documents, key-value pairs, column families, or graphs. It is often used for flexible schemas and large-scale distributed systems.
Placement point:
If an interviewer asks "Which DBMS model is most common for OLTP systems?", the expected answer is usually relational DBMS.

3. DBMS Architecture
Title: Three-schema architecture
Definition:
The three-schema architecture separates data into three levels: external, conceptual, and internal. This separation is the basis for data abstraction and data independence.
3.1 External level
This is the user view. Different users may see different parts of the database depending on their needs.
3.2 Conceptual level
This is the logical structure of the entire database. It describes what data is stored, the relationships, and the constraints.
3.3 Internal level
This describes how the data is physically stored on disk, including file organization and access paths.
3.4 Data independence
Data independence means one level can change without forcing changes in the next higher level.
Physical data independence: You can change storage details without affecting the logical schema.
Logical data independence: You can change the logical schema without affecting user views or application programs.
Interview answer style:
"The three-schema architecture divides data into external, conceptual, and internal levels, which helps provide abstraction and data independence."

4. ER Model
Title: Entity-Relationship Model
Definition:
The ER model is a conceptual way to represent real-world objects and how they relate to each other. It is commonly used during database design before converting the design into tables.
4.1 Entity
An entity is a real-world object, such as Student, Course, Employee, or Department.
4.2 Attribute
An attribute describes properties of an entity, such as student_name, roll_no, or age.
4.3 Relationship
A relationship shows how entities are connected, such as Student enrolls in Course or Employee works in Department.
4.4 Cardinality
Cardinality defines how many instances of one entity can be associated with another:
One-to-One.
One-to-Many.
Many-to-Many.
4.5 ER diagram symbols
Common ER symbols include rectangles for entities, ovals for attributes, diamonds for relationships, and lines for connections.
Example:
A Student entity may have roll_no, name, and email. A Course entity may have course_id and course_name. The relationship Enrolls can connect students and courses.
Interview answer style:
"ER modeling is used to map real-world requirements into a database design using entities, attributes, and relationships."

5. Relational Model
Title: Relational model basics
Definition:
In the relational model, data is stored in relations, which are basically tables. Each table consists of tuples (rows) and attributes (columns).
5.1 Relation
A relation is a table such as Students or Employees.
5.2 Tuple
A tuple is one row in a table.
5.3 Attribute
An attribute is a column in a table.
5.4 Keys
Keys are used to uniquely identify rows and create relationships between tables.
Primary key: Uniquely identifies each row in a table.
Candidate key: Any attribute or set of attributes that can uniquely identify a row.
Super key: Any set of attributes that uniquely identifies a row, possibly with extra attributes.
Foreign key: An attribute that references a primary key in another table.
Example:
In a Students(student_id, name, email) table, student_id can be the primary key. In an Enrollments table, student_id can be a foreign key referencing Students.student_id.
Interview answer style:
"The relational model stores data in tables, and keys are used to identify rows and maintain relationships."

6. Relational Algebra
Title: Relational algebra operators
Definition:
Relational algebra is a procedural query language used to perform operations on relations. It is the theoretical foundation behind SQL-like querying.
6.1 Select
Select filters rows based on a condition.
Example idea: select students where age > 18.
6.2 Project
Project chooses specific columns.
Example idea: get only student names and emails.
6.3 Join
Join combines rows from two relations based on a matching condition.
6.4 Union
Union combines tuples from two relations with compatible schemas.
6.5 Difference
Difference returns rows present in one relation but not in another.
6.6 Cartesian Product
Cartesian product combines every row of one relation with every row of another.
Interview point:
Relational algebra is often asked conceptually, and SQL is its practical implementation language.
Quick mapping to SQL:
Select -> WHERE
Project -> choose columns in SELECT
Join -> JOIN
Union -> UNION
Difference -> set difference logic using NOT EXISTS / EXCEPT depending on DB

Module 1 Quiz
What is DBMS, and why is it better than a file system?
What are the types of DBMS?
Explain the three-schema architecture.
What is data independence?
What are entity, attribute, relationship, and cardinality?
What is the difference between primary key, candidate key, super key, and foreign key?
What is relational algebra?
What does select, project, and join mean in relational algebra?

Module 1 Revision Sheet
DBMS = manages data efficiently.
File system = simple storage, but poor scalability and sharing.
Three-schema architecture = external, conceptual, internal.
Data independence = changes at one level should not break another.
ER model = entities, attributes, relationships.
Relational model = tables, rows, columns, keys.
Relational algebra = theoretical operations behind querying.
`,
    quiz: [
      {
            "q": "Which statement best describes Module 1 \u2014 DBMS Fundamentals?",
            "options": [
                  "A random topic",
                  "Core ideas of DBMS Fundamentals",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of DBMS Fundamentals."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 1 \u2014 DBMS Fundamentals in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "dbmsPlacementModules-m2",
    number: 2,
    title: "SQL Core Queries",
    emoji: "\ud83e\uddee",
    summary: "1. DDL Commands Title: Data Definition Language Definition: DDL commands are used to define or change the structure of database objects such as tables. The most common DDL commands are CREATE, ALTER, ",
    content: `## Module 2 — SQL Core Queries

1. DDL Commands
Title: Data Definition Language
Definition:
DDL commands are used to define or change the structure of database objects such as tables. The most common DDL commands are CREATE, ALTER, DROP, and TRUNCATE.
1.1 CREATE
Used to create a new table.
\`\`\`sql
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    age INT,
    admission_date DATE
);
\`\`\`
Explanation:
This creates a students table with a primary key, unique email, and a date column.
1.2 ALTER
Used to modify the structure of an existing table.
\`\`\`sql
ALTER TABLE students
ADD branch VARCHAR(50);
\`\`\`
1.3 DROP
Used to remove a table completely.
\`\`\`sql
DROP TABLE students;
\`\`\`
1.4 TRUNCATE
Used to remove all rows from a table while keeping the structure.
\`\`\`sql
TRUNCATE TABLE students;
\`\`\`
Interview point:
DROP removes the table itself, while TRUNCATE removes only the data.

2. DML Commands
Title: Data Manipulation Language
Definition:
DML commands are used to insert, update, and delete rows in a table. The main DML commands are INSERT, UPDATE, and DELETE.
2.1 INSERT
\`\`\`sql
INSERT INTO students (student_id, name, email, age, admission_date)
VALUES (1, 'Aarav', 'aarav@email.com', 20, '2026-06-01');
\`\`\`
2.2 UPDATE
\`\`\`sql
UPDATE students
SET age = 21
WHERE student_id = 1;
\`\`\`
2.3 DELETE
\`\`\`sql
DELETE FROM students
WHERE student_id = 1;
\`\`\`
Important:
Always use WHERE carefully in UPDATE and DELETE, otherwise all rows may be changed or removed.

3. SELECT Queries
Title: Retrieving data
Definition:
SELECT is used to fetch data from one or more tables. It is the main query used for reading data in SQL.
3.1 Basic SELECT
\`\`\`sql
SELECT * FROM students;
\`\`\`
3.2 Select specific columns
\`\`\`sql
SELECT name, email FROM students;
\`\`\`
3.3 WHERE clause
\`\`\`sql
SELECT * FROM students WHERE age >= 21;
\`\`\`
3.4 ORDER BY
\`\`\`sql
SELECT name, age FROM students ORDER BY age DESC;
\`\`\`
3.5 GROUP BY
\`\`\`sql
SELECT branch, COUNT(*) AS student_count FROM students GROUP BY branch;
\`\`\`
3.6 HAVING
\`\`\`sql
SELECT branch, COUNT(*) AS student_count FROM students GROUP BY branch HAVING COUNT(*) > 5;
\`\`\`
Execution order:
A typical SQL query follows this logic: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT.

4. Aggregate Functions
Common aggregates: COUNT, SUM, AVG, MAX, MIN. They are often used with GROUP BY to summarize data per category.
\`\`\`sql
SELECT branch, AVG(age) AS avg_age FROM students GROUP BY branch;
\`\`\`

5. Joins
Assume:
\`\`\`sql
CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50)
);

CREATE TABLE employees (
    emp_id INT PRIMARY KEY,
    name VARCHAR(100),
    dept_id INT,
    salary DECIMAL(10,2)
);
\`\`\`
5.1 INNER JOIN – returns only matching rows.
\`\`\`sql
SELECT e.emp_id, e.name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id;
\`\`\`
5.2 LEFT JOIN – all rows from left, matching from right.
5.3 RIGHT JOIN – all rows from right, matching from left.
5.4 FULL OUTER JOIN – all rows from both.
5.5 SELF JOIN – table joined with itself.
5.6 CROSS JOIN – Cartesian product.

6. Subqueries and CTEs
Non-correlated subquery:
\`\`\`sql
SELECT name FROM students WHERE age > (SELECT AVG(age) FROM students);
\`\`\`
Correlated subquery:
\`\`\`sql
SELECT e1.name FROM employees e1
WHERE salary > (SELECT AVG(salary) FROM employees e2 WHERE e2.dept_id = e1.dept_id);
\`\`\`
CTE:
\`\`\`sql
WITH dept_avg AS (
    SELECT dept_id, AVG(salary) AS avg_salary FROM employees GROUP BY dept_id
)
SELECT e.name, e.salary, d.avg_salary
FROM employees e JOIN dept_avg d ON e.dept_id = d.dept_id;
\`\`\`

Module 2 Revision Sheet
DDL defines structure; DML changes data; SELECT retrieves; WHERE filters; GROUP BY groups; HAVING filters groups; aggregates summarize; joins combine tables; subqueries nest; CTEs improve readability.
`,
    quiz: [
      {
            "q": "Which statement best describes Module 2 \u2014 SQL Core Queries?",
            "options": [
                  "A random topic",
                  "Core ideas of SQL Core Queries",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of SQL Core Queries."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 2 \u2014 SQL Core Queries in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "dbmsPlacementModules-m3",
    number: 3,
    title: "Database Design & Normalization",
    emoji: "\ud83e\udde9",
    summary: "1. Functional Dependencies An FD X -> Y means value of X determines value of Y. Example: student_id -> name, email. 2. Armstrong's Axioms Reflexivity: if Y subset X then X -> Y. Augmentation: if X -> ",
    content: `## Module 3 — Database Design & Normalization

1. Functional Dependencies
An FD X -> Y means value of X determines value of Y. Example: student_id -> name, email.

2. Armstrong's Axioms
Reflexivity: if Y subset X then X -> Y.
Augmentation: if X -> Y then XZ -> YZ.
Transitivity: if X -> Y and Y -> Z then X -> Z.
Derived: Union, Decomposition.

3. Attribute Closure
X+ = all attributes derivable from X. Used to find candidate keys.

4. Keys
Super key, Candidate key (minimal super key), Primary key (chosen candidate), Foreign key (references another table's key).

5. 1NF
Every attribute is atomic; no repeating groups.
Bad: Student(id, name, phones={9876,6543}). Fix: split phones into rows.

6. 2NF
In 1NF and every non-prime attribute fully depends on the whole candidate key (no partial dependency on part of composite key).
Example: Enrollment(student_id, course_id, student_name, course_name, marks) violates 2NF; split into Student, Course, Enrollment.

7. 3NF
In 2NF and no transitive dependency among non-key attributes.
Example: Employee(emp_id, dept_id, dept_name) has emp_id -> dept_id -> dept_name; split into Employee and Department.

8. BCNF
For every non-trivial FD X -> Y, X must be a super key. Stricter than 3NF.

9. Denormalization
Combine tables / add redundancy for faster reads in reporting-heavy systems. Trade-off: faster reads, more storage, harder consistency.

10. Schema Design
Entity -> table, attribute -> column, primary key -> table PK, one-to-many -> FK on many side, many-to-many -> junction table.
Example: Student, Course, Enrollment(student_id, course_id, marks).

Module 3 Revision Sheet
FD, Armstrong, closure, keys, 1NF/2NF/3NF/BCNF, denormalization, ER-to-relational mapping.
`,
    quiz: [
      {
            "q": "Which statement best describes Module 3 \u2014 Database Design & Normalization?",
            "options": [
                  "A random topic",
                  "Core ideas of Database Design & Normalization",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Database Design & Normalization."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 3 \u2014 Database Design & Normalization in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "dbmsPlacementModules-m4",
    number: 4,
    title: "Indexing & Query Optimization",
    emoji: "\u26a1",
    summary: "1. Indexing Index is a data structure that speeds up retrieval. Trade-off: faster reads, slower writes because index must be maintained. 2. Types of Indexes Primary, Secondary, Clustered (defines phys",
    content: `## Module 4 — Indexing & Query Optimization

1. Indexing
Index is a data structure that speeds up retrieval. Trade-off: faster reads, slower writes because index must be maintained.

2. Types of Indexes
Primary, Secondary, Clustered (defines physical order; one per table), Non-clustered (pointers to rows), Dense (entry per key), Sparse (entry per block).

3. B-Tree and B+ Tree
B-tree stores keys/pointers in all nodes; B+ tree stores actual records only in leaf nodes with linked leaves.
DBMSs prefer B+ tree: balanced height, fast range queries, good disk block utilization.

4. Query Optimization
DBMS optimizer chooses cheapest execution plan: selects indexes, join order, join method, based on cost estimates and statistics.

5. Query Execution Plan
Step-by-step strategy: scan type, join strategy, estimated rows/cost. First thing to check when a query is slow.

6. Cost Estimation
Based on table size, indexes, selectivity, join count. High-selectivity predicates on unique columns benefit most from indexes.

7. Optimizer Strategies
Push filters early, use indexes for selective predicates, reorder joins, rewrite subqueries, avoid full scans.

8. Views
Virtual tables from a SELECT query. Simplify complex queries, reuse logic, restrict access.
\`\`\`sql
CREATE VIEW active_employees AS
SELECT emp_id, name, department FROM employees WHERE status = 'active';
\`\`\`

9. Updatable Views
Simple views (single table, no GROUP BY, no aggregates, no DISTINCT, no complex joins) can be modified directly.

10. Materialized Views
Physically stored query results for faster repeated access. Need refresh to stay in sync.

Module 4 Revision Sheet
Index, clustered vs non-clustered, dense vs sparse, B+ tree, optimizer, execution plan, view, materialized view.
`,
    quiz: [
      {
            "q": "Which statement best describes Module 4 \u2014 Indexing & Query Optimization?",
            "options": [
                  "A random topic",
                  "Core ideas of Indexing & Query Optimization",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Indexing & Query Optimization."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 4 \u2014 Indexing & Query Optimization in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "dbmsPlacementModules-m5",
    number: 5,
    title: "Transactions & Concurrency",
    emoji: "\ud83d\udd12",
    summary: "1. Transaction A sequence of operations treated as one logical unit; all-or-nothing. 2. ACID Properties Atomicity, Consistency, Isolation, Durability. 3. Transaction States Active, Partially Committed",
    content: `## Module 5 — Transactions & Concurrency

1. Transaction
A sequence of operations treated as one logical unit; all-or-nothing.

2. ACID Properties
Atomicity, Consistency, Isolation, Durability.

3. Transaction States
Active, Partially Committed, Committed, Failed, Aborted.

4. Concurrency Problems
Dirty read (reading uncommitted data), Non-repeatable read (row changes between reads), Phantom read (set of matching rows changes).

5. Isolation Levels
Read Uncommitted, Read Committed, Repeatable Read, Serializable. Higher isolation = better consistency, lower concurrency.

6. Locking
Shared lock (read), Exclusive lock (read + write).

7. Two-Phase Locking (2PL)
Growing phase (acquire locks), Shrinking phase (release locks). Ensures serializability.

8. Deadlock
Two or more transactions wait forever on each other's locks. Handled via detection, prevention, or timeout-based aborts.

9. Concurrency Control Goal
Keep the database correct and consistent when many transactions run simultaneously.

Module 5 Revision Sheet
Transaction, ACID, states, dirty/non-repeatable/phantom reads, isolation levels, shared/exclusive locks, 2PL, deadlock.
`,
    quiz: [
      {
            "q": "Which statement best describes Module 5 \u2014 Transactions & Concurrency?",
            "options": [
                  "A random topic",
                  "Core ideas of Transactions & Concurrency",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Transactions & Concurrency."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 5 \u2014 Transactions & Concurrency in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "dbmsPlacementModules-m6",
    number: 6,
    title: "NoSQL & Interview Masterclass",
    emoji: "\ud83c\udfaf",
    summary: "1. NoSQL Databases \"Not Only SQL\" \u2014 non-relational databases built for flexible schemas, large scale, and distributed systems. 2. Types of NoSQL Databases Document (MongoDB) \u2013 user profiles, catalogs,",
    content: `## Module 6 — NoSQL & Interview Masterclass

1. NoSQL Databases
"Not Only SQL" — non-relational databases built for flexible schemas, large scale, and distributed systems.

2. Types of NoSQL Databases
Document (MongoDB) – user profiles, catalogs, CMS.
Key-value (Redis, DynamoDB) – caching, sessions, leaderboards.
Column-family (Cassandra, HBase) – time-series, analytics, high-write workloads.
Graph (Neo4j) – social networks, recommendations, relationship-heavy queries.

3. SQL vs NoSQL
SQL: fixed schema, tables, joins, ACID, vertical scaling.
NoSQL: flexible schema, various models, often no joins, BASE-style trade-offs, horizontal scaling.

4. ACID vs BASE
ACID = strong reliability.
BASE = Basically Available, Soft state, Eventual consistency.

5. Scaling
Vertical: bigger machine (SQL). Horizontal: more machines (NoSQL).

6. When to Use SQL
Structured data, complex relationships, joins, reliable transactions, strong consistency. Examples: banking, ERP, inventory, billing.

7. When to Use NoSQL
Frequent schema changes, semi/unstructured data, massive scale, fast reads/writes over joins. Examples: social feeds, chat, IoT, caching, recommendations.

8. Polyglot Persistence
Use different databases for different parts of the same system (e.g., SQL for payments, Redis for cache, MongoDB for profiles).

9. Top DBMS Interview Questions
DBMS vs file system; SQL vs NoSQL; primary/foreign/candidate keys; normalization forms; functional dependencies; ACID; deadlock; view; index; clustered vs non-clustered; join; subquery; CTE; dirty/phantom read; B+ tree; query optimization; when to use NoSQL.

10. SQL Query Challenges
Nth highest salary; top-3 per department; find/delete duplicates; employees above department average; departments with no employees; top spender; most recent order per customer; optimize slow queries.

Module 6 Revision Sheet
NoSQL types, SQL vs NoSQL, ACID vs BASE, scaling, use-cases, polyglot persistence, interview questions, SQL challenges.
`,
    quiz: [
      {
            "q": "Which statement best describes Module 6 \u2014 NoSQL & Interview Masterclass?",
            "options": [
                  "A random topic",
                  "Core ideas of NoSQL & Interview Masterclass",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of NoSQL & Interview Masterclass."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 6 \u2014 NoSQL & Interview Masterclass in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
];