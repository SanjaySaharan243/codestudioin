// Auto-generated Core CS Q&A bank — 265 questions across 6 categories.
export interface CoreQA {
  id: number;
  question: string;
  answer: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  tags: string[];
}

export interface CoreCategory {
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  count: number;
}

export const coreCategories: CoreCategory[] = [
  {
    "name": "Operating Systems",
    "icon": "Monitor",
    "color": "text-blue-400",
    "bgColor": "bg-blue-500/10",
    "count": 44
  },
  {
    "name": "Database Management",
    "icon": "Database",
    "color": "text-green-400",
    "bgColor": "bg-green-500/10",
    "count": 44
  },
  {
    "name": "Computer Networks",
    "icon": "Server",
    "color": "text-purple-400",
    "bgColor": "bg-purple-500/10",
    "count": 44
  },
  {
    "name": "Object-Oriented Programming",
    "icon": "Code",
    "color": "text-orange-400",
    "bgColor": "bg-orange-500/10",
    "count": 44
  },
  {
    "name": "System Design Basics",
    "icon": "Server",
    "color": "text-pink-400",
    "bgColor": "bg-pink-500/10",
    "count": 44
  },
  {
    "name": "Software Engineering & Misc",
    "icon": "Cpu",
    "color": "text-yellow-400",
    "bgColor": "bg-yellow-500/10",
    "count": 45
  }
];

