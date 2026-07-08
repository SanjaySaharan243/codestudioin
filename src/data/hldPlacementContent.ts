import type { CourseModule } from "./courseModuleTypes";

export const hldPlacementModules: CourseModule[] = [
  {
    id: "hldPlacementModules-m1",
    number: 1,
    title: "System Design Fundamentals",
    emoji: "\ud83c\udf10",
    summary: "High-Level Design is about building systems that can handle real-world traffic, growth, failures, and trade-offs. This first module gives you the mental model you need for every later topic in HLD: scalability, consisten",
    content: `## Module 1 — System Design Fundamentals

High-Level Design is about building systems that can handle real-world traffic, growth, failures, and trade-offs. This first module gives you the mental model you need for every later topic in HLD: scalability, consistency, availability, databases, caching, and system design interviews.

### 1) What is HLD?

Definition: High-Level Design describes the overall architecture of a system, including major components, how they interact, and how the system scales.
What HLD focuses on:
Major services and modules.
Data flow between components.
Scalability and reliability.
Trade-offs between speed, cost, and consistency.
How the system behaves under load and failure.
What HLD does not focus on:
Full code-level implementation.
Small class design details.
Syntax-level programming decisions.

**Example**

For a URL shortener, HLD decides:
how short links are generated,
where mappings are stored,
how redirects happen,
how analytics are collected.
HLD scope diagram

\\\`\\\`\\\`text
User -> Load Balancer -> App Servers -> Database / Cache / Queue
\\\`\\\`\\\`

> **Interview point:** 

HLD interviews test whether you can design systems that work at scale, not just small programs.

### 2) Goals of HLD

Main goals:
Handle large traffic.
Reduce latency.
Stay available during failures.
Scale without major redesign.
Support future feature growth.
Trade-offs involved:
Faster systems may cost more.
Strong consistency may reduce availability.
More caching improves speed but adds invalidation complexity.
More services improve modularity but increase operational complexity.

**Example**

A chat app should deliver messages quickly and reliably. That means you may choose:
fast storage for recent messages,
queues for async delivery,
replication for availability,
websockets for real-time communication.

> **Interview point:** 

Good HLD is not about perfect design; it is about making the right trade-offs.

### 3) Scalability

Definition: Scalability is the ability of a system to handle growth in traffic, data, or users.
Vertical scaling
Add more power to one machine:
more CPU,
more RAM,
faster disk.

**Pros**

Simple.
Easy to implement.

**Cons**

Limited by hardware ceiling.
Single point of failure.
Horizontal scaling
Add more machines and distribute load across them.

**Pros**

Better fault tolerance.
Easier to grow indefinitely.

**Cons**

More complex.
Requires load balancing, partitioning, and coordination.
Scalability diagram
text
Vertical:            Horizontal:
   [Server]             [S1] [S2] [S3]
      |                  |    |    |
   More power         Load Balancer
When to scale what:
Scale vertically for early-stage simplicity.
Scale horizontally when traffic grows beyond one machine’s capacity.

> **Interview point:** 

Modern large systems usually scale horizontally.

### 4) Latency, Throughput, Availability

These three are often confused, but they mean different things.
Latency
Time taken for one request to complete.

**Example**

How long it takes for a webpage to load after clicking a link.
Throughput
How many requests or operations a system can handle per unit time.

**Example**

Requests per second or messages processed per second.
Availability
The proportion of time a system remains usable.

**Example**

A system with 99.9% uptime is highly available.
Comparison table
Term
Meaning
Focus
Latency
Time for one request
Speed of response
Throughput
Work done per second
System capacity
Availability
Uptime percentage
Reliability

Trade-off example
A system can have high throughput but still poor latency if requests are queued too long.
A system can be fast but unavailable if it fails often.

> **Interview point:** 

Latency is about delay, throughput is about volume, and availability is about uptime.

### 5) CAP Theorem

Definition: CAP says that in a distributed system, you can only fully guarantee two of the following at the same time:
Consistency
Availability
Partition Tolerance
Consistency
All users see the same data at the same time.
Availability
Every request gets a response, even if some parts fail.
Partition Tolerance
The system continues operating despite network failures between nodes.
CAP triangle

\\\`\\\`\\\`text
         Consistency
             /\\
            /  \\
           /    \\
          /      \\
 Availability ---- Partition Tolerance
\\\`\\\`\\\`

**Practical meaning**

In real distributed systems, network partitions can happen, so partition tolerance is usually required. That means the real trade-off is often between:
consistency,
availability.

**Example**

In a payment system, consistency is critical.
In a social media feed, slight delay in updates may be acceptable if the system stays available.

> **Interview point:** 

CAP is about distributed systems under network failure, not about single-machine systems.

### 6) ACID vs BASE

These describe two different ways to think about data consistency.
ACID
Used in traditional transactional systems.
Atomicity: All or nothing.
Consistency: Data remains valid.
Isolation: Transactions do not interfere.
Durability: Committed data survives failure.

**Example**

Bank transfers need ACID because money should not disappear or duplicate.
BASE
Used in large distributed systems where availability and scale matter more.
Basically Available
Soft state
Eventual consistency

**Example**

A social media like count may be eventually consistent.
Comparison table
Model
Focus
Use case
ACID
Strong transactional correctness
Banking, payments
BASE
Availability and eventual consistency
Feeds, analytics, large-scale apps

> **Interview point:** 

Choose ACID when correctness is critical. Choose BASE when scale and availability matter more.

HLD Fundamentals Visualization
text
Traffic Growth
      |
      v
[Single Server] -> [Vertical Scaling]
      |
      v
[Multiple Servers] -> [Horizontal Scaling]
      |
      v
[Load Balancer + Cache + DB + Queue]

Real-World Example
Simple social app
Requests enter through a load balancer.
App servers handle user actions.
Cache stores hot data.
Database stores durable records.
Queue handles async work like notifications.
text
Client
  |
  v
Load Balancer
  |
  +--> App Server 1 --> Cache --> DB
  +--> App Server 2 --> Queue --> Worker
This architecture improves latency, throughput, and availability compared to one monolithic server.

Quick Revision Sheet
HLD is about system architecture, not code details.
Scalability can be vertical or horizontal.
Latency = response time.
Throughput = work per second.
Availability = uptime.
CAP = choose between consistency and availability under partition.
ACID = transactional correctness.
BASE = scalable eventual consistency.

Practice Questions
What is High-Level Design?
What problems does HLD try to solve?
Compare vertical and horizontal scaling.
Differentiate latency, throughput, and availability.
Explain CAP theorem in simple terms.
What is the practical meaning of partition tolerance?
Compare ACID and BASE.
When would you choose ACID over BASE?
Why do distributed systems trade off consistency and availability?
Draw a simple HLD for a scalable web app.`,
    quiz: [
          {
                "q": "CAP theorem forces a choice between:",
                "options": [
                      "CPU, RAM, Disk",
                      "Consistency, Availability, Partition tolerance",
                      "Cost, Availability, Performance",
                      "Cache, API, Persistence"
                ],
                "answer": 1,
                "explanation": "Under a network partition you can only pick two of C, A, P."
          },
          {
                "q": "Horizontal scaling means:",
                "options": [
                      "Bigger machine",
                      "More machines",
                      "Faster CPU",
                      "Bigger disk"
                ],
                "answer": 1,
                "explanation": "Add more nodes and distribute load across them."
          },
          {
                "q": "BASE consistency is:",
                "options": [
                      "Strict ACID",
                      "Eventually consistent",
                      "No consistency",
                      "Blockchain-based"
                ],
                "answer": 1,
                "explanation": "BASE trades strict consistency for availability and scalability."
          }
    ],
    drill: [
          "Explain Module 1 \u2014 System Design Fundamentals to a peer in 90 seconds.",
          "Do a back-of-envelope estimate (QPS, storage) for one example system.",
          "Draw the high-level architecture diagram from memory.",
          "List two trade-offs you'd defend in an interview for this topic.",
          "Match one FAANG-style question where this module is the core answer."
    ],
  },
  {
    id: "hldPlacementModules-m2",
    number: 2,
    title: "Databases at Scale",
    emoji: "\ud83d\udcbe",
    summary: "Databases are often the first bottleneck in a growing system, so this module focuses on how to keep reads, writes, and storage efficient as traffic increases. In HLD interviews, your job is to choose the right database s",
    content: `## Module 2 — Databases at Scale

Databases are often the first bottleneck in a growing system, so this module focuses on how to keep reads, writes, and storage efficient as traffic increases. In HLD interviews, your job is to choose the right database style, reduce load, and explain scaling trade-offs clearly.

### 1) Databases at Scale

Definition: Scaling a database means increasing its ability to handle more data, more requests, and more concurrent users without unacceptable slowdown.

**Why it matters**

App traffic grows faster than a single database can handle.
Reads and writes can become a bottleneck.
Data size and query complexity increase over time.
Availability and recovery become more important.
Common scaling methods:
Vertical scaling.
Horizontal scaling.
Replication.
Sharding.
Indexing.
Caching.
Connection pooling.
Scaling overview diagram

\\\`\\\`\\\`text
Single DB -> Vertical Scaling -> Replication -> Sharding
\\\`\\\`\\\`

> **Interview point:** 

Start with the simplest solution first, then scale only when the load actually demands it.

### 2) SQL vs NoSQL

SQL databases: Relational databases that store structured data in tables with rows and columns.
NoSQL databases: Non-relational databases designed for flexible schemas, large scale, and specific data access patterns.
SQL use cases
Banking.
Orders.
Payments.
Inventory.
Transactions requiring ACID guarantees.
NoSQL use cases
User activity feeds.
Session storage.
Real-time analytics.
Flexible documents.
Large-scale distributed applications.
NoSQL types
Document DB: JSON-like documents.
Key-value DB: Fast lookup by key.
Columnar DB: Good for analytics.
Graph DB: Good for relationships.
Comparison table
Feature
SQL
NoSQL
Schema
Fixed
Flexible
Joins
Strong support
Usually limited
Transactions
Strong ACID
Often eventual consistency
Scale
Traditionally vertical first
Often horizontal-friendly
Best for
Structured transactional data
Flexible, distributed workloads

**Example**

Use SQL for a payment ledger.
Use NoSQL for a chat message store or a session cache.

> **Interview point:** 

SQL is not “better” than NoSQL; the choice depends on the data and access pattern.

### 3) Database Sharding

Definition: Sharding is horizontal partitioning of a database across multiple servers, where each shard stores a subset of the data.
Why sharding is used:
To spread write load.
To reduce table size per node.
To improve scalability.
To isolate traffic by partition key.
Sharding diagram
text
Users
  |
  +--> Shard 1 (user_id 1-1000)
  +--> Shard 2 (user_id 1001-2000)
  +--> Shard 3 (user_id 2001-3000)
Shard key
A shard key is the field used to decide which shard stores a record.
Good shard key properties:
Even distribution.
Stable.
Frequently used in queries.
Problems with sharding
Cross-shard joins become expensive.
Rebalancing shards is hard.
Hot shards can still become bottlenecks.
Operational complexity increases.
Consistent hashing
A technique that helps distribute data more evenly and reduce remapping when nodes are added or removed.

> **Interview point:** 

Sharding is powerful, but it is usually not the first thing you should reach for.

### 4) Database Replication

Definition: Replication creates copies of data across multiple database nodes.
Why it is used:
Improve read throughput.
Increase availability.
Provide failover.
Protect against data loss.
Common models
Primary-replica: one writer, many readers.
Master-master: multiple writable nodes, more complex.
Read replicas: replicas serve read traffic.
Replication diagram

\\\`\\\`\\\`text
         Writes
Client -> Primary DB
             |
             +--> Replica 1
             +--> Replica 2
             +--> Replica 3
                 Reads from replicas
\\\`\\\`\\\`

Replication lag
There may be a delay between the primary and replicas, so a replica may not immediately reflect the latest write.

**Example**

If a user updates a profile and then reads it from a replica too quickly, they may briefly see stale data.

> **Interview point:** 

Replication improves availability and read performance, but it can introduce stale reads.

### 5) Indexing at Scale

Definition: An index is a data structure that speeds up data retrieval by avoiding full table scans.
Why it is used:
Faster reads.
Better filtering.
Better sorting on indexed columns.
Common index types
Single-column index.
Composite index.
Covering index.
Composite index
An index on multiple columns.

**Example**

If queries often filter by (user_id, created_at), a composite index can help.
Covering index
An index that contains all the columns needed by the query, so the database does not need to read the table rows.

**Trade-offs**

Faster reads.
Slower writes.
More storage usage.
Extra maintenance overhead.
Index trade-off diagram

\\\`\\\`\\\`text
More indexes -> Faster reads
More indexes -> Slower inserts/updates
\\\`\\\`\\\`

> **Interview point:** 

Indexes are a classic read-performance tool, but every index has a cost.

### 6) Connection Pooling and Database Proxies

Definition: Connection pooling reuses database connections instead of opening and closing them repeatedly.
Why it is needed:
Opening connections is expensive.
Many short-lived connections can overload the DB.
Reuse improves performance and stability.
Simple diagram

\\\`\\\`\\\`text
App Servers -> Connection Pool -> Database
\\\`\\\`\\\`

Database proxies
A proxy sits between the application and database to manage routing, pooling, failover, or read/write splitting.
Why proxies matter
Reduce DB connection load.
Centralize traffic management.
Improve failover handling.
Help with monitoring and routing.
Example tools
PgBouncer for PostgreSQL connection pooling.
ProxySQL for MySQL traffic management.

> **Interview point:** 

Pooling is often invisible but essential in systems with many concurrent requests.

Database Scaling Visualization
text
App Traffic
    |
    v
Indexes -> Caching -> Replication -> Sharding
    |
    v
Reduced DB Bottleneck

Real-World Example
E-commerce order system
SQL database stores orders and payments.
Read replicas serve product listing pages.
Indexes speed up order lookup by customer ID.
Connection pooling helps during sale traffic spikes.
Sharding may be introduced later if write traffic becomes too high.
text
Client
  |
  v
App Servers
  |
  +--> Cache
  +--> Primary DB -> Replicas
  +--> Connection Pool

Comparison Table
Topic
Main purpose
Trade-off
SQL
Strong structure and transactions
Less flexible scaling
NoSQL
Flexible and scalable data models
Weaker transaction guarantees in many cases
Sharding
Spread data across servers
Complexity
Replication
More reads and availability
Replication lag
Indexing
Faster reads
Slower writes, more storage
Connection pooling
Reuse DB connections
Requires pool management

Quick Revision Sheet
Use SQL for strong transactions and structured data.
Use NoSQL for flexible schemas and massive distributed workloads.
Sharding splits data horizontally across servers.
Replication copies data to improve reads and availability.
Indexing speeds up reads but slows writes.
Connection pooling prevents connection overhead.
Replication lag can cause stale reads.
Sharding increases complexity, so do it only when needed.

Practice Questions
What does it mean to scale a database?
Compare SQL and NoSQL with examples.
What is sharding and why is it used?
What is a shard key?
What problems can sharding create?
What is replication and how is it different from sharding?
What is replication lag?
What is indexing and why does it help?
What is a composite index?
Why is connection pooling important?`,
    quiz: [
          {
                "q": "Sharding is used to:",
                "options": [
                      "Reduce hardware",
                      "Split data across nodes",
                      "Replicate every row",
                      "Cache queries"
                ],
                "answer": 1,
                "explanation": "Sharding partitions data horizontally for scale."
          },
          {
                "q": "NoSQL is preferred when:",
                "options": [
                      "Complex joins are needed",
                      "Flexible schema and huge scale",
                      "Bank ledgers",
                      "Strong ACID reports"
                ],
                "answer": 1,
                "explanation": "NoSQL suits high-scale, schema-flexible workloads."
          },
          {
                "q": "Read replicas primarily improve:",
                "options": [
                      "Write throughput",
                      "Read throughput",
                      "Storage",
                      "Security"
                ],
                "answer": 1,
                "explanation": "Replicas offload reads from the primary."
          }
    ],
    drill: [
          "Explain Module 2 \u2014 Databases at Scale to a peer in 90 seconds.",
          "Do a back-of-envelope estimate (QPS, storage) for one example system.",
          "Draw the high-level architecture diagram from memory.",
          "List two trade-offs you'd defend in an interview for this topic.",
          "Match one FAANG-style question where this module is the core answer."
    ],
  },
  {
    id: "hldPlacementModules-m3",
    number: 3,
    title: "Caching & Message Queues",
    emoji: "\u26a1",
    summary: "This module is about reducing load, improving speed, and making systems more reliable by separating fast access from slow processing. In HLD interviews, caching and queues are often the difference between a system that w",
    content: `## Module 3 — Caching & Message Queues

This module is about reducing load, improving speed, and making systems more reliable by separating fast access from slow processing. In HLD interviews, caching and queues are often the difference between a system that works in theory and one that works under real traffic.

### 1) Caching Strategies

Definition: Caching stores frequently used data in a faster temporary storage layer so future requests can be served quickly.
Why caching is used:
Reduce database load.
Improve response time.
Handle repeated reads efficiently.
Absorb traffic spikes.
Common strategies
Cache-Aside
Application checks cache first.
If data is missing, it loads from DB and puts it into cache.

\\\`\\\`\\\`text
Client -> App -> Cache miss -> DB -> Cache fill -> Response
Write-Through
\\\`\\\`\\\`

Write goes to cache and database at the same time.

\\\`\\\`\\\`text
Client -> App -> Cache + DB
Write-Back
\\\`\\\`\\\`

Write goes to cache first.
Cache later flushes to database asynchronously.

\\\`\\\`\\\`text
Client -> App -> Cache -> Later -> DB
Write-Around
\\\`\\\`\\\`

Writes go directly to database, not cache.
Cache is filled only on reads.
Comparison table
Strategy
Read speed
Write speed
Consistency
Typical use
Cache-Aside
Fast after warm-up
Normal
Moderate
General-purpose apps
Write-Through
Fast
Slower
Stronger
Data that must stay synced
Write-Back
Very fast
Very fast
Lower until flush
High-performance systems
Write-Around
Fast for hot reads
Good
Moderate
Write-heavy workloads

**Example**

A product page is read often, so caching its details can prevent repeated DB hits.

> **Interview point:** 

Cache-aside is the most commonly used pattern in interviews because it is simple and practical.

### 2) Cache Eviction Policies

Definition: Eviction policies decide which cache entries to remove when the cache is full.
LRU
Least Recently Used: remove the item not used for the longest time.
LFU
Least Frequently Used: remove the item accessed least often.
FIFO
First In First Out: remove the oldest item first.
TTL-based expiry
Items expire after a fixed time.
Comparison table
Policy
Basis for removal
Good for
LRU
Recently used data
General workloads
LFU
Usage frequency
Hot repeated items
FIFO
Arrival time
Simple systems
TTL
Time-based expiry
Session-like data

Eviction diagram

\\\`\\\`\\\`text
Cache full -> Evict one entry -> Insert new entry
\\\`\\\`\\\`

**Example**

A news app may keep trending articles in cache. When space runs out, old or unused entries are removed.

> **Interview point:** 

LRU is the most common policy asked in interviews.

### 3) Redis vs Memcached

Redis: An in-memory data store with rich data structures, persistence options, pub-sub, and more.
Memcached: A simple distributed in-memory cache designed mainly for fast key-value caching.
Redis strengths
Strings, lists, sets, hashes, sorted sets.
Persistence support.
Pub-sub.
Atomic operations.
More versatile.
Memcached strengths
Very simple.
Extremely fast for basic caching.
Lightweight.
Comparison table
Feature
Redis
Memcached
Data structures
Rich
Basic key-value
Persistence
Supported
No
Pub-sub
Yes
No
Use cases
Cache, queue, session, leaderboard
Simple object cache
Complexity
Higher
Lower

**Example**

Use Redis for a leaderboard or session store.
Use Memcached for basic page/object caching.

> **Interview point:** 

Redis is usually the more flexible choice, while Memcached is simpler.

### 4) Message Queues

Definition: A message queue stores messages temporarily and lets consumers process them asynchronously.
Why queues are used:
Decouple services.
Smooth traffic spikes.
Enable async processing.
Improve reliability.
Allow retries.
Producer-consumer diagram

\\\`\\\`\\\`text
Producer -> Queue -> Consumer
\\\`\\\`\\\`

Common systems
Kafka.
RabbitMQ.
SQS.
Kafka
Good for high-throughput streaming.
Distributed log model.
Best for event pipelines and analytics.
RabbitMQ
Good for flexible routing and classic message queueing.
Best for task queues and messaging workflows.
SQS
Managed cloud queue.
Simple to use and scale.
Good for decoupling cloud services.
Comparison table
System
Strength
Best for
Kafka
High throughput, streams
Event pipelines, logs
RabbitMQ
Flexible routing
Task queues, business messaging
SQS
Managed simplicity
Cloud service decoupling

> **Interview point:** 

Queues help when work does not need to be completed immediately in the user request path.

### 5) Asynchronous Processing

Definition: Async processing means tasks are handled later by background workers instead of blocking the main request.
Why it is used:
Faster user response.
Better scalability.
Independent retries.
Better fault isolation.

**Example**

When a user places an order:
the API responds quickly,
payment confirmation,
email notifications,
inventory updates,
all may happen asynchronously.
Async flow diagram

\\\`\\\`\\\`text
User Request -> API -> Queue -> Worker -> Database/Service
\\\`\\\`\\\`

Retry logic
If a worker fails, the message can be retried later.
Dead-letter queue
Messages that keep failing are moved to a separate queue for later inspection.

\\\`\\\`\\\`text
Main Queue -> Consumer fails repeatedly -> Dead-letter Queue
\\\`\\\`\\\`

> **Interview point:** 

Async processing is one of the easiest ways to improve perceived performance.

Caching and Queueing Visualization
text
High Traffic
   |
   +--> Cache serves hot data quickly
   |
   +--> Queue absorbs background work
   |
   v
Lower DB pressure + Better response time

Real-World Example
E-commerce checkout
Product details are cached.
Order confirmation is written to DB.
Email and SMS notifications are pushed to a queue.
Background workers process notifications asynchronously.
Eviction removes stale cache entries when memory is full.

\\\`\\\`\\\`text
Client -> App -> Cache
                -> DB
                -> Queue -> Workers -> Email/SMS
\\\`\\\`\\\`

This design keeps the checkout response fast while still processing all supporting tasks reliably.

Design Trade-off Table
Topic
Benefit
Trade-off
Cache
Faster reads
Stale data risk
Eviction policy
Efficient memory use
Possible removal of useful data
Redis
Flexible and powerful
More operational complexity
Memcached
Simple and fast
Limited features
Queue
Decoupled processing
Eventual completion, not immediate
Async processing
Better user experience
Harder debugging and ordering

Quick Revision Sheet
Cache stores hot data in fast memory.
Cache-aside is the most common pattern.
Write-through keeps cache and DB synchronized.
Write-back is very fast but riskier.
LRU is the most popular eviction policy.
Redis is flexible; Memcached is simpler.
Kafka is great for streams and high throughput.
RabbitMQ is great for task queues and routing.
SQS is a managed cloud queue.
Async processing improves latency and resilience.
Dead-letter queues capture failed messages.

Practice Questions
What is caching and why is it useful?
Compare cache-aside, write-through, write-back, and write-around.
What is LRU and why is it popular?
Compare LRU, LFU, FIFO, and TTL expiry.
What is the difference between Redis and Memcached?
When would you choose Kafka over RabbitMQ?
What is asynchronous processing?
What is a dead-letter queue?
How do queues help in system design?
Give an example where caching and queues are both useful.`,
    quiz: [
          {
                "q": "Cache-aside means:",
                "options": [
                      "App writes only cache",
                      "App checks cache, loads from DB on miss",
                      "DB writes cache",
                      "No cache is used"
                ],
                "answer": 1,
                "explanation": "Application manages cache reads and DB fallback."
          },
          {
                "q": "Message queues primarily provide:",
                "options": [
                      "Faster CPU",
                      "Async decoupling of producers and consumers",
                      "Bigger storage",
                      "Transactions"
                ],
                "answer": 1,
                "explanation": "Queues buffer work and decouple services."
          },
          {
                "q": "Kafka is best modelled as:",
                "options": [
                      "A cache",
                      "A distributed append-only log",
                      "A relational DB",
                      "A load balancer"
                ],
                "answer": 1,
                "explanation": "Kafka is a partitioned, replicated log."
          }
    ],
    drill: [
          "Explain Module 3 \u2014 Caching & Message Queues to a peer in 90 seconds.",
          "Do a back-of-envelope estimate (QPS, storage) for one example system.",
          "Draw the high-level architecture diagram from memory.",
          "List two trade-offs you'd defend in an interview for this topic.",
          "Match one FAANG-style question where this module is the core answer."
    ],
  },
  {
    id: "hldPlacementModules-m4",
    number: 4,
    title: "Load Balancing, CDN & Networking",
    emoji: "\ud83d\udea6",
    summary: "This module covers the infrastructure layer that keeps large systems fast, resilient, and globally reachable. In HLD interviews, this is where you show that you understand how traffic moves, how failures are isolated, an",
    content: `## Module 4 — Load Balancing, CDN & Networking

This module covers the infrastructure layer that keeps large systems fast, resilient, and globally reachable. In HLD interviews, this is where you show that you understand how traffic moves, how failures are isolated, and how users in different regions still get a good experience.

### 1) Load Balancing

Definition: Load balancing distributes incoming traffic across multiple servers so no single server becomes overloaded.
Why it is used:
Improves availability.
Improves throughput.
Prevents overload.
Supports horizontal scaling.
Basic diagram

\\\`\\\`\\\`text
Clients -> Load Balancer -> App Server 1
                         -> App Server 2
                         -> App Server 3
\\\`\\\`\\\`

Common algorithms
Round Robin
Requests are sent to servers one by one in a cycle.
Least Connections
New request goes to the server with the fewest active connections.
IP Hashing
Same client IP is mapped to the same server.
Comparison table
Algorithm
How it works
Best for
Round Robin
Rotate requests evenly
Similar servers
Least Connections
Send to least busy server
Uneven request durations
IP Hashing
Same IP to same server
Session affinity

Layer 4 vs Layer 7
Layer 4 load balancing
Works at transport level.
Uses IP and port information.
Faster and simpler.
Layer 7 load balancing
Works at application level.
Can route based on URL, headers, cookies.
More intelligent but heavier.

**Example**

A video app may use Layer 7 to route /upload differently from /watch.

> **Interview point:** 

Load balancers are one of the first tools you use when scaling beyond one server.

### 2) CDN

Definition: A Content Delivery Network is a distributed network of edge servers that caches and serves content closer to users.
Why it is used:
Reduce latency.
Improve download speed.
Reduce origin server load.
Serve global users efficiently.
CDN diagram

\\\`\\\`\\\`text
User -> Nearest Edge Server -> Origin Server (if miss)
\\\`\\\`\\\`

What CDN usually caches
Images.
CSS.
JavaScript.
Video segments.
Static files.
Cache invalidation
When content changes, the CDN cache must be updated or expired so users do not keep seeing old content.

**Example**

If a user in India requests a static image, the CDN edge server in Asia may serve it instead of a server in the US.

> **Interview point:** 

CDN is especially valuable for static or semi-static content with global traffic.

### 3) API Gateway

Definition: An API gateway is a single entry point for client requests to reach backend services.
Why it is used:
Request routing.
Authentication.
Rate limiting.
SSL termination.
Request/response transformation.
Gateway diagram

\\\`\\\`\\\`text
Client -> API Gateway -> Service A
                      -> Service B
                      -> Service C
\\\`\\\`\\\`

Common responsibilities
Validate tokens.
Forward requests to the correct service.
Enforce rate limits.
Log and monitor traffic.
Aggregate responses if needed.

**Example**

A mobile app might call one gateway endpoint, while the gateway internally routes to user, order, and payment services.

> **Interview point:** 

The gateway keeps clients simple and hides microservice complexity.

### 4) DNS and GeoDNS

Definition: DNS translates domain names to IP addresses. GeoDNS extends this by routing users based on their geography or network location.
Why DNS is used:
Human-friendly names.
Domain-to-IP resolution.
Caching for speed.
Why GeoDNS is used:
Route to the nearest region.
Reduce latency.
Improve failover.
Support global traffic management.
DNS flow diagram

\\\`\\\`\\\`text
User -> DNS Resolver -> Authoritative DNS -> IP Address
\\\`\\\`\\\`

GeoDNS example
A user in Europe may resolve to a European data center, while a user in Asia resolves to an Asian one.
Trade-off
DNS changes are not always instant because caching can delay propagation.

> **Interview point:** 

GeoDNS helps global systems serve traffic from the best region.

Networking Visualization
text
Global Users
   |
   +--> DNS / GeoDNS -> Region A
   |
   +--> DNS / GeoDNS -> Region B
   |
   v
Load Balancers -> App Servers -> Cache / DB

Real-World Example
Global news website
DNS routes users to the closest region.
CDN serves images and scripts.
Load balancers spread traffic across app servers.
API gateway manages authentication and routing.
Origin servers handle dynamic content and writes.
text
User
  |
  v
GeoDNS
  |
  +--> CDN for static content
  +--> Load Balancer for dynamic requests
  |
  v
App Services
This design reduces latency and keeps the service stable under high traffic.

Comparison Table
Topic
Purpose
Key benefit
Load Balancer
Distribute traffic
Availability and scaling
CDN
Serve content from nearby servers
Lower latency
API Gateway
Single entry point for APIs
Simplified client access
DNS
Domain to IP resolution
Human-friendly routing
GeoDNS
Region-aware routing
Global performance

Quick Revision Sheet
Load balancers split traffic across servers.
Round Robin is simple and common.
Least Connections is good when requests vary in length.
Layer 4 is transport-level; Layer 7 is application-level.
CDN caches content near users.
Cache invalidation is critical in CDN design.
API Gateway centralizes routing, auth, and rate limiting.
DNS resolves names to IPs.
GeoDNS helps route users to the nearest region.

Practice Questions
What is a load balancer and why is it needed?
Compare Round Robin, Least Connections, and IP Hashing.
What is the difference between Layer 4 and Layer 7 load balancing?
What is a CDN?
Why is cache invalidation important in CDN systems?
What does an API gateway do?
What is DNS and how does it work?
What is GeoDNS?
How do CDN and load balancer work together?
Give an example of a global system using these components.`,
    quiz: [
          {
                "q": "L7 load balancing works at:",
                "options": [
                      "TCP layer",
                      "Application layer",
                      "Physical layer",
                      "Data-link layer"
                ],
                "answer": 1,
                "explanation": "L7 balances based on HTTP paths, headers, cookies."
          },
          {
                "q": "A CDN mainly reduces:",
                "options": [
                      "Database size",
                      "Latency for static assets",
                      "Number of servers",
                      "Concurrency"
                ],
                "answer": 1,
                "explanation": "CDNs serve cached content from edge locations near users."
          },
          {
                "q": "DNS-based load balancing typically has:",
                "options": [
                      "Instant failover",
                      "TTL-based failover delay",
                      "Zero latency",
                      "Perfect consistency"
                ],
                "answer": 1,
                "explanation": "DNS caches TTL means failover isn't immediate."
          }
    ],
    drill: [
          "Explain Module 4 \u2014 Load Balancing, CDN & Networking to a peer in 90 seconds.",
          "Do a back-of-envelope estimate (QPS, storage) for one example system.",
          "Draw the high-level architecture diagram from memory.",
          "List two trade-offs you'd defend in an interview for this topic.",
          "Match one FAANG-style question where this module is the core answer."
    ],
  },
  {
    id: "hldPlacementModules-m5",
    number: 5,
    title: "Microservices & APIs",
    emoji: "\ud83e\udde9",
    summary: "This module explains how large systems are broken into smaller services, how those services communicate, and how APIs should be designed for reliability and scale. In HLD interviews, this is a core topic because it shows",
    content: `## Module 5 — Microservices & APIs

This module explains how large systems are broken into smaller services, how those services communicate, and how APIs should be designed for reliability and scale. In HLD interviews, this is a core topic because it shows whether you understand modularity, independent deployment, and service-to-service communication.

### 1) Monolith vs Microservices

Monolith: All features live in one large application.
Microservices: The system is split into small independent services, each responsible for one business capability.
Monolith diagram

\\\`\\\`\\\`text
Client -> Single Application -> Single Database
\\\`\\\`\\\`

Microservices diagram

\\\`\\\`\\\`text
Client -> API Gateway -> User Service
                      -> Order Service
                      -> Payment Service
                      -> Notification Service
\\\`\\\`\\\`

Comparison table
Feature
Monolith
Microservices
Deployment
One unit
Independent services
Scaling
Scale whole app
Scale only needed services
Complexity
Lower initially
Higher operational complexity
Fault isolation
Poorer
Better
Development speed
Faster at the start
Better for large teams later

When to migrate
Move toward microservices when:
the monolith becomes hard to maintain,
teams need independent deployment,
scaling needs differ by component,
fault isolation becomes important.

> **Interview point:** 

Microservices are not automatically better; they are better only when the operational cost is justified.

### 2) Service Communication

Definition: Service communication is how independent services exchange data and events.
Synchronous communication
One service waits for another service to respond.
Examples:
REST.
gRPC.
Use when:
immediate response is needed.
request path must be completed now.
Asynchronous communication
One service sends an event or message and continues without waiting.
Examples:
Kafka.
RabbitMQ.
SQS.
Use when:
work can happen later.
decoupling is important.
retries and buffering are useful.
Communication diagram
text
Sync:   Service A -> Service B -> response
Async:  Service A -> Queue -> Service B later
Trade-off table
Type

**Pros**

**Cons**

Sync
Simple, immediate response
Tighter coupling, latency dependency
Async
Loose coupling, resilient
Harder debugging and eventual consistency

> **Interview point:** 

Use synchronous calls for immediate needs and asynchronous events for decoupled workflows.

### 3) Service Discovery and Registry

Definition: Service discovery helps services find each other dynamically without hardcoding IP addresses.
Why it is needed:
Service instances can scale up or down.
IP addresses can change.
Dynamic environments need flexibility.
Registry diagram

\\\`\\\`\\\`text
Service A -> Registry -> Service B instance list
\\\`\\\`\\\`

How it works
A service registers itself with a registry.
Other services query the registry for its location.
The client or gateway selects an available instance.
Common tools
Consul.
Eureka.

**Example**

If the payment service has three instances, the order service can discover any healthy one dynamically.

> **Interview point:** 

Service discovery prevents hardcoded network dependencies in distributed systems.

### 4) API Design Best Practices

Definition: API design best practices are rules that make APIs easy to use, predictable, and safe at scale.
REST conventions
Use nouns for resources.
Use HTTP methods properly.
Keep endpoints consistent.
Examples:
GET /users/123
POST /orders
PUT /users/123
DELETE /users/123
Pagination
Used when returning large lists.

**Example**

GET /products?page=2&limit=50
Versioning
Used to avoid breaking clients when API behavior changes.

**Example**

/v1/orders
/v2/orders
Idempotency
Calling the same operation multiple times should have the same effect.

**Example**

A payment API should not charge the user twice if the request is retried.
API design diagram

\\\`\\\`\\\`text
Client -> API -> Validation -> Business Logic -> DB
\\\`\\\`\\\`

Best practice table
Practice

**Why it matters**

Consistent REST paths
Easier understanding
Pagination
Better performance
Versioning
Safer evolution
Idempotency
Reliable retries
Proper status codes
Clear client behavior

> **Interview point:** 

Good API design is about predictability and resilience, not just endpoint naming.

### 5) Circuit Breaker and Bulkhead

Definition: These are resilience patterns that help a distributed system survive failures gracefully.
Circuit breaker
Stops calling a failing service temporarily so failures do not cascade.
States:
Closed: requests flow normally.
Open: requests are blocked.
Half-open: a few test requests are allowed.
Bulkhead
Isolates resources so one failure does not sink the whole system.
Circuit breaker diagram

\\\`\\\`\\\`text
Client -> Service A -> Service B
                 X if Service B keeps failing
\\\`\\\`\\\`

Bulkhead diagram

\\\`\\\`\\\`text
Pool 1 -> Feature A
Pool 2 -> Feature B
\\\`\\\`\\\`

Why they matter
Prevent cascading failures.
Improve stability.
Protect critical resources.

**Example**

If the recommendation service is down, the app may skip recommendations instead of failing the entire page load.

> **Interview point:** 

Circuit breaker protects against repeated failure; bulkhead prevents one part from exhausting shared resources.

Microservices Visualization
text
Client
  |
  v
API Gateway
  |
  +--> User Service <--> User DB
  +--> Order Service <--> Order DB
  +--> Payment Service <--> Payment DB
  +--> Notification Service <--> Queue

Real-World Example
E-commerce platform
User service handles accounts.
Order service manages cart and purchase flow.
Payment service processes transactions.
Notification service sends email/SMS.
API gateway routes requests and applies auth.
Service discovery helps services locate each other.
Circuit breakers protect the checkout flow from downstream outages.
This architecture is easier to scale and deploy than one large system, but it requires more infrastructure and monitoring.

Comparison Table
Topic
Main purpose
Key trade-off
Monolith
Simple single codebase
Harder to scale independently
Microservices
Independent services
More operational complexity
Sync communication
Immediate response
Tight coupling
Async communication
Decoupled processing
Eventual consistency
Service registry
Dynamic discovery
Extra infrastructure
Circuit breaker
Failure isolation
Temporary request blocking
Bulkhead
Resource isolation
More planning required

Quick Revision Sheet
Monolith is one deployable app.
Microservices split business capabilities into services.
Sync communication waits for response.
Async communication uses events or queues.
Service discovery prevents hardcoded endpoints.
REST APIs should use nouns, proper methods, and pagination.
Versioning avoids breaking clients.
Idempotency is important for retries.
Circuit breaker stops repeated calls to a failing service.
Bulkhead isolates resources to reduce blast radius.

Practice Questions
Compare monolith and microservices.
When should a company move from monolith to microservices?
Compare synchronous and asynchronous communication.
What is service discovery and why is it needed?
What is the purpose of an API registry?
What are REST API best practices?
Why is pagination necessary?
What is idempotency and why does it matter?
Explain circuit breaker and bulkhead.
How do microservices improve scalability but increase complexity?`,
    quiz: [
          {
                "q": "Monolith \u2192 microservices helps most with:",
                "options": [
                      "Simplicity",
                      "Independent scaling and deploys",
                      "Fewer network calls",
                      "Lower cost"
                ],
                "answer": 1,
                "explanation": "Microservices scale and deploy independently."
          },
          {
                "q": "API Gateway typically handles:",
                "options": [
                      "Business logic",
                      "Auth, routing, rate limiting",
                      "Database sharding",
                      "OS scheduling"
                ],
                "answer": 1,
                "explanation": "Cross-cutting edge concerns live in the gateway."
          },
          {
                "q": "gRPC over REST is better for:",
                "options": [
                      "Browser JSON APIs",
                      "Low-latency service-to-service calls",
                      "Static websites",
                      "Email"
                ],
                "answer": 1,
                "explanation": "gRPC uses HTTP/2 + protobuf for efficient RPC."
          }
    ],
    drill: [
          "Explain Module 5 \u2014 Microservices & APIs to a peer in 90 seconds.",
          "Do a back-of-envelope estimate (QPS, storage) for one example system.",
          "Draw the high-level architecture diagram from memory.",
          "List two trade-offs you'd defend in an interview for this topic.",
          "Match one FAANG-style question where this module is the core answer."
    ],
  },
  {
    id: "hldPlacementModules-m6",
    number: 6,
    title: "Real-World System Case Studies",
    emoji: "\ud83c\udfdb\ufe0f",
    summary: "This module is where HLD becomes practical. You learn how to turn vague product ideas into scalable architectures, choosing the right storage, communication style, and trade-offs for each system.",
    content: `## Module 6 — Real-World System Case Studies

This module is where HLD becomes practical. You learn how to turn vague product ideas into scalable architectures, choosing the right storage, communication style, and trade-offs for each system.

### 1) How to approach case studies

Suggested flow:
Clarify requirements.
Estimate scale.
Define APIs.
Design core entities.
Draw the high-level architecture.
Dive into bottlenecks and trade-offs.
Mention reliability, scaling, and observability.
Interview flow diagram

\\\`\\\`\\\`text
Problem -> Requirements -> Estimates -> APIs -> Architecture -> Deep Dives -> Trade-offs
\\\`\\\`\\\`

> **Interview point:** 

Case-study answers should be structured, not random. A clear framework matters more than trying to cover every possible detail.

### 2) URL Shortener

Definition: A URL shortener converts a long URL into a short alias and redirects users back to the original URL. Design discussions for this problem commonly include shortening, redirects, optional custom aliases, expiration, analytics, caching, and scaling concerns.geeksforgeeks+1youtube
Core components
API service.
URL generation service.
Database.
Cache.
Redirect service.
Analytics pipeline.
High-level diagram

\\\`\\\`\\\`text
Client -> API Server -> Short Code Generator -> DB
                      -> Cache
Client -> Short URL -> Redirect Service -> Cache/DB -> Long URL
\\\`\\\`\\\`

URL generation approaches
Base62 encoding of an ID.
Random string generation.
Hashing the long URL.
Key generation service for distributed systems.youtube
Example API
POST /shorten
GET /{code}
Sample schema
Field
Purpose
short_code
Unique alias
long_url
Original link
created_at
Timestamp
expiry_at
Optional expiration
click_count
Analytics

Code sketch
python
def base62_encode(n):
    chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    if n == 0:
        return chars[0]
    s = []
    while n > 0:
        n, rem = divmod(n, 62)
        s.append(chars[rem])
    return "".join(reversed(s))
Design notes
Use cache for frequent redirects.
Use async workers for click analytics.
Handle collisions if using random or hash-based generation.
Return redirect responses efficiently.

> **Interview point:** 

URL shortener is often used to test hashing, caching, and consistency of data mapping.

### 3) WhatsApp / Chat System

Definition: A chat system enables real-time message exchange, delivery tracking, and persistence for one-to-one and group communication. Typical interview discussions include WebSockets, message storage, delivery receipts, encryption, and offline sync.instamock
Core components
Client apps.
WebSocket gateway.
Message service.
Message store.
Notification service.
Presence service.
High-level diagram

\\\`\\\`\\\`text
Sender App -> WebSocket Gateway -> Message Service -> DB
                              -> Queue -> Receiver Notification
Receiver App <- WebSocket Gateway <- Delivery Event
\\\`\\\`\\\`

Key features
Real-time message delivery.
Offline message storage.
Delivery/read receipts.
Group messaging.
Presence status.
Example flow
User sends a message.
Gateway receives it over WebSocket.
Message is stored durably.
Delivery event is pushed to the recipient.
Receipt is updated when seen.
Design notes
Use queues for reliable delivery.
Use message IDs for ordering and deduplication.
Store recent messages in fast storage.
Support retry and offline sync.

> **Interview point:** 

A chat system is really a delivery and synchronization problem disguised as messaging.

### 4) Twitter / News Feed

Definition: A feed system generates timelines or news feeds from many followed users or sources. Main trade-offs include fanout on write vs fanout on read, cache usage, ranking, and pagination.techinterview
Core components
Post service.
Follow graph service.
Feed generation service.
Cache.
Timeline store.
Ranking service.
High-level diagram
text
User A posts -> Post Service -> Fanout Engine -> Followers' Feeds
                                  |
                                  v
                               Queue/Worker
Feed generation strategies
Fanout on write
Push content to followers when the post is created.
Good for read-heavy systems.
Fanout on read
Build feed when user opens the app.
Good when users follow many accounts or write volume is high.
Trade-off table
Strategy

**Pros**

**Cons**

Fanout on write
Fast reads
Expensive writes
Fanout on read
Cheaper writes
Slower reads

Design notes
Cache home timelines.
Use ranking to order feed items.
Use pagination for large timelines.
Store metadata separately from content.

> **Interview point:** 

A feed system is mostly about balancing write amplification and read latency.

### 5) Netflix / YouTube

Definition: A video streaming system stores, encodes, distributes, and plays video efficiently at large scale. Common design topics include encoding pipelines, CDNs, adaptive bitrate streaming, and buffering.youtube
Core components
Upload service.
Video processing pipeline.
Transcoding workers.
Metadata store.
CDN.
Playback service.
High-level diagram

\\\`\\\`\\\`text
Uploader -> Upload Service -> Transcoding Queue -> Workers -> CDN -> Viewer
\\\`\\\`\\\`

Key ideas
Videos are encoded into multiple resolutions.
CDN serves video segments close to users.
Adaptive bitrate streaming selects quality based on bandwidth.
Metadata stores titles, thumbnails, and playback info.
Example flow
Creator uploads a video.
System stores the raw file.
Workers transcode it into multiple versions.
CDN caches segments.
Viewer streams the best version for current network speed.
Design notes
Separate upload from processing.
Use async pipelines.
Store video chunks, not just full files.
Optimize for global delivery and playback continuity.

> **Interview point:** 

Video platforms are all about bandwidth, storage, and smart caching.

### 6) Uber / Cab Booking

Definition: A ride-hailing system matches riders with drivers, tracks location, calculates pricing, and manages trip lifecycle.
Core components
Rider app.
Driver app.
Matching service.
Location service.
Pricing service.
Trip service.
Payment service.
High-level diagram

\\\`\\\`\\\`text
Rider -> Match Service -> Nearby Drivers
                        -> Trip Service -> Pricing -> Payment
Driver -> Location Updates -> Geo Index
\\\`\\\`\\\`

Key ideas
Geo-indexing for nearby driver lookup.
Real-time location updates.
Surge pricing during demand spikes.
Trip state transitions.
ETA estimation.
Example flow
Rider requests a ride.
Nearby drivers are found.
Best driver accepts.
Trip starts and location updates continue.
Fare is computed and paid.
Design notes
Use geohashing or spatial indexing.
Keep matching fast.
Separate pricing logic from trip management.
Handle cancellations and retries.

> **Interview point:** 

Uber-style systems test your ability to combine real-time location, search, and stateful workflows.

### 7) Rate Limiter

Definition: A rate limiter controls how many requests a user or client can make in a given time window.
Why it is used:
Prevent abuse.
Protect backend services.
Improve fairness.
Control traffic spikes.
Common algorithms
Token bucket.
Leaky bucket.
Sliding window counter.
Token bucket diagram
text
Bucket fills with tokens over time
Request consumes token
No token -> request rejected or delayed

**Example**

Allow 100 requests per minute per user, with short bursts allowed if tokens are available.
Design sketch

\\\`\\\`\\\`text
Client -> Rate Limiter -> Allow / Reject
\\\`\\\`\\\`

Design notes
Store counters in Redis or fast in-memory store.
Support per-user, per-IP, or per-API-key limits.
Return proper retry-after headers.

> **Interview point:** 

Rate limiting is a simple but essential protection pattern for any large-scale API.

Case Study Comparison Table
System
Core challenge
Important design choice
URL Shortener
Fast redirects and mapping
Cache + code generation
Chat System
Real-time delivery
WebSockets + queues
News Feed
Timeline generation
Fanout strategy
Video Platform
Large media delivery
Transcoding + CDN
Uber
Matching and live tracking
Geo-indexing + pricing
Rate Limiter
Traffic protection
Token bucket or sliding window

Quick Revision Sheet
URL shortener needs fast lookup, safe generation, and analytics.
Chat systems rely on WebSockets and durable message storage.
Feed systems balance fanout on write vs fanout on read.
Video systems need encoding pipelines and CDN delivery.
Uber-like systems need geo-search, matching, and surge pricing.
Rate limiters protect APIs from abuse and overload.

Practice Questions
How would you design a URL shortener?
What are the trade-offs in chat system design?
What is the difference between fanout on write and fanout on read?
How does a video platform use CDN and transcoding?
What makes Uber-like systems difficult to design?
How does a rate limiter work?
Which storage model would you use for a chat app and why?
Why is async processing important in these systems?
What are the key bottlenecks in a news feed system?
How would you add analytics to a URL shortener?`,
    quiz: [
          {
                "q": "Feed generation in Twitter mostly uses:",
                "options": [
                      "Only pull",
                      "Fan-out on write / hybrid",
                      "Only DNS",
                      "Only cron"
                ],
                "answer": 1,
                "explanation": "Hybrid fan-out balances write cost and read latency."
          },
          {
                "q": "URL shortener key challenge is:",
                "options": [
                      "ML ranking",
                      "Unique short-key generation at scale",
                      "Video encoding",
                      "3D rendering"
                ],
                "answer": 1,
                "explanation": "Encoding, collisions, and lookup speed dominate the design."
          },
          {
                "q": "WhatsApp real-time delivery relies on:",
                "options": [
                      "Polling",
                      "Persistent connections + queues",
                      "Only HTTP GET",
                      "Only email"
                ],
                "answer": 1,
                "explanation": "Persistent sockets plus per-user queues drive delivery."
          }
    ],
    drill: [
          "Explain Module 6 \u2014 Real-World System Case Studies to a peer in 90 seconds.",
          "Do a back-of-envelope estimate (QPS, storage) for one example system.",
          "Draw the high-level architecture diagram from memory.",
          "List two trade-offs you'd defend in an interview for this topic.",
          "Match one FAANG-style question where this module is the core answer."
    ],
  },
  {
    id: "hldPlacementModules-m7",
    number: 7,
    title: "Interview Strategy & Estimation",
    emoji: "\ud83c\udfaf",
    summary: "This module is about performing well in HLD interviews, not just knowing system design concepts. You need to think clearly, estimate realistically, structure your answer well, and avoid common mistakes that make even goo",
    content: `## Module 7 — Interview Strategy & Estimation

This module is about performing well in HLD interviews, not just knowing system design concepts. You need to think clearly, estimate realistically, structure your answer well, and avoid common mistakes that make even good designs look weak.

### 1) Back-of-the-Envelope Estimation

Definition: Back-of-the-envelope estimation is a quick way to approximate traffic, storage, bandwidth, and infrastructure needs using simple numbers.

**Why it matters**

It shows you can reason about scale.
It helps validate your architecture.
It prevents unrealistic designs.
It guides decisions on caching, sharding, and replication.
What to estimate
Daily active users.
Requests per second.
Storage growth.
Bandwidth usage.
Cache size.
Queue throughput.
Estimation flow diagram

\\\`\\\`\\\`text
Users -> Requests/User -> Total Requests -> RPS -> Infra Needs
\\\`\\\`\\\`

Example: URL shortener
Suppose:
10 million users.
5 shortened URLs created per day per 100 users.
100 redirects per shortened URL per day.
You can estimate:
creation traffic,
redirect traffic,
storage for mappings,
cache size for hot URLs.
Useful approximation rules
1 KB = 1000 bytes roughly.
1 MB = 1000 KB.
1 GB = 1000 MB.
1 request per second sustained is very different from a burst.

> **Interview point:** 

You do not need exact math; you need sane, defensible numbers.

### 2) How to Structure an HLD Interview

A strong structure makes your answer easy to follow and improves confidence.
Recommended structure
Clarify the problem.
State assumptions.
Estimate scale.
Define core APIs.
Identify major entities.
Draw the high-level architecture.
Deep dive into bottlenecks.
Discuss trade-offs.
Mention failure handling.
Summarize.
Interview structure diagram

\\\`\\\`\\\`text
Requirements -> Estimates -> APIs -> Architecture -> Deep Dives -> Trade-offs -> Summary
\\\`\\\`\\\`

Example opening
For a chat system, you might say:
“I will first clarify whether this is one-to-one chat or group chat.”
“Then I’ll estimate message volume and active users.”
“After that I’ll design the real-time flow, storage, and delivery mechanism.”

> **Interview point:** 

The interviewer usually cares more about your thinking process than your final diagram.

### 3) Common Trade-off Questions

These are the questions interviewers use to test judgment.
Consistency vs Availability
Choose consistency when correctness matters most, like payments.
Choose availability when the system must keep serving users, like feeds or notifications.
Latency vs Cost
Lower latency often requires more infrastructure.
Reducing cost may increase response time.
Read scalability vs Write scalability
Replicas help reads.
Sharding often helps writes more.
Simplicity vs Flexibility
Simple systems are easier to maintain.
Flexible systems are better for growth, but may be harder to operate.
Trade-off table
Trade-off
Option A
Option B
Use when
Consistency vs Availability
Strong consistency
High availability
Payments vs feeds
Latency vs Cost
More infra
Less infra
User experience vs budget
Read vs Write scale
Replicas
Sharding
Read-heavy vs write-heavy
Simplicity vs Flexibility
Monolith
Microservices
Small team vs large org

> **Interview point:** 

Always explain why you chose one side of the trade-off.

### 4) Top 15 HLD Interview Questions

These are the most common system design prompts and the kind of thinking behind them.
1. Design a URL shortener
Focus on unique code generation, mapping storage, caching, and redirect speed.
2. Design WhatsApp
Focus on real-time messaging, delivery guarantees, offline sync, and WebSockets.
3. Design Twitter feed
Focus on fanout strategy, timeline generation, and ranking.
4. Design Netflix
Focus on upload pipeline, transcoding, CDN, and adaptive streaming.
5. Design Uber
Focus on geolocation, matching, trip lifecycle, and surge pricing.
6. Design a rate limiter
Focus on token bucket, sliding window, and fast state storage.
7. Design a file storage system
Focus on metadata, chunking, replication, and access control.
8. Design an e-commerce platform
Focus on product catalog, cart, order, inventory, and payment flows.
9. Design a notification system
Focus on multi-channel delivery, retries, and user preferences.
10. Design a search engine
Focus on crawling, indexing, ranking, and query serving.
11. Design a ride-sharing backend
Focus on map data, driver assignment, and event flow.
12. Design a restaurant reservation system
Focus on availability, bookings, and consistency.
13. Design a distributed cache
Focus on partitioning, eviction, and replication.
14. Design a logging/monitoring platform
Focus on ingestion, storage, search, and retention.
15. Design a collaborative document editor
Focus on concurrency, conflict resolution, and sync.

> **Interview point:** 

Each question tests the same core skills: decomposition, scaling, and trade-off reasoning.

### 5) HLD Interview Mistakes to Avoid

Over-engineering
Do not add microservices, queues, and sharding before the problem needs them.
Skipping requirements
If you design before clarifying the problem, you may solve the wrong problem.
No numbers
Without rough estimation, your design may feel unrealistic.
Weak trade-offs
If you cannot explain why you chose a design, the answer feels incomplete.
Ignoring failure cases
Large systems fail in many ways, so resilience matters.
Poor structure
Jumping between topics makes the solution hard to follow.
Mistake map

\\\`\\\`\\\`text
Poor Requirements -> Wrong Design
No Estimates -> Unrealistic Scale
No Trade-offs -> Weak Justification
No Failure Handling -> Incomplete System
\\\`\\\`\\\`

> **Interview point:** 

Most interview failures are due to structure and clarity, not lack of knowledge.

Estimation Examples
Example 1: URL Shortener
Estimate:
creations per day,
redirects per second,
storage per mapping,
cache hit rate for popular links.
Example 2: Chat System
Estimate:
messages per second,
online concurrent users,
message storage growth,
delivery latency targets.
Example 3: News Feed
Estimate:
posts per day,
followers per user,
feed generation load,
cache requirements.

> **Interview point:** 

Estimation helps you decide whether to use caching, replication, batching, or async processing.

Answer Structure Template
Use this template in interviews:
text
1. Clarify the problem
2. State assumptions
3. Estimate scale
4. Define APIs
5. Design high-level architecture
6. Deep dive into critical areas
7. Discuss trade-offs
8. Mention edge cases and failures
9. Summarize the solution
Example response skeleton
“I’ll start by clarifying the functional and non-functional requirements.”
“Then I’ll estimate traffic and storage to size the system.”
“After that I’ll design the main components and data flow.”
“Finally, I’ll discuss scaling, caching, and failure handling.”

> **Interview point:** 

A repeatable answer structure makes you look composed and senior.

Final Revision Table
Topic
Key takeaway
Estimation
Use rough numbers to reason about scale
Structure
Requirements → estimates → design → trade-offs

**Trade-offs**

Every design has a cost and a benefit
Interview questions
Learn common system prompts and their core challenges
Mistakes
Avoid overengineering, skipping numbers, and weak justification

Quick Revision Sheet
Estimate early and keep it approximate.
Clarify requirements before designing.
Use a standard interview answer structure.
Explain trade-offs explicitly.
Mention failures and recovery.
Do not overdesign.
Keep the system scalable, not just correct.
Be ready for core prompts like URL shortener, WhatsApp, Twitter, Netflix, Uber, and rate limiter.
Show your thinking clearly.
End with a concise summary of the architecture.

Practice Questions
What is back-of-the-envelope estimation?
Why is estimation important in HLD interviews?
How do you structure a system design interview answer?
What are the most common trade-off questions?
When would you choose consistency over availability?
Why is overengineering a problem?
What should you clarify before starting a design?
How do you estimate storage and traffic quickly?
What are the most common HLD interview mistakes?
How would you answer a design prompt for a large-scale system?`,
    quiz: [
          {
                "q": "Back-of-envelope estimation is used to:",
                "options": [
                      "Write final code",
                      "Justify capacity and scale decisions",
                      "Replace design",
                      "Skip requirements"
                ],
                "answer": 1,
                "explanation": "Numbers ground design choices in reality."
          },
          {
                "q": "Interview should start with:",
                "options": [
                      "Database choice",
                      "Requirement clarification",
                      "Sharding scheme",
                      "Framework choice"
                ],
                "answer": 1,
                "explanation": "Clarify functional and non-functional requirements first."
          },
          {
                "q": "Common mistake in HLD interviews:",
                "options": [
                      "Asking questions",
                      "Skipping estimation and over-engineering",
                      "Drawing diagrams",
                      "Talking about trade-offs"
                ],
                "answer": 1,
                "explanation": "Diving into deep tech without requirements or numbers is the classic trap."
          }
    ],
    drill: [
          "Explain Module 7 \u2014 Interview Strategy & Estimation to a peer in 90 seconds.",
          "Do a back-of-envelope estimate (QPS, storage) for one example system.",
          "Draw the high-level architecture diagram from memory.",
          "List two trade-offs you'd defend in an interview for this topic.",
          "Match one FAANG-style question where this module is the core answer."
    ],
  },
];