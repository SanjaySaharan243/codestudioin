import type { CourseModule } from "./courseModuleTypes";

export const osFreeModules: CourseModule[] = [
  {
    id: "os-free-m1",
    number: 1,
    title: "Module 1 – Operating System Fundamentals · Processes",
    emoji: "📘",
    summary: "Covers Operating System Fundamentals, Processes.",
    content: `## Module 1 – Operating System Fundamentals

### Operating System Fundamentals

- An Operating System (OS) is system software that manages hardware resources and provides services to application programs.
- The OS acts as an intermediary between the user/application software and computer hardware.
- Major functions of an OS include:
- Process management.
- Memory management.
- File management.
- Device management.
- Security and protection.
- Resource allocation.
- User-interface management.
- Kernel is the core component of an operating system.
- The kernel directly interacts with hardware and performs critical operations such as:
- CPU scheduling.
- Memory management.
- Device management.
- File-system management.
- Inter-process communication.
- A shell is a command interpreter that accepts user commands and passes them to the OS.
- The kernel runs in kernel mode, while normal applications generally run in user mode.
- User mode restricts applications from directly executing privileged instructions.
- Kernel mode provides complete access to system hardware and memory.
- The mode bit indicates whether the CPU is executing in user mode or kernel mode.
- A mode bit of 0 commonly represents kernel mode, while 1 commonly represents user mode, although the exact convention depends on the architecture.
- A privileged instruction can be executed only in kernel mode.
- Examples of privileged operations include:
- Direct I/O control.
- Changing the mode bit.
- Updating page tables.
- Disabling interrupts.
- Accessing hardware registers.
- A system call is the programming interface through which a user program requests a service from the OS kernel.
- System calls cause a controlled transition from user mode to kernel mode.
- After the requested service is completed, control returns to user mode.
- System calls are commonly grouped into:
- Process control.
- File management.
- Device management.
- Information maintenance.
- Communication.
- Memory management.
- fork() creates a new process by duplicating the calling process.
- The process that calls fork() is called the parent process.
- The process created by fork() is called the child process.
- exec() replaces the current process image with a new program.
- wait() makes a parent process wait for the completion of a child process.
- open() opens a file or device and returns a file descriptor.
- read() reads data from a file descriptor.
- write() writes data to a file descriptor.
- close() closes a file descriptor.
- getpid() returns the process ID of the calling process.
- pipe() creates a communication channel, usually between related processes.
- socket() creates a communication endpoint for network communication.
- mmap() maps a file or device into a process’s virtual memory.
- munmap() removes a memory mapping.
- A monolithic kernel places most OS services inside a single large kernel address space.
- Monolithic kernels generally provide high performance but have less modularity.
- A microkernel keeps only essential services in the kernel and moves other services into user space.
- Microkernels improve modularity and fault isolation but may incur IPC overhead.
- A hybrid kernel combines features of monolithic and microkernel architectures.
- An exokernel exposes low-level hardware resources to applications and gives applications more control.
- A real-time kernel is designed to provide predictable responses within specified timing limits.
- A hypervisor manages virtual machines and allows multiple operating systems to run on one physical machine.
- A batch operating system processes jobs in groups without continuous user interaction.
- A multiprogramming OS keeps multiple programs in memory and switches the CPU when one program waits for I/O.
- The main goal of multiprogramming is to increase CPU utilization.
- A multitasking OS allows multiple tasks to appear to execute concurrently.
- A time-sharing OS gives each process or user a small time slice called a quantum.
- A real-time operating system is used when timing constraints are important.
- A distributed OS manages multiple connected computers as if they form one system.
- A network operating system provides services such as file sharing, printer sharing, and network communication.
- An embedded OS is designed for specialized devices with limited resources.
- A single-user OS is designed for one user at a time.
- A multi-user OS allows multiple users to access system resources concurrently.

### Processes

- A process is a program in execution.
- A program is passive, while a process is active.
- A process normally contains:
- Program code.
- Data.
- Stack.
- Heap.
- CPU registers.
- Program counter.
- The Process Control Block (PCB) stores information about a process.
- A PCB may contain:
- Process ID.
- Process state.
- Program counter.
- CPU registers.
- CPU-scheduling information.
- Memory-management information.
- I/O status information.
- Accounting information.
- A Process ID (PID) uniquely identifies a process.
- A foreground process directly interacts with the user.
- A background process runs without requiring immediate user interaction.
- A parent process creates one or more child processes.
- A child process is created by another process.
- A daemon process is a continuously running background service.
- An orphan process is a child whose parent process has terminated.
- An orphan process is generally adopted by a system or init process.
- A zombie process has completed execution but still has an entry in the process table.
- A zombie remains until its parent collects its termination status using an operation such as wait().
- A user-level process runs with restricted privileges in user space.
- A system-level process performs privileged operating-system functions.
- A preemptive process can be interrupted by the OS scheduler.
- A cooperative process voluntarily gives up the CPU.
- A process generally moves through these states:
- New.
- Ready.
- Running.
- Waiting or blocked.
- Terminated.
- In the new state, the process is being created.
- In the ready state, the process is waiting for CPU allocation.
- In the running state, the process is currently executing on the CPU.
- In the waiting state, the process is waiting for an event such as I/O completion.
- In the terminated state, the process has finished execution.
- The ready queue contains processes waiting for CPU time.
- The waiting queue contains processes waiting for a particular event or resource.
- A context switch occurs when the CPU changes from one process or thread to another.
- During a context switch, the OS saves the state of the current process and loads the state of another.
- Context switching is overhead because the CPU performs no useful application work during the switch.
- A dispatcher gives control of the CPU to the process selected by the scheduler.
- Dispatch latency is the time required by the dispatcher to stop one process and start another.
- A process switch may occur because:
- The process requests I/O.
- Its time quantum expires.
- A higher-priority process becomes ready.
- The process terminates.
- An interrupt occurs.`,
    quiz: [
      {
            "q": "What is the primary purpose of an operating system?",
            "options": [
                  "To manage hardware resources and provide services to application programs",
                  "It requires knowledge of future memory references",
                  "RAID 6",
                  "An interface used by a user program to request a service from the OS kernel"
            ],
            "answer": 0,
            "explanation": "Correct answer: To manage hardware resources and provide services to application programs."
      },
      {
            "q": "Which component of the OS directly interacts with hardware?",
            "options": [
                  "Indefinite postponement of a process because other processes continually receive service",
                  "Kernel",
                  "Offset",
                  "FIFO"
            ],
            "answer": 1,
            "explanation": "Correct answer: Kernel."
      },
      {
            "q": "Which mode has unrestricted access to hardware?",
            "options": [
                  "SSTF",
                  "Kernel mode",
                  "Producer-consumer problem",
                  "Program counter, registers, and stack"
            ],
            "answer": 1,
            "explanation": "Correct answer: Kernel mode."
      },
      {
            "q": "What is a system call?",
            "options": [
                  "A terminated process that still has an entry in the process table",
                  "An interface used by a user program to request a service from the OS kernel",
                  "Hold and wait",
                  "10 bits"
            ],
            "answer": 1,
            "explanation": "Correct answer: An interface used by a user program to request a service from the OS kernel."
      },
      {
            "q": "Which system call creates a new process in Unix-like systems?",
            "options": [
                  "Continuously checking a condition while consuming CPU time",
                  "fork()",
                  "To cache recent page-table mappings and speed up address translation",
                  "A child process whose parent has terminated"
            ],
            "answer": 1,
            "explanation": "Correct answer: fork()."
      }
],
    drill: [
      "Revise: Operating System Fundamentals",
      "Revise: Processes",
      "Answer from memory: What is the primary purpose of an operating system?",
      "Answer from memory: Which component of the OS directly interacts with hardware?",
      "Answer from memory: Which mode has unrestricted access to hardware?"
],
  },
  {
    id: "os-free-m2",
    number: 2,
    title: "Module 2 – CPU Scheduling · Threads",
    emoji: "⚡",
    summary: "Covers CPU Scheduling, Threads.",
    content: `## Module 2 – CPU Scheduling

### CPU Scheduling

- CPU scheduling selects a process from the ready queue for execution.
- The short-term scheduler selects the next process to run.
- The short-term scheduler is invoked very frequently.
- The long-term scheduler selects processes to be admitted into the system.
- The medium-term scheduler may temporarily remove processes from memory and later bring them back.
- Preemptive scheduling allows the OS to interrupt a running process.
- Non-preemptive scheduling allows a process to retain the CPU until it terminates or voluntarily waits.
- Important scheduling criteria include:
- CPU utilization.
- Throughput.
- Turnaround time.
- Waiting time.
- Response time.
- Fairness.
- CPU utilization is the percentage of time the CPU is busy.
- Throughput is the number of processes completed per unit of time.
- Turnaround time is:
Turnaround Time=Completion Time−Arrival Time{Turnaround Time} = {Completion Time} - {Arrival Time}Turnaround Time=Completion Time−Arrival Time
- Waiting time is the total time a process spends waiting in the ready queue.
- Response time is the time from submission until the process first receives CPU service.
- First-Come, First-Served (FCFS) schedules processes in arrival order.
- FCFS is simple and generally non-preemptive.
- A major disadvantage of FCFS is the convoy effect.
- The convoy effect occurs when a long process delays many short processes.
- Shortest Job First (SJF) selects the process with the smallest CPU burst.
- SJF gives the minimum possible average waiting time when burst times are known accurately.
- SJF is usually difficult to implement because the next CPU burst must be predicted.
- Shortest Remaining Time First (SRTF) is the preemptive version of SJF.
- In SRTF, a newly arrived process can preempt the currently running process if it has a shorter remaining burst.
- Priority scheduling selects the process with the highest priority.
- Priority scheduling may be preemptive or non-preemptive.
- A common problem with priority scheduling is starvation.
- Starvation occurs when a process waits indefinitely because other processes continually receive preference.
- Aging gradually increases the priority of a waiting process to prevent starvation.
- Round Robin (RR) gives each process a fixed time quantum.
- When a time quantum expires, the running process is moved to the back of the ready queue.
- Round Robin is preemptive.
- A very large time quantum makes Round Robin behave similarly to FCFS.
- A very small time quantum causes many context switches.
- The time quantum should be large enough to reduce excessive context-switch overhead.
- Multilevel Queue Scheduling divides processes into separate queues.
- Each queue may use a different scheduling algorithm.
- Processes generally remain permanently assigned to a queue in multilevel queue scheduling.
- Multilevel Feedback Queue Scheduling allows processes to move between queues.
- A CPU-bound process may move to a lower-priority queue.
- An interactive or I/O-bound process may receive higher priority.
- Highest Response Ratio Next (HRRN) uses:
Response Ratio=Waiting Time+Burst TimeBurst Time{Response Ratio} = {{Waiting Time}+{Burst Time}}{{Burst Time}}Response Ratio=Burst TimeWaiting Time+Burst Time​
- HRRN reduces starvation compared with ordinary SJF because the response ratio increases as waiting time increases.
- Lottery scheduling assigns tickets to processes and randomly selects a ticket.
- A process with more tickets has a higher probability of receiving CPU time.
- Priority inversion occurs when a high-priority process waits for a resource held by a low-priority process.
- Priority inheritance can temporarily raise the priority of the low-priority process holding the resource.

### Threads

- A thread is the smallest unit of CPU execution within a process.
- A process may contain multiple threads.
- Threads belonging to the same process share:
- Code section.
- Data section.
- Heap.
- Open files.
- Address space.
- Each thread has its own:
- Program counter.
- Register set.
- Stack.
- Threads are lighter than processes because they share process resources.
- Creating and switching between threads is generally cheaper than creating and switching between processes.
- Threads improve application responsiveness.
- Threads can improve parallelism on multi-core processors.
- User-level threads are managed by a user-space thread library.
- User-level thread creation and switching are usually fast.
- In the many-to-one model, if one user-level thread blocks, all threads may be blocked.
- Kernel-level threads are managed directly by the OS kernel.
- Kernel-level threads can execute in parallel on multiple CPU cores.
- Kernel-level thread operations generally have more overhead.
- In the many-to-one model, many user threads map to one kernel thread.
- Many-to-one provides limited parallelism.
- In the one-to-one model, each user thread maps to one kernel thread.
- One-to-one supports better parallelism but may create more overhead.
- In the many-to-many model, many user threads are mapped onto several kernel threads.
- Many-to-many attempts to combine efficiency with parallel execution.
- A race condition occurs when the result depends on the timing or order of concurrent execution.
- Race conditions commonly occur when multiple threads access shared data without proper synchronization.`,
    quiz: [
      {
            "q": "Which system call replaces the current process image?",
            "options": [
                  "exec()",
                  "Round Robin",
                  "It occurs when a referenced page is not present in physical memory",
                  "A terminated process that still has an entry in the process table"
            ],
            "answer": 0,
            "explanation": "Correct answer: exec()."
      },
      {
            "q": "What is a process?",
            "options": [
                  "FCFS",
                  "To cache recent page-table mappings and speed up address translation",
                  "SCAN",
                  "A program in execution"
            ],
            "answer": 3,
            "explanation": "Correct answer: A program in execution."
      },
      {
            "q": "Which state means that a process is waiting for CPU allocation?",
            "options": [
                  "RAM",
                  "RAID 1",
                  "Ready state",
                  "RAID 6"
            ],
            "answer": 2,
            "explanation": "Correct answer: Ready state."
      },
      {
            "q": "Which state means that a process is waiting for I/O completion?",
            "options": [
                  "Waiting or blocked state",
                  "Mutual exclusion, hold and wait, no preemption, and circular wait",
                  "Round Robin",
                  "Banker’s algorithm"
            ],
            "answer": 0,
            "explanation": "Correct answer: Waiting or blocked state."
      },
      {
            "q": "What is a zombie process?",
            "options": [
                  "A terminated process that still has an entry in the process table",
                  "A state in which at least one safe sequence exists for completing all processes",
                  "SSTF",
                  "A portion of code that accesses shared data or resources"
            ],
            "answer": 0,
            "explanation": "Correct answer: A terminated process that still has an entry in the process table."
      }
],
    drill: [
      "Revise: CPU Scheduling",
      "Revise: Threads",
      "Answer from memory: Which system call replaces the current process image?",
      "Answer from memory: What is a process?",
      "Answer from memory: Which state means that a process is waiting for CPU allocation?"
],
  },
  {
    id: "os-free-m3",
    number: 3,
    title: "Module 3 – Synchronization and Critical Sections",
    emoji: "🧠",
    summary: "Covers Synchronization and Critical Sections.",
    content: `## Module 3 – Synchronization and Critical Sections

### Synchronization and Critical Sections

- Process synchronization coordinates concurrent processes or threads.
- Synchronization protects shared resources from inconsistent updates.
- A critical section is the part of a program that accesses shared data or resources.
- Only one process or thread should execute a critical section at a time when the resource requires exclusive access.
- A correct critical-section solution should satisfy:
- Mutual exclusion.
- Progress.
- Bounded waiting.
- Mutual exclusion means only one process can be inside the critical section at a time.
- Progress means that if no process is in the critical section, a waiting process should eventually be allowed to enter.
- Bounded waiting places a limit on how long a process may wait before entering.
- A mutex is a lock used to provide exclusive access.
- A mutex normally has two states:
- Locked.
- Unlocked.
- The thread that locks a mutex should normally unlock it.
- A semaphore is an integer-based synchronization primitive.
- A binary semaphore usually has values 0 and 1.
- A counting semaphore can represent multiple available instances of a resource.
- The traditional semaphore operations are:
- wait() or P().
- signal() or V().
- The wait() operation decreases the semaphore value.
- The signal() operation increases the semaphore value.
- A semaphore can be used for mutual exclusion, signaling, and resource counting.
- A condition variable allows a thread to sleep until a specified condition becomes true.
- A monitor is a high-level synchronization construct that encapsulates shared data and operations.
- Atomic operations execute as one indivisible unit.
- An atomic operation cannot be observed partially by another thread.
- A barrier makes threads wait until all participating threads reach a particular point.
- A read-write lock allows multiple readers simultaneously but only one writer.
- Writers require exclusive access because they modify shared data.
- Busy waiting occurs when a process repeatedly checks a condition while consuming CPU time.
- Busy waiting is also called spinning.
- Busy waiting may be useful for very short waits but wastes CPU time for long waits.
- The producer-consumer problem involves producers adding items and consumers removing items from a shared buffer.
- In a bounded buffer:
- Producers wait when the buffer is full.
- Consumers wait when the buffer is empty.
- The reader-writer problem involves concurrent readers and writers accessing shared data.
- Multiple readers may usually read simultaneously.
- A writer generally requires exclusive access.
- The dining philosophers problem illustrates synchronization, deadlock, and starvation.
- The dining philosophers problem can be solved using ordering, semaphores, or limiting the number of philosophers who attempt to eat.
- A synchronization solution must avoid both data inconsistency and indefinite waiting.`,
    quiz: [
      {
            "q": "What is an orphan process?",
            "options": [
                  "No. It means deadlock is possible",
                  "A child process whose parent has terminated",
                  "Kernel mode",
                  "To manage hardware resources and provide services to application programs"
            ],
            "answer": 1,
            "explanation": "Correct answer: A child process whose parent has terminated."
      },
      {
            "q": "Which scheduling algorithm may cause the convoy effect?",
            "options": [
                  "Need=Max−Allocation{Need} = {Max} - {Allocation}Need=Max−Allocation",
                  "A state in which at least one safe sequence exists for completing all processes",
                  "Producer-consumer problem",
                  "FCFS"
            ],
            "answer": 3,
            "explanation": "Correct answer: FCFS."
      },
      {
            "q": "Which algorithm gives the minimum average waiting time when burst times are known?",
            "options": [
                  "SJF",
                  "Kernel",
                  "Deadlock",
                  "Waiting or blocked state"
            ],
            "answer": 0,
            "explanation": "Correct answer: SJF."
      },
      {
            "q": "What is the preemptive version of SJF?",
            "options": [
                  "fork()",
                  "Hold and wait",
                  "Shortest Remaining Time First",
                  "It requires knowledge of future memory references"
            ],
            "answer": 2,
            "explanation": "Correct answer: Shortest Remaining Time First."
      },
      {
            "q": "Which scheduling algorithm uses a time quantum?",
            "options": [
                  "It occurs when a referenced page is not present in physical memory",
                  "Round Robin",
                  "Offset",
                  "Optimal page replacement"
            ],
            "answer": 1,
            "explanation": "Correct answer: Round Robin."
      }
],
    drill: [
      "Revise: Synchronization and Critical Sections",
      "Answer from memory: What is an orphan process?",
      "Answer from memory: Which scheduling algorithm may cause the convoy effect?",
      "Answer from memory: Which algorithm gives the minimum average waiting time when burst times are known?"
],
  },
  {
    id: "os-free-m4",
    number: 4,
    title: "Module 4 – Deadlock · Memory Management",
    emoji: "🔧",
    summary: "Covers Deadlock, Memory Management.",
    content: `## Module 4 – Deadlock

### Deadlock

- A deadlock occurs when processes wait indefinitely for resources held by one another.
- Deadlock requires the simultaneous presence of four Coffman conditions:
- Mutual exclusion.
- Hold and wait.
- No preemption.
- Circular wait.
- Mutual exclusion means at least one resource is non-shareable.
- Hold and wait means a process holds at least one resource while waiting for another.
- No preemption means resources cannot be forcibly taken from a process.
- Circular wait means a circular chain exists in which every process waits for a resource held by the next process.
- If any one of the four conditions is eliminated, deadlock cannot occur.
- Deadlock prevention ensures that at least one necessary condition never holds.
- Mutual exclusion can sometimes be reduced by making resources shareable.
- Hold and wait can be prevented by requiring a process to request all resources at once.
- No preemption can be broken by taking resources away from a process when possible.
- Circular wait can be prevented by imposing a fixed order on resource requests.
- Deadlock avoidance dynamically checks whether granting a resource request may lead to an unsafe state.
- Deadlock avoidance requires information about the maximum resource requirements of processes.
- The Banker’s algorithm is a deadlock-avoidance algorithm.
- Banker’s algorithm grants a request only if the resulting state remains safe.
- The main Banker’s algorithm data structures are:
- Available.
- Maximum.
- Allocation.
- Need.
- The Need matrix is calculated as:
Need=Max−Allocation{Need} = {Max} - {Allocation}Need=Max−Allocation
- An available vector stores currently available resources.
- The Max matrix stores each process’s maximum possible resource demand.
- The Allocation matrix stores resources currently allocated to each process.
- A safe state has at least one safe sequence.
- A safe sequence is an order in which all processes can complete without causing deadlock.
- An unsafe state does not necessarily mean that deadlock has already occurred.
- An unsafe state means that deadlock is possible.
- Deadlock detection allows deadlock to occur and then attempts to identify it.
- Deadlock recovery may involve:
- Terminating processes.
- Preempting resources.
- Rolling back processes.
- Restarting affected processes.
- A Resource Allocation Graph (RAG) represents processes and resources as nodes.
- An edge from a process to a resource represents a resource request.
- An edge from a resource to a process represents resource allocation.
- In a single-instance resource system, a cycle in the resource-allocation graph indicates deadlock.
- In a multiple-instance resource system, a cycle may indicate only the possibility of deadlock.
- Starvation and deadlock are different.
- In starvation, one process waits indefinitely while other processes continue making progress.
- In deadlock, a group of processes remains permanently blocked because they wait for one another.

### Memory Management

- Primary memory includes main memory such as RAM.
- RAM is volatile memory.
- Data in RAM is lost when power is removed.
- ROM is generally non-volatile and stores permanent or semi-permanent instructions.
- Secondary memory includes HDDs, SSDs, USB drives, and optical disks.
- Cache memory is small, fast memory located near or inside the CPU.
- Cache levels commonly include L1, L2, and L3.
- L1 cache is generally smaller and faster than L2 and L3 cache.
- Registers are the fastest storage locations available to the CPU.
- The Program Counter (PC) stores the address of the next instruction.
- The Stack Pointer (SP) points to the top of the current stack.
- The Memory Address Register (MAR) stores the address of the memory location being accessed.
- The Memory Buffer Register (MBR) stores data being transferred to or from memory.
- A logical address is generated by the CPU.
- A physical address refers to the actual location in main memory.
- The Memory Management Unit (MMU) translates logical addresses into physical addresses.
- Fixed partitioning divides memory into fixed-size regions.
- Fixed partitioning is simple but may cause internal fragmentation.
- Internal fragmentation occurs when allocated memory contains unused space inside a partition.
- Variable partitioning creates partitions according to process requirements.
- Variable partitioning may cause external fragmentation.
- External fragmentation occurs when enough total free memory exists but it is divided into separate small holes.
- First Fit allocates the first sufficiently large free block.
- Best Fit allocates the smallest free block that can satisfy the request.
- Worst Fit allocates the largest available free block.
- Next Fit continues searching from the location of the previous allocation.
- Paging divides logical memory into fixed-size pages.
- Physical memory is divided into fixed-size frames.
- The page size and frame size are equal.
- Pages of a process need not be contiguous in physical memory.
- Paging removes external fragmentation.
- Paging may cause internal fragmentation, especially in the last page.
- A page table maps page numbers to frame numbers.
- A logical address in paging consists of:
- Page number.
- Offset.
- A physical address consists of:
- Frame number.
- Offset.
- The offset remains unchanged during address translation.
- If page size is 2n2^n2n bytes, the offset requires nnn bits.
- For a 32-bit logical address and page size 2122^{12}212 bytes:
- Offset = 12 bits.
- Page number = 20 bits.
- A valid-invalid bit indicates whether a page-table entry is valid.
- A protection bit specifies read, write, and execute permissions.
- A dirty bit indicates whether a page has been modified.
- An accessed/reference bit indicates whether a page has recently been accessed.
- A Translation Lookaside Buffer (TLB) caches recent page-table mappings.
- A TLB reduces the time required for virtual-to-physical address translation.
- A page fault occurs when a process references a page not currently in physical memory.
- During a page fault, the OS loads the required page from secondary storage.
- Demand paging loads a page only when it is actually needed.
- Demand paging reduces initial loading time and saves memory.
- A backing store or swap space stores pages temporarily outside physical memory.
- Lazy loading delays loading until the data or code is required.
- Copy-on-write allows processes to initially share pages.
- A private copy is created only when one process attempts to modify a shared page.
- Virtual memory gives processes the illusion of having a larger memory space than available RAM.
- Page replacement is necessary when a page fault occurs and no free frame is available.
- FIFO page replacement removes the page that entered memory first.
- FIFO is simple but may suffer from Belady’s anomaly.
- Belady’s anomaly is the situation in which increasing the number of frames increases the number of page faults.
- LRU replaces the page that has not been used for the longest time in the past.
- Optimal page replacement replaces the page that will not be used for the longest time in the future.
- Optimal replacement gives the minimum possible page faults theoretically.
- Optimal replacement is not normally implementable because future references are unknown.
- Thrashing occurs when excessive page faults cause the system to spend more time swapping than executing.
- Thrashing causes severe performance degradation.
- Local page replacement selects a replacement page from the same process.
- Global page replacement may select a page belonging to any process.
- Segmentation divides memory according to logical program units.
- Typical segments include:
- Code.
- Data.
- Stack.
- Heap.
- A segment-table entry generally contains a base address and limit.
- The physical address in segmentation is calculated as:
Physical Address=Base Address+Offset{Physical Address} = {Base Address} + {Offset}Physical Address=Base Address+Offset
- The offset must be less than the segment limit.
- Segmentation supports a logical view of a program.
- Segmentation may suffer from external fragmentation.
- Segmented paging combines segmentation and paging.`,
    quiz: [
      {
            "q": "What happens if the Round Robin quantum is extremely large?",
            "options": [
                  "Round Robin behaves approximately like FCFS",
                  "SSTF",
                  "A child process whose parent has terminated",
                  "A state in which at least one safe sequence exists for completing all processes"
            ],
            "answer": 0,
            "explanation": "Correct answer: Round Robin behaves approximately like FCFS."
      },
      {
            "q": "What is starvation?",
            "options": [
                  "It maps logical page numbers to physical frame numbers",
                  "Mutual exclusion, hold and wait, no preemption, and circular wait",
                  "Program counter, registers, and stack",
                  "Indefinite postponement of a process because other processes continually receive service"
            ],
            "answer": 3,
            "explanation": "Correct answer: Indefinite postponement of a process because other processes continually receive service."
      },
      {
            "q": "Which technique prevents starvation in priority scheduling?",
            "options": [
                  "Aging",
                  "Deadlock",
                  "Program counter, registers, and stack",
                  "Bounded waiting"
            ],
            "answer": 0,
            "explanation": "Correct answer: Aging."
      },
      {
            "q": "What is a thread?",
            "options": [
                  "exec()",
                  "An interface used by a user program to request a service from the OS kernel",
                  "The smallest unit of CPU execution within a process",
                  "Mutual exclusion, hold and wait, no preemption, and circular wait"
            ],
            "answer": 2,
            "explanation": "Correct answer: The smallest unit of CPU execution within a process."
      },
      {
            "q": "Which resources are private to each thread?",
            "options": [
                  "exec()",
                  "Program counter, registers, and stack",
                  "To manage hardware resources and provide services to application programs",
                  "Hold and wait"
            ],
            "answer": 1,
            "explanation": "Correct answer: Program counter, registers, and stack."
      }
],
    drill: [
      "Revise: Deadlock",
      "Revise: Memory Management",
      "Answer from memory: What happens if the Round Robin quantum is extremely large?",
      "Answer from memory: What is starvation?",
      "Answer from memory: Which technique prevents starvation in priority scheduling?"
],
  },
  {
    id: "os-free-m5",
    number: 5,
    title: "Module 5 – Storage, File Systems, and Disk Scheduling",
    emoji: "🎯",
    summary: "Covers Storage, File Systems, and Disk Scheduling.",
    content: `## Module 5 – Storage, File Systems, and Disk Scheduling

### Storage, File Systems, and Disk Scheduling

- An HDD stores data magnetically on rotating platters.
- A track is a concentric circular path on a disk platter.
- A sector is a small division of a track.
- A cylinder consists of tracks at the same position on different platters.
- An SSD uses flash memory and has no moving mechanical parts.
- SSDs generally provide faster access than HDDs.
- A file system organizes files and directories on storage devices.
- File attributes may include:
- Name.
- Size.
- Creation time.
- Modification time.
- Access time.
- Permissions.
- Hidden/system status.
- An inode stores metadata about a file in many Unix/Linux file systems.
- File metadata can include ownership, permissions, size, timestamps, and pointers to data blocks.
- A file descriptor is an integer used by a process to identify an open file or stream.
- Standard input, stdin, commonly uses file descriptor 0.
- Standard output, stdout, commonly uses file descriptor 1.
- Standard error, stderr, commonly uses file descriptor 2.
- RAID 0 uses striping without redundancy.
- RAID 0 improves performance but offers no fault tolerance.
- If one RAID 0 disk fails, the complete data set may become unusable.
- RAID 1 uses mirroring.
- RAID 1 provides redundancy but uses more storage capacity.
- RAID 5 uses striping with distributed parity.
- RAID 5 can generally tolerate the failure of one disk.
- RAID 6 uses dual parity and can generally tolerate the failure of two disks.
- RAID 10 combines striping and mirroring.
- RAID 10 offers high performance and fault tolerance but requires more disks.
- FCFS disk scheduling services disk requests in arrival order.
- SSTF selects the pending request closest to the current disk-head position.
- SSTF reduces average seek time but can cause starvation.
- SCAN moves the disk arm in one direction while servicing requests, then reverses direction.
- SCAN is also called the elevator algorithm.
- C-SCAN services requests in one direction and returns to the beginning without servicing requests during the return.
- LOOK is similar to SCAN but reverses direction at the last pending request instead of going to the physical disk end.
- C-LOOK is similar to C-SCAN but jumps from the last request in one direction to the first request in the other direction.
- LOOK and C-LOOK may reduce unnecessary disk-head movement compared with SCAN and C-SCAN.`,
    quiz: [
      {
            "q": "Which resources are shared by threads of the same process?",
            "options": [
                  "A condition in which the result depends on the timing or order of concurrent execution",
                  "RAID 1",
                  "RAID 5",
                  "Code, data, heap, and open files"
            ],
            "answer": 3,
            "explanation": "Correct answer: Code, data, heap, and open files."
      },
      {
            "q": "What is a race condition?",
            "options": [
                  "Mutual exclusion, hold and wait, no preemption, and circular wait",
                  "An interface used by a user program to request a service from the OS kernel",
                  "A condition in which the result depends on the timing or order of concurrent execution",
                  "A terminated process that still has an entry in the process table"
            ],
            "answer": 2,
            "explanation": "Correct answer: A condition in which the result depends on the timing or order of concurrent execution."
      },
      {
            "q": "What is a critical section?",
            "options": [
                  "A portion of code that accesses shared data or resources",
                  "10 bits",
                  "Producer-consumer problem",
                  "CPU registers"
            ],
            "answer": 0,
            "explanation": "Correct answer: A portion of code that accesses shared data or resources."
      },
      {
            "q": "Which property ensures that only one process enters a critical section?",
            "options": [
                  "Mutual exclusion",
                  "Need=Max−Allocation{Need} = {Max} - {Allocation}Need=Max−Allocation",
                  "No. It means deadlock is possible",
                  "SJF"
            ],
            "answer": 0,
            "explanation": "Correct answer: Mutual exclusion."
      },
      {
            "q": "Which property prevents indefinite waiting?",
            "options": [
                  "Bounded waiting",
                  "CPU registers",
                  "Hold and wait",
                  "Waiting or blocked state"
            ],
            "answer": 0,
            "explanation": "Correct answer: Bounded waiting."
      }
],
    drill: [
      "Revise: Storage, File Systems, and Disk Scheduling",
      "Answer from memory: Which resources are shared by threads of the same process?",
      "Answer from memory: What is a race condition?",
      "Answer from memory: What is a critical section?"
],
  },
  {
    id: "os-free-m6",
    number: 6,
    title: "Module 6 – High-Yield MCQ Questions and Answers · Tricky OS Concepts",
    emoji: "🚀",
    summary: "Covers High-Yield MCQ Questions and Answers, Tricky OS Concepts.",
    content: `## Module 6 – High-Yield MCQ Questions and Answers

### High-Yield MCQ Questions and Answers

Q1. What is the primary purpose of an operating system?
Answer: To manage hardware resources and provide services to application programs.

Q2. Which component of the OS directly interacts with hardware?
Answer: Kernel.

Q3. Which mode has unrestricted access to hardware?
Answer: Kernel mode.

Q4. What is a system call?
Answer: An interface used by a user program to request a service from the OS kernel.

Q5. Which system call creates a new process in Unix-like systems?
Answer: fork().

Q6. Which system call replaces the current process image?
Answer: exec().

Q7. What is a process?
Answer: A program in execution.

Q8. What is stored in a PCB?
Answer: Process state, process ID, program counter, registers, scheduling data, memory information, and I/O information.

Q9. Which state means that a process is waiting for CPU allocation?
Answer: Ready state.

Q10. Which state means that a process is waiting for I/O completion?
Answer: Waiting or blocked state.

Q11. What is a zombie process?
Answer: A terminated process that still has an entry in the process table.

Q12. What is an orphan process?
Answer: A child process whose parent has terminated.

Q13. Which scheduling algorithm may cause the convoy effect?
Answer: FCFS.

Q14. Which algorithm gives the minimum average waiting time when burst times are known?
Answer: SJF.

Q15. What is the preemptive version of SJF?
Answer: Shortest Remaining Time First.

Q16. Which scheduling algorithm uses a time quantum?
Answer: Round Robin.

Q17. What happens if the Round Robin quantum is extremely large?
Answer: Round Robin behaves approximately like FCFS.

Q18. What is starvation?
Answer: Indefinite postponement of a process because other processes continually receive service.

Q19. Which technique prevents starvation in priority scheduling?
Answer: Aging.

Q20. What is a thread?
Answer: The smallest unit of CPU execution within a process.

Q21. Which resources are private to each thread?
Answer: Program counter, registers, and stack.

Q22. Which resources are shared by threads of the same process?
Answer: Code, data, heap, and open files.

Q23. What is a race condition?
Answer: A condition in which the result depends on the timing or order of concurrent execution.

Q24. What is a critical section?
Answer: A portion of code that accesses shared data or resources.

Q25. Which property ensures that only one process enters a critical section?
Answer: Mutual exclusion.

Q26. Which property prevents indefinite waiting?
Answer: Bounded waiting.

Q27. What is the main difference between a mutex and a counting semaphore?
Answer: A mutex generally provides exclusive locking, while a counting semaphore can manage multiple instances of a resource.

Q28. What is busy waiting?
Answer: Continuously checking a condition while consuming CPU time.

Q29. Which problem involves producers, consumers, and a bounded buffer?
Answer: Producer-consumer problem.

Q30. What are the four Coffman conditions?
Answer: Mutual exclusion, hold and wait, no preemption, and circular wait.

Q31. Which condition means that a process holds one resource while waiting for another?
Answer: Hold and wait.

Q32. What is the difference between deadlock prevention and avoidance?
Answer: Prevention structurally eliminates at least one deadlock condition, while avoidance dynamically checks whether resource allocation keeps the system safe.

Q33. Which algorithm is used for deadlock avoidance?
Answer: Banker’s algorithm.

Q34. What is a safe state?
Answer: A state in which at least one safe sequence exists for completing all processes.

Q35. Does an unsafe state always mean deadlock has occurred?
Answer: No. It means deadlock is possible.

Q36. What is the formula for Banker’s Need matrix?

**Answer**
Need=Max−Allocation{Need} = {Max} - {Allocation}Need=Max−Allocation

Q37. What does a cycle in a single-instance resource-allocation graph indicate?
Answer: Deadlock.

Q38. What is internal fragmentation?
Answer: Unused memory inside an allocated block or partition.

Q39. What is external fragmentation?
Answer: Free memory divided into separate small blocks that cannot satisfy a large request.

Q40. What is the difference between a page and a frame?
Answer: A page is a fixed-size block of logical memory; a frame is a fixed-size block of physical memory.

Q41. Which address component remains unchanged during paging translation?
Answer: Offset.

Q42. If page size is 2102^{10}210 bytes, how many bits represent the offset?
Answer: 10 bits.

Q43. What is the role of a page table?
Answer: It maps logical page numbers to physical frame numbers.

Q44. What is the purpose of the TLB?
Answer: To cache recent page-table mappings and speed up address translation.

Q45. What is a page fault?
Answer: It occurs when a referenced page is not present in physical memory.

Q46. Which page-replacement algorithm may suffer from Belady’s anomaly?
Answer: FIFO.

Q47. Which page-replacement algorithm is theoretically optimal?
Answer: Optimal page replacement.

Q48. Why is the optimal page-replacement algorithm not normally implemented?
Answer: It requires knowledge of future memory references.

Q49. What is thrashing?
Answer: Excessive paging that causes the system to spend more time handling page faults than executing processes.

Q50. What is the difference between paging and segmentation?
Answer: Paging divides memory into fixed-size blocks, while segmentation divides a program into logical variable-size units.

Q51. Which memory is volatile?
Answer: RAM.

Q52. Which is faster: cache or RAM?
Answer: Cache.

Q53. Which is faster: registers or cache?
Answer: CPU registers.

Q54. Which RAID level provides striping without redundancy?
Answer: RAID 0.

Q55. Which RAID level uses mirroring?
Answer: RAID 1.

Q56. Which RAID level uses distributed parity?
Answer: RAID 5.

Q57. Which RAID level tolerates two disk failures using dual parity?
Answer: RAID 6.

Q58. Which disk-scheduling algorithm selects the closest request?
Answer: SSTF.

Q59. Which disk-scheduling algorithm is also called the elevator algorithm?
Answer: SCAN.

Q60. What is the difference between SCAN and LOOK?
Answer: SCAN goes to the physical disk end before reversing, whereas LOOK reverses at the last pending request.

### Tricky OS Concepts

Trick 1: Program vs Process
A program is a passive file containing instructions. A process is that program currently executing with allocated resources.

Trick 2: Ready vs Waiting
A ready process is waiting for the CPU. A waiting process is waiting for an event such as I/O completion.

Trick 3: Zombie vs Orphan
A zombie has finished execution but remains in the process table. An orphan is still executing, but its parent has terminated.

Trick 4: SJF vs SRTF
SJF is generally non-preemptive. SRTF is the preemptive version of SJF.

Trick 5: Starvation vs Deadlock
Starvation affects one or more processes that are continually denied service. Deadlock involves a circular waiting relationship in which none of the involved processes can proceed.

Trick 6: Mutex vs Semaphore
A mutex is primarily an ownership-based lock for mutual exclusion. A semaphore is a counter used for signaling or controlling multiple resource instances.

Trick 7: Safe State vs Deadlock State
Every deadlock state is unsafe, but every unsafe state is not necessarily already deadlocked.

Trick 8: Internal vs External Fragmentation
Internal fragmentation is wasted space inside an allocated partition. External fragmentation is free space between allocated partitions.

Trick 9: Page Fault vs Segmentation Fault
A page fault can be a normal part of virtual memory operation if the page is brought from disk. A segmentation fault generally means that a process accessed invalid or unauthorized memory.

Trick 10: Logical vs Physical Address
The CPU generates a logical or virtual address. The MMU translates it into a physical address in RAM.

Trick 11: FIFO and Belady’s Anomaly
Adding more frames does not always reduce page faults in FIFO. This surprising behavior is called Belady’s anomaly.

Trick 12: TLB and Page Table
The TLB is a fast cache of recent translations. The page table is the complete mapping structure stored in memory.

Trick 13: Context Switch and Mode Switch
A mode switch changes execution from user mode to kernel mode or vice versa. A context switch changes the running process or thread. They are different events, although a context switch may involve a mode switch.

Trick 14: Multiprogramming and Multitasking
Multiprogramming focuses on keeping the CPU busy by switching when a process waits for I/O. Multitasking focuses on allowing multiple tasks to appear to run concurrently, commonly through time slicing.

Trick 15: SCAN and C-SCAN
SCAN services requests in both directions. C-SCAN services requests in one direction and returns to the beginning, providing more uniform waiting time.`,
    quiz: [
      {
            "q": "What is busy waiting?",
            "options": [
                  "SJF",
                  "A page is a fixed-size block of logical memory; a frame is a fixed-size block of physical memory",
                  "Continuously checking a condition while consuming CPU time",
                  "Banker’s algorithm"
            ],
            "answer": 2,
            "explanation": "Correct answer: Continuously checking a condition while consuming CPU time."
      },
      {
            "q": "Which problem involves producers, consumers, and a bounded buffer?",
            "options": [
                  "Producer-consumer problem",
                  "Mutual exclusion, hold and wait, no preemption, and circular wait",
                  "Kernel mode",
                  "Program counter, registers, and stack"
            ],
            "answer": 0,
            "explanation": "Correct answer: Producer-consumer problem."
      },
      {
            "q": "What are the four Coffman conditions?",
            "options": [
                  "Mutual exclusion, hold and wait, no preemption, and circular wait",
                  "fork()",
                  "Program counter, registers, and stack",
                  "RAM"
            ],
            "answer": 0,
            "explanation": "Correct answer: Mutual exclusion, hold and wait, no preemption, and circular wait."
      },
      {
            "q": "Which condition means that a process holds one resource while waiting for another?",
            "options": [
                  "Free memory divided into separate small blocks that cannot satisfy a large request",
                  "An interface used by a user program to request a service from the OS kernel",
                  "Hold and wait",
                  "Round Robin"
            ],
            "answer": 2,
            "explanation": "Correct answer: Hold and wait."
      },
      {
            "q": "Which algorithm is used for deadlock avoidance?",
            "options": [
                  "SSTF",
                  "Banker’s algorithm",
                  "Continuously checking a condition while consuming CPU time",
                  "The smallest unit of CPU execution within a process"
            ],
            "answer": 1,
            "explanation": "Correct answer: Banker’s algorithm."
      }
],
    drill: [
      "Revise: High-Yield MCQ Questions and Answers",
      "Revise: Tricky OS Concepts",
      "Answer from memory: What is busy waiting?",
      "Answer from memory: Which problem involves producers, consumers, and a bounded buffer?",
      "Answer from memory: What are the four Coffman conditions?"
],
  },
  {
    id: "os-free-m7",
    number: 7,
    title: "Module 7 – Most Important Formulas",
    emoji: "📈",
    summary: "Covers Most Important Formulas.",
    content: `## Module 7 – Most Important Formulas

### Most Important Formulas

**CPU Scheduling**
Turnaround Time=Completion Time−Arrival Time{Turnaround Time} = {Completion Time} - {Arrival Time}Turnaround Time=Completion Time−Arrival Time
Waiting Time=Turnaround Time−Burst Time{Waiting Time} = {Turnaround Time} - {Burst Time}Waiting Time=Turnaround Time−Burst Time
Response Time=First CPU Start Time−Arrival Time{Response Time} = {First CPU Start Time} - {Arrival Time}Response Time=First CPU Start Time−Arrival Time

**HRRN**
Response Ratio=Waiting Time+Burst TimeBurst Time{Response Ratio} = {{Waiting Time}+{Burst Time}} {{Burst Time}}Response Ratio=Burst TimeWaiting Time+Burst Time​

**Paging**
Logical Address=Page Number+Offset{Logical Address} = {Page Number} + {Offset}Logical Address=Page Number+Offset
Physical Address=Frame Number+Offset{Physical Address} = {Frame Number} + {Offset}Physical Address=Frame Number+Offset
Number of Offset Bits=log⁡2(Page Size){Number of Offset Bits} = _2({Page Size})Number of Offset Bits=log2​(Page Size)

**Segmentation**
Physical Address=Segment Base+Offset{Physical Address} = {Segment Base} + {Offset}Physical Address=Segment Base+Offset
The offset must be within the segment limit.
Banker’s Algorithm
Need=Max−Allocation{Need} = {Max} - {Allocation}Need=Max−Allocation

**Final OS Revision Priority**
For the Virtusa MCQ paper, revise these topics first:
- Process states and PCB.
- System calls: fork(), exec(), wait(), open(), read(), write().
- FCFS, SJF, SRTF, Round Robin, Priority Scheduling.
- Waiting time, turnaround time, and response time.
- Threads and thread models.
- Critical section, mutex, semaphore, race condition.
- Four conditions of deadlock.
- Banker’s algorithm and safe sequence.
- Paging, segmentation, page table, TLB, and page fault.
- FIFO, LRU, Optimal replacement, and Belady’s anomaly.
- Thrashing and virtual memory.
- RAID levels.
- FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK disk scheduling.
- File descriptors: stdin = 0, stdout = 1, stderr = 2.
- Kernel mode versus user mode.`,
    quiz: [
      {
            "q": "What is a safe state?",
            "options": [
                  "Banker’s algorithm",
                  "A state in which at least one safe sequence exists for completing all processes",
                  "A page is a fixed-size block of logical memory; a frame is a fixed-size block of physical memory",
                  "Hold and wait"
            ],
            "answer": 1,
            "explanation": "Correct answer: A state in which at least one safe sequence exists for completing all processes."
      },
      {
            "q": "Does an unsafe state always mean deadlock has occurred?",
            "options": [
                  "Need=Max−Allocation{Need} = {Max} - {Allocation}Need=Max−Allocation",
                  "Shortest Remaining Time First",
                  "No. It means deadlock is possible",
                  "SSTF"
            ],
            "answer": 2,
            "explanation": "Correct answer: No. It means deadlock is possible."
      },
      {
            "q": "What is the formula for Banker’s Need matrix?",
            "options": [
                  "exec()",
                  "Need=Max−Allocation{Need} = {Max} - {Allocation}Need=Max−Allocation",
                  "The smallest unit of CPU execution within a process",
                  "Offset"
            ],
            "answer": 1,
            "explanation": "Correct answer: Need=Max−Allocation{Need} = {Max} - {Allocation}Need=Max−Allocation."
      },
      {
            "q": "What does a cycle in a single-instance resource-allocation graph indicate?",
            "options": [
                  "It requires knowledge of future memory references",
                  "An interface used by a user program to request a service from the OS kernel",
                  "Deadlock",
                  "Hold and wait"
            ],
            "answer": 2,
            "explanation": "Correct answer: Deadlock."
      },
      {
            "q": "What is internal fragmentation?",
            "options": [
                  "Producer-consumer problem",
                  "Cache",
                  "fork()",
                  "Unused memory inside an allocated block or partition"
            ],
            "answer": 3,
            "explanation": "Correct answer: Unused memory inside an allocated block or partition."
      }
],
    drill: [
      "Revise: Most Important Formulas",
      "Answer from memory: What is a safe state?",
      "Answer from memory: Does an unsafe state always mean deadlock has occurred?",
      "Answer from memory: What is the formula for Banker’s Need matrix?"
],
  },
];