export const coreQA: CoreQA[] = [
  {
    "id": 1,
    "question": "What is a process?",
    "answer": "A process is an instance of a program in execution. It has its own address space, code, data, stack, heap, registers, and a unique PID. The OS manages processes via the process control block (PCB).",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "process",
      "basics"
    ]
  },
  {
    "id": 2,
    "question": "Difference between process and thread?",
    "answer": "A process is an independent execution unit with its own memory; a thread is a lightweight unit of execution within a process sharing the same memory. Threads have lower context-switch cost than processes.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "process",
      "thread"
    ]
  },
  {
    "id": 3,
    "question": "What is context switching?",
    "answer": "Context switching is saving the state (registers, PC, stack pointer) of a running process/thread and loading the state of another so the CPU can switch execution. It is pure overhead.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "scheduling"
    ]
  },
  {
    "id": 4,
    "question": "Explain process states.",
    "answer": "Common states are New, Ready, Running, Waiting (Blocked), and Terminated. Transitions occur on scheduling, I/O, or completion.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "process"
    ]
  },
  {
    "id": 5,
    "question": "What is a deadlock? Conditions?",
    "answer": "Deadlock is when processes wait forever for each other's resources. Coffman's four conditions: mutual exclusion, hold and wait, no preemption, and circular wait. All four must hold simultaneously.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "deadlock"
    ]
  },
  {
    "id": 6,
    "question": "How to prevent deadlocks?",
    "answer": "Break one of Coffman's conditions: allow preemption, require all resources upfront (no hold & wait), impose a global resource ordering (no circular wait), or use Banker's algorithm to avoid unsafe states.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "deadlock"
    ]
  },
  {
    "id": 7,
    "question": "Banker's algorithm?",
    "answer": "A deadlock-avoidance algorithm that grants a resource request only if the resulting state is 'safe' — i.e., there exists a sequence in which every process can finish. Requires advance knowledge of max needs.",
    "category": "Operating Systems",
    "difficulty": "Hard",
    "tags": [
      "deadlock"
    ]
  },
  {
    "id": 8,
    "question": "What is virtual memory?",
    "answer": "An abstraction giving each process a large contiguous address space backed by RAM + disk (swap). Implemented via paging; the MMU translates virtual to physical addresses using page tables.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 9,
    "question": "What is paging?",
    "answer": "Memory is divided into fixed-size pages (virtual) and frames (physical). The page table maps pages to frames. Eliminates external fragmentation but causes internal fragmentation.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 10,
    "question": "What is segmentation?",
    "answer": "Memory is divided into variable-sized logical segments (code, data, stack). Each segment has a base + limit. Causes external fragmentation but matches program structure.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 11,
    "question": "What is thrashing?",
    "answer": "When a system spends more time paging in/out than executing useful work, due to insufficient RAM for the working set. Fixed by reducing multiprogramming or adding RAM.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 12,
    "question": "TLB and its purpose?",
    "answer": "Translation Lookaside Buffer — a small, fast cache inside the MMU storing recent virtual→physical page translations to avoid walking the page table on every access.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 13,
    "question": "Page replacement algorithms?",
    "answer": "FIFO, LRU (Least Recently Used), Optimal (Belady's), Clock, and LFU. LRU approximates Optimal well; Clock is a cheap LRU approximation.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 14,
    "question": "Belady's anomaly?",
    "answer": "A counterintuitive case where adding more frames increases page faults under FIFO. LRU and Optimal do not exhibit it.",
    "category": "Operating Systems",
    "difficulty": "Hard",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 15,
    "question": "Internal vs external fragmentation?",
    "answer": "Internal: wasted space inside an allocated block (e.g., last page partly unused). External: free space exists but is non-contiguous, so large requests fail.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 16,
    "question": "What is a semaphore?",
    "answer": "A synchronization primitive: integer with atomic wait()/signal() operations. Binary semaphore acts like a mutex; counting semaphore controls access to N resources.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "sync"
    ]
  },
  {
    "id": 17,
    "question": "Mutex vs semaphore?",
    "answer": "Mutex: ownership-based locking, only the locker can unlock. Semaphore: signaling counter, anyone can signal. Use mutex for mutual exclusion, semaphore for producer-consumer style coordination.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "sync"
    ]
  },
  {
    "id": 18,
    "question": "Producer-Consumer problem?",
    "answer": "Classic sync problem: producers fill a bounded buffer, consumers drain it. Solved with two counting semaphores (empty, full) + a mutex on the buffer.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "sync"
    ]
  },
  {
    "id": 19,
    "question": "Readers-Writers problem?",
    "answer": "Multiple readers may read concurrently, but writers need exclusive access. Solved with a writer mutex and a reader count guarded by another mutex (reader-priority variant).",
    "category": "Operating Systems",
    "difficulty": "Hard",
    "tags": [
      "sync"
    ]
  },
  {
    "id": 20,
    "question": "Dining Philosophers?",
    "answer": "Five philosophers, five forks, each needs two. Demonstrates deadlock & starvation. Solutions: resource hierarchy, allow at most N−1 to pick up, or use an arbitrator.",
    "category": "Operating Systems",
    "difficulty": "Hard",
    "tags": [
      "sync"
    ]
  },
  {
    "id": 21,
    "question": "FCFS scheduling?",
    "answer": "First-Come First-Served: processes run in arrival order. Non-preemptive, simple, but causes convoy effect — short jobs wait behind long ones.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "scheduling"
    ]
  },
  {
    "id": 22,
    "question": "SJF scheduling?",
    "answer": "Shortest Job First: pick the process with smallest burst. Optimal average waiting time but requires knowing burst lengths; can starve long jobs.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "scheduling"
    ]
  },
  {
    "id": 23,
    "question": "Round Robin?",
    "answer": "Each ready process gets a fixed time quantum cyclically. Preemptive, fair, good for time-sharing. Quantum too small → overhead; too large → behaves like FCFS.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "scheduling"
    ]
  },
  {
    "id": 24,
    "question": "Priority scheduling & starvation?",
    "answer": "Highest-priority process runs first. Low-priority processes may starve; fixed by aging — increasing priority of waiting processes over time.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "scheduling"
    ]
  },
  {
    "id": 25,
    "question": "Multilevel feedback queue?",
    "answer": "Multiple queues with different priorities/quanta. Processes move between queues based on behavior — e.g., demoted if they use full quantum, promoted on I/O.",
    "category": "Operating Systems",
    "difficulty": "Hard",
    "tags": [
      "scheduling"
    ]
  },
  {
    "id": 26,
    "question": "What is a system call?",
    "answer": "Programmatic interface for a user process to request OS services (file I/O, process creation). Causes a trap into kernel mode.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "kernel"
    ]
  },
  {
    "id": 27,
    "question": "User mode vs kernel mode?",
    "answer": "Two CPU privilege levels. User mode restricts access to hardware; kernel mode has full access. Mode switch happens via traps/interrupts.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "kernel"
    ]
  },
  {
    "id": 28,
    "question": "Monolithic vs microkernel?",
    "answer": "Monolithic: all OS services in kernel space (Linux). Microkernel: minimal kernel, services in user space (Minix). Microkernels are more modular but slower due to IPC.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "kernel"
    ]
  },
  {
    "id": 29,
    "question": "What is IPC?",
    "answer": "Inter-Process Communication — mechanisms for processes to exchange data: pipes, message queues, shared memory, sockets, signals.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "ipc"
    ]
  },
  {
    "id": 30,
    "question": "Shared memory vs message passing?",
    "answer": "Shared memory is fast (no kernel copy) but needs sync. Message passing is simpler and works across machines but has higher overhead.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "ipc"
    ]
  },
  {
    "id": 31,
    "question": "What is a file descriptor?",
    "answer": "A small non-negative integer the OS uses to identify an open file/socket within a process. 0=stdin, 1=stdout, 2=stderr.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "files"
    ]
  },
  {
    "id": 32,
    "question": "Inode?",
    "answer": "On Unix filesystems, a data structure holding a file's metadata (size, permissions, timestamps, block pointers) — but not its name. The directory maps names to inodes.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "files"
    ]
  },
  {
    "id": 33,
    "question": "Hard link vs soft link?",
    "answer": "Hard link: extra directory entry pointing to the same inode. Soft (symbolic) link: file containing a path to another file; can cross filesystems and break.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "files"
    ]
  },
  {
    "id": 34,
    "question": "fork() vs exec()?",
    "answer": "fork() creates a duplicate child process. exec() replaces the current process image with a new program. Typical shell pattern: fork then exec.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "process"
    ]
  },
  {
    "id": 35,
    "question": "Zombie process?",
    "answer": "A terminated child whose parent hasn't called wait() to reap its exit status. It occupies a slot in the process table until reaped.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "process"
    ]
  },
  {
    "id": 36,
    "question": "Orphan process?",
    "answer": "A process whose parent has terminated before it. Adopted by init (PID 1), which reaps it on exit.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "process"
    ]
  },
  {
    "id": 37,
    "question": "Spinlock?",
    "answer": "A lock where the waiting thread busy-loops until it acquires the lock. Cheap if held briefly; wasteful otherwise. Common in kernel code.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "sync"
    ]
  },
  {
    "id": 38,
    "question": "Race condition?",
    "answer": "When the outcome depends on the unpredictable order of concurrent accesses to shared data. Prevented with proper synchronization (locks, atomics).",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "sync"
    ]
  },
  {
    "id": 39,
    "question": "Critical section?",
    "answer": "Code segment that accesses shared resources and must execute atomically with respect to other threads.",
    "category": "Operating Systems",
    "difficulty": "Easy",
    "tags": [
      "sync"
    ]
  },
  {
    "id": 40,
    "question": "Demand paging?",
    "answer": "Pages are loaded into RAM only when accessed (page fault), not upfront. Reduces memory usage and startup time.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 41,
    "question": "Copy-on-write?",
    "answer": "After fork(), parent and child share pages read-only. A page is duplicated only when one of them writes. Saves memory for short-lived children that immediately exec.",
    "category": "Operating Systems",
    "difficulty": "Hard",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 42,
    "question": "Cache coherence?",
    "answer": "Ensuring multiple CPU caches see a consistent view of shared memory. Protocols: MESI, MOESI.",
    "category": "Operating Systems",
    "difficulty": "Hard",
    "tags": [
      "arch"
    ]
  },
  {
    "id": 43,
    "question": "Interrupt vs trap?",
    "answer": "Interrupt: async hardware signal (timer, I/O). Trap: synchronous software exception (system call, divide by zero, page fault).",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "kernel"
    ]
  },
  {
    "id": 44,
    "question": "DMA?",
    "answer": "Direct Memory Access — peripherals transfer data to/from RAM without CPU involvement, freeing the CPU during large I/O.",
    "category": "Operating Systems",
    "difficulty": "Medium",
    "tags": [
      "io"
    ]
  },
  {
    "id": 45,
    "question": "What is a database?",
    "answer": "An organized collection of structured data stored and accessed electronically, managed by a DBMS that provides querying, transactions, security, and concurrency.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 46,
    "question": "DBMS vs RDBMS?",
    "answer": "DBMS manages databases in general. RDBMS organizes data into relations (tables) with rows/columns, enforces relational constraints, and supports SQL.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 47,
    "question": "ACID properties?",
    "answer": "Atomicity (all-or-nothing), Consistency (valid state to valid state), Isolation (concurrent txns appear serial), Durability (committed data survives crashes).",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "transactions"
    ]
  },
  {
    "id": 48,
    "question": "BASE vs ACID?",
    "answer": "BASE (Basically Available, Soft state, Eventual consistency) is the NoSQL counterpart — prioritizes availability and partition tolerance over strict consistency.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "nosql"
    ]
  },
  {
    "id": 49,
    "question": "What is normalization?",
    "answer": "Process of structuring a relational DB to reduce redundancy and improve integrity by decomposing tables. Forms: 1NF, 2NF, 3NF, BCNF, 4NF, 5NF.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "normalization"
    ]
  },
  {
    "id": 50,
    "question": "1NF?",
    "answer": "Every column holds atomic (indivisible) values; no repeating groups; each row uniquely identifiable.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "normalization"
    ]
  },
  {
    "id": 51,
    "question": "2NF?",
    "answer": "1NF plus: every non-key attribute is fully functionally dependent on the entire primary key (no partial dependency on composite keys).",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "normalization"
    ]
  },
  {
    "id": 52,
    "question": "3NF?",
    "answer": "2NF plus: no transitive dependency — non-key attributes depend only on the key, not on other non-key attributes.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "normalization"
    ]
  },
  {
    "id": 53,
    "question": "BCNF?",
    "answer": "Stricter 3NF: for every non-trivial functional dependency X→Y, X must be a superkey. Handles edge cases 3NF misses.",
    "category": "Database Management",
    "difficulty": "Hard",
    "tags": [
      "normalization"
    ]
  },
  {
    "id": 54,
    "question": "Denormalization?",
    "answer": "Intentionally introducing redundancy to improve read performance by avoiding joins. Trade-off: faster reads, slower writes, risk of anomalies.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "normalization"
    ]
  },
  {
    "id": 55,
    "question": "Primary key?",
    "answer": "A column (or set) that uniquely identifies each row. Implicitly NOT NULL and UNIQUE. A table has at most one primary key.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "keys"
    ]
  },
  {
    "id": 56,
    "question": "Foreign key?",
    "answer": "A column referencing the primary key of another table, enforcing referential integrity.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "keys"
    ]
  },
  {
    "id": 57,
    "question": "Candidate vs super key?",
    "answer": "Super key: any set uniquely identifying a row. Candidate key: minimal super key. Primary key is one chosen candidate key.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "keys"
    ]
  },
  {
    "id": 58,
    "question": "What is an index?",
    "answer": "A data structure (usually B-tree or hash) that speeds up lookups at the cost of extra storage and slower writes. Created on frequently queried columns.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "index"
    ]
  },
  {
    "id": 59,
    "question": "Clustered vs non-clustered index?",
    "answer": "Clustered: table rows are physically ordered by the index key (only one per table). Non-clustered: separate structure pointing to rows; multiple allowed.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "index"
    ]
  },
  {
    "id": 60,
    "question": "B-tree vs B+ tree?",
    "answer": "B+ tree stores data only in leaves and links leaves in a list — great for range scans. B-tree stores data in all nodes. Most DBs use B+ trees.",
    "category": "Database Management",
    "difficulty": "Hard",
    "tags": [
      "index"
    ]
  },
  {
    "id": 61,
    "question": "When does an index hurt?",
    "answer": "Heavy write workloads (every insert/update/delete touches indexes), small tables, low-selectivity columns, or unused indexes — all add cost without benefit.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "index"
    ]
  },
  {
    "id": 62,
    "question": "INNER vs LEFT JOIN?",
    "answer": "INNER returns only matching rows from both tables. LEFT returns all rows from the left + matched rows from the right (NULLs where no match).",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "joins"
    ]
  },
  {
    "id": 63,
    "question": "RIGHT vs FULL OUTER JOIN?",
    "answer": "RIGHT keeps all right-table rows + matches. FULL OUTER keeps all rows from both, filling NULLs where no match exists.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "joins"
    ]
  },
  {
    "id": 64,
    "question": "Self join?",
    "answer": "A table joined to itself, usually aliased — used for hierarchical data like employee/manager relationships.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "joins"
    ]
  },
  {
    "id": 65,
    "question": "Cross join?",
    "answer": "Cartesian product of two tables — every row from A paired with every row from B. Rarely used directly.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "joins"
    ]
  },
  {
    "id": 66,
    "question": "WHERE vs HAVING?",
    "answer": "WHERE filters rows before grouping. HAVING filters groups after GROUP BY. Aggregates can be used in HAVING but not WHERE.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 67,
    "question": "GROUP BY?",
    "answer": "Aggregates rows that share values in specified columns, used with aggregate functions like COUNT, SUM, AVG.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 68,
    "question": "DELETE vs TRUNCATE vs DROP?",
    "answer": "DELETE removes rows (logged, can be rolled back, fires triggers). TRUNCATE empties a table fast (minimal logging). DROP removes the table entirely.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 69,
    "question": "UNION vs UNION ALL?",
    "answer": "UNION combines result sets and removes duplicates (slower). UNION ALL keeps duplicates (faster).",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 70,
    "question": "Subquery vs CTE?",
    "answer": "Both are inline queries. CTEs (WITH ... AS) are named, more readable, and can be recursive. Subqueries are inline expressions.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 71,
    "question": "What is a view?",
    "answer": "A virtual table defined by a query. Provides abstraction, security, and reusability. Materialized views cache results for speed.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 72,
    "question": "Stored procedure?",
    "answer": "Precompiled SQL routine stored in the DB, callable with parameters. Reduces network round-trips and centralizes business logic.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 73,
    "question": "Trigger?",
    "answer": "Code automatically executed in response to events (INSERT/UPDATE/DELETE) on a table. Useful for auditing, derived columns, enforcement.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 74,
    "question": "Transaction isolation levels?",
    "answer": "Read Uncommitted, Read Committed, Repeatable Read, Serializable — increasing strictness, decreasing concurrency. Address dirty reads, non-repeatable reads, phantom reads.",
    "category": "Database Management",
    "difficulty": "Hard",
    "tags": [
      "transactions"
    ]
  },
  {
    "id": 75,
    "question": "Dirty read?",
    "answer": "Reading data written by another transaction that hasn't committed yet. Possible at Read Uncommitted.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "transactions"
    ]
  },
  {
    "id": 76,
    "question": "Phantom read?",
    "answer": "Within one transaction, the same query returns new rows because another transaction inserted them. Prevented by Serializable isolation.",
    "category": "Database Management",
    "difficulty": "Hard",
    "tags": [
      "transactions"
    ]
  },
  {
    "id": 77,
    "question": "Two-phase locking (2PL)?",
    "answer": "Concurrency control: a transaction acquires locks in a growing phase and releases in a shrinking phase. Strict 2PL holds all locks till commit. Guarantees serializability.",
    "category": "Database Management",
    "difficulty": "Hard",
    "tags": [
      "transactions"
    ]
  },
  {
    "id": 78,
    "question": "Optimistic vs pessimistic concurrency?",
    "answer": "Pessimistic: lock first, work later (assumes conflicts). Optimistic: work then validate at commit (assumes no conflict). Optimistic is better when conflicts are rare.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "transactions"
    ]
  },
  {
    "id": 79,
    "question": "MVCC?",
    "answer": "Multi-Version Concurrency Control — keep multiple versions of data so readers don't block writers and vice versa. Used by Postgres, Oracle.",
    "category": "Database Management",
    "difficulty": "Hard",
    "tags": [
      "transactions"
    ]
  },
  {
    "id": 80,
    "question": "Sharding?",
    "answer": "Horizontal partitioning across multiple servers by a shard key. Scales writes/storage but complicates cross-shard queries.",
    "category": "Database Management",
    "difficulty": "Hard",
    "tags": [
      "scaling"
    ]
  },
  {
    "id": 81,
    "question": "Replication?",
    "answer": "Maintaining copies of data on multiple nodes. Master-slave, master-master, or quorum. Improves read scale & availability.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "scaling"
    ]
  },
  {
    "id": 82,
    "question": "CAP theorem?",
    "answer": "In a distributed system, you can have at most two of: Consistency, Availability, Partition tolerance. Networks partition, so practically choose CP or AP.",
    "category": "Database Management",
    "difficulty": "Hard",
    "tags": [
      "distributed"
    ]
  },
  {
    "id": 83,
    "question": "SQL vs NoSQL?",
    "answer": "SQL: relational, schema-on-write, strong consistency, joins. NoSQL: flexible schema, horizontal scale, eventual consistency, varied models (KV, doc, column, graph).",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "nosql"
    ]
  },
  {
    "id": 84,
    "question": "When to use NoSQL?",
    "answer": "Massive scale, semi/unstructured data, evolving schemas, high write throughput, geo-distribution, simple access patterns without complex joins.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "nosql"
    ]
  },
  {
    "id": 85,
    "question": "Aggregate functions?",
    "answer": "Functions that compute a single value over many rows: COUNT, SUM, AVG, MIN, MAX. Used with GROUP BY.",
    "category": "Database Management",
    "difficulty": "Easy",
    "tags": [
      "sql"
    ]
  },
  {
    "id": 86,
    "question": "EXPLAIN / query plan?",
    "answer": "DB command showing how the optimizer plans to execute a query — joins, indexes used, scan types — used for performance tuning.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "perf"
    ]
  },
  {
    "id": 87,
    "question": "N+1 query problem?",
    "answer": "Fetching a list (1 query) then issuing one query per item (N more) to load relations. Fix: eager-load via JOIN or batched IN.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "perf"
    ]
  },
  {
    "id": 88,
    "question": "Deadlock in DB?",
    "answer": "Two txns each hold a lock the other wants. DB detects and aborts one. Avoid by consistent lock ordering and short transactions.",
    "category": "Database Management",
    "difficulty": "Medium",
    "tags": [
      "transactions"
    ]
  },
  {
    "id": 89,
    "question": "OSI model layers?",
    "answer": "7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application — each abstracting away the layer below.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "osi"
    ]
  },
  {
    "id": 90,
    "question": "TCP/IP model layers?",
    "answer": "4 layers: Link, Internet, Transport, Application. Practical model that the Internet actually uses.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "tcpip"
    ]
  },
  {
    "id": 91,
    "question": "TCP vs UDP?",
    "answer": "TCP: connection-oriented, reliable, ordered, flow & congestion control, slower. UDP: connectionless, unreliable, low overhead, used for streaming/games/DNS.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "transport"
    ]
  },
  {
    "id": 92,
    "question": "3-way handshake?",
    "answer": "TCP connection setup: client SYN → server SYN-ACK → client ACK. Synchronizes sequence numbers in both directions.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "tcp"
    ]
  },
  {
    "id": 93,
    "question": "4-way handshake?",
    "answer": "TCP teardown: FIN, ACK, FIN, ACK. Each direction is closed independently because TCP is full-duplex.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "tcp"
    ]
  },
  {
    "id": 94,
    "question": "TCP congestion control?",
    "answer": "Algorithms (slow start, congestion avoidance, fast retransmit, fast recovery) that adjust the congestion window based on packet loss to avoid overwhelming the network.",
    "category": "Computer Networks",
    "difficulty": "Hard",
    "tags": [
      "tcp"
    ]
  },
  {
    "id": 95,
    "question": "TCP flow control?",
    "answer": "Receiver advertises a window size telling sender how much it can buffer. Prevents fast sender from overwhelming slow receiver.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "tcp"
    ]
  },
  {
    "id": 96,
    "question": "What is an IP address?",
    "answer": "A numeric identifier for a host on a network. IPv4 = 32 bits, IPv6 = 128 bits. Public vs private ranges defined by RFC1918.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "ip"
    ]
  },
  {
    "id": 97,
    "question": "IPv4 vs IPv6?",
    "answer": "IPv4 has 4.3 billion addresses; IPv6 has 3.4×10^38. IPv6 also simplifies header, removes NAT need, has built-in IPsec.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "ip"
    ]
  },
  {
    "id": 98,
    "question": "Subnetting?",
    "answer": "Dividing an IP network into smaller subnetworks via the subnet mask. Enables routing efficiency and address reuse.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "ip"
    ]
  },
  {
    "id": 99,
    "question": "CIDR?",
    "answer": "Classless Inter-Domain Routing — flexible prefix length notation like 10.0.0.0/16, replacing rigid Class A/B/C scheme.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "ip"
    ]
  },
  {
    "id": 100,
    "question": "DNS?",
    "answer": "Domain Name System — distributed hierarchy translating human names (example.com) to IP addresses. Uses UDP/53 mostly.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "dns"
    ]
  },
  {
    "id": 101,
    "question": "DNS resolution steps?",
    "answer": "Browser cache → OS cache → recursive resolver → root server → TLD server (.com) → authoritative server. Result cached at each step.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "dns"
    ]
  },
  {
    "id": 102,
    "question": "DNS record types?",
    "answer": "A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), TXT (arbitrary, used for SPF/DKIM), NS (nameserver), PTR (reverse).",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "dns"
    ]
  },
  {
    "id": 103,
    "question": "HTTP vs HTTPS?",
    "answer": "HTTPS is HTTP over TLS — encrypts traffic, authenticates the server via certificates, and ensures integrity. Default port 443 vs 80.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "http"
    ]
  },
  {
    "id": 104,
    "question": "HTTP methods?",
    "answer": "GET (read), POST (create/submit), PUT (replace), PATCH (partial update), DELETE, HEAD, OPTIONS.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "http"
    ]
  },
  {
    "id": 105,
    "question": "Idempotent methods?",
    "answer": "GET, PUT, DELETE, HEAD, OPTIONS — repeating them has the same effect as one call. POST and PATCH are generally not idempotent.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "http"
    ]
  },
  {
    "id": 106,
    "question": "Common HTTP status codes?",
    "answer": "1xx informational, 2xx success (200, 201, 204), 3xx redirect (301, 302, 304), 4xx client error (400, 401, 403, 404, 429), 5xx server error (500, 502, 503).",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "http"
    ]
  },
  {
    "id": 107,
    "question": "HTTP/1.1 vs HTTP/2 vs HTTP/3?",
    "answer": "1.1: text, sequential. 2: binary, multiplexed streams, header compression. 3: runs over QUIC/UDP, faster handshakes, no head-of-line blocking.",
    "category": "Computer Networks",
    "difficulty": "Hard",
    "tags": [
      "http"
    ]
  },
  {
    "id": 108,
    "question": "What is REST?",
    "answer": "Representational State Transfer — architectural style using HTTP verbs on resources identified by URLs, stateless, cacheable, with uniform interface.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "rest"
    ]
  },
  {
    "id": 109,
    "question": "REST vs GraphQL?",
    "answer": "REST: multiple endpoints, fixed responses, possible over/under-fetching. GraphQL: single endpoint, client specifies needed fields, single round-trip for complex data.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "rest"
    ]
  },
  {
    "id": 110,
    "question": "Cookies vs sessions vs tokens?",
    "answer": "Cookies: small data stored in browser, sent each request. Sessions: server-side state keyed by a cookie ID. Tokens (JWT): self-contained, stateless auth.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "web"
    ]
  },
  {
    "id": 111,
    "question": "What is CORS?",
    "answer": "Cross-Origin Resource Sharing — browser security feature requiring the server to opt-in (via Access-Control-Allow-Origin headers) to cross-origin requests.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "web"
    ]
  },
  {
    "id": 112,
    "question": "TLS handshake?",
    "answer": "Negotiates cipher, exchanges keys, validates the server cert, derives session keys. TLS 1.3 simplifies to 1 round-trip (or 0-RTT for resumption).",
    "category": "Computer Networks",
    "difficulty": "Hard",
    "tags": [
      "security"
    ]
  },
  {
    "id": 113,
    "question": "Symmetric vs asymmetric encryption?",
    "answer": "Symmetric: same key for encrypt/decrypt (AES) — fast. Asymmetric: key pair (RSA, ECC) — slow but solves key distribution. TLS combines both.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "security"
    ]
  },
  {
    "id": 114,
    "question": "What is a digital certificate?",
    "answer": "A document binding a public key to an identity, signed by a trusted CA. Browsers trust a root CA list to verify chains.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "security"
    ]
  },
  {
    "id": 115,
    "question": "MAC address?",
    "answer": "48-bit hardware identifier burned into a NIC. Used by Ethernet/WiFi at the data link layer (Layer 2).",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "link"
    ]
  },
  {
    "id": 116,
    "question": "ARP?",
    "answer": "Address Resolution Protocol — maps an IPv4 address to a MAC on a local network via broadcast.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "link"
    ]
  },
  {
    "id": 117,
    "question": "DHCP?",
    "answer": "Dynamic Host Configuration Protocol — leases IP addresses + subnet/gateway/DNS info to clients on a LAN. DORA flow: Discover, Offer, Request, Ack.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "link"
    ]
  },
  {
    "id": 118,
    "question": "NAT?",
    "answer": "Network Address Translation — rewrites private IPs to a shared public IP at the router, letting many devices share one IP. Conserves IPv4 space.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "ip"
    ]
  },
  {
    "id": 119,
    "question": "Switch vs router?",
    "answer": "Switch operates at Layer 2 (MAC) within a LAN. Router operates at Layer 3 (IP) between networks, making forwarding decisions on IP prefixes.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "devices"
    ]
  },
  {
    "id": 120,
    "question": "Hub vs switch?",
    "answer": "A hub broadcasts every packet to every port (half-duplex, lots of collisions). A switch learns MACs and forwards only to the destination port.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "devices"
    ]
  },
  {
    "id": 121,
    "question": "Public vs private IP?",
    "answer": "Private IPs (10/8, 172.16/12, 192.168/16) are non-routable on the Internet; public IPs are globally unique. NAT bridges the two.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "ip"
    ]
  },
  {
    "id": 122,
    "question": "What is a port?",
    "answer": "16-bit number identifying a specific service/connection endpoint on a host. Well-known ports 0-1023 (HTTP 80, SSH 22, HTTPS 443).",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "transport"
    ]
  },
  {
    "id": 123,
    "question": "Firewall?",
    "answer": "A device/software filtering traffic based on rules (IP, port, protocol, state). Can be stateless (packet filter) or stateful.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "security"
    ]
  },
  {
    "id": 124,
    "question": "VPN?",
    "answer": "Virtual Private Network — encrypted tunnel over a public network, giving the client an address in the VPN's network. Used for privacy and remote access.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "security"
    ]
  },
  {
    "id": 125,
    "question": "Load balancer?",
    "answer": "Distributes incoming traffic across multiple servers for scale and HA. L4 (TCP/UDP) or L7 (HTTP-aware). Algorithms: round robin, least connections, IP hash.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "scaling"
    ]
  },
  {
    "id": 126,
    "question": "CDN?",
    "answer": "Content Delivery Network — geographically distributed caches that serve static content from a location close to the user, reducing latency.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "scaling"
    ]
  },
  {
    "id": 127,
    "question": "WebSocket?",
    "answer": "Full-duplex protocol over a single long-lived TCP connection, upgraded from HTTP. Ideal for real-time chat/games/dashboards.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "web"
    ]
  },
  {
    "id": 128,
    "question": "Latency vs bandwidth?",
    "answer": "Latency = time per packet (ms). Bandwidth = bytes per second. You can have high bandwidth and high latency (satellite link).",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "perf"
    ]
  },
  {
    "id": 129,
    "question": "Packet switching vs circuit switching?",
    "answer": "Packet: data broken into packets, each routed independently (Internet). Circuit: dedicated path reserved for the call (old telephony). Packet is more efficient and resilient.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 130,
    "question": "MTU?",
    "answer": "Maximum Transmission Unit — largest packet size a link can carry without fragmentation. Ethernet default 1500 bytes.",
    "category": "Computer Networks",
    "difficulty": "Medium",
    "tags": [
      "link"
    ]
  },
  {
    "id": 131,
    "question": "Ping & traceroute?",
    "answer": "Ping uses ICMP echo to check reachability/latency. Traceroute uses incrementing TTLs to discover each hop on the path.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "tools"
    ]
  },
  {
    "id": 132,
    "question": "What is SSH?",
    "answer": "Secure Shell — encrypted protocol for remote login and command execution, typically on TCP/22. Uses public-key authentication.",
    "category": "Computer Networks",
    "difficulty": "Easy",
    "tags": [
      "security"
    ]
  },
  {
    "id": 133,
    "question": "What is OOP?",
    "answer": "Programming paradigm organizing code around objects — bundles of state (fields) and behavior (methods) — using encapsulation, inheritance, polymorphism, and abstraction.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 134,
    "question": "Four pillars of OOP?",
    "answer": "Encapsulation, Inheritance, Polymorphism, Abstraction.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 135,
    "question": "Encapsulation?",
    "answer": "Bundling data + methods that operate on it inside a class and restricting external access via visibility modifiers. Hides implementation details.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "pillars"
    ]
  },
  {
    "id": 136,
    "question": "Abstraction?",
    "answer": "Exposing only essential features while hiding complexity. Achieved via abstract classes/interfaces.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "pillars"
    ]
  },
  {
    "id": 137,
    "question": "Inheritance?",
    "answer": "A class derives state/behavior from a parent class, enabling code reuse and hierarchical modeling. Supports IS-A relationships.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "pillars"
    ]
  },
  {
    "id": 138,
    "question": "Polymorphism?",
    "answer": "Same interface, different behavior. Compile-time (overloading) and run-time (overriding via virtual dispatch).",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "pillars"
    ]
  },
  {
    "id": 139,
    "question": "Overloading vs overriding?",
    "answer": "Overloading: same method name, different signatures, resolved at compile time. Overriding: subclass redefines a parent method with the same signature, resolved at runtime.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "pillars"
    ]
  },
  {
    "id": 140,
    "question": "Abstract class vs interface?",
    "answer": "Abstract class: can have state and partial implementation; single inheritance. Interface: pure contract (originally), supports multiple inheritance of type.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "design"
    ]
  },
  {
    "id": 141,
    "question": "When to use interface vs abstract class?",
    "answer": "Interface when unrelated classes share a contract. Abstract class when related classes share state/implementation. Newer languages allow default methods, blurring lines.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "design"
    ]
  },
  {
    "id": 142,
    "question": "Composition vs inheritance?",
    "answer": "Composition: object holds another (HAS-A). Inheritance: extends another (IS-A). Prefer composition for flexibility; inheritance for true IS-A.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "design"
    ]
  },
  {
    "id": 143,
    "question": "What is a constructor?",
    "answer": "Special method called when an object is created to initialize fields. Can be overloaded; called automatically by `new`.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 144,
    "question": "Destructor / finalizer?",
    "answer": "Method called when an object is destroyed to release resources. Java/C# rely on GC + try-with-resources; C++ uses explicit destructors.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 145,
    "question": "Static vs instance members?",
    "answer": "Static: belong to the class, shared across all instances. Instance: per object. Static can't access instance members directly.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 146,
    "question": "this vs super?",
    "answer": "`this` refers to the current object; `super` refers to the parent class — used to call parent constructor or overridden methods.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 147,
    "question": "Method overloading rules?",
    "answer": "Same name, different parameter list (count, type, order). Return type alone is not enough to overload.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 148,
    "question": "Access modifiers?",
    "answer": "public (anywhere), protected (class + subclasses + package in Java), default/package-private (same package), private (same class).",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 149,
    "question": "Why is multiple inheritance avoided?",
    "answer": "Causes the diamond problem — ambiguity when two parents define the same member. Java/C# allow only multiple interface inheritance; C++ allows class MI with `virtual` bases.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "design"
    ]
  },
  {
    "id": 150,
    "question": "What are design patterns?",
    "answer": "Reusable solutions to common design problems. Categorized as Creational, Structural, Behavioral (GoF).",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 151,
    "question": "Singleton pattern?",
    "answer": "Ensures a class has only one instance and provides global access. Care needed for thread safety; often considered an anti-pattern when overused.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 152,
    "question": "Factory pattern?",
    "answer": "Defines an interface for creating objects but lets subclasses (or a factory method) decide which class to instantiate.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 153,
    "question": "Abstract factory?",
    "answer": "Provides an interface for creating families of related objects without specifying concrete classes.",
    "category": "Object-Oriented Programming",
    "difficulty": "Hard",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 154,
    "question": "Builder pattern?",
    "answer": "Constructs complex objects step by step, separating construction from representation. Useful when objects have many optional parameters.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 155,
    "question": "Prototype pattern?",
    "answer": "Create new objects by cloning an existing prototype rather than instantiating from scratch.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 156,
    "question": "Adapter pattern?",
    "answer": "Wraps an incompatible interface so it can be used where another interface is expected.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 157,
    "question": "Decorator pattern?",
    "answer": "Adds responsibilities to an object dynamically by wrapping it in another object with the same interface.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 158,
    "question": "Observer pattern?",
    "answer": "Subject maintains a list of observers and notifies them on state changes. Foundation of event/pub-sub systems.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 159,
    "question": "Strategy pattern?",
    "answer": "Encapsulates interchangeable algorithms behind a common interface, allowing the algorithm to vary independently of clients.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 160,
    "question": "Facade pattern?",
    "answer": "Provides a simplified high-level interface to a complex subsystem.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 161,
    "question": "MVC pattern?",
    "answer": "Model (data + rules), View (UI), Controller (handles input, updates model). Separates concerns; basis of many web frameworks.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "patterns"
    ]
  },
  {
    "id": 162,
    "question": "SOLID principles?",
    "answer": "Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — five design guidelines for maintainable OOP.",
    "category": "Object-Oriented Programming",
    "difficulty": "Hard",
    "tags": [
      "solid"
    ]
  },
  {
    "id": 163,
    "question": "Single Responsibility Principle?",
    "answer": "A class should have one and only one reason to change — one well-defined responsibility.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "solid"
    ]
  },
  {
    "id": 164,
    "question": "Open/Closed Principle?",
    "answer": "Software entities should be open for extension but closed for modification — extend via inheritance/composition instead of editing existing code.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "solid"
    ]
  },
  {
    "id": 165,
    "question": "Liskov Substitution Principle?",
    "answer": "Subtypes must be substitutable for their base types without altering correctness.",
    "category": "Object-Oriented Programming",
    "difficulty": "Hard",
    "tags": [
      "solid"
    ]
  },
  {
    "id": 166,
    "question": "Interface Segregation?",
    "answer": "Many small client-specific interfaces are better than one fat general-purpose interface.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "solid"
    ]
  },
  {
    "id": 167,
    "question": "Dependency Inversion?",
    "answer": "Depend on abstractions, not concretions. High-level modules and low-level modules should both depend on interfaces.",
    "category": "Object-Oriented Programming",
    "difficulty": "Hard",
    "tags": [
      "solid"
    ]
  },
  {
    "id": 168,
    "question": "DRY?",
    "answer": "Don't Repeat Yourself — every piece of knowledge should have a single, unambiguous representation.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "principles"
    ]
  },
  {
    "id": 169,
    "question": "KISS?",
    "answer": "Keep It Simple, Stupid — favor simplicity; avoid unnecessary complexity.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "principles"
    ]
  },
  {
    "id": 170,
    "question": "YAGNI?",
    "answer": "You Aren't Gonna Need It — don't add features until they're actually required.",
    "category": "Object-Oriented Programming",
    "difficulty": "Easy",
    "tags": [
      "principles"
    ]
  },
  {
    "id": 171,
    "question": "What is coupling?",
    "answer": "Degree of interdependence between modules. Low coupling = easier to change and test.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "design"
    ]
  },
  {
    "id": 172,
    "question": "What is cohesion?",
    "answer": "How closely the responsibilities of a single module are related. High cohesion = focused, maintainable modules.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "design"
    ]
  },
  {
    "id": 173,
    "question": "Pass by value vs reference?",
    "answer": "Value: a copy is passed; changes don't affect caller. Reference: same object/memory; changes are visible. Java passes references by value.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 174,
    "question": "Shallow vs deep copy?",
    "answer": "Shallow: copies the object but shared references to nested objects. Deep: recursively copies all nested objects.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 175,
    "question": "Garbage collection?",
    "answer": "Automatic memory reclamation of objects no longer reachable. Algorithms: mark-and-sweep, generational, reference counting.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "runtime"
    ]
  },
  {
    "id": 176,
    "question": "Exception vs error?",
    "answer": "Exception: recoverable abnormal condition (file not found). Error: serious unrecoverable issue (out of memory). Both are throwable in Java.",
    "category": "Object-Oriented Programming",
    "difficulty": "Medium",
    "tags": [
      "runtime"
    ]
  },
  {
    "id": 177,
    "question": "What is system design?",
    "answer": "Process of defining a system's architecture, components, data flow, and interfaces to satisfy functional and non-functional requirements.",
    "category": "System Design Basics",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 178,
    "question": "Functional vs non-functional requirements?",
    "answer": "Functional: what the system does (features). Non-functional: qualities like latency, throughput, availability, scalability, security.",
    "category": "System Design Basics",
    "difficulty": "Easy",
    "tags": [
      "basics"
    ]
  },
  {
    "id": 179,
    "question": "Scalability: vertical vs horizontal?",
    "answer": "Vertical: bigger machine (CPU/RAM). Horizontal: more machines. Horizontal is generally preferred for HA and elastic scale.",
    "category": "System Design Basics",
    "difficulty": "Easy",
    "tags": [
      "scale"
    ]
  },
  {
    "id": 180,
    "question": "What is high availability (HA)?",
    "answer": "System remains operational despite failures, usually measured in 9s (99.9%, 99.99%). Achieved via redundancy, failover, load balancing.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "ha"
    ]
  },
  {
    "id": 181,
    "question": "Cache: client, CDN, server, DB?",
    "answer": "Caches sit at multiple layers to reduce latency: browser/client, CDN (edge), reverse proxy, application memory, distributed (Redis), and DB query cache.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "cache"
    ]
  },
  {
    "id": 182,
    "question": "Cache eviction policies?",
    "answer": "LRU (least recently used), LFU (least frequently used), FIFO, TTL-based, ARC. LRU is most common.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "cache"
    ]
  },
  {
    "id": 183,
    "question": "Cache invalidation strategies?",
    "answer": "Write-through (write to cache + DB), write-back (write to cache, flush later), write-around (skip cache on write), TTL expiry, explicit invalidation.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "cache"
    ]
  },
  {
    "id": 184,
    "question": "Cache stampede & solutions?",
    "answer": "Many requests miss a hot key simultaneously, hammering the DB. Mitigate with request coalescing, locking, probabilistic early expiration, or stale-while-revalidate.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "cache"
    ]
  },
  {
    "id": 185,
    "question": "What is a message queue?",
    "answer": "Async communication layer (Kafka, RabbitMQ, SQS) decoupling producers and consumers, smoothing traffic spikes and improving reliability.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "queue"
    ]
  },
  {
    "id": 186,
    "question": "At-least-once vs at-most-once vs exactly-once delivery?",
    "answer": "At-least-once may duplicate (need idempotency). At-most-once may lose. Exactly-once requires extra coordination; in practice approximated.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "queue"
    ]
  },
  {
    "id": 187,
    "question": "Idempotency?",
    "answer": "Operation produces the same result no matter how many times it runs. Critical in distributed systems with retries.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "principles"
    ]
  },
  {
    "id": 188,
    "question": "Database sharding strategies?",
    "answer": "Hash-based, range-based, geo-based, directory-based. Trade-offs in hot spots, range queries, and rebalancing cost.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "scale"
    ]
  },
  {
    "id": 189,
    "question": "Read replicas?",
    "answer": "Async copies of the master DB used for read scaling. Trade-off: eventual consistency / replication lag.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "scale"
    ]
  },
  {
    "id": 190,
    "question": "Master-master replication?",
    "answer": "Multiple writable masters syncing both ways. Higher write availability but risks conflicts requiring resolution.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "scale"
    ]
  },
  {
    "id": 191,
    "question": "Consistent hashing?",
    "answer": "Hash both keys and nodes onto a ring; each key is assigned to the next node clockwise. Adding/removing a node only remaps a fraction of keys.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "scale"
    ]
  },
  {
    "id": 192,
    "question": "Bloom filter?",
    "answer": "Space-efficient probabilistic structure that tests set membership: no false negatives, possible false positives. Used to skip expensive lookups.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "ds"
    ]
  },
  {
    "id": 193,
    "question": "Rate limiting algorithms?",
    "answer": "Token bucket, leaky bucket, fixed window, sliding window log/counter. Token bucket is popular for allowing bursts.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "api"
    ]
  },
  {
    "id": 194,
    "question": "What is microservices?",
    "answer": "Architectural style: small, independently deployable services around business capabilities, communicating over the network. Trade-off: ops complexity.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "arch"
    ]
  },
  {
    "id": 195,
    "question": "Monolith vs microservices?",
    "answer": "Monolith: single deployable, simpler ops, tight coupling. Microservices: independent scaling/deploys, but distributed-systems complexity.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "arch"
    ]
  },
  {
    "id": 196,
    "question": "What is eventual consistency?",
    "answer": "Given enough time without new updates, all replicas converge to the same value. Common in AP systems.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "distributed"
    ]
  },
  {
    "id": 197,
    "question": "Strong consistency?",
    "answer": "Every read sees the latest committed write. Requires coordination, lower availability under partitions.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "distributed"
    ]
  },
  {
    "id": 198,
    "question": "Reverse proxy?",
    "answer": "Server sitting in front of backends, forwarding client requests. Provides TLS termination, load balancing, caching, security.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "arch"
    ]
  },
  {
    "id": 199,
    "question": "API Gateway?",
    "answer": "Single entry point for clients to a microservices backend; handles auth, rate limiting, routing, aggregation.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "arch"
    ]
  },
  {
    "id": 200,
    "question": "Service discovery?",
    "answer": "Mechanism by which services find each other's network locations in a dynamic environment (Consul, etcd, Kubernetes DNS).",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "arch"
    ]
  },
  {
    "id": 201,
    "question": "Circuit breaker?",
    "answer": "Wraps a remote call and opens (fails fast) after consecutive failures, giving the downstream service time to recover and protecting the caller.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "reliability"
    ]
  },
  {
    "id": 202,
    "question": "Backpressure?",
    "answer": "Mechanism letting downstream components signal upstream to slow down when overwhelmed, preventing cascading failures.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "reliability"
    ]
  },
  {
    "id": 203,
    "question": "What is sharding key choice?",
    "answer": "A poor shard key creates hot spots or cross-shard joins. Good keys are high-cardinality, uniformly distributed, and align with query patterns.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "scale"
    ]
  },
  {
    "id": 204,
    "question": "URL shortener high-level?",
    "answer": "Hash/encode long URL into a short key, store mapping in DB + cache, redirect on lookup. Need collision handling, analytics, rate limiting.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "design"
    ]
  },
  {
    "id": 205,
    "question": "Newsfeed design?",
    "answer": "Fan-out on write (push) for low-follower users vs fan-out on read (pull) for celebrities. Hybrid is common. Use a ranked timeline cache.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "design"
    ]
  },
  {
    "id": 206,
    "question": "Notification system design?",
    "answer": "Producer service → message queue → fan-out workers → channel-specific senders (push/email/SMS) with retries, idempotency, and user preferences.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "design"
    ]
  },
  {
    "id": 207,
    "question": "Chat system design?",
    "answer": "WebSocket gateway, message broker, per-user mailbox in DB, presence service, push notifications for offline users.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "design"
    ]
  },
  {
    "id": 208,
    "question": "Rate limiter design?",
    "answer": "Use token bucket per user/IP in Redis; key TTL = window; reject when bucket empty; consider distributed counters with sliding windows for accuracy.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "design"
    ]
  },
  {
    "id": 209,
    "question": "Search autocomplete design?",
    "answer": "Use a trie or n-gram index in memory; prefix queries return ranked suggestions; update via background jobs from query logs.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "design"
    ]
  },
  {
    "id": 210,
    "question": "Distributed ID generation?",
    "answer": "Snowflake-style: combine timestamp + machine ID + sequence into a 64-bit ID, sortable and collision-free.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "design"
    ]
  },
  {
    "id": 211,
    "question": "Two-phase commit?",
    "answer": "Distributed atomic commit: coordinator asks all participants to prepare, then commits if all vote yes. Blocking if coordinator fails.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "distributed"
    ]
  },
  {
    "id": 212,
    "question": "Saga pattern?",
    "answer": "Long-lived distributed transaction split into local transactions with compensating actions on failure. Alternative to 2PC.",
    "category": "System Design Basics",
    "difficulty": "Hard",
    "tags": [
      "distributed"
    ]
  },
  {
    "id": 213,
    "question": "What is CDN edge caching?",
    "answer": "Static assets cached at PoPs near users; cache key usually includes path + query + a few headers. Invalidate via purge or versioned URLs.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "cache"
    ]
  },
  {
    "id": 214,
    "question": "Stateless vs stateful services?",
    "answer": "Stateless: no per-request server memory; easy to scale and load balance. Stateful: holds session info; harder to scale and recover.",
    "category": "System Design Basics",
    "difficulty": "Easy",
    "tags": [
      "arch"
    ]
  },
  {
    "id": 215,
    "question": "Throughput vs latency?",
    "answer": "Throughput: requests/sec the system handles. Latency: time per request. Improving one often hurts the other; tune for the workload.",
    "category": "System Design Basics",
    "difficulty": "Easy",
    "tags": [
      "perf"
    ]
  },
  {
    "id": 216,
    "question": "Availability vs reliability?",
    "answer": "Availability: % of time the system is up. Reliability: probability it operates correctly over a period. A system can be reliable but rarely available, or vice versa.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "ha"
    ]
  },
  {
    "id": 217,
    "question": "Failover vs failback?",
    "answer": "Failover: switch to a standby on failure. Failback: return to the primary once recovered.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "ha"
    ]
  },
  {
    "id": 218,
    "question": "Hot vs cold standby?",
    "answer": "Hot: standby continuously synced, takes over instantly. Cold: spun up on demand — cheaper but slower recovery (higher RTO).",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "ha"
    ]
  },
  {
    "id": 219,
    "question": "RTO vs RPO?",
    "answer": "RTO (Recovery Time Objective): how fast you must restore service. RPO (Recovery Point Objective): how much data loss is acceptable.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "ha"
    ]
  },
  {
    "id": 220,
    "question": "Why use Kafka?",
    "answer": "Durable, partitioned, append-only log enabling high-throughput pub-sub, event sourcing, stream processing, and decoupled microservices.",
    "category": "System Design Basics",
    "difficulty": "Medium",
    "tags": [
      "queue"
    ]
  },
  {
    "id": 221,
    "question": "SDLC phases?",
    "answer": "Requirements → Design → Implementation → Testing → Deployment → Maintenance.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "sdlc"
    ]
  },
  {
    "id": 222,
    "question": "Waterfall vs Agile?",
    "answer": "Waterfall: linear, heavy upfront planning, late feedback. Agile: iterative sprints, continuous feedback, embraces change.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "sdlc"
    ]
  },
  {
    "id": 223,
    "question": "What is Scrum?",
    "answer": "Agile framework with fixed-length sprints, roles (PO, SM, team), and ceremonies (planning, daily stand-up, review, retro).",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "sdlc"
    ]
  },
  {
    "id": 224,
    "question": "What is Kanban?",
    "answer": "Visualize work on a board with WIP limits; continuous flow rather than fixed sprints.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "sdlc"
    ]
  },
  {
    "id": 225,
    "question": "Unit vs integration vs e2e tests?",
    "answer": "Unit: a single function/class in isolation. Integration: multiple modules together. E2E: full system through its UI/API.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "testing"
    ]
  },
  {
    "id": 226,
    "question": "Test pyramid?",
    "answer": "Many fast unit tests, fewer integration tests, very few slow E2E tests. Inverted pyramid (mostly E2E) is an anti-pattern.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "testing"
    ]
  },
  {
    "id": 227,
    "question": "TDD?",
    "answer": "Test-Driven Development: write a failing test, write minimal code to pass, refactor. Red-Green-Refactor.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "testing"
    ]
  },
  {
    "id": 228,
    "question": "BDD?",
    "answer": "Behavior-Driven Development: tests written in Given/When/Then natural language scenarios collaborating with non-engineers.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "testing"
    ]
  },
  {
    "id": 229,
    "question": "Mocking vs stubbing?",
    "answer": "Stub: returns canned data. Mock: also verifies interactions (which methods called, with what args).",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "testing"
    ]
  },
  {
    "id": 230,
    "question": "What is CI/CD?",
    "answer": "Continuous Integration: merge & test small changes often. Continuous Delivery/Deployment: automatic deploys to staging/prod after passing pipelines.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "devops"
    ]
  },
  {
    "id": 231,
    "question": "Git: merge vs rebase?",
    "answer": "Merge preserves branch history with a merge commit. Rebase replays your commits on top of the target, producing linear history but rewriting commits.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "git"
    ]
  },
  {
    "id": 232,
    "question": "Git: fetch vs pull?",
    "answer": "Fetch downloads remote changes without modifying your working branch. Pull = fetch + merge (or rebase).",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "git"
    ]
  },
  {
    "id": 233,
    "question": "Git: HEAD?",
    "answer": "Pointer to the current commit (usually tip of the current branch). Used as a reference for many commands.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "git"
    ]
  },
  {
    "id": 234,
    "question": "Git: cherry-pick?",
    "answer": "Apply a specific commit from another branch onto the current branch.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "git"
    ]
  },
  {
    "id": 235,
    "question": "Git: stash?",
    "answer": "Temporarily save uncommitted changes so you can switch branches, then reapply with `stash pop`.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "git"
    ]
  },
  {
    "id": 236,
    "question": "What is Docker?",
    "answer": "Platform for packaging apps + dependencies into containers that run consistently across environments. Lighter than VMs.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "devops"
    ]
  },
  {
    "id": 237,
    "question": "Container vs VM?",
    "answer": "Containers share the host kernel, start in ms, use less RAM. VMs include a full guest OS — heavier but stronger isolation.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "devops"
    ]
  },
  {
    "id": 238,
    "question": "Dockerfile?",
    "answer": "Script of instructions (FROM, RUN, COPY, CMD) describing how to build a container image. Each instruction creates a layer.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "devops"
    ]
  },
  {
    "id": 239,
    "question": "What is Kubernetes?",
    "answer": "Container orchestration platform that schedules, scales, and heals containerized workloads across a cluster. Core objects: Pod, Service, Deployment.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "devops"
    ]
  },
  {
    "id": 240,
    "question": "Pod in Kubernetes?",
    "answer": "Smallest deployable unit — one or more tightly-coupled containers sharing network and storage.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "devops"
    ]
  },
  {
    "id": 241,
    "question": "Big-O notation?",
    "answer": "Asymptotic upper bound on running time as input grows. Common: O(1), O(log n), O(n), O(n log n), O(n²), O(2^n).",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "algo"
    ]
  },
  {
    "id": 242,
    "question": "Time vs space complexity?",
    "answer": "Time: how many operations vs input size. Space: how much extra memory. Both matter; sometimes traded against each other.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "algo"
    ]
  },
  {
    "id": 243,
    "question": "Stack vs queue?",
    "answer": "Stack: LIFO (push/pop). Queue: FIFO (enqueue/dequeue). Implemented via arrays or linked lists.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "ds"
    ]
  },
  {
    "id": 244,
    "question": "Array vs linked list?",
    "answer": "Array: contiguous memory, O(1) index, costly inserts. Linked list: O(1) inserts given the node, O(n) lookup, extra pointer overhead.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "ds"
    ]
  },
  {
    "id": 245,
    "question": "Hash table average vs worst case?",
    "answer": "Average O(1) get/set; worst case O(n) when many collisions hit the same bucket. Good hash function + load factor keeps it near average.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "ds"
    ]
  },
  {
    "id": 246,
    "question": "BFS vs DFS?",
    "answer": "BFS uses a queue, explores level by level — shortest path in unweighted graphs. DFS uses a stack/recursion — useful for topological sort, cycle detection.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "algo"
    ]
  },
  {
    "id": 247,
    "question": "Dijkstra vs Bellman-Ford?",
    "answer": "Dijkstra: shortest path with non-negative weights, O((V+E) log V). Bellman-Ford: handles negative weights, detects negative cycles, O(VE).",
    "category": "Software Engineering & Misc",
    "difficulty": "Hard",
    "tags": [
      "algo"
    ]
  },
  {
    "id": 248,
    "question": "Dynamic programming?",
    "answer": "Solving problems by combining solutions to overlapping subproblems with optimal substructure. Memoization (top-down) or tabulation (bottom-up).",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "algo"
    ]
  },
  {
    "id": 249,
    "question": "Greedy algorithms?",
    "answer": "Make locally optimal choice at each step hoping for a global optimum. Works only when greedy choice property + optimal substructure hold (e.g., Huffman, Kruskal).",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "algo"
    ]
  },
  {
    "id": 250,
    "question": "Recursion vs iteration?",
    "answer": "Recursion: function calls itself; clean for tree/graph problems but stack overhead. Iteration: loops; usually faster, no stack risk.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "algo"
    ]
  },
  {
    "id": 251,
    "question": "What is JSON?",
    "answer": "JavaScript Object Notation — lightweight text format for data exchange using key-value pairs and arrays.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "web"
    ]
  },
  {
    "id": 252,
    "question": "What is XML?",
    "answer": "Extensible Markup Language — hierarchical text format with tags. More verbose than JSON; still common in SOAP/configuration.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "web"
    ]
  },
  {
    "id": 253,
    "question": "Compiler vs interpreter?",
    "answer": "Compiler translates the entire program to machine code ahead of time. Interpreter executes statements one at a time; usually slower but more flexible.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "lang"
    ]
  },
  {
    "id": 254,
    "question": "JIT compilation?",
    "answer": "Just-In-Time — hot code paths compiled to native at runtime, combining interpreter flexibility with compiled speed. Used by JVM, V8.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "lang"
    ]
  },
  {
    "id": 255,
    "question": "Static vs dynamic typing?",
    "answer": "Static: types checked at compile time (Java, TS). Dynamic: types checked at runtime (Python, JS). Static catches errors earlier; dynamic is more flexible.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "lang"
    ]
  },
  {
    "id": 256,
    "question": "Strong vs weak typing?",
    "answer": "Strong: types are strict, no implicit weird coercion (Python). Weak: implicit conversions abound (JS).",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "lang"
    ]
  },
  {
    "id": 257,
    "question": "Big-endian vs little-endian?",
    "answer": "How multi-byte values are stored. Big-endian: most-significant byte first. Little-endian: least-significant first (x86).",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "arch"
    ]
  },
  {
    "id": 258,
    "question": "Stack vs heap memory?",
    "answer": "Stack: fast, LIFO, function frames & locals, fixed size per thread. Heap: dynamic allocation, slower, manually or GC-managed.",
    "category": "Software Engineering & Misc",
    "difficulty": "Easy",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 259,
    "question": "Memory leak?",
    "answer": "Allocated memory never freed even though no longer needed. In GC languages: caused by lingering references (caches, listeners).",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": 260,
    "question": "What is REST idempotency in design?",
    "answer": "Designing APIs so retries are safe — usually by giving the client a request ID the server checks before re-applying side effects.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "api"
    ]
  },
  {
    "id": 261,
    "question": "What is OAuth?",
    "answer": "Open standard for delegated authorization — apps obtain a token granting limited access to a resource on behalf of a user without seeing the password.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "security"
    ]
  },
  {
    "id": 262,
    "question": "JWT?",
    "answer": "JSON Web Token — signed (sometimes encrypted) token of the form header.payload.signature. Self-contained, stateless authentication.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "security"
    ]
  },
  {
    "id": 263,
    "question": "XSS?",
    "answer": "Cross-Site Scripting — attacker injects scripts that run in another user's browser. Mitigate by output escaping, CSP, HttpOnly cookies.",
    "category": "Software Engineering & Misc",
    "difficulty": "Hard",
    "tags": [
      "security"
    ]
  },
  {
    "id": 264,
    "question": "CSRF?",
    "answer": "Cross-Site Request Forgery — tricks an authenticated browser into making unwanted requests. Mitigate with anti-CSRF tokens, SameSite cookies.",
    "category": "Software Engineering & Misc",
    "difficulty": "Hard",
    "tags": [
      "security"
    ]
  },
  {
    "id": 265,
    "question": "SQL injection?",
    "answer": "Attacker injects SQL through unsanitized input. Mitigate by using parameterized queries / prepared statements — never string concatenation.",
    "category": "Software Engineering & Misc",
    "difficulty": "Medium",
    "tags": [
      "security"
    ]
  }
];
