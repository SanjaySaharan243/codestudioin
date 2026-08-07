import type { CourseModule } from "./courseModuleTypes";

export const dbmsFreeModules: CourseModule[] = [
  {
    id: "dbms-free-m1",
    number: 1,
    title: "Module 1 – DBMS Fundamentals · Relational Database Concepts",
    emoji: "📘",
    summary: "Covers DBMS Fundamentals, Relational Database Concepts, ER Model and Database Design.",
    content: `## Module 1 – DBMS Fundamentals

### DBMS Fundamentals

- A database is an organized collection of related data.
- A DBMS is software used to create, store, retrieve, update, secure, and manage data.
- Examples of DBMS include:
- MySQL.
- Oracle Database.
- PostgreSQL.
- Microsoft SQL Server.
- MongoDB.
- Redis.
- A DBMS provides an interface between users/applications and stored data.
- Major functions of a DBMS include:
- Data storage.
- Data retrieval.
- Data insertion.
- Data modification.
- Data deletion.
- Security.
- Backup and recovery.
- Concurrency control.
- Transaction management.
- A file-processing system stores data in separate application-specific files.
- A major disadvantage of traditional file systems is data redundancy.
- Data redundancy means storing the same data repeatedly.
- Redundancy can cause:
- Wasted storage.
- Inconsistent values.
- Update anomalies.
- Insert anomalies.
- Delete anomalies.
- A DBMS reduces uncontrolled redundancy by centralizing data management.
- Data inconsistency occurs when the same data has different values in different places.
- Data integrity means maintaining the accuracy and consistency of data.
- Data security protects data from unauthorized access or modification.
- Data availability means that authorized users can access data when required.
- Data independence means changing one level of the database without requiring changes at another level.
- Logical data independence allows changes to the logical schema without changing external views or applications.
- Physical data independence allows changes to physical storage without changing the logical schema.
- A database schema describes the structure of the database.
- A database instance is the actual data stored in the database at a particular time.
- The schema changes rarely, while the database instance changes frequently.
- A data model defines how data, relationships, constraints, and operations are represented.
- Common data models include:
- Relational.
- Hierarchical.
- Network.
- Object-oriented.
- Document.
- Graph.
- Key-value.
- A relational DBMS, or RDBMS, stores data in tables.
- An RDBMS represents relationships using keys and constraints.
- SQL is the standard language used to interact with relational databases.
- RDBMS examples include MySQL, Oracle, SQL Server, and PostgreSQL.
- A database administrator, or DBA, manages database security, performance, backup, and recovery.
- A DBMS may support multiple users accessing the same data concurrently.
- Concurrency control prevents simultaneous operations from producing inconsistent results.
- A DBMS uses transactions to maintain reliable database operations.

### Relational Database Concepts

- A relational database stores information in relations, commonly represented as tables.
- A table contains rows and columns.
- A row represents one record or tuple.
- A column represents an attribute or field.
- A relation is a table in the relational model.
- A tuple is a row in a relation.
- An attribute is a named column of a relation.
- A domain is the set of permitted values for an attribute.
- A relation should not contain duplicate tuples in the pure relational model.
- The order of rows in a relational table is not logically significant.
- The order of columns is also not logically significant, although SQL displays them in a selected order.
- A relational schema defines the relation name, attributes, and constraints.
- A primary key uniquely identifies each row in a table.
- A primary key cannot contain NULL.
- A table can have only one primary-key constraint, although the key may contain multiple columns.
- A composite primary key contains more than one column.
- A candidate key is a minimal set of attributes that uniquely identifies a row.
- A table can have multiple candidate keys.
- One candidate key is selected as the primary key.
- A superkey is any set of attributes that uniquely identifies a row.
- Every candidate key is a superkey.
- Every superkey is not necessarily a candidate key because it may contain unnecessary attributes.
- A foreign key is an attribute that refers to a key in another table.
- A foreign key establishes a relationship between tables.
- A foreign key generally references a primary key or a candidate key.
- A foreign key may contain NULL if the column is not declared NOT NULL.
- Referential integrity ensures that a foreign-key value refers to a valid referenced row or is NULL.
- A unique key ensures that values in a column or column group are unique.
- A table may have multiple unique constraints.
- The treatment of NULL in a unique column can vary by DBMS.
- A natural key is based on meaningful real-world data, such as an email or national ID.
- A surrogate key is an artificial identifier, such as an auto-increment integer.
- A composite key is useful when no single attribute uniquely identifies a record.
- A relationship describes an association between entities.
- A one-to-one relationship maps one entity to one entity.
- A one-to-many relationship maps one entity to multiple entities.
- A many-to-many relationship maps multiple entities on both sides.
- A many-to-many relationship is commonly implemented using an associative or junction table.
- A weak entity depends on another entity for identification.
- An entity is a distinguishable real-world object.
- An attribute describes a property of an entity.
- A simple attribute cannot be divided into smaller meaningful parts.
- A composite attribute can be divided into subattributes.
- A derived attribute is calculated from other attributes.
- A multivalued attribute can have multiple values for one entity.

### ER Model and Database Design

- ER stands for Entity-Relationship.
- An ER diagram visually represents entities, attributes, and relationships.
- Entities are commonly represented by rectangles.
- Attributes are commonly represented by ellipses.
- Relationships are commonly represented by diamonds.
- A primary-key attribute is often underlined in an ER diagram.
- ER modeling helps identify data requirements before creating tables.
- Database design generally involves:
- Requirement analysis.
- Entity identification.
- Attribute identification.
- Relationship identification.
- Constraint definition.
- Schema conversion.
- Normalization.
- Performance planning.
- An ER diagram can be converted into a relational schema.
- A strong entity generally becomes a table.
- A strong entity’s attributes become table columns.
- A strong entity’s key becomes the table’s primary key.
- A one-to-many relationship is usually represented by placing the primary key of the “one” table as a foreign key in the “many” table.
- A many-to-many relationship is represented using a separate junction table.
- The junction table usually contains foreign keys referencing both participating tables.
- Cardinality specifies how many instances of one entity can be related to another.
- Common cardinalities include:
- One-to-one.
- One-to-many.
- Many-to-many.
- Participation specifies whether participation in a relationship is mandatory or optional.
- Total participation means every entity must participate.
- Partial participation means participation is optional for some entities.
- A good database design reduces redundancy and preserves integrity.
- Over-normalization may increase the number of joins required.
- Denormalization may improve read performance but can introduce redundancy.
- A database constraint is a rule applied to data.
- Common constraints include:
- PRIMARY KEY.
- FOREIGN KEY.
- UNIQUE.
- NOT NULL.
- CHECK.
- DEFAULT.`,
    quiz: [
      {
            "q": "What is the purpose of a DBMS?",
            "options": [
                  "A transaction fully completes or has no effect",
                  "SELECT",
                  "Referential integrity",
                  "To store, manage, retrieve, secure, and manipulate data efficiently"
            ],
            "answer": 3,
            "explanation": "Correct answer: To store, manage, retrieve, secure, and manipulate data efficiently."
      },
      {
            "q": "Which DBMS model stores data in rows and columns?",
            "options": [
                  "Reading uncommitted data from another transaction",
                  "Atomic values and no repeating groups",
                  "DROP TABLE",
                  "Relational DBMS"
            ],
            "answer": 3,
            "explanation": "Correct answer: Relational DBMS."
      },
      {
            "q": "What does a row represent in a relational table?",
            "options": [
                  "Yes",
                  "A tuple or record",
                  "Atomic values and no repeating groups",
                  "Referential integrity"
            ],
            "answer": 1,
            "explanation": "Correct answer: A tuple or record."
      },
      {
            "q": "What does a column represent?",
            "options": [
                  "Adding more machines or nodes to increase capacity",
                  "To uniquely identify each row in a table",
                  "HAVING",
                  "An attribute or field"
            ],
            "answer": 3,
            "explanation": "Correct answer: An attribute or field."
      },
      {
            "q": "What is a domain?",
            "options": [
                  "ALTER TABLE",
                  "Transitive dependencies",
                  "The set of permitted values for an attribute",
                  "GROUP BY"
            ],
            "answer": 2,
            "explanation": "Correct answer: The set of permitted values for an attribute."
      }
],
    drill: [
      "Revise: DBMS Fundamentals",
      "Revise: Relational Database Concepts",
      "Revise: ER Model and Database Design",
      "Answer from memory: What is the purpose of a DBMS?",
      "Answer from memory: Which DBMS model stores data in rows and columns?",
      "Answer from memory: What does a row represent in a relational table?"
],
  },
  {
    id: "dbms-free-m2",
    number: 2,
    title: "Module 2 – SQL Command Categories · SQL Query Concepts",
    emoji: "⚡",
    summary: "Covers SQL Command Categories, SQL Query Concepts.",
    content: `## Module 2 – SQL Command Categories

### SQL Command Categories

The booklet classifies SQL commands into DDL, DML, DQL, and DCL.
- SQL stands for Structured Query Language.
- SQL is used to define, manipulate, retrieve, and control relational data.
- DDL stands for Data Definition Language.
- DDL defines or changes database structure.
- Common DDL commands include:
- CREATE.
- ALTER.
- DROP.
- TRUNCATE.
- CREATE DATABASE creates a database.
- CREATE TABLE creates a table.
- ALTER TABLE changes an existing table structure.
- DROP TABLE permanently removes a table and its definition.
- TRUNCATE TABLE removes all rows from a table.
- DML stands for Data Manipulation Language.
- DML changes data stored in tables.
- Common DML commands include:
- INSERT.
- UPDATE.
- DELETE.
- INSERT adds new rows.
- UPDATE modifies existing rows.
- DELETE removes selected rows.
- DQL stands for Data Query Language.
- SELECT is the primary DQL command.
- DCL stands for Data Control Language.
- DCL controls privileges and access.
- GRANT gives privileges.
- REVOKE removes privileges.
- A view is a virtual table based on a query.
- A view generally stores the query definition rather than a separate copy of all data.
- Views can simplify complex queries and restrict access to sensitive columns.
- A stored procedure is a saved group of SQL statements executed by the database server.
- A trigger automatically executes in response to events such as insert, update, or delete.
- A function generally returns a value and may be used in expressions.
- SQL keywords are generally case-insensitive, although string values are not necessarily treated the same way.
- SQL statements commonly end with a semicolon.

### SQL Query Concepts

- SELECT specifies the columns to retrieve.
- FROM specifies the table or tables.
- WHERE filters rows before grouping.
- ORDER BY sorts the result.
- GROUP BY groups rows having common values.
- HAVING filters groups after grouping.
- DISTINCT removes duplicate result rows.
- AS creates a column or table alias.
- AND requires all conditions to be true.
- OR requires at least one condition to be true.
- NOT reverses a condition.
- BETWEEN checks whether a value falls within an inclusive range.
- IN checks whether a value belongs to a list or subquery result.
- LIKE performs pattern matching.
- % in a LIKE pattern represents zero or more characters.
- _ in a LIKE pattern represents exactly one character.
- IS NULL tests whether a value is NULL.
- = NULL is not the correct way to test for NULL.
- COUNT(*) counts rows, including rows containing NULL values.
- COUNT(column) counts non-NULL values in that column.
- SUM() calculates a total.
- AVG() calculates an average of non-NULL values.
- MIN() returns the minimum value.
- MAX() returns the maximum value.
- Aggregate functions operate on multiple rows.
- Scalar functions operate on individual values.
- WHERE cannot normally use aggregate results directly.
- HAVING is used to filter aggregate groups.
- SQL uses three-valued logic:
- True.
- False.
- Unknown.
- Comparisons involving NULL generally produce UNKNOWN.`,
    quiz: [
      {
            "q": "What is the purpose of a primary key?",
            "options": [
                  "Serializable",
                  "To uniquely identify each row in a table",
                  "A column or group of columns that references a key in another table",
                  "GROUP BY"
            ],
            "answer": 1,
            "explanation": "Correct answer: To uniquely identify each row in a table."
      },
      {
            "q": "Can a primary key contain NULL?",
            "options": [
                  "No",
                  "An index involving multiple columns",
                  "Reading uncommitted data from another transaction",
                  "Serializable"
            ],
            "answer": 0,
            "explanation": "Correct answer: No."
      },
      {
            "q": "Can a table have multiple candidate keys?",
            "options": [
                  "Data-retrieval performance",
                  "Yes",
                  "Joining a table with itself",
                  "Referential integrity"
            ],
            "answer": 1,
            "explanation": "Correct answer: Yes."
      },
      {
            "q": "How many primary-key constraints can a table have?",
            "options": [
                  "GROUP BY",
                  "Relational DBMS",
                  "One, although it may contain multiple columns",
                  "Reading data"
            ],
            "answer": 2,
            "explanation": "Correct answer: One, although it may contain multiple columns."
      },
      {
            "q": "What is a superkey?",
            "options": [
                  "HAVING",
                  "Transitive dependencies",
                  "Any set of attributes that uniquely identifies a row",
                  "Partial dependencies"
            ],
            "answer": 2,
            "explanation": "Correct answer: Any set of attributes that uniquely identifies a row."
      }
],
    drill: [
      "Revise: SQL Command Categories",
      "Revise: SQL Query Concepts",
      "Answer from memory: What is the purpose of a primary key?",
      "Answer from memory: Can a primary key contain NULL?",
      "Answer from memory: Can a table have multiple candidate keys?"
],
  },
  {
    id: "dbms-free-m3",
    number: 3,
    title: "Module 3 – SQL Joins · Normalization",
    emoji: "🧠",
    summary: "Covers SQL Joins, Normalization, Indexing and Query Optimization.",
    content: `## Module 3 – SQL Joins

### SQL Joins

- A join combines rows from two or more tables.
- An inner join returns only matching rows from both tables.
- A left outer join returns all rows from the left table and matching rows from the right table.
- If no match exists in a left join, right-table columns contain NULL.
- A right outer join returns all rows from the right table and matching rows from the left table.
- A full outer join returns matching and non-matching rows from both tables.
- MySQL traditionally does not directly support the FULL OUTER JOIN syntax; it can be simulated using LEFT JOIN, RIGHT JOIN, and UNION.
- A cross join returns the Cartesian product of two tables.
- If table A has mmm rows and table B has nnn rows, their cross join can produce m×nm  nm×n rows.
- A self join joins a table with itself.
- A self join is useful for employee-manager relationships.
- A natural join automatically joins columns with the same names, but explicit join conditions are generally safer.
- Join conditions are commonly written using ON.
- Filtering after a left join using a condition in WHERE may accidentally convert it into inner-join behavior.
- Placing a right-table filter in the ON clause can preserve unmatched left rows.
- Join performance improves when appropriate join columns are indexed.
- Joining unrelated tables can produce meaningless or excessively large results.
- A join should normally use a logical relationship between tables.
- A foreign key commonly participates in a join condition.
- Join order can affect query performance, although the optimizer may rearrange operations.

### Normalization

- Normalization organizes data to reduce redundancy and dependency problems.
- Normalization can improve data integrity.
- Normalization helps prevent:
- Insert anomalies.
- Update anomalies.
- Delete anomalies.
- An insert anomaly occurs when a fact cannot be inserted without adding unrelated data.
- An update anomaly occurs when the same fact must be updated in multiple rows.
- A delete anomaly occurs when deleting one fact unintentionally removes another fact.
- Functional dependency describes a relationship between attributes.
- In X→YX  YX→Y, attribute X functionally determines attribute Y.
- A candidate key functionally determines all attributes of its relation.
- 1NF requires atomic values and no repeating groups.
- A table is not in 1NF if one cell stores multiple independent values.
- 2NF requires 1NF and no partial dependency on part of a composite candidate key.
- Partial dependency is relevant when the key contains multiple attributes.
- 3NF requires 2NF and no transitive dependency of non-key attributes on a key.
- A transitive dependency occurs when a non-key attribute depends on another non-key attribute.
- BCNF is stricter than 3NF.
- In BCNF, every determinant must be a candidate key.
- 4NF addresses multivalued dependencies.
- 5NF addresses join dependencies.
- Normalization commonly decomposes a large table into smaller related tables.
- Decomposition should ideally be lossless.
- A lossless decomposition allows the original relation to be reconstructed without adding spurious rows.
- A decomposition should preferably preserve important dependencies.
- Denormalization intentionally introduces redundancy.
- Denormalization may reduce joins and improve read performance.
- Denormalization increases the risk of inconsistency and update anomalies.
- A normalized design is generally preferred for transactional systems.
- Denormalization is often considered for read-heavy analytics or reporting systems.
- The normalization process depends on functional dependencies and candidate keys.
- Do not confuse 2NF with simply “having two tables”; 2NF is a dependency condition.

### Indexing and Query Optimization

- An index is a data structure that speeds up data retrieval.
- An index is similar to an index in a book: it helps locate data without scanning every row.
- Indexes can improve WHERE, JOIN, and sometimes ORDER BY operations.
- Indexes require additional storage.
- Indexes can slow down INSERT, UPDATE, and DELETE because the index must also be maintained.
- A primary index is associated with a primary key.
- A secondary index is created on non-primary-key columns.
- A clustered index determines or closely corresponds to the physical order of rows.
- A table generally has only one clustered physical ordering.
- A non-clustered index stores indexed values and references to the actual rows.
- A table can have multiple non-clustered indexes.
- A composite index contains multiple columns.
- In a composite index, column order matters.
- An index on (A, B) may efficiently support searches beginning with A.
- The same index may not be equally effective for a search only on B.
- A unique index prevents duplicate indexed values.
- A covering index contains all columns needed by a query.
- A covering index may allow the DBMS to answer a query without accessing the base table.
- A query optimizer selects an execution plan for a query.
- An execution plan describes how the DBMS will execute a query.
- Query optimization attempts to reduce execution time and resource usage.
- Common optimization methods include:
- Proper indexing.
- Join-order optimization.
- Predicate pushdown.
- Query rewriting.
- Caching.
- Parallel execution.
- Predicate pushdown applies filters as early as possible.
- Applying filters early reduces the number of rows processed later.
- Selecting only required columns can reduce I/O.
- Avoiding unnecessary SELECT * can improve performance.
- A function applied to an indexed column may prevent efficient index usage.
- Query performance should be evaluated using the DBMS execution plan.
- Statistics about data distribution help the optimizer choose a plan.
- Indexes are not automatically beneficial for every column.`,
    quiz: [
      {
            "q": "What is a foreign key?",
            "options": [
                  "Adding more machines or nodes to increase capacity",
                  "CREATE TABLE",
                  "GROUP BY",
                  "A column or group of columns that references a key in another table"
            ],
            "answer": 3,
            "explanation": "Correct answer: A column or group of columns that references a key in another table."
      },
      {
            "q": "What does a foreign key enforce?",
            "options": [
                  "A transaction fully completes or has no effect",
                  "An attribute or field",
                  "Inner join",
                  "Referential integrity"
            ],
            "answer": 3,
            "explanation": "Correct answer: Referential integrity."
      },
      {
            "q": "What is the purpose of a UNIQUE constraint?",
            "options": [
                  "To prevent duplicate values in a column or column group",
                  "Inner join",
                  "DROP TABLE",
                  "To uniquely identify each row in a table"
            ],
            "answer": 0,
            "explanation": "Correct answer: To prevent duplicate values in a column or column group."
      },
      {
            "q": "Which SQL command creates a table?",
            "options": [
                  "With IS NULL or IS NOT NULL",
                  "Committed changes survive failures",
                  "The set of permitted values for an attribute",
                  "CREATE TABLE"
            ],
            "answer": 3,
            "explanation": "Correct answer: CREATE TABLE."
      },
      {
            "q": "Which SQL command changes the table structure?",
            "options": [
                  "ALTER TABLE",
                  "To prevent duplicate values in a column or column group",
                  "An inconsistency caused by updating repeated data in some locations but not others",
                  "Reading data"
            ],
            "answer": 0,
            "explanation": "Correct answer: ALTER TABLE."
      }
],
    drill: [
      "Revise: SQL Joins",
      "Revise: Normalization",
      "Revise: Indexing and Query Optimization",
      "Answer from memory: What is a foreign key?",
      "Answer from memory: What does a foreign key enforce?",
      "Answer from memory: What is the purpose of a UNIQUE constraint?"
],
  },
  {
    id: "dbms-free-m4",
    number: 4,
    title: "Module 4 – Transactions and ACID · Concurrency Control",
    emoji: "🔧",
    summary: "Covers Transactions and ACID, Concurrency Control.",
    content: `## Module 4 – Transactions and ACID

### Transactions and ACID

- A transaction is a sequence of database operations treated as one logical unit of work.
- A transaction may contain read, insert, update, and delete operations.
- A transaction ends with either COMMIT or ROLLBACK.
- COMMIT permanently saves the transaction’s changes.
- ROLLBACK undoes changes made by the transaction.
- Atomicity means all operations of a transaction occur or none occur.
- Consistency means a transaction takes the database from one valid state to another valid state.
- Isolation means concurrent transactions should not improperly interfere with each other.
- Durability means committed changes survive system failures.
- Together these four properties are called ACID.
- A transaction generally passes through states such as:
- Active.
- Partially committed.
- Committed.
- Failed.
- Aborted.
- A transaction is active while its operations are executing.
- A transaction is committed when all changes are successfully saved.
- A transaction is aborted when it cannot complete successfully.
- A transaction log records changes used for recovery.
- A checkpoint reduces the amount of work required during recovery.
- Recovery restores the database to a consistent state after failure.
- Undo reverses effects of incomplete or aborted transactions.
- Redo reapplies committed changes that may not yet have reached storage.
- A serial schedule executes transactions one after another.
- A concurrent schedule interleaves operations from multiple transactions.
- A concurrent schedule should ideally be serializable.
- Serializability means that a concurrent schedule produces the same result as some serial schedule.

### Concurrency Control

- Concurrency control manages simultaneous transactions.
- It prevents problems such as:
- Lost update.
- Dirty read.
- Non-repeatable read.
- Phantom read.
- A lost update occurs when one transaction overwrites another transaction’s update.
- A dirty read occurs when a transaction reads uncommitted data from another transaction.
- A non-repeatable read occurs when the same row returns different values during one transaction.
- A phantom read occurs when a repeated range query returns new or missing rows.
- A lock controls access to a data item.
- A shared lock allows reading but generally prevents conflicting writes.
- An exclusive lock allows writing and prevents conflicting access.
- Two-phase locking, or 2PL, has:
- Growing phase.
- Shrinking phase.
- In the growing phase, a transaction acquires locks but does not release them.
- In the shrinking phase, a transaction releases locks but does not acquire new ones.
- Strict 2PL holds write locks until commit or rollback.
- Strict 2PL helps prevent cascading rollback.
- Deadlock can occur when transactions wait for locks held by one another.
- A DBMS may detect deadlocks using a wait-for graph.
- MVCC stands for Multiversion Concurrency Control.
- MVCC maintains multiple versions of data.
- MVCC allows readers to see a consistent snapshot while writers modify newer versions.
- Timestamp ordering assigns timestamps to transactions and orders conflicting operations.
- Optimistic concurrency control assumes conflicts are uncommon and validates before committing.
- Pessimistic concurrency control assumes conflicts may occur and locks data proactively.`,
    quiz: [
      {
            "q": "Which SQL command removes a table definition?",
            "options": [
                  "DROP TABLE",
                  "Referential integrity",
                  "A column or group of columns that references a key in another table",
                  "Any set of attributes that uniquely identifies a row"
            ],
            "answer": 0,
            "explanation": "Correct answer: DROP TABLE."
      },
      {
            "q": "Which command retrieves rows?",
            "options": [
                  "SELECT",
                  "Volume, velocity, and variety",
                  "An attribute or field",
                  "Committed changes survive failures"
            ],
            "answer": 0,
            "explanation": "Correct answer: SELECT."
      },
      {
            "q": "Which clause filters rows?",
            "options": [
                  "A Cartesian product",
                  "Writing or modifying data",
                  "WHERE",
                  "Read Uncommitted"
            ],
            "answer": 2,
            "explanation": "Correct answer: WHERE."
      },
      {
            "q": "Which clause filters groups?",
            "options": [
                  "Yes",
                  "To prevent duplicate values in a column or column group",
                  "Read Uncommitted",
                  "HAVING"
            ],
            "answer": 3,
            "explanation": "Correct answer: HAVING."
      },
      {
            "q": "Which clause sorts query results?",
            "options": [
                  "Multiple versions of data",
                  "One, although it may contain multiple columns",
                  "ORDER BY",
                  "HAVING"
            ],
            "answer": 2,
            "explanation": "Correct answer: ORDER BY."
      }
],
    drill: [
      "Revise: Transactions and ACID",
      "Revise: Concurrency Control",
      "Answer from memory: Which SQL command removes a table definition?",
      "Answer from memory: Which command retrieves rows?",
      "Answer from memory: Which clause filters rows?"
],
  },
  {
    id: "dbms-free-m5",
    number: 5,
    title: "Module 5 – Isolation Levels · NoSQL Databases",
    emoji: "🎯",
    summary: "Covers Isolation Levels, NoSQL Databases, Big Data and Distributed Databases.",
    content: `## Module 5 – Isolation Levels

### Isolation Levels

- Read Uncommitted permits dirty reads.
- Read Uncommitted provides high concurrency but weak consistency.
- Read Committed prevents reading uncommitted data.
- Read Committed may still allow non-repeatable reads.
- Repeatable Read ensures that rows read by a transaction remain consistent during that transaction.
- Depending on the DBMS, Repeatable Read may still require special handling for phantom rows.
- Serializable provides the strongest standard isolation.
- Serializable execution behaves like transactions executed serially.
- Stronger isolation usually reduces concurrency.
- Weaker isolation generally improves performance but permits more anomalies.
- Isolation-level behavior can vary by DBMS implementation.

### NoSQL Databases

- NoSQL commonly means “Not Only SQL.”
- NoSQL databases use non-relational data models.
- NoSQL systems are often designed for flexible schemas and horizontal scaling.
- A schema-less design allows records to have varying structures.
- NoSQL databases are useful for semi-structured and unstructured data.
- NoSQL systems commonly distribute data across multiple nodes.
- NoSQL systems may use replication for availability and fault tolerance.
- Many NoSQL systems emphasize eventual consistency, although features vary by product.
- Horizontal scaling adds more machines or nodes.
- Vertical scaling adds more resources to an existing machine.
- NoSQL database types include:
- Document.
- Key-value.
- Column-family.
- Graph.
- Document databases store JSON-like or BSON-like documents.
- MongoDB and Couchbase are document-oriented databases.
- Key-value databases store data as key-value pairs.
- Redis and Amazon DynamoDB are examples of key-value-oriented systems.
- Column-family databases organize data by column families.
- Cassandra and HBase are examples of column-family systems.
- Graph databases represent nodes, edges, and properties.
- Neo4j is an example of a graph database.
- Graph databases are useful for:
- Social networks.
- Recommendation systems.
- Fraud detection.
- Network analysis.
- NoSQL databases are not automatically better than relational databases.
- Relational databases are often preferred where complex relationships and strong transactions are central.
- NoSQL is often selected for high scale, flexible schema, or very large distributed workloads.
- NoSQL database design is often driven by application access patterns.

### Big Data and Distributed Databases

- Big data refers to datasets too large, fast, or diverse for traditional processing approaches.
- The three classic characteristics of big data are:
- Volume.
- Velocity.
- Variety.
- Volume refers to the amount of data.
- Velocity refers to the speed at which data is generated and processed.
- Variety refers to different data formats and sources.
- Big data can include:
- Social-media data.
- Sensor data.
- Logs.
- Images.
- Videos.
- Transaction records.
- A distributed database stores or processes data across multiple nodes.
- Distributed databases improve scalability by distributing workload.
- Replication improves availability and fault tolerance.
- Distributed systems must manage consistency between nodes.
- Distributed query execution divides query work across multiple nodes.
- Distributed transactions are more complex than local transactions.
- Two-phase commit can coordinate distributed transactions.
- Distributed databases may face:
- Network failures.
- Replication lag.
- Consistency conflicts.
- Distributed deadlocks.
- Coordination overhead.
- Distributed databases are used in cloud computing, analytics, and large-scale applications.`,
    quiz: [
      {
            "q": "Which clause creates groups?",
            "options": [
                  "GROUP BY",
                  "Atomic values and no repeating groups",
                  "Multiple versions of data",
                  "A tuple or record"
            ],
            "answer": 0,
            "explanation": "Correct answer: GROUP BY."
      },
      {
            "q": "What does DISTINCT do?",
            "options": [
                  "Removes duplicate rows from the result",
                  "An inconsistency caused by updating repeated data in some locations but not others",
                  "An attribute or field",
                  "No"
            ],
            "answer": 0,
            "explanation": "Correct answer: Removes duplicate rows from the result."
      },
      {
            "q": "How should NULL be tested?",
            "options": [
                  "To prevent duplicate values in a column or column group",
                  "A column or group of columns that references a key in another table",
                  "With IS NULL or IS NOT NULL",
                  "An inconsistency caused by updating repeated data in some locations but not others"
            ],
            "answer": 2,
            "explanation": "Correct answer: With IS NULL or IS NOT NULL."
      },
      {
            "q": "What does COUNT(*) count?",
            "options": [
                  "Partial dependencies",
                  "A transaction fully completes or has no effect",
                  "All rows",
                  "To reduce redundancy and prevent anomalies"
            ],
            "answer": 2,
            "explanation": "Correct answer: All rows."
      },
      {
            "q": "What does COUNT(column) ignore?",
            "options": [
                  "Writing or modifying data",
                  "A transaction fully completes or has no effect",
                  "No",
                  "NULL values"
            ],
            "answer": 3,
            "explanation": "Correct answer: NULL values."
      }
],
    drill: [
      "Revise: Isolation Levels",
      "Revise: NoSQL Databases",
      "Revise: Big Data and Distributed Databases",
      "Answer from memory: Which clause creates groups?",
      "Answer from memory: What does DISTINCT do?",
      "Answer from memory: How should NULL be tested?"
],
  },
  {
    id: "dbms-free-m6",
    number: 6,
    title: "Module 6 – Important DBMS MCQs · Tricky DBMS Concepts",
    emoji: "🚀",
    summary: "Covers Important DBMS MCQs, Tricky DBMS Concepts.",
    content: `## Module 6 – Important DBMS MCQs

### Important DBMS MCQs

Q1. What is the purpose of a DBMS?
Answer: To store, manage, retrieve, secure, and manipulate data efficiently.

Q2. Which DBMS model stores data in rows and columns?
Answer: Relational DBMS.

Q3. What does a row represent in a relational table?
Answer: A tuple or record.

Q4. What does a column represent?
Answer: An attribute or field.

Q5. What is a domain?
Answer: The set of permitted values for an attribute.

Q6. What is the purpose of a primary key?
Answer: To uniquely identify each row in a table.

Q7. Can a primary key contain NULL?
Answer: No.

Q8. Can a table have multiple candidate keys?
Answer: Yes.

Q9. How many primary-key constraints can a table have?
Answer: One, although it may contain multiple columns.

Q10. What is a superkey?
Answer: Any set of attributes that uniquely identifies a row.

Q11. What is a foreign key?
Answer: A column or group of columns that references a key in another table.

Q12. What does a foreign key enforce?
Answer: Referential integrity.

Q13. What is the purpose of a UNIQUE constraint?
Answer: To prevent duplicate values in a column or column group.

Q14. Which SQL command creates a table?
Answer: CREATE TABLE.

Q15. Which SQL command changes the table structure?
Answer: ALTER TABLE.

Q16. Which SQL command removes a table definition?
Answer: DROP TABLE.

Q17. Which command retrieves rows?
Answer: SELECT.

Q18. Which clause filters rows?
Answer: WHERE.

Q19. Which clause filters groups?
Answer: HAVING.

Q20. Which clause sorts query results?
Answer: ORDER BY.

Q21. Which clause creates groups?
Answer: GROUP BY.

Q22. What does DISTINCT do?
Answer: Removes duplicate rows from the result.

Q23. How should NULL be tested?
Answer: With IS NULL or IS NOT NULL.

Q24. What does COUNT(*) count?
Answer: All rows.

Q25. What does COUNT(column) ignore?
Answer: NULL values.

Q26. Which join returns only matching rows?
Answer: Inner join.

Q27. Which join returns every row from the left table?
Answer: Left outer join.

Q28. What does a cross join produce?
Answer: A Cartesian product.

Q29. What is a self join?
Answer: Joining a table with itself.

Q30. What is the purpose of normalization?
Answer: To reduce redundancy and prevent anomalies.

Q31. What does 1NF require?
Answer: Atomic values and no repeating groups.

Q32. What does 2NF eliminate?
Answer: Partial dependencies.

Q33. What does 3NF eliminate?
Answer: Transitive dependencies.

Q34. Which normal form is stricter than 3NF?
Answer: BCNF.

Q35. What is an update anomaly?
Answer: An inconsistency caused by updating repeated data in some locations but not others.

Q36. What does an index improve?
Answer: Data-retrieval performance.

Q37. What is a disadvantage of indexes?
Answer: They consume storage and may slow data modification operations.

Q38. What is a composite index?
Answer: An index involving multiple columns.

Q39. What does atomicity mean?
Answer: A transaction fully completes or has no effect.

Q40. What does durability mean?
Answer: Committed changes survive failures.

Q41. What is a dirty read?
Answer: Reading uncommitted data from another transaction.

Q42. Which isolation level permits dirty reads?
Answer: Read Uncommitted.

Q43. Which standard isolation level provides the strongest isolation?
Answer: Serializable.

Q44. What is a shared lock used for?
Answer: Reading data.

Q45. What is an exclusive lock used for?
Answer: Writing or modifying data.

Q46. What does MVCC maintain?
Answer: Multiple versions of data.

Q47. Which NoSQL database type stores JSON-like documents?
Answer: Document database.

Q48. Which NoSQL type is based on nodes and edges?
Answer: Graph database.

Q49. What are the three classic Vs of big data?
Answer: Volume, velocity, and variety.

Q50. What is horizontal scaling?
Answer: Adding more machines or nodes to increase capacity.

### Tricky DBMS Concepts

Trick 1: Primary Key vs Unique Key
A table has one primary-key constraint, and its columns cannot be NULL. A table can have multiple unique constraints, and the handling of NULL depends on the DBMS.

Trick 2: WHERE vs HAVING
WHERE filters individual rows before grouping. HAVING filters groups after aggregate operations.

Trick 3: COUNT(*) vs COUNT(column)
COUNT(*) counts rows. COUNT(column) counts only non-NULL values in that column.

Trick 4: NULL vs Zero
NULL means unknown, missing, or not applicable. It is not equal to zero, an empty string, or a blank space.

Trick 5: Left Join with WHERE
If a condition on the right table is placed in WHERE, unmatched rows may be removed, making the result behave like an inner join.

Trick 6: 2NF
2NF matters when a table has a composite candidate key. If the key has only one attribute, partial dependency cannot occur.

Trick 7: 3NF
3NF is about transitive dependency. A non-key attribute must not depend on another non-key attribute.

Trick 8: Normalization vs Performance
Normalization improves integrity and reduces redundancy, but it can require more joins. Denormalization can improve read performance but increases redundancy.

Trick 9: DELETE vs TRUNCATE vs DROP
- DELETE removes selected rows and can use WHERE.
- TRUNCATE removes all rows while retaining the table structure.
- DROP removes the table structure itself.
Exact transaction and logging behavior can vary by DBMS.

Trick 10: Indexes
Indexes speed up reads but are not free. They require storage and increase the work required during inserts, updates, and deletes.

Trick 11: ACID
- Atomicity: all or nothing.
- Consistency: valid state to valid state.
- Isolation: concurrent transactions do not improperly interfere.
- Durability: committed changes survive failure.

Trick 12: Read Committed
Read Committed prevents dirty reads but does not necessarily prevent non-repeatable reads.

Trick 13: Safe Decomposition
Splitting a table is not automatically normalization. A valid decomposition should be logically justified and preferably lossless.

Trick 14: Relational vs NoSQL
Relational databases are table-based and usually emphasize structured schemas and strong relationships. NoSQL databases commonly emphasize flexible models and horizontal scalability.

Trick 15: Foreign Key NULL
A foreign key may be NULL when the relationship is optional and the column allows NULL. A non-NULL foreign-key value must refer to a valid referenced key.`,
    quiz: [
      {
            "q": "Which join returns only matching rows?",
            "options": [
                  "Graph database",
                  "Inner join",
                  "Reading data",
                  "They consume storage and may slow data modification operations"
            ],
            "answer": 1,
            "explanation": "Correct answer: Inner join."
      },
      {
            "q": "Which join returns every row from the left table?",
            "options": [
                  "Volume, velocity, and variety",
                  "An index involving multiple columns",
                  "Yes",
                  "Left outer join"
            ],
            "answer": 3,
            "explanation": "Correct answer: Left outer join."
      },
      {
            "q": "What does a cross join produce?",
            "options": [
                  "A Cartesian product",
                  "Removes duplicate rows from the result",
                  "DROP TABLE",
                  "WHERE"
            ],
            "answer": 0,
            "explanation": "Correct answer: A Cartesian product."
      },
      {
            "q": "What is a self join?",
            "options": [
                  "Joining a table with itself",
                  "ALTER TABLE",
                  "A tuple or record",
                  "Reading uncommitted data from another transaction"
            ],
            "answer": 0,
            "explanation": "Correct answer: Joining a table with itself."
      },
      {
            "q": "What is the purpose of normalization?",
            "options": [
                  "Atomic values and no repeating groups",
                  "To reduce redundancy and prevent anomalies",
                  "The set of permitted values for an attribute",
                  "Committed changes survive failures"
            ],
            "answer": 1,
            "explanation": "Correct answer: To reduce redundancy and prevent anomalies."
      }
],
    drill: [
      "Revise: Important DBMS MCQs",
      "Revise: Tricky DBMS Concepts",
      "Answer from memory: Which join returns only matching rows?",
      "Answer from memory: Which join returns every row from the left table?",
      "Answer from memory: What does a cross join produce?"
],
  },
  {
    id: "dbms-free-m7",
    number: 7,
    title: "Module 7 – Important DBMS Formulas and Rules · Final DBMS Revision Priority",
    emoji: "📈",
    summary: "Covers Important DBMS Formulas and Rules, Final DBMS Revision Priority.",
    content: `## Module 7 – Important DBMS Formulas and Rules

### Important DBMS Formulas and Rules

**Candidate Key**

**A candidate key must be**
- Unique.
- Minimal.
- Able to identify every row.

**Total Cross-Join Rows**
If table A has mmm rows and table B has nnn rows:
Cross Join Rows=m×n{Cross Join Rows} = m  nCross Join Rows=m×n

**Number of Usable IPv4-Style Hosts**
This formula belongs to networking but may appear in combined technical MCQs:
Usable Hosts=2h−2{Usable Hosts} = 2^h - 2Usable Hosts=2h−2
where hhh is the number of host bits.

**Normalization Dependency Rules**
- 1NF: atomic values.
- 2NF: no partial dependency.
- 3NF: no transitive dependency.
- BCNF: every determinant is a candidate key.
- 4NF: no problematic multivalued dependency.
- 5NF: no problematic join dependency.

### Final DBMS Revision Priority

For the Virtusa MCQ paper, revise these topics first:
- DBMS advantages over file systems.
- RDBMS tables, rows, columns, domains, and schemas.
- Primary key, candidate key, superkey, foreign key, and unique key.
- Referential integrity and constraints.
- DDL, DML, DQL, and DCL commands.
- SELECT, WHERE, GROUP BY, HAVING, ORDER BY, and DISTINCT.
- Aggregate functions and NULL behavior.
- Inner, left, right, full, cross, and self joins.
- Normalization and anomalies.
- Functional dependencies.
- 1NF, 2NF, 3NF, BCNF, 4NF, and 5NF.
- Indexes, clustered and non-clustered indexes.
- Query optimization and execution plans.
- Transactions and ACID properties.
- Commit, rollback, logs, checkpoints, undo, and redo.
- Concurrency problems and isolation levels.
- Locks, two-phase locking, MVCC, and deadlocks.
- NoSQL types and use cases.
- Big data and distributed databases.
- Cloud databases, graph databases, real-time processing, and blockchain databases.`,
    quiz: [
      {
            "q": "What does 1NF require?",
            "options": [
                  "An index involving multiple columns",
                  "A transaction fully completes or has no effect",
                  "Atomic values and no repeating groups",
                  "Writing or modifying data"
            ],
            "answer": 2,
            "explanation": "Correct answer: Atomic values and no repeating groups."
      },
      {
            "q": "What does 2NF eliminate?",
            "options": [
                  "Multiple versions of data",
                  "Serializable",
                  "To prevent duplicate values in a column or column group",
                  "Partial dependencies"
            ],
            "answer": 3,
            "explanation": "Correct answer: Partial dependencies."
      },
      {
            "q": "What does 3NF eliminate?",
            "options": [
                  "Yes",
                  "Any set of attributes that uniquely identifies a row",
                  "A transaction fully completes or has no effect",
                  "Transitive dependencies"
            ],
            "answer": 3,
            "explanation": "Correct answer: Transitive dependencies."
      },
      {
            "q": "Which normal form is stricter than 3NF?",
            "options": [
                  "HAVING",
                  "BCNF",
                  "SELECT",
                  "Data-retrieval performance"
            ],
            "answer": 1,
            "explanation": "Correct answer: BCNF."
      },
      {
            "q": "What is an update anomaly?",
            "options": [
                  "An inconsistency caused by updating repeated data in some locations but not others",
                  "To prevent duplicate values in a column or column group",
                  "Transitive dependencies",
                  "They consume storage and may slow data modification operations"
            ],
            "answer": 0,
            "explanation": "Correct answer: An inconsistency caused by updating repeated data in some locations but not others."
      }
],
    drill: [
      "Revise: Important DBMS Formulas and Rules",
      "Revise: Final DBMS Revision Priority",
      "Answer from memory: What does 1NF require?",
      "Answer from memory: What does 2NF eliminate?",
      "Answer from memory: What does 3NF eliminate?"
],
  },
];
