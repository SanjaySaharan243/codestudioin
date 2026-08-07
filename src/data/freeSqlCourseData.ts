import type { CourseModule } from "./courseModuleTypes";

export const sqlFreeModules: CourseModule[] = [
  {
    id: "sql-free-m1",
    number: 1,
    title: "Module 1 – SQL Fundamentals · SQL Command Categories",
    emoji: "📘",
    summary: "Covers SQL Fundamentals, SQL Command Categories, Table Creation and Constraints, Data Types, INSERT, SELECT, UPDATE, and DELETE, Operators and Filtering, SQL Execution Order.",
    content: `## Module 1 – SQL Fundamentals

### SQL Fundamentals

- SQL stands for Structured Query Language.
- SQL is used to communicate with relational database systems.
- SQL can be used to:
- Create databases.
- Create tables.
- Insert data.
- Retrieve data.
- Update data.
- Delete data.
- Control permissions.
- Manage transactions.
- SQL is declarative.
- In declarative programming, the programmer specifies what result is required rather than every implementation step.
- The database optimizer decides an efficient execution plan.
- SQL is standardized by ANSI and ISO.
- MySQL supports standard SQL plus MySQL-specific features.
- ANSI SQL refers to SQL features standardized across database systems.
- SQL keywords are generally written in uppercase for readability.
- SQL statements generally end with a semicolon.
- A database contains tables, views, indexes, procedures, functions, and other objects.
- A table contains rows and columns.
- A row is also called a record or tuple.
- A column is also called an attribute or field.
- A database schema defines the structure of database objects.
- A database instance represents the data stored at a particular moment.
- A NULL value represents missing, unknown, or inapplicable data.
- NULL is not the same as zero.
- NULL is not the same as an empty string.
- SQL uses three-valued logic:
- TRUE.
- FALSE.
- UNKNOWN.
- Any comparison with NULL normally produces UNKNOWN.
- Use IS NULL to check for NULL.
- Use IS NOT NULL to check for a non-NULL value.
- SQL comments can be written using --.
\`\`\`sql
-- This is a single-line comment
26. MySQL also supports block comments.
\`\`\`
\`\`\`sql
/* This is
   a block comment */
27. SQL identifiers include database names, table names, column names, and aliases.
28. Avoid using reserved keywords as table or column names.
29. A table’s degree is the number of columns.
30. A table’s cardinality is the number of rows.
The booklet’s SQL worksheets specifically test NULL, table rows and columns, WHERE, GROUP BY, DISTINCT, UNION, transactions, and database structure.Complete-Placement-Preparation-Booklet-DSA-Core-Subjects-Interview-Guide.pdf
\`\`\`

### SQL Command Categories

- DDL means Data Definition Language.
- DDL defines or changes database structure.
- Common DDL commands:
- CREATE.
- ALTER.
- DROP.
- TRUNCATE.
- CREATE DATABASE creates a database.
\`\`\`sql
CREATE DATABASE company;
35. USE selects a database.
\`\`\`
\`\`\`sql
USE company;
36. CREATE TABLE creates a table.
\`\`\`
\`\`\`sql
CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(50),
    salary DECIMAL(10, 2),
    department_id INT
);
37. ALTER TABLE modifies the structure of an existing table.
38. Add a column:
\`\`\`
\`\`\`sql
ALTER TABLE employees
ADD email VARCHAR(100);
39. Modify a column in MySQL:
\`\`\`
\`\`\`sql
ALTER TABLE employees
MODIFY employee_name VARCHAR(100);
40. Rename a column in MySQL:
\`\`\`
\`\`\`sql
ALTER TABLE employees
RENAME COLUMN employee_name TO full_name;
41. Drop a column:
\`\`\`
\`\`\`sql
ALTER TABLE employees
DROP COLUMN email;
42. DROP TABLE removes both table structure and table data.
\`\`\`
\`\`\`sql
DROP TABLE employees;
43. TRUNCATE TABLE removes all rows while retaining the table structure.
\`\`\`
\`\`\`sql
TRUNCATE TABLE employees;
44. DML means Data Manipulation Language.
45. Common DML commands:
   * INSERT.
   * UPDATE.
   * DELETE.
46. INSERT adds rows.
47. UPDATE modifies existing rows.
48. DELETE removes rows.
49. DQL means Data Query Language.
50. SELECT is the primary DQL command.
51. DCL means Data Control Language.
52. GRANT gives privileges.
53. REVOKE removes privileges.
54. TCL means Transaction Control Language.
55. Common TCL commands:
   * COMMIT.
   * ROLLBACK.
   * SAVEPOINT.
\`\`\`

### Table Creation and Constraints

- A constraint is a rule applied to table data.
- PRIMARY KEY uniquely identifies each row.
- A primary-key column cannot contain NULL.
- A table can have only one primary-key constraint.
- A primary key may contain multiple columns.
- A multi-column primary key is called a composite primary key.
- FOREIGN KEY creates a relationship between two tables.
- A foreign key references a primary key or candidate key in another table.
- A foreign key enforces referential integrity.
- UNIQUE prevents duplicate values.
- NOT NULL prevents missing values.
- DEFAULT provides a value when no value is supplied.
- CHECK restricts allowed values.
- Example:
\`\`\`sql
CREATE TABLE departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50) UNIQUE NOT NULL
);
70. Example with a foreign key:
\`\`\`
\`\`\`sql
CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(50) NOT NULL,
    salary DECIMAL(10, 2) CHECK (salary >= 0),
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES departments(department_id)
);
71. A foreign key may contain NULL if the relationship is optional.
72. A foreign key cannot contain a non-NULL value that does not exist in the referenced table.
73. ON DELETE CASCADE deletes dependent rows automatically.
74. ON UPDATE CASCADE updates dependent foreign-key values automatically.
75. ON DELETE SET NULL sets the foreign key to NULL, provided the column allows NULL.
76. ON DELETE RESTRICT prevents deletion of a referenced row if dependent rows exist.
\`\`\`

### Data Types

- INT stores integer values.
- DECIMAL(p, s) stores exact fixed-point numbers.
- In DECIMAL(10, 2), 10 is the total number of digits and 2 is the number of digits after the decimal point.
- FLOAT and DOUBLE store approximate floating-point values.
- Use DECIMAL for money where exact precision is important.
- CHAR(n) stores fixed-length strings.
- VARCHAR(n) stores variable-length strings up to length n.
- CHAR may be useful when values have fixed length.
- VARCHAR is generally suitable for names, email addresses, and variable-length text.
- TEXT stores larger text values.
- DATE stores date values.
- TIME stores time values.
- DATETIME stores date and time.
- TIMESTAMP stores a timestamp and may have automatic update behavior depending on configuration.
- BOOLEAN in MySQL is commonly treated as a numeric type with values such as 0 and 1.
- Choose data types according to range, precision, storage, and application requirements.

### INSERT, SELECT, UPDATE, and DELETE

- Insert one row:
\`\`\`sql
INSERT INTO departments (department_id, department_name)
VALUES (10, 'IT');
94. Insert multiple rows:
\`\`\`
\`\`\`sql
INSERT INTO departments (department_id, department_name)
VALUES
    (20, 'HR'),
    (30, 'Sales'),
    (40, 'Finance');
95. Select all columns:
\`\`\`
\`\`\`sql
SELECT *
FROM departments;
96. Select specific columns:
\`\`\`
\`\`\`sql
SELECT department_id, department_name
FROM departments;
97. Use an alias for a column:
\`\`\`
\`\`\`sql
SELECT department_name AS department
FROM departments;
98. Filter rows with WHERE:
\`\`\`
\`\`\`sql
SELECT *
FROM employees
WHERE salary > 50000;
99. Update rows:
\`\`\`
\`\`\`sql
UPDATE employees
SET salary = salary * 1.10
WHERE department_id = 10;
100. Always use a proper WHERE condition in UPDATE unless every row should change.
101. Delete selected rows:
\`\`\`
\`\`\`sql
DELETE FROM employees
WHERE employee_id = 101;
102. Omitting WHERE from DELETE may remove every row.
103. SELECT does not permanently modify data.
104. INSERT, UPDATE, and DELETE modify table data.
\`\`\`

### Operators and Filtering

- Comparison operators include:
- =.
- <> or !=.
- >.
- <.
- >=.
- <=.
- AND requires all conditions to be true.
\`\`\`sql
SELECT *
FROM employees
WHERE salary > 40000
  AND department_id = 10;
107. OR requires at least one condition to be true.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
WHERE department_id = 10
   OR department_id = 20;
108. Use parentheses to control logical precedence.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
WHERE department_id = 10
  AND (salary > 40000 OR employee_name = 'Amit');
109. IN checks membership in a list.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
WHERE department_id IN (10, 20, 30);
110. NOT IN excludes values from a list.
111. BETWEEN checks an inclusive range.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
WHERE salary BETWEEN 30000 AND 60000;
112. BETWEEN includes both boundary values.
113. LIKE performs pattern matching.
114. % represents zero or more characters.
115. _ represents exactly one character.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
WHERE employee_name LIKE 'A%';
This returns names beginning with A.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
WHERE employee_name LIKE '_mit';
This may match Amit.
116. IS NULL checks for missing values.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
WHERE department_id IS NULL;
117. IS NOT NULL checks for available values.
118. CASE performs conditional logic.
\`\`\`
\`\`\`sql
SELECT employee_name,
       CASE
           WHEN salary >= 80000 THEN 'High'
           WHEN salary >= 50000 THEN 'Medium'
           ELSE 'Low'
       END AS salary_level
FROM employees;
\`\`\`

### SQL Execution Order

The logical processing order of a typical SQL query is:
- FROM.
- JOIN.
- WHERE.
- GROUP BY.
- HAVING.
- SELECT.
- DISTINCT.
- ORDER BY.
- LIMIT.

**This explains why**
- A SELECT alias may not be available in WHERE.
- Aggregate functions are generally filtered using HAVING.
- WHERE filters rows before grouping.
- HAVING filters groups after grouping.`,
    quiz: [
      {
            "q": "What does SQL stand for?",
            "options": [
                  "Missing, unknown, or inapplicable data",
                  "Checks whether a value belongs to a list or subquery result",
                  "Structured Query Language",
                  "EXISTS"
            ],
            "answer": 2,
            "explanation": "Correct answer: Structured Query Language."
      },
      {
            "q": "Which command retrieves data?",
            "options": [
                  "Inner join",
                  "SELECT",
                  "LIKE",
                  "EXISTS"
            ],
            "answer": 1,
            "explanation": "Correct answer: SELECT."
      },
      {
            "q": "Which clause filters rows?",
            "options": [
                  "All rows",
                  "WHERE",
                  "IN",
                  "ORDER BY"
            ],
            "answer": 1,
            "explanation": "Correct answer: WHERE."
      },
      {
            "q": "Which clause filters groups?",
            "options": [
                  "ORDER BY",
                  "HAVING",
                  "Zero or more characters",
                  "Combines result sets and removes duplicates"
            ],
            "answer": 1,
            "explanation": "Correct answer: HAVING."
      },
      {
            "q": "Which clause sorts results?",
            "options": [
                  "A column or group of columns referencing a key in another table",
                  "ORDER BY",
                  "Transaction Control Language",
                  "Inner join"
            ],
            "answer": 1,
            "explanation": "Correct answer: ORDER BY."
      }
],
    drill: [
      "Revise: SQL Fundamentals",
      "Revise: SQL Command Categories",
      "Revise: Table Creation and Constraints",
      "Revise: Data Types",
      "Revise: INSERT, SELECT, UPDATE, and DELETE",
      "Revise: Operators and Filtering",
      "Revise: SQL Execution Order",
      "Answer from memory: What does SQL stand for?",
      "Answer from memory: Which command retrieves data?",
      "Answer from memory: Which clause filters rows?"
],
  },
  {
    id: "sql-free-m2",
    number: 2,
    title: "Module 2 – Sorting, Grouping, and Aggregate Functions · Joins",
    emoji: "⚡",
    summary: "Covers Sorting, Grouping, and Aggregate Functions, Joins, UNION and Set Operations, Subqueries, Find the highest salary, Find the lowest salary.",
    content: `## Module 2 – Sorting, Grouping, and Aggregate Functions

### Sorting, Grouping, and Aggregate Functions

- ORDER BY sorts result rows.
- Ascending order is the default.
\`\`\`sql
SELECT *
FROM employees
ORDER BY salary;
121. Descending order uses DESC.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
ORDER BY salary DESC;
122. Sort by multiple columns:
\`\`\`
\`\`\`sql
SELECT *
FROM employees
ORDER BY department_id ASC, salary DESC;
123. DISTINCT removes duplicate result rows.
\`\`\`
\`\`\`sql
SELECT DISTINCT department_id
FROM employees;
124. COUNT(*) counts all rows.
\`\`\`
\`\`\`sql
SELECT COUNT(*) AS total_employees
FROM employees;
125. COUNT(column) ignores NULL values in that column.
126. SUM() calculates a total.
\`\`\`
\`\`\`sql
SELECT SUM(salary) AS total_salary
FROM employees;
127. AVG() calculates an average.
\`\`\`
\`\`\`sql
SELECT AVG(salary) AS average_salary
FROM employees;
128. MIN() returns the minimum value.
129. MAX() returns the maximum value.
130. Aggregate functions operate on multiple rows.
131. Scalar functions operate on individual values.
132. GROUP BY creates groups of rows.
\`\`\`
\`\`\`sql
SELECT department_id, COUNT(*) AS employee_count
FROM employees
GROUP BY department_id;
133. HAVING filters groups.
\`\`\`
\`\`\`sql
SELECT department_id, AVG(salary) AS average_salary
FROM employees
GROUP BY department_id
HAVING AVG(salary) > 50000;
134. WHERE is applied before GROUP BY.
135. HAVING is applied after GROUP BY.
136. You can combine WHERE, GROUP BY, and HAVING.
\`\`\`
\`\`\`sql
SELECT department_id, AVG(salary) AS average_salary
FROM employees
WHERE salary IS NOT NULL
GROUP BY department_id
HAVING AVG(salary) > 50000;

Grouping Dry Run
\`\`\`

**Suppose employees contains**

**Employee**

**Department**

**Salary**
A
10
40000
B
10
60000
\`\`\`c
	20
	50000
	D
	20
	70000
\`\`\`

**Query**
\`\`\`sql
SELECT department_id, AVG(salary)
FROM employees
GROUP BY department_id;
\`\`\`

**Grouping**
\`\`\`text
Department 10: 40000, 60000
Department 20: 50000, 70000
Result:
Department
	Average
	10
	50000
	20
	60000
\`\`\`

**If we add**
\`\`\`sql
HAVING AVG(salary) > 55000;
Only department 20 remains.
\`\`\`

### Joins

- A join combines rows from multiple tables.
- An inner join returns only matching rows.
\`\`\`sql
SELECT e.employee_name, d.department_name
FROM employees e
INNER JOIN departments d
    ON e.department_id = d.department_id;
139. A left join returns every row from the left table.
\`\`\`
\`\`\`sql
SELECT e.employee_name, d.department_name
FROM employees e
LEFT JOIN departments d
    ON e.department_id = d.department_id;
140. An unmatched right-side column becomes NULL.
141. A right join returns every row from the right table.
\`\`\`
\`\`\`sql
SELECT e.employee_name, d.department_name
FROM employees e
RIGHT JOIN departments d
    ON e.department_id = d.department_id;
142. A full outer join returns all matching and non-matching rows from both tables.
143. MySQL traditionally does not provide direct FULL OUTER JOIN syntax.
144. Simulate full outer join in MySQL:
\`\`\`
\`\`\`sql
SELECT e.employee_name, d.department_name
FROM employees e
LEFT JOIN departments d
    ON e.department_id = d.department_id

UNION

SELECT e.employee_name, d.department_name
FROM employees e
RIGHT JOIN departments d
    ON e.department_id = d.department_id;
145. A cross join creates every possible pair.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
CROSS JOIN departments;
146. If employees has 4 rows and departments has 3 rows, the cross join may return:
4×3=124 \\times 3 = 124×3=12
rows.
147. A self join joins a table with itself.
148. Self joins are useful for employee-manager relationships.
\`\`\`
\`\`\`sql
SELECT e.employee_name AS employee,
       m.employee_name AS manager
FROM employees e
LEFT JOIN employees m
    ON e.manager_id = m.employee_id;
149. A natural join automatically joins same-named columns, but explicit ON conditions are safer.
150. A join condition should normally use related keys.
151. Joining without a condition may unintentionally produce a Cartesian product.
152. Indexing join columns can improve performance.

Join Dry Run
\`\`\`

**Tables**

**Employees**
ID

**Name**

**Dept**
1
A
10
2
B
20
3
\`\`\`c
	30
	Departments
Dept
	Name
	10
	IT
	20
	HR
	40
	Finance
\`\`\`

**Inner join**
\`\`\`sql
SELECT e.name, d.name
FROM employees e
INNER JOIN departments d
ON e.dept = d.dept;
\`\`\`

**Result**

**Employee**

**Department**
A
IT
B
HR
Employee C is excluded because department 30 has no match. Finance is excluded because no employee belongs to department 40.

**Left join result**

**Employee**

**Department**
A
IT
B
HR
\`\`\`c
	NULL
\`\`\`

### UNION and Set Operations

- UNION combines results from two compatible SELECT statements.
- UNION removes duplicates.
\`\`\`sql
SELECT city FROM customers
UNION
SELECT city FROM suppliers;
155. UNION ALL combines results but retains duplicates.
156. The two queries in a union should have compatible column counts and data types.
157. INTERSECT returns common rows in systems that support it.
158. EXCEPT or MINUS returns rows present in one result but absent in another, depending on the DBMS.
159. UNION is different from a join.
160. A join combines columns horizontally.
161. A union combines compatible rows vertically.
\`\`\`

### Subqueries

- A subquery is a query nested inside another query.
- A subquery may appear in:
- WHERE.
- FROM.
- SELECT.
- HAVING.
- A scalar subquery returns one value.
- A single-row subquery returns at most one row.
- A multi-row subquery returns multiple values.
- IN is useful with multi-row subqueries.
- EXISTS checks whether a subquery returns at least one row.
- NOT EXISTS checks that a subquery returns no rows.
- A correlated subquery depends on the outer query.
- A non-correlated subquery can execute independently.
- A subquery that returns more than one row cannot be used with ordinary =.
- Use IN, ANY, or ALL for multi-row comparisons.
- ANY compares with at least one value from the subquery.
- ALL compares with every value from the subquery.

Subquery: Employees Above Average Salary
\`\`\`sql
SELECT employee_name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);
Execution
\`\`\`

**Inner query**
\`\`\`sql
SELECT AVG(salary)
FROM employees;
Suppose average salary is:
\`\`\`
\`\`\`text
55000
Outer query becomes conceptually:
\`\`\`
\`\`\`sql
SELECT employee_name, salary
FROM employees
WHERE salary > 55000;

Subquery: Second Highest Salary
\`\`\`
\`\`\`sql
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (
    SELECT MAX(salary)
    FROM employees
);
Dry Run
\`\`\`

**Suppose salaries are**
\`\`\`text
90000, 70000, 70000, 50000
Inner query:
\`\`\`
\`\`\`text
MAX(salary) = 90000
Outer filter:
\`\`\`
\`\`\`text
salary < 90000
Remaining salaries:
\`\`\`
\`\`\`text
70000, 70000, 50000
Final result:
\`\`\`
\`\`\`text
70000

Subquery with IN
\`\`\`
\`\`\`sql
SELECT employee_name
FROM employees
WHERE department_id IN (
    SELECT department_id
    FROM departments
    WHERE department_name IN ('IT', 'HR')
);

Subquery with EXISTS
\`\`\`
\`\`\`sql
SELECT d.department_name
FROM departments d
WHERE EXISTS (
    SELECT 1
    FROM employees e
    WHERE e.department_id = d.department_id
);
This returns departments having at least one employee.

Correlated Subquery
\`\`\`
\`\`\`sql
SELECT e.employee_name, e.salary, e.department_id
FROM employees e
WHERE e.salary > (
    SELECT AVG(e2.salary)
    FROM employees e2
    WHERE e2.department_id = e.department_id
);
This compares each employee’s salary with the average salary of that employee’s own department.
\`\`\`

### Find the highest salary

\`\`\`sql
SELECT MAX(salary)
FROM employees;
\`\`\`

### Find the lowest salary

\`\`\`sql
SELECT MIN(salary)
FROM employees;
\`\`\``,
    quiz: [
      {
            "q": "Which clause groups rows?",
            "options": [
                  "GROUP BY",
                  "A query nested inside another query",
                  "Checks whether a value belongs to a list or subquery result",
                  "ROLLBACK"
            ],
            "answer": 0,
            "explanation": "Correct answer: GROUP BY."
      },
      {
            "q": "What does DISTINCT do?",
            "options": [
                  "Checks an inclusive range",
                  "Transaction Control Language",
                  "Removes duplicate rows from the result",
                  "Combines result sets and removes duplicates"
            ],
            "answer": 2,
            "explanation": "Correct answer: Removes duplicate rows from the result."
      },
      {
            "q": "What does COUNT(*) count?",
            "options": [
                  "Inner join",
                  "REVOKE",
                  "All rows",
                  "SELECT"
            ],
            "answer": 2,
            "explanation": "Correct answer: All rows."
      },
      {
            "q": "What does COUNT(column) ignore?",
            "options": [
                  "NULL values",
                  "GROUP BY",
                  "A column or group of columns referencing a key in another table",
                  "IN"
            ],
            "answer": 0,
            "explanation": "Correct answer: NULL values."
      },
      {
            "q": "Which command modifies existing rows?",
            "options": [
                  "Data Definition Language",
                  "A column or group of columns referencing a key in another table",
                  "GRANT",
                  "UPDATE"
            ],
            "answer": 3,
            "explanation": "Correct answer: UPDATE."
      }
],
    drill: [
      "Revise: Sorting, Grouping, and Aggregate Functions",
      "Revise: Joins",
      "Revise: UNION and Set Operations",
      "Revise: Subqueries",
      "Revise: Find the highest salary",
      "Revise: Find the lowest salary",
      "Answer from memory: Which clause groups rows?",
      "Answer from memory: What does DISTINCT do?",
      "Answer from memory: What does COUNT(*) count?"
],
  },
  {
    id: "sql-free-m3",
    number: 3,
    title: "Module 3 – Find total salary · Count employees",
    emoji: "🧠",
    summary: "Covers Find total salary, Count employees, Count employees per department, Departments with more than five employees, Employees earning more than 50000, Employees with no department.",
    content: `## Module 3 – Find total salary

### Find total salary

\`\`\`sql
SELECT SUM(salary)
FROM employees;
\`\`\`

### Count employees

\`\`\`sql
SELECT COUNT(*)
FROM employees;
\`\`\`

### Count employees per department

\`\`\`sql
SELECT department_id, COUNT(*)
FROM employees
GROUP BY department_id;
\`\`\`

### Departments with more than five employees

\`\`\`sql
SELECT department_id, COUNT(*) AS employee_count
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 5;
\`\`\`

### Employees earning more than 50000

\`\`\`sql
SELECT *
FROM employees
WHERE salary > 50000;
\`\`\`

### Employees with no department

\`\`\`sql
SELECT *
FROM employees
WHERE department_id IS NULL;
\`\`\``,
    quiz: [
      {
            "q": "Which command removes selected rows?",
            "options": [
                  "GRANT",
                  "HAVING",
                  "DELETE",
                  "Missing, unknown, or inapplicable data"
            ],
            "answer": 2,
            "explanation": "Correct answer: DELETE."
      },
      {
            "q": "Which command removes the table definition?",
            "options": [
                  "IN",
                  "The average of non-NULL values",
                  "DROP TABLE",
                  "A column or group of columns that uniquely identifies each row"
            ],
            "answer": 2,
            "explanation": "Correct answer: DROP TABLE."
      },
      {
            "q": "Which command removes all rows but retains the table?",
            "options": [
                  "Data Manipulation Language",
                  "UPDATE",
                  "Checks an inclusive range",
                  "TRUNCATE TABLE"
            ],
            "answer": 3,
            "explanation": "Correct answer: TRUNCATE TABLE."
      },
      {
            "q": "What does NULL indicate?",
            "options": [
                  "ROLLBACK",
                  "Transaction Control Language",
                  "Missing, unknown, or inapplicable data",
                  "Left outer join"
            ],
            "answer": 2,
            "explanation": "Correct answer: Missing, unknown, or inapplicable data."
      },
      {
            "q": "How do you test for NULL?",
            "options": [
                  "Data Manipulation Language",
                  "Use IS NULL",
                  "Exactly one character",
                  "Combines result sets and removes duplicates"
            ],
            "answer": 1,
            "explanation": "Correct answer: Use IS NULL."
      }
],
    drill: [
      "Revise: Find total salary",
      "Revise: Count employees",
      "Revise: Count employees per department",
      "Revise: Departments with more than five employees",
      "Revise: Employees earning more than 50000",
      "Revise: Employees with no department",
      "Answer from memory: Which command removes selected rows?",
      "Answer from memory: Which command removes the table definition?",
      "Answer from memory: Which command removes all rows but retains the table?"
],
  },
  {
    id: "sql-free-m4",
    number: 4,
    title: "Module 4 – Duplicate salaries · Employees with duplicate names",
    emoji: "🔧",
    summary: "Covers Duplicate salaries, Employees with duplicate names, Second highest distinct salary, Third highest salary using LIMIT, Employees earning more than their manager, Departments with no employees.",
    content: `## Module 4 – Duplicate salaries

### Duplicate salaries

\`\`\`sql
SELECT salary, COUNT(*) AS frequency
FROM employees
GROUP BY salary
HAVING COUNT(*) > 1;
\`\`\`

### Employees with duplicate names

\`\`\`sql
SELECT employee_name, COUNT(*) AS frequency
FROM employees
GROUP BY employee_name
HAVING COUNT(*) > 1;
\`\`\`

### Second highest distinct salary

\`\`\`sql
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (
    SELECT MAX(salary)
    FROM employees
);
\`\`\`

### Third highest salary using LIMIT

\`\`\`sql
SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 2;
LIMIT and OFFSET are common MySQL features; syntax may differ in other SQL systems.
\`\`\`

### Employees earning more than their manager

\`\`\`sql
SELECT e.employee_name
FROM employees e
JOIN employees m
    ON e.manager_id = m.employee_id
WHERE e.salary > m.salary;
\`\`\`

### Departments with no employees

\`\`\`sql
SELECT d.department_id, d.department_name
FROM departments d
LEFT JOIN employees e
    ON d.department_id = e.department_id
WHERE e.employee_id IS NULL;
\`\`\``,
    quiz: [
      {
            "q": "Which join returns only matching rows?",
            "options": [
                  "Structured Query Language",
                  "Inner join",
                  "The maximum value",
                  "A column or group of columns referencing a key in another table"
            ],
            "answer": 1,
            "explanation": "Correct answer: Inner join."
      },
      {
            "q": "Which join returns every row from the left table?",
            "options": [
                  "Left outer join",
                  "COMMIT",
                  "Use IS NULL",
                  "ROLLBACK"
            ],
            "answer": 0,
            "explanation": "Correct answer: Left outer join."
      },
      {
            "q": "What does a cross join produce?",
            "options": [
                  "Cartesian product",
                  "All rows",
                  "The average of non-NULL values",
                  "UPDATE"
            ],
            "answer": 0,
            "explanation": "Correct answer: Cartesian product."
      },
      {
            "q": "Which operator performs pattern matching?",
            "options": [
                  "Checks whether a value belongs to a list or subquery result",
                  "A query nested inside another query",
                  "GROUP BY",
                  "LIKE"
            ],
            "answer": 3,
            "explanation": "Correct answer: LIKE."
      },
      {
            "q": "What does % mean in a LIKE pattern?",
            "options": [
                  "Cartesian product",
                  "Inner join",
                  "EXISTS",
                  "Zero or more characters"
            ],
            "answer": 3,
            "explanation": "Correct answer: Zero or more characters."
      }
],
    drill: [
      "Revise: Duplicate salaries",
      "Revise: Employees with duplicate names",
      "Revise: Second highest distinct salary",
      "Revise: Third highest salary using LIMIT",
      "Revise: Employees earning more than their manager",
      "Revise: Departments with no employees",
      "Answer from memory: Which join returns only matching rows?",
      "Answer from memory: Which join returns every row from the left table?",
      "Answer from memory: What does a cross join produce?"
],
  },
  {
    id: "sql-free-m5",
    number: 5,
    title: "Module 5 – Employees whose name starts with A · Employees hired in 2026",
    emoji: "🎯",
    summary: "Covers Employees whose name starts with A, Employees hired in 2026, Employees sorted by salary, Average salary by department, Maximum salary in each department, Employees having maximum salary in their department.",
    content: `## Module 5 – Employees whose name starts with A

### Employees whose name starts with A

\`\`\`sql
SELECT *
FROM employees
WHERE employee_name LIKE 'A%';
\`\`\`

### Employees hired in 2026

\`\`\`sql
SELECT *
FROM employees
WHERE YEAR(join_date) = 2026;
\`\`\`

### Employees sorted by salary

\`\`\`sql
SELECT *
FROM employees
ORDER BY salary DESC;
\`\`\`

### Average salary by department

\`\`\`sql
SELECT department_id, AVG(salary) AS average_salary
FROM employees
GROUP BY department_id;
\`\`\`

### Maximum salary in each department

\`\`\`sql
SELECT department_id, MAX(salary) AS maximum_salary
FROM employees
GROUP BY department_id;
\`\`\`

### Employees having maximum salary in their department

\`\`\`sql
SELECT e.employee_name, e.department_id, e.salary
FROM employees e
WHERE e.salary = (
    SELECT MAX(e2.salary)
    FROM employees e2
    WHERE e2.department_id = e.department_id
);
\`\`\``,
    quiz: [
      {
            "q": "What does _ mean in a LIKE pattern?",
            "options": [
                  "Exactly one character",
                  "A query nested inside another query",
                  "COMMIT",
                  "GROUP BY"
            ],
            "answer": 0,
            "explanation": "Correct answer: Exactly one character."
      },
      {
            "q": "What does BETWEEN do?",
            "options": [
                  "Checks an inclusive range",
                  "REVOKE",
                  "TRUNCATE TABLE",
                  "WHERE"
            ],
            "answer": 0,
            "explanation": "Correct answer: Checks an inclusive range."
      },
      {
            "q": "What does IN do?",
            "options": [
                  "NULL values",
                  "All rows",
                  "COMMIT",
                  "Checks whether a value belongs to a list or subquery result"
            ],
            "answer": 3,
            "explanation": "Correct answer: Checks whether a value belongs to a list or subquery result."
      },
      {
            "q": "What does UNION do?",
            "options": [
                  "Combines result sets and removes duplicates",
                  "HAVING",
                  "COMMIT",
                  "Data Control Language"
            ],
            "answer": 0,
            "explanation": "Correct answer: Combines result sets and removes duplicates."
      },
      {
            "q": "What is the difference between UNION and UNION ALL?",
            "options": [
                  "EXISTS",
                  "Data Definition Language",
                  "IN",
                  "UNION removes duplicates; UNION ALL retains them"
            ],
            "answer": 3,
            "explanation": "Correct answer: UNION removes duplicates; UNION ALL retains them."
      }
],
    drill: [
      "Revise: Employees whose name starts with A",
      "Revise: Employees hired in 2026",
      "Revise: Employees sorted by salary",
      "Revise: Average salary by department",
      "Revise: Maximum salary in each department",
      "Revise: Employees having maximum salary in their department",
      "Answer from memory: What does _ mean in a LIKE pattern?",
      "Answer from memory: What does BETWEEN do?",
      "Answer from memory: What does IN do?"
],
  },
  {
    id: "sql-free-m6",
    number: 6,
    title: "Module 6 – MySQL-Specific Concepts · ANSI SQL vs MySQL",
    emoji: "🚀",
    summary: "Covers MySQL-Specific Concepts, ANSI SQL vs MySQL, SQL Query Dry Run, SQL MCQ Questions and Answers, Tricky SQL Concepts, Final Virtusa SQL Preparation Priority.",
    content: `## Module 6 – MySQL-Specific Concepts

### MySQL-Specific Concepts

- MySQL uses LIMIT to restrict the number of returned rows.
\`\`\`sql
SELECT *
FROM employees
LIMIT 5;
177. MySQL uses LIMIT offset, count.
\`\`\`
\`\`\`sql
SELECT *
FROM employees
LIMIT 10, 5;
This skips 10 rows and returns the next 5.
178. MySQL supports AUTO_INCREMENT.
\`\`\`
\`\`\`sql
CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100)
);
179. MySQL supports IFNULL().
\`\`\`
\`\`\`sql
SELECT IFNULL(commission, 0)
FROM employees;
180. MySQL supports COALESCE().
\`\`\`
\`\`\`sql
SELECT COALESCE(commission, 0)
FROM employees;
181. COALESCE() returns the first non-NULL value.
182. MySQL supports string functions such as:
   * CONCAT.
   * UPPER.
   * LOWER.
   * LENGTH.
   * SUBSTRING.
   * TRIM.
183. Example:
\`\`\`
\`\`\`sql
SELECT UPPER(employee_name)
FROM employees;
184. MySQL supports date functions such as:
   * YEAR.
   * MONTH.
   * DAY.
   * DATEDIFF.
   * NOW.
185. Example:
\`\`\`
\`\`\`sql
SELECT employee_name, DATEDIFF(CURDATE(), join_date)
FROM employees;
186. MySQL commonly uses the InnoDB storage engine for transactions and foreign keys.
187. MySQL supports views.
\`\`\`
\`\`\`sql
CREATE VIEW high_salary_employees AS
SELECT employee_id, employee_name, salary
FROM employees
WHERE salary > 80000;
188. Query a view:
\`\`\`
\`\`\`sql
SELECT *
FROM high_salary_employees;
189. Drop a view:
\`\`\`
\`\`\`sql
DROP VIEW high_salary_employees;
190. MySQL supports stored procedures.
\`\`\`
\`\`\`sql
DELIMITER //

CREATE PROCEDURE GetEmployees()
BEGIN
    SELECT *
    FROM employees;
END //

DELIMITER ;
191. MySQL supports triggers.
\`\`\`
\`\`\`sql
CREATE TRIGGER before_employee_insert
BEFORE INSERT ON employees
FOR EACH ROW
SET NEW.employee_name = UPPER(NEW.employee_name);
192. MySQL supports indexes.
\`\`\`
\`\`\`sql
CREATE INDEX idx_employee_salary
ON employees(salary);
193. Drop an index in MySQL:
\`\`\`
\`\`\`sql
DROP INDEX idx_employee_salary
ON employees;
\`\`\`

### ANSI SQL vs MySQL

- ANSI SQL is the standardized form of SQL.
- MySQL supports ANSI SQL features plus vendor-specific extensions.
- SELECT, WHERE, GROUP BY, HAVING, JOIN, and ORDER BY are common standard SQL features.
- LIMIT is widely used in MySQL but is not universal ANSI SQL syntax.
- SQL Server commonly uses TOP.
- Standard SQL and some systems use FETCH FIRST.
- MySQL uses AUTO_INCREMENT.
- Other databases use different auto-generated-column mechanisms.
- MySQL uses backticks for identifier quoting:
\`\`\`sql
SELECT 'name'
FROM employees;
203. Standard SQL commonly uses double quotes for identifiers, depending on configuration.
204. Date, string, pagination, and auto-increment syntax may vary across DBMSs.
205. In interviews, distinguish standard SQL concepts from MySQL-specific syntax.
\`\`\`

### SQL Query Dry Run

**Suppose we have**

**Employees**
ID

**Name**

**Dept**

**Salary**
1

**Amit**
10
40000
2

**Ravi**
10
60000
3

**Neha**
20
70000
4

**Sara**
20
50000

**Query**
\`\`\`sql
SELECT department_id,
       COUNT(*) AS total,
       AVG(salary) AS average_salary
FROM employees
WHERE salary >= 50000
GROUP BY department_id
HAVING AVG(salary) > 55000
ORDER BY average_salary DESC;
Step 1: Apply WHERE
Rows with salary at least 50000:
Name
	Dept
	Salary
	Ravi
	10
	60000
	Neha
	20
	70000
	Sara
	20
	50000
	Step 2: Apply GROUP BY
\`\`\`
\`\`\`text
Dept 10: 60000
Dept 20: 70000, 50000
Step 3: Calculate aggregates
Dept
	Count
	Average
	10
	1
	60000
	20
	2
	60000
	Step 4: Apply HAVING
Both averages are greater than 55000.
Step 5: Apply ORDER BY
Both groups have average 60000, so either order may be used unless a tie-breaker is specified.
\`\`\`

### SQL MCQ Questions and Answers

Q1. What does SQL stand for?
Answer: Structured Query Language.
Q2. Which command retrieves data?
Answer: SELECT.
Q3. Which clause filters rows?
Answer: WHERE.
Q4. Which clause filters groups?
Answer: HAVING.
Q5. Which clause sorts results?
Answer: ORDER BY.
Q6. Which clause groups rows?
Answer: GROUP BY.
Q7. What does DISTINCT do?
Answer: Removes duplicate rows from the result.
Q8. What does COUNT(*) count?
Answer: All rows.
Q9. What does COUNT(column) ignore?
Answer: NULL values.
Q10. Which command modifies existing rows?
Answer: UPDATE.
Q11. Which command removes selected rows?
Answer: DELETE.
Q12. Which command removes the table definition?
Answer: DROP TABLE.
Q13. Which command removes all rows but retains the table?
Answer: TRUNCATE TABLE.
Q14. What does NULL indicate?
Answer: Missing, unknown, or inapplicable data.
Q15. How do you test for NULL?
Answer: Use IS NULL.
Q16. Which join returns only matching rows?
Answer: Inner join.
Q17. Which join returns every row from the left table?
Answer: Left outer join.
Q18. What does a cross join produce?
Answer: Cartesian product.
Q19. Which operator performs pattern matching?
Answer: LIKE.
Q20. What does % mean in a LIKE pattern?
Answer: Zero or more characters.
Q21. What does _ mean in a LIKE pattern?
Answer: Exactly one character.
Q22. What does BETWEEN do?
Answer: Checks an inclusive range.
Q23. What does IN do?
Answer: Checks whether a value belongs to a list or subquery result.
Q24. What does UNION do?
Answer: Combines result sets and removes duplicates.
Q25. What is the difference between UNION and UNION ALL?
Answer: UNION removes duplicates; UNION ALL retains them.
Q26. What is a subquery?
Answer: A query nested inside another query.
Q27. Which operator checks whether a subquery returns any row?
Answer: EXISTS.
Q28. Which operator is useful for a multi-row subquery?
Answer: IN.
Q29. What does MAX() return?
Answer: The maximum value.
Q30. What does AVG() return?
Answer: The average of non-NULL values.
Q31. What is DDL?
Answer: Data Definition Language.
Q32. What is DML?
Answer: Data Manipulation Language.
Q33. What is DCL?
Answer: Data Control Language.
Q34. What is TCL?
Answer: Transaction Control Language.
Q35. Which command gives permissions?
Answer: GRANT.
Q36. Which command removes permissions?
Answer: REVOKE.
Q37. Which command permanently saves a transaction?
Answer: COMMIT.
Q38. Which command undoes a transaction?
Answer: ROLLBACK.
Q39. What is a primary key?
Answer: A column or group of columns that uniquely identifies each row.
Q40. What is a foreign key?
Answer: A column or group of columns referencing a key in another table.

### Tricky SQL Concepts

Trick 1: WHERE vs HAVING

**Incorrect**
\`\`\`sql
SELECT department_id, AVG(salary)
FROM employees
WHERE AVG(salary) > 50000
GROUP BY department_id;
\`\`\`

**Correct**
\`\`\`sql
SELECT department_id, AVG(salary)
FROM employees
GROUP BY department_id
HAVING AVG(salary) > 50000;

Trick 2: NULL
\`\`\`

**Incorrect**
\`\`\`sql
WHERE department_id = NULL
Correct:
\`\`\`
\`\`\`sql
WHERE department_id IS NULL

Trick 3: COUNT(*) vs COUNT(column)
If a table has 5 rows but 2 rows have NULL salary:
\`\`\`
\`\`\`sql
COUNT(*)       = 5
COUNT(salary)  = 3

Trick 4: DELETE, TRUNCATE, and DROP
* DELETE: Removes rows.
* TRUNCATE: Removes all rows but retains structure.
* DROP: Removes rows and structure.

Trick 5: Left Join and WHERE
\`\`\`

**This may behave like an inner join**
\`\`\`sql
SELECT *
FROM employees e
LEFT JOIN departments d
    ON e.department_id = d.department_id
WHERE d.department_name = 'IT';
\`\`\`

**To preserve unmatched employees and filter during matching**
\`\`\`sql
SELECT *
FROM employees e
LEFT JOIN departments d
    ON e.department_id = d.department_id
   AND d.department_name = 'IT';

Trick 6: UNION vs Join
* UNION combines rows vertically.
* JOIN combines related columns horizontally.

Trick 7: IN and NULL
NOT IN can produce unexpected results when the subquery contains NULL. NOT EXISTS is often safer for anti-join logic.

Trick 8: BETWEEN
BETWEEN 10 AND 20 includes both 10 and 20.

Trick 9: Aggregate Functions
Aggregate functions generally ignore NULL values, except COUNT(*), which counts rows.

Trick 10: SQL Evaluation Order
A query is logically processed from FROM and JOIN toward WHERE, grouping, selection, ordering, and limiting. This is why aliases and aggregates are not available in every clause.
\`\`\`

### Final Virtusa SQL Preparation Priority

**Study these topics first**
- SELECT, WHERE, ORDER BY, and DISTINCT.
- GROUP BY, aggregate functions, and HAVING.
- Inner, left, right, full, cross, and self joins.
- Primary key, foreign key, unique key, and constraints.
- NULL handling.
- DELETE, TRUNCATE, and DROP.
- UNION versus UNION ALL.
- Subqueries with IN, EXISTS, ANY, and ALL.
- Correlated subqueries.
- Second-highest and nth-highest salary queries.
- Duplicate detection.
- Employees above average salary.
- Employees with no matching department.
- Self join for employee-manager relationships.
- MySQL LIMIT, AUTO_INCREMENT, IFNULL, COALESCE, views, and indexes.
- ANSI SQL versus MySQL-specific syntax.
- COUNT(*) versus COUNT(column).
- Query execution order.
- Basic query optimization.
- Commit, rollback, and transaction basics.`,
    quiz: [
      {
            "q": "What is a subquery?",
            "options": [
                  "A query nested inside another query",
                  "EXISTS",
                  "Transaction Control Language",
                  "Combines result sets and removes duplicates"
            ],
            "answer": 0,
            "explanation": "Correct answer: A query nested inside another query."
      },
      {
            "q": "Which operator checks whether a subquery returns any row?",
            "options": [
                  "ORDER BY",
                  "EXISTS",
                  "Cartesian product",
                  "Left outer join"
            ],
            "answer": 1,
            "explanation": "Correct answer: EXISTS."
      },
      {
            "q": "Which operator is useful for a multi-row subquery?",
            "options": [
                  "Checks whether a value belongs to a list or subquery result",
                  "SELECT",
                  "WHERE",
                  "IN"
            ],
            "answer": 3,
            "explanation": "Correct answer: IN."
      },
      {
            "q": "What does MAX() return?",
            "options": [
                  "Zero or more characters",
                  "IN",
                  "The maximum value",
                  "GRANT"
            ],
            "answer": 2,
            "explanation": "Correct answer: The maximum value."
      },
      {
            "q": "What does AVG() return?",
            "options": [
                  "The average of non-NULL values",
                  "UPDATE",
                  "WHERE",
                  "Cartesian product"
            ],
            "answer": 0,
            "explanation": "Correct answer: The average of non-NULL values."
      }
],
    drill: [
      "Revise: MySQL-Specific Concepts",
      "Revise: ANSI SQL vs MySQL",
      "Revise: SQL Query Dry Run",
      "Revise: SQL MCQ Questions and Answers",
      "Revise: Tricky SQL Concepts",
      "Revise: Final Virtusa SQL Preparation Priority",
      "Answer from memory: What is a subquery?",
      "Answer from memory: Which operator checks whether a subquery returns any row?",
      "Answer from memory: Which operator is useful for a multi-row subquery?"
],
  },
];
