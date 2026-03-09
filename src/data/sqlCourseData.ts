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

A **table** (relation) is a 2D grid:
- **Rows** (tuples/records) — individual entries
- **Columns** (attributes/fields) — data properties

Example employees table:

| id | first_name | last_name | email | department_id |
|----|------------|-----------|-------|---------------|
| 1 | John | Doe | john@co.com | 2 |
| 2 | Jane | Smith | jane@co.com | 1 |
| 3 | Bob | Jones | bob@co.com | 2 |

### Keys

#### Primary Key
- Uniquely identifies each row
- Cannot be NULL
- Only one per table
- Can be single column or composite

\`\`\`sql
CREATE TABLE employees (
    id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL
);

-- Composite primary key
CREATE TABLE order_items (
    order_id INT,
    product_id INT,
    quantity INT,
    PRIMARY KEY (order_id, product_id)
);
\`\`\`

#### Foreign Key
- References primary key of another table
- Enforces referential integrity
- Can be NULL (optional relationship)

\`\`\`sql
CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);
\`\`\`

#### Unique Key
- Ensures uniqueness but allows one NULL
- Multiple per table allowed

\`\`\`sql
CREATE TABLE users (
    id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20) UNIQUE
);
\`\`\`

### Relationships

#### One-to-One (1:1)
Each record in Table A relates to exactly one record in Table B.

\`\`\`sql
-- User has one profile
CREATE TABLE users (id INT PRIMARY KEY);
CREATE TABLE profiles (
    id INT PRIMARY KEY,
    user_id INT UNIQUE,  -- UNIQUE enforces 1:1
    FOREIGN KEY (user_id) REFERENCES users(id)
);
\`\`\`

#### One-to-Many (1:N)
One record in Table A relates to many records in Table B.

\`\`\`sql
-- Department has many employees
CREATE TABLE departments (id INT PRIMARY KEY, name VARCHAR(50));
CREATE TABLE employees (
    id INT PRIMARY KEY,
    department_id INT,  -- Many employees per department
    FOREIGN KEY (department_id) REFERENCES departments(id)
);
\`\`\`

#### Many-to-Many (M:N)
Records in both tables can relate to multiple records in the other.
Requires a **junction table**.

\`\`\`sql
-- Students enroll in many courses; courses have many students
CREATE TABLE students (id INT PRIMARY KEY);
CREATE TABLE courses (id INT PRIMARY KEY);
CREATE TABLE enrollments (
    student_id INT,
    course_id INT,
    enrolled_at DATE,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
\`\`\`

---

> 💡 **Interview Tip:** Always identify the relationship type first, then decide which table gets the foreign key. The "many" side holds the FK in 1:N; M:N needs a junction table.`,
          resources: [
            { label: "Database Keys Explained", url: "https://www.w3schools.com/sql/sql_primarykey.asp", type: "article" },
          ],
          quiz: [
            { q: "Which key uniquely identifies each row and cannot be NULL?", options: ["Foreign Key", "Unique Key", "Primary Key", "Candidate Key"], answer: 2, explanation: "A Primary Key uniquely identifies each row and must not be NULL. A table can have only one Primary Key." },
            { q: "In a one-to-many relationship, which table holds the foreign key?", options: ["The 'one' side table", "The 'many' side table", "Both tables", "A junction table"], answer: 1, explanation: "The 'many' side holds the foreign key referencing the 'one' side's primary key." },
            { q: "How do you model a many-to-many relationship in SQL?", options: ["Add foreign keys to both tables", "Use a junction/bridge table", "Use composite primary keys in both tables", "It's not possible in SQL"], answer: 1, explanation: "Many-to-many relationships require a junction table with foreign keys to both related tables." },
          ],
        },
        {
          id: "sql_m1_t3",
          title: "Database Management Systems (RDBMS)",
          difficulty: "Easy",
          readTime: 8,
          content: `## Database Management Systems (RDBMS)

An **RDBMS** (Relational Database Management System) is software that manages relational databases. It handles storage, retrieval, security, and integrity.

### Popular RDBMS Comparison

| Feature | MySQL | PostgreSQL | SQL Server | SQLite | Oracle |
|---------|-------|------------|------------|--------|--------|
| License | Open Source (GPL) | Open Source (BSD) | Commercial | Public Domain | Commercial |
| Best For | Web apps, LAMP stack | Complex queries, analytics | Enterprise Windows | Embedded, mobile | Large enterprise |
| JSON Support | ✅ Good | ✅ Excellent (JSONB) | ✅ Good | Limited | ✅ Good |
| Window Functions | ✅ Yes | ✅ Full support | ✅ Yes | ✅ Yes | ✅ Yes |
| Full-Text Search | ✅ Built-in | ✅ Excellent | ✅ Built-in | Limited | ✅ Built-in |
| Replication | ✅ Master-slave | ✅ Streaming, logical | ✅ Always On | ❌ No | ✅ Data Guard |
| Pricing | Free | Free | Paid (Express free) | Free | Expensive |

### MySQL

**Pros:**
- Very fast for simple read-heavy workloads
- Huge community and ecosystem
- Easy to set up and use
- Powers WordPress, Facebook, Twitter

**Cons:**
- Weaker at complex queries compared to PostgreSQL
- Some SQL standard deviations
- Transaction support varies by storage engine

\`\`\`sql
-- MySQL specific: LIMIT with OFFSET
SELECT * FROM users LIMIT 10 OFFSET 20;

-- MySQL specific: IF function
SELECT IF(score >= 60, 'Pass', 'Fail') AS result FROM students;
\`\`\`

### PostgreSQL

**Pros:**
- Best SQL standard compliance
- Excellent for complex queries and analytics
- Advanced data types (arrays, JSON, geometric)
- Extensible with custom functions, types, indexes

**Cons:**
- Slightly slower for simple queries than MySQL
- Steeper learning curve
- Less hosting options than MySQL

\`\`\`sql
-- PostgreSQL: Arrays
SELECT ARRAY[1, 2, 3] AS numbers;

-- PostgreSQL: JSONB (binary JSON, indexable)
SELECT data->>'name' FROM users WHERE data @> '{"active": true}';

-- PostgreSQL: Generate series
SELECT generate_series(1, 10) AS n;
\`\`\`

### SQLite

**Pros:**
- Zero configuration, serverless
- Single file database
- Perfect for embedded systems, mobile apps
- Great for testing and prototyping

**Cons:**
- Limited concurrency (single writer)
- No user management
- Not suitable for high-traffic web apps

\`\`\`sql
-- SQLite: Entire database in one file
-- Connection: sqlite3 myapp.db

-- SQLite: Type affinity (flexible typing)
CREATE TABLE items (
    id INTEGER PRIMARY KEY,  -- Auto-increment
    data TEXT
);
\`\`\`

### SQL Server

**Pros:**
- Tight Windows/Azure integration
- Excellent tooling (SSMS)
- Strong enterprise features
- Good BI integration

**Cons:**
- Primarily Windows-focused
- Expensive licensing
- Some SQL dialect differences

\`\`\`sql
-- SQL Server: TOP instead of LIMIT
SELECT TOP 10 * FROM users;

-- SQL Server: String concatenation
SELECT first_name + ' ' + last_name AS full_name FROM employees;
\`\`\`

---

> 💡 **Choosing an RDBMS:** For web apps, MySQL or PostgreSQL. For embedded/mobile, SQLite. For enterprise Windows, SQL Server. For complex analytics, PostgreSQL.`,
          resources: [
            { label: "DB-Engines Ranking", url: "https://db-engines.com/en/ranking/relational+dbms", type: "article" },
          ],
          quiz: [
            { q: "Which RDBMS is serverless and stores the database in a single file?", options: ["MySQL", "PostgreSQL", "SQLite", "Oracle"], answer: 2, explanation: "SQLite is a self-contained, serverless database engine that stores the entire database in a single file." },
            { q: "Which database has the best SQL standard compliance and JSONB support?", options: ["MySQL", "PostgreSQL", "SQL Server", "SQLite"], answer: 1, explanation: "PostgreSQL is known for best SQL standard compliance and has excellent JSONB support with indexing capabilities." },
          ],
        },
        {
          id: "sql_m1_t4",
          title: "Installing and Setting Up a SQL Environment",
          difficulty: "Easy",
          readTime: 10,
          content: `## Installing and Setting Up a SQL Environment

### Option 1: MySQL Installation

**Windows (using XAMPP):**
1. Download XAMPP from apachefriends.org
2. Install and start MySQL from XAMPP Control Panel
3. Access phpMyAdmin at http://localhost/phpmyadmin

**Mac (using Homebrew):**
\`\`\`bash
brew install mysql
brew services start mysql
mysql_secure_installation
mysql -u root -p
\`\`\`

**Linux (Ubuntu/Debian):**
\`\`\`bash
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation
sudo mysql -u root -p
\`\`\`

### Option 2: PostgreSQL Installation

**All platforms (using official installer):**
1. Download from postgresql.org/download
2. Run installer, set password for 'postgres' user
3. Access via pgAdmin or command line

\`\`\`bash
# Mac
brew install postgresql
brew services start postgresql
psql postgres

# Linux
sudo apt install postgresql
sudo -u postgres psql
\`\`\`

### Option 3: SQLite (Easiest)

\`\`\`bash
# Mac/Linux (usually pre-installed)
sqlite3 mydb.sqlite

# Create a table and insert data immediately
sqlite> CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);
sqlite> INSERT INTO users VALUES (1, 'Alice');
sqlite> .exit
\`\`\`

### GUI Tools

| Tool | Databases Supported | Cost |
|------|---------------------|------|
| MySQL Workbench | MySQL | Free |
| pgAdmin | PostgreSQL | Free |
| DBeaver | All major DBs | Free (Community) |
| DataGrip | All major DBs | Paid (JetBrains) |
| TablePlus | All major DBs | Freemium |

### Your First SQL Query

\`\`\`sql
-- Create a database
CREATE DATABASE learning_sql;

-- Select the database
USE learning_sql;

-- Create a table
CREATE TABLE greetings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    message VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert data
INSERT INTO greetings (message) VALUES ('Hello, SQL!');

-- Query data
SELECT * FROM greetings;
\`\`\`

**Expected output:**

| id | message | created_at |
|----|---------|------------|
| 1 | Hello, SQL! | 2024-03-15 10:30:00 |

### Online SQL Playgrounds

For practicing without installation:
- **SQLFiddle** (sqlfiddle.com)
- **DB Fiddle** (db-fiddle.com)
- **SQL Online IDE** (sqltutorial.org/seeit)

---

> 💡 **Recommendation:** Start with SQLite for learning — zero setup, just type and learn. Move to PostgreSQL when building real applications.`,
          resources: [
            { label: "MySQL Installation Guide", url: "https://dev.mysql.com/doc/mysql-installation-excerpt/8.0/en/", type: "article" },
            { label: "DB Fiddle - Online SQL", url: "https://www.db-fiddle.com/", type: "article" },
          ],
          quiz: [
            { q: "Which tool would you use to manage multiple database types from one interface?", options: ["MySQL Workbench", "pgAdmin", "DBeaver", "phpMyAdmin"], answer: 2, explanation: "DBeaver is a universal database tool that supports MySQL, PostgreSQL, SQLite, Oracle, SQL Server, and many more." },
          ],
        },
        {
          id: "sql_m1_t5",
          title: "SQL Statement Categories",
          difficulty: "Easy",
          readTime: 8,
          content: `## SQL Statement Categories

SQL statements are grouped into five categories based on their purpose:

### DDL — Data Definition Language

**Purpose:** Define and modify database structure (schema).

| Command | Purpose |
|---------|---------|
| CREATE | Create database, table, index, view |
| ALTER | Modify existing structure |
| DROP | Delete objects |
| TRUNCATE | Remove all rows, reset auto-increment |
| RENAME | Rename objects |

\`\`\`sql
CREATE TABLE products (id INT PRIMARY KEY, name VARCHAR(100));
ALTER TABLE products ADD COLUMN price DECIMAL(10,2);
DROP TABLE products;
\`\`\`

### DML — Data Manipulation Language

**Purpose:** Manipulate data within tables.

| Command | Purpose |
|---------|---------|
| INSERT | Add new rows |
| UPDATE | Modify existing rows |
| DELETE | Remove rows |
| MERGE | Insert or update (upsert) |

\`\`\`sql
INSERT INTO products VALUES (1, 'Laptop', 999.99);
UPDATE products SET price = 899.99 WHERE id = 1;
DELETE FROM products WHERE id = 1;
\`\`\`

### DQL — Data Query Language

**Purpose:** Query and retrieve data.

| Command | Purpose |
|---------|---------|
| SELECT | Retrieve data from tables |

\`\`\`sql
SELECT name, price FROM products WHERE price > 100 ORDER BY price DESC;
\`\`\`

> Some classifications merge DQL into DML since SELECT doesn't modify data.

### DCL — Data Control Language

**Purpose:** Control access and permissions.

| Command | Purpose |
|---------|---------|
| GRANT | Give privileges to users |
| REVOKE | Remove privileges |

\`\`\`sql
GRANT SELECT, INSERT ON products TO 'app_user'@'localhost';
REVOKE INSERT ON products FROM 'app_user'@'localhost';
\`\`\`

### TCL — Transaction Control Language

**Purpose:** Manage transactions.

| Command | Purpose |
|---------|---------|
| BEGIN / START TRANSACTION | Start a transaction |
| COMMIT | Save changes permanently |
| ROLLBACK | Undo changes |
| SAVEPOINT | Create a point to rollback to |

\`\`\`sql
START TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;  -- Both updates succeed together or fail together
\`\`\`

### Summary Table

| Category | Commands | Affects |
|----------|----------|---------|
| DDL | CREATE, ALTER, DROP, TRUNCATE | Schema |
| DML | INSERT, UPDATE, DELETE, MERGE | Data |
| DQL | SELECT | Data (read-only) |
| DCL | GRANT, REVOKE | Permissions |
| TCL | COMMIT, ROLLBACK, SAVEPOINT | Transactions |

---

> 💡 **Interview Question:** "What's the difference between DELETE and TRUNCATE?"
> - DELETE is DML, can have WHERE clause, can be rolled back, slower
> - TRUNCATE is DDL, removes all rows, resets auto-increment, faster, usually can't be rolled back`,
          resources: [
            { label: "SQL Commands Overview", url: "https://www.w3schools.com/sql/sql_syntax.asp", type: "article" },
          ],
          quiz: [
            { q: "Which category does the INSERT statement belong to?", options: ["DDL", "DML", "DCL", "TCL"], answer: 1, explanation: "INSERT is a Data Manipulation Language (DML) command used to add new rows to a table." },
            { q: "What is the main difference between DROP and TRUNCATE?", options: ["DROP removes data, TRUNCATE removes structure", "DROP removes structure, TRUNCATE removes only data", "They are the same", "DROP is faster"], answer: 1, explanation: "DROP removes the entire table structure. TRUNCATE removes all data but keeps the table structure intact." },
            { q: "Which command would you use to give a user permission to read a table?", options: ["ALLOW", "PERMIT", "GRANT", "ENABLE"], answer: 2, explanation: "GRANT is the DCL command used to give privileges like SELECT, INSERT, UPDATE to users." },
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
          title: "CREATE Statement",
          difficulty: "Easy",
          readTime: 10,
          content: `## CREATE Statement

The CREATE statement defines new database objects.

### CREATE DATABASE

\`\`\`sql
-- Create a database
CREATE DATABASE company_db;

-- MySQL: with character set
CREATE DATABASE company_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- PostgreSQL: with encoding
CREATE DATABASE company_db
WITH ENCODING 'UTF8'
LC_COLLATE = 'en_US.UTF-8';

-- Use the database
USE company_db;  -- MySQL
\\c company_db   -- PostgreSQL (in psql)
\`\`\`

### CREATE TABLE

\`\`\`sql
-- Basic table
CREATE TABLE employees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    salary DECIMAL(10, 2) DEFAULT 0.00,
    department_id INT,
    hire_date DATE DEFAULT (CURRENT_DATE),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
\`\`\`

### CREATE TABLE with Foreign Keys

\`\`\`sql
-- First, create the referenced table
CREATE TABLE departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    budget DECIMAL(15, 2)
);

-- Then create table with foreign key
CREATE TABLE employees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    department_id INT,
    FOREIGN KEY (department_id) REFERENCES departments(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);
\`\`\`

### CREATE TABLE AS (Copy Table)

\`\`\`sql
-- Copy structure and data
CREATE TABLE employees_backup AS
SELECT * FROM employees;

-- Copy structure only (no data)
CREATE TABLE employees_template AS
SELECT * FROM employees WHERE 1=0;

-- Copy with transformation
CREATE TABLE senior_employees AS
SELECT id, name, salary * 1.1 AS adjusted_salary
FROM employees
WHERE hire_date < '2020-01-01';
\`\`\`

### CREATE INDEX

\`\`\`sql
-- Single column index
CREATE INDEX idx_employee_email ON employees(email);

-- Composite index
CREATE INDEX idx_employee_dept_date ON employees(department_id, hire_date);

-- Unique index
CREATE UNIQUE INDEX idx_unique_email ON employees(email);
\`\`\`

### CREATE VIEW

\`\`\`sql
CREATE VIEW active_employees AS
SELECT id, first_name, last_name, department_id
FROM employees
WHERE is_active = TRUE;

-- Query the view like a table
SELECT * FROM active_employees WHERE department_id = 2;
\`\`\`

### IF NOT EXISTS

\`\`\`sql
-- Avoid error if object already exists
CREATE DATABASE IF NOT EXISTS company_db;
CREATE TABLE IF NOT EXISTS employees (...);
\`\`\`

---

> 💡 **Best Practice:** Always use IF NOT EXISTS for scripts that might run multiple times. It makes your DDL idempotent.`,
          resources: [
            { label: "CREATE TABLE - W3Schools", url: "https://www.w3schools.com/sql/sql_create_table.asp", type: "article" },
          ],
          quiz: [
            { q: "What does AUTO_INCREMENT do?", options: ["Increases salary automatically", "Generates unique sequential IDs", "Auto-updates timestamps", "Increments all numeric columns"], answer: 1, explanation: "AUTO_INCREMENT automatically generates a unique sequential integer for new rows, commonly used for primary keys." },
            { q: "What happens with ON DELETE SET NULL for a foreign key?", options: ["Deletes the child rows", "Prevents deletion", "Sets FK column to NULL in child", "Throws an error"], answer: 2, explanation: "ON DELETE SET NULL sets the foreign key column to NULL in child rows when the referenced parent row is deleted." },
          ],
        },
        {
          id: "sql_m2_t2",
          title: "SQL Data Types",
          difficulty: "Medium",
          readTime: 12,
          content: `## SQL Data Types

Choosing the right data type is crucial for storage efficiency, query performance, and data integrity.

### Numeric Types

| Type | Storage | Range | Use Case |
|------|---------|-------|----------|
| TINYINT | 1 byte | -128 to 127 | Flags, small counts |
| SMALLINT | 2 bytes | -32,768 to 32,767 | Age, small IDs |
| INT/INTEGER | 4 bytes | ±2.1 billion | General purpose IDs |
| BIGINT | 8 bytes | ±9.2 quintillion | Large IDs, timestamps |
| DECIMAL(p,s) | Variable | Exact precision | Money, financials |
| FLOAT | 4 bytes | ~7 decimal digits | Scientific data |
| DOUBLE | 8 bytes | ~15 decimal digits | High-precision floats |

> ⚠️ **Never use FLOAT for money** — floating point rounding causes errors. Use DECIMAL(10,2) instead.

### String Types

| Type | Max Size | Use Case |
|------|----------|----------|
| CHAR(n) | 255 bytes | Fixed-length (country codes, gender) |
| VARCHAR(n) | 65,535 bytes | Variable-length text |
| TEXT | 65,535 chars | Long text (articles, descriptions) |
| MEDIUMTEXT | ~16 MB | Large documents |
| LONGTEXT | ~4 GB | Very large text |
| BLOB | 65,535 bytes | Binary data (images, files) |
| TINYTEXT | 255 chars | Short notes |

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
| DATE | YYYY-MM-DD | 3 bytes | 2024-03-15 |
| TIME | HH:MM:SS | 3 bytes | 14:30:00 |
| DATETIME | YYYY-MM-DD HH:MM:SS | 8 bytes | 2024-03-15 14:30:00 |
| TIMESTAMP | YYYY-MM-DD HH:MM:SS | 4 bytes | Stored as UTC |
| YEAR | YYYY | 1 byte | 2024 |

**DATETIME vs TIMESTAMP:**
- DATETIME stores exact value as-is (timezone-naive)
- TIMESTAMP stores UTC, converts to session timezone; max 2038-01-19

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

INSERT INTO products VALUES (1, 'Laptop', '{"ram": 16, "storage": 512}');

-- Query JSON in MySQL
SELECT JSON_EXTRACT(attributes, '$.ram') AS ram_gb FROM products;

-- Query JSONB in PostgreSQL (faster, indexable)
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
            { q: "What is the maximum date value a TIMESTAMP can store in MySQL?", options: ["9999-12-31", "2038-01-19", "2099-12-31", "Unlimited"], answer: 1, explanation: "MySQL TIMESTAMP is stored as a 32-bit signed integer (Unix time), so it overflows after 2038-01-19 (Year 2038 problem)." },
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
CREATE TABLE users (
    email VARCHAR(100) UNIQUE
);

-- Multiple columns unique together
CREATE TABLE enrollment (
    student_id INT,
    course_id INT,
    UNIQUE (student_id, course_id)  -- same combo can't repeat
);
\`\`\`

#### PRIMARY KEY
\`\`\`sql
-- Single column
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT
);

-- Composite primary key
CREATE TABLE order_items (
    order_id INT,
    product_id INT,
    PRIMARY KEY (order_id, product_id)
);
\`\`\`

#### FOREIGN KEY
\`\`\`sql
CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
        ON DELETE CASCADE     -- delete orders when customer deleted
        ON UPDATE CASCADE     -- update FK when customer ID changes
);
\`\`\`

**Referential Actions:**
| Action | On Delete | On Update |
|--------|-----------|-----------|
| CASCADE | Delete child rows | Update FK values |
| SET NULL | Set FK to NULL | Set FK to NULL |
| SET DEFAULT | Set FK to default | Set FK to default |
| RESTRICT | Prevent deletion | Prevent update |
| NO ACTION | Same as RESTRICT | Same as RESTRICT |

#### CHECK
\`\`\`sql
CREATE TABLE employees (
    age INT CHECK (age >= 18 AND age <= 100),
    salary DECIMAL(10,2) CHECK (salary > 0),
    status VARCHAR(20) CHECK (status IN ('active', 'inactive', 'pending'))
);
\`\`\`

#### DEFAULT
\`\`\`sql
CREATE TABLE orders (
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    quantity INT DEFAULT 1
);
\`\`\`

### Adding Constraints to Existing Tables

\`\`\`sql
-- Add NOT NULL
ALTER TABLE users MODIFY email VARCHAR(100) NOT NULL;

-- Add UNIQUE
ALTER TABLE users ADD CONSTRAINT uq_email UNIQUE (email);

-- Add FOREIGN KEY
ALTER TABLE orders
ADD CONSTRAINT fk_customer
FOREIGN KEY (customer_id) REFERENCES customers(id);

-- Add CHECK
ALTER TABLE employees ADD CONSTRAINT chk_salary CHECK (salary > 0);

-- Drop constraint
ALTER TABLE users DROP CONSTRAINT uq_email;
\`\`\`

---

> 💡 **Best Practice:** Name your constraints (e.g., fk_customer, chk_salary) — it makes them easier to modify or drop later.`,
          resources: [
            { label: "SQL Constraints - W3Schools", url: "https://www.w3schools.com/sql/sql_constraints.asp", type: "article" },
          ],
          quiz: [
            { q: "What does ON DELETE CASCADE do?", options: ["Prevents parent deletion", "Deletes child rows automatically", "Sets child FK to NULL", "Throws an error"], answer: 1, explanation: "ON DELETE CASCADE automatically deletes all child rows when the parent row is deleted." },
            { q: "Can a column have both UNIQUE and NULL constraints?", options: ["No, they conflict", "Yes, UNIQUE allows one NULL", "Yes, UNIQUE allows multiple NULLs", "Depends on the database"], answer: 3, explanation: "It depends on the database. MySQL allows multiple NULLs in UNIQUE columns; PostgreSQL allows multiple NULLs; SQL Server allows only one NULL." },
          ],
        },
        {
          id: "sql_m2_t4",
          title: "ALTER Statement",
          difficulty: "Medium",
          readTime: 8,
          content: `## ALTER Statement

ALTER modifies existing database objects without dropping them.

### ADD Column
\`\`\`sql
-- Add single column
ALTER TABLE employees ADD COLUMN middle_name VARCHAR(50);

-- Add with constraints
ALTER TABLE employees ADD COLUMN bonus DECIMAL(10,2) DEFAULT 0 NOT NULL;

-- Add multiple columns (MySQL)
ALTER TABLE employees
    ADD COLUMN phone VARCHAR(20),
    ADD COLUMN address TEXT;
\`\`\`

### DROP Column
\`\`\`sql
ALTER TABLE employees DROP COLUMN middle_name;

-- MySQL: Drop multiple
ALTER TABLE employees
    DROP COLUMN phone,
    DROP COLUMN address;
\`\`\`

### MODIFY/ALTER Column
\`\`\`sql
-- Change data type (MySQL)
ALTER TABLE employees MODIFY COLUMN salary DECIMAL(12,2);

-- Change data type (PostgreSQL)
ALTER TABLE employees ALTER COLUMN salary TYPE DECIMAL(12,2);

-- Add NOT NULL (MySQL)
ALTER TABLE employees MODIFY COLUMN email VARCHAR(100) NOT NULL;

-- Add NOT NULL (PostgreSQL)
ALTER TABLE employees ALTER COLUMN email SET NOT NULL;

-- Remove NOT NULL (PostgreSQL)
ALTER TABLE employees ALTER COLUMN phone DROP NOT NULL;

-- Change default value
ALTER TABLE employees ALTER COLUMN status SET DEFAULT 'active';
\`\`\`

### RENAME Column
\`\`\`sql
-- MySQL 8.0+
ALTER TABLE employees RENAME COLUMN fname TO first_name;

-- PostgreSQL
ALTER TABLE employees RENAME COLUMN fname TO first_name;

-- Older MySQL (change type required)
ALTER TABLE employees CHANGE fname first_name VARCHAR(50);
\`\`\`

### RENAME Table
\`\`\`sql
-- Standard SQL
ALTER TABLE employees RENAME TO staff;

-- MySQL alternative
RENAME TABLE employees TO staff;
\`\`\`

### Add/Drop Constraints
\`\`\`sql
-- Add primary key
ALTER TABLE users ADD PRIMARY KEY (id);

-- Add unique constraint
ALTER TABLE users ADD CONSTRAINT uq_email UNIQUE (email);

-- Add foreign key
ALTER TABLE orders ADD CONSTRAINT fk_customer 
    FOREIGN KEY (customer_id) REFERENCES customers(id);

-- Drop constraint
ALTER TABLE orders DROP CONSTRAINT fk_customer;
ALTER TABLE orders DROP FOREIGN KEY fk_customer;  -- MySQL
\`\`\`

### Add/Drop Index
\`\`\`sql
-- Create index
CREATE INDEX idx_name ON employees(last_name);

-- Drop index
DROP INDEX idx_name ON employees;  -- MySQL
DROP INDEX idx_name;                -- PostgreSQL
\`\`\`

---

> ⚠️ **Warning:** ALTER TABLE can be slow and lock the table on large tables. In production, consider using online schema change tools like pt-online-schema-change (MySQL) or pg_repack (PostgreSQL).`,
          resources: [
            { label: "ALTER TABLE - MySQL", url: "https://dev.mysql.com/doc/refman/8.0/en/alter-table.html", type: "article" },
          ],
          quiz: [
            { q: "How do you change a column's data type in PostgreSQL?", options: ["MODIFY COLUMN", "ALTER COLUMN ... TYPE", "CHANGE COLUMN", "UPDATE COLUMN"], answer: 1, explanation: "PostgreSQL uses ALTER COLUMN column_name TYPE new_type syntax to change data types." },
            { q: "What is a risk of running ALTER TABLE on a large production table?", options: ["Data loss", "Table lock/downtime", "Index corruption", "Permission changes"], answer: 1, explanation: "ALTER TABLE can lock the table during modification, causing downtime. Large tables may take minutes or hours to alter." },
          ],
        },
        {
          id: "sql_m2_t5",
          title: "DROP and TRUNCATE Statements",
          difficulty: "Easy",
          readTime: 6,
          content: `## DROP and TRUNCATE Statements

Both remove data, but they work very differently.

### DROP TABLE
\`\`\`sql
-- Remove table completely (structure + data)
DROP TABLE employees;

-- Safe drop (no error if doesn't exist)
DROP TABLE IF EXISTS employees;

-- Drop multiple tables
DROP TABLE table1, table2, table3;

-- MySQL: Drop with foreign keys (dangerous!)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE employees;
SET FOREIGN_KEY_CHECKS = 1;
\`\`\`

### DROP DATABASE
\`\`\`sql
DROP DATABASE company_db;
DROP DATABASE IF EXISTS company_db;
\`\`\`

### TRUNCATE TABLE
\`\`\`sql
-- Remove all rows, keep structure
TRUNCATE TABLE employees;

-- MySQL: Reset auto-increment
TRUNCATE TABLE employees;
-- Auto-increment resets to 1

-- PostgreSQL: Restart identity
TRUNCATE TABLE employees RESTART IDENTITY;
\`\`\`

### DELETE vs TRUNCATE vs DROP

| Feature | DELETE | TRUNCATE | DROP |
|---------|--------|----------|------|
| Removes | Specified rows | All rows | Entire table |
| WHERE clause | ✅ Yes | ❌ No | ❌ N/A |
| Can rollback | ✅ Yes | ⚠️ Usually no | ❌ No |
| Fires triggers | ✅ Yes | ❌ No | ❌ No |
| Auto-increment | Keeps value | Resets | N/A |
| Speed | Slow (logged) | Fast | Fast |
| Frees space | ❌ No | ✅ Yes | ✅ Yes |
| Needs permission | DELETE | DROP or TRUNCATE | DROP |

### When to Use Which

\`\`\`sql
-- DELETE: Remove specific rows, need triggers, want rollback
DELETE FROM orders WHERE status = 'cancelled' AND year < 2020;

-- TRUNCATE: Clear table for reload, don't need WHERE, want speed
TRUNCATE TABLE temp_import_data;

-- DROP: Remove table entirely, recreate with new schema
DROP TABLE old_schema_employees;
\`\`\`

### Safe Practices

\`\`\`sql
-- Always use transactions for DELETE
START TRANSACTION;
DELETE FROM employees WHERE department_id = 5;
-- Verify count: SELECT COUNT(*) FROM employees;
ROLLBACK;  -- or COMMIT if correct

-- Never run TRUNCATE/DROP without double-checking
-- TRUNCATE TABLE production_data;  -- Think twice!
\`\`\`

---

> ⚠️ **Production Warning:** TRUNCATE and DROP cannot be rolled back in most databases. Always backup before running these commands on production data.`,
          resources: [
            { label: "DROP vs TRUNCATE vs DELETE", url: "https://stackoverflow.com/questions/139630/difference-between-truncate-and-delete", type: "article" },
          ],
          quiz: [
            { q: "Which statement can be rolled back in a transaction?", options: ["TRUNCATE", "DROP", "DELETE", "All of them"], answer: 2, explanation: "DELETE is a DML command that can be rolled back within a transaction. TRUNCATE and DROP are DDL commands that auto-commit in most databases." },
            { q: "What happens to auto-increment values after TRUNCATE?", options: ["Keeps current value", "Resets to 1", "Increments by 1", "Sets to NULL"], answer: 1, explanation: "TRUNCATE resets the auto-increment counter back to 1 (or the defined seed value)." },
          ],
        },
        {
          id: "sql_m2_t6",
          title: "RENAME and COMMENT Statements",
          difficulty: "Easy",
          readTime: 5,
          content: `## RENAME and COMMENT Statements

### RENAME Statement

\`\`\`sql
-- Rename table (MySQL)
RENAME TABLE old_name TO new_name;
RENAME TABLE employees TO staff, customers TO clients;

-- Rename table (Standard SQL/PostgreSQL)
ALTER TABLE old_name RENAME TO new_name;

-- Rename column
ALTER TABLE employees RENAME COLUMN fname TO first_name;

-- Rename database (MySQL)
-- No direct command! Must export, create new DB, import

-- Rename index (PostgreSQL)
ALTER INDEX old_index_name RENAME TO new_index_name;
\`\`\`

### COMMENT Statement

Comments document your schema — extremely helpful for teams.

\`\`\`sql
-- Table comment (MySQL)
CREATE TABLE employees (
    id INT PRIMARY KEY
) COMMENT = 'Stores all employee records';

-- Column comment (MySQL)
CREATE TABLE orders (
    id INT PRIMARY KEY,
    status ENUM('pending','shipped','delivered') 
        COMMENT 'Current order fulfillment status'
);

-- Add comment to existing table
ALTER TABLE employees COMMENT = 'Updated: includes contractors';

-- Add comment to existing column (MySQL)
ALTER TABLE orders MODIFY COLUMN status VARCHAR(20) 
    COMMENT 'Order status: pending, processing, shipped, delivered';
\`\`\`

\`\`\`sql
-- PostgreSQL: COMMENT ON
COMMENT ON TABLE employees IS 'Stores all employee records';
COMMENT ON COLUMN employees.salary IS 'Annual salary in USD';
COMMENT ON INDEX idx_email IS 'Unique index for fast email lookup';

-- View comments (PostgreSQL)
SELECT obj_description('employees'::regclass) AS table_comment;
\`\`\`

### SQL Comments in Code

\`\`\`sql
-- Single line comment (standard)
SELECT * FROM users; -- inline comment

/* Multi-line
   comment block */
SELECT * FROM orders;

# MySQL also supports hash comments
SELECT * FROM products;  # MySQL only
\`\`\`

### Why Comments Matter

\`\`\`sql
-- Bad: No context
CREATE TABLE txn (
    a INT,
    b DECIMAL(10,2),
    c VARCHAR(10)
);

-- Good: Self-documenting
CREATE TABLE transactions (
    id INT PRIMARY KEY AUTO_INCREMENT 
        COMMENT 'Unique transaction ID',
    amount DECIMAL(10,2) NOT NULL 
        COMMENT 'Transaction amount in USD',
    status VARCHAR(10) DEFAULT 'pending' 
        COMMENT 'pending|completed|failed'
) COMMENT = 'Financial transactions log';
\`\`\`

---

> 💡 **Best Practice:** Always add COMMENT to columns with non-obvious meanings, ENUMs, status codes, or business-specific abbreviations.`,
          resources: [
            { label: "MySQL RENAME TABLE", url: "https://dev.mysql.com/doc/refman/8.0/en/rename-table.html", type: "article" },
          ],
          quiz: [
            { q: "How do you add a comment to an existing column in PostgreSQL?", options: ["ALTER COLUMN ... COMMENT", "COMMENT ON COLUMN ... IS", "ADD COMMENT TO", "SET COMMENT"], answer: 1, explanation: "PostgreSQL uses COMMENT ON COLUMN table.column IS 'description' syntax." },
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

### SELECT Syntax
\`\`\`sql
SELECT column1, column2, ...
FROM table_name
WHERE condition
ORDER BY column
LIMIT n;
\`\`\`

### SELECT * vs Specific Columns
\`\`\`sql
-- Select all columns (avoid in production)
SELECT * FROM employees;

-- Select specific columns (preferred)
SELECT first_name, last_name, email FROM employees;
\`\`\`

> ⚠️ **Avoid SELECT * in production** — it fetches unnecessary data, breaks when columns change, and prevents index-only scans.

### Column Aliases
\`\`\`sql
SELECT 
    first_name AS "First Name",
    last_name AS surname,
    salary * 12 AS annual_salary
FROM employees;
\`\`\`

### DISTINCT — Remove Duplicates
\`\`\`sql
-- Get unique departments
SELECT DISTINCT department_id FROM employees;

-- Multiple columns (unique combinations)
SELECT DISTINCT department_id, job_title FROM employees;

-- Count distinct values
SELECT COUNT(DISTINCT department_id) FROM employees;
\`\`\`

### Expressions and Calculations
\`\`\`sql
SELECT 
    name,
    price,
    quantity,
    price * quantity AS total,
    price * quantity * 0.1 AS tax
FROM order_items;

-- String concatenation
SELECT CONCAT(first_name, ' ', last_name) AS full_name FROM employees;

-- PostgreSQL: ||
SELECT first_name || ' ' || last_name AS full_name FROM employees;
\`\`\`

### CASE Expression
\`\`\`sql
SELECT 
    name,
    salary,
    CASE 
        WHEN salary >= 100000 THEN 'High'
        WHEN salary >= 50000 THEN 'Medium'
        ELSE 'Low'
    END AS salary_band
FROM employees;
\`\`\`

### NULL Handling
\`\`\`sql
-- COALESCE: return first non-null
SELECT COALESCE(phone, email, 'No contact') AS contact FROM users;

-- IFNULL (MySQL) / ISNULL (SQL Server)
SELECT IFNULL(phone, 'N/A') AS phone FROM users;

-- NULLIF: return NULL if values equal
SELECT NULLIF(score, 0) AS score FROM tests;  -- avoid division by zero
\`\`\`

---

> 💡 **Interview Tip:** Always use column aliases for calculated fields and complex expressions — it makes output readable and reusable in ORDER BY.`,
          resources: [
            { label: "SELECT Statement", url: "https://www.w3schools.com/sql/sql_select.asp", type: "article" },
          ],
          quiz: [
            { q: "Why should you avoid SELECT * in production code?", options: ["It's slower than naming columns", "It fetches unnecessary data and breaks if schema changes", "It doesn't work with indexes", "All of the above"], answer: 3, explanation: "SELECT * fetches all columns (wasteful), breaks if columns are added/removed, and prevents index-only scans. Always specify the columns you need." },
            { q: "What does DISTINCT do when applied to multiple columns?", options: ["Returns unique values for each column separately", "Returns unique combinations of all listed columns", "Returns the first unique row", "Throws an error"], answer: 1, explanation: "DISTINCT on multiple columns returns rows where the combination of all specified columns is unique." },
          ],
        },
        {
          id: "sql_m3_t3",
          title: "UPDATE Statement",
          difficulty: "Easy",
          readTime: 6,
          content: `## UPDATE Statement

UPDATE modifies existing records in a table.

### Basic UPDATE
\`\`\`sql
-- Update single column
UPDATE employees SET salary = 75000 WHERE id = 5;

-- Update multiple columns
UPDATE employees 
SET 
    salary = 80000,
    department_id = 3,
    updated_at = CURRENT_TIMESTAMP
WHERE id = 5;
\`\`\`

> ⚠️ **Always include WHERE clause** — UPDATE without WHERE affects ALL rows!

### UPDATE with Calculations
\`\`\`sql
-- 10% raise for everyone in department 2
UPDATE employees 
SET salary = salary * 1.10
WHERE department_id = 2;

-- Decrement stock quantity
UPDATE products 
SET stock = stock - 1 
WHERE id = 101 AND stock > 0;
\`\`\`

### UPDATE with Subquery
\`\`\`sql
-- Set salary to department average
UPDATE employees e
SET salary = (
    SELECT AVG(salary) FROM employees 
    WHERE department_id = e.department_id
);

-- Update based on another table
UPDATE orders o
SET total_amount = (
    SELECT SUM(price * quantity)
    FROM order_items oi
    WHERE oi.order_id = o.id
);
\`\`\`

### UPDATE with JOIN (MySQL)
\`\`\`sql
UPDATE employees e
JOIN departments d ON e.department_id = d.id
SET e.salary = e.salary * 1.05
WHERE d.name = 'Engineering';
\`\`\`

### UPDATE with JOIN (PostgreSQL)
\`\`\`sql
UPDATE employees
SET salary = salary * 1.05
FROM departments
WHERE employees.department_id = departments.id
  AND departments.name = 'Engineering';
\`\`\`

### Safe UPDATE Practices
\`\`\`sql
-- Always use a transaction
START TRANSACTION;
UPDATE products SET price = price * 0.9 WHERE category = 'Clearance';
-- Check: SELECT * FROM products WHERE category = 'Clearance';
ROLLBACK;  -- if wrong
-- COMMIT;  -- if correct

-- Limit rows updated (MySQL)
UPDATE users SET status = 'inactive' WHERE last_login < '2023-01-01' LIMIT 1000;
\`\`\`

---

> 💡 **Best Practice:** Run SELECT with the same WHERE clause before UPDATE to preview affected rows.`,
          resources: [
            { label: "UPDATE Statement", url: "https://www.w3schools.com/sql/sql_update.asp", type: "article" },
          ],
          quiz: [
            { q: "What happens if you run UPDATE without a WHERE clause?", options: ["Error is thrown", "First row is updated", "All rows are updated", "No rows are updated"], answer: 2, explanation: "UPDATE without WHERE modifies ALL rows in the table — this is usually a critical mistake." },
            { q: "How can you preview which rows an UPDATE will affect?", options: ["Use UPDATE ... PREVIEW", "Run SELECT with the same WHERE", "Use EXPLAIN UPDATE", "Check the logs"], answer: 1, explanation: "Run SELECT * FROM table WHERE <same condition> to see exactly which rows will be affected before running UPDATE." },
          ],
        },
        {
          id: "sql_m3_t4",
          title: "DELETE Statement",
          difficulty: "Easy",
          readTime: 6,
          content: `## DELETE Statement

DELETE removes rows from a table.

### Basic DELETE
\`\`\`sql
-- Delete single row
DELETE FROM employees WHERE id = 5;

-- Delete multiple rows
DELETE FROM logs WHERE created_at < '2023-01-01';

-- Delete with multiple conditions
DELETE FROM orders 
WHERE status = 'cancelled' 
  AND created_at < '2023-01-01';
\`\`\`

> ⚠️ **Always use WHERE clause** — DELETE without WHERE removes ALL rows!

### DELETE All Rows
\`\`\`sql
-- Remove all data (logged, can rollback)
DELETE FROM temp_data;

-- Faster for large tables (DDL, usually can't rollback)
TRUNCATE TABLE temp_data;
\`\`\`

### DELETE with Subquery
\`\`\`sql
-- Delete employees not in any active department
DELETE FROM employees
WHERE department_id NOT IN (
    SELECT id FROM departments WHERE is_active = TRUE
);

-- Delete duplicates (keep first)
DELETE e1 FROM employees e1
JOIN employees e2 
ON e1.email = e2.email AND e1.id > e2.id;
\`\`\`

### DELETE with JOIN (MySQL)
\`\`\`sql
DELETE e
FROM employees e
JOIN departments d ON e.department_id = d.id
WHERE d.name = 'Discontinued';
\`\`\`

### DELETE with JOIN (PostgreSQL)
\`\`\`sql
DELETE FROM employees
USING departments
WHERE employees.department_id = departments.id
  AND departments.name = 'Discontinued';
\`\`\`

### Soft Delete Pattern

Instead of hard delete, mark as deleted:
\`\`\`sql
-- Add soft delete columns
ALTER TABLE users ADD COLUMN deleted_at TIMESTAMP NULL;
ALTER TABLE users ADD COLUMN is_deleted BOOLEAN DEFAULT FALSE;

-- Soft delete
UPDATE users SET 
    is_deleted = TRUE,
    deleted_at = CURRENT_TIMESTAMP
WHERE id = 5;

-- Query only active records
SELECT * FROM users WHERE is_deleted = FALSE;

-- Create view for convenience
CREATE VIEW active_users AS
SELECT * FROM users WHERE is_deleted = FALSE;
\`\`\`

### Safe DELETE Practices
\`\`\`sql
-- Use transaction
START TRANSACTION;
DELETE FROM orders WHERE status = 'test';
-- Check count: SELECT COUNT(*) FROM orders WHERE status = 'test';
ROLLBACK;  -- if wrong

-- Limit deletions (MySQL)
DELETE FROM logs WHERE level = 'debug' LIMIT 10000;
\`\`\`

---

> 💡 **Best Practice:** Use soft deletes for user-facing data (orders, accounts). Use hard deletes for logs, temp tables, and system data.`,
          resources: [
            { label: "DELETE Statement", url: "https://www.w3schools.com/sql/sql_delete.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the advantage of soft delete over hard delete?", options: ["It's faster", "Data can be recovered and audited", "It uses less storage", "It's required by SQL standard"], answer: 1, explanation: "Soft delete marks records as deleted without removing them, allowing recovery, audit trails, and referential integrity." },
            { q: "Which is faster for removing all rows: DELETE or TRUNCATE?", options: ["DELETE", "TRUNCATE", "They're the same", "Depends on indexes"], answer: 1, explanation: "TRUNCATE is faster because it deallocates data pages without logging individual row deletions. DELETE logs each row removal." },
          ],
        },
        {
          id: "sql_m3_t5",
          title: "MERGE Statement (UPSERT)",
          difficulty: "Medium",
          readTime: 8,
          content: `## MERGE Statement (UPSERT)

MERGE combines INSERT and UPDATE into a single atomic operation — often called "upsert" (update or insert).

### MySQL: ON DUPLICATE KEY UPDATE
\`\`\`sql
-- Insert or update if primary key exists
INSERT INTO products (id, name, price, stock)
VALUES (1, 'Laptop', 999.99, 50)
ON DUPLICATE KEY UPDATE
    price = VALUES(price),
    stock = stock + VALUES(stock);

-- Using values from the insert
INSERT INTO page_views (page_id, view_count, last_viewed)
VALUES (101, 1, NOW())
ON DUPLICATE KEY UPDATE
    view_count = view_count + 1,
    last_viewed = NOW();
\`\`\`

### MySQL 8.0: INSERT ... AS
\`\`\`sql
INSERT INTO products (id, name, price)
VALUES (1, 'Laptop', 999.99) AS new_values
ON DUPLICATE KEY UPDATE
    price = new_values.price,
    name = new_values.name;
\`\`\`

### PostgreSQL: ON CONFLICT
\`\`\`sql
-- Upsert on primary key conflict
INSERT INTO products (id, name, price)
VALUES (1, 'Laptop', 999.99)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    price = EXCLUDED.price;

-- Upsert on unique constraint
INSERT INTO users (email, name, last_login)
VALUES ('alice@example.com', 'Alice', NOW())
ON CONFLICT (email) DO UPDATE SET
    last_login = EXCLUDED.last_login;

-- Do nothing on conflict
INSERT INTO tags (name)
VALUES ('javascript')
ON CONFLICT (name) DO NOTHING;
\`\`\`

### Standard SQL: MERGE
\`\`\`sql
-- SQL Server / Oracle syntax
MERGE INTO target_table AS target
USING source_table AS source
ON target.id = source.id
WHEN MATCHED THEN
    UPDATE SET 
        target.name = source.name,
        target.price = source.price
WHEN NOT MATCHED THEN
    INSERT (id, name, price)
    VALUES (source.id, source.name, source.price)
WHEN NOT MATCHED BY SOURCE THEN
    DELETE;
\`\`\`

### Practical Examples

\`\`\`sql
-- Inventory sync
INSERT INTO inventory (sku, quantity, warehouse_id)
VALUES ('SKU001', 100, 1)
ON CONFLICT (sku, warehouse_id) DO UPDATE SET
    quantity = EXCLUDED.quantity,
    updated_at = NOW();

-- User activity tracking
INSERT INTO user_stats (user_id, login_count, last_login)
VALUES (42, 1, NOW())
ON CONFLICT (user_id) DO UPDATE SET
    login_count = user_stats.login_count + 1,
    last_login = EXCLUDED.last_login;
\`\`\`

### Bulk Upsert
\`\`\`sql
-- PostgreSQL: Bulk upsert with multiple values
INSERT INTO products (id, name, price)
VALUES 
    (1, 'Laptop', 999),
    (2, 'Mouse', 29),
    (3, 'Keyboard', 79)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    price = EXCLUDED.price;
\`\`\`

---

> 💡 **Use Case:** Upsert is essential for ETL pipelines, sync operations, and any scenario where you don't know if a record exists.`,
          resources: [
            { label: "PostgreSQL ON CONFLICT", url: "https://www.postgresql.org/docs/current/sql-insert.html", type: "article" },
          ],
          quiz: [
            { q: "What does EXCLUDED refer to in PostgreSQL ON CONFLICT?", options: ["The existing row in the table", "The row being inserted", "The row being deleted", "The primary key value"], answer: 1, explanation: "EXCLUDED is a special table that references the row that was proposed for insertion before the conflict occurred." },
            { q: "When would you use DO NOTHING instead of DO UPDATE?", options: ["When you want to ignore duplicate inserts silently", "When you want to throw an error", "When the conflict is on a foreign key", "When updating is not allowed"], answer: 0, explanation: "DO NOTHING silently ignores rows that conflict, useful when you only want to insert new records without updating existing ones." },
          ],
        },
      ],
    },

    // ─── MODULE 4 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m4",
      title: "Querying Data — SELECT In Depth",
      emoji: "🔍",
      topics: [
        {
          id: "sql_m4_t1",
          title: "WHERE Clause and Filtering",
          difficulty: "Easy",
          readTime: 10,
          content: `## WHERE Clause and Filtering

The WHERE clause filters rows based on conditions.

### Comparison Operators
\`\`\`sql
SELECT * FROM products WHERE price = 99.99;
SELECT * FROM products WHERE price != 99.99;   -- or <>
SELECT * FROM products WHERE price > 50;
SELECT * FROM products WHERE price >= 50;
SELECT * FROM products WHERE price < 100;
SELECT * FROM products WHERE price <= 100;
\`\`\`

### Logical Operators
\`\`\`sql
-- AND: both conditions must be true
SELECT * FROM employees 
WHERE department_id = 2 AND salary > 50000;

-- OR: at least one condition must be true
SELECT * FROM employees 
WHERE department_id = 1 OR department_id = 2;

-- NOT: negate condition
SELECT * FROM employees WHERE NOT is_active;

-- Combining operators (use parentheses!)
SELECT * FROM products 
WHERE (category = 'Electronics' OR category = 'Appliances')
  AND price < 500
  AND stock > 0;
\`\`\`

### BETWEEN
\`\`\`sql
-- Inclusive range
SELECT * FROM orders 
WHERE order_date BETWEEN '2024-01-01' AND '2024-03-31';

-- Equivalent to
SELECT * FROM orders 
WHERE order_date >= '2024-01-01' AND order_date <= '2024-03-31';

-- Numeric range
SELECT * FROM products WHERE price BETWEEN 100 AND 500;
\`\`\`

### IN and NOT IN
\`\`\`sql
-- Check against list of values
SELECT * FROM employees 
WHERE department_id IN (1, 2, 5);

-- Equivalent to multiple ORs
SELECT * FROM employees 
WHERE department_id = 1 OR department_id = 2 OR department_id = 5;

-- NOT IN
SELECT * FROM employees 
WHERE status NOT IN ('terminated', 'suspended');

-- IN with subquery
SELECT * FROM products
WHERE category_id IN (SELECT id FROM categories WHERE is_active = TRUE);
\`\`\`

### LIKE Pattern Matching
\`\`\`sql
-- % matches any sequence of characters
SELECT * FROM users WHERE email LIKE '%@gmail.com';
SELECT * FROM products WHERE name LIKE 'iPhone%';
SELECT * FROM products WHERE name LIKE '%Pro%';

-- _ matches exactly one character
SELECT * FROM products WHERE sku LIKE 'A__-___';  -- A followed by 2 chars, dash, 3 chars

-- Escape special characters
SELECT * FROM posts WHERE content LIKE '%50\\%%';  -- find "50%"

-- Case-insensitive (PostgreSQL)
SELECT * FROM users WHERE name ILIKE '%john%';
\`\`\`

### IS NULL and IS NOT NULL
\`\`\`sql
-- Find rows with NULL values
SELECT * FROM users WHERE phone IS NULL;
SELECT * FROM users WHERE deleted_at IS NULL;

-- Find rows without NULL
SELECT * FROM users WHERE phone IS NOT NULL;

-- Wrong! NULL comparisons with = don't work
SELECT * FROM users WHERE phone = NULL;  -- Always returns 0 rows!
\`\`\`

### Combining Conditions
\`\`\`sql
SELECT * FROM products
WHERE category = 'Electronics'
  AND (price BETWEEN 100 AND 500)
  AND brand IN ('Apple', 'Samsung', 'Sony')
  AND name LIKE '%Pro%'
  AND stock IS NOT NULL
  AND stock > 0;
\`\`\`

---

> 💡 **Performance Tip:** Avoid LIKE '%pattern' (leading wildcard) — it prevents index usage. Use full-text search for such patterns.`,
          resources: [
            { label: "SQL WHERE Clause", url: "https://www.w3schools.com/sql/sql_where.asp", type: "article" },
          ],
          quiz: [
            { q: "Why does WHERE column = NULL not work?", options: ["NULL is not a valid value", "NULL requires special comparison (IS NULL)", "It's a syntax error", "= operator doesn't support strings"], answer: 1, explanation: "NULL represents 'unknown'. Any comparison with NULL (=, !=, <, >) returns NULL/unknown, not TRUE or FALSE. Use IS NULL instead." },
            { q: "What does LIKE '%abc' search for?", options: ["Strings starting with 'abc'", "Strings ending with 'abc'", "Strings containing 'abc'", "Exact match 'abc'"], answer: 1, explanation: "The % at the start matches any characters before 'abc', so it finds strings ending with 'abc'." },
          ],
        },
        {
          id: "sql_m4_t2",
          title: "ORDER BY Clause",
          difficulty: "Easy",
          readTime: 6,
          content: `## ORDER BY Clause

ORDER BY sorts the result set.

### Basic Sorting
\`\`\`sql
-- Ascending (default)
SELECT * FROM employees ORDER BY last_name;
SELECT * FROM employees ORDER BY last_name ASC;

-- Descending
SELECT * FROM employees ORDER BY salary DESC;
\`\`\`

### Multiple Column Sorting
\`\`\`sql
-- Sort by department first, then by salary within each department
SELECT * FROM employees 
ORDER BY department_id ASC, salary DESC;

-- Example: products by category, then price
SELECT * FROM products
ORDER BY category, price DESC;
\`\`\`

### Sort by Column Position
\`\`\`sql
-- Sort by 3rd column in SELECT
SELECT name, category, price FROM products ORDER BY 3 DESC;

-- Not recommended for readability, but useful in UNION queries
SELECT name, price FROM products
UNION
SELECT name, price FROM services
ORDER BY 2;  -- Sort by price (2nd column)
\`\`\`

### Sort by Expression
\`\`\`sql
-- Sort by calculated field
SELECT name, price, quantity, price * quantity AS total
FROM order_items
ORDER BY price * quantity DESC;

-- Or use alias
SELECT name, price * quantity AS total
FROM order_items
ORDER BY total DESC;
\`\`\`

### NULL Sorting
\`\`\`sql
-- Default: NULLs first (PostgreSQL) or last (MySQL)
SELECT * FROM employees ORDER BY manager_id;

-- Control NULL position (PostgreSQL)
SELECT * FROM employees ORDER BY manager_id NULLS FIRST;
SELECT * FROM employees ORDER BY manager_id NULLS LAST;

-- MySQL workaround
SELECT * FROM employees 
ORDER BY manager_id IS NULL, manager_id;
\`\`\`

### Case-Insensitive Sorting
\`\`\`sql
-- MySQL: depends on collation, often case-insensitive by default
SELECT * FROM users ORDER BY username;

-- PostgreSQL: case-sensitive by default, use LOWER()
SELECT * FROM users ORDER BY LOWER(username);
\`\`\`

### Sort by CASE
\`\`\`sql
-- Custom sort order
SELECT * FROM tasks
ORDER BY 
    CASE priority
        WHEN 'high' THEN 1
        WHEN 'medium' THEN 2
        WHEN 'low' THEN 3
        ELSE 4
    END;

-- Sort active records first
SELECT * FROM users
ORDER BY is_active DESC, created_at DESC;
\`\`\`

---

> 💡 **Performance:** ORDER BY can be slow on large tables without an index on the sort column(s). Consider creating an index for frequently sorted columns.`,
          resources: [
            { label: "ORDER BY Clause", url: "https://www.w3schools.com/sql/sql_orderby.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the default sort order when ORDER BY is used without ASC or DESC?", options: ["Descending", "Ascending", "Random", "By insertion order"], answer: 1, explanation: "The default sort order is ASC (ascending) when neither ASC nor DESC is specified." },
            { q: "How do you sort NULL values last in PostgreSQL?", options: ["ORDER BY column DESC", "ORDER BY column NULLS LAST", "ORDER BY column IS NOT NULL", "NULLs are always last"], answer: 1, explanation: "PostgreSQL supports NULLS FIRST and NULLS LAST keywords to control NULL positioning in sort order." },
          ],
        },
        {
          id: "sql_m4_t3",
          title: "LIMIT and OFFSET — Pagination",
          difficulty: "Easy",
          readTime: 6,
          content: `## LIMIT and OFFSET — Pagination

LIMIT restricts the number of rows returned. OFFSET skips rows.

### Basic LIMIT
\`\`\`sql
-- Get first 10 rows
SELECT * FROM products LIMIT 10;

-- MySQL / PostgreSQL syntax
SELECT * FROM products LIMIT 10;

-- SQL Server syntax
SELECT TOP 10 * FROM products;

-- SQL Standard syntax
SELECT * FROM products FETCH FIRST 10 ROWS ONLY;
\`\`\`

### LIMIT with ORDER BY
\`\`\`sql
-- Get top 5 highest paid employees
SELECT * FROM employees ORDER BY salary DESC LIMIT 5;

-- Get most recent 10 orders
SELECT * FROM orders ORDER BY created_at DESC LIMIT 10;
\`\`\`

### OFFSET for Pagination
\`\`\`sql
-- Page 1: rows 1-10
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 0;

-- Page 2: rows 11-20
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 10;

-- Page 3: rows 21-30
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 20;

-- Formula: OFFSET = (page_number - 1) * page_size
\`\`\`

### Pagination Implementation
\`\`\`sql
-- Get page N with page_size items
-- page = 3, page_size = 20
SELECT * FROM products 
ORDER BY created_at DESC
LIMIT 20 OFFSET 40;  -- (3-1) * 20 = 40

-- Also get total count for pagination UI
SELECT COUNT(*) AS total FROM products;
\`\`\`

### Performance Issues with OFFSET
\`\`\`sql
-- Problem: OFFSET 100000 still scans 100000 rows internally
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 100000;  -- Slow!

-- Better: Keyset/Cursor Pagination
-- Remember last seen ID, filter from there
SELECT * FROM products 
WHERE id > 100000  -- last_seen_id
ORDER BY id
LIMIT 10;

-- Or for timestamp-based
SELECT * FROM orders
WHERE created_at < '2024-03-01 12:00:00'  -- last_seen_timestamp
ORDER BY created_at DESC
LIMIT 10;
\`\`\`

### SQL Server Syntax
\`\`\`sql
-- TOP n
SELECT TOP 10 * FROM products;

-- TOP with ORDER BY
SELECT TOP 10 * FROM products ORDER BY price DESC;

-- OFFSET-FETCH (SQL Server 2012+)
SELECT * FROM products
ORDER BY id
OFFSET 20 ROWS
FETCH NEXT 10 ROWS ONLY;
\`\`\`

---

> 💡 **Best Practice:** For large datasets, use keyset pagination (WHERE id > last_id) instead of OFFSET. OFFSET performance degrades as you go deeper into the result set.`,
          resources: [
            { label: "SQL LIMIT Clause", url: "https://www.w3schools.com/sql/sql_top.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the performance problem with large OFFSET values?", options: ["It uses more memory", "Database still scans all rows up to the offset", "It corrupts the index", "It locks the table"], answer: 1, explanation: "Even with OFFSET 100000 LIMIT 10, the database must scan and discard the first 100000 rows, making deep pagination slow." },
            { q: "What is keyset pagination?", options: ["Using primary key as page number", "Filtering by the last seen value instead of OFFSET", "Caching page results", "Using cursor objects"], answer: 1, explanation: "Keyset pagination uses WHERE id > last_seen_id instead of OFFSET, allowing efficient index-only scans regardless of page depth." },
          ],
        },
        {
          id: "sql_m4_t4",
          title: "Aggregate Functions",
          difficulty: "Easy",
          readTime: 8,
          content: `## Aggregate Functions

Aggregate functions perform calculations across rows to return a single value.

### Common Aggregate Functions

| Function | Description |
|----------|-------------|
| COUNT() | Number of rows |
| SUM() | Total of numeric column |
| AVG() | Average value |
| MIN() | Minimum value |
| MAX() | Maximum value |

### COUNT Variations
\`\`\`sql
-- Count all rows
SELECT COUNT(*) FROM employees;

-- Count non-NULL values in a column
SELECT COUNT(phone) FROM employees;  -- excludes NULLs

-- Count distinct values
SELECT COUNT(DISTINCT department_id) FROM employees;

-- COUNT(*) vs COUNT(1) vs COUNT(column)
SELECT 
    COUNT(*) AS all_rows,           -- counts all rows
    COUNT(1) AS same_as_star,       -- equivalent to COUNT(*)
    COUNT(phone) AS non_null_phones -- only counts non-NULL
FROM employees;
\`\`\`

### SUM and AVG
\`\`\`sql
-- Total salary
SELECT SUM(salary) AS total_payroll FROM employees;

-- Average salary
SELECT AVG(salary) AS avg_salary FROM employees;

-- Average with rounding
SELECT ROUND(AVG(salary), 2) AS avg_salary FROM employees;

-- Sum with condition
SELECT SUM(amount) FROM orders WHERE status = 'completed';
\`\`\`

### MIN and MAX
\`\`\`sql
-- Salary range
SELECT 
    MIN(salary) AS lowest_salary,
    MAX(salary) AS highest_salary
FROM employees;

-- Date range
SELECT 
    MIN(created_at) AS first_order,
    MAX(created_at) AS last_order
FROM orders;

-- Works with strings (alphabetical)
SELECT MIN(name), MAX(name) FROM products;
\`\`\`

### Combining Aggregates
\`\`\`sql
SELECT 
    COUNT(*) AS total_employees,
    SUM(salary) AS total_payroll,
    AVG(salary) AS average_salary,
    MIN(salary) AS min_salary,
    MAX(salary) AS max_salary,
    MAX(salary) - MIN(salary) AS salary_range
FROM employees
WHERE department_id = 2;
\`\`\`

### NULL Handling in Aggregates
\`\`\`sql
-- Data: salary values [100, 200, NULL, 300]
SELECT 
    COUNT(*) AS all_rows,        -- 4 (counts all rows)
    COUNT(salary) AS salaries,   -- 3 (excludes NULL)
    SUM(salary) AS total,        -- 600 (NULLs ignored)
    AVG(salary) AS average       -- 200 (600/3, not 600/4)
FROM employees;
\`\`\`

### Aggregate with DISTINCT
\`\`\`sql
-- Count unique categories
SELECT COUNT(DISTINCT category) FROM products;

-- Sum unique prices (rarely useful)
SELECT SUM(DISTINCT price) FROM products;

-- Average of unique salaries
SELECT AVG(DISTINCT salary) FROM employees;
\`\`\`

---

> 💡 **Interview Tip:** Remember that aggregate functions ignore NULL values (except COUNT(*)). This affects AVG calculations significantly.`,
          resources: [
            { label: "SQL Aggregate Functions", url: "https://www.w3schools.com/sql/sql_count_avg_sum.asp", type: "article" },
          ],
          quiz: [
            { q: "How does AVG handle NULL values?", options: ["Treats as 0", "Ignores them completely", "Returns NULL if any NULL exists", "Throws an error"], answer: 1, explanation: "AVG ignores NULL values. If you have [100, 200, NULL], AVG returns 150 (300/2), not 100 (300/3)." },
            { q: "What's the difference between COUNT(*) and COUNT(column)?", options: ["No difference", "COUNT(*) is faster", "COUNT(column) excludes NULLs", "COUNT(*) excludes NULLs"], answer: 2, explanation: "COUNT(*) counts all rows regardless of NULL values. COUNT(column) only counts rows where that column is not NULL." },
          ],
        },
        {
          id: "sql_m4_t5",
          title: "GROUP BY Clause",
          difficulty: "Medium",
          readTime: 10,
          content: `## GROUP BY Clause

GROUP BY groups rows with the same values and allows aggregate functions per group.

### Basic GROUP BY
\`\`\`sql
-- Count employees per department
SELECT department_id, COUNT(*) AS employee_count
FROM employees
GROUP BY department_id;

-- Total sales per category
SELECT category, SUM(price * quantity) AS total_sales
FROM order_items
GROUP BY category;
\`\`\`

### GROUP BY with Multiple Columns
\`\`\`sql
-- Sales per category per month
SELECT 
    category,
    YEAR(order_date) AS year,
    MONTH(order_date) AS month,
    SUM(amount) AS total
FROM orders
GROUP BY category, YEAR(order_date), MONTH(order_date)
ORDER BY category, year, month;
\`\`\`

### GROUP BY with All Aggregates
\`\`\`sql
SELECT 
    department_id,
    COUNT(*) AS employees,
    SUM(salary) AS total_salary,
    AVG(salary) AS avg_salary,
    MIN(salary) AS min_salary,
    MAX(salary) AS max_salary
FROM employees
GROUP BY department_id
ORDER BY avg_salary DESC;
\`\`\`

### GROUP BY Rules

**Rule:** Every non-aggregated column in SELECT must be in GROUP BY.

\`\`\`sql
-- Correct
SELECT department_id, COUNT(*) FROM employees GROUP BY department_id;

-- Error! first_name not in GROUP BY
SELECT department_id, first_name, COUNT(*) FROM employees GROUP BY department_id;

-- Fixed: add to GROUP BY (changes meaning)
SELECT department_id, first_name, COUNT(*) 
FROM employees 
GROUP BY department_id, first_name;
\`\`\`

### ROLLUP — Subtotals and Grand Total
\`\`\`sql
-- MySQL / PostgreSQL
SELECT 
    COALESCE(department, 'TOTAL') AS department,
    SUM(salary) AS total_salary
FROM employees
GROUP BY ROLLUP(department);

-- Result:
-- Engineering    500000
-- Sales          300000
-- Marketing      200000
-- TOTAL         1000000
\`\`\`

### CUBE — All Combinations
\`\`\`sql
-- All combinations of department and year
SELECT 
    department,
    year,
    SUM(salary)
FROM employees
GROUP BY CUBE(department, year);
\`\`\`

### GROUPING SETS
\`\`\`sql
-- Specific grouping combinations
SELECT 
    category,
    region,
    SUM(sales)
FROM orders
GROUP BY GROUPING SETS (
    (category, region),  -- by both
    (category),          -- by category only
    (region),            -- by region only
    ()                   -- grand total
);
\`\`\`

### Common Patterns
\`\`\`sql
-- Top category by sales
SELECT category, SUM(amount) AS total
FROM orders
GROUP BY category
ORDER BY total DESC
LIMIT 1;

-- Departments with more than 10 employees
SELECT department_id, COUNT(*) AS cnt
FROM employees
GROUP BY department_id
HAVING cnt > 10;
\`\`\`

---

> 💡 **Remember:** GROUP BY runs before SELECT, so you can't use column aliases in GROUP BY (in most databases). Use the actual expression or column name.`,
          resources: [
            { label: "SQL GROUP BY", url: "https://www.w3schools.com/sql/sql_groupby.asp", type: "article" },
          ],
          quiz: [
            { q: "Can you include a column in SELECT that is not in GROUP BY?", options: ["Yes, always", "No, never", "Only if it's inside an aggregate function", "Only in MySQL"], answer: 2, explanation: "Non-aggregated columns in SELECT must be in GROUP BY, unless they're inside aggregate functions like COUNT(), SUM(), etc." },
            { q: "What does ROLLUP do?", options: ["Removes duplicate groups", "Adds subtotals and grand total", "Rolls back the query", "Combines all groups into one"], answer: 1, explanation: "ROLLUP creates subtotals for each level of grouping and a grand total at the end." },
          ],
        },
        {
          id: "sql_m4_t6",
          title: "HAVING Clause",
          difficulty: "Medium",
          readTime: 6,
          content: `## HAVING Clause

HAVING filters groups after aggregation, while WHERE filters rows before aggregation.

### WHERE vs HAVING

\`\`\`sql
-- WHERE: filters rows before grouping
SELECT department_id, AVG(salary) AS avg_salary
FROM employees
WHERE salary > 30000  -- filter individual employees
GROUP BY department_id;

-- HAVING: filters groups after aggregation
SELECT department_id, AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id
HAVING AVG(salary) > 50000;  -- filter departments
\`\`\`

### Key Difference

| Clause | When Applied | Can Reference |
|--------|--------------|---------------|
| WHERE | Before GROUP BY | Columns, not aggregates |
| HAVING | After GROUP BY | Aggregates and grouped columns |

### HAVING Examples

\`\`\`sql
-- Departments with more than 5 employees
SELECT department_id, COUNT(*) AS emp_count
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 5;

-- Categories with total sales over $10,000
SELECT category, SUM(amount) AS total
FROM orders
GROUP BY category
HAVING SUM(amount) > 10000;

-- Products ordered more than 100 times
SELECT product_id, COUNT(*) AS order_count, SUM(quantity) AS total_qty
FROM order_items
GROUP BY product_id
HAVING COUNT(*) > 100
ORDER BY total_qty DESC;
\`\`\`

### Combining WHERE and HAVING

\`\`\`sql
-- Departments with high average salary among active employees only
SELECT 
    department_id,
    COUNT(*) AS active_count,
    AVG(salary) AS avg_salary
FROM employees
WHERE is_active = TRUE       -- filter rows first
GROUP BY department_id
HAVING AVG(salary) > 60000   -- then filter groups
   AND COUNT(*) >= 3;        -- multiple HAVING conditions
\`\`\`

### HAVING without GROUP BY

\`\`\`sql
-- Rare but valid: treats entire table as one group
SELECT AVG(salary) AS company_avg
FROM employees
HAVING AVG(salary) > 50000;
-- Returns the avg only if it's > 50000, otherwise empty result
\`\`\`

### Common Mistakes

\`\`\`sql
-- Wrong: Can't use aggregate in WHERE
SELECT department_id, COUNT(*)
FROM employees
WHERE COUNT(*) > 5  -- Error!
GROUP BY department_id;

-- Correct: Use HAVING for aggregate conditions
SELECT department_id, COUNT(*)
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 5;

-- Wrong: Can't use column alias in HAVING (most databases)
SELECT department_id, COUNT(*) AS cnt
FROM employees
GROUP BY department_id
HAVING cnt > 5;  -- Error in standard SQL (works in MySQL)

-- Correct: Repeat the expression
SELECT department_id, COUNT(*) AS cnt
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 5;
\`\`\`

---

> 💡 **Execution Order:** FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. This is why WHERE can't see aggregates and HAVING can't see SELECT aliases.`,
          resources: [
            { label: "SQL HAVING Clause", url: "https://www.w3schools.com/sql/sql_having.asp", type: "article" },
          ],
          quiz: [
            { q: "Can you use WHERE to filter on COUNT(*)?", options: ["Yes", "No, use HAVING", "Only with subquery", "Only in MySQL"], answer: 1, explanation: "WHERE filters rows before grouping, so aggregates like COUNT(*) don't exist yet. Use HAVING to filter on aggregates." },
            { q: "What is the execution order of WHERE, GROUP BY, and HAVING?", options: ["GROUP BY → WHERE → HAVING", "WHERE → HAVING → GROUP BY", "WHERE → GROUP BY → HAVING", "HAVING → GROUP BY → WHERE"], answer: 2, explanation: "The order is: WHERE filters rows → GROUP BY creates groups → HAVING filters groups based on aggregates." },
          ],
        },
        {
          id: "sql_m4_t7",
          title: "CASE Expression",
          difficulty: "Medium",
          readTime: 8,
          content: `## CASE Expression

CASE provides if-then-else logic within SQL queries.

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
FROM users;
\`\`\`

### Searched CASE (More Flexible)
\`\`\`sql
SELECT 
    name,
    salary,
    CASE 
        WHEN salary >= 100000 THEN 'Executive'
        WHEN salary >= 70000 THEN 'Senior'
        WHEN salary >= 50000 THEN 'Mid-Level'
        WHEN salary >= 30000 THEN 'Junior'
        ELSE 'Entry'
    END AS level
FROM employees;
\`\`\`

### CASE in ORDER BY
\`\`\`sql
-- Custom sort order
SELECT * FROM tasks
ORDER BY 
    CASE priority
        WHEN 'critical' THEN 1
        WHEN 'high' THEN 2
        WHEN 'medium' THEN 3
        WHEN 'low' THEN 4
        ELSE 5
    END;
\`\`\`

### CASE in GROUP BY (Pivot-like)
\`\`\`sql
-- Count by status category
SELECT 
    CASE 
        WHEN age < 18 THEN 'Minor'
        WHEN age < 65 THEN 'Adult'
        ELSE 'Senior'
    END AS age_group,
    COUNT(*) AS count
FROM users
GROUP BY 
    CASE 
        WHEN age < 18 THEN 'Minor'
        WHEN age < 65 THEN 'Adult'
        ELSE 'Senior'
    END;
\`\`\`

### CASE with Aggregates (Conditional Aggregation)
\`\`\`sql
-- Pivot: count by status in columns
SELECT 
    department_id,
    COUNT(CASE WHEN status = 'active' THEN 1 END) AS active_count,
    COUNT(CASE WHEN status = 'inactive' THEN 1 END) AS inactive_count,
    SUM(CASE WHEN status = 'active' THEN salary ELSE 0 END) AS active_payroll
FROM employees
GROUP BY department_id;
\`\`\`

### CASE for NULL Handling
\`\`\`sql
SELECT 
    name,
    CASE 
        WHEN phone IS NULL THEN email
        ELSE phone
    END AS contact
FROM users;

-- Equivalent to COALESCE
SELECT name, COALESCE(phone, email) AS contact FROM users;
\`\`\`

### Nested CASE
\`\`\`sql
SELECT 
    order_id,
    CASE 
        WHEN status = 'shipped' THEN
            CASE 
                WHEN delivery_date IS NULL THEN 'In Transit'
                ELSE 'Delivered'
            END
        WHEN status = 'processing' THEN 'Preparing'
        ELSE 'Pending'
    END AS detailed_status
FROM orders;
\`\`\`

### CASE in UPDATE
\`\`\`sql
UPDATE products
SET discount = CASE 
    WHEN price >= 100 THEN 0.20
    WHEN price >= 50 THEN 0.10
    ELSE 0.05
END;
\`\`\`

---

> 💡 **Best Practice:** Use searched CASE (CASE WHEN condition THEN ...) for complex conditions. Simple CASE only works for equality comparisons.`,
          resources: [
            { label: "SQL CASE Expression", url: "https://www.w3schools.com/sql/sql_case.asp", type: "article" },
          ],
          quiz: [
            { q: "What is conditional aggregation?", options: ["Aggregating only when a condition is met", "Using CASE inside aggregate functions to count/sum specific rows", "Adding conditions to GROUP BY", "Using HAVING clause"], answer: 1, explanation: "Conditional aggregation uses CASE inside aggregates like COUNT(CASE WHEN status='active' THEN 1 END) to count or sum only rows matching specific conditions." },
            { q: "What happens if no WHEN condition matches and there's no ELSE?", options: ["Error is thrown", "Returns NULL", "Returns 0", "Returns empty string"], answer: 1, explanation: "If no WHEN condition matches and there's no ELSE clause, CASE returns NULL." },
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

Joins combine rows from two or more tables based on related columns.

### Why Joins Are Needed

Relational databases normalize data into separate tables to avoid redundancy. Joins reunite related data for queries.

### Join Syntax Comparison

\`\`\`sql
-- Explicit JOIN (modern, recommended)
SELECT e.name, d.name AS department
FROM employees e
JOIN departments d ON e.department_id = d.id;

-- Implicit JOIN (old style, avoid)
SELECT e.name, d.name AS department
FROM employees e, departments d
WHERE e.department_id = d.id;
\`\`\`

### Join Types Overview

| Join Type | Returns |
|-----------|---------|
| INNER JOIN | Only matching rows from both tables |
| LEFT JOIN | All rows from left + matches from right |
| RIGHT JOIN | All rows from right + matches from left |
| FULL OUTER JOIN | All rows from both tables |
| CROSS JOIN | Cartesian product (all combinations) |
| SELF JOIN | Table joined with itself |

### Visual Representation

**INNER JOIN:**
Only the intersection — rows that match in both tables.

**LEFT JOIN:**
All of left table + matching rows from right (NULLs for non-matches).

**RIGHT JOIN:**
All of right table + matching rows from left (NULLs for non-matches).

**FULL OUTER JOIN:**
All rows from both tables (NULLs where no match).

### Sample Data

\`\`\`sql
-- employees table
| id | name  | dept_id |
|----|-------|---------|
| 1  | Alice | 10      |
| 2  | Bob   | 20      |
| 3  | Carol | NULL    |

-- departments table
| id | name        |
|----|-------------|
| 10 | Engineering |
| 20 | Sales       |
| 30 | Marketing   |
\`\`\`

---

> 💡 **Always use explicit JOIN syntax** — it's clearer, less error-prone, and separates join logic from filter conditions.`,
          resources: [
            { label: "SQL Joins Explained", url: "https://www.w3schools.com/sql/sql_join.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the main purpose of a SQL JOIN?", options: ["Combine columns from one table", "Combine rows from two or more tables based on a related column", "Filter rows from a table", "Sort data from multiple tables"], answer: 1, explanation: "JOIN combines rows from multiple tables based on a related column (usually a foreign key relationship)." },
          ],
        },
        {
          id: "sql_m5_t2",
          title: "INNER JOIN",
          difficulty: "Easy",
          readTime: 8,
          content: `## INNER JOIN

INNER JOIN returns only rows where there's a match in both tables.

### Basic Syntax
\`\`\`sql
SELECT columns
FROM table1
INNER JOIN table2 ON table1.column = table2.column;
\`\`\`

### Example
\`\`\`sql
-- Get employees with their department names
SELECT 
    e.id,
    e.name AS employee,
    d.name AS department
FROM employees e
INNER JOIN departments d ON e.department_id = d.id;

-- Result (only employees WITH a department):
| id | employee | department  |
|----|----------|-------------|
| 1  | Alice    | Engineering |
| 2  | Bob      | Sales       |
-- Carol (dept_id NULL) is excluded
-- Marketing (no employees) is excluded
\`\`\`

### Joining Multiple Tables
\`\`\`sql
-- Orders with customer and product details
SELECT 
    o.id AS order_id,
    c.name AS customer,
    p.name AS product,
    oi.quantity,
    oi.price
FROM orders o
INNER JOIN customers c ON o.customer_id = c.id
INNER JOIN order_items oi ON o.id = oi.order_id
INNER JOIN products p ON oi.product_id = p.id;
\`\`\`

### Join with Additional Conditions
\`\`\`sql
-- Only active employees in active departments
SELECT e.name, d.name
FROM employees e
INNER JOIN departments d 
    ON e.department_id = d.id 
    AND d.is_active = TRUE  -- condition in JOIN
WHERE e.is_active = TRUE;   -- filter in WHERE
\`\`\`

### JOIN vs Subquery
\`\`\`sql
-- Using JOIN
SELECT DISTINCT c.name
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id
WHERE o.total > 1000;

-- Using Subquery (equivalent)
SELECT name
FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE total > 1000);
\`\`\`

---

> 💡 **INNER JOIN is the default** — writing just JOIN is the same as INNER JOIN.`,
          resources: [
            { label: "INNER JOIN Tutorial", url: "https://www.w3schools.com/sql/sql_join_inner.asp", type: "article" },
          ],
          quiz: [
            { q: "What happens to rows without a match in INNER JOIN?", options: ["They appear with NULL values", "They are excluded from results", "An error is thrown", "They appear in a separate result set"], answer: 1, explanation: "INNER JOIN only returns rows that have matching values in both tables. Non-matching rows are excluded." },
            { q: "Is 'JOIN' the same as 'INNER JOIN'?", options: ["No, they're different", "Yes, INNER is the default", "Depends on the database", "Only in MySQL"], answer: 1, explanation: "In SQL, JOIN without a qualifier defaults to INNER JOIN. They are equivalent." },
          ],
        },
        {
          id: "sql_m5_t3",
          title: "LEFT JOIN (LEFT OUTER JOIN)",
          difficulty: "Easy",
          readTime: 8,
          content: `## LEFT JOIN (LEFT OUTER JOIN)

LEFT JOIN returns all rows from the left table, plus matching rows from the right table. Non-matching rows get NULL for right table columns.

### Syntax
\`\`\`sql
SELECT columns
FROM left_table
LEFT JOIN right_table ON left_table.col = right_table.col;
\`\`\`

### Example
\`\`\`sql
-- All employees, with department if exists
SELECT 
    e.name AS employee,
    d.name AS department
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id;

-- Result:
| employee | department  |
|----------|-------------|
| Alice    | Engineering |
| Bob      | Sales       |
| Carol    | NULL        |  -- Carol has no department
\`\`\`

### Finding Unmatched Rows (Anti-Join)
\`\`\`sql
-- Find employees without a department
SELECT e.name
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id
WHERE d.id IS NULL;

-- Find customers who never ordered
SELECT c.name
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.id IS NULL;
\`\`\`

### LEFT JOIN with Aggregates
\`\`\`sql
-- Count orders per customer (including customers with 0 orders)
SELECT 
    c.name,
    COUNT(o.id) AS order_count
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name;

-- Note: COUNT(o.id) counts non-NULL, so customers with no orders get 0
\`\`\`

### Multiple LEFT JOINs
\`\`\`sql
-- Get all products with optional category and supplier info
SELECT 
    p.name AS product,
    c.name AS category,
    s.name AS supplier
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN suppliers s ON p.supplier_id = s.id;
\`\`\`

### Common Use Cases
\`\`\`sql
-- Employees with their manager (manager can be NULL)
SELECT 
    e.name AS employee,
    m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;

-- Posts with comment count (including posts with 0 comments)
SELECT 
    p.title,
    COUNT(c.id) AS comment_count
FROM posts p
LEFT JOIN comments c ON p.id = c.post_id
GROUP BY p.id, p.title;
\`\`\`

---

> 💡 **Use LEFT JOIN when you need all records from the main table** regardless of whether related data exists.`,
          resources: [
            { label: "LEFT JOIN Tutorial", url: "https://www.w3schools.com/sql/sql_join_left.asp", type: "article" },
          ],
          quiz: [
            { q: "How do you find rows from the left table that have no match in the right table?", options: ["Use INNER JOIN", "Use LEFT JOIN with WHERE right.id IS NULL", "Use RIGHT JOIN", "Use CROSS JOIN"], answer: 1, explanation: "LEFT JOIN with WHERE right.column IS NULL returns only unmatched rows from the left table (anti-join pattern)." },
            { q: "What value appears for right table columns when there's no match in LEFT JOIN?", options: ["0", "Empty string", "NULL", "Error"], answer: 2, explanation: "When there's no matching row in the right table, all columns from the right table are filled with NULL." },
          ],
        },
        {
          id: "sql_m5_t4",
          title: "RIGHT JOIN and FULL OUTER JOIN",
          difficulty: "Medium",
          readTime: 6,
          content: `## RIGHT JOIN and FULL OUTER JOIN

### RIGHT JOIN (RIGHT OUTER JOIN)

Returns all rows from the right table, plus matches from the left table.

\`\`\`sql
SELECT 
    e.name AS employee,
    d.name AS department
FROM employees e
RIGHT JOIN departments d ON e.department_id = d.id;

-- Result:
| employee | department  |
|----------|-------------|
| Alice    | Engineering |
| Bob      | Sales       |
| NULL     | Marketing   |  -- Marketing has no employees
\`\`\`

> 💡 **RIGHT JOIN is rarely used** — you can always rewrite it as a LEFT JOIN by swapping table order. LEFT JOIN is more common and readable.

\`\`\`sql
-- Same result using LEFT JOIN
SELECT 
    e.name AS employee,
    d.name AS department
FROM departments d
LEFT JOIN employees e ON e.department_id = d.id;
\`\`\`

### FULL OUTER JOIN

Returns all rows from both tables, with NULL where there's no match.

\`\`\`sql
-- All employees and all departments, matched or not
SELECT 
    e.name AS employee,
    d.name AS department
FROM employees e
FULL OUTER JOIN departments d ON e.department_id = d.id;

-- Result:
| employee | department  |
|----------|-------------|
| Alice    | Engineering |
| Bob      | Sales       |
| Carol    | NULL        |  -- No department
| NULL     | Marketing   |  -- No employees
\`\`\`

### MySQL Doesn't Support FULL OUTER JOIN

Simulate it with UNION:

\`\`\`sql
-- MySQL workaround for FULL OUTER JOIN
SELECT e.name, d.name
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id
UNION
SELECT e.name, d.name
FROM employees e
RIGHT JOIN departments d ON e.department_id = d.id;
\`\`\`

### Use Cases

\`\`\`sql
-- Find orphan records in both tables
SELECT 
    e.name AS employee,
    d.name AS department
FROM employees e
FULL OUTER JOIN departments d ON e.department_id = d.id
WHERE e.id IS NULL OR d.id IS NULL;
-- Returns unassigned employees AND empty departments
\`\`\`

---

> 💡 **Prefer LEFT JOIN** in most cases. RIGHT JOIN can always be rewritten as LEFT JOIN. Use FULL OUTER JOIN only when you truly need unmatched rows from both sides.`,
          resources: [
            { label: "RIGHT JOIN", url: "https://www.w3schools.com/sql/sql_join_right.asp", type: "article" },
            { label: "FULL JOIN", url: "https://www.w3schools.com/sql/sql_join_full.asp", type: "article" },
          ],
          quiz: [
            { q: "Why is RIGHT JOIN rarely used?", options: ["It's slower", "It can always be rewritten as LEFT JOIN", "It doesn't work with aggregates", "It's deprecated"], answer: 1, explanation: "RIGHT JOIN can always be converted to LEFT JOIN by swapping the table order. LEFT JOIN is more intuitive and commonly used." },
            { q: "What does FULL OUTER JOIN return?", options: ["Only matching rows", "All rows from left table", "All rows from right table", "All rows from both tables, matched or unmatched"], answer: 3, explanation: "FULL OUTER JOIN returns all rows from both tables, with NULL values where there's no match on either side." },
          ],
        },
        {
          id: "sql_m5_t5",
          title: "CROSS JOIN",
          difficulty: "Medium",
          readTime: 5,
          content: `## CROSS JOIN

CROSS JOIN returns the Cartesian product — every combination of rows from both tables.

### Syntax
\`\`\`sql
SELECT * FROM table1 CROSS JOIN table2;
-- or
SELECT * FROM table1, table2;
\`\`\`

### Example
\`\`\`sql
-- Sizes table: S, M, L
-- Colors table: Red, Blue

SELECT s.size, c.color
FROM sizes s CROSS JOIN colors c;

-- Result (3 × 2 = 6 rows):
| size | color |
|------|-------|
| S    | Red   |
| S    | Blue  |
| M    | Red   |
| M    | Blue  |
| L    | Red   |
| L    | Blue  |
\`\`\`

### Practical Use Cases

\`\`\`sql
-- Generate date range × product combinations for report
SELECT d.date, p.name
FROM (
    SELECT '2024-01-01' + INTERVAL n DAY AS date
    FROM (SELECT 0 n UNION SELECT 1 UNION SELECT 2) AS nums
) d
CROSS JOIN products p;

-- Calendar × time slots for scheduling
SELECT c.date, t.slot_time
FROM calendar c
CROSS JOIN time_slots t
WHERE c.date BETWEEN '2024-01-01' AND '2024-01-31';
\`\`\`

### Warning: Exponential Growth
\`\`\`sql
-- 1,000 rows × 1,000 rows = 1,000,000 rows!
-- Be careful with large tables

SELECT * FROM customers CROSS JOIN products;  -- Potentially huge!
\`\`\`

---

> ⚠️ **Use CROSS JOIN sparingly** — the result size is (rows in table1) × (rows in table2). Great for generating combinations, but can explode with large tables.`,
          resources: [
            { label: "CROSS JOIN", url: "https://www.w3schools.com/sql/sql_join_cross.asp", type: "article" },
          ],
          quiz: [
            { q: "If table A has 5 rows and table B has 3 rows, how many rows does CROSS JOIN produce?", options: ["8", "3", "15", "5"], answer: 2, explanation: "CROSS JOIN produces a Cartesian product: 5 × 3 = 15 rows (every combination of rows from both tables)." },
          ],
        },
        {
          id: "sql_m5_t6",
          title: "SELF JOIN",
          difficulty: "Medium",
          readTime: 6,
          content: `## SELF JOIN

A SELF JOIN joins a table with itself. Useful for hierarchical data and comparing rows within the same table.

### Employee-Manager Hierarchy
\`\`\`sql
-- employees table has manager_id referencing another employee
SELECT 
    e.name AS employee,
    m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;

-- Result:
| employee | manager |
|----------|---------|
| Alice    | NULL    |  -- CEO, no manager
| Bob      | Alice   |
| Carol    | Alice   |
| Dave     | Bob     |
\`\`\`

### Finding Duplicates
\`\`\`sql
-- Find employees with same salary
SELECT 
    a.name AS employee1,
    b.name AS employee2,
    a.salary
FROM employees a
JOIN employees b 
    ON a.salary = b.salary 
    AND a.id < b.id;  -- avoid self-match and duplicates
\`\`\`

### Comparing Sequential Records
\`\`\`sql
-- Compare each sale to the previous sale
SELECT 
    curr.sale_date,
    curr.amount AS current_sale,
    prev.amount AS previous_sale,
    curr.amount - prev.amount AS difference
FROM sales curr
LEFT JOIN sales prev 
    ON prev.sale_date = curr.sale_date - INTERVAL 1 DAY;
\`\`\`

### Finding Pairs
\`\`\`sql
-- Find all pairs of products in the same category
SELECT 
    p1.name AS product1,
    p2.name AS product2,
    p1.category_id
FROM products p1
JOIN products p2 
    ON p1.category_id = p2.category_id 
    AND p1.id < p2.id;  -- ensures unique pairs
\`\`\`

### Recursive Hierarchy (CTE alternative)
\`\`\`sql
-- Get multi-level hierarchy with recursive CTE
WITH RECURSIVE org_chart AS (
    -- Base: top-level employees
    SELECT id, name, manager_id, 1 AS level
    FROM employees
    WHERE manager_id IS NULL
    
    UNION ALL
    
    -- Recursive: employees under already-selected managers
    SELECT e.id, e.name, e.manager_id, oc.level + 1
    FROM employees e
    JOIN org_chart oc ON e.manager_id = oc.id
)
SELECT * FROM org_chart ORDER BY level, name;
\`\`\`

---

> 💡 **Always use table aliases in SELF JOIN** — they're required to distinguish between the two instances of the same table.`,
          resources: [
            { label: "Self Join Tutorial", url: "https://www.w3schools.com/sql/sql_join_self.asp", type: "article" },
          ],
          quiz: [
            { q: "Why are aliases required in a SELF JOIN?", options: ["For performance", "To distinguish between two instances of the same table", "To shorten the query", "They're optional"], answer: 1, explanation: "Since you're joining a table with itself, you need aliases to reference each instance separately (e.g., employees e, employees m)." },
            { q: "How do you avoid duplicate pairs in a self-join?", options: ["Use DISTINCT", "Use a.id < b.id condition", "Use GROUP BY", "Use LIMIT"], answer: 1, explanation: "Using a.id < b.id ensures each pair appears once (not reversed) and prevents self-matching (a.id = a.id)." },
          ],
        },
        {
          id: "sql_m5_t7",
          title: "Advanced Join Techniques",
          difficulty: "Hard",
          readTime: 10,
          content: `## Advanced Join Techniques

### Join on Multiple Conditions
\`\`\`sql
-- Match on composite key
SELECT *
FROM order_items oi
JOIN inventory i 
    ON oi.product_id = i.product_id 
    AND oi.warehouse_id = i.warehouse_id;

-- Join with date range
SELECT e.name, p.title
FROM employees e
JOIN positions p 
    ON e.id = p.employee_id
    AND e.hire_date BETWEEN p.start_date AND COALESCE(p.end_date, '9999-12-31');
\`\`\`

### Non-Equi Joins
\`\`\`sql
-- Range join: assign grade based on score
SELECT s.name, s.score, g.grade
FROM students s
JOIN grades g 
    ON s.score >= g.min_score 
    AND s.score <= g.max_score;

-- Find products within 10% price of each other
SELECT p1.name, p2.name, p1.price, p2.price
FROM products p1
JOIN products p2 
    ON p1.id < p2.id
    AND p2.price BETWEEN p1.price * 0.9 AND p1.price * 1.1;
\`\`\`

### Joining More Than Three Tables
\`\`\`sql
-- Order details with all related info
SELECT 
    o.id AS order_id,
    c.name AS customer,
    ca.city AS ship_city,
    p.name AS product,
    cat.name AS category,
    oi.quantity,
    oi.price
FROM orders o
JOIN customers c ON o.customer_id = c.id
JOIN customer_addresses ca ON o.shipping_address_id = ca.id
JOIN order_items oi ON o.id = oi.order_id
JOIN products p ON oi.product_id = p.id
JOIN categories cat ON p.category_id = cat.id;
\`\`\`

### Join with Aggregation
\`\`\`sql
-- Total sales per customer
SELECT 
    c.name,
    COUNT(o.id) AS order_count,
    SUM(o.total) AS total_spent
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name
ORDER BY total_spent DESC;
\`\`\`

### Join with Subquery
\`\`\`sql
-- Join with aggregated subquery
SELECT 
    d.name AS department,
    stats.emp_count,
    stats.avg_salary
FROM departments d
LEFT JOIN (
    SELECT 
        department_id,
        COUNT(*) AS emp_count,
        AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department_id
) stats ON d.id = stats.department_id;

-- Lateral join / APPLY (PostgreSQL/SQL Server)
SELECT 
    c.name,
    recent.order_date,
    recent.total
FROM customers c
LEFT JOIN LATERAL (
    SELECT order_date, total
    FROM orders
    WHERE customer_id = c.id
    ORDER BY order_date DESC
    LIMIT 3
) recent ON TRUE;
\`\`\`

### Optimizing Joins
\`\`\`sql
-- 1. Filter early (WHERE before JOIN if possible)
SELECT o.id, c.name
FROM orders o
JOIN (SELECT * FROM customers WHERE active = TRUE) c 
    ON o.customer_id = c.id;

-- 2. Index join columns
CREATE INDEX idx_orders_customer ON orders(customer_id);

-- 3. Use EXISTS instead of JOIN for existence checks
SELECT c.name
FROM customers c
WHERE EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.id
);
\`\`\`

---

> 💡 **Performance Tip:** Always ensure join columns are indexed. For very large tables, consider partitioning or materialized views for frequent join patterns.`,
          resources: [
            { label: "Advanced SQL Joins", url: "https://learnsql.com/blog/sql-join-examples/", type: "article" },
          ],
          quiz: [
            { q: "What is a non-equi join?", options: ["A join without an ON clause", "A join using operators other than = (like <, >, BETWEEN)", "A join between different databases", "A join that returns no rows"], answer: 1, explanation: "Non-equi joins use comparison operators other than equality (=), such as <, >, <=, >=, or BETWEEN in the join condition." },
            { q: "What is a LATERAL join used for?", options: ["Joining tables side by side", "Referencing outer query columns in a subquery join", "Horizontal table expansion", "Cross-database joins"], answer: 1, explanation: "LATERAL allows a subquery in the FROM clause to reference columns from preceding tables, enabling correlated subqueries in joins." },
          ],
        },
      ],
    },

    // ─── MODULE 6 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m6",
      title: "Subqueries and Set Operations",
      emoji: "🔀",
      topics: [
        {
          id: "sql_m6_t1",
          title: "Introduction to Subqueries",
          difficulty: "Medium",
          readTime: 8,
          content: `## Introduction to Subqueries

A subquery is a query nested inside another query.

### Types of Subqueries

| Type | Returns | Used In |
|------|---------|---------|
| Scalar | Single value | SELECT, WHERE, HAVING |
| Row | Single row | WHERE |
| Table | Multiple rows/columns | FROM, JOIN |
| Correlated | Depends on outer query | WHERE, SELECT |

### Scalar Subquery
Returns a single value.
\`\`\`sql
-- Employee earning more than average
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- Use in SELECT
SELECT 
    name,
    salary,
    (SELECT AVG(salary) FROM employees) AS company_avg
FROM employees;
\`\`\`

### Row Subquery
Returns a single row with multiple columns.
\`\`\`sql
-- Find employee with exact match
SELECT * FROM employees
WHERE (department_id, job_title) = 
    (SELECT department_id, job_title FROM employees WHERE id = 1);
\`\`\`

### Table Subquery
Returns multiple rows (used as a derived table).
\`\`\`sql
SELECT dept_stats.department_id, dept_stats.avg_salary
FROM (
    SELECT department_id, AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department_id
) AS dept_stats
WHERE dept_stats.avg_salary > 50000;
\`\`\`

### Correlated vs Non-Correlated

\`\`\`sql
-- Non-correlated: subquery runs once
SELECT * FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- Correlated: subquery runs for each outer row
SELECT * FROM employees e1
WHERE salary > (
    SELECT AVG(salary) FROM employees e2 
    WHERE e2.department_id = e1.department_id
);
\`\`\`

---

> 💡 **Correlated subqueries can be slow** — they execute once per outer row. Consider JOIN or window functions for better performance.`,
          resources: [
            { label: "SQL Subqueries", url: "https://www.w3schools.com/sql/sql_subqueries.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the difference between correlated and non-correlated subqueries?", options: ["Correlated uses WHERE, non-correlated doesn't", "Correlated references outer query, non-correlated is independent", "There is no difference", "Correlated returns multiple rows"], answer: 1, explanation: "A correlated subquery references columns from the outer query, so it executes once per outer row. Non-correlated subqueries execute once independently." },
          ],
        },
        {
          id: "sql_m6_t2",
          title: "Subqueries in WHERE — IN, EXISTS, ANY, ALL",
          difficulty: "Medium",
          readTime: 10,
          content: `## Subqueries in WHERE

### IN with Subquery
\`\`\`sql
-- Customers who have placed orders
SELECT * FROM customers
WHERE id IN (SELECT customer_id FROM orders);

-- NOT IN
SELECT * FROM customers
WHERE id NOT IN (SELECT customer_id FROM orders WHERE customer_id IS NOT NULL);
\`\`\`

> ⚠️ **NOT IN gotcha:** If subquery contains NULL, NOT IN returns empty! Always filter NULLs.

### EXISTS
\`\`\`sql
-- EXISTS: true if subquery returns any rows
SELECT * FROM customers c
WHERE EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.id
);

-- NOT EXISTS (safer than NOT IN)
SELECT * FROM customers c
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.id
);
\`\`\`

### EXISTS vs IN

| Feature | IN | EXISTS |
|---------|-----|--------|
| NULL handling | Problematic with NOT IN | Safe |
| Performance (large outer, small inner) | Better | - |
| Performance (small outer, large inner) | - | Better |
| Readability | Simpler | More verbose |

### ANY / SOME (equivalent)
\`\`\`sql
-- Salary greater than ANY in Marketing = greater than MIN
SELECT * FROM employees
WHERE salary > ANY (
    SELECT salary FROM employees WHERE department = 'Marketing'
);

-- Equal to any value (same as IN)
SELECT * FROM products
WHERE category_id = ANY (SELECT id FROM categories WHERE active = TRUE);
\`\`\`

### ALL
\`\`\`sql
-- Salary greater than ALL in Marketing = greater than MAX
SELECT * FROM employees
WHERE salary > ALL (
    SELECT salary FROM employees WHERE department = 'Marketing'
);

-- Not equal to all (different from all values)
SELECT * FROM products
WHERE price <> ALL (SELECT price FROM competitor_products);
\`\`\`

### Comparison Summary
\`\`\`sql
-- These are equivalent:
WHERE x > ANY (subquery)  -- same as WHERE x > MIN(subquery)
WHERE x > ALL (subquery)  -- same as WHERE x > MAX(subquery)
WHERE x = ANY (subquery)  -- same as WHERE x IN (subquery)
\`\`\`

---

> 💡 **Prefer EXISTS over IN** for correlated existence checks — it stops at the first match and handles NULLs safely.`,
          resources: [
            { label: "EXISTS Operator", url: "https://www.w3schools.com/sql/sql_exists.asp", type: "article" },
          ],
          quiz: [
            { q: "Why is NOT EXISTS safer than NOT IN?", options: ["It's faster", "It handles NULL values correctly", "It supports more operators", "There's no difference"], answer: 1, explanation: "NOT IN returns no rows if the subquery contains any NULL value. NOT EXISTS handles NULLs safely." },
            { q: "What does 'x > ALL (subquery)' mean?", options: ["x is greater than any value", "x is greater than every value", "x equals the maximum", "x is the largest overall"], answer: 1, explanation: "'x > ALL (subquery)' means x is greater than every value returned by the subquery (i.e., greater than the maximum)." },
          ],
        },
        {
          id: "sql_m6_t3",
          title: "Common Table Expressions (CTEs)",
          difficulty: "Medium",
          readTime: 10,
          content: `## Common Table Expressions (CTEs)

CTEs create named temporary result sets using the WITH clause.

### Basic CTE
\`\`\`sql
WITH dept_stats AS (
    SELECT 
        department_id,
        COUNT(*) AS emp_count,
        AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department_id
)
SELECT d.name, ds.emp_count, ds.avg_salary
FROM departments d
JOIN dept_stats ds ON d.id = ds.department_id
WHERE ds.avg_salary > 50000;
\`\`\`

### Multiple CTEs
\`\`\`sql
WITH 
active_customers AS (
    SELECT * FROM customers WHERE status = 'active'
),
recent_orders AS (
    SELECT * FROM orders WHERE order_date > '2024-01-01'
)
SELECT 
    ac.name,
    COUNT(ro.id) AS recent_order_count
FROM active_customers ac
LEFT JOIN recent_orders ro ON ac.id = ro.customer_id
GROUP BY ac.id, ac.name;
\`\`\`

### Recursive CTE
\`\`\`sql
-- Generate number series
WITH RECURSIVE numbers AS (
    SELECT 1 AS n
    UNION ALL
    SELECT n + 1 FROM numbers WHERE n < 10
)
SELECT * FROM numbers;

-- Employee hierarchy
WITH RECURSIVE org_chart AS (
    -- Base case: top-level managers
    SELECT id, name, manager_id, 0 AS level
    FROM employees
    WHERE manager_id IS NULL
    
    UNION ALL
    
    -- Recursive case: employees under current level
    SELECT e.id, e.name, e.manager_id, oc.level + 1
    FROM employees e
    JOIN org_chart oc ON e.manager_id = oc.id
)
SELECT 
    REPEAT('  ', level) || name AS org_tree,
    level
FROM org_chart
ORDER BY level, name;
\`\`\`

### CTE vs Subquery vs Temp Table

| Feature | CTE | Subquery | Temp Table |
|---------|-----|----------|------------|
| Reusable in query | ✅ Yes | ❌ No | ✅ Yes |
| Readable | ✅ Very | ⚠️ Can nest deeply | ✅ Good |
| Recursive | ✅ Yes | ❌ No | ❌ No |
| Performance | Same as subquery | Same | May be faster (materialized) |
| Scope | Single query | Single use | Session |

### Practical Example
\`\`\`sql
WITH 
monthly_sales AS (
    SELECT 
        DATE_TRUNC('month', order_date) AS month,
        SUM(total) AS revenue
    FROM orders
    GROUP BY DATE_TRUNC('month', order_date)
),
running_total AS (
    SELECT 
        month,
        revenue,
        SUM(revenue) OVER (ORDER BY month) AS cumulative_revenue
    FROM monthly_sales
)
SELECT * FROM running_total;
\`\`\`

---

> 💡 **Use CTEs for readability** — break complex queries into logical steps. They don't improve performance over subqueries but make code maintainable.`,
          resources: [
            { label: "CTE Tutorial", url: "https://www.postgresql.org/docs/current/queries-with.html", type: "article" },
          ],
          quiz: [
            { q: "Can you reference a CTE multiple times in the main query?", options: ["No, only once", "Yes, as many times as needed", "Only with recursive CTEs", "Only in PostgreSQL"], answer: 1, explanation: "A CTE can be referenced multiple times in the main query, which is one advantage over inline subqueries." },
            { q: "What is required for a recursive CTE?", options: ["RECURSIVE keyword, base case, and UNION ALL with recursive reference", "Just the RECURSIVE keyword", "A loop counter", "At least 3 columns"], answer: 0, explanation: "Recursive CTEs need: 1) RECURSIVE keyword, 2) a base case (non-recursive SELECT), 3) UNION ALL, 4) a recursive SELECT that references the CTE itself." },
          ],
        },
        {
          id: "sql_m6_t4",
          title: "Set Operations — UNION, INTERSECT, EXCEPT",
          difficulty: "Medium",
          readTime: 8,
          content: `## Set Operations

Set operations combine results from multiple SELECT statements.

### UNION — Combine, Remove Duplicates
\`\`\`sql
-- All unique names from both tables
SELECT name FROM employees
UNION
SELECT name FROM contractors;

-- Multiple UNION
SELECT product_name FROM electronics
UNION
SELECT product_name FROM appliances
UNION
SELECT product_name FROM furniture;
\`\`\`

### UNION ALL — Combine, Keep Duplicates
\`\`\`sql
-- All names including duplicates (faster)
SELECT name FROM employees
UNION ALL
SELECT name FROM contractors;
\`\`\`

### UNION vs UNION ALL Performance
- UNION removes duplicates (requires sort/hash)
- UNION ALL is faster (no deduplication)
- Use UNION ALL when duplicates are impossible or acceptable

### INTERSECT — Common Rows
\`\`\`sql
-- Names that appear in both tables
SELECT name FROM employees
INTERSECT
SELECT name FROM vip_list;

-- Products sold in both regions
SELECT product_id FROM sales_east
INTERSECT
SELECT product_id FROM sales_west;
\`\`\`

### EXCEPT / MINUS — Difference
\`\`\`sql
-- Employees who are not contractors
SELECT name FROM employees
EXCEPT
SELECT name FROM contractors;

-- PostgreSQL/SQL Server: EXCEPT
-- Oracle: MINUS
SELECT product_id FROM inventory
EXCEPT
SELECT product_id FROM discontinued_products;
\`\`\`

### Rules for Set Operations
\`\`\`sql
-- 1. Same number of columns
SELECT name, email FROM users      -- 2 columns
UNION
SELECT title, contact FROM vendors; -- 2 columns ✓

-- 2. Compatible data types
SELECT id, name FROM users
UNION
SELECT id, name FROM products; -- id and name types must match

-- 3. ORDER BY applies to final result (at end)
SELECT name, 'employee' AS type FROM employees
UNION
SELECT name, 'contractor' AS type FROM contractors
ORDER BY name;  -- ORDER BY at the end only
\`\`\`

### Practical Examples
\`\`\`sql
-- Combined contact list with source
SELECT name, email, 'customer' AS source FROM customers
UNION ALL
SELECT name, email, 'supplier' AS source FROM suppliers
UNION ALL
SELECT name, email, 'employee' AS source FROM employees
ORDER BY name;

-- Find exclusive customers (bought A but not B)
SELECT customer_id FROM orders WHERE product_id = 'A'
EXCEPT
SELECT customer_id FROM orders WHERE product_id = 'B';
\`\`\`

---

> 💡 **UNION ALL is usually preferred** unless you specifically need to eliminate duplicates. It's significantly faster on large datasets.`,
          resources: [
            { label: "SQL Set Operations", url: "https://www.w3schools.com/sql/sql_union.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the difference between UNION and UNION ALL?", options: ["UNION is faster", "UNION ALL removes duplicates", "UNION removes duplicates, UNION ALL keeps them", "There's no difference"], answer: 2, explanation: "UNION removes duplicate rows from the combined result, while UNION ALL keeps all rows including duplicates." },
            { q: "Can you use ORDER BY with UNION?", options: ["No", "Only on the first SELECT", "Only at the end of all SELECTs", "On each SELECT individually"], answer: 2, explanation: "ORDER BY can only appear once, at the very end of a set operation, and it applies to the entire combined result." },
          ],
        },
      ],
    },

    // ─── MODULE 7 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m7",
      title: "SQL Functions",
      emoji: "🔧",
      topics: [
        {
          id: "sql_m7_t1",
          title: "String Functions",
          difficulty: "Easy",
          readTime: 12,
          content: `## String Functions

### Length Functions
\`\`\`sql
SELECT 
    LENGTH('Hello World'),      -- 11 (bytes in MySQL, chars in PostgreSQL)
    CHAR_LENGTH('Hello World'), -- 11 (always characters)
    BIT_LENGTH('Hello World');  -- 88 (bits)
\`\`\`

### Case Functions
\`\`\`sql
SELECT 
    UPPER('hello'),     -- 'HELLO'
    LOWER('HELLO'),     -- 'hello'
    INITCAP('hello world');  -- 'Hello World' (PostgreSQL)
\`\`\`

### Concatenation
\`\`\`sql
-- CONCAT
SELECT CONCAT('Hello', ' ', 'World');  -- 'Hello World'
SELECT CONCAT(first_name, ' ', last_name) AS full_name FROM employees;

-- CONCAT_WS (with separator)
SELECT CONCAT_WS(', ', city, state, country);  -- 'NYC, NY, USA'

-- || operator (PostgreSQL, SQLite)
SELECT first_name || ' ' || last_name AS full_name FROM employees;

-- + operator (SQL Server)
SELECT first_name + ' ' + last_name AS full_name FROM employees;
\`\`\`

### Trim Functions
\`\`\`sql
SELECT 
    TRIM('  hello  '),           -- 'hello'
    LTRIM('  hello'),            -- 'hello'
    RTRIM('hello  '),            -- 'hello'
    TRIM(LEADING '0' FROM '00123');  -- '123'
\`\`\`

### Substring
\`\`\`sql
SELECT 
    SUBSTRING('Hello World', 1, 5),  -- 'Hello' (start at 1, length 5)
    SUBSTR('Hello World', 7),        -- 'World' (from position 7 to end)
    LEFT('Hello', 3),                -- 'Hel'
    RIGHT('Hello', 2);               -- 'lo'
\`\`\`

### Search and Replace
\`\`\`sql
SELECT 
    REPLACE('Hello World', 'World', 'SQL'),  -- 'Hello SQL'
    POSITION('World' IN 'Hello World'),      -- 7 (PostgreSQL)
    INSTR('Hello World', 'World'),           -- 7 (MySQL)
    LOCATE('World', 'Hello World');          -- 7 (MySQL)
\`\`\`

### Padding
\`\`\`sql
SELECT 
    LPAD('42', 5, '0'),   -- '00042'
    RPAD('Hi', 5, '.'),   -- 'Hi...'
    LPAD(id::TEXT, 6, '0') AS order_number FROM orders;  -- '000123'
\`\`\`

### Other String Functions
\`\`\`sql
SELECT 
    REVERSE('Hello'),                -- 'olleH'
    REPEAT('ab', 3),                 -- 'ababab'
    SPACE(5),                        -- '     '
    ASCII('A'),                      -- 65
    CHAR(65);                        -- 'A'
\`\`\`

---

> 💡 **String functions vary by database** — always check your specific RDBMS documentation.`,
          resources: [
            { label: "MySQL String Functions", url: "https://dev.mysql.com/doc/refman/8.0/en/string-functions.html", type: "article" },
          ],
          quiz: [
            { q: "What does CONCAT_WS do differently from CONCAT?", options: ["Concatenates without spaces", "Adds a separator between values automatically", "Only works with strings", "Removes NULL values"], answer: 1, explanation: "CONCAT_WS (With Separator) inserts the first argument as a separator between all subsequent arguments." },
          ],
        },
        {
          id: "sql_m7_t2",
          title: "Numeric Functions",
          difficulty: "Easy",
          readTime: 8,
          content: `## Numeric Functions

### Rounding Functions
\`\`\`sql
SELECT 
    ROUND(3.14159, 2),     -- 3.14
    ROUND(3.145, 2),       -- 3.15
    FLOOR(3.9),            -- 3 (round down)
    CEILING(3.1),          -- 4 (round up)
    CEIL(3.1),             -- 4 (alias)
    TRUNCATE(3.14159, 2);  -- 3.14 (MySQL, cuts without rounding)
\`\`\`

### Absolute and Sign
\`\`\`sql
SELECT 
    ABS(-42),      -- 42
    SIGN(-42),     -- -1
    SIGN(0),       -- 0
    SIGN(42);      -- 1
\`\`\`

### Mathematical Operations
\`\`\`sql
SELECT 
    MOD(17, 5),          -- 2 (remainder)
    17 % 5,              -- 2 (same as MOD)
    POWER(2, 10),        -- 1024
    SQRT(16),            -- 4
    EXP(1),              -- 2.718... (e^1)
    LOG(10),             -- 2.302... (natural log)
    LOG10(100);          -- 2
\`\`\`

### Random Numbers
\`\`\`sql
-- Random float between 0 and 1
SELECT RAND();           -- MySQL
SELECT RANDOM();         -- PostgreSQL

-- Random integer between 1 and 100
SELECT FLOOR(RAND() * 100) + 1;          -- MySQL
SELECT FLOOR(RANDOM() * 100 + 1);        -- PostgreSQL

-- Random row
SELECT * FROM products ORDER BY RAND() LIMIT 1;  -- MySQL (slow on large tables)
\`\`\`

### Formatting Numbers
\`\`\`sql
-- Format with thousand separators (MySQL)
SELECT FORMAT(1234567.89, 2);  -- '1,234,567.89'

-- Cast to specific precision
SELECT CAST(price AS DECIMAL(10,2)) FROM products;
\`\`\`

### Practical Examples
\`\`\`sql
-- Calculate percentage
SELECT 
    name,
    score,
    ROUND(score * 100.0 / max_score, 1) AS percentage
FROM results;

-- Round prices to nearest .99
SELECT 
    name,
    price,
    FLOOR(price) + 0.99 AS rounded_price
FROM products;
\`\`\`

---

> 💡 **Use ROUND for display, TRUNCATE for calculations** where you need to cut precision without rounding.`,
          resources: [
            { label: "SQL Math Functions", url: "https://www.w3schools.com/sql/sql_ref_mysql.asp", type: "article" },
          ],
          quiz: [
            { q: "What is the difference between FLOOR and TRUNCATE?", options: ["No difference", "FLOOR rounds down, TRUNCATE cuts toward zero", "TRUNCATE is faster", "FLOOR works with decimals only"], answer: 1, explanation: "FLOOR(-3.5) = -4 (rounds toward negative infinity), TRUNCATE(-3.5) = -3 (cuts toward zero). For positive numbers they're the same." },
          ],
        },
        {
          id: "sql_m7_t3",
          title: "Date and Time Functions",
          difficulty: "Medium",
          readTime: 12,
          content: `## Date and Time Functions

### Current Date/Time
\`\`\`sql
-- MySQL
SELECT NOW(), CURDATE(), CURTIME();

-- PostgreSQL
SELECT NOW(), CURRENT_DATE, CURRENT_TIME;

-- SQL Server
SELECT GETDATE(), GETUTCDATE();
\`\`\`

### Extracting Components
\`\`\`sql
-- MySQL
SELECT 
    YEAR('2024-03-15'),     -- 2024
    MONTH('2024-03-15'),    -- 3
    DAY('2024-03-15'),      -- 15
    HOUR('14:30:45'),       -- 14
    MINUTE('14:30:45'),     -- 30
    SECOND('14:30:45');     -- 45

-- PostgreSQL (EXTRACT function)
SELECT 
    EXTRACT(YEAR FROM '2024-03-15'::DATE),
    EXTRACT(MONTH FROM '2024-03-15'::DATE),
    EXTRACT(DOW FROM '2024-03-15'::DATE);  -- Day of week (0=Sunday)
\`\`\`

### Date Arithmetic
\`\`\`sql
-- MySQL
SELECT 
    DATE_ADD('2024-03-15', INTERVAL 30 DAY),    -- '2024-04-14'
    DATE_SUB('2024-03-15', INTERVAL 1 MONTH),   -- '2024-02-15'
    '2024-03-15' + INTERVAL 1 YEAR;             -- '2025-03-15'

-- PostgreSQL
SELECT 
    '2024-03-15'::DATE + INTERVAL '30 days',
    '2024-03-15'::DATE - INTERVAL '1 month';

-- Date difference (days)
SELECT DATEDIFF('2024-03-15', '2024-01-01');        -- 74 (MySQL)
SELECT '2024-03-15'::DATE - '2024-01-01'::DATE;     -- 74 (PostgreSQL)
\`\`\`

### Formatting Dates
\`\`\`sql
-- MySQL
SELECT DATE_FORMAT(NOW(), '%Y-%m-%d %H:%i:%s');  -- '2024-03-15 14:30:45'
SELECT DATE_FORMAT(NOW(), '%W, %M %d, %Y');      -- 'Friday, March 15, 2024'

-- PostgreSQL
SELECT TO_CHAR(NOW(), 'YYYY-MM-DD HH24:MI:SS');
SELECT TO_CHAR(NOW(), 'Day, Month DD, YYYY');

-- Format codes vary by database!
\`\`\`

### Working with Timestamps
\`\`\`sql
-- Unix timestamp
SELECT UNIX_TIMESTAMP();                          -- MySQL: current timestamp
SELECT EXTRACT(EPOCH FROM NOW());                 -- PostgreSQL

-- From timestamp to datetime
SELECT FROM_UNIXTIME(1710500000);                -- MySQL
SELECT TO_TIMESTAMP(1710500000);                 -- PostgreSQL
\`\`\`

### Practical Examples
\`\`\`sql
-- Orders in the last 30 days
SELECT * FROM orders 
WHERE order_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY);

-- Group by month
SELECT 
    DATE_FORMAT(order_date, '%Y-%m') AS month,
    COUNT(*) AS order_count
FROM orders
GROUP BY DATE_FORMAT(order_date, '%Y-%m');

-- Age calculation
SELECT 
    name,
    birth_date,
    TIMESTAMPDIFF(YEAR, birth_date, CURDATE()) AS age
FROM users;
\`\`\`

---

> 💡 **Always store dates in UTC** and convert to local timezone for display. This avoids daylight saving time issues.`,
          resources: [
            { label: "MySQL Date Functions", url: "https://dev.mysql.com/doc/refman/8.0/en/date-and-time-functions.html", type: "article" },
          ],
          quiz: [
            { q: "What function extracts the year from a date in PostgreSQL?", options: ["YEAR(date)", "EXTRACT(YEAR FROM date)", "DATEPART(YEAR, date)", "GET_YEAR(date)"], answer: 1, explanation: "PostgreSQL uses EXTRACT(field FROM source) syntax. YEAR() is MySQL syntax." },
          ],
        },
        {
          id: "sql_m7_t4",
          title: "Window Functions",
          difficulty: "Hard",
          readTime: 15,
          content: `## Window Functions

Window functions perform calculations across rows related to the current row, without collapsing them into groups.

### Basic Syntax
\`\`\`sql
function_name() OVER (
    [PARTITION BY column]
    [ORDER BY column]
    [frame_clause]
)
\`\`\`

### ROW_NUMBER
\`\`\`sql
-- Unique row number within partition
SELECT 
    name,
    department,
    salary,
    ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rank_in_dept
FROM employees;
\`\`\`

### RANK and DENSE_RANK
\`\`\`sql
-- RANK: gaps after ties (1,1,3,4...)
-- DENSE_RANK: no gaps (1,1,2,3...)
SELECT 
    name,
    salary,
    RANK() OVER (ORDER BY salary DESC) AS rank,
    DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rank
FROM employees;

-- With ties: salaries 100, 90, 90, 80
-- RANK:       1,   2,  2,  4
-- DENSE_RANK: 1,   2,  2,  3
\`\`\`

### NTILE — Buckets
\`\`\`sql
-- Divide into 4 equal groups (quartiles)
SELECT 
    name,
    salary,
    NTILE(4) OVER (ORDER BY salary) AS quartile
FROM employees;
\`\`\`

### LEAD and LAG — Access Adjacent Rows
\`\`\`sql
-- Compare to previous/next row
SELECT 
    order_date,
    amount,
    LAG(amount, 1) OVER (ORDER BY order_date) AS prev_amount,
    LEAD(amount, 1) OVER (ORDER BY order_date) AS next_amount,
    amount - LAG(amount, 1) OVER (ORDER BY order_date) AS change
FROM daily_sales;
\`\`\`

### FIRST_VALUE, LAST_VALUE, NTH_VALUE
\`\`\`sql
SELECT 
    name,
    salary,
    FIRST_VALUE(name) OVER (ORDER BY salary DESC) AS highest_paid,
    LAST_VALUE(name) OVER (
        ORDER BY salary DESC 
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS lowest_paid
FROM employees;
\`\`\`

### Running Totals and Moving Averages
\`\`\`sql
-- Running total
SELECT 
    date,
    amount,
    SUM(amount) OVER (ORDER BY date) AS running_total
FROM transactions;

-- Moving average (7-day)
SELECT 
    date,
    amount,
    AVG(amount) OVER (
        ORDER BY date 
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS moving_avg_7d
FROM daily_sales;
\`\`\`

### Window Frame Clauses
\`\`\`sql
-- ROWS vs RANGE
ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW  -- Physical rows
RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW -- Logical range (groups ties)

-- Common frames
ROWS BETWEEN 2 PRECEDING AND CURRENT ROW        -- Last 3 rows
ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING        -- Surrounding 3 rows
ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING  -- Entire partition
\`\`\`

---

> 💡 **Window functions don't reduce rows** — unlike GROUP BY, each row stays in the output with its calculated value.`,
          resources: [
            { label: "Window Functions Guide", url: "https://www.postgresql.org/docs/current/tutorial-window.html", type: "article" },
          ],
          quiz: [
            { q: "What is the difference between RANK and DENSE_RANK?", options: ["No difference", "RANK leaves gaps after ties, DENSE_RANK doesn't", "DENSE_RANK is faster", "RANK only works with numbers"], answer: 1, explanation: "RANK assigns the same rank to ties but skips numbers (1,1,3). DENSE_RANK assigns the same rank to ties without gaps (1,1,2)." },
            { q: "What does PARTITION BY do in a window function?", options: ["Filters rows", "Creates separate windows for each partition value", "Orders the results", "Limits the number of rows"], answer: 1, explanation: "PARTITION BY divides the result set into partitions. The window function is applied separately within each partition." },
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
          readTime: 10,
          content: `## Views

A view is a virtual table based on a SELECT query.

### Creating Views
\`\`\`sql
CREATE VIEW active_employees AS
SELECT id, name, email, department_id
FROM employees
WHERE is_active = TRUE;

-- Query the view like a table
SELECT * FROM active_employees WHERE department_id = 2;
\`\`\`

### Complex Views
\`\`\`sql
CREATE VIEW employee_details AS
SELECT 
    e.id,
    e.name,
    d.name AS department,
    m.name AS manager,
    e.salary
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id
LEFT JOIN employees m ON e.manager_id = m.id;
\`\`\`

### Updatable Views
\`\`\`sql
-- Simple views can be updatable
CREATE VIEW us_customers AS
SELECT * FROM customers WHERE country = 'US';

-- This INSERT goes to the underlying table
INSERT INTO us_customers (name, email, country)
VALUES ('Alice', 'alice@example.com', 'US');

-- WITH CHECK OPTION prevents inserting non-matching rows
CREATE VIEW us_customers AS
SELECT * FROM customers WHERE country = 'US'
WITH CHECK OPTION;

INSERT INTO us_customers (name, email, country)
VALUES ('Bob', 'bob@example.com', 'UK');  -- Error!
\`\`\`

### Materialized Views (PostgreSQL)
\`\`\`sql
-- Stores query results physically
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT 
    DATE_TRUNC('month', order_date) AS month,
    SUM(total) AS revenue
FROM orders
GROUP BY DATE_TRUNC('month', order_date);

-- Refresh data
REFRESH MATERIALIZED VIEW monthly_sales;

-- Refresh concurrently (no locks, requires unique index)
REFRESH MATERIALIZED VIEW CONCURRENTLY monthly_sales;
\`\`\`

### Managing Views
\`\`\`sql
-- Replace view
CREATE OR REPLACE VIEW active_employees AS
SELECT id, name, email, department_id, hire_date
FROM employees
WHERE is_active = TRUE;

-- Drop view
DROP VIEW active_employees;
DROP VIEW IF EXISTS active_employees;
\`\`\`

---

> 💡 **Use views for security** — expose only specific columns/rows to users without giving them access to underlying tables.`,
          resources: [
            { label: "SQL Views", url: "https://www.w3schools.com/sql/sql_view.asp", type: "article" },
          ],
          quiz: [
            { q: "What is a materialized view?", options: ["A view that can't be modified", "A view that stores query results physically", "A view with indexes", "A view with parameters"], answer: 1, explanation: "A materialized view stores the query result physically on disk, unlike regular views which execute the query each time." },
          ],
        },
        {
          id: "sql_m8_t2",
          title: "Indexes",
          difficulty: "Medium",
          readTime: 12,
          content: `## Indexes

Indexes speed up data retrieval by creating optimized data structures.

### Creating Indexes
\`\`\`sql
-- Single column index
CREATE INDEX idx_email ON users(email);

-- Composite index
CREATE INDEX idx_name ON users(last_name, first_name);

-- Unique index
CREATE UNIQUE INDEX idx_unique_email ON users(email);
\`\`\`

### Index Types

| Type | Use Case | Description |
|------|----------|-------------|
| B-Tree | Default, most queries | Balanced tree, good for =, <, >, BETWEEN |
| Hash | Equality only | Fast for = comparisons |
| GiST | Geometric, full-text | General search trees |
| GIN | Arrays, JSONB, full-text | Inverted index |

### When Indexes Help
\`\`\`sql
-- WHERE clause filtering
SELECT * FROM users WHERE email = 'alice@example.com';

-- JOIN conditions
SELECT * FROM orders o JOIN users u ON o.user_id = u.id;

-- ORDER BY (if index matches)
SELECT * FROM products ORDER BY price;

-- Covering queries (index-only scan)
CREATE INDEX idx_user_email ON users(id, email);
SELECT id, email FROM users WHERE id = 5;  -- No table access needed
\`\`\`

### When Indexes Hurt
\`\`\`sql
-- Functions on indexed columns prevent index use
SELECT * FROM users WHERE YEAR(created_at) = 2024;  -- Bad
SELECT * FROM users WHERE created_at >= '2024-01-01';  -- Good

-- Leading wildcard
SELECT * FROM users WHERE email LIKE '%@gmail.com';  -- Can't use index

-- Low selectivity columns
CREATE INDEX idx_gender ON users(gender);  -- Usually not helpful
\`\`\`

### Partial Indexes (PostgreSQL)
\`\`\`sql
-- Index only active users
CREATE INDEX idx_active_users ON users(email) WHERE is_active = TRUE;
\`\`\`

### Index Management
\`\`\`sql
-- Drop index
DROP INDEX idx_email;
DROP INDEX idx_email ON users;  -- MySQL

-- Rebuild index
REINDEX INDEX idx_email;  -- PostgreSQL
ALTER INDEX idx_email REBUILD;  -- SQL Server
\`\`\`

---

> 💡 **Don't over-index** — each index slows down writes (INSERT/UPDATE/DELETE) and uses storage. Index columns used in WHERE, JOIN, and ORDER BY.`,
          resources: [
            { label: "Database Indexing", url: "https://use-the-index-luke.com/", type: "article" },
          ],
          quiz: [
            { q: "Why would YEAR(created_at) = 2024 not use an index on created_at?", options: ["YEAR function is too slow", "Functions on columns prevent index usage", "Indexes don't work with dates", "It would use the index"], answer: 1, explanation: "Applying a function to an indexed column prevents the database from using the index. Use range conditions instead." },
          ],
        },
        {
          id: "sql_m8_t3",
          title: "Query Execution and EXPLAIN",
          difficulty: "Hard",
          readTime: 12,
          content: `## Query Execution and EXPLAIN

### Using EXPLAIN
\`\`\`sql
-- MySQL
EXPLAIN SELECT * FROM users WHERE email = 'alice@example.com';

-- PostgreSQL (more detail)
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'alice@example.com';

-- PostgreSQL with actual timing
EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT) SELECT ...;
\`\`\`

### Reading EXPLAIN Output (PostgreSQL)
\`\`\`sql
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 100;

-- Output:
-- Index Scan using idx_customer on orders (cost=0.43..8.45 rows=1 width=40) 
--   (actual time=0.015..0.016 rows=1 loops=1)
--   Index Cond: (customer_id = 100)
-- Planning Time: 0.089 ms
-- Execution Time: 0.035 ms
\`\`\`

### Common Scan Types

| Type | Description | Performance |
|------|-------------|-------------|
| Seq Scan | Full table scan | Slow for large tables |
| Index Scan | Uses index, fetches rows | Fast |
| Index Only Scan | All data from index | Fastest |
| Bitmap Index Scan | Multiple index conditions | Good for OR |

### Common Join Types

| Type | Description | Best For |
|------|-------------|----------|
| Nested Loop | For each outer row, scan inner | Small tables, indexed inner |
| Hash Join | Build hash table, probe | Large tables, no index |
| Merge Join | Sort both, merge | Pre-sorted data |

### Optimization Tips
\`\`\`sql
-- Add missing index
CREATE INDEX idx_customer ON orders(customer_id);

-- Use covering index
CREATE INDEX idx_cover ON orders(customer_id, total, order_date);

-- Avoid SELECT *
SELECT id, total FROM orders WHERE customer_id = 100;

-- Use EXISTS instead of IN for existence checks
SELECT * FROM customers c
WHERE EXISTS (SELECT 1 FROM orders WHERE customer_id = c.id);
\`\`\`

### Query Statistics
\`\`\`sql
-- PostgreSQL: Update statistics
ANALYZE users;

-- MySQL: Update statistics
ANALYZE TABLE users;
\`\`\`

---

> 💡 **Always EXPLAIN your slow queries** — understanding the execution plan is the first step to optimization.`,
          resources: [
            { label: "PostgreSQL EXPLAIN", url: "https://www.postgresql.org/docs/current/using-explain.html", type: "article" },
          ],
          quiz: [
            { q: "What does 'Seq Scan' in EXPLAIN output indicate?", options: ["Sequential index scan", "Full table scan without index", "Sorted scan", "Secure scan"], answer: 1, explanation: "Seq Scan (Sequential Scan) means the database is reading every row in the table, which is slow for large tables." },
          ],
        },
      ],
    },

    // ─── MODULE 9 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m9",
      title: "Transactions and Concurrency",
      emoji: "🔒",
      topics: [
        {
          id: "sql_m9_t1",
          title: "Database Transactions",
          difficulty: "Medium",
          readTime: 10,
          content: `## Database Transactions

A transaction is a sequence of operations that are executed as a single unit.

### Transaction Commands
\`\`\`sql
-- Start transaction
START TRANSACTION;  -- or BEGIN

-- Example: Transfer money
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;

-- If all good, save
COMMIT;

-- If something went wrong, undo
ROLLBACK;
\`\`\`

### SAVEPOINT
\`\`\`sql
START TRANSACTION;

UPDATE products SET stock = stock - 1 WHERE id = 1;
SAVEPOINT after_product_update;

UPDATE orders SET status = 'shipped' WHERE id = 100;
-- Oops, wrong order!
ROLLBACK TO after_product_update;

-- Continue with correct update
UPDATE orders SET status = 'shipped' WHERE id = 101;
COMMIT;
\`\`\`

### ACID Properties

| Property | Meaning | Example |
|----------|---------|---------|
| Atomicity | All or nothing | Transfer: both accounts update or neither |
| Consistency | Valid state before and after | Balance can't go negative |
| Isolation | Transactions don't interfere | Two transfers don't mix |
| Durability | Committed = permanent | Data survives crash |

### Auto-Commit Mode
\`\`\`sql
-- Most databases auto-commit each statement by default
INSERT INTO logs (message) VALUES ('test');  -- Immediately committed

-- Disable auto-commit for explicit transactions
SET autocommit = 0;  -- MySQL
-- Now you must explicitly COMMIT

-- Re-enable
SET autocommit = 1;
\`\`\`

### Practical Example
\`\`\`sql
START TRANSACTION;

-- Reserve inventory
UPDATE products SET stock = stock - 5 WHERE id = 101;

-- Check if enough stock
SELECT stock FROM products WHERE id = 101;
-- If stock < 0, rollback

-- Create order
INSERT INTO orders (product_id, quantity, total) VALUES (101, 5, 49.95);

-- All good
COMMIT;
\`\`\`

---

> 💡 **Always use transactions for multi-step operations** where partial failure would leave data in an invalid state.`,
          resources: [
            { label: "SQL Transactions", url: "https://www.w3schools.com/sql/sql_transaction.asp", type: "article" },
          ],
          quiz: [
            { q: "What does ROLLBACK TO SAVEPOINT do?", options: ["Undoes all changes in the transaction", "Undoes changes back to the savepoint", "Commits changes up to the savepoint", "Deletes the savepoint"], answer: 1, explanation: "ROLLBACK TO SAVEPOINT undoes all changes made after the savepoint was created, but keeps the transaction open." },
          ],
        },
        {
          id: "sql_m9_t2",
          title: "Isolation Levels",
          difficulty: "Hard",
          readTime: 12,
          content: `## Isolation Levels

Isolation levels control how transactions interact with each other.

### Isolation Levels (Least to Most Strict)

| Level | Dirty Read | Non-Repeatable Read | Phantom Read |
|-------|------------|---------------------|--------------|
| READ UNCOMMITTED | ✅ Yes | ✅ Yes | ✅ Yes |
| READ COMMITTED | ❌ No | ✅ Yes | ✅ Yes |
| REPEATABLE READ | ❌ No | ❌ No | ✅ Yes |
| SERIALIZABLE | ❌ No | ❌ No | ❌ No |

### Setting Isolation Level
\`\`\`sql
-- Per transaction
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
START TRANSACTION;
-- queries here
COMMIT;

-- Per session (MySQL)
SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;
\`\`\`

### Concurrency Problems

**Dirty Read:** Reading uncommitted changes from another transaction.

**Non-Repeatable Read:** Same query returns different values in same transaction.

**Phantom Read:** New rows appear in repeated query due to another transaction's INSERT.

### READ UNCOMMITTED
\`\`\`sql
-- Transaction A
UPDATE accounts SET balance = 0 WHERE id = 1;  -- Not committed yet

-- Transaction B (READ UNCOMMITTED)
SELECT balance FROM accounts WHERE id = 1;  -- Sees 0 (dirty read!)

-- Transaction A
ROLLBACK;  -- Balance is actually not 0!
\`\`\`

### READ COMMITTED (Default in PostgreSQL)
\`\`\`sql
-- Transaction B only sees committed data
-- Each SELECT sees the latest committed state
-- Same SELECT may return different results if other transaction commits
\`\`\`

### REPEATABLE READ (Default in MySQL)
\`\`\`sql
-- Transaction B
START TRANSACTION;
SELECT balance FROM accounts WHERE id = 1;  -- Returns 1000

-- Transaction A commits: UPDATE balance to 500

SELECT balance FROM accounts WHERE id = 1;  -- Still returns 1000!
COMMIT;
\`\`\`

### SERIALIZABLE
\`\`\`sql
-- Strictest isolation
-- Transactions appear to execute one at a time
-- May cause more conflicts and retries
\`\`\`

---

> 💡 **Use the lowest isolation level that meets your requirements** — higher isolation means more locking and potentially slower performance.`,
          resources: [
            { label: "Isolation Levels", url: "https://www.postgresql.org/docs/current/transaction-iso.html", type: "article" },
          ],
          quiz: [
            { q: "What is a 'dirty read'?", options: ["Reading corrupted data", "Reading data that hasn't been committed yet", "Reading old data", "Reading without permission"], answer: 1, explanation: "A dirty read occurs when a transaction reads data modified by another transaction that hasn't committed yet. If that transaction rolls back, the read was invalid." },
          ],
        },
        {
          id: "sql_m9_t3",
          title: "Locking Mechanisms",
          difficulty: "Hard",
          readTime: 10,
          content: `## Locking Mechanisms

Locks prevent conflicts when multiple transactions access the same data.

### Lock Types

| Lock | Allows |
|------|--------|
| Shared (Read) Lock | Other reads, no writes |
| Exclusive (Write) Lock | No reads or writes |

### SELECT FOR UPDATE (Pessimistic Locking)
\`\`\`sql
-- Lock rows for update
START TRANSACTION;

SELECT * FROM products WHERE id = 1 FOR UPDATE;
-- Row is now locked - other transactions wait

UPDATE products SET stock = stock - 1 WHERE id = 1;
COMMIT;  -- Lock released
\`\`\`

### Variants of FOR UPDATE
\`\`\`sql
-- Skip locked rows (don't wait)
SELECT * FROM tasks WHERE status = 'pending' 
FOR UPDATE SKIP LOCKED LIMIT 1;

-- Fail immediately if locked
SELECT * FROM products WHERE id = 1 FOR UPDATE NOWAIT;
\`\`\`

### Optimistic Locking (Version Column)
\`\`\`sql
-- Add version column
ALTER TABLE products ADD COLUMN version INT DEFAULT 0;

-- Read with version
SELECT id, name, stock, version FROM products WHERE id = 1;
-- Returns: id=1, stock=100, version=5

-- Update with version check
UPDATE products 
SET stock = 99, version = version + 1 
WHERE id = 1 AND version = 5;

-- If 0 rows affected, someone else modified it
-- Application should retry
\`\`\`

### Deadlocks
\`\`\`sql
-- Transaction A
UPDATE accounts SET balance = balance - 100 WHERE id = 1;  -- Locks row 1
UPDATE accounts SET balance = balance + 100 WHERE id = 2;  -- Waits for row 2

-- Transaction B (simultaneously)
UPDATE accounts SET balance = balance - 50 WHERE id = 2;   -- Locks row 2
UPDATE accounts SET balance = balance + 50 WHERE id = 1;   -- Waits for row 1

-- Deadlock! Database will kill one transaction
\`\`\`

### Preventing Deadlocks
\`\`\`sql
-- Always lock in the same order
-- Lock lower ID first
START TRANSACTION;
SELECT * FROM accounts WHERE id IN (1, 2) ORDER BY id FOR UPDATE;
-- Now safe to update both
\`\`\`

---

> 💡 **Use optimistic locking for low-conflict scenarios** (web apps). Use pessimistic locking (FOR UPDATE) when conflicts are common.`,
          resources: [
            { label: "Database Locking", url: "https://www.postgresql.org/docs/current/explicit-locking.html", type: "article" },
          ],
          quiz: [
            { q: "What is the benefit of optimistic locking?", options: ["Guaranteed data consistency", "Better concurrency, no waiting for locks", "Simpler code", "Works without transactions"], answer: 1, explanation: "Optimistic locking doesn't hold database locks, allowing better concurrency. It detects conflicts at commit time using version numbers." },
          ],
        },
      ],
    },

    // ─── MODULE 10 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m10",
      title: "Stored Procedures and Triggers",
      emoji: "⚙️",
      topics: [
        {
          id: "sql_m10_t1",
          title: "Stored Procedures",
          difficulty: "Hard",
          readTime: 12,
          content: `## Stored Procedures

Stored procedures are precompiled SQL code stored in the database.

### Creating Stored Procedures (MySQL)
\`\`\`sql
DELIMITER //

CREATE PROCEDURE get_employee(IN emp_id INT)
BEGIN
    SELECT * FROM employees WHERE id = emp_id;
END //

DELIMITER ;

-- Call the procedure
CALL get_employee(5);
\`\`\`

### Parameters: IN, OUT, INOUT
\`\`\`sql
DELIMITER //

CREATE PROCEDURE calculate_bonus(
    IN emp_id INT,
    IN bonus_percent DECIMAL(5,2),
    OUT new_salary DECIMAL(10,2)
)
BEGIN
    DECLARE current_salary DECIMAL(10,2);
    
    SELECT salary INTO current_salary FROM employees WHERE id = emp_id;
    SET new_salary = current_salary * (1 + bonus_percent / 100);
    
    UPDATE employees SET salary = new_salary WHERE id = emp_id;
END //

DELIMITER ;

-- Usage
CALL calculate_bonus(5, 10, @result);
SELECT @result AS new_salary;
\`\`\`

### Control Flow
\`\`\`sql
DELIMITER //

CREATE PROCEDURE process_order(IN order_id INT)
BEGIN
    DECLARE order_total DECIMAL(10,2);
    DECLARE discount_rate DECIMAL(5,2) DEFAULT 0;
    
    SELECT total INTO order_total FROM orders WHERE id = order_id;
    
    -- IF statement
    IF order_total >= 1000 THEN
        SET discount_rate = 10;
    ELSEIF order_total >= 500 THEN
        SET discount_rate = 5;
    END IF;
    
    UPDATE orders 
    SET discount = order_total * discount_rate / 100
    WHERE id = order_id;
END //

DELIMITER ;
\`\`\`

### Loops
\`\`\`sql
DELIMITER //

CREATE PROCEDURE generate_report()
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE emp_id INT;
    DECLARE emp_cursor CURSOR FOR SELECT id FROM employees;
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;
    
    OPEN emp_cursor;
    
    read_loop: LOOP
        FETCH emp_cursor INTO emp_id;
        IF done THEN
            LEAVE read_loop;
        END IF;
        -- Process each employee
        INSERT INTO reports (employee_id, generated_at) 
        VALUES (emp_id, NOW());
    END LOOP;
    
    CLOSE emp_cursor;
END //

DELIMITER ;
\`\`\`

### Error Handling
\`\`\`sql
DELIMITER //

CREATE PROCEDURE safe_transfer(
    IN from_acc INT, 
    IN to_acc INT, 
    IN amount DECIMAL(10,2)
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SELECT 'Transfer failed' AS message;
    END;
    
    START TRANSACTION;
    
    UPDATE accounts SET balance = balance - amount WHERE id = from_acc;
    UPDATE accounts SET balance = balance + amount WHERE id = to_acc;
    
    COMMIT;
    SELECT 'Transfer successful' AS message;
END //

DELIMITER ;
\`\`\`

---

> 💡 **Pros:** Security (don't expose tables), Performance (precompiled), Reusability. **Cons:** Harder to version control, Debug, and Test.`,
          resources: [
            { label: "MySQL Stored Procedures", url: "https://dev.mysql.com/doc/refman/8.0/en/create-procedure.html", type: "article" },
          ],
          quiz: [
            { q: "What is the difference between IN and OUT parameters?", options: ["IN is faster", "IN passes values in, OUT returns values", "OUT is for errors only", "They're the same"], answer: 1, explanation: "IN parameters pass values into the procedure. OUT parameters return values to the caller. INOUT does both." },
          ],
        },
        {
          id: "sql_m10_t2",
          title: "Triggers",
          difficulty: "Hard",
          readTime: 10,
          content: `## Triggers

Triggers automatically execute SQL code in response to table events.

### Creating Triggers (MySQL)
\`\`\`sql
CREATE TRIGGER before_employee_insert
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
    SET NEW.created_at = NOW();
    SET NEW.updated_at = NOW();
END;
\`\`\`

### Trigger Timing and Events

| Timing | Event | Use Case |
|--------|-------|----------|
| BEFORE INSERT | Validate/modify data before insert |
| AFTER INSERT | Audit logging, notifications |
| BEFORE UPDATE | Validate/modify data before update |
| AFTER UPDATE | Audit logging, sync |
| BEFORE DELETE | Prevent deletion, archive |
| AFTER DELETE | Cleanup related data |

### NEW and OLD References
\`\`\`sql
-- NEW: the new row (INSERT, UPDATE)
-- OLD: the old row (UPDATE, DELETE)

CREATE TRIGGER log_salary_changes
AFTER UPDATE ON employees
FOR EACH ROW
BEGIN
    IF OLD.salary != NEW.salary THEN
        INSERT INTO salary_audit (employee_id, old_salary, new_salary, changed_at)
        VALUES (NEW.id, OLD.salary, NEW.salary, NOW());
    END IF;
END;
\`\`\`

### Audit Log Trigger
\`\`\`sql
CREATE TRIGGER audit_users
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    INSERT INTO audit_log (table_name, record_id, action, old_data, new_data, changed_at)
    VALUES (
        'users',
        NEW.id,
        'UPDATE',
        JSON_OBJECT('name', OLD.name, 'email', OLD.email),
        JSON_OBJECT('name', NEW.name, 'email', NEW.email),
        NOW()
    );
END;
\`\`\`

### Auto-Update Timestamp
\`\`\`sql
CREATE TRIGGER update_timestamp
BEFORE UPDATE ON products
FOR EACH ROW
BEGIN
    SET NEW.updated_at = NOW();
END;
\`\`\`

### Managing Triggers
\`\`\`sql
-- List triggers
SHOW TRIGGERS;

-- Drop trigger
DROP TRIGGER IF EXISTS before_employee_insert;
\`\`\`

### PostgreSQL Syntax
\`\`\`sql
-- PostgreSQL requires a function
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_timestamp
BEFORE UPDATE ON products
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();
\`\`\`

---

> ⚠️ **Triggers can be hidden complexity** — they run implicitly, making debugging harder. Use sparingly and document well.`,
          resources: [
            { label: "MySQL Triggers", url: "https://dev.mysql.com/doc/refman/8.0/en/triggers.html", type: "article" },
          ],
          quiz: [
            { q: "What is the OLD reference in a trigger?", options: ["The first row in the table", "The row before modification", "The oldest row", "The previous trigger"], answer: 1, explanation: "OLD refers to the row's values before the UPDATE or DELETE. It's available in UPDATE and DELETE triggers." },
          ],
        },
      ],
    },

    // ─── MODULE 11 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m11",
      title: "Database Design and Normalization",
      emoji: "📐",
      topics: [
        {
          id: "sql_m11_t1",
          title: "Database Design Process",
          difficulty: "Medium",
          readTime: 10,
          content: `## Database Design Process

### Design Phases

1. **Requirements Gathering** — Understand what data needs to be stored
2. **Conceptual Design** — ER diagram, entities, relationships
3. **Logical Design** — Convert to relational schema, normalize
4. **Physical Design** — Create tables, indexes, optimize

### Entity-Relationship (ER) Modeling

**Entities:** Things we store data about (Customer, Order, Product)

**Attributes:** Properties of entities (customer_name, order_date)

**Relationships:** How entities connect (Customer places Order)

### Cardinality

| Type | Description | Example |
|------|-------------|---------|
| 1:1 | One to one | User → Profile |
| 1:N | One to many | Customer → Orders |
| M:N | Many to many | Students ↔ Courses |

### Converting ER to Tables
\`\`\`sql
-- 1:1 relationship (FK in either table with UNIQUE)
CREATE TABLE users (id INT PRIMARY KEY);
CREATE TABLE profiles (
    id INT PRIMARY KEY,
    user_id INT UNIQUE,  -- UNIQUE enforces 1:1
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 1:N relationship (FK in "many" side)
CREATE TABLE customers (id INT PRIMARY KEY);
CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- M:N relationship (junction table)
CREATE TABLE students (id INT PRIMARY KEY);
CREATE TABLE courses (id INT PRIMARY KEY);
CREATE TABLE enrollments (
    student_id INT,
    course_id INT,
    enrolled_at DATE,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
\`\`\`

---

> 💡 **Start with requirements, not tables** — understand the business domain before designing the schema.`,
          resources: [
            { label: "Database Design", url: "https://www.lucidchart.com/pages/database-diagram/database-design", type: "article" },
          ],
          quiz: [
            { q: "How do you model a many-to-many relationship in SQL?", options: ["Foreign keys in both tables", "Junction table with foreign keys to both", "Multiple foreign key columns", "It's not possible"], answer: 1, explanation: "M:N relationships require a junction (bridge) table with foreign keys to both related tables." },
          ],
        },
        {
          id: "sql_m11_t2",
          title: "Normalization",
          difficulty: "Hard",
          readTime: 15,
          content: `## Normalization

Normalization organizes data to reduce redundancy and prevent anomalies.

### Why Normalize?

**Problems without normalization:**
- **Update anomaly:** Update one place, forget another
- **Insert anomaly:** Can't insert without unrelated data
- **Delete anomaly:** Deleting one thing removes other data

### First Normal Form (1NF)

**Rule:** All values must be atomic (no arrays, lists, or nested data).

\`\`\`sql
-- Not 1NF (repeating groups)
| id | name  | phones                |
|----|-------|----------------------|
| 1  | Alice | 555-1234, 555-5678   |

-- 1NF (atomic values)
| id | name  | phone    |
|----|-------|----------|
| 1  | Alice | 555-1234 |
| 1  | Alice | 555-5678 |
\`\`\`

### Second Normal Form (2NF)

**Rule:** 1NF + no partial dependencies (non-key columns depend on entire primary key).

\`\`\`sql
-- Not 2NF (student_name depends only on student_id, not full PK)
| student_id | course_id | student_name | grade |
|------------|-----------|--------------|-------|

-- 2NF: separate tables
students (student_id, student_name)
enrollments (student_id, course_id, grade)
\`\`\`

### Third Normal Form (3NF)

**Rule:** 2NF + no transitive dependencies (non-key columns depend only on primary key).

\`\`\`sql
-- Not 3NF (city depends on zip_code, not employee_id directly)
| emp_id | name  | zip_code | city    |
|--------|-------|----------|---------|

-- 3NF: separate tables
employees (emp_id, name, zip_code)
zip_codes (zip_code, city)
\`\`\`

### Boyce-Codd Normal Form (BCNF)

**Rule:** Every determinant is a candidate key.

(Stricter than 3NF, handles rare edge cases)

### Denormalization

Sometimes we intentionally break normalization for performance:

\`\`\`sql
-- Normalized (many joins needed)
SELECT o.*, c.name, c.email 
FROM orders o
JOIN customers c ON o.customer_id = c.id;

-- Denormalized (customer name stored in orders)
SELECT * FROM orders;  -- customer_name already here
\`\`\`

**When to denormalize:**
- Read-heavy workloads (data warehouses)
- Frequently joined data
- Calculated fields (cache totals)

---

> 💡 **Normalize first, denormalize only when proven necessary** for performance.`,
          resources: [
            { label: "Database Normalization", url: "https://www.guru99.com/database-normalization.html", type: "article" },
          ],
          quiz: [
            { q: "What problem does 3NF solve that 2NF doesn't?", options: ["Repeating groups", "Partial dependencies", "Transitive dependencies", "Multi-valued dependencies"], answer: 2, explanation: "3NF eliminates transitive dependencies where a non-key column depends on another non-key column." },
          ],
        },
      ],
    },

    // ─── MODULE 12 ───────────────────────────────────────────────────────────────
    {
      id: "sql_m12",
      title: "Advanced SQL and Real-World Projects",
      emoji: "🚀",
      topics: [
        {
          id: "sql_m12_t1",
          title: "Data Control Language (DCL)",
          difficulty: "Medium",
          readTime: 8,
          content: `## Data Control Language (DCL)

DCL manages permissions and access control.

### GRANT
\`\`\`sql
-- Grant specific privileges
GRANT SELECT, INSERT ON employees TO 'app_user'@'localhost';

-- Grant all privileges on database
GRANT ALL PRIVILEGES ON company_db.* TO 'admin'@'localhost';

-- Grant with ability to grant to others
GRANT SELECT ON products TO 'manager'@'%' WITH GRANT OPTION;
\`\`\`

### REVOKE
\`\`\`sql
-- Remove specific privilege
REVOKE INSERT ON employees FROM 'app_user'@'localhost';

-- Remove all privileges
REVOKE ALL PRIVILEGES ON company_db.* FROM 'intern'@'localhost';
\`\`\`

### Roles
\`\`\`sql
-- Create role
CREATE ROLE read_only;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO read_only;

-- Assign role to user
GRANT read_only TO 'analyst'@'localhost';
\`\`\`

### Row-Level Security (PostgreSQL)
\`\`\`sql
-- Enable RLS on table
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Create policy
CREATE POLICY user_docs ON documents
FOR ALL
USING (user_id = current_user_id());

-- Users can only see their own documents
\`\`\`

---

> 💡 **Principle of least privilege** — grant only the minimum permissions needed.`,
          resources: [
            { label: "SQL GRANT", url: "https://www.w3schools.com/sql/sql_grant.asp", type: "article" },
          ],
          quiz: [
            { q: "What does 'WITH GRANT OPTION' allow?", options: ["Temporary access", "The user can grant the same privilege to others", "Unlimited access", "Read-only access"], answer: 1, explanation: "WITH GRANT OPTION allows the grantee to grant the same privilege to other users." },
          ],
        },
        {
          id: "sql_m12_t2",
          title: "Working with JSON in SQL",
          difficulty: "Medium",
          readTime: 10,
          content: `## Working with JSON in SQL

### MySQL JSON Functions
\`\`\`sql
-- Store JSON
CREATE TABLE products (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    attributes JSON
);

INSERT INTO products VALUES (1, 'Laptop', '{"ram": 16, "storage": 512, "color": "silver"}');

-- Extract values
SELECT 
    name,
    JSON_EXTRACT(attributes, '$.ram') AS ram,
    attributes->>'$.color' AS color  -- shorthand
FROM products;

-- Search JSON
SELECT * FROM products 
WHERE JSON_EXTRACT(attributes, '$.ram') > 8;

-- Modify JSON
UPDATE products 
SET attributes = JSON_SET(attributes, '$.price', 999)
WHERE id = 1;
\`\`\`

### PostgreSQL JSONB
\`\`\`sql
-- JSONB is binary, faster and indexable
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    data JSONB
);

-- Query JSONB
SELECT data->>'name' AS name FROM events;
SELECT data->'address'->>'city' AS city FROM events;

-- Contains operator
SELECT * FROM events WHERE data @> '{"type": "click"}';

-- Index JSONB
CREATE INDEX idx_events_data ON events USING GIN (data);
\`\`\`

### JSON Arrays
\`\`\`sql
-- PostgreSQL: Expand array
SELECT jsonb_array_elements(data->'tags') AS tag FROM posts;

-- MySQL: Extract array element
SELECT JSON_EXTRACT(tags, '$[0]') AS first_tag FROM posts;
\`\`\`

---

> 💡 **Use JSONB in PostgreSQL** for better performance. JSON is stored as text, JSONB as binary.`,
          resources: [
            { label: "PostgreSQL JSON", url: "https://www.postgresql.org/docs/current/functions-json.html", type: "article" },
          ],
          quiz: [
            { q: "What is the advantage of JSONB over JSON in PostgreSQL?", options: ["Smaller storage", "Faster queries and indexable", "Better readability", "More data types"], answer: 1, explanation: "JSONB is stored in binary format, which allows for faster queries and GIN indexing for efficient searches." },
          ],
        },
        {
          id: "sql_m12_t3",
          title: "SQL Interview Questions",
          difficulty: "Hard",
          readTime: 15,
          content: `## SQL Interview Questions

### Find Nth Highest Salary
\`\`\`sql
-- Using DENSE_RANK
WITH ranked AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
)
SELECT DISTINCT salary FROM ranked WHERE rnk = 3;

-- Using LIMIT/OFFSET
SELECT DISTINCT salary FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 2;  -- 3rd highest (0-indexed offset)
\`\`\`

### Find Duplicates
\`\`\`sql
-- Find duplicate emails
SELECT email, COUNT(*) as count
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

-- Delete duplicates, keep first
DELETE FROM users
WHERE id NOT IN (
    SELECT MIN(id) FROM users GROUP BY email
);
\`\`\`

### Running Total
\`\`\`sql
SELECT 
    date,
    amount,
    SUM(amount) OVER (ORDER BY date) AS running_total
FROM transactions;
\`\`\`

### Find Gaps in Sequence
\`\`\`sql
-- Find missing IDs
SELECT t1.id + 1 AS gap_start
FROM orders t1
LEFT JOIN orders t2 ON t1.id + 1 = t2.id
WHERE t2.id IS NULL AND t1.id < (SELECT MAX(id) FROM orders);
\`\`\`

### Second Most Recent Record Per Group
\`\`\`sql
WITH ranked AS (
    SELECT *,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn
    FROM orders
)
SELECT * FROM ranked WHERE rn = 2;
\`\`\`

### Consecutive Days
\`\`\`sql
-- Find users who logged in 3+ consecutive days
WITH numbered AS (
    SELECT 
        user_id,
        login_date,
        login_date - INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY AS grp
    FROM logins
)
SELECT user_id, MIN(login_date) AS streak_start, COUNT(*) AS streak_days
FROM numbered
GROUP BY user_id, grp
HAVING COUNT(*) >= 3;
\`\`\`

### Pivoting Data
\`\`\`sql
-- Convert rows to columns
SELECT 
    product_id,
    SUM(CASE WHEN month = 'Jan' THEN revenue END) AS Jan,
    SUM(CASE WHEN month = 'Feb' THEN revenue END) AS Feb,
    SUM(CASE WHEN month = 'Mar' THEN revenue END) AS Mar
FROM sales
GROUP BY product_id;
\`\`\`

---

> 💡 **Practice these patterns** — they appear in most SQL interviews!`,
          resources: [
            { label: "LeetCode SQL", url: "https://leetcode.com/problemset/database/", type: "practice" },
          ],
          quiz: [
            { q: "How do you find the Nth highest salary efficiently?", options: ["Use ORDER BY and LIMIT N", "Use DENSE_RANK window function", "Use MAX() N times", "Use nested subqueries"], answer: 1, explanation: "DENSE_RANK handles ties correctly and is more efficient than nested subqueries." },
          ],
        },
        {
          id: "sql_m12_t4",
          title: "Real-World Project: E-Commerce Database",
          difficulty: "Hard",
          readTime: 20,
          content: `## Real-World Project: E-Commerce Database

### Schema Design
\`\`\`sql
-- Users
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products
CREATE TABLE products (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    category_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders
CREATE TABLE orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    status ENUM('pending', 'paid', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    total DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Order Items
CREATE TABLE order_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Indexes
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_products_category ON products(category_id);
\`\`\`

### Common Queries

**Top selling products:**
\`\`\`sql
SELECT p.name, SUM(oi.quantity) AS total_sold, SUM(oi.quantity * oi.price) AS revenue
FROM order_items oi
JOIN products p ON oi.product_id = p.id
JOIN orders o ON oi.order_id = o.id
WHERE o.status = 'delivered'
GROUP BY p.id
ORDER BY total_sold DESC
LIMIT 10;
\`\`\`

**Customer lifetime value:**
\`\`\`sql
SELECT 
    u.id,
    u.name,
    COUNT(DISTINCT o.id) AS total_orders,
    SUM(o.total) AS lifetime_value,
    AVG(o.total) AS avg_order_value
FROM users u
LEFT JOIN orders o ON u.id = o.user_id AND o.status = 'delivered'
GROUP BY u.id
ORDER BY lifetime_value DESC;
\`\`\`

**Monthly revenue:**
\`\`\`sql
SELECT 
    DATE_FORMAT(created_at, '%Y-%m') AS month,
    COUNT(*) AS orders,
    SUM(total) AS revenue
FROM orders
WHERE status = 'delivered'
GROUP BY DATE_FORMAT(created_at, '%Y-%m')
ORDER BY month DESC;
\`\`\`

---

> 💡 **This schema can be extended** with addresses, payments, reviews, carts, and more.`,
          resources: [
            { label: "E-Commerce DB Design", url: "https://www.vertabelo.com/blog/e-commerce-database-design/", type: "article" },
          ],
          quiz: [
            { q: "Why separate order_items from orders?", options: ["Performance", "An order can have multiple products (1:N)", "Security", "It's optional"], answer: 1, explanation: "Separating order_items allows an order to contain multiple products, each with its own quantity and price at time of purchase." },
          ],
        },
      ],
    },
  ],
};
