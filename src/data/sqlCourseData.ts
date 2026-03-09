import { Course } from "./courseData";

export const sqlCourse: Course = {
  id: "sql",
  title: "SQL",
  category: "Core CS",
  categoryColor: "blue",
  stats: ["12 Modules", "100+ Topics", "12 Quizzes", "5 Real-World Projects"],
  syllabusLink: "https://docs.google.com/document/d/150oUq39t8c9EoCi1fkmtdXExFVwlhbeM/edit",
  modules: [
    // ─── MODULE 1 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m1",
      title: "Introduction to SQL and Databases",
      emoji: "🗄️",
      topics: [
        {
          id: "sql_m1_t1",
          title: "What is SQL? History and Evolution",
          difficulty: "Easy",
          readTime: 8,
          content: `## What is SQL? History and Evolution

**SQL (Structured Query Language)** is the standard language for managing and manipulating relational databases. It was developed by IBM researchers Donald D. Chamberlin and Raymond F. Boyce in the early 1970s based on Edgar F. Codd's relational model paper.

### Timeline of SQL

| Year | Milestone |
|------|-----------|
| 1970 | Edgar Codd publishes the relational model paper |
| 1974 | IBM develops SEQUEL (later renamed SQL) |
| 1979 | Oracle releases the first commercial SQL database |
| 1986 | ANSI standardizes SQL (SQL-86) |
| 1992 | SQL-92 (SQL2) — major update with new join types, case expressions |
| 1999 | SQL:1999 (SQL3) — adds recursion, triggers, OO features |
| 2003 | SQL:2003 — introduces window functions, XML |
| 2011 | SQL:2011 — temporal databases |
| 2023 | SQL:2023 — latest standard with property graph queries |

### Why SQL is Still Dominant

- **Universal** — supported by every major RDBMS (MySQL, PostgreSQL, Oracle, SQL Server, SQLite)
- **Declarative** — you say *what* you want, not *how* to get it
- **Standardized** — core SQL works across different databases
- **Powerful** — from simple selects to complex analytics
- **Readable** — English-like syntax makes it accessible

### SQL vs NoSQL

| Feature | SQL | NoSQL |
|---------|-----|-------|
| Schema | Fixed, predefined | Flexible, dynamic |
| Data Model | Tables (rows & columns) | Documents, Key-Value, Graph, Column |
| ACID | Full ACID compliance | Often eventual consistency |
| Joins | Native, powerful | Typically not supported |
| Scalability | Vertical (scale up) | Horizontal (scale out) |
| Best For | Structured data, complex queries | Unstructured data, high velocity |

### When to Use SQL vs NoSQL

**Choose SQL when:**
- Data has clear relationships and fixed structure
- You need complex queries, joins, and aggregations
- ACID transactions are required (banking, orders)
- Reporting and analytics are a primary use case

**Choose NoSQL when:**
- Massive scale with unstructured/semi-structured data
- High write throughput (logs, events, IoT)
- Flexible schema evolution
- Specific data models (graphs, documents)

---

> 💡 **Interview Tip:** Be ready to explain the ACID vs BASE tradeoff when comparing SQL and NoSQL.`,
          resources: [
            { label: "SQL History - Wikipedia", url: "https://en.wikipedia.org/wiki/SQL", type: "article" },
            { label: "SQL vs NoSQL - Fireship", url: "https://www.youtube.com/watch?v=W2Z7fbCLSTw", type: "video" },
          ],
          quiz: [
            { q: "Who developed the original SEQUEL language at IBM?", options: ["Edgar Codd", "Donald Chamberlin & Raymond Boyce", "Larry Ellison", "Michael Stonebraker"], answer: 1, explanation: "SEQUEL was developed by Donald D. Chamberlin and Raymond F. Boyce at IBM in the early 1970s, based on Codd's relational model." },
            { q: "Which SQL standard first introduced Window Functions?", options: ["SQL-92", "SQL:1999", "SQL:2003", "SQL:2011"], answer: 2, explanation: "Window functions were introduced in the SQL:2003 standard." },
            { q: "Which is a key advantage of NoSQL over SQL for large-scale systems?", options: ["Better ACID compliance", "Horizontal scalability", "Stronger joins support", "Fixed schema"], answer: 1, explanation: "NoSQL databases are designed for horizontal scalability, distributing data across many servers easily." },
          ],
        },
        {
          id: "sql_m1_t2",
          title: "Relational Database Concepts",
          difficulty: "Easy",
          readTime: 10,
          content: `## Relational Database Concepts

A **relational database** organizes data into tables (relations) where each table represents an entity type and rows represent individual records.

### Core Concepts

#### Tables, Rows, Columns
\`\`\`
Table: employees
┌─────┬──────────────┬────────────┬──────────┬───────────┐
│ id  │ name         │ department │ salary   │ manager_id│
├─────┼──────────────┼────────────┼──────────┼───────────┤
│  1  │ Alice Smith  │ Engineering│  90000   │   NULL    │
│  2  │ Bob Jones    │ Engineering│  75000   │     1     │
│  3  │ Carol White  │ Marketing  │  65000   │   NULL    │
│  4  │ David Brown  │ Marketing  │  60000   │     3     │
└─────┴──────────────┴────────────┴──────────┴───────────┘

- Table = relation (the whole grid)
- Column = attribute (name, salary...)
- Row = tuple/record (one employee's data)
- Cell = the intersection of a row and column
\`\`\`

### Keys in Relational Databases

| Key Type | Description | Example |
|----------|-------------|---------|
| **Primary Key** | Uniquely identifies each row; NOT NULL; one per table | \`id\` in employees |
| **Foreign Key** | References the PK of another table; enforces referential integrity | \`manager_id\` references \`employees.id\` |
| **Unique Key** | Ensures uniqueness but allows one NULL | \`email\` column |
| **Candidate Key** | Any column(s) that could serve as PK | \`email\` or \`employee_code\` |
| **Composite Key** | PK made of two or more columns | \`(student_id, course_id)\` in enrollments |
| **Super Key** | Any set of columns that uniquely identifies a row | \`{id}\`, \`{id, name}\` |

### Relationships Between Tables

#### One-to-One (1:1)
Each row in Table A relates to exactly one row in Table B.
\`\`\`sql
-- employees table: each employee has one passport
CREATE TABLE passports (
    id          INT PRIMARY KEY,
    employee_id INT UNIQUE,  -- UNIQUE enforces 1:1
    passport_no VARCHAR(20),
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);
\`\`\`

#### One-to-Many (1:N) — most common
One row in Table A relates to many rows in Table B.
\`\`\`sql
-- One department → many employees
CREATE TABLE departments (
    id   INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE employees (
    id            INT PRIMARY KEY,
    name          VARCHAR(100),
    department_id INT,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);
\`\`\`

#### Many-to-Many (M:N)
Implemented via a junction/bridge table.
\`\`\`sql
-- Students enroll in many courses; courses have many students
CREATE TABLE students  (id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE courses   (id INT PRIMARY KEY, title VARCHAR(100));

CREATE TABLE enrollments (      -- junction table
    student_id INT,
    course_id  INT,
    enrolled_at DATE,
    PRIMARY KEY (student_id, course_id),  -- composite PK
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id)  REFERENCES courses(id)
);
\`\`\`

### Relational Integrity Rules

1. **Entity Integrity** — Primary key must never be NULL
2. **Referential Integrity** — Every FK value must match an existing PK value (or be NULL)
3. **Domain Integrity** — Column values must satisfy defined data type and constraints

---
> 💡 **Cheatsheet:** PK = unique + not null. FK = references PK of another table. 1:N → FK goes in the "many" side. M:N → needs a junction table.`,
          resources: [
            { label: "Relational Model - Khan Academy", url: "https://www.khanacademy.org/computing/computer-programming/sql", type: "video" },
            { label: "Database Keys Explained", url: "https://www.geeksforgeeks.org/types-of-keys-in-relational-model", type: "article" },
          ],
          quiz: [
            { q: "Where does the Foreign Key column reside in a One-to-Many relationship?", options: ["In the 'one' side table", "In the 'many' side table", "In a separate junction table", "In both tables"], answer: 1, explanation: "The FK column is placed on the 'many' side (child table) referencing the PK of the 'one' side (parent table)." },
            { q: "Which type of key allows NULL values?", options: ["Primary Key", "Unique Key", "Foreign Key", "Composite Key"], answer: 1, explanation: "A UNIQUE key allows one NULL value, whereas a PRIMARY KEY does not allow NULL." },
            { q: "How is a Many-to-Many relationship implemented in SQL?", options: ["Add a FK in both tables", "Use a junction table", "Use a UNIQUE constraint", "Use a CHECK constraint"], answer: 1, explanation: "M:N relationships require a junction (bridge) table that holds FKs referencing both parent tables." },
          ],
        },
        {
          id: "sql_m1_t3",
          title: "Popular RDBMS — MySQL, PostgreSQL, SQL Server, SQLite, Oracle",
          difficulty: "Easy",
          readTime: 7,
          content: `## Popular RDBMS Comparison

### MySQL
- **Creator:** Oracle Corporation (originally Sun Microsystems)
- **License:** Open-source (GPL) with commercial editions
- **Best For:** Web applications, LAMP stack, e-commerce
- **Strengths:** Extremely popular, fast reads, huge community
- **Weaknesses:** Limited window function support historically, no FULL OUTER JOIN natively

### PostgreSQL
- **Creator:** PostgreSQL Global Development Group
- **License:** PostgreSQL License (permissive open-source)
- **Best For:** Complex queries, analytics, GIS data, JSON workloads
- **Strengths:** Most SQL-standard compliant, full window functions, JSONB, extensions (PostGIS, TimescaleDB)
- **Weaknesses:** Higher memory usage, slightly steeper learning curve

### Microsoft SQL Server
- **Creator:** Microsoft
- **License:** Commercial (free Express edition)
- **Best For:** Enterprise Windows environments, .NET applications
- **Strengths:** T-SQL extensions, excellent tooling (SSMS), native Windows integration
- **Weaknesses:** Expensive for large deployments, Windows-centric

### SQLite
- **Creator:** D. Richard Hipp
- **License:** Public domain
- **Best For:** Embedded applications, mobile apps, prototyping
- **Strengths:** Zero configuration, serverless, single file database
- **Weaknesses:** Not suited for high-concurrency writes, no user management

### Oracle Database
- **Creator:** Oracle Corporation
- **License:** Commercial
- **Best For:** Large enterprise, banking, telecom
- **Strengths:** Extremely mature, advanced partitioning, RAC for HA
- **Weaknesses:** Very expensive, complex licensing

### Side-by-Side Comparison

| Feature | MySQL | PostgreSQL | SQL Server | SQLite | Oracle |
|---------|-------|-----------|------------|--------|--------|
| License | Open-source | Open-source | Commercial | Public domain | Commercial |
| ACID | Yes | Yes | Yes | Yes (WAL) | Yes |
| JSON support | Good | Excellent (JSONB) | Good | Basic | Good |
| Window functions | 8.0+ | Full | Full | 3.25+ | Full |
| Full-Text Search | Yes | Yes | Yes | FTS5 | Yes |
| Default Port | 3306 | 5432 | 1433 | N/A | 1521 |

---
> 💡 **Interview Tip:** PostgreSQL is the preferred choice for new projects needing SQL compliance + advanced features. MySQL dominates in legacy web stacks.`,
          resources: [
            { label: "PostgreSQL vs MySQL", url: "https://www.postgresqltutorial.com/postgresql-vs-mysql/", type: "article" },
            { label: "Choosing a Database - Fireship", url: "https://www.youtube.com/watch?v=W2Z7fbCLSTw", type: "video" },
          ],
          quiz: [
            { q: "Which RDBMS is best suited for embedded/mobile applications?", options: ["MySQL", "PostgreSQL", "SQLite", "Oracle"], answer: 2, explanation: "SQLite is serverless and stores the entire database as a single file, making it ideal for embedded and mobile use cases." },
            { q: "Which database introduced JSONB for efficient binary JSON storage?", options: ["MySQL", "PostgreSQL", "SQL Server", "Oracle"], answer: 1, explanation: "PostgreSQL introduced the JSONB data type which stores JSON in a decomposed binary format for efficient querying and indexing." },
          ],
        },
        {
          id: "sql_m1_t4",
          title: "Installing SQL & Running Your First Query",
          difficulty: "Easy",
          readTime: 8,
          content: `## Setting Up a SQL Environment

### Option 1: Install MySQL Locally

\`\`\`bash
# Ubuntu / Debian
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo mysql_secure_installation  # Set root password

# macOS with Homebrew
brew install mysql
brew services start mysql

# Windows: Download MySQL Installer from mysql.com
\`\`\`

**Connect to MySQL:**
\`\`\`bash
mysql -u root -p
\`\`\`

### Option 2: Install PostgreSQL Locally

\`\`\`bash
# Ubuntu / Debian
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo -u postgres psql  # Enter psql shell

# macOS
brew install postgresql@16
brew services start postgresql@16
psql postgres

# Windows: Download from postgresql.org
\`\`\`

### Option 3: Online SQL Sandboxes (No Install Required)

| Tool | URL | Database |
|------|-----|----------|
| DB Fiddle | dbfiddle.uk | MySQL, PG, SQLite |
| SQLFiddle | sqlfiddle.com | Multiple |
| W3Schools Tryit | w3schools.com/sql | MySQL |
| OneCompiler | onecompiler.com/mysql | MySQL, PG |

### GUI Tools

| Tool | Supports | Notes |
|------|---------|-------|
| **MySQL Workbench** | MySQL | Official MySQL GUI |
| **pgAdmin** | PostgreSQL | Official PG GUI |
| **DBeaver** | All databases | Universal, free |
| **TablePlus** | All databases | Modern UI, paid |
| **DataGrip** | All databases | JetBrains, paid |

### Your First SQL Queries

\`\`\`sql
-- 1. Create a database
CREATE DATABASE my_first_db;

-- 2. Use it
USE my_first_db;                  -- MySQL
-- \\c my_first_db                 -- PostgreSQL

-- 3. Create a table
CREATE TABLE students (
    id       INT PRIMARY KEY AUTO_INCREMENT,
    name     VARCHAR(100) NOT NULL,
    grade    CHAR(1),
    gpa      DECIMAL(3,2),
    enrolled DATE DEFAULT CURRENT_DATE
);

-- 4. Insert some data
INSERT INTO students (name, grade, gpa) VALUES
    ('Alice',   'A', 3.9),
    ('Bob',     'B', 3.2),
    ('Charlie', 'A', 3.7);

-- 5. Read the data
SELECT * FROM students;

-- 6. Filter results
SELECT name, gpa FROM students WHERE grade = 'A';

-- Output:
-- name    | gpa
-- --------+-----
-- Alice   | 3.90
-- Charlie | 3.70
\`\`\`

---
> 💡 **Tip:** Use DBeaver if you want one GUI tool that works with every database — it's free and excellent.`,
          resources: [
            { label: "Install MySQL - Official Docs", url: "https://dev.mysql.com/doc/refman/8.0/en/installing.html", type: "article" },
            { label: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", type: "article" },
            { label: "SQL Practice Online", url: "https://www.db-fiddle.com/", type: "practice" },
          ],
          quiz: [
            { q: "Which command switches to a database in MySQL?", options: ["SELECT DATABASE", "CONNECT TO", "USE", "OPEN"], answer: 2, explanation: "In MySQL, you use `USE database_name;` to switch to a database. PostgreSQL uses `\\c database_name` in psql." },
            { q: "Which GUI tool works with ALL major databases?", options: ["MySQL Workbench", "pgAdmin", "DBeaver", "SQL Server Management Studio"], answer: 2, explanation: "DBeaver is a universal database tool that supports MySQL, PostgreSQL, Oracle, SQL Server, SQLite, and many others." },
          ],
        },
        {
          id: "sql_m1_t5",
          title: "SQL Statement Categories — DDL, DML, DCL, TCL, DQL",
          difficulty: "Easy",
          readTime: 7,
          content: `## SQL Statement Categories

SQL commands are organized into five main categories based on what they do:

### 1. DDL — Data Definition Language
*Defines or modifies the structure of database objects.*

| Command | Description |
|---------|-------------|
| \`CREATE\` | Create database, table, index, view |
| \`ALTER\` | Modify existing structure |
| \`DROP\` | Delete object permanently |
| \`TRUNCATE\` | Remove all rows, keep structure |
| \`RENAME\` | Rename a table or column |

\`\`\`sql
CREATE TABLE products (id INT PRIMARY KEY, name VARCHAR(100));
ALTER TABLE products ADD COLUMN price DECIMAL(10,2);
DROP TABLE products;
TRUNCATE TABLE products;
\`\`\`

### 2. DML — Data Manipulation Language
*Manages the data within tables.*

| Command | Description |
|---------|-------------|
| \`INSERT\` | Add new rows |
| \`UPDATE\` | Modify existing rows |
| \`DELETE\` | Remove specific rows |
| \`MERGE\` | Insert or update (UPSERT) |

\`\`\`sql
INSERT INTO products VALUES (1, 'Laptop', 999.99);
UPDATE products SET price = 899.99 WHERE id = 1;
DELETE FROM products WHERE id = 1;
\`\`\`

### 3. DQL — Data Query Language
*Retrieves data (some classify SELECT under DML).*

| Command | Description |
|---------|-------------|
| \`SELECT\` | Fetch data from tables |

\`\`\`sql
SELECT name, price FROM products WHERE price > 500;
\`\`\`

### 4. DCL — Data Control Language
*Manages permissions and access.*

| Command | Description |
|---------|-------------|
| \`GRANT\` | Give privileges to users |
| \`REVOKE\` | Remove privileges |

\`\`\`sql
GRANT SELECT, INSERT ON products TO 'app_user'@'localhost';
REVOKE INSERT ON products FROM 'app_user'@'localhost';
\`\`\`

### 5. TCL — Transaction Control Language
*Manages database transactions.*

| Command | Description |
|---------|-------------|
| \`BEGIN\` | Start a transaction |
| \`COMMIT\` | Save all changes permanently |
| \`ROLLBACK\` | Undo changes since BEGIN |
| \`SAVEPOINT\` | Create a checkpoint within a transaction |

\`\`\`sql
BEGIN;
  UPDATE accounts SET balance = balance - 500 WHERE id = 1;
  UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;  -- Both updates succeed together or fail together
\`\`\`

### Quick Reference Table

| Category | Commands | Auto-Commit? |
|----------|----------|-------------|
| DDL | CREATE, ALTER, DROP, TRUNCATE | Yes (implicit commit) |
| DML | INSERT, UPDATE, DELETE, MERGE | No (needs explicit COMMIT) |
| DQL | SELECT | N/A |
| DCL | GRANT, REVOKE | Yes |
| TCL | BEGIN, COMMIT, ROLLBACK, SAVEPOINT | Explicit |

---
> ⚠️ **Common Mistake:** DDL statements in MySQL auto-commit — you cannot ROLLBACK a DROP TABLE. Always test on a backup first!`,
          resources: [
            { label: "SQL Categories - GeeksforGeeks", url: "https://www.geeksforgeeks.org/sql-ddl-dql-dml-dcl-tcl-commands/", type: "article" },
          ],
          quiz: [
            { q: "Which category does the TRUNCATE command belong to?", options: ["DML", "DDL", "TCL", "DCL"], answer: 1, explanation: "TRUNCATE is a DDL command. It removes all rows and auto-commits — you cannot roll it back in most databases." },
            { q: "Which command is used to give a user permission to read from a table?", options: ["ALLOW", "PERMIT", "GRANT", "ASSIGN"], answer: 2, explanation: "GRANT is the DCL command for assigning privileges like SELECT, INSERT, DELETE to users." },
            { q: "What happens if you call ROLLBACK after a DDL statement in MySQL?", options: ["It undoes the DDL", "DDL is not affected — it already auto-committed", "It throws an error", "It creates a savepoint"], answer: 1, explanation: "MySQL DDL statements cause an implicit COMMIT, so a subsequent ROLLBACK has no effect on them." },
          ],
        },
      ],
    },

    // ─── MODULE 2 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m2",
      title: "Data Definition Language (DDL)",
      emoji: "🏗️",
      topics: [
        {
          id: "sql_m2_t1",
          title: "CREATE Statement — Databases and Tables",
          difficulty: "Easy",
          readTime: 10,
          content: `## CREATE Statement

The \`CREATE\` statement is the foundation of DDL — it builds new objects in your database.

### CREATE DATABASE

\`\`\`sql
-- MySQL
CREATE DATABASE company_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

-- PostgreSQL
CREATE DATABASE company_db
    ENCODING 'UTF8'
    LC_COLLATE = 'en_US.UTF-8';
\`\`\`

### CREATE TABLE — Full Syntax

\`\`\`sql
CREATE TABLE employees (
    -- Auto-incrementing primary key
    id            INT             NOT NULL AUTO_INCREMENT,  -- MySQL
    -- id SERIAL PRIMARY KEY,                              -- PostgreSQL shorthand
    
    -- Text columns
    first_name    VARCHAR(50)     NOT NULL,
    last_name     VARCHAR(50)     NOT NULL,
    email         VARCHAR(150)    NOT NULL,
    
    -- Numeric
    salary        DECIMAL(10, 2)  NOT NULL DEFAULT 0.00,
    department_id INT,
    
    -- Date / Boolean
    hire_date     DATE            NOT NULL DEFAULT (CURRENT_DATE),
    is_active     BOOLEAN         NOT NULL DEFAULT TRUE,
    
    -- Constraints
    PRIMARY KEY (id),
    UNIQUE      (email),
    FOREIGN KEY (department_id) REFERENCES departments(id)
                ON DELETE SET NULL
                ON UPDATE CASCADE,
    CHECK       (salary >= 0)
);
\`\`\`

### CREATE TABLE AS SELECT (CTAS)
Create a new table from a query result:
\`\`\`sql
-- Creates a snapshot table of high earners
CREATE TABLE high_earners AS
    SELECT id, first_name, last_name, salary
    FROM employees
    WHERE salary > 100000;
\`\`\`

### Temporary Tables
\`\`\`sql
CREATE TEMPORARY TABLE temp_results (
    product_id  INT,
    total_sales DECIMAL(12,2)
);
-- Automatically dropped when the session ends
\`\`\`

### Cheatsheet

| Syntax | Purpose |
|--------|---------|
| \`NOT NULL\` | Column must have a value |
| \`DEFAULT value\` | Use value if none provided |
| \`AUTO_INCREMENT\` / \`SERIAL\` | Auto-generate integers |
| \`PRIMARY KEY\` | Unique identifier |
| \`UNIQUE\` | No duplicate values |
| \`FOREIGN KEY\` | Reference another table |
| \`CHECK\` | Validate column values |

---
> 💡 Always define a PRIMARY KEY on every table. Choose \`BIGINT AUTO_INCREMENT\` for tables that may grow large.`,
          resources: [
            { label: "CREATE TABLE - MySQL Docs", url: "https://dev.mysql.com/doc/refman/8.0/en/create-table.html", type: "article" },
            { label: "DDL Tutorial - W3Schools", url: "https://www.w3schools.com/sql/sql_create_table.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the PostgreSQL equivalent of MySQL's AUTO_INCREMENT?", options: ["IDENTITY", "AUTONUM", "SERIAL", "SEQUENCE"], answer: 2, explanation: "PostgreSQL uses SERIAL (or BIGSERIAL for large tables) as shorthand for creating an auto-incrementing integer column." },
            { q: "CREATE TABLE AS SELECT copies which of the following?", options: ["Data and constraints", "Data only (no constraints/indexes)", "Constraints only", "Nothing — creates an empty table"], answer: 1, explanation: "CTAS copies the data and column types from the SELECT result, but does NOT copy indexes, constraints, or triggers." },
          ],
        },
        {
          id: "sql_m2_t2",
          title: "SQL Data Types",
          difficulty: "Easy",
          readTime: 9,
          content: `## SQL Data Types

Choosing the right data type is crucial for storage efficiency, performance, and data integrity.

### Numeric Types

| Type | Storage | Range | Use Case |
|------|---------|-------|----------|
| \`TINYINT\` | 1 byte | -128 to 127 (signed) | Flags, small counts |
| \`SMALLINT\` | 2 bytes | -32,768 to 32,767 | Age, small IDs |
| \`INT / INTEGER\` | 4 bytes | ±2.1 billion | General purpose IDs |
| \`BIGINT\` | 8 bytes | ±9.2 quintillion | Large IDs, timestamps |
| \`DECIMAL(p,s)` | Variable | Exact precision | Money, financials |
| \`FLOAT\` | 4 bytes | ~7 decimal digits | Scientific data |
| \`DOUBLE\` | 8 bytes | ~15 decimal digits | High-precision floats |

> ⚠️ **Never use FLOAT for money** — floating point rounding causes errors. Use \`DECIMAL(10,2)\` instead.

### String Types

| Type | Max Size | Use Case |
|------|----------|----------|
| \`CHAR(n)\` | 255 bytes | Fixed-length (country codes, gender) |
| \`VARCHAR(n)\` | 65,535 bytes | Variable-length text |
| \`TEXT\` | 65,535 chars | Long text (articles, descriptions) |
| \`MEDIUMTEXT\` | ~16 MB | Large documents |
| \`LONGTEXT\` | ~4 GB | Very large text |
| \`BLOB\` | 65,535 bytes | Binary data (images, files) |
| \`TINYTEXT\` | 255 chars | Short notes |

**CHAR vs VARCHAR:**
\`\`\`sql
-- CHAR always uses n bytes (padded with spaces)
country_code CHAR(2)      -- 'US' stored as 'US'
-- VARCHAR uses actual length + 1-2 bytes overhead
description  VARCHAR(500) -- 'hello' uses 5+1 = 6 bytes
\`\`\`

### Date and Time Types

| Type | Format | Storage | Example |
|------|--------|---------|---------|
| \`DATE\` | YYYY-MM-DD | 3 bytes | 2024-03-15 |
| \`TIME\` | HH:MM:SS | 3 bytes | 14:30:00 |
| \`DATETIME\` | YYYY-MM-DD HH:MM:SS | 8 bytes | 2024-03-15 14:30:00 |
| \`TIMESTAMP\` | YYYY-MM-DD HH:MM:SS | 4 bytes | Stored as UTC, auto-updates |
| \`YEAR\` | YYYY | 1 byte | 2024 |

**DATETIME vs TIMESTAMP:**
- \`DATETIME\` stores exact value as-is (timezone-naive)
- \`TIMESTAMP\` stores UTC, converts to session timezone on retrieval; max value is 2038-01-19

### Boolean and NULL

\`\`\`sql
-- MySQL: BOOLEAN is alias for TINYINT(1)
is_active BOOLEAN DEFAULT TRUE;  -- stores 1 or 0

-- PostgreSQL: native BOOLEAN type
is_active BOOLEAN DEFAULT true;  -- stores true or false

-- NULL: absence of a value
SELECT * FROM users WHERE phone IS NULL;      -- correct
SELECT * FROM users WHERE phone = NULL;       -- wrong! always false
\`\`\`

### JSON Type (MySQL 5.7+, PostgreSQL 9.2+)

\`\`\`sql
CREATE TABLE products (
    id         INT PRIMARY KEY,
    name       VARCHAR(100),
    attributes JSON  -- store flexible key-value data
);

INSERT INTO products VALUES (1, 'Laptop', '{"ram": 16, "storage": 512, "color": "silver"}');

-- Query JSON in MySQL
SELECT attributes->>'$.ram' AS ram_gb FROM products;

-- Query JSONB in PostgreSQL
SELECT attributes->>'ram' AS ram_gb FROM products;
\`\`\`

---
> 💡 **Rule of Thumb:** Use VARCHAR(255) for most text, DECIMAL(10,2) for money, BIGINT for IDs in large tables, and TIMESTAMP for audit columns.`,
          resources: [
            { label: "MySQL Data Types", url: "https://dev.mysql.com/doc/refman/8.0/en/data-types.html", type: "article" },
            { label: "PostgreSQL Data Types", url: "https://www.postgresql.org/docs/current/datatype.html", type: "article" },
          ],
          quiz: [
            { q: "Which data type should you use to store monetary values?", options: ["FLOAT", "DOUBLE", "DECIMAL(10,2)", "INT"], answer: 2, explanation: "DECIMAL is an exact numeric type, avoiding floating-point rounding errors. Always use DECIMAL for money." },
            { q: "What is the maximum date value a TIMESTAMP can store in MySQL?", options: ["9999-12-31", "2038-01-19 03:14:07", "2099-12-31", "Unlimited"], answer: 1, explanation: "MySQL TIMESTAMP is stored as a 32-bit signed integer (Unix time), so it overflows after 2038-01-19 (Year 2038 problem)." },
          ],
        },
        {
          id: "sql_m2_t3",
          title: "Constraints in SQL",
          difficulty: "Medium",
          readTime: 10,
          content: `## Constraints in SQL

Constraints enforce rules on data at the database level — not just in application code.

### Types of Constraints

#### NOT NULL
\`\`\`sql
CREATE TABLE users (
    email VARCHAR(150) NOT NULL,  -- must have a value
    phone VARCHAR(20)             -- can be NULL (optional)
);
\`\`\`

#### UNIQUE
\`\`\`sql
-- Single column unique
email VARCHAR(150) UNIQUE,

-- Multi-column unique (combination must be unique)
CONSTRAINT uq_user_course UNIQUE (user_id, course_id)
\`\`\`

#### PRIMARY KEY
\`\`\`sql
-- Inline
id INT PRIMARY KEY AUTO_INCREMENT,

-- Table-level (for composite PK)
PRIMARY KEY (order_id, product_id)
\`\`\`

#### FOREIGN KEY with Referential Actions
\`\`\`sql
CREATE TABLE orders (
    id          INT PRIMARY KEY,
    customer_id INT NOT NULL,
    
    FOREIGN KEY (customer_id) REFERENCES customers(id)
        ON DELETE CASCADE    -- delete orders when customer deleted
        ON UPDATE CASCADE    -- update FK when PK changes
);
\`\`\`

**Referential Actions:**
| Action | ON DELETE | ON UPDATE |
|--------|-----------|-----------|
| \`CASCADE\` | Delete child rows | Update FK to new PK value |
| \`SET NULL\` | Set FK to NULL | Set FK to NULL |
| \`SET DEFAULT\` | Set FK to default | Set FK to default |
| \`RESTRICT\` | Prevent parent delete if children exist | Prevent PK update |
| \`NO ACTION\` | Same as RESTRICT (checked later) | Same |

#### CHECK
\`\`\`sql
CREATE TABLE products (
    price    DECIMAL(10,2) CHECK (price >= 0),
    discount DECIMAL(5,2)  CHECK (discount BETWEEN 0 AND 100),
    status   VARCHAR(20)   CHECK (status IN ('active', 'inactive', 'pending'))
);
\`\`\`

#### DEFAULT
\`\`\`sql
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
is_active  BOOLEAN   DEFAULT TRUE,
country    CHAR(2)   DEFAULT 'IN'
\`\`\`

#### Composite Primary Key
\`\`\`sql
CREATE TABLE order_items (
    order_id   INT NOT NULL,
    product_id INT NOT NULL,
    quantity   INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    
    PRIMARY KEY (order_id, product_id),  -- composite PK
    FOREIGN KEY (order_id)   REFERENCES orders(id)   ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);
\`\`\`

### Adding Constraints to Existing Tables (ALTER TABLE)
\`\`\`sql
-- Add NOT NULL
ALTER TABLE employees MODIFY salary DECIMAL(10,2) NOT NULL;

-- Add UNIQUE
ALTER TABLE employees ADD CONSTRAINT uq_email UNIQUE (email);

-- Add FK
ALTER TABLE employees
    ADD CONSTRAINT fk_dept
    FOREIGN KEY (department_id) REFERENCES departments(id);

-- Drop constraint
ALTER TABLE employees DROP CONSTRAINT uq_email;
ALTER TABLE employees DROP FOREIGN KEY fk_dept;
\`\`\`

---
> ⚠️ **Interview Question:** Difference between NULL and '' (empty string)? NULL means unknown/absent. Empty string is a known value — an empty string. \`IS NULL\` checks for NULL, \`= ''\` checks for empty string.`,
          resources: [
            { label: "SQL Constraints - W3Schools", url: "https://www.w3schools.com/sql/sql_constraints.asp", type: "article" },
          ],
          quiz: [
            { q: "What does ON DELETE CASCADE do?", options: ["Deletes the parent when child is deleted", "Deletes child rows when the parent is deleted", "Prevents deletion of parent if children exist", "Sets child FK to NULL when parent deleted"], answer: 1, explanation: "ON DELETE CASCADE automatically deletes child rows when their referenced parent row is deleted." },
            { q: "Can a table have more than one UNIQUE constraint?", options: ["No, only one like PRIMARY KEY", "Yes, multiple UNIQUE constraints are allowed", "Only two", "Only on nullable columns"], answer: 1, explanation: "A table can have multiple UNIQUE constraints on different columns or combinations. Only one PRIMARY KEY is allowed." },
          ],
        },
        {
          id: "sql_m2_t4",
          title: "ALTER Statement",
          difficulty: "Easy",
          readTime: 7,
          content: `## ALTER Statement

\`ALTER TABLE\` modifies the structure of an existing table without losing data.

### Common ALTER Operations

#### ADD COLUMN
\`\`\`sql
ALTER TABLE employees
    ADD COLUMN phone       VARCHAR(20),
    ADD COLUMN birth_date  DATE,
    ADD COLUMN is_manager  BOOLEAN DEFAULT FALSE;
\`\`\`

#### DROP COLUMN
\`\`\`sql
ALTER TABLE employees DROP COLUMN phone;
\`\`\`

#### MODIFY / ALTER COLUMN (change type or constraints)
\`\`\`sql
-- MySQL: MODIFY
ALTER TABLE employees
    MODIFY COLUMN salary DECIMAL(12, 2) NOT NULL;

-- PostgreSQL: ALTER COLUMN
ALTER TABLE employees
    ALTER COLUMN salary TYPE DECIMAL(12, 2),
    ALTER COLUMN salary SET NOT NULL;
\`\`\`

#### RENAME COLUMN
\`\`\`sql
-- MySQL 8.0+
ALTER TABLE employees RENAME COLUMN emp_name TO full_name;

-- PostgreSQL
ALTER TABLE employees RENAME COLUMN emp_name TO full_name;
\`\`\`

#### RENAME TABLE
\`\`\`sql
-- MySQL
ALTER TABLE employees RENAME TO staff;
-- or
RENAME TABLE employees TO staff;

-- PostgreSQL
ALTER TABLE employees RENAME TO staff;
\`\`\`

#### ADD / DROP PRIMARY KEY
\`\`\`sql
ALTER TABLE orders ADD PRIMARY KEY (id);
ALTER TABLE orders DROP PRIMARY KEY;
\`\`\`

#### ADD / DROP INDEX
\`\`\`sql
ALTER TABLE employees ADD INDEX idx_dept (department_id);
ALTER TABLE employees DROP INDEX idx_dept;
\`\`\`

### ALTER vs CREATE TABLE AS SELECT
- ALTER preserves data and constraints
- CTAS creates a new table with data (no constraints)

---
> ⚠️ **Production Warning:** ALTER TABLE on large tables locks the table and can take hours. Use tools like pt-online-schema-change (Percona) or pg_repack for zero-downtime schema changes in production.`,
          resources: [
            { label: "ALTER TABLE - MySQL Docs", url: "https://dev.mysql.com/doc/refman/8.0/en/alter-table.html", type: "article" },
          ],
          quiz: [
            { q: "Which SQL command renames a table in MySQL?", options: ["ALTER TABLE ... CHANGE TO", "RENAME TABLE ... TO", "UPDATE TABLE ... SET NAME", "MODIFY TABLE ... NAME"], answer: 1, explanation: "MySQL uses `RENAME TABLE old_name TO new_name;` or `ALTER TABLE old_name RENAME TO new_name;`." },
          ],
        },
        {
          id: "sql_m2_t5",
          title: "DROP, TRUNCATE, and RENAME",
          difficulty: "Easy",
          readTime: 6,
          content: `## DROP, TRUNCATE, and RENAME

### DROP TABLE
Permanently removes the table and all its data.
\`\`\`sql
DROP TABLE employees;
DROP TABLE IF EXISTS temp_data;  -- no error if table doesn't exist

-- DROP DATABASE
DROP DATABASE company_db;
DROP DATABASE IF EXISTS company_db;
\`\`\`

### TRUNCATE TABLE
Removes all rows but keeps the table structure.
\`\`\`sql
TRUNCATE TABLE audit_logs;
-- Fast: deallocates data pages, doesn't log individual rows
-- Cannot be rolled back in MySQL (DDL auto-commit)
-- Can be rolled back in PostgreSQL (inside a transaction)
\`\`\`

### DELETE vs TRUNCATE vs DROP

| Feature | DELETE | TRUNCATE | DROP |
|---------|--------|----------|------|
| Removes rows | Yes (with WHERE) | All rows | All rows + table |
| Removes structure | No | No | Yes |
| WHERE clause | Yes | No | No |
| Rollback possible | Yes | MySQL: No / PG: Yes | No |
| Triggers fired | Yes | No | No |
| Resets AUTO_INCREMENT | No | Yes | N/A |
| Speed | Slower (logs each row) | Faster | Fastest |

### When to Use Each

\`\`\`sql
-- DELETE: remove specific rows (with or without WHERE)
DELETE FROM logs WHERE created_at < '2023-01-01';

-- TRUNCATE: clear entire table quickly (e.g., reset staging table)
TRUNCATE TABLE staging_imports;

-- DROP: remove table permanently (e.g., cleanup after migration)
DROP TABLE old_schema_backup;
\`\`\`

### RENAME
\`\`\`sql
-- MySQL
RENAME TABLE products TO items;
RENAME TABLE products TO items, users TO members;  -- batch rename

-- PostgreSQL
ALTER TABLE products RENAME TO items;
\`\`\`

---
> ⚠️ **Critical:** TRUNCATE on a table with FK constraints will fail unless you disable FK checks first (or CASCADE). Use with caution in production.`,
          resources: [
            { label: "DELETE vs TRUNCATE vs DROP", url: "https://www.geeksforgeeks.org/difference-between-delete-drop-and-truncate/", type: "article" },
          ],
          quiz: [
            { q: "Which statement resets AUTO_INCREMENT to 1?", options: ["DELETE FROM table", "TRUNCATE TABLE table", "DROP TABLE table", "ALTER TABLE table"], answer: 1, explanation: "TRUNCATE resets the AUTO_INCREMENT counter back to 1 (the initial value), while DELETE does not." },
            { q: "Why is TRUNCATE faster than DELETE for removing all rows?", options: ["TRUNCATE uses indexes", "TRUNCATE deallocates data pages without logging individual rows", "TRUNCATE bypasses the storage engine", "TRUNCATE uses parallel threads"], answer: 1, explanation: "TRUNCATE deallocates entire data pages at once and only logs the page deallocation, making it much faster than row-by-row DELETE logging." },
          ],
        },
        {
          id: "sql_m2_t6",
          title: "Comments in SQL",
          difficulty: "Easy",
          readTime: 4,
          content: `## Comments in SQL

Comments make SQL code readable and maintainable.

### Single-Line Comments
\`\`\`sql
-- This is a single-line comment (standard SQL)
SELECT id, name FROM employees; -- returns all employees

# This is also a single-line comment (MySQL only)
SELECT * FROM products; # MySQL extension
\`\`\`

### Multi-Line Comments
\`\`\`sql
/*
  Author: Alice
  Date: 2024-03-15
  Purpose: Get all active premium customers
  for the monthly billing report
*/
SELECT 
    c.id,
    c.email,
    s.plan,
    s.amount
FROM customers c
JOIN subscriptions s ON c.id = s.customer_id
WHERE s.status = 'active'
  AND s.plan = 'premium';
\`\`\`

### COMMENT ON (PostgreSQL)
\`\`\`sql
-- Document tables and columns in the schema
COMMENT ON TABLE employees IS 'Stores all employee records';
COMMENT ON COLUMN employees.salary IS 'Monthly salary in USD';

-- View comments
SELECT obj_description('employees'::regclass);
\`\`\`

### MySQL Table COMMENT
\`\`\`sql
CREATE TABLE orders (
    id   INT PRIMARY KEY,
    total DECIMAL(10,2)
) COMMENT = 'Customer purchase orders';

-- View with SHOW CREATE TABLE orders;
\`\`\`

---
> 💡 Best Practice: Always comment complex queries, non-obvious business logic, and stored procedures. Future you (and your teammates) will thank you.`,
          resources: [],
          quiz: [
            { q: "Which comment style is MySQL-specific (not standard SQL)?", options: ["-- comment", "/* comment */", "# comment", "// comment"], answer: 2, explanation: "The # single-line comment is a MySQL extension. -- and /* */ are standard SQL comments supported by all databases." },
          ],
        },
      ],
    },

    // ─── MODULE 3 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m3",
      title: "Data Manipulation Language (DML)",
      emoji: "✏️",
      topics: [
        {
          id: "sql_m3_t1",
          title: "INSERT Statement",
          difficulty: "Easy",
          readTime: 8,
          content: `## INSERT Statement

### INSERT Single Row
\`\`\`sql
-- Explicit column list (recommended)
INSERT INTO employees (first_name, last_name, email, salary, department_id)
VALUES ('Alice', 'Smith', 'alice@company.com', 85000, 2);

-- Implicit column order (fragile — breaks if columns change)
INSERT INTO employees
VALUES (NULL, 'Bob', 'Jones', 'bob@company.com', 75000, 1, '2024-01-15', TRUE);
\`\`\`

### INSERT Multiple Rows
\`\`\`sql
INSERT INTO products (name, price, category)
VALUES
    ('Laptop',   999.99,  'Electronics'),
    ('Mouse',     29.99,  'Accessories'),
    ('Keyboard',  79.99,  'Accessories'),
    ('Monitor',  399.99,  'Electronics');
-- One INSERT is faster than four separate statements
\`\`\`

### INSERT INTO ... SELECT
Copies data from another table or query:
\`\`\`sql
-- Copy active users to archive
INSERT INTO users_archive (id, name, email, created_at)
SELECT id, name, email, created_at
FROM users
WHERE is_active = FALSE
  AND created_at < '2022-01-01';

-- Create summary from raw data
INSERT INTO monthly_sales (month, year, total_revenue)
SELECT 
    MONTH(order_date),
    YEAR(order_date),
    SUM(amount)
FROM orders
WHERE status = 'completed'
GROUP BY YEAR(order_date), MONTH(order_date);
\`\`\`

### Handling NULL Values on INSERT
\`\`\`sql
-- Explicit NULL
INSERT INTO employees (name, phone) VALUES ('Alice', NULL);

-- Omit column (uses DEFAULT or NULL)
INSERT INTO employees (name) VALUES ('Alice');
-- phone will be NULL if no DEFAULT defined

-- DEFAULT keyword
INSERT INTO employees (name, is_active) VALUES ('Alice', DEFAULT);
-- Uses the column's defined DEFAULT value
\`\`\`

### INSERT IGNORE (MySQL — skip errors)
\`\`\`sql
-- Skip rows that violate UNIQUE constraint
INSERT IGNORE INTO users (id, email)
VALUES (1, 'existing@email.com');
-- Won't throw error, just skips duplicate
\`\`\`

---
> 💡 **Performance Tip:** Batch your inserts into groups of 500–1000 rows per statement. Single-row inserts in a loop are 10-100x slower.`,
          resources: [
            { label: "INSERT Statement - W3Schools", url: "https://www.w3schools.com/sql/sql_insert.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the advantage of INSERT INTO ... SELECT over INSERT VALUES?", options: ["It's always faster", "It can insert data directly from a query result without fetching to application", "It supports more data types", "It automatically handles duplicates"], answer: 1, explanation: "INSERT INTO ... SELECT runs entirely in the database, avoiding the round-trip of fetching data to the application and re-inserting it." },
          ],
        },
        {
          id: "sql_m3_t2",
          title: "SELECT Statement — Basics",
          difficulty: "Easy",
          readTime: 8,
          content: `## SELECT Statement Basics

SELECT is the most fundamental SQL command — it retrieves data from one or more tables.

### Basic SELECT Syntax
\`\`\`sql
SELECT column1, column2, ...
FROM table_name
WHERE condition
ORDER BY column [ASC|DESC]
LIMIT n;
\`\`\`

### SELECT * vs SELECT specific columns
\`\`\`sql
-- SELECT * (avoid in production — retrieves all columns)
SELECT * FROM employees;

-- Specific columns (preferred — explicit and faster)
SELECT first_name, last_name, salary FROM employees;
\`\`\`

### Column Aliases with AS
\`\`\`sql
SELECT 
    first_name AS "First Name",
    last_name  AS "Last Name",
    salary * 12 AS annual_salary,
    CONCAT(first_name, ' ', last_name) AS full_name
FROM employees;
\`\`\`

### DISTINCT — Removing Duplicates
\`\`\`sql
-- Unique departments
SELECT DISTINCT department_id FROM employees;

-- Unique combinations
SELECT DISTINCT department_id, job_title FROM employees;

-- COUNT DISTINCT
SELECT COUNT(DISTINCT department_id) AS dept_count FROM employees;
\`\`\`

### Calculated Columns and Expressions
\`\`\`sql
SELECT
    product_name,
    price,
    quantity,
    price * quantity AS total_value,
    price * 0.9     AS discounted_price,
    ROUND(price * 1.18, 2) AS price_with_gst
FROM inventory;
\`\`\`

### Order of Clauses (SQL Processing Order)
\`\`\`
SQL Writing Order:        SQL Execution Order:
1. SELECT                 1. FROM
2. FROM                   2. JOIN
3. WHERE                  3. WHERE
4. GROUP BY               4. GROUP BY
5. HAVING                 5. HAVING
6. ORDER BY               6. SELECT
7. LIMIT                  7. DISTINCT
                          8. ORDER BY
                          9. LIMIT
\`\`\`

> 💡 **Why this matters:** You cannot use a SELECT alias in a WHERE clause because WHERE is processed before SELECT! Use HAVING or a subquery instead.

\`\`\`sql
-- WRONG: annual_salary alias not available in WHERE
SELECT salary * 12 AS annual_salary FROM employees WHERE annual_salary > 600000;

-- CORRECT option 1: repeat the expression
SELECT salary * 12 AS annual_salary FROM employees WHERE salary * 12 > 600000;

-- CORRECT option 2: subquery
SELECT * FROM (
    SELECT salary * 12 AS annual_salary FROM employees
) t WHERE t.annual_salary > 600000;
\`\`\``,
          resources: [
            { label: "SELECT Tutorial - SQLZoo", url: "https://sqlzoo.net/wiki/SELECT_basics", type: "practice" },
          ],
          quiz: [
            { q: "Why can't you use a SELECT alias in the WHERE clause?", options: ["SQL doesn't support aliases in WHERE", "WHERE is processed before SELECT in SQL execution order", "Aliases require double quotes", "WHERE only works with column names"], answer: 1, explanation: "SQL execution order processes FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. Since WHERE runs before SELECT, the alias doesn't exist yet." },
          ],
        },
        {
          id: "sql_m3_t3",
          title: "UPDATE Statement",
          difficulty: "Easy",
          readTime: 7,
          content: `## UPDATE Statement

### UPDATE Single Column
\`\`\`sql
UPDATE employees
SET salary = 90000
WHERE id = 5;
\`\`\`

### UPDATE Multiple Columns
\`\`\`sql
UPDATE employees
SET 
    salary       = 95000,
    department_id = 3,
    updated_at   = NOW()
WHERE id = 5;
\`\`\`

### UPDATE with Expression
\`\`\`sql
-- Give everyone a 10% raise
UPDATE employees
SET salary = salary * 1.10;

-- Increment a counter
UPDATE posts SET view_count = view_count + 1 WHERE id = 42;
\`\`\`

### UPDATE with WHERE — ALWAYS use WHERE!
\`\`\`sql
-- DANGEROUS: updates ALL rows
UPDATE employees SET salary = 0;  -- Don't do this accidentally!

-- SAFE: update only matching rows
UPDATE employees SET salary = 0 WHERE is_active = FALSE;
\`\`\`

### UPDATE with JOIN (MySQL)
\`\`\`sql
-- Update employee salary based on department budget
UPDATE employees e
JOIN departments d ON e.department_id = d.id
SET e.salary = e.salary * 1.15
WHERE d.name = 'Engineering';
\`\`\`

### UPDATE with JOIN (PostgreSQL)
\`\`\`sql
UPDATE employees e
SET salary = e.salary * 1.15
FROM departments d
WHERE e.department_id = d.id
  AND d.name = 'Engineering';
\`\`\`

### Safe UPDATE Practice
\`\`\`sql
-- 1. First SELECT to verify what you'll update
SELECT id, name, salary FROM employees WHERE department_id = 3;

-- 2. Then UPDATE with same WHERE
UPDATE employees SET salary = salary * 1.10 WHERE department_id = 3;

-- 3. Verify result
SELECT id, name, salary FROM employees WHERE department_id = 3;
\`\`\`

---
> ⚠️ **Production Safety:** Always run SELECT with the same WHERE clause before UPDATE/DELETE to verify the affected rows. Use a transaction so you can ROLLBACK if needed.`,
          resources: [
            { label: "UPDATE - W3Schools", url: "https://www.w3schools.com/sql/sql_update.asp", type: "article" },
          ],
          quiz: [
            { q: "What happens if you run UPDATE without a WHERE clause?", options: ["SQL throws an error", "Only the first row is updated", "All rows in the table are updated", "Nothing happens"], answer: 2, explanation: "Without WHERE, UPDATE modifies ALL rows in the table — a common and dangerous mistake. Always verify with SELECT first." },
          ],
        },
        {
          id: "sql_m3_t4",
          title: "DELETE Statement and Soft Delete",
          difficulty: "Medium",
          readTime: 7,
          content: `## DELETE Statement

### DELETE with WHERE
\`\`\`sql
-- Delete specific row
DELETE FROM employees WHERE id = 5;

-- Delete multiple rows
DELETE FROM logs WHERE created_at < DATE_SUB(NOW(), INTERVAL 90 DAY);

-- Delete with subquery
DELETE FROM orders
WHERE customer_id IN (
    SELECT id FROM customers WHERE is_banned = TRUE
);
\`\`\`

### DELETE All Rows (use TRUNCATE instead)
\`\`\`sql
DELETE FROM temp_staging;   -- slow, logs every row
TRUNCATE TABLE temp_staging; -- fast, preferred
\`\`\`

### Soft Delete Pattern
Instead of permanently deleting, mark rows as deleted. This is the industry standard for most production systems.

\`\`\`sql
-- Add soft-delete column
ALTER TABLE users ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL;

-- Soft delete instead of DELETE
UPDATE users SET deleted_at = NOW() WHERE id = 42;

-- Query only non-deleted records (add to all SELECT queries)
SELECT * FROM users WHERE deleted_at IS NULL;

-- Or use a view to hide deleted records
CREATE VIEW active_users AS
    SELECT * FROM users WHERE deleted_at IS NULL;

-- "Restore" a soft-deleted record
UPDATE users SET deleted_at = NULL WHERE id = 42;
\`\`\`

### Why Soft Delete?
| Reason | Explanation |
|--------|-------------|
| Audit trail | Know who deleted what and when |
| Undo support | Easy to restore accidentally deleted records |
| Referential integrity | FKs still work (no cascaded deletes) |
| Compliance | GDPR often requires audit history |

### Hard Delete (actual deletion)
\`\`\`sql
-- When you really need to permanently delete
DELETE FROM users WHERE id = 42 AND deleted_at IS NOT NULL;
\`\`\`

---
> 💡 **Real-World Tip:** Most large-scale applications (GitHub, Slack, etc.) use soft delete. Add a \`deleted_at TIMESTAMP\` column and always filter \`WHERE deleted_at IS NULL\` in your queries.`,
          resources: [
            { label: "Soft Delete Pattern", url: "https://www.geeksforgeeks.org/what-is-soft-delete-and-how-is-it-implemented/", type: "article" },
          ],
          quiz: [
            { q: "What is the main advantage of soft delete over hard delete?", options: ["Faster performance", "Less storage usage", "Records can be recovered and audit trail is preserved", "Simpler queries"], answer: 2, explanation: "Soft delete marks rows as deleted without removing them, enabling recovery, audit trails, and compliance with data regulations." },
          ],
        },
        {
          id: "sql_m3_t5",
          title: "MERGE Statement (UPSERT)",
          difficulty: "Medium",
          readTime: 8,
          content: `## MERGE Statement — UPSERT

UPSERT means: **Update** the row if it exists, **Insert** it if it doesn't. This is essential for data sync, ETL pipelines, and idempotent data loading.

### ON DUPLICATE KEY UPDATE (MySQL)
\`\`\`sql
-- If a row with the same PK/UNIQUE key exists → UPDATE, else → INSERT
INSERT INTO product_inventory (product_id, quantity, last_updated)
VALUES (101, 50, NOW())
ON DUPLICATE KEY UPDATE
    quantity     = quantity + VALUES(quantity),
    last_updated = VALUES(last_updated);

-- Upsert user session
INSERT INTO user_sessions (user_id, session_token, expires_at)
VALUES (42, 'abc123xyz', DATE_ADD(NOW(), INTERVAL 7 DAY))
ON DUPLICATE KEY UPDATE
    session_token = VALUES(session_token),
    expires_at    = VALUES(expires_at);
\`\`\`

### INSERT ON CONFLICT (PostgreSQL)
\`\`\`sql
-- DO UPDATE (upsert)
INSERT INTO product_inventory (product_id, quantity, last_updated)
VALUES (101, 50, NOW())
ON CONFLICT (product_id) DO UPDATE SET
    quantity     = product_inventory.quantity + EXCLUDED.quantity,
    last_updated = EXCLUDED.last_updated;

-- DO NOTHING (skip if conflict)
INSERT INTO tags (name)
VALUES ('javascript')
ON CONFLICT (name) DO NOTHING;
\`\`\`

### MERGE Statement (SQL Standard — SQL Server, Oracle, PostgreSQL 15+)
\`\`\`sql
MERGE INTO target_table AS t
USING source_table AS s
ON t.id = s.id
WHEN MATCHED THEN
    UPDATE SET
        t.name  = s.name,
        t.price = s.price
WHEN NOT MATCHED BY TARGET THEN
    INSERT (id, name, price)
    VALUES (s.id, s.name, s.price)
WHEN NOT MATCHED BY SOURCE THEN
    DELETE;  -- remove rows in target that don't exist in source
\`\`\`

### Use Cases for UPSERT
- **ETL pipelines** — sync staging data into production
- **Sessions** — create or refresh user sessions  
- **Leaderboards** — update score if higher, insert if new player
- **Analytics** — update daily aggregates

---
> 💡 **Key Difference:** MySQL uses \`ON DUPLICATE KEY UPDATE\`, PostgreSQL uses \`ON CONFLICT DO UPDATE\`. Both achieve the same result.`,
          resources: [
            { label: "INSERT ON CONFLICT - PostgreSQL Docs", url: "https://www.postgresql.org/docs/current/sql-insert.html", type: "article" },
          ],
          quiz: [
            { q: "In PostgreSQL ON CONFLICT, what does EXCLUDED refer to?", options: ["The existing row in the table", "The row that was proposed for insertion (new values)", "Rows excluded from the conflict check", "Deleted rows"], answer: 1, explanation: "EXCLUDED is a special table in PostgreSQL's ON CONFLICT clause that contains the row that was attempted for insertion (the new values you provided)." },
          ],
        },
      ],
    },

    // ─── MODULE 4 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m4",
      title: "Querying Data — SELECT in Depth",
      emoji: "🔍",
      topics: [
        {
          id: "sql_m4_t1",
          title: "WHERE Clause and Filtering",
          difficulty: "Easy",
          readTime: 10,
          content: `## WHERE Clause and Filtering

The WHERE clause filters rows before aggregation. Only rows matching the condition are returned.

### Comparison Operators
\`\`\`sql
SELECT * FROM products WHERE price = 999.99;     -- equal
SELECT * FROM products WHERE price != 999.99;    -- not equal (also <>)
SELECT * FROM products WHERE price > 500;        -- greater than
SELECT * FROM products WHERE price >= 500;       -- greater than or equal
SELECT * FROM products WHERE price < 100;        -- less than
SELECT * FROM products WHERE stock = 0;          -- out of stock
\`\`\`

### Logical Operators (AND, OR, NOT)
\`\`\`sql
-- AND: both conditions must be true
SELECT * FROM employees
WHERE department_id = 2 AND salary > 80000;

-- OR: at least one must be true
SELECT * FROM products
WHERE category = 'Electronics' OR category = 'Accessories';

-- NOT: negate the condition
SELECT * FROM employees WHERE NOT is_active;
SELECT * FROM orders WHERE NOT status = 'cancelled';

-- Combining (use parentheses for clarity!)
SELECT * FROM employees
WHERE (department_id = 2 OR department_id = 3)
  AND salary > 70000
  AND is_active = TRUE;
\`\`\`

### BETWEEN ... AND
\`\`\`sql
-- Inclusive on both ends
SELECT * FROM products WHERE price BETWEEN 100 AND 500;
-- Same as: price >= 100 AND price <= 500

SELECT * FROM orders WHERE order_date BETWEEN '2024-01-01' AND '2024-12-31';
\`\`\`

### IN and NOT IN
\`\`\`sql
-- IN: match any value in the list
SELECT * FROM employees WHERE department_id IN (1, 3, 5);
-- Same as: department_id = 1 OR department_id = 3 OR department_id = 5

-- NOT IN: exclude values
SELECT * FROM orders WHERE status NOT IN ('cancelled', 'refunded');

-- IN with subquery
SELECT * FROM employees
WHERE department_id IN (SELECT id FROM departments WHERE location = 'Mumbai');
\`\`\`

### LIKE and ILIKE — Pattern Matching
\`\`\`sql
-- % matches zero or more characters
SELECT * FROM customers WHERE name LIKE 'A%';      -- starts with A
SELECT * FROM customers WHERE email LIKE '%@gmail.com'; -- Gmail users
SELECT * FROM products WHERE name LIKE '%phone%';  -- contains 'phone'

-- _ matches exactly one character
SELECT * FROM employees WHERE employee_code LIKE 'EMP___'; -- EMP + 3 chars

-- ILIKE = case-insensitive LIKE (PostgreSQL)
SELECT * FROM customers WHERE name ILIKE 'alice%';

-- Escape the wildcard characters
SELECT * FROM data WHERE note LIKE '100\%' ESCAPE '\\'; -- literal %
\`\`\`

### IS NULL and IS NOT NULL
\`\`\`sql
SELECT * FROM employees WHERE phone IS NULL;       -- no phone on record
SELECT * FROM orders   WHERE delivered_at IS NOT NULL; -- delivered orders

-- COMMON MISTAKE: = NULL never matches anything!
SELECT * FROM employees WHERE phone = NULL;  -- WRONG, returns 0 rows always
\`\`\`

---
> 💡 **Cheatsheet:**
> - \`BETWEEN\` is inclusive
> - \`IN ('a','b')\` = \`OR\` shorthand
> - \`LIKE '%x%'\` can't use index efficiently — use Full-Text Search for large tables
> - Always use \`IS NULL\` not \`= NULL\``,
          resources: [
            { label: "SQL WHERE - SQLZoo", url: "https://sqlzoo.net/wiki/SELECT_basics", type: "practice" },
          ],
          quiz: [
            { q: "Which statement correctly checks for NULL values?", options: ["WHERE col = NULL", "WHERE col == NULL", "WHERE col IS NULL", "WHERE ISNULL(col)"], answer: 2, explanation: "NULL is not a value — it's the absence of a value. NULL = NULL evaluates to UNKNOWN (not TRUE), so you must use IS NULL." },
            { q: "What does BETWEEN 10 AND 20 include?", options: ["10 < x < 20 (exclusive)", "10 <= x <= 20 (inclusive)", "10 < x <= 20", "10 <= x < 20"], answer: 1, explanation: "BETWEEN is fully inclusive — it includes both the lower and upper bound values." },
          ],
        },
        {
          id: "sql_m4_t2",
          title: "ORDER BY, LIMIT and OFFSET",
          difficulty: "Easy",
          readTime: 7,
          content: `## ORDER BY, LIMIT, and OFFSET

### ORDER BY — Sorting Results
\`\`\`sql
-- Ascending (default)
SELECT * FROM products ORDER BY price;
SELECT * FROM products ORDER BY price ASC;

-- Descending
SELECT * FROM products ORDER BY price DESC;

-- Multiple columns (primary sort, then secondary)
SELECT * FROM employees ORDER BY department_id ASC, salary DESC;

-- Sort by column position (fragile, avoid in production)
SELECT name, salary, department_id FROM employees ORDER BY 2 DESC;

-- Sort by expression
SELECT *, price * quantity AS total FROM order_items ORDER BY price * quantity DESC;

-- Sort by alias (works in ORDER BY only — evaluated after SELECT)
SELECT first_name, last_name, salary * 12 AS annual FROM employees
ORDER BY annual DESC;

-- Sort NULLs last (PostgreSQL)
SELECT * FROM employees ORDER BY phone ASC NULLS LAST;
\`\`\`

### LIMIT — Restrict Number of Rows
\`\`\`sql
-- Get top 10 products by price
SELECT * FROM products ORDER BY price DESC LIMIT 10;

-- Get any 5 employees (order undefined without ORDER BY)
SELECT * FROM employees LIMIT 5;
\`\`\`

### OFFSET — Skip Rows (Pagination)
\`\`\`sql
-- Page 1: rows 1-10
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 0;

-- Page 2: rows 11-20
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 10;

-- Page 3: rows 21-30
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 20;

-- Generic formula: OFFSET = (page_number - 1) * page_size
\`\`\`

### FETCH FIRST (SQL Standard)
\`\`\`sql
-- SQL:2008 standard (PostgreSQL, Oracle 12c+, SQL Server 2012+)
SELECT * FROM products
ORDER BY price DESC
FETCH FIRST 10 ROWS ONLY;

-- With OFFSET
SELECT * FROM products
ORDER BY price DESC
OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY;
\`\`\`

### Pagination Example
\`\`\`sql
-- Endpoint: GET /products?page=3&page_size=20
SET @page = 3;
SET @page_size = 20;

SELECT id, name, price
FROM products
ORDER BY name ASC
LIMIT @page_size OFFSET ((@page - 1) * @page_size);
-- LIMIT 20 OFFSET 40
\`\`\`

### Performance Warning
\`\`\`sql
-- SLOW for large offsets! DB still reads all rows before skipping
SELECT * FROM orders ORDER BY id LIMIT 20 OFFSET 1000000;

-- FAST: Keyset pagination (cursor-based)
SELECT * FROM orders WHERE id > :last_seen_id ORDER BY id LIMIT 20;
\`\`\`

---
> 💡 **Interview Tip:** For large tables, keyset/cursor-based pagination outperforms OFFSET pagination because it uses an index to seek directly to the start position.`,
          resources: [
            { label: "Pagination Techniques", url: "https://use-the-index-luke.com/no-offset", type: "article" },
          ],
          quiz: [
            { q: "For page 4 with 10 rows per page, what OFFSET value do you use?", options: ["30", "40", "35", "4"], answer: 0, explanation: "OFFSET = (page - 1) × page_size = (4-1) × 10 = 30. Rows 31-40 are on page 4." },
          ],
        },
        {
          id: "sql_m4_t3",
          title: "Aggregate Functions",
          difficulty: "Easy",
          readTime: 8,
          content: `## Aggregate Functions

Aggregate functions compute a single result from multiple rows.

### The Five Core Aggregates
\`\`\`sql
SELECT
    COUNT(*)              AS total_rows,      -- count all rows (including NULLs)
    COUNT(phone)          AS rows_with_phone, -- count non-NULL values only
    COUNT(DISTINCT dept)  AS unique_depts,    -- count distinct non-NULL values
    SUM(salary)           AS total_payroll,
    AVG(salary)           AS avg_salary,
    MIN(salary)           AS min_salary,
    MAX(salary)           AS max_salary
FROM employees;
\`\`\`

### COUNT(*) vs COUNT(column)
\`\`\`sql
-- employees table with 100 rows, 10 have phone = NULL

SELECT COUNT(*)     FROM employees;  -- 100 (counts all rows)
SELECT COUNT(phone) FROM employees;  -- 90  (skips NULLs)
\`\`\`

### NULL Handling in Aggregates
\`\`\`sql
-- All aggregates IGNORE NULL values (except COUNT(*))
SELECT AVG(commission) FROM employees;
-- If 5 out of 10 employees have NULL commission:
-- Only averages the 5 non-NULL values

-- To include NULLs as 0:
SELECT AVG(COALESCE(commission, 0)) FROM employees;
\`\`\`

### Aggregate with DISTINCT
\`\`\`sql
-- Sum of distinct salary values (unusual but valid)
SELECT SUM(DISTINCT salary) FROM employees;

-- Count unique customers who placed orders
SELECT COUNT(DISTINCT customer_id) AS unique_customers FROM orders;
\`\`\`

### Practical Examples
\`\`\`sql
-- Sales dashboard
SELECT
    COUNT(*)                  AS total_orders,
    COUNT(DISTINCT customer_id) AS unique_customers,
    SUM(amount)               AS total_revenue,
    AVG(amount)               AS avg_order_value,
    MIN(amount)               AS smallest_order,
    MAX(amount)               AS largest_order
FROM orders
WHERE status = 'completed'
  AND order_date >= '2024-01-01';

-- Employee stats per department
SELECT
    department_id,
    COUNT(*)    AS headcount,
    AVG(salary) AS avg_salary,
    MAX(salary) AS top_salary,
    MIN(salary) AS floor_salary
FROM employees
GROUP BY department_id;
\`\`\`

---
> 💡 **Key Rule:** Aggregate functions operate on a SET of values and return ONE value. They can only appear in SELECT and HAVING — not in WHERE.`,
          resources: [
            { label: "SQL Aggregates - Mode Analytics", url: "https://mode.com/sql-tutorial/sql-aggregate-functions/", type: "article" },
          ],
          quiz: [
            { q: "What does COUNT(column) return vs COUNT(*)?", options: ["COUNT(column) counts NULLs, COUNT(*) ignores them", "COUNT(column) ignores NULLs, COUNT(*) counts all rows", "They always return the same value", "COUNT(column) counts distinct values only"], answer: 1, explanation: "COUNT(column) counts only non-NULL values in that column. COUNT(*) counts all rows regardless of NULLs." },
          ],
        },
        {
          id: "sql_m4_t4",
          title: "GROUP BY and HAVING",
          difficulty: "Medium",
          readTime: 9,
          content: `## GROUP BY and HAVING

### GROUP BY — Grouping Rows
\`\`\`sql
-- Count employees per department
SELECT department_id, COUNT(*) AS headcount
FROM employees
GROUP BY department_id;

-- Multiple grouping columns
SELECT department_id, job_title, COUNT(*) AS count, AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id, job_title;
ORDER BY department_id, avg_salary DESC;
\`\`\`

### The GROUP BY Rule
> **Every column in SELECT must either be:**
> 1. In the GROUP BY clause, OR
> 2. Inside an aggregate function

\`\`\`sql
-- WRONG: 'name' is neither grouped nor aggregated
SELECT department_id, name, COUNT(*) FROM employees GROUP BY department_id;

-- CORRECT
SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id;
\`\`\`

### HAVING — Filter Groups (not rows)
\`\`\`sql
-- WHERE filters rows BEFORE grouping
-- HAVING filters groups AFTER aggregation

-- Departments with more than 5 employees
SELECT department_id, COUNT(*) AS headcount
FROM employees
WHERE is_active = TRUE          -- filters individual employees first
GROUP BY department_id
HAVING COUNT(*) > 5             -- then filters the groups
ORDER BY headcount DESC;

-- Departments where average salary exceeds 80000
SELECT department_id, AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id
HAVING AVG(salary) > 80000;
\`\`\`

### ROLLUP — Subtotals and Grand Total
\`\`\`sql
-- Sales by year, then month, then grand total
SELECT
    YEAR(order_date)  AS year,
    MONTH(order_date) AS month,
    SUM(amount)       AS revenue
FROM orders
GROUP BY ROLLUP(YEAR(order_date), MONTH(order_date));

-- Output includes:
-- Row per (year, month)
-- Subtotal row per year  (month = NULL)
-- Grand total row        (year = NULL, month = NULL)
\`\`\`

### GROUPING SETS — Custom Grouping
\`\`\`sql
-- Equivalent to UNION of multiple GROUP BYs
SELECT department_id, job_title, COUNT(*)
FROM employees
GROUP BY GROUPING SETS (
    (department_id, job_title),  -- by dept + job
    (department_id),              -- by dept only
    ()                            -- grand total
);
\`\`\`

---
> 💡 **Key Difference:** WHERE operates on ROWS before grouping. HAVING operates on GROUPS after aggregation. Use WHERE first to reduce rows, then HAVING to filter groups.`,
          resources: [
            { label: "GROUP BY and HAVING - Mode", url: "https://mode.com/sql-tutorial/sql-group-by/", type: "article" },
          ],
          quiz: [
            { q: "What is the difference between WHERE and HAVING?", options: ["WHERE filters after grouping, HAVING filters before", "WHERE filters rows before grouping, HAVING filters groups after", "They are interchangeable", "WHERE only works with aggregates"], answer: 1, explanation: "WHERE filters individual rows before GROUP BY runs. HAVING filters the resulting groups after GROUP BY and aggregation." },
            { q: "Which HAVING clause finds groups with average salary > 60000?", options: ["WHERE AVG(salary) > 60000", "HAVING salary > 60000", "HAVING AVG(salary) > 60000", "GROUP BY HAVING 60000"], answer: 2, explanation: "HAVING AVG(salary) > 60000 correctly filters groups (after aggregation) where the average salary exceeds 60,000." },
          ],
        },
        {
          id: "sql_m4_t5",
          title: "CASE Expression",
          difficulty: "Medium",
          readTime: 8,
          content: `## CASE Expression

CASE is SQL's conditional logic — works like if/else in programming.

### Simple CASE
\`\`\`sql
SELECT
    name,
    status,
    CASE status
        WHEN 'A' THEN 'Active'
        WHEN 'I' THEN 'Inactive'
        WHEN 'P' THEN 'Pending'
        ELSE 'Unknown'
    END AS status_label
FROM employees;
\`\`\`

### Searched CASE
\`\`\`sql
SELECT
    name,
    salary,
    CASE
        WHEN salary >= 150000 THEN 'Executive'
        WHEN salary >= 100000 THEN 'Senior'
        WHEN salary >= 60000  THEN 'Mid-Level'
        WHEN salary >= 30000  THEN 'Junior'
        ELSE 'Entry Level'
    END AS salary_band
FROM employees;
\`\`\`

### CASE in GROUP BY and ORDER BY
\`\`\`sql
-- Group by a derived category
SELECT
    CASE
        WHEN price < 50   THEN 'Budget'
        WHEN price < 200  THEN 'Mid-Range'
        ELSE 'Premium'
    END AS price_tier,
    COUNT(*) AS product_count,
    AVG(price) AS avg_price
FROM products
GROUP BY
    CASE
        WHEN price < 50   THEN 'Budget'
        WHEN price < 200  THEN 'Mid-Range'
        ELSE 'Premium'
    END;

-- Custom sort order
SELECT * FROM tickets
ORDER BY
    CASE priority
        WHEN 'Critical' THEN 1
        WHEN 'High'     THEN 2
        WHEN 'Medium'   THEN 3
        WHEN 'Low'      THEN 4
        ELSE 5
    END;
\`\`\`

### CASE as PIVOT (Conditional Aggregation)
\`\`\`sql
-- Pivot: count orders by status as separate columns
SELECT
    customer_id,
    COUNT(CASE WHEN status = 'pending'   THEN 1 END) AS pending_orders,
    COUNT(CASE WHEN status = 'shipped'   THEN 1 END) AS shipped_orders,
    COUNT(CASE WHEN status = 'delivered' THEN 1 END) AS delivered_orders,
    COUNT(CASE WHEN status = 'cancelled' THEN 1 END) AS cancelled_orders,
    SUM(CASE WHEN status = 'delivered' THEN amount ELSE 0 END) AS total_delivered_amount
FROM orders
GROUP BY customer_id;
\`\`\`

---
> 💡 **Power Tip:** CASE inside aggregate functions (like SUM(CASE WHEN ... THEN value ELSE 0 END)) is the standard way to do conditional aggregation and pivoting in SQL without a PIVOT operator.`,
          resources: [
            { label: "CASE Expression - W3Schools", url: "https://www.w3schools.com/sql/sql_case.asp", type: "article" },
          ],
          quiz: [
            { q: "What does CASE return if no WHEN matches and no ELSE is defined?", options: ["0", "Empty string", "NULL", "It throws an error"], answer: 2, explanation: "If no WHEN clause matches and no ELSE is specified, the CASE expression returns NULL." },
          ],
        },
      ],
    },

    // ─── MODULE 5 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m5",
      title: "Joins and Relationships",
      emoji: "🔗",
      topics: [
        {
          id: "sql_m5_t1",
          title: "Introduction to Joins",
          difficulty: "Easy",
          readTime: 6,
          content: `## Introduction to Joins

Joins combine rows from two or more tables based on a related column.

### Why Joins?
In a normalized database, data is split across many tables. Joins bring it back together for querying.

\`\`\`
customers table          orders table
┌────┬────────┐          ┌────┬─────────────┬────────┐
│ id │ name   │          │ id │ customer_id │ amount │
├────┼────────┤          ├────┼─────────────┼────────┤
│  1 │ Alice  │          │ 1  │      1      │  500   │
│  2 │ Bob    │          │ 2  │      1      │  200   │
│  3 │ Carol  │          │ 3  │      2      │  750   │
└────┴────────┘          └────┴─────────────┴────────┘

After INNER JOIN on customer_id:
┌────────┬────────┬────────┐
│ name   │ ord_id │ amount │
├────────┼────────┼────────┤
│ Alice  │   1    │  500   │
│ Alice  │   2    │  200   │
│ Bob    │   3    │  750   │
└────────┴────────┴────────┘
(Carol has no orders — excluded from INNER JOIN)
\`\`\`

### Join Syntax Styles
\`\`\`sql
-- Modern explicit JOIN syntax (preferred)
SELECT c.name, o.amount
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id;

-- Old implicit comma syntax (avoid — harder to read)
SELECT c.name, o.amount
FROM customers c, orders o
WHERE c.id = o.customer_id;
\`\`\`

### Join Types Overview
| Join | Returns |
|------|---------|
| INNER JOIN | Only matching rows in both tables |
| LEFT JOIN | All left rows + matching right (NULL if no match) |
| RIGHT JOIN | All right rows + matching left (NULL if no match) |
| FULL OUTER JOIN | All rows from both tables |
| CROSS JOIN | Every combination (cartesian product) |
| SELF JOIN | Table joined with itself |`,
          resources: [
            { label: "SQL Joins Visual Guide", url: "https://www.codeproject.com/Articles/33052/Visual-Representation-of-SQL-Joins", type: "article" },
          ],
          quiz: [
            { q: "Which join type returns ONLY rows that have matches in BOTH tables?", options: ["LEFT JOIN", "INNER JOIN", "FULL OUTER JOIN", "CROSS JOIN"], answer: 1, explanation: "INNER JOIN returns only the rows where the join condition is true in both tables. Unmatched rows from either side are excluded." },
          ],
        },
        {
          id: "sql_m5_t2",
          title: "INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN",
          difficulty: "Medium",
          readTime: 12,
          content: `## Join Types in Depth

### INNER JOIN — Only Matching Rows
\`\`\`sql
-- Get all orders with customer names (only orders that have a valid customer)
SELECT
    c.id    AS customer_id,
    c.name  AS customer_name,
    o.id    AS order_id,
    o.amount,
    o.status
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id;
\`\`\`

### LEFT JOIN (LEFT OUTER JOIN) — All Left Rows
\`\`\`sql
-- All customers, with their orders (NULL if no order placed)
SELECT
    c.id,
    c.name,
    COUNT(o.id)   AS order_count,
    SUM(o.amount) AS total_spent
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name;

-- Find customers with NO orders (anti-join pattern)
SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.id IS NULL;  -- key: filter where right side is NULL
\`\`\`

### RIGHT JOIN (RIGHT OUTER JOIN) — All Right Rows
\`\`\`sql
-- All orders, even if customer record is missing
SELECT o.id, o.amount, c.name
FROM customers c
RIGHT JOIN orders o ON c.id = o.customer_id;
-- Prefer LEFT JOIN with tables swapped — more readable
\`\`\`

### FULL OUTER JOIN — All Rows from Both Tables
\`\`\`sql
-- PostgreSQL / SQL Server (native support)
SELECT c.name, o.amount
FROM customers c
FULL OUTER JOIN orders o ON c.id = o.customer_id;

-- MySQL workaround (no native FULL OUTER JOIN)
SELECT c.name, o.amount FROM customers c LEFT  JOIN orders o ON c.id = o.customer_id
UNION
SELECT c.name, o.amount FROM customers c RIGHT JOIN orders o ON c.id = o.customer_id;
\`\`\`

### Joining Multiple Tables
\`\`\`sql
-- Orders with customer name, product name, and category
SELECT
    c.name     AS customer,
    o.id       AS order_id,
    p.name     AS product,
    cat.name   AS category,
    oi.quantity,
    oi.unit_price
FROM orders o
JOIN customers  c   ON o.customer_id   = c.id
JOIN order_items oi ON o.id            = oi.order_id
JOIN products   p   ON oi.product_id   = p.id
JOIN categories cat ON p.category_id   = cat.id
WHERE o.status = 'delivered'
  AND o.order_date >= '2024-01-01'
ORDER BY o.id;
\`\`\`

### Join with Aggregation
\`\`\`sql
-- Top 10 customers by total spend
SELECT
    c.id,
    c.name,
    COUNT(o.id)   AS orders,
    SUM(o.amount) AS total_spent
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.status = 'completed'
GROUP BY c.id, c.name
ORDER BY total_spent DESC
LIMIT 10;
\`\`\`

---
> 💡 **Anti-Join Pattern:** \`LEFT JOIN ... WHERE right_table.id IS NULL\` is the standard way to find rows in table A that have NO match in table B.`,
          resources: [
            { label: "SQL Joins Practice - SQLZoo", url: "https://sqlzoo.net/wiki/The_JOIN_operation", type: "practice" },
          ],
          quiz: [
            { q: "How do you find customers with NO orders using JOINs?", options: ["INNER JOIN and filter", "LEFT JOIN with WHERE orders.id IS NULL", "RIGHT JOIN with WHERE customers.id IS NULL", "CROSS JOIN with NOT IN"], answer: 1, explanation: "LEFT JOIN returns all customers. For customers with no orders, the order columns will be NULL. Filtering WHERE orders.id IS NULL gives only those with no matching orders." },
          ],
        },
        {
          id: "sql_m5_t3",
          title: "CROSS JOIN and SELF JOIN",
          difficulty: "Medium",
          readTime: 8,
          content: `## CROSS JOIN and SELF JOIN

### CROSS JOIN — Cartesian Product
Every row from table A joined with every row from table B. Result = |A| × |B| rows.

\`\`\`sql
-- 4 colors × 3 sizes = 12 combinations
SELECT colors.name AS color, sizes.name AS size
FROM colors CROSS JOIN sizes;

-- Use case: generate a date range
SELECT 
    ADDDATE('2024-01-01', numbers.n) AS date
FROM (
    SELECT 0 AS n UNION SELECT 1 UNION SELECT 2 UNION SELECT 3
    -- ... up to 365
) AS numbers;

-- Without explicit CROSS JOIN keyword
SELECT * FROM table_a, table_b;  -- implicit cross join (avoid this syntax)
\`\`\`

### SELF JOIN — Table Joined with Itself
Use when a table has a reference to its own rows (hierarchical data).

\`\`\`sql
-- Employee-Manager hierarchy
-- employees table has manager_id referencing employees.id
SELECT
    e.id,
    e.name        AS employee,
    m.name        AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;

-- Result:
-- id | employee      | manager
-- ---+---------------+----------
-- 1  | Alice (CEO)   | NULL
-- 2  | Bob           | Alice
-- 3  | Carol         | Alice
-- 4  | David         | Bob

-- Find employees who earn more than their manager
SELECT e.name AS employee, e.salary AS emp_salary,
       m.name AS manager,  m.salary AS mgr_salary
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;
\`\`\`

---
> 💡 **SELF JOIN Tip:** Always use table aliases (e and m above) to distinguish between the two "copies" of the table. Without aliases, SQL can't tell which instance of the table you mean.`,
          resources: [
            { label: "Self Join Tutorial", url: "https://www.sqlservertutorial.net/sql-server-basics/sql-server-self-join/", type: "article" },
          ],
          quiz: [
            { q: "If table A has 5 rows and table B has 4 rows, how many rows does CROSS JOIN produce?", options: ["9", "5", "20", "Depends on data"], answer: 2, explanation: "CROSS JOIN produces the Cartesian product: 5 × 4 = 20 rows, with every combination of rows from both tables." },
          ],
        },
      ],
    },

    // ─── MODULE 6 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m6",
      title: "Subqueries and Set Operations",
      emoji: "🎯",
      topics: [
        {
          id: "sql_m6_t1",
          title: "Subqueries — Types and Usage",
          difficulty: "Medium",
          readTime: 10,
          content: `## Subqueries

A subquery (inner query / nested query) is a SELECT statement inside another SQL statement.

### Types of Subqueries

#### Scalar Subquery — Returns One Value
\`\`\`sql
-- Get employees earning above company average
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- Get the most recent order date
SELECT * FROM orders
WHERE order_date = (SELECT MAX(order_date) FROM orders);
\`\`\`

#### Row Subquery — Returns One Row
\`\`\`sql
SELECT * FROM employees
WHERE (department_id, job_level) = (SELECT department_id, job_level FROM employees WHERE id = 5);
\`\`\`

#### Table Subquery — Returns Multiple Rows (Derived Table)
\`\`\`sql
-- Inline view / derived table in FROM
SELECT dept_summary.department_id, dept_summary.avg_salary
FROM (
    SELECT department_id, AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department_id
) AS dept_summary
WHERE dept_summary.avg_salary > 75000;
\`\`\`

#### Correlated Subquery — References Outer Query
\`\`\`sql
-- For each employee, check if they earn above their own department's average
SELECT name, salary, department_id
FROM employees e_outer
WHERE salary > (
    SELECT AVG(salary)
    FROM employees e_inner
    WHERE e_inner.department_id = e_outer.department_id  -- correlated!
);
-- Executes once per row of the outer query — can be slow on large tables
\`\`\`

### Subqueries in WHERE

#### Using IN / NOT IN
\`\`\`sql
-- Customers who placed at least one order
SELECT * FROM customers
WHERE id IN (SELECT DISTINCT customer_id FROM orders);

-- Customers who never ordered
SELECT * FROM customers
WHERE id NOT IN (SELECT DISTINCT customer_id FROM orders WHERE customer_id IS NOT NULL);
-- WARNING: NOT IN returns empty set if ANY value in subquery is NULL!
\`\`\`

#### Using EXISTS / NOT EXISTS (preferred over IN for performance)
\`\`\`sql
-- Customers with at least one order (EXISTS stops at first match)
SELECT * FROM customers c
WHERE EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.id
);

-- Customers with no orders
SELECT * FROM customers c
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.id
);
\`\`\`

### Subqueries in SELECT
\`\`\`sql
SELECT
    name,
    salary,
    (SELECT AVG(salary) FROM employees) AS company_avg,
    salary - (SELECT AVG(salary) FROM employees) AS diff_from_avg
FROM employees;
\`\`\`

---
> ⚠️ **EXISTS vs IN:** Use EXISTS when the subquery can return NULL values or when the subquery result is large. EXISTS short-circuits on the first match and is generally faster.`,
          resources: [
            { label: "Subqueries - Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/sql-sub-queries/", type: "article" },
          ],
          quiz: [
            { q: "Why is EXISTS often preferred over IN for subqueries?", options: ["EXISTS is newer SQL syntax", "EXISTS short-circuits on first match and handles NULLs correctly", "IN doesn't work with subqueries", "EXISTS is always faster regardless of data"], answer: 1, explanation: "EXISTS stops searching as soon as it finds one matching row. NOT IN with NULLs in the subquery can return unexpected results (always false), making NOT EXISTS safer." },
          ],
        },
        {
          id: "sql_m6_t2",
          title: "Common Table Expressions (CTEs)",
          difficulty: "Medium",
          readTime: 10,
          content: `## Common Table Expressions (CTEs)

A CTE creates a named temporary result set (like a named subquery) that you can reference in the main query.

### Basic CTE Syntax
\`\`\`sql
WITH cte_name AS (
    SELECT ...   -- the CTE query
)
SELECT * FROM cte_name;  -- reference it here
\`\`\`

### Simple CTE Example
\`\`\`sql
-- Without CTE: hard to read
SELECT * FROM (
    SELECT department_id, AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department_id
) AS dept_avgs
WHERE avg_salary > 80000;

-- With CTE: clean and readable
WITH dept_avgs AS (
    SELECT department_id, AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department_id
)
SELECT * FROM dept_avgs
WHERE avg_salary > 80000;
\`\`\`

### Multiple CTEs
\`\`\`sql
WITH 
    high_value_orders AS (
        SELECT customer_id, SUM(amount) AS total
        FROM orders
        WHERE status = 'completed'
        GROUP BY customer_id
        HAVING SUM(amount) > 10000
    ),
    vip_customers AS (
        SELECT c.id, c.name, c.email
        FROM customers c
        JOIN high_value_orders hvo ON c.id = hvo.customer_id
    )
SELECT * FROM vip_customers ORDER BY name;
\`\`\`

### Recursive CTE — Tree/Hierarchy Traversal
\`\`\`sql
-- Generate an org chart from employee-manager hierarchy
WITH RECURSIVE org_chart AS (
    -- Anchor: start with CEO (no manager)
    SELECT id, name, manager_id, 1 AS level
    FROM employees
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive: find direct reports
    SELECT e.id, e.name, e.manager_id, oc.level + 1
    FROM employees e
    JOIN org_chart oc ON e.manager_id = oc.id
)
SELECT level, id, name, manager_id FROM org_chart ORDER BY level, name;

-- Generate a number sequence 1-100
WITH RECURSIVE nums AS (
    SELECT 1 AS n
    UNION ALL
    SELECT n + 1 FROM nums WHERE n < 100
)
SELECT * FROM nums;
\`\`\`

### CTE vs Subquery vs Temp Table

| Feature | CTE | Subquery | Temp Table |
|---------|-----|----------|------------|
| Readability | ✅ High | ❌ Low for complex | ✅ Good |
| Reusable in same query | ✅ Yes | ❌ No | ✅ Yes |
| Persists between queries | ❌ No | ❌ No | ✅ Yes |
| Recursion support | ✅ Yes | ❌ No | ❌ No |
| Performance | Same as subquery | Same | Can be indexed |

---
> 💡 **Tip:** Use CTEs to break complex queries into readable named steps. Use Recursive CTEs for hierarchical data (org charts, category trees, BOM structures).`,
          resources: [
            { label: "CTE Tutorial - PostgreSQL Docs", url: "https://www.postgresql.org/docs/current/queries-with.html", type: "article" },
          ],
          quiz: [
            { q: "What makes a CTE 'recursive'?", options: ["It uses multiple WITH clauses", "The CTE references itself in its own definition using UNION ALL", "It runs multiple times automatically", "It requires a loop statement"], answer: 1, explanation: "A recursive CTE has two parts joined by UNION ALL: an anchor member (base case) and a recursive member that references the CTE itself, building up the result iteratively." },
          ],
        },
        {
          id: "sql_m6_t3",
          title: "Set Operations — UNION, INTERSECT, EXCEPT",
          difficulty: "Medium",
          readTime: 7,
          content: `## Set Operations

Set operations combine the results of two SELECT queries.

### Rules for Set Operations
1. Both queries must have the **same number of columns**
2. Corresponding columns must have **compatible data types**
3. Result column names come from the **first query**

### UNION — Combine Results, Remove Duplicates
\`\`\`sql
-- All people who are either customers OR employees
SELECT name, email FROM customers
UNION
SELECT name, email FROM employees;
-- Removes duplicate rows (same name + email)
\`\`\`

### UNION ALL — Keep Duplicates (Faster)
\`\`\`sql
-- All orders from 2023 + all orders from 2024 (may have same data)
SELECT id, amount, 'Q1 2024' AS period FROM orders WHERE quarter = 1 AND year = 2024
UNION ALL
SELECT id, amount, 'Q2 2024' AS period FROM orders WHERE quarter = 2 AND year = 2024;
-- Doesn't deduplicate — faster than UNION
\`\`\`

### INTERSECT — Common Rows Only
\`\`\`sql
-- Email addresses that appear in both customers AND newsletter subscribers
SELECT email FROM customers
INTERSECT
SELECT email FROM newsletter_subscribers;
-- Returns only emails present in BOTH queries
\`\`\`

### EXCEPT / MINUS — Rows in First Not in Second
\`\`\`sql
-- Customers who have NOT subscribed to newsletter
SELECT email FROM customers
EXCEPT
SELECT email FROM newsletter_subscribers;

-- Products that exist in catalog but have no inventory record
SELECT id FROM product_catalog
EXCEPT
SELECT product_id FROM inventory;
\`\`\`

### Practical Multi-Report Example
\`\`\`sql
-- Unified activity feed (orders + reviews + support tickets)
SELECT 'order'   AS type, id, created_at, customer_id FROM orders   WHERE customer_id = 42
UNION ALL
SELECT 'review'  AS type, id, created_at, customer_id FROM reviews  WHERE customer_id = 42
UNION ALL
SELECT 'ticket'  AS type, id, created_at, customer_id FROM tickets  WHERE customer_id = 42
ORDER BY created_at DESC;
\`\`\`

---
> 💡 **Performance:** UNION ALL is faster than UNION because it skips the deduplication step. Use UNION only when you genuinely need to remove duplicates.`,
          resources: [
            { label: "UNION vs UNION ALL", url: "https://www.w3schools.com/sql/sql_union.asp", type: "article" },
          ],
          quiz: [
            { q: "Which set operation is faster — UNION or UNION ALL?", options: ["UNION (it's optimized)", "UNION ALL (skips deduplication)", "They are the same speed", "Depends on the database"], answer: 1, explanation: "UNION ALL simply concatenates results without deduplication (no DISTINCT sort step), making it faster. Use UNION only when duplicate removal is required." },
          ],
        },
      ],
    },

    // ─── MODULE 7 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m7",
      title: "SQL Functions",
      emoji: "⚙️",
      topics: [
        {
          id: "sql_m7_t1",
          title: "String Functions",
          difficulty: "Easy",
          readTime: 10,
          content: `## String Functions

### Concatenation
\`\`\`sql
-- CONCAT
SELECT CONCAT(first_name, ' ', last_name) AS full_name FROM employees;

-- CONCAT_WS (with separator — ignores NULLs)
SELECT CONCAT_WS(', ', last_name, first_name, middle_name) AS formatted_name FROM employees;
-- If middle_name is NULL: 'Smith, Alice' (skips NULL)
\`\`\`

### Length
\`\`\`sql
SELECT LENGTH('Hello World');      -- 11 (bytes in MySQL)
SELECT CHAR_LENGTH('Hello');       -- 5 (characters — better for Unicode)
\`\`\`

### Case Conversion
\`\`\`sql
SELECT UPPER('hello world');   -- 'HELLO WORLD'
SELECT LOWER('HELLO WORLD');   -- 'hello world'
\`\`\`

### Trimming
\`\`\`sql
SELECT TRIM('  hello  ');   -- 'hello' (both sides)
SELECT LTRIM(' hello ');    -- 'hello ' (left only)
SELECT RTRIM(' hello ');    -- ' hello' (right only)
SELECT TRIM(BOTH 'x' FROM 'xxxhelloxxx'); -- 'hello'
\`\`\`

### Substring Extraction
\`\`\`sql
SELECT SUBSTRING('Hello World', 1, 5);  -- 'Hello' (pos 1, length 5)
SELECT LEFT('Hello World', 5);          -- 'Hello'
SELECT RIGHT('Hello World', 5);         -- 'World'
SELECT MID('Hello', 2, 3);             -- 'ell'
\`\`\`

### Find and Replace
\`\`\`sql
SELECT INSTR('Hello World', 'World');  -- 7 (position of 'World')
SELECT POSITION('World' IN 'Hello World'); -- 7

SELECT REPLACE('Hello World', 'World', 'SQL'); -- 'Hello SQL'
\`\`\`

### Padding and Formatting
\`\`\`sql
SELECT LPAD('42', 5, '0');  -- '00042' (pad left to length 5)
SELECT RPAD('Hi', 5, '!');  -- 'Hi!!!'

SELECT REVERSE('Hello');    -- 'olleH'
SELECT REPEAT('ab', 3);     -- 'ababab'
\`\`\`

### Real-World Example: Cleaning Customer Data
\`\`\`sql
UPDATE customers
SET 
    email      = LOWER(TRIM(email)),
    first_name = TRIM(UPPER(LEFT(first_name, 1))) || LOWER(SUBSTRING(first_name, 2)),
    phone      = REPLACE(REPLACE(REPLACE(phone, '-', ''), ' ', ''), '(', '')
WHERE id = 42;
\`\`\`

---
> 💡 Use CHAR_LENGTH() instead of LENGTH() when working with multi-byte character sets (UTF-8) to count characters, not bytes.`,
          resources: [
            { label: "MySQL String Functions", url: "https://dev.mysql.com/doc/refman/8.0/en/string-functions.html", type: "article" },
          ],
          quiz: [
            { q: "What does CONCAT_WS do differently from CONCAT?", options: ["Concatenates in reverse order", "Inserts a separator between values and skips NULLs", "Only works with numbers", "Adds quotes around strings"], answer: 1, explanation: "CONCAT_WS (With Separator) inserts the first argument as separator between all subsequent arguments, and automatically skips NULL values." },
          ],
        },
        {
          id: "sql_m7_t2",
          title: "Numeric and Date Functions",
          difficulty: "Easy",
          readTime: 8,
          content: `## Numeric and Date Functions

### Numeric Functions
\`\`\`sql
-- Rounding
SELECT ROUND(3.7654, 2);   -- 3.77 (2 decimal places)
SELECT ROUND(123.4, -1);   -- 120 (round to tens)
SELECT FLOOR(3.9);         -- 3   (round down)
SELECT CEIL(3.1);          -- 4   (round up)
SELECT TRUNCATE(3.999, 1); -- 3.9 (cut, no rounding)

-- Math
SELECT ABS(-42);           -- 42
SELECT SIGN(-5);           -- -1 (negative), 0, or 1 (positive)
SELECT MOD(17, 5);         -- 2  (remainder)
SELECT POWER(2, 10);       -- 1024
SELECT SQRT(144);          -- 12.0

-- Random number between 0 and 1
SELECT RAND();             -- 0.743218...
-- Random integer 1-100
SELECT FLOOR(RAND() * 100) + 1;
\`\`\`

### Date and Time Functions
\`\`\`sql
-- Current date/time
SELECT NOW();           -- '2024-03-15 14:30:00' (datetime)
SELECT CURDATE();       -- '2024-03-15' (MySQL)
SELECT CURRENT_DATE;    -- '2024-03-15' (standard SQL)
SELECT CURTIME();       -- '14:30:00'

-- Extract parts
SELECT YEAR('2024-03-15');   -- 2024
SELECT MONTH('2024-03-15');  -- 3
SELECT DAY('2024-03-15');    -- 15
SELECT HOUR(NOW());          -- 14
SELECT MINUTE(NOW());        -- 30
SELECT DAYNAME('2024-03-15'); -- 'Friday'
SELECT MONTHNAME('2024-03-15'); -- 'March'

-- Date arithmetic
SELECT DATE_ADD('2024-01-01', INTERVAL 30 DAY);  -- '2024-01-31'
SELECT DATE_SUB('2024-03-15', INTERVAL 1 MONTH); -- '2024-02-15'
SELECT DATEDIFF('2024-12-31', '2024-01-01');      -- 365 (days)

-- Format dates
SELECT DATE_FORMAT(NOW(), '%d/%m/%Y');   -- '15/03/2024'
SELECT DATE_FORMAT(NOW(), '%W, %M %d, %Y'); -- 'Friday, March 15, 2024'
\`\`\`

### Practical Date Examples
\`\`\`sql
-- Orders from the last 30 days
SELECT * FROM orders
WHERE order_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY);

-- Customer age from birthdate
SELECT name, TIMESTAMPDIFF(YEAR, birth_date, CURDATE()) AS age FROM customers;

-- Days until subscription expires
SELECT user_id, DATEDIFF(expires_at, CURDATE()) AS days_remaining
FROM subscriptions WHERE expires_at > CURDATE();
\`\`\`

---
> 💡 **Tip:** Always store dates as DATE/TIMESTAMP columns, never as VARCHAR. This enables date arithmetic, filtering, and indexing.`,
          resources: [
            { label: "MySQL Date Functions", url: "https://dev.mysql.com/doc/refman/8.0/en/date-and-time-functions.html", type: "article" },
          ],
          quiz: [
            { q: "Which function calculates the number of days between two dates?", options: ["DATEDIFF", "DATE_SUB", "TIMESTAMPDIFF", "DATE_DIFF"], answer: 0, explanation: "DATEDIFF(end_date, start_date) returns the number of days between two dates. TIMESTAMPDIFF is more flexible — it can return years, months, hours, etc." },
          ],
        },
        {
          id: "sql_m7_t3",
          title: "NULL Handling Functions",
          difficulty: "Easy",
          readTime: 6,
          content: `## NULL Handling Functions

### COALESCE — Return First Non-NULL Value
\`\`\`sql
-- Return first non-null value from the list
SELECT COALESCE(nickname, first_name, 'Guest') AS display_name FROM users;
-- If nickname is NULL, try first_name; if that's NULL too, use 'Guest'

-- Replace NULL salary with 0
SELECT name, COALESCE(salary, 0) AS salary FROM employees;

-- Combine multiple optional address fields
SELECT COALESCE(street_line2, '') AS addr2 FROM addresses;
\`\`\`

### IFNULL / ISNULL / NVL
\`\`\`sql
-- MySQL / MariaDB: IFNULL(value, replacement_if_null)
SELECT IFNULL(phone, 'N/A') AS phone FROM employees;

-- SQL Server: ISNULL(value, replacement)
SELECT ISNULL(phone, 'N/A') AS phone FROM employees;

-- Oracle: NVL(value, replacement)
SELECT NVL(phone, 'N/A') AS phone FROM employees;

-- Prefer COALESCE — it's standard SQL and works everywhere
SELECT COALESCE(phone, 'N/A') AS phone FROM employees;
\`\`\`

### NULLIF — Return NULL if Two Values Are Equal
\`\`\`sql
-- Avoid division by zero
SELECT total_sales / NULLIF(total_orders, 0) AS avg_order_value FROM daily_stats;
-- If total_orders = 0, NULLIF returns NULL → division returns NULL (not an error)

-- Convert empty string to NULL
SELECT NULLIF(TRIM(phone), '') AS clean_phone FROM contacts;
-- If phone is '   ' (whitespace only) → TRIM → '' → NULLIF → NULL
\`\`\`

### Conditional Functions
\`\`\`sql
-- MySQL IF(condition, true_value, false_value)
SELECT name, IF(salary > 100000, 'Senior', 'Junior') AS level FROM employees;

-- Works like CASE WHEN ... THEN ... ELSE ... END
SELECT name, CASE WHEN salary > 100000 THEN 'Senior' ELSE 'Junior' END AS level FROM employees;
\`\`\`

---
> 💡 **Best Practice:** Use COALESCE over IFNULL/NVL — it's ANSI standard, works in all databases, and supports more than 2 arguments.`,
          resources: [],
          quiz: [
            { q: "What does NULLIF(a, b) return?", options: ["NULL if a is null", "NULL if a equals b, otherwise returns a", "b if a is null", "The maximum of a and b"], answer: 1, explanation: "NULLIF(a, b) returns NULL if a equals b; otherwise it returns a. Useful for preventing division-by-zero errors." },
          ],
        },
        {
          id: "sql_m7_t4",
          title: "Window Functions (Analytic Functions)",
          difficulty: "Hard",
          readTime: 15,
          content: `## Window Functions

Window functions perform calculations across a set of rows related to the current row — without collapsing rows like GROUP BY does.

### Syntax
\`\`\`sql
function_name() OVER (
    [PARTITION BY column1, column2, ...]
    [ORDER BY column3 ASC/DESC]
    [ROWS/RANGE BETWEEN ...]
)
\`\`\`

### ROW_NUMBER — Unique Sequential Number
\`\`\`sql
-- Rank employees by salary within each department
SELECT
    name,
    department_id,
    salary,
    ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS row_num
FROM employees;
-- Row 1 = highest salary in dept, no ties
\`\`\`

### RANK vs DENSE_RANK
\`\`\`sql
SELECT
    name,
    salary,
    RANK()       OVER (ORDER BY salary DESC) AS rank_with_gaps,
    DENSE_RANK() OVER (ORDER BY salary DESC) AS rank_no_gaps,
    ROW_NUMBER() OVER (ORDER BY salary DESC) AS row_num
FROM employees;

-- If salaries: 100k, 100k, 80k, 70k
-- RANK:        1,    1,    3,    4   (gap at 2)
-- DENSE_RANK:  1,    1,    2,    3   (no gap)
-- ROW_NUMBER:  1,    2,    3,    4   (always unique)
\`\`\`

### NTILE — Divide into Buckets
\`\`\`sql
-- Assign employees to quartiles by salary
SELECT name, salary,
    NTILE(4) OVER (ORDER BY salary DESC) AS quartile
FROM employees;
-- quartile 1 = top 25%, 4 = bottom 25%
\`\`\`

### LAG and LEAD — Access Previous/Next Row
\`\`\`sql
-- Compare each month's sales to the previous month
SELECT
    month,
    revenue,
    LAG(revenue)  OVER (ORDER BY month) AS prev_month_revenue,
    LEAD(revenue) OVER (ORDER BY month) AS next_month_revenue,
    revenue - LAG(revenue) OVER (ORDER BY month) AS month_over_month_change
FROM monthly_sales;

-- Access 2 rows back with default value
SELECT date, price,
    LAG(price, 2, 0) OVER (ORDER BY date) AS price_2_days_ago
FROM stock_prices;
\`\`\`

### Running Totals and Moving Averages
\`\`\`sql
SELECT
    order_date,
    amount,
    -- Running total (cumulative sum)
    SUM(amount) OVER (ORDER BY order_date) AS running_total,
    -- 7-day moving average
    AVG(amount) OVER (ORDER BY order_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS moving_avg_7d,
    -- Running count
    COUNT(*)    OVER (ORDER BY order_date) AS order_count
FROM orders
WHERE customer_id = 42;
\`\`\`

### FIRST_VALUE and LAST_VALUE
\`\`\`sql
SELECT
    name,
    department_id,
    salary,
    FIRST_VALUE(name) OVER (PARTITION BY department_id ORDER BY salary DESC) AS top_earner_in_dept
FROM employees;
\`\`\`

### Get Nth Highest Salary per Department
\`\`\`sql
-- Top 3 salaries per department (classic interview question)
WITH ranked AS (
    SELECT
        name, department_id, salary,
        DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk
    FROM employees
)
SELECT * FROM ranked WHERE rnk <= 3;
\`\`\`

---
> 💡 **Interview Gold:** DENSE_RANK() + PARTITION BY + CTE is the industry-standard pattern for "Nth highest value per group" — appears in 80% of SQL interviews.`,
          resources: [
            { label: "Window Functions - Mode Analytics", url: "https://mode.com/sql-tutorial/sql-window-functions/", type: "article" },
            { label: "SQL Window Functions Practice", url: "https://www.hackerrank.com/domains/sql", type: "practice" },
          ],
          quiz: [
            { q: "What is the difference between RANK() and DENSE_RANK()?", options: ["RANK is faster", "RANK leaves gaps after ties, DENSE_RANK does not", "DENSE_RANK allows NULLs", "They are identical"], answer: 1, explanation: "RANK() leaves gaps after tied ranks (two 1st places → next is 3rd). DENSE_RANK() assigns consecutive ranks without gaps (two 1st places → next is 2nd)." },
            { q: "What does PARTITION BY do in a window function?", options: ["Groups rows and collapses them like GROUP BY", "Divides rows into groups without collapsing them; function runs independently per partition", "Sorts rows within the window", "Limits the number of rows returned"], answer: 1, explanation: "PARTITION BY divides rows into groups (like GROUP BY) but each row remains in the result. The window function is applied independently within each partition." },
          ],
        },
      ],
    },

    // ─── MODULE 8 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m8",
      title: "Views, Indexes and Performance",
      emoji: "⚡",
      topics: [
        {
          id: "sql_m8_t1",
          title: "Views",
          difficulty: "Medium",
          readTime: 9,
          content: `## Views — Virtual Tables

A view is a stored query that acts like a table. It doesn't store data (except Materialized Views).

### CREATE, ALTER, DROP VIEW
\`\`\`sql
-- Create a view
CREATE VIEW active_employees AS
    SELECT id, first_name, last_name, email, department_id, salary
    FROM employees
    WHERE is_active = TRUE;

-- Query it like a table
SELECT * FROM active_employees WHERE department_id = 3;

-- Replace/update a view
CREATE OR REPLACE VIEW active_employees AS
    SELECT id, first_name, last_name, email, department_id, salary, hire_date
    FROM employees
    WHERE is_active = TRUE AND hire_date >= '2020-01-01';

-- Drop a view
DROP VIEW IF EXISTS active_employees;
\`\`\`

### WITH CHECK OPTION
\`\`\`sql
-- Prevent inserting rows that wouldn't be visible through the view
CREATE VIEW high_salary_employees AS
    SELECT * FROM employees WHERE salary > 100000
WITH CHECK OPTION;

-- This INSERT would FAIL (salary 50000 wouldn't be in the view)
INSERT INTO high_salary_employees (name, salary) VALUES ('Dave', 50000);
-- Error: CHECK OPTION failed
\`\`\`

### Materialized Views (PostgreSQL)
\`\`\`sql
-- Stores the result physically — much faster to query
CREATE MATERIALIZED VIEW monthly_revenue AS
    SELECT 
        DATE_TRUNC('month', order_date) AS month,
        SUM(amount) AS total_revenue,
        COUNT(*) AS order_count
    FROM orders
    WHERE status = 'completed'
    GROUP BY DATE_TRUNC('month', order_date);

-- Query instantly (reads stored data)
SELECT * FROM monthly_revenue WHERE month >= '2024-01-01';

-- Refresh when base data changes
REFRESH MATERIALIZED VIEW monthly_revenue;
REFRESH MATERIALIZED VIEW CONCURRENTLY monthly_revenue; -- non-blocking
\`\`\`

### When to Use Views vs CTEs

| Scenario | Use View | Use CTE |
|----------|---------|---------|
| Reuse across many queries | ✅ | ❌ |
| Within one complex query | ❌ | ✅ |
| Security (hide columns) | ✅ | ❌ |
| Recursive queries | ❌ | ✅ |
| Store data physically | Materialized View | ❌ |

---
> 💡 **Security Pattern:** Use views to expose only specific columns to app users, hiding sensitive data (SSN, passwords, salaries).`,
          resources: [
            { label: "SQL Views - W3Schools", url: "https://www.w3schools.com/sql/sql_view.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the key advantage of a Materialized View over a regular View?", options: ["Materialized views can be updated", "Materialized views store query results physically for fast reads", "Materialized views support WITH CHECK OPTION", "Materialized views use less disk space"], answer: 1, explanation: "Materialized views store the result set physically on disk. Querying them reads pre-computed data, making them much faster than re-running complex queries each time." },
          ],
        },
        {
          id: "sql_m8_t2",
          title: "Indexes",
          difficulty: "Hard",
          readTime: 12,
          content: `## Indexes

An index is a separate data structure that speeds up data retrieval at the cost of additional storage and slower writes.

### How B-Tree Index Works
\`\`\`
Without index: Full Table Scan
employees (1M rows)
[row1][row2][row3]...[row1000000]  ← must scan all rows to find salary=85000

With index on salary:
B-Tree structure:
         [50000]
        /       \\
   [30000]    [80000]
   /    \\    /       \\
[20k] [40k] [65k]   [90k]
→ Find salary=85000 in O(log n) ≈ 20 comparisons instead of 1,000,000
\`\`\`

### Types of Indexes
\`\`\`sql
-- B-Tree (default, most common)
CREATE INDEX idx_salary ON employees(salary);

-- Unique Index
CREATE UNIQUE INDEX idx_email ON employees(email);

-- Composite Index (multi-column)
CREATE INDEX idx_dept_salary ON employees(department_id, salary);
-- Useful for queries filtering on department_id AND/OR salary

-- Partial Index (PostgreSQL) — index only a subset of rows
CREATE INDEX idx_active_users ON employees(email) WHERE is_active = TRUE;
-- Smaller, faster index only for active employees

-- Full-Text Index (MySQL)
CREATE FULLTEXT INDEX idx_description ON products(description);
SELECT * FROM products WHERE MATCH(description) AGAINST('laptop wireless');
\`\`\`

### Clustered vs Non-Clustered
- **Clustered Index:** Table data is physically sorted by index key. Only one per table. In MySQL, the PRIMARY KEY is always clustered.
- **Non-Clustered Index:** Separate structure with pointers to actual rows. Multiple allowed per table.

### Composite Index Column Order (CRITICAL)
\`\`\`sql
CREATE INDEX idx_dept_salary ON employees(department_id, salary);
-- This index can be used for:
--   WHERE department_id = 3                    ✅ (leftmost prefix)
--   WHERE department_id = 3 AND salary > 80000 ✅ (full index)
--   WHERE salary > 80000                       ❌ (not leftmost)
-- Rule: index is usable only if you include the leftmost column(s)
\`\`\`

### Index Best Practices
\`\`\`sql
-- ✅ Index columns used in WHERE, JOIN, ORDER BY
CREATE INDEX idx_order_customer ON orders(customer_id);
CREATE INDEX idx_order_date ON orders(order_date);

-- ❌ Avoid index if column has very low cardinality (few distinct values)
-- CREATE INDEX on a boolean column — not useful (only 2 values)

-- ❌ Avoid function on indexed column in WHERE (breaks index usage)
WHERE YEAR(order_date) = 2024      -- can't use index on order_date
WHERE order_date >= '2024-01-01'   -- CAN use index ✅
\`\`\`

---
> ⚠️ **Cost:** Each index slows down INSERT/UPDATE/DELETE (must maintain the index) and uses extra disk space. Don't over-index!`,
          resources: [
            { label: "Use The Index, Luke!", url: "https://use-the-index-luke.com/", type: "article" },
          ],
          quiz: [
            { q: "Given index on (col_a, col_b), which WHERE clause can use the index?", options: ["WHERE col_b = 5", "WHERE col_a = 3 AND col_b = 5", "Both above", "Neither"], answer: 1, explanation: "Composite indexes follow the leftmost prefix rule. WHERE col_b = 5 alone cannot use the index (col_a is not included). WHERE col_a = 3 AND col_b = 5 can use the full index." },
          ],
        },
        {
          id: "sql_m8_t3",
          title: "Query Execution Plans and Optimization",
          difficulty: "Hard",
          readTime: 12,
          content: `## Query Execution Plans and Optimization

### Reading EXPLAIN Output
\`\`\`sql
-- MySQL EXPLAIN
EXPLAIN SELECT * FROM employees WHERE salary > 80000;

-- Key columns:
-- type: access method (ALL = full scan, ref = index lookup, const = single row)
-- key:  which index is used (NULL = no index)
-- rows: estimated rows examined
-- Extra: "Using index", "Using filesort", "Using temporary"

-- PostgreSQL EXPLAIN ANALYZE (actually runs the query)
EXPLAIN ANALYZE SELECT * FROM employees WHERE salary > 80000;
-- Shows: Seq Scan / Index Scan, actual time, actual rows
\`\`\`

### Query Execution Plan Operators

| Operator | Meaning |
|----------|---------|
| Seq Scan | Full table scan — no index used |
| Index Scan | Scans index + fetches rows |
| Index Only Scan | Data found entirely in index |
| Nested Loop | For each outer row, scan inner table |
| Hash Join | Build hash table on smaller table, probe with larger |
| Sort | Explicit sort (add index to avoid) |

### Common Optimization Techniques

#### 1. Use Specific Columns (Avoid SELECT *)
\`\`\`sql
-- SLOW: fetches and transfers all 30 columns
SELECT * FROM orders WHERE customer_id = 42;

-- FAST: fetches only what you need
SELECT id, status, amount, order_date FROM orders WHERE customer_id = 42;
\`\`\`

#### 2. Avoid Functions on Indexed Columns in WHERE
\`\`\`sql
-- SLOW: can't use index on created_at
WHERE DATE(created_at) = '2024-03-15'
WHERE YEAR(created_at) = 2024

-- FAST: range query uses index
WHERE created_at >= '2024-03-15' AND created_at < '2024-03-16'
WHERE created_at >= '2024-01-01' AND created_at < '2025-01-01'
\`\`\`

#### 3. Prefer EXISTS over IN for Large Subqueries
\`\`\`sql
-- Slower for large subqueries
WHERE id IN (SELECT customer_id FROM orders WHERE amount > 1000)

-- Faster (short-circuits on first match)
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.amount > 1000)
\`\`\`

#### 4. Use LIMIT Early
\`\`\`sql
-- Add LIMIT to reduce result set as early as possible
SELECT * FROM (SELECT * FROM logs ORDER BY created_at DESC LIMIT 1000) recent_logs
WHERE level = 'ERROR';
\`\`\`

#### 5. Covering Index (Index Only Scan)
\`\`\`sql
-- Query: SELECT id, name FROM employees WHERE department_id = 3
-- Covering index: include all queried columns
CREATE INDEX idx_covering ON employees(department_id, id, name);
-- DB never touches the main table — reads all data from index
\`\`\`

---
> 💡 **Optimization Process:** Always measure first with EXPLAIN ANALYZE. Fix the query with the highest "actual time" or most rows scanned. Profile → hypothesize → test → measure again.`,
          resources: [
            { label: "EXPLAIN - PostgreSQL Docs", url: "https://www.postgresql.org/docs/current/using-explain.html", type: "article" },
          ],
          quiz: [
            { q: "What does 'Seq Scan' in EXPLAIN output indicate?", options: ["Sequential index scan — very fast", "Full table scan — reads every row", "Sorting operation", "Temp table creation"], answer: 1, explanation: "Seq Scan (Sequential Scan) means the database is reading every row in the table from start to finish without using an index. On large tables, this is slow and usually indicates a missing index." },
          ],
        },
      ],
    },

    // ─── MODULE 9 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m9",
      title: "Transactions and Concurrency Control",
      emoji: "🔄",
      topics: [
        {
          id: "sql_m9_t1",
          title: "Transactions and ACID Properties",
          difficulty: "Medium",
          readTime: 10,
          content: `## Transactions and ACID Properties

A **transaction** is a sequence of operations treated as a single unit of work — either all succeed or all fail.

### Transaction Commands
\`\`\`sql
BEGIN;           -- start transaction (also: START TRANSACTION)
COMMIT;          -- save all changes permanently
ROLLBACK;        -- undo all changes since BEGIN
SAVEPOINT sp1;   -- create a checkpoint
ROLLBACK TO sp1; -- undo back to savepoint (keeps transaction open)
RELEASE SAVEPOINT sp1; -- remove savepoint
\`\`\`

### Real-World Transaction Example: Bank Transfer
\`\`\`sql
BEGIN;

-- Debit sender
UPDATE accounts SET balance = balance - 5000 WHERE id = 101;

-- Verify sender has enough balance
-- (application checks result, if insufficient → ROLLBACK)

-- Credit receiver
UPDATE accounts SET balance = balance + 5000 WHERE id = 202;

-- Update transaction log
INSERT INTO transfer_log (from_id, to_id, amount, transferred_at)
VALUES (101, 202, 5000, NOW());

COMMIT;  -- all three succeed together

-- If any step fails:
-- ROLLBACK;  -- none of the changes persist
\`\`\`

### ACID Properties

#### Atomicity — All or Nothing
\`\`\`
Transfer: Debit ✓ → Credit ✗ (error)
Without Atomicity: Debit committed, money lost!
With Atomicity: Both rolled back, account balance unchanged.
\`\`\`

#### Consistency — Database Stays Valid
\`\`\`
Rule: account balance can never go below 0
Consistency ensures this constraint is always true,
even mid-transaction.
\`\`\`

#### Isolation — Concurrent Transactions Don't Interfere
\`\`\`
Transaction A reads balance = 10000
Transaction B simultaneously deducts 8000
Without Isolation: A might see the old value and both transactions succeed
With Isolation: Proper locking/versioning prevents conflicts
\`\`\`

#### Durability — Committed Data Persists
\`\`\`
After COMMIT, data is written to disk (WAL — Write-Ahead Log)
Even if the server crashes immediately after, data is not lost.
\`\`\`

### SAVEPOINTs for Partial Rollback
\`\`\`sql
BEGIN;

INSERT INTO orders (customer_id, amount) VALUES (1, 500);
SAVEPOINT order_saved;

INSERT INTO order_items (order_id, product_id, qty) VALUES (LAST_INSERT_ID(), 99, 2);
-- Suppose this fails (product 99 doesn't exist)
ROLLBACK TO SAVEPOINT order_saved;  -- undo order_items insert only
-- order record is still there, we can try again with correct product

INSERT INTO order_items (order_id, product_id, qty) VALUES (LAST_INSERT_ID(), 5, 2);
COMMIT;
\`\`\`

---
> 💡 **Mnemonic for ACID:** **A**ll or nothing, **C**onsistency maintained, **I**solated from others, **D**urable after commit.`,
          resources: [
            { label: "ACID Properties - GeeksforGeeks", url: "https://www.geeksforgeeks.org/acid-properties-in-dbms/", type: "article" },
          ],
          quiz: [
            { q: "Which ACID property ensures that a committed transaction survives a system crash?", options: ["Atomicity", "Consistency", "Isolation", "Durability"], answer: 3, explanation: "Durability guarantees that once a transaction is committed, it is permanently saved even if the system crashes immediately after. This is implemented via Write-Ahead Logging (WAL)." },
          ],
        },
        {
          id: "sql_m9_t2",
          title: "Isolation Levels and Concurrency Problems",
          difficulty: "Hard",
          readTime: 12,
          content: `## Isolation Levels

Isolation levels control how and when changes made by one transaction become visible to others.

### Concurrency Problems

#### Dirty Read
Transaction A reads data modified by Transaction B that hasn't committed yet. If B rolls back, A read data that never existed.

#### Non-Repeatable Read
Transaction A reads a row. Transaction B updates it and commits. A reads the same row again and gets a different value.

#### Phantom Read
Transaction A runs a query returning N rows. Transaction B inserts new matching rows and commits. A runs the same query and gets N+1 rows.

#### Lost Update
Two transactions read the same row, both modify it, and the last commit overwrites the first.

### Isolation Levels (SQL Standard)

| Level | Dirty Read | Non-Repeatable | Phantom |
|-------|-----------|----------------|---------|
| READ UNCOMMITTED | ✅ Possible | ✅ Possible | ✅ Possible |
| READ COMMITTED | ❌ Prevented | ✅ Possible | ✅ Possible |
| REPEATABLE READ | ❌ Prevented | ❌ Prevented | ✅ Possible |
| SERIALIZABLE | ❌ Prevented | ❌ Prevented | ❌ Prevented |

### Setting Isolation Level
\`\`\`sql
-- MySQL: default is REPEATABLE READ
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
BEGIN;
-- ... your queries ...
COMMIT;

-- PostgreSQL: default is READ COMMITTED
BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;
-- ... your queries ...
COMMIT;

-- Session-level
SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;
\`\`\`

### Locking Mechanisms

#### Shared Lock (Read Lock)
\`\`\`sql
-- Multiple transactions can hold shared locks simultaneously
-- No exclusive lock can be acquired while shared lock exists
SELECT * FROM accounts WHERE id = 1 LOCK IN SHARE MODE;  -- MySQL
SELECT * FROM accounts WHERE id = 1 FOR SHARE;           -- Standard
\`\`\`

#### Exclusive Lock (Write Lock) — SELECT FOR UPDATE
\`\`\`sql
-- Pessimistic locking: lock the row before modifying
BEGIN;
SELECT balance FROM accounts WHERE id = 1 FOR UPDATE;  -- locks the row
-- Other transactions are BLOCKED here until this transaction commits

UPDATE accounts SET balance = balance - 100 WHERE id = 1;
COMMIT;
\`\`\`

#### Optimistic Locking with Version Column
\`\`\`sql
-- Add version column to table
ALTER TABLE products ADD COLUMN version INT DEFAULT 1;

-- Application reads version
SELECT id, price, version FROM products WHERE id = 42; -- version = 3

-- Application updates only if version matches (no one else changed it)
UPDATE products
SET price = 899.99, version = version + 1
WHERE id = 42 AND version = 3;  -- 0 rows affected if someone else updated it
-- Application checks affected rows; if 0, retry the operation
\`\`\`

### Deadlock Prevention
\`\`\`sql
-- Deadlock: A locks row 1, B locks row 2
--           A waits for row 2, B waits for row 1 → circular wait

-- Prevention strategies:
-- 1. Always acquire locks in the same ORDER in all transactions
-- 2. Use NOWAIT to fail fast instead of waiting
SELECT * FROM accounts WHERE id = 1 FOR UPDATE NOWAIT;
-- Immediately fails with error if lock unavailable

-- 3. Use SKIP LOCKED to skip locked rows
SELECT * FROM job_queue LIMIT 10 FOR UPDATE SKIP LOCKED;
-- Pick unlocked jobs only (perfect for job queues)
\`\`\`

---
> 💡 **Real-World:** Most applications use READ COMMITTED. Use SERIALIZABLE only for financial systems where phantom reads cause issues. Always measure the performance impact of higher isolation levels.`,
          resources: [
            { label: "Transaction Isolation - PostgreSQL Docs", url: "https://www.postgresql.org/docs/current/transaction-iso.html", type: "article" },
          ],
          quiz: [
            { q: "Which isolation level prevents dirty reads but allows non-repeatable reads?", options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"], answer: 1, explanation: "READ COMMITTED prevents dirty reads (you only see committed data), but another transaction can update rows between your reads, causing non-repeatable reads." },
          ],
        },
      ],
    },

    // ─── MODULE 10 ──────────────────────────────────────────────────────────────
    {
      id: "sql_m10",
      title: "Stored Procedures, Functions and Triggers",
      emoji: "⚙️",
      topics: [
        {
          id: "sql_m10_t1",
          title: "Stored Procedures",
          difficulty: "Medium",
          readTime: 10,
          content: `## Stored Procedures

A stored procedure is a saved, named block of SQL that can be called repeatedly.

### CREATE PROCEDURE (MySQL)
\`\`\`sql
DELIMITER $$

CREATE PROCEDURE get_dept_employees(IN dept_id INT)
BEGIN
    SELECT id, first_name, last_name, salary
    FROM employees
    WHERE department_id = dept_id
    ORDER BY salary DESC;
END$$

DELIMITER ;

-- Call the procedure
CALL get_dept_employees(3);
\`\`\`

### IN, OUT, INOUT Parameters
\`\`\`sql
DELIMITER $$

CREATE PROCEDURE calculate_bonus(
    IN  emp_id      INT,
    IN  bonus_pct   DECIMAL(5,2),
    OUT bonus_amount DECIMAL(10,2)
)
BEGIN
    SELECT salary * (bonus_pct / 100)
    INTO bonus_amount
    FROM employees
    WHERE id = emp_id;
END$$

DELIMITER ;

-- Call with OUT parameter
CALL calculate_bonus(5, 10, @bonus);
SELECT @bonus;  -- retrieve the OUT value
\`\`\`

### Error Handling in Procedures
\`\`\`sql
DELIMITER $$

CREATE PROCEDURE safe_transfer(
    IN from_account INT,
    IN to_account   INT,
    IN amount       DECIMAL(10,2)
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Transfer failed';
    END;

    START TRANSACTION;
    
    UPDATE accounts SET balance = balance - amount WHERE id = from_account;
    
    IF (SELECT balance FROM accounts WHERE id = from_account) < 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Insufficient funds';
    END IF;
    
    UPDATE accounts SET balance = balance + amount WHERE id = to_account;
    COMMIT;
END$$

DELIMITER ;
\`\`\`

### Stored Procedure vs Function

| Feature | Stored Procedure | Function |
|---------|-----------------|---------|
| Returns | Via OUT params or result sets | Single value (scalar) or table |
| Used in SELECT | ❌ No | ✅ Yes |
| Transaction control | ✅ Yes | ❌ No (usually) |
| DML statements | ✅ Yes | Limited |

---
> 💡 **When to Use:** Stored procedures are great for complex multi-step business logic that involves transactions, multiple tables, and conditional logic.`,
          resources: [
            { label: "MySQL Stored Procedures", url: "https://dev.mysql.com/doc/refman/8.0/en/stored-routines.html", type: "article" },
          ],
          quiz: [
            { q: "Which parameter type in a stored procedure both receives input AND returns a value?", options: ["IN", "OUT", "INOUT", "RETURN"], answer: 2, explanation: "INOUT parameters can receive a value from the caller AND return a (modified) value back to the caller." },
          ],
        },
        {
          id: "sql_m10_t2",
          title: "Triggers",
          difficulty: "Hard",
          readTime: 10,
          content: `## Triggers

A trigger is SQL code that executes automatically in response to INSERT, UPDATE, or DELETE on a table.

### Trigger Syntax (MySQL)
\`\`\`sql
CREATE TRIGGER trigger_name
    {BEFORE | AFTER} {INSERT | UPDATE | DELETE}
    ON table_name
    FOR EACH ROW
BEGIN
    -- trigger body
END;
\`\`\`

### Audit Log Trigger
\`\`\`sql
-- Track all changes to employee salaries
CREATE TABLE salary_audit (
    id          INT PRIMARY KEY AUTO_INCREMENT,
    employee_id INT,
    old_salary  DECIMAL(10,2),
    new_salary  DECIMAL(10,2),
    changed_by  VARCHAR(100),
    changed_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DELIMITER $$

CREATE TRIGGER after_salary_update
    AFTER UPDATE ON employees
    FOR EACH ROW
BEGIN
    IF OLD.salary != NEW.salary THEN
        INSERT INTO salary_audit(employee_id, old_salary, new_salary, changed_by)
        VALUES (NEW.id, OLD.salary, NEW.salary, USER());
    END IF;
END$$

DELIMITER ;

-- Test
UPDATE employees SET salary = 95000 WHERE id = 5;
SELECT * FROM salary_audit;
\`\`\`

### BEFORE Trigger — Validation
\`\`\`sql
DELIMITER $$

CREATE TRIGGER before_employee_insert
    BEFORE INSERT ON employees
    FOR EACH ROW
BEGIN
    -- Auto-format email to lowercase
    SET NEW.email = LOWER(TRIM(NEW.email));
    
    -- Validate salary
    IF NEW.salary < 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Salary cannot be negative';
    END IF;
    
    -- Set default hire date if not provided
    IF NEW.hire_date IS NULL THEN
        SET NEW.hire_date = CURDATE();
    END IF;
END$$

DELIMITER ;
\`\`\`

### NEW and OLD References

| Trigger | OLD | NEW |
|---------|-----|-----|
| INSERT | Not available | New row being inserted |
| UPDATE | Row before update | Row after update |
| DELETE | Row being deleted | Not available |

### Trigger Risks and Limitations
- Hard to debug (hidden business logic)
- Can cause cascading triggers (trigger fires trigger)
- Performance overhead on every DML
- Often violates separation of concerns
- Difficult to see in application code

---
> ⚠️ **Best Practice:** Use triggers sparingly. Prefer audit tables with application-layer logging or CDC (Change Data Capture) tools for production auditing.`,
          resources: [
            { label: "SQL Triggers - W3Schools", url: "https://www.w3schools.com/sql/sql_create_trigger.asp", type: "article" },
          ],
          quiz: [
            { q: "In an UPDATE trigger, what does OLD refer to?", options: ["The table before the update", "The row values before the update", "The previous version of the trigger", "The old index"], answer: 1, explanation: "OLD.column_name gives you the value of that column BEFORE the UPDATE. NEW.column_name gives you the value AFTER the update." },
          ],
        },
        {
          id: "sql_m10_t3",
          title: "Control Flow and Cursors",
          difficulty: "Medium",
          readTime: 8,
          content: `## Control Flow in SQL

### IF / ELSE
\`\`\`sql
DELIMITER $$

CREATE PROCEDURE classify_employee(IN emp_id INT)
BEGIN
    DECLARE emp_salary DECIMAL(10,2);
    
    SELECT salary INTO emp_salary FROM employees WHERE id = emp_id;
    
    IF emp_salary > 150000 THEN
        SELECT 'Executive' AS level;
    ELSEIF emp_salary > 100000 THEN
        SELECT 'Senior' AS level;
    ELSEIF emp_salary > 60000 THEN
        SELECT 'Mid-Level' AS level;
    ELSE
        SELECT 'Junior' AS level;
    END IF;
END$$

DELIMITER ;
\`\`\`

### WHILE Loop
\`\`\`sql
DELIMITER $$

CREATE PROCEDURE generate_numbers(IN max_n INT)
BEGIN
    DECLARE i INT DEFAULT 1;
    CREATE TEMPORARY TABLE IF NOT EXISTS numbers (n INT);
    
    WHILE i <= max_n DO
        INSERT INTO numbers VALUES (i);
        SET i = i + 1;
    END WHILE;
    
    SELECT * FROM numbers;
END$$

DELIMITER ;
\`\`\`

### CURSOR — Iterate Row by Row
\`\`\`sql
DELIMITER $$

CREATE PROCEDURE process_overdue_accounts()
BEGIN
    DECLARE done       INT DEFAULT 0;
    DECLARE acc_id     INT;
    DECLARE acc_email  VARCHAR(150);
    
    -- 1. Declare cursor
    DECLARE overdue_cur CURSOR FOR
        SELECT id, email FROM accounts WHERE due_date < CURDATE() AND status = 'active';
    
    -- 2. Handler for "no more rows"
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;
    
    -- 3. Open cursor
    OPEN overdue_cur;
    
    -- 4. Loop through rows
    read_loop: LOOP
        FETCH overdue_cur INTO acc_id, acc_email;
        IF done THEN LEAVE read_loop; END IF;
        
        -- Process each row
        UPDATE accounts SET status = 'overdue' WHERE id = acc_id;
        INSERT INTO notifications(account_id, message) VALUES (acc_id, 'Payment overdue');
    END LOOP;
    
    -- 5. Close cursor
    CLOSE overdue_cur;
END$$

DELIMITER ;
\`\`\`

---
> ⚠️ **Cursor Performance:** Cursors process one row at a time, bypassing SQL's set-based optimization. They are 10-100x slower than equivalent set-based SQL. Avoid unless absolutely necessary.`,
          resources: [],
          quiz: [
            { q: "Why are SQL cursors generally considered bad practice?", options: ["Cursors don't work in transactions", "Cursors process rows one at a time, bypassing set-based optimization and performing much slower", "Cursors can't access indexed columns", "Cursors require special permissions"], answer: 1, explanation: "SQL is optimized for set-based operations. Cursors process one row at a time, leading to 10-100x slower performance. Almost all cursor logic can be rewritten as a single set-based SQL statement." },
          ],
        },
      ],
    },

    // ─── MODULE 11 ──────────────────────────────────────────────────────────────
    {
      id: "sql_m11",
      title: "Database Design and Normalization",
      emoji: "📐",
      topics: [
        {
          id: "sql_m11_t1",
          title: "Database Design Process and ER Modeling",
          difficulty: "Medium",
          readTime: 10,
          content: `## Database Design Process

### Phases of Database Design

**1. Requirements Gathering**
- What data needs to be stored?
- What queries will be run?
- Who are the users and their roles?

**2. Conceptual Design — ER Diagram**
- Identify entities (tables)
- Identify attributes (columns)
- Identify relationships

**3. Logical Design — Relational Schema**
- Convert ER to tables
- Define primary/foreign keys
- Apply normalization

**4. Physical Design — Actual SQL**
- Choose data types
- Add indexes
- Partition tables if needed

### Entity-Relationship (ER) Modeling

#### Entities and Attributes
\`\`\`
Entity: STUDENT
Attributes: student_id (PK), name, email, enrollment_date, gpa

Entity: COURSE
Attributes: course_id (PK), title, credits, department

Entity: INSTRUCTOR
Attributes: instructor_id (PK), name, email, specialization
\`\`\`

#### Relationships
\`\`\`
STUDENT ──< ENROLLMENT >── COURSE     (M:N → junction table)
COURSE ──< SECTION ──── INSTRUCTOR   (1 instructor per section)

ENROLLMENT attributes: enrollment_date, grade, status
\`\`\`

#### Converting ER to SQL Tables
\`\`\`sql
CREATE TABLE students (
    student_id    INT PRIMARY KEY AUTO_INCREMENT,
    name          VARCHAR(100) NOT NULL,
    email         VARCHAR(150) UNIQUE NOT NULL,
    enrollment_date DATE DEFAULT (CURRENT_DATE),
    gpa           DECIMAL(3,2) CHECK (gpa BETWEEN 0.00 AND 4.00)
);

CREATE TABLE courses (
    course_id  INT PRIMARY KEY AUTO_INCREMENT,
    title      VARCHAR(200) NOT NULL,
    credits    TINYINT NOT NULL CHECK (credits BETWEEN 1 AND 6),
    department VARCHAR(100)
);

CREATE TABLE enrollments (     -- M:N junction table
    student_id      INT NOT NULL,
    course_id       INT NOT NULL,
    semester        VARCHAR(20) NOT NULL,
    grade           CHAR(2),
    enrolled_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (student_id, course_id, semester),
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id)  REFERENCES courses(course_id)  ON DELETE RESTRICT
);
\`\`\`

---
> 💡 **Tip:** Draw your ER diagram on paper or using tools like draw.io, Lucidchart, or dbdiagram.io before writing any SQL. Design mistakes are cheap to fix on paper and expensive in production.`,
          resources: [
            { label: "dbdiagram.io — ER Diagram Tool", url: "https://dbdiagram.io/", type: "article" },
          ],
          quiz: [
            { q: "What is the correct order of database design phases?", options: ["Physical → Logical → Conceptual", "Conceptual → Physical → Logical", "Conceptual → Logical → Physical", "Requirements → Physical → Conceptual"], answer: 2, explanation: "The correct order is: Conceptual (ER diagram) → Logical (relational schema with normalization) → Physical (actual SQL with data types, indexes)." },
          ],
        },
        {
          id: "sql_m11_t2",
          title: "Normalization — 1NF through 5NF",
          difficulty: "Hard",
          readTime: 15,
          content: `## Database Normalization

Normalization is the process of organizing a database to reduce redundancy and improve data integrity.

### Why Normalize?
**Anomalies in denormalized databases:**
- **Update anomaly:** Change one fact in multiple places → inconsistency if you miss one
- **Insert anomaly:** Cannot record data without related data existing
- **Delete anomaly:** Deleting one record accidentally deletes unrelated facts

### Unnormalized Table (0NF)
\`\`\`
| order_id | customer | customer_email | products              | total |
|----------|----------|----------------|-----------------------|-------|
|    1     | Alice    | alice@abc.com  | Laptop, Mouse         |  1029 |
|    2     | Alice    | alice@abc.com  | Keyboard              |    79 |
|    3     | Bob      | bob@xyz.com    | Monitor, Mouse, Cable |   450 |
\`\`\`
Problems: products column has multiple values, Alice's email repeated

### First Normal Form (1NF)
**Rule:** Every cell must have an **atomic (single) value**. No repeating groups.
\`\`\`
| order_id | customer | customer_email | product   | price |
|----------|----------|----------------|-----------|-------|
|    1     | Alice    | alice@abc.com  | Laptop    |   999 |
|    1     | Alice    | alice@abc.com  | Mouse     |    30 |
|    2     | Alice    | alice@abc.com  | Keyboard  |    79 |
|    3     | Bob      | bob@xyz.com    | Monitor   |   399 |
|    3     | Bob      | bob@xyz.com    | Mouse     |    30 |
|    3     | Bob      | bob@xyz.com    | Cable     |    21 |
\`\`\`
Still has redundancy (customer name/email repeated)

### Second Normal Form (2NF)
**Rule:** In 1NF AND every non-key column is **fully dependent** on the entire primary key (no partial dependency).
\`\`\`sql
-- PK is (order_id, product) but customer depends only on order_id → partial dependency
-- Solution: Split into two tables

CREATE TABLE orders (
    order_id       INT PRIMARY KEY,
    customer_id    INT,
    order_date     DATE
);

CREATE TABLE order_items (
    order_id   INT,
    product    VARCHAR(100),
    price      DECIMAL(10,2),
    PRIMARY KEY (order_id, product),
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);
\`\`\`

### Third Normal Form (3NF)
**Rule:** In 2NF AND no **transitive dependencies** (non-key column depending on another non-key column).
\`\`\`sql
-- Problem: department_name depends on department_id, not directly on employee_id
-- employee_id → department_id → department_name (transitive!)

-- Solution: separate departments table
CREATE TABLE departments (
    department_id   INT PRIMARY KEY,
    department_name VARCHAR(100),
    department_head VARCHAR(100)
);

CREATE TABLE employees (
    employee_id   INT PRIMARY KEY,
    name          VARCHAR(100),
    department_id INT,  -- only FK, no department_name here
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);
\`\`\`

### Boyce-Codd Normal Form (BCNF)
**Rule:** Stricter version of 3NF. Every determinant must be a candidate key.

\`\`\`
Table: Student_Course (student, course, instructor)
Problem: instructor → course (one instructor teaches one course)
         but instructor is not a candidate key
BCNF solution: decompose to avoid instructor determining course
\`\`\`

### 4NF — No Multi-Valued Dependencies
\`\`\`
Problem: Employee has multiple skills AND multiple languages (independent facts)
Storing both in one table creates cartesian product of skills × languages
4NF solution: separate skills and languages into separate tables
\`\`\`

### Quick Normal Forms Summary

| Form | Rule |
|------|------|
| 1NF | Atomic values, no repeating groups |
| 2NF | 1NF + no partial dependencies (full PK dependency) |
| 3NF | 2NF + no transitive dependencies |
| BCNF | Every determinant is a candidate key |
| 4NF | No multi-valued dependencies |

### When to Denormalize
- Read-heavy reporting/analytics (data warehouses)
- High query performance needed over data integrity
- Pre-computed aggregates for dashboards
- Archival/historical tables

---
> 💡 **Interview Tip:** Most OLTP (transactional) systems target 3NF. Data warehouses often use Star/Snowflake schema which intentionally denormalizes for query speed.`,
          resources: [
            { label: "Normalization - GeeksforGeeks", url: "https://www.geeksforgeeks.org/normal-forms-in-dbms/", type: "article" },
          ],
          quiz: [
            { q: "What anomaly does 2NF specifically eliminate?", options: ["Transitive dependencies", "Partial dependencies on the primary key", "Multi-valued dependencies", "Duplicate rows"], answer: 1, explanation: "2NF eliminates partial dependencies — where a non-key attribute depends on only PART of a composite primary key, not the whole key." },
            { q: "Employee → department_id → department_name. Which normal form does this violate?", options: ["1NF", "2NF", "3NF", "BCNF"], answer: 2, explanation: "department_name transitively depends on employee through department_id (a non-key column). This transitive dependency violates 3NF." },
          ],
        },
        {
          id: "sql_m11_t3",
          title: "Schema Design Patterns — Star, Snowflake, Hierarchies",
          difficulty: "Hard",
          readTime: 10,
          content: `## Schema Design Patterns

### Star Schema (Data Warehouse)
\`\`\`
Central FACT table surrounded by DIMENSION tables — like a star.

                ┌─────────────┐
                │ dim_product │
                └──────┬──────┘
                       │
┌─────────────┐  ┌─────┴──────────┐  ┌──────────────┐
│  dim_date   ├──┤  fact_sales    ├──┤  dim_store   │
└─────────────┘  └─────┬──────────┘  └──────────────┘
                       │
                ┌──────┴──────┐
                │ dim_customer│
                └─────────────┘
\`\`\`

\`\`\`sql
-- Fact table: stores measurable events
CREATE TABLE fact_sales (
    sale_id      BIGINT PRIMARY KEY,
    date_key     INT NOT NULL,          -- FK to dim_date
    product_key  INT NOT NULL,          -- FK to dim_product
    store_key    INT NOT NULL,          -- FK to dim_store
    customer_key INT,                   -- FK to dim_customer
    quantity     INT NOT NULL,
    unit_price   DECIMAL(10,2) NOT NULL,
    total_amount DECIMAL(12,2) NOT NULL
);

-- Dimension table: descriptive context
CREATE TABLE dim_product (
    product_key  INT PRIMARY KEY,
    product_name VARCHAR(200),
    category     VARCHAR(100),
    brand        VARCHAR(100),
    unit_cost    DECIMAL(10,2)
);
\`\`\`

### Snowflake Schema
Like Star schema, but dimension tables are normalized (sub-dimensions).
\`\`\`
fact_sales → dim_product → dim_category → dim_department
             dim_product is normalized into multiple levels
\`\`\`
- More joins needed, but less storage redundancy

### Hierarchical Data Patterns

#### Adjacency List (simple, most common)
\`\`\`sql
CREATE TABLE categories (
    id        INT PRIMARY KEY,
    name      VARCHAR(100),
    parent_id INT NULL,  -- self-reference
    FOREIGN KEY (parent_id) REFERENCES categories(id)
);
-- Easy to INSERT/UPDATE. Hard to query whole subtree.
-- Use recursive CTE for tree traversal.
\`\`\`

#### Nested Set Model (fast reads, slow writes)
\`\`\`sql
CREATE TABLE categories (
    id    INT PRIMARY KEY,
    name  VARCHAR(100),
    lft   INT NOT NULL,  -- left bound
    rgt   INT NOT NULL   -- right bound
    -- A node is an ancestor if: ancestor.lft < node.lft AND ancestor.rgt > node.rgt
);
-- SELECT all descendants: WHERE lft BETWEEN ancestor.lft AND ancestor.rgt
\`\`\`

#### Closure Table (flexible, great for trees)
\`\`\`sql
CREATE TABLE categories      (id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE category_paths  (
    ancestor_id   INT,
    descendant_id INT,
    depth         INT,  -- 0 for self, 1 for direct child, etc.
    PRIMARY KEY (ancestor_id, descendant_id),
    FOREIGN KEY (ancestor_id)   REFERENCES categories(id),
    FOREIGN KEY (descendant_id) REFERENCES categories(id)
);
\`\`\`

---
> 💡 Use **Adjacency List + Recursive CTE** for most hierarchy needs. Use **Closure Table** for complex trees with frequent ancestor queries.`,
          resources: [
            { label: "Hierarchical Data in SQL - Joe Celko", url: "https://www.geeksforgeeks.org/hierarchical-data-in-sql/", type: "article" },
          ],
          quiz: [
            { q: "What is the difference between Star and Snowflake schema?", options: ["Star schema has more joins", "Snowflake schema normalizes dimension tables into sub-dimensions; Star keeps them flat", "Star schema is for OLTP, Snowflake for OLAP", "They are identical"], answer: 1, explanation: "In a Star schema, dimension tables are denormalized (flat). In a Snowflake schema, dimension tables are further normalized into multiple related tables, reducing redundancy but requiring more joins." },
          ],
        },
      ],
    },

    // ─── MODULE 12 ──────────────────────────────────────────────────────────────
    {
      id: "sql_m12",
      title: "Advanced SQL and Real-World Projects",
      emoji: "🚀",
      topics: [
        {
          id: "sql_m12_t1",
          title: "Data Control Language (DCL) and Row-Level Security",
          difficulty: "Medium",
          readTime: 8,
          content: `## DCL — GRANT, REVOKE and Row-Level Security

### GRANT — Give Permissions
\`\`\`sql
-- Create a database user
CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'secure_password';

-- Grant specific privileges
GRANT SELECT, INSERT, UPDATE ON company_db.orders TO 'app_user'@'localhost';
GRANT SELECT ON company_db.products TO 'app_user'@'localhost';

-- Grant all privileges on a database
GRANT ALL PRIVILEGES ON company_db.* TO 'admin_user'@'localhost';

-- Grant with GRANT OPTION (can grant to others)
GRANT SELECT ON company_db.reports TO 'manager'@'%' WITH GRANT OPTION;

-- Apply changes
FLUSH PRIVILEGES;
\`\`\`

### REVOKE — Remove Permissions
\`\`\`sql
-- Remove specific privilege
REVOKE INSERT ON company_db.orders FROM 'app_user'@'localhost';

-- Remove all privileges
REVOKE ALL PRIVILEGES ON company_db.* FROM 'app_user'@'localhost';

-- Show current grants
SHOW GRANTS FOR 'app_user'@'localhost';
\`\`\`

### Roles (PostgreSQL / MySQL 8+)
\`\`\`sql
-- Create a role
CREATE ROLE read_only_role;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO read_only_role;

-- Assign role to user
GRANT read_only_role TO 'reporting_user'@'%';

-- User now has all role permissions
\`\`\`

### Row-Level Security (PostgreSQL)
\`\`\`sql
-- Enable RLS on the table
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Policy: each user only sees their own orders
CREATE POLICY user_orders_policy ON orders
    FOR ALL
    USING (customer_id = current_setting('app.current_user_id')::INT);

-- Bypass RLS for admin
ALTER TABLE orders FORCE ROW LEVEL SECURITY;
ALTER ROLE admin BYPASSRLS;
\`\`\`

---
> 💡 **Security Principle of Least Privilege:** Grant only the minimum permissions needed. App users should never have DROP, TRUNCATE, or ALTER privileges.`,
          resources: [
            { label: "PostgreSQL Row Security", url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html", type: "article" },
          ],
          quiz: [
            { q: "What is the Principle of Least Privilege in database security?", options: ["Give all users admin rights for simplicity", "Grant only the minimum permissions necessary for each user/role to perform their job", "Use the same account for all applications", "Disable all security features in development"], answer: 1, explanation: "Principle of Least Privilege means each user or application should have only the minimum database permissions needed to perform their specific tasks — nothing more." },
          ],
        },
        {
          id: "sql_m12_t2",
          title: "Dynamic SQL and SQL Injection Prevention",
          difficulty: "Hard",
          readTime: 10,
          content: `## Dynamic SQL and SQL Injection

### Dynamic SQL — Building Queries at Runtime
\`\`\`sql
-- MySQL: using PREPARE and EXECUTE
SET @table_name = 'employees';
SET @sql = CONCAT('SELECT * FROM ', @table_name, ' WHERE id = ?');

PREPARE stmt FROM @sql;
SET @id = 5;
EXECUTE stmt USING @id;
DEALLOCATE PREPARE stmt;

-- PostgreSQL: EXECUTE in PL/pgSQL
DO $$
DECLARE
    table_name TEXT := 'employees';
    result RECORD;
BEGIN
    EXECUTE 'SELECT * FROM ' || quote_ident(table_name) || ' LIMIT 10'
    INTO result;
END$$;
\`\`\`

### SQL Injection — How It Works
\`\`\`sql
-- Vulnerable code (application building SQL with string concatenation)
user_input = "'; DROP TABLE users; --"

query = "SELECT * FROM users WHERE name = '" + user_input + "'"

-- Resulting SQL:
SELECT * FROM users WHERE name = ''; DROP TABLE users; --'
--                                   ^^^^^^^^^^^^^^^^^^
--                                   This executes! Destroys the table!
\`\`\`

### Prevention 1: Prepared Statements (BEST)
\`\`\`python
# Python example with parameterized query
cursor.execute(
    "SELECT * FROM users WHERE email = %s AND password = %s",
    (user_email, user_password)  # parameters are escaped automatically
)
# The user input is NEVER concatenated into SQL string
\`\`\`

\`\`\`java
// Java PreparedStatement
PreparedStatement stmt = conn.prepareStatement(
    "SELECT * FROM users WHERE email = ? AND password = ?"
);
stmt.setString(1, userEmail);
stmt.setString(2, userPassword);
ResultSet rs = stmt.executeQuery();
\`\`\`

### Prevention 2: Input Validation and Escaping
\`\`\`sql
-- MySQL: quote_ident for identifiers, quote_literal for values
-- PostgreSQL
SELECT quote_ident('my_table');    -- "my_table" (quoted identifier)
SELECT quote_literal('it''s ok'); -- 'it''s ok' (escaped literal)
\`\`\`

### Prevention 3: Stored Procedures
\`\`\`sql
-- Stored procedure parametrizes the query — injection not possible through parameters
CALL get_user_by_email('user@example.com');
\`\`\`

### Prevention 4: Principle of Least Privilege
- App user should not have DROP, TRUNCATE, CREATE privileges
- Even if injection occurs, damage is limited

---
> 🚨 **Critical:** SQL injection is consistently in OWASP Top 10 security vulnerabilities. ALWAYS use parameterized queries — never concatenate user input into SQL strings.`,
          resources: [
            { label: "SQL Injection - OWASP", url: "https://owasp.org/www-community/attacks/SQL_Injection", type: "article" },
          ],
          quiz: [
            { q: "What is the most effective defense against SQL injection?", options: ["Input length validation", "Using stored procedures only", "Parameterized queries / prepared statements", "Escaping special characters manually"], answer: 2, explanation: "Parameterized queries (prepared statements) separate SQL code from data, making it impossible for user input to alter the SQL structure. Other methods are supplementary but less reliable alone." },
          ],
        },
        {
          id: "sql_m12_t3",
          title: "Working with JSON in SQL",
          difficulty: "Medium",
          readTime: 8,
          content: `## Working with JSON in SQL

### MySQL JSON Column
\`\`\`sql
CREATE TABLE products (
    id          INT PRIMARY KEY AUTO_INCREMENT,
    name        VARCHAR(200) NOT NULL,
    attributes  JSON,  -- store flexible product specs
    tags        JSON   -- array of tags
);

-- Insert JSON data
INSERT INTO products (name, attributes, tags) VALUES
(
    'Gaming Laptop',
    '{"ram": 32, "storage": 1024, "gpu": "RTX 4090", "color": "black"}',
    '["gaming", "high-performance", "laptop"]'
);
\`\`\`

### Querying JSON (MySQL)
\`\`\`sql
-- Extract a value: -> returns JSON, ->> returns string
SELECT 
    name,
    attributes->'$.ram'    AS ram_json,   -- returns: 32 (JSON number)
    attributes->>'$.ram'   AS ram_text,   -- returns: "32" (string)
    attributes->>'$.gpu'   AS gpu,
    JSON_EXTRACT(attributes, '$.color') AS color
FROM products;

-- Filter by JSON field
SELECT * FROM products
WHERE attributes->>'$.ram' >= 16
  AND JSON_CONTAINS(tags, '"gaming"');

-- Modify JSON
UPDATE products
SET attributes = JSON_SET(attributes, '$.price', 2499.99, '$.in_stock', true)
WHERE id = 1;
\`\`\`

### Querying JSONB (PostgreSQL)
\`\`\`sql
-- PostgreSQL uses JSONB (binary JSON) — faster and indexable
CREATE TABLE products (
    id         SERIAL PRIMARY KEY,
    name       TEXT NOT NULL,
    attributes JSONB
);

-- Query operators
SELECT 
    name,
    attributes->>'ram' AS ram,      -- text result
    attributes->'specs'->>'gpu' AS gpu  -- nested
FROM products
WHERE attributes->>'color' = 'black'
  AND (attributes->>'ram')::INT >= 16;

-- JSONB operators
WHERE attributes @> '{"ram": 32}';   -- contains key-value
WHERE attributes ? 'gpu';            -- has key

-- Index on JSONB (GIN index)
CREATE INDEX idx_product_attrs ON products USING GIN(attributes);
\`\`\`

### When to Use JSON Columns
✅ When attributes vary by product type (EAV alternative)
✅ When storing API responses/webhooks
✅ When schema is truly dynamic
❌ When you'll frequently filter/sort by JSON fields (use regular columns)
❌ When data has fixed structure (just add columns)

---
> 💡 **PostgreSQL Tip:** Use JSONB (not JSON) in PostgreSQL. JSONB stores data in decomposed binary format that supports GIN indexing and is faster to query.`,
          resources: [
            { label: "MySQL JSON Functions", url: "https://dev.mysql.com/doc/refman/8.0/en/json-functions.html", type: "article" },
            { label: "PostgreSQL JSONB", url: "https://www.postgresql.org/docs/current/datatype-json.html", type: "article" },
          ],
          quiz: [
            { q: "What is the difference between JSON and JSONB in PostgreSQL?", options: ["JSON is binary, JSONB is text", "JSONB stores data in binary format, supports GIN indexing, and is faster to query; JSON stores raw text", "They are identical", "JSON supports more operators than JSONB"], answer: 1, explanation: "JSONB decomposes and stores JSON in binary format, allowing for GIN indexes and faster querying. JSON stores the raw text input as-is, preserving whitespace and key order but slower to process." },
          ],
        },
        {
          id: "sql_m12_t4",
          title: "SQL Interview Patterns and Top Questions",
          difficulty: "Hard",
          readTime: 15,
          content: `## SQL Interview Patterns

### Pattern 1: Nth Highest Value
\`\`\`sql
-- 2nd highest salary (classic)
SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);

-- Nth highest salary (generalized with DENSE_RANK)
WITH ranked AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
)
SELECT salary FROM ranked WHERE rnk = 3;  -- 3rd highest
\`\`\`

### Pattern 2: Duplicate Detection and Removal
\`\`\`sql
-- Find duplicates
SELECT email, COUNT(*) AS cnt
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

-- Delete duplicates, keep the one with smallest id
DELETE FROM users
WHERE id NOT IN (
    SELECT MIN(id) FROM users GROUP BY email
);

-- Modern approach with ROW_NUMBER
WITH ranked AS (
    SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn
    FROM users
)
DELETE FROM users WHERE id IN (SELECT id FROM ranked WHERE rn > 1);
\`\`\`

### Pattern 3: Running Total (Cumulative Sum)
\`\`\`sql
SELECT
    order_date,
    amount,
    SUM(amount) OVER (ORDER BY order_date ROWS UNBOUNDED PRECEDING) AS running_total
FROM orders
WHERE customer_id = 42;
\`\`\`

### Pattern 4: Gap and Island Problem
\`\`\`sql
-- Find consecutive date ranges (islands) in login dates
WITH numbered AS (
    SELECT 
        login_date,
        ROW_NUMBER() OVER (ORDER BY login_date) AS rn
    FROM user_logins
    WHERE user_id = 42
),
grouped AS (
    SELECT login_date, DATE_SUB(login_date, INTERVAL rn DAY) AS grp
    FROM numbered
)
SELECT MIN(login_date) AS streak_start, MAX(login_date) AS streak_end,
       COUNT(*) AS streak_length
FROM grouped
GROUP BY grp
ORDER BY streak_start;
\`\`\`

### Pattern 5: Most Recent Record per Group
\`\`\`sql
-- Latest order for each customer
WITH ranked AS (
    SELECT *,
        ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn
    FROM orders
)
SELECT * FROM ranked WHERE rn = 1;
\`\`\`

### Pattern 6: Median Calculation
\`\`\`sql
-- MySQL: median salary
SELECT AVG(salary) AS median FROM (
    SELECT salary,
        ROW_NUMBER() OVER (ORDER BY salary) AS rn,
        COUNT(*) OVER () AS total
    FROM employees
) t
WHERE rn IN (FLOOR((total + 1) / 2), CEIL((total + 1) / 2));

-- PostgreSQL
SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary) AS median_salary
FROM employees;
\`\`\`

### Pattern 7: Date Range Overlap Check
\`\`\`sql
-- Find overlapping booking periods
SELECT a.id, b.id
FROM bookings a
JOIN bookings b ON a.id < b.id  -- avoid self-comparison and duplicates
WHERE a.start_date < b.end_date AND a.end_date > b.start_date;
-- Two ranges overlap if: start1 < end2 AND end1 > start2
\`\`\`

### Pattern 8: Pivot Without PIVOT Operator
\`\`\`sql
-- Monthly sales by product (pivot)
SELECT
    product_id,
    SUM(CASE WHEN MONTH(sale_date) = 1 THEN amount ELSE 0 END) AS Jan,
    SUM(CASE WHEN MONTH(sale_date) = 2 THEN amount ELSE 0 END) AS Feb,
    SUM(CASE WHEN MONTH(sale_date) = 3 THEN amount ELSE 0 END) AS Mar
FROM sales
WHERE YEAR(sale_date) = 2024
GROUP BY product_id;
\`\`\`

---
> 💡 **Interview Prep Order:** Master these patterns in this order: Nth highest (DENSE_RANK), deduplication (ROW_NUMBER), running totals (SUM OVER), latest per group (ROW_NUMBER + PARTITION BY), then gap/island.`,
          resources: [
            { label: "LeetCode SQL Problems", url: "https://leetcode.com/problemset/database/", type: "practice" },
            { label: "HackerRank SQL", url: "https://www.hackerrank.com/domains/sql", type: "practice" },
          ],
          quiz: [
            { q: "What is the most robust way to find the Nth highest salary?", options: ["Nested MAX subqueries", "TOP N with ORDER BY", "DENSE_RANK() OVER (ORDER BY salary DESC) in a CTE", "COUNT distinct salaries"], answer: 2, explanation: "DENSE_RANK() in a CTE handles ties correctly, works for any N, and is the industry-standard pattern for Nth highest value problems in SQL interviews." },
          ],
        },
        {
          id: "sql_m12_t5",
          title: "Real-World Projects Overview",
          difficulty: "Medium",
          readTime: 12,
          content: `## Real-World SQL Projects

### Project 1: E-Commerce Order Management System

\`\`\`sql
-- Core schema
CREATE TABLE customers (id, name, email, phone, address, created_at);
CREATE TABLE products  (id, name, description, price, category_id, stock_qty);
CREATE TABLE orders    (id, customer_id, status, total_amount, created_at);
CREATE TABLE order_items (order_id, product_id, quantity, unit_price);
CREATE TABLE payments  (id, order_id, method, amount, status, paid_at);

-- Key queries
-- 1. Order summary with customer details
SELECT c.name, o.id, o.total_amount, o.status, o.created_at
FROM orders o JOIN customers c ON o.customer_id = c.id
WHERE o.status = 'pending' ORDER BY o.created_at;

-- 2. Product performance report
SELECT p.name, SUM(oi.quantity) AS units_sold, SUM(oi.quantity * oi.unit_price) AS revenue
FROM order_items oi JOIN products p ON oi.product_id = p.id
JOIN orders o ON oi.order_id = o.id WHERE o.status = 'completed'
GROUP BY p.id, p.name ORDER BY revenue DESC LIMIT 10;

-- 3. Customer lifetime value
SELECT c.id, c.name, COUNT(o.id) AS orders, SUM(o.total_amount) AS ltv
FROM customers c LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.status = 'completed'
GROUP BY c.id, c.name ORDER BY ltv DESC;
\`\`\`

### Project 2: Hospital Management System

\`\`\`sql
-- Schema
CREATE TABLE patients     (id, name, dob, blood_group, contact, created_at);
CREATE TABLE doctors      (id, name, specialization, department_id, schedule);
CREATE TABLE appointments (id, patient_id, doctor_id, scheduled_at, status, notes);
CREATE TABLE diagnoses    (id, appointment_id, icd_code, description, diagnosed_at);
CREATE TABLE prescriptions(id, appointment_id, medicine, dosage, duration);
CREATE TABLE billing       (id, patient_id, appointment_id, amount, paid_at, status);

-- Key queries
-- Doctor workload this week
SELECT d.name, d.specialization, COUNT(a.id) AS appointments
FROM doctors d
LEFT JOIN appointments a ON d.id = a.doctor_id
WHERE a.scheduled_at BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 7 DAY)
GROUP BY d.id, d.name, d.specialization;
\`\`\`

### Project 3: Social Media Analytics Dashboard

\`\`\`sql
-- Schema
CREATE TABLE users    (id, username, email, created_at);
CREATE TABLE posts    (id, user_id, content, media_url, created_at);
CREATE TABLE likes    (user_id, post_id, created_at, PRIMARY KEY(user_id, post_id));
CREATE TABLE comments (id, post_id, user_id, content, created_at);
CREATE TABLE follows  (follower_id, following_id, created_at);

-- Key analytics queries
-- Top posts by engagement in last 7 days
SELECT 
    p.id,
    u.username,
    LEFT(p.content, 50) AS preview,
    COUNT(DISTINCT l.user_id) AS likes,
    COUNT(DISTINCT c.id)      AS comments,
    COUNT(DISTINCT l.user_id) + COUNT(DISTINCT c.id) AS total_engagement
FROM posts p
JOIN users u ON p.user_id = u.id
LEFT JOIN likes    l ON p.id = l.post_id
LEFT JOIN comments c ON p.id = c.post_id
WHERE p.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY p.id, u.username, p.content
ORDER BY total_engagement DESC
LIMIT 20;

-- User growth trend (daily new signups)
SELECT 
    DATE(created_at) AS signup_date,
    COUNT(*) AS new_users,
    SUM(COUNT(*)) OVER (ORDER BY DATE(created_at)) AS cumulative_users
FROM users
GROUP BY DATE(created_at)
ORDER BY signup_date;
\`\`\`

### Practice Checklist for Each Project
- [ ] Design ER diagram first
- [ ] Normalize to 3NF
- [ ] Add appropriate indexes
- [ ] Write the 5 most critical queries
- [ ] Analyze query performance with EXPLAIN
- [ ] Add a view for the main dashboard query
- [ ] Implement a stored procedure for the main business transaction
- [ ] Test with realistic data (1000+ rows)

---
> 💡 **Portfolio Tip:** Pick one project, build it completely with sample data, write complex analytical queries, and add it to your GitHub portfolio. Real implementations beat theoretical knowledge in interviews.`,
          resources: [
            { label: "SQL Project Ideas", url: "https://www.datacamp.com/blog/sql-projects", type: "article" },
            { label: "Practice with Real Datasets - Kaggle", url: "https://www.kaggle.com/datasets?tags=13302-SQL", type: "practice" },
          ],
          quiz: [
            { q: "Which SQL feature is most useful for generating recurring reports on large tables?", options: ["Temporary tables", "Materialized Views (refreshed periodically)", "Cursors", "Dynamic SQL"], answer: 1, explanation: "Materialized views store pre-computed query results that can be refreshed on a schedule, making reporting queries near-instant even on large tables with complex joins." },
          ],
        },
      ],
    },
  ],
};
