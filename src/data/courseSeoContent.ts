/**
 * Unique, human-readable body copy for each course page.
 *
 * Every entry is written specifically for its subject — the point is that each
 * course URL carries 300–600 words of text a search engine can actually rank
 * (module counters and progress bars cannot be ranked). Keyed by the course id
 * used by /syllabus/:courseId and by the free revision course storage keys.
 */

export interface CourseFaq {
  q: string;
  a: string;
}

export interface CourseSeoContent {
  /** Keyword-style section heading, e.g. "Operating Systems Notes & Interview Prep". */
  heading: string;
  /** 2 short paragraphs of unique subject copy. */
  intro: string[];
  /** Why this subject decides placement outcomes — unique per subject. */
  whyItMatters: string;
  faqs: CourseFaq[];
  /** 2–3 related courses for internal linking. */
  related: { label: string; to: string }[];
}

const S = (id: string) => `/syllabus/${id}`;
const F = (slug: string) => `/courses/${slug}`;

export const COURSE_SEO_CONTENT: Record<string, CourseSeoContent> = {
  // ── Premium placement courses ────────────────────────────────────────────
  dsa: {
    heading: "DSA Notes & Interview Questions for Placements",
    intro: [
      "This data structures and algorithms course is organised around the patterns that actually repeat in campus and off-campus coding rounds: two pointers, sliding window, binary search on the answer, recursion and backtracking templates, graph traversals and the standard dynamic programming families. Instead of a topic dump, each module moves from the idea to the recognition cue to a set of interview problems built on it.",
      "You get complexity analysis you can defend out loud, iterative and recursive versions of tree and graph traversals, the knapsack and subsequence DP families, and a curated must-solve list mapped module by module. It works as a first pass for second and third-year students and as a structured rebuild for anyone who has solved problems randomly and still freezes in interviews.",
    ],
    whyItMatters:
      "Almost every hiring process for a software role starts with a coding test, and shortlists are decided by how many problems you finish in 60–90 minutes. Pattern recognition is what makes that speed possible — candidates who can name the pattern in the first minute solve two or three more problems than candidates who start coding immediately.",
    faqs: [
      {
        q: "How long does it take to finish the DSA syllabus?",
        a: "Most students cover it in 10–14 weeks at 1.5–2 hours a day, including the practice problems attached to each module. If your coding test is closer than that, start with the DSA Quick Revision course instead.",
      },
      {
        q: "Which programming language should I use for DSA in interviews?",
        a: "Use the language you write fastest in — C++, Java and Python are all accepted in campus and product-company rounds. C++ has the shortest STL syntax, Java is common in service-company tests, Python saves typing but can time out on very tight constraints.",
      },
      {
        q: "How many DSA problems are enough for placements?",
        a: "Around 250–300 problems that cover every pattern beats 800 random problems. The course maps a must-solve set to each module so you cover breadth first, then depth in the patterns you keep failing.",
      },
      {
        q: "Is this DSA course useful for Tier 2 and Tier 3 college students?",
        a: "It is written for exactly that situation — no assumed coaching, no prerequisite course, and every topic connects to the kind of question asked in mass-recruiter tests as well as product-company interviews.",
      },
    ],
    related: [
      { label: "DSA Quick Revision", to: S("dsa-quick-revision") },
      { label: "Low-Level Design (LLD)", to: S("lld") },
      { label: "Free DSA Essentials", to: F("dsa-essentials") },
    ],
  },
  "dsa-quick-revision": {
    heading: "DSA Quick Revision & Last-Minute Cheatsheet",
    intro: [
      "A compressed revision path for the last one to two weeks before a coding round. Every module is a cheatsheet plus a timed drill: complexity thresholds, the array and string patterns worth memorising, linked list and stack must-knows, tree and graph templates, the three backtracking skeletons, and the 1D/2D dynamic programming patterns that keep reappearing.",
      "The drills are deliberately timed because the failure mode before a test is not knowledge, it is speed and nerves. The final module is an exam-day plan — how to split 90 minutes, what to do when you are stuck, the mistakes that cost marks under pressure, and a 48-hour checklist of what to review and what to skip.",
    ],
    whyItMatters:
      "Revision decides how much of what you studied you can retrieve in a timed test. A structured last-mile pass through patterns and complexity numbers usually adds one or two solved problems, which is often the difference between clearing a shortlist and missing it.",
    faqs: [
      {
        q: "Can I revise the whole DSA syllabus in a week?",
        a: "Yes, if you already studied the topics once. Plan roughly one module a day plus its timed drill; the cheatsheets are written for recall, not first-time learning.",
      },
      {
        q: "What should I revise the night before a coding test?",
        a: "Complexity thresholds, the pattern trigger list, binary search variants and your two weakest DP patterns. Solving new hard problems the night before hurts more than it helps.",
      },
      {
        q: "Does this replace the full DSA course?",
        a: "No. It assumes you have seen the concepts before. If a topic feels new while revising, open the corresponding module in the full DSA course.",
      },
    ],
    related: [
      { label: "Full DSA Course", to: S("dsa") },
      { label: "Company-Specific Tracks", to: S("company-tracks") },
    ],
  },
  sql: {
    heading: "SQL Notes & Interview Questions for Placements",
    intro: [
      "A query-first SQL course: table design and constraints, then SELECT filtering and grouping, then joins and subqueries, then the window functions and CTEs that separate an average answer from a strong one. Each concept is paired with the shape of question interviewers actually ask — second highest salary, department-wise ranking, duplicate removal, running totals, gaps in dates.",
      "It also covers the parts candidates skip and get caught on: NULL behaviour in aggregates and joins, HAVING versus WHERE, correlated subqueries, index basics and why a query is slow. Written against standard SQL with notes where MySQL and PostgreSQL differ.",
    ],
    whyItMatters:
      "SQL rounds appear in service-company tests, analyst hiring and almost every backend interview, and they are scored quickly — either your query returns the right rows or it does not. It is also the highest-ROI subject on this list, because the question bank is small and repeats across companies.",
    faqs: [
      {
        q: "Which SQL topics are asked most in placement interviews?",
        a: "Joins, GROUP BY with HAVING, subqueries and window functions such as ROW_NUMBER and RANK. Ranking and top-N-per-group questions are the single most repeated category.",
      },
      {
        q: "Do I need to learn window functions for freshers' interviews?",
        a: "Yes for product companies and analyst roles, and increasingly for service companies too. They turn several classic multi-subquery answers into a three-line query.",
      },
      {
        q: "How do I practise SQL without a database installed?",
        a: "Any browser SQL sandbox works for the query modules; the design and constraint modules only need pen and paper. Recreate the sample employee and orders tables used in the examples.",
      },
    ],
    related: [
      { label: "DBMS Course", to: S("dbms") },
      { label: "Free SQL Essentials", to: F("sql-essentials") },
      { label: "Data Science", to: S("data-science") },
    ],
  },
  lld: {
    heading: "Low-Level Design (LLD) Notes & Interview Questions",
    intro: [
      "Low-level design is where object-oriented thinking is tested in code. This course moves from SOLID principles and UML to the design patterns that appear in interviews — strategy, factory, observer, decorator, singleton, builder — and then into full machine-coding problems: parking lot, splitwise, elevator, BookMyShow, rate limiter, logging library.",
      "Each problem is worked the way an interviewer expects: clarify requirements, identify entities, define responsibilities and interfaces, choose patterns with a reason, then handle concurrency and extension. You also get the vocabulary to justify a design instead of just producing classes.",
    ],
    whyItMatters:
      "Product companies use a machine-coding or LLD round to filter candidates who can only solve puzzles. Design rounds reward structure and communication, so they are learnable quickly — and they carry disproportionate weight for SDE-1 offers and internship conversions.",
    faqs: [
      {
        q: "What is the difference between LLD and HLD?",
        a: "LLD is class-level design — entities, responsibilities, interfaces and patterns within one service. HLD is system-level — services, databases, caching, queues and scaling decisions.",
      },
      {
        q: "How many design patterns should a fresher know?",
        a: "Six to eight used well is enough: strategy, factory, observer, decorator, singleton, builder, adapter and template method. Knowing when not to use a pattern matters as much as naming it.",
      },
      {
        q: "Are LLD rounds asked to freshers?",
        a: "Yes, commonly as a 60–90 minute machine-coding round at product companies and startups, and as OOP design discussion in service-company technical rounds.",
      },
    ],
    related: [
      { label: "High-Level Design (HLD)", to: S("hld") },
      { label: "OOP Course", to: S("oops") },
      { label: "Free OOP Essentials", to: F("oops-essentials") },
    ],
  },
  hld: {
    heading: "High-Level Design & System Design Notes for Interviews",
    intro: [
      "A system design course built for interview conversations rather than architecture theory. It covers scalability basics, load balancing, caching layers and invalidation, database choice and sharding, replication and consistency trade-offs, message queues, rate limiting, CDNs and observability — each with the trade-off you are expected to state out loud.",
      "The second half applies them to standard interview systems: URL shortener, news feed, chat application, file storage, ride-hailing, notification service. Every walkthrough follows the same frame — requirements, scale estimation, API design, data model, high-level diagram, bottlenecks, then failure handling.",
    ],
    whyItMatters:
      "System design questions reach freshers as 'how would you build X' in the final round, and they decide role and band as much as the coding rounds. Interviewers score reasoning about trade-offs, so a repeatable framework beats memorised diagrams.",
    faqs: [
      {
        q: "Do freshers get asked system design questions?",
        a: "Often, in a lighter form — one system, fewer scale requirements, more focus on the data model and API. Startups and product companies ask it more than mass recruiters.",
      },
      {
        q: "How do I answer a system design question with no work experience?",
        a: "Use a fixed structure: clarify functional and non-functional requirements, estimate scale, sketch APIs and the data model, draw components, then discuss bottlenecks and trade-offs. Structure is what is being marked.",
      },
      {
        q: "Should I learn HLD before LLD?",
        a: "LLD first. It builds the object-oriented vocabulary and is asked earlier in most hiring processes.",
      },
    ],
    related: [
      { label: "Low-Level Design (LLD)", to: S("lld") },
      { label: "DBMS Course", to: S("dbms") },
      { label: "Full Stack Web Development", to: S("full-stack-web-development") },
    ],
  },
  os: {
    heading: "Operating Systems Notes & Placement Preparation",
    intro: [
      "Operating systems for interviews, kept to what gets asked: processes versus threads, context switching, CPU scheduling algorithms with worked Gantt charts and average waiting time, synchronisation with mutexes, semaphores and the classic producer–consumer and reader–writer problems, deadlock conditions with detection, avoidance and Banker's algorithm.",
      "Memory management is covered end to end — contiguous allocation, paging, segmentation, page tables, TLB, virtual memory, page replacement algorithms with page-fault counts — followed by file systems and disk scheduling. Every module ends with the short-answer questions interviewers use to check whether you understood or memorised.",
    ],
    whyItMatters:
      "OS is a guaranteed section in core-CS technical rounds at TCS, Infosys, Wipro, Capgemini and Accenture, and it shows up in product-company interviews through threading, locking and memory questions. The syllabus is finite, so it is one of the fastest scoring subjects available to you.",
    faqs: [
      {
        q: "Which operating system topics are asked most in interviews?",
        a: "Process versus thread, CPU scheduling, deadlock, semaphores and mutexes, paging and virtual memory, and page replacement algorithms. Numerical questions usually come from scheduling and page replacement.",
      },
      {
        q: "How do I revise operating systems quickly before an interview?",
        a: "Work through the scheduling and page replacement numericals first, then the deadlock four conditions and the synchronisation problems. The free OS Essentials course is built for that one-sitting pass.",
      },
      {
        q: "Is OS asked in service company interviews like TCS and Infosys?",
        a: "Yes. Core CS subjects — OS, DBMS, CN and OOP — form the bulk of the technical round for CSE and IT students in those processes.",
      },
      {
        q: "What is the difference between paging and segmentation?",
        a: "Paging splits memory into fixed-size pages and frames and removes external fragmentation; segmentation splits by logical unit with variable sizes, matching program structure but allowing external fragmentation.",
      },
    ],
    related: [
      { label: "Free OS Essentials", to: F("os-essentials") },
      { label: "DBMS Course", to: S("dbms") },
      { label: "Computer Networks", to: S("cn") },
    ],
  },
  dbms: {
    heading: "DBMS Notes & Interview Questions for Placements",
    intro: [
      "Database management systems from ER modelling through relational algebra, keys and normalisation up to BCNF, then transactions with ACID, concurrency control, locking, isolation levels and recovery, and finally indexing and query performance. Normalisation is taught with dependency-based worked examples, because that is how it is examined.",
      "The course keeps a clear line between what a database guarantees and what your query does, so you can answer both design questions ('normalise this table') and reasoning questions ('why is this read returning stale data'). Each module carries interview-style questions and a quiz.",
    ],
    whyItMatters:
      "DBMS is asked in nearly every fresher technical round, and it is usually paired with SQL in the same interview. Normalisation, keys, ACID and indexing appear so consistently that the subject behaves like a fixed-mark section.",
    faqs: [
      {
        q: "What are the most asked DBMS interview questions for freshers?",
        a: "Normalisation up to 3NF and BCNF, primary versus candidate versus foreign keys, ACID properties, isolation levels and dirty reads, indexing and clustered versus non-clustered indexes, and DELETE versus TRUNCATE versus DROP.",
      },
      {
        q: "Should I study DBMS or SQL first?",
        a: "DBMS basics up to keys, then SQL queries, then return to transactions and indexing. Query practice makes the theory concrete.",
      },
      {
        q: "How is normalisation asked in interviews?",
        a: "Usually as a table with anomalies that you must decompose step by step while naming the functional dependency violated at each normal form.",
      },
    ],
    related: [
      { label: "SQL Course", to: S("sql") },
      { label: "Free DBMS Essentials", to: F("dbms-essentials") },
      { label: "Operating Systems", to: S("os") },
    ],
  },
  cn: {
    heading: "Computer Networks Notes & Interview Questions",
    intro: [
      "Computer networks structured the way interviewers walk through it: the OSI and TCP/IP layers with the responsibility of each, then transport with TCP versus UDP, the three-way handshake, flow and congestion control, then the network layer with IP addressing, subnetting, routing and NAT.",
      "The application layer covers DNS resolution, HTTP and HTTPS, TLS handshakes, cookies and sessions, followed by network security basics, firewalls and common attacks. The recurring 'what happens when you type a URL in the browser' question is answered end to end, layer by layer, because it tests the whole subject at once.",
    ],
    whyItMatters:
      "Networking questions appear in core-CS rounds, in DevOps and backend interviews, and in almost every service-company technical round. They also carry into practical debugging conversations, which is why interviewers like them.",
    faqs: [
      {
        q: "What is the difference between TCP and UDP?",
        a: "TCP is connection-oriented and reliable with ordering, retransmission and congestion control; UDP is connectionless with no delivery guarantee, lower overhead and lower latency, so it suits streaming, gaming and DNS.",
      },
      {
        q: "What happens when you type a URL into a browser?",
        a: "DNS resolution, TCP connection with the three-way handshake, TLS handshake for HTTPS, the HTTP request, server processing and response, then rendering — each step is walked through layer by layer in the course.",
      },
      {
        q: "Is subnetting asked in placement interviews?",
        a: "Yes, usually as a small numerical: given an IP and mask, find the network address, broadcast address and usable host count. Practice a few and the pattern is fixed.",
      },
    ],
    related: [
      { label: "Free Computer Networks Essentials", to: F("computer-networks-essentials") },
      { label: "Operating Systems", to: S("os") },
      { label: "High-Level Design", to: S("hld") },
    ],
  },
  oops: {
    heading: "OOP Concepts Notes & Interview Questions",
    intro: [
      "Object-oriented programming taught as design thinking rather than four keywords: encapsulation, abstraction, inheritance and polymorphism with code you can defend, then the details interviews probe — method overloading versus overriding, abstract classes versus interfaces, constructors and destructors, static members, virtual functions and dynamic dispatch.",
      "It continues into SOLID principles, composition over inheritance, the diamond problem, shallow versus deep copy, and small design questions where you must model real entities. Examples are shown across C++ and Java conventions, since interviewers ask in whichever language you list on your resume.",
    ],
    whyItMatters:
      "OOP is the subject most likely to be asked in every single interview you attend, from a service-company technical round to a product-company machine-coding round. It is also the foundation for LLD, so studying it well pays twice.",
    faqs: [
      {
        q: "What is the difference between an abstract class and an interface?",
        a: "An abstract class can hold state and partial implementation and models an 'is-a' relationship; an interface declares a contract of capability and allows multiple implementation. Choose an interface when unrelated types share behaviour.",
      },
      {
        q: "What is the difference between overloading and overriding?",
        a: "Overloading is compile-time — same method name with different parameter lists in the same class. Overriding is runtime — a subclass replaces the implementation of an inherited method with the same signature.",
      },
      {
        q: "How do I prepare OOP for machine-coding rounds?",
        a: "Finish the four pillars and SOLID here, then move to LLD and practise modelling one system a day — parking lot, library, splitwise — writing classes with responsibilities rather than one large file.",
      },
    ],
    related: [
      { label: "Low-Level Design (LLD)", to: S("lld") },
      { label: "Free OOP Essentials", to: F("oops-essentials") },
      { label: "DSA Course", to: S("dsa") },
    ],
  },
  "logical-reasoning": {
    heading: "Logical Reasoning Notes & Practice for Placement Exams",
    intro: [
      "Logical reasoning for aptitude rounds, grouped by solving method instead of by question label: series and coding–decoding patterns, analogies and classification, then arrangement work — blood relations, direction sense, seating arrangements, floor and box puzzles, ranking.",
      "The deduction half covers syllogisms with Venn diagrams, statement–assumption and statement–conclusion, cause and effect, and data sufficiency, closing with clocks and calendars. Each topic carries the shortcut, the traps that produce the popular wrong option, and graded practice sets.",
    ],
    whyItMatters:
      "Reasoning is a sectional-cutoff section in TCS NQT, Infosys, Wipro, Accenture, Capgemini and Cognizant tests — clearing it is compulsory even when your coding score is strong. Because the question types are fixed, practice converts to marks faster here than anywhere else.",
    faqs: [
      {
        q: "How do I solve seating arrangement puzzles faster?",
        a: "Fix the definite statements first, draw the frame once, then keep possibilities in the margin instead of restarting. Most lost time comes from redrawing the diagram.",
      },
      {
        q: "Which reasoning topics carry the most weight in placement tests?",
        a: "Series, coding–decoding, blood relations, directions, seating arrangement, syllogism and data sufficiency cover the bulk of a typical reasoning section.",
      },
      {
        q: "How much daily practice is enough for reasoning?",
        a: "Thirty focused minutes with a timer, one topic at a time, is more effective than long untimed sessions — the section is scored on speed.",
      },
    ],
    related: [
      { label: "Quantitative Aptitude", to: S("quantitative-aptitude") },
      { label: "Verbal Ability", to: S("verbal-ability") },
      { label: "Free Aptitude Essentials", to: F("aptitude-essentials") },
    ],
  },
  "quantitative-aptitude": {
    heading: "Quantitative Aptitude Notes, Formulas & Shortcuts",
    intro: [
      "Quantitative aptitude built for timed tests: number system and divisibility, HCF and LCM, remainders and unit digits, percentages, ratio and proportion, averages, profit and loss, interest, time and work, pipes and cisterns, time speed and distance, boats and streams, mixtures and ages.",
      "The second half covers equations and inequalities, progressions, permutations and combinations, probability, logarithms, geometry and mensuration, and data interpretation across tables, bar and line graphs, pie charts and caselets. Every topic lists the formulas worth memorising, the shortcut, the common trap, and easy-to-hard practice sets.",
    ],
    whyItMatters:
      "Quant usually has the strictest sectional cutoff and the tightest time budget in placement aptitude tests, so it eliminates more candidates than any other section. Shortcuts matter here: the difference between the formula method and the ratio method is often twenty seconds per question.",
    faqs: [
      {
        q: "Which quantitative aptitude topics should I prepare first?",
        a: "Percentages, ratio and proportion, averages, time and work, and time–speed–distance. They appear directly and also underpin data interpretation questions.",
      },
      {
        q: "How much time should one aptitude question take?",
        a: "Around 45–60 seconds in most placement tests. If a question crosses 90 seconds, mark and move — the section rewards coverage over completeness.",
      },
      {
        q: "Do I need to memorise formulas for aptitude tests?",
        a: "A short core list, yes — percentage-to-fraction conversions, squares up to 30, work and speed relations. The rest is better recalled through solved patterns than raw memorisation.",
      },
    ],
    related: [
      { label: "Logical Reasoning", to: S("logical-reasoning") },
      { label: "Verbal Ability", to: S("verbal-ability") },
      { label: "Free Aptitude Essentials", to: F("aptitude-essentials") },
    ],
  },
  "verbal-ability": {
    heading: "Verbal Ability Notes & Practice for Placement Tests",
    intro: [
      "Verbal ability for aptitude rounds and email-writing tasks: reading comprehension strategy, then grammar worth marks — subject–verb agreement, tenses, articles and prepositions, modifiers and parallelism, sentence correction and phrase replacement.",
      "Vocabulary is covered through synonyms and antonyms, one-word substitution, idioms and spelling errors; paragraph logic through para jumbles, para completion, cloze tests and fill in the blanks; and verbal reasoning through analogies, classification and logical sequence of words. Each topic includes the rule, the trap, and graded practice.",
    ],
    whyItMatters:
      "English sections in TCS NQT, Infosys, Cognizant and Accenture tests carry their own cutoff, and several companies add an email or essay-writing task that is scored on grammar and structure. It is the section students skip and then fail on, despite it being the quickest to fix.",
    faqs: [
      {
        q: "How do I improve reading comprehension speed?",
        a: "Read the questions first, skim for structure, then read closely only the paragraph that holds the answer. Practising two passages a day under a timer moves the score fastest.",
      },
      {
        q: "What grammar rules are tested most in placement English sections?",
        a: "Subject–verb agreement, tense consistency, prepositions, articles, modifier placement and parallelism cover most sentence-correction questions.",
      },
      {
        q: "Is the email writing round scored strictly?",
        a: "It is scored on keyword coverage, grammar, sentence variety and length rather than creativity, so a rehearsed structure with the given prompts included scores well.",
      },
    ],
    related: [
      { label: "Quantitative Aptitude", to: S("quantitative-aptitude") },
      { label: "Logical Reasoning", to: S("logical-reasoning") },
      { label: "HR Interview Preparation", to: S("hr-interview") },
    ],
  },
  "hr-interview": {
    heading: "HR Interview Questions & Answers for Freshers",
    intro: [
      "The HR round decided by preparation, not personality. This course covers self-introduction structure, 'tell me about yourself' versus 'walk me through your resume', strengths and weaknesses answered without clichés, why this company, career goals, relocation and bond questions, salary expectations, and gap or backlog explanations.",
      "Behavioural questions are handled with the STAR method applied to student situations — projects, team conflict, deadlines, failure — plus the questions you should ask the interviewer, body language and tone notes for virtual interviews, and a rehearsal checklist for the day before.",
    ],
    whyItMatters:
      "Many students clear the technical rounds and lose the offer here, because HR answers are judged on clarity, consistency with the resume and evidence rather than confidence alone. A rehearsed set of six or seven core answers covers the majority of any HR conversation.",
    faqs: [
      {
        q: "How should a fresher answer 'tell me about yourself'?",
        a: "Sixty to ninety seconds: who you are academically, two things you have actually built or learned, one strength backed by evidence, then why this role. Do not narrate your resume line by line.",
      },
      {
        q: "How do I answer the weakness question?",
        a: "Name a real, non-critical weakness, then describe the specific correction you are already making and its result. Avoid 'I work too hard' style answers — interviewers score honesty and self-awareness.",
      },
      {
        q: "What salary should a fresher quote?",
        a: "For campus roles the package is usually fixed, so state that you are aligned with the standard offer. For off-campus roles, quote a researched range for the role and city rather than a single number.",
      },
    ],
    related: [
      { label: "Company-Specific Tracks", to: S("company-tracks") },
      { label: "Verbal Ability", to: S("verbal-ability") },
      { label: "Mock Interviews", to: "/mock-interviews" },
    ],
  },
  "company-tracks": {
    heading: "Company-Wise Placement Preparation Tracks",
    intro: [
      "Different companies test different things, and preparing for all of them identically wastes weeks. These tracks split preparation by hiring pattern: mass recruiters with aptitude-heavy online tests and core-CS technical rounds, mid-tier product companies with DSA plus one design or machine-coding round, and top product companies with multi-round DSA followed by design and behavioural interviews.",
      "Each track lists the round sequence, the topic weightage, the question types previously reported, the preparation order and a timeline. It exists to answer the practical question students actually have: given my target companies and the weeks I have left, what do I study next?",
    ],
    whyItMatters:
      "Interview patterns are stable year to year, so knowing the round structure before you walk in removes most of the surprise. Targeted preparation also means you spend your last four weeks on the sections your specific companies actually score.",
    faqs: [
      {
        q: "How is preparation for TCS and Infosys different from Amazon or Flipkart?",
        a: "Mass recruiters weight aptitude, verbal and core CS subjects with lighter coding; product companies weight DSA depth, then design and behavioural rounds. The tracks give a separate study order for each.",
      },
      {
        q: "How many companies should I target?",
        a: "Pick two or three patterns rather than a long company list — most companies fall into one of the three hiring patterns covered here, so preparing per pattern covers many names at once.",
      },
      {
        q: "When should I start company-specific preparation?",
        a: "After one full DSA pass and core CS revision, usually four to six weeks before the drive begins.",
      },
    ],
    related: [
      { label: "Company Prep Pages", to: "/company-problems" },
      { label: "DSA Quick Revision", to: S("dsa-quick-revision") },
      { label: "HR Interview Preparation", to: S("hr-interview") },
    ],
  },
  ml: {
    heading: "Machine Learning Notes & Interview Questions",
    intro: [
      "A machine learning course scoped to what fresher interviews and ML internships ask: the supervised and unsupervised split, linear and logistic regression, decision trees and ensembles, SVM, k-NN, naive Bayes, k-means and dimensionality reduction, with the intuition and the maths you must be able to state.",
      "It also covers the workflow questions that decide interviews — bias and variance, overfitting and regularisation, cross-validation, feature engineering and scaling, class imbalance, and the correct metric for a given problem (accuracy versus precision, recall, F1, ROC-AUC) — plus a short neural network primer.",
    ],
    whyItMatters:
      "ML interviews for freshers focus far less on model zoo trivia than students expect, and far more on whether you can justify a metric, spot leakage and explain overfitting. Getting those fundamentals right is what makes a project on your resume defensible.",
    faqs: [
      {
        q: "What maths do I need for machine learning interviews?",
        a: "Linear algebra basics, probability and statistics, and gradient descent intuition. You should be able to explain a cost function and how the model minimises it.",
      },
      {
        q: "Which ML metric should I use?",
        a: "It depends on the cost of errors: precision when false positives are expensive, recall when false negatives are, F1 for a balance, and ROC-AUC for ranking quality. Accuracy misleads on imbalanced data.",
      },
      {
        q: "Is a machine learning project necessary on a fresher resume?",
        a: "One end-to-end project you can explain — data, features, model choice, metric, failure cases — is worth more than three tutorials you cannot defend.",
      },
    ],
    related: [
      { label: "Data Science", to: S("data-science") },
      { label: "SQL Course", to: S("sql") },
      { label: "DSA Course", to: S("dsa") },
    ],
  },
  "data-science": {
    heading: "Data Science Notes & Interview Preparation",
    intro: [
      "Data science for analyst and data-role interviews: descriptive statistics, probability distributions, hypothesis testing and confidence intervals, correlation versus causation, then the practical pipeline — data cleaning, missing values, outliers, exploratory analysis and visualisation choices.",
      "The applied half covers SQL for analytics, Python with pandas and NumPy, feature engineering, an introduction to modelling and evaluation, and dashboard and reporting thinking: how to turn a query result into a recommendation a business will act on. Case-style questions are included, since analyst interviews are largely case-driven.",
    ],
    whyItMatters:
      "Analyst hiring tests statistics reasoning and SQL far more heavily than model building, and it almost always includes a case question. Candidates who can explain a metric change or design an A/B test clear these rounds ahead of candidates with longer tool lists.",
    faqs: [
      {
        q: "Which skills are tested in a fresher data analyst interview?",
        a: "SQL querying, statistics and hypothesis testing, Excel or pandas data manipulation, visualisation judgement, and a business case discussion.",
      },
      {
        q: "Data science or machine learning — which should I study first?",
        a: "Statistics and SQL first. They are prerequisites for ML interviews and are the bulk of analyst hiring.",
      },
      {
        q: "How do I answer a case question about a metric drop?",
        a: "Clarify the metric and time window, segment by dimension, separate a data issue from a real change, form a hypothesis, then say what you would measure next.",
      },
    ],
    related: [
      { label: "Machine Learning", to: S("ml") },
      { label: "SQL Course", to: S("sql") },
      { label: "Quantitative Aptitude", to: S("quantitative-aptitude") },
    ],
  },
  "full-stack-web-development": {
    heading: "Full Stack Web Development Course & Interview Prep",
    intro: [
      "A full-stack path from HTML, CSS and modern JavaScript through React — components, state, hooks, routing, forms and data fetching — into Node.js and Express APIs, REST design, MongoDB or SQL data modelling, authentication with sessions and JWT, file handling and deployment.",
      "It also covers the interview layer that tutorials skip: JavaScript closures, event loop, promises and async behaviour, React rendering and keys, CORS, HTTP status codes, and how to explain your own project's architecture, trade-offs and bugs when asked.",
    ],
    whyItMatters:
      "Web development interviews for freshers are project-led: the interviewer opens your repository and asks why. Understanding the request path from browser to database — and being able to explain your auth and state decisions — is what converts a portfolio into an offer.",
    faqs: [
      {
        q: "Which stack should a fresher learn for web development jobs?",
        a: "MERN — React with Node, Express and MongoDB — has the widest fresher hiring in India, and the concepts transfer directly to any other stack.",
      },
      {
        q: "How many projects do I need for a web developer role?",
        a: "Two or three complete projects with authentication, a real database and deployment, explained well, beat a long list of clones.",
      },
      {
        q: "Do web developers still need DSA for interviews?",
        a: "Yes. Most companies keep a coding round even for frontend and full-stack roles, though usually at easy-to-medium level.",
      },
    ],
    related: [
      { label: "High-Level Design", to: S("hld") },
      { label: "DSA Course", to: S("dsa") },
      { label: "SQL Course", to: S("sql") },
    ],
  },

  // ── Free revision courses (keyed by route slug) ──────────────────────────
  "os-essentials": {
    heading: "Free Operating Systems Notes for Placement Revision",
    intro: [
      "A free, ungated OS revision course: kernel and system calls, process states and the PCB, threads and multithreading, CPU scheduling with solved numericals, synchronisation primitives, deadlock, paging and virtual memory, page replacement, file systems and disk scheduling.",
      "Each module is written for recall — key points, tables and MCQs rather than long theory — so you can finish a subject in one sitting the night before a technical round and still answer follow-up questions.",
    ],
    whyItMatters:
      "OS is asked in every core-CS technical round, and most students only need a refresher rather than a full course. Having the numericals and short answers in one revision pass is usually enough to clear that section.",
    faqs: [
      {
        q: "Is this OS course really free?",
        a: "Yes — every module and MCQ on this page is open, with no sign-up needed to read it.",
      },
      {
        q: "Can I revise operating systems in one day with this?",
        a: "If you have studied OS before, yes. Work through scheduling and page replacement numericals first, then deadlock and synchronisation.",
      },
      {
        q: "What is the difference between this and the premium OS course?",
        a: "This is a revision pass — key points, tables and MCQs. The premium course adds module-wise depth, worked numericals, quizzes and interview question sets.",
      },
    ],
    related: [
      { label: "Premium OS Course", to: S("os") },
      { label: "Free DBMS Essentials", to: F("dbms-essentials") },
      { label: "Free Computer Networks Essentials", to: F("computer-networks-essentials") },
    ],
  },
  "dbms-essentials": {
    heading: "Free DBMS Notes for Placement Revision",
    intro: [
      "A free DBMS revision course covering ER models, keys, relational algebra, normalisation with worked decompositions, transactions and ACID, concurrency control and isolation levels, indexing and query performance basics.",
      "It is written as a recall pass: definitions you can quote, comparison tables interviewers ask for, and MCQs after each module to check whether the concept actually stuck.",
    ],
    whyItMatters:
      "DBMS and SQL usually share one interview slot, and the theory half is scored on precise definitions — normal forms, key types, ACID. A short structured revision closes that gap reliably.",
    faqs: [
      {
        q: "Do I need to install a database to use this course?",
        a: "No. The revision modules are conceptual; only the SQL practice sections benefit from a sandbox.",
      },
      {
        q: "How much DBMS is enough for a fresher interview?",
        a: "Keys, normalisation to BCNF, ACID, isolation levels and indexing basics cover the overwhelming majority of questions asked.",
      },
      {
        q: "Is normalisation asked practically?",
        a: "Yes — you are usually given a table with anomalies and asked to decompose it while naming the dependency violated at each step.",
      },
    ],
    related: [
      { label: "Premium DBMS Course", to: S("dbms") },
      { label: "SQL Course", to: S("sql") },
      { label: "Free OS Essentials", to: F("os-essentials") },
    ],
  },
  "computer-networks-essentials": {
    heading: "Free Computer Networks Notes for Placement Revision",
    intro: [
      "A free computer networks revision course: OSI and TCP/IP layers, TCP versus UDP, the three-way handshake, flow and congestion control, IP addressing and subnetting, routing basics, DNS, HTTP and HTTPS, TLS and common security topics.",
      "Modules are condensed into key points, comparison tables and MCQs, including the layer-by-layer walkthrough of what happens when a URL is typed into a browser — the question most likely to open a networking round.",
    ],
    whyItMatters:
      "Networking questions are standard in core-CS rounds and useful well beyond them, and the syllabus is small enough to revise in a single evening once you have the right structure.",
    faqs: [
      {
        q: "Which networking topics should I revise first?",
        a: "TCP versus UDP, the handshake, the OSI layers with responsibilities, IP addressing and subnetting, and DNS resolution.",
      },
      {
        q: "Are subnetting numericals included?",
        a: "Yes, with worked examples for network address, broadcast address and usable host counts.",
      },
      {
        q: "Is this enough for a service-company technical round?",
        a: "For the networking section, generally yes — pair it with OS, DBMS and OOP revision for full core-CS coverage.",
      },
    ],
    related: [
      { label: "Premium Computer Networks Course", to: S("cn") },
      { label: "Free OS Essentials", to: F("os-essentials") },
      { label: "High-Level Design", to: S("hld") },
    ],
  },
  "oops-essentials": {
    heading: "Free OOP Notes for Placement Revision",
    intro: [
      "A free OOP revision course covering the four pillars with code, overloading versus overriding, abstract classes versus interfaces, constructors, static members, virtual functions and dynamic dispatch, SOLID principles and composition over inheritance.",
      "Every module ends with the short-answer questions and MCQs interviewers use to separate memorised definitions from real understanding, with examples in both C++ and Java conventions.",
    ],
    whyItMatters:
      "OOP comes up in more fresher interviews than any other core subject, and the same eight or nine questions repeat across companies. Revising it well also sets up machine-coding and LLD rounds.",
    faqs: [
      {
        q: "Which OOP questions are asked most often?",
        a: "Abstract class versus interface, overloading versus overriding, runtime polymorphism, encapsulation versus abstraction, and the diamond problem.",
      },
      {
        q: "Should I answer OOP questions in C++ or Java?",
        a: "Answer in the language on your resume. The course shows both conventions so you can switch if asked.",
      },
      {
        q: "Is OOP enough for a machine-coding round?",
        a: "It is the prerequisite. Follow it with the LLD course, where the same principles are applied to full design problems.",
      },
    ],
    related: [
      { label: "Premium OOP Course", to: S("oops") },
      { label: "Low-Level Design (LLD)", to: S("lld") },
      { label: "Free DSA Essentials", to: F("dsa-essentials") },
    ],
  },
  "sql-essentials": {
    heading: "Free SQL Notes & Query Practice for Placements",
    intro: [
      "A free SQL revision course from SELECT filtering and grouping through joins, subqueries and CTEs to window functions, with the interview query shapes attached: second highest salary, top N per group, duplicate detection, running totals and date gaps.",
      "It also covers NULL behaviour, HAVING versus WHERE, and the reasons a query is slow, so you can explain your answer rather than only produce it.",
    ],
    whyItMatters:
      "SQL is the fastest core skill to convert into interview marks because the question bank is small and repeats. It also appears in analyst, backend and service-company rounds alike.",
    faqs: [
      {
        q: "Which SQL questions repeat in placement tests?",
        a: "Ranking and top-N-per-group, second highest value, duplicates, joins with NULL handling and aggregate filtering with HAVING.",
      },
      {
        q: "Do I need window functions?",
        a: "Yes for product and analyst roles, and they simplify many classic answers, so learn ROW_NUMBER, RANK and DENSE_RANK with PARTITION BY.",
      },
      {
        q: "Which SQL dialect is used here?",
        a: "Standard SQL, with notes where MySQL and PostgreSQL syntax differ.",
      },
    ],
    related: [
      { label: "Premium SQL Course", to: S("sql") },
      { label: "Free DBMS Essentials", to: F("dbms-essentials") },
      { label: "Data Science", to: S("data-science") },
    ],
  },
  "dsa-essentials": {
    heading: "Free DSA Notes & Pattern Revision",
    intro: [
      "A free DSA revision course covering complexity analysis, array and string patterns, linked lists, stacks and queues, trees, heaps, graphs, recursion and the core dynamic programming families — each with the recognition cue and a short drill.",
      "It is designed as a fast pass before a coding test rather than a first course: the patterns, the templates and the problems that keep reappearing, without long derivations.",
    ],
    whyItMatters:
      "Coding rounds are a speed test, and speed comes from recognising the pattern in the first minute. A structured revision pass through patterns is the highest-value hour before any test.",
    faqs: [
      {
        q: "Is this enough to clear a coding round?",
        a: "It is enough to revise with if you have practised before. If the concepts are new, work through the full DSA course first.",
      },
      {
        q: "How many patterns are there to learn?",
        a: "Around fifteen cover most interview problems — two pointers, sliding window, binary search on answer, backtracking, BFS/DFS, topological sort, and the standard DP families.",
      },
      {
        q: "Which language is used in the examples?",
        a: "Language-neutral pseudocode with C++, Java and Python notes where syntax matters.",
      },
    ],
    related: [
      { label: "Premium DSA Course", to: S("dsa") },
      { label: "DSA Quick Revision", to: S("dsa-quick-revision") },
      { label: "Interview 90 Practice Sheet", to: "/practice/interview-90" },
    ],
  },
  "aptitude-essentials": {
    heading: "Free Aptitude Notes, Formulas & Practice",
    intro: [
      "A free aptitude revision course covering the arithmetic core — percentages, ratio, averages, profit and loss, interest, time and work, time speed and distance, mixtures — plus number system essentials and data interpretation basics.",
      "Each topic is condensed to the formulas worth memorising, the shortcut that saves time in the test, the trap that produces the popular wrong answer, and a short practice set.",
    ],
    whyItMatters:
      "Aptitude sections carry their own cutoff in almost every mass-recruiter test, so they eliminate candidates before any technical round happens. Formula recall and speed are the whole game.",
    faqs: [
      {
        q: "Which aptitude topics should I revise first?",
        a: "Percentages, ratio and proportion, averages, time and work, and time–speed–distance — they also feed into data interpretation.",
      },
      {
        q: "How long should each question take?",
        a: "About 45–60 seconds. Anything over 90 seconds should be marked and skipped.",
      },
      {
        q: "Does this cover reasoning and English too?",
        a: "This course is quantitative. Reasoning and verbal have their own dedicated syllabus pages.",
      },
    ],
    related: [
      { label: "Quantitative Aptitude Course", to: S("quantitative-aptitude") },
      { label: "Logical Reasoning", to: S("logical-reasoning") },
      { label: "Aptitude Practice", to: "/aptitude" },
    ],
  },
  "pseudocode-essentials": {
    heading: "Free Pseudocode Notes & Practice for Placement Tests",
    intro: [
      "A free pseudocode revision course for the section used in TCS NQT and similar tests: reading control flow, loop tracing, array and string manipulation, function calls and recursion traces, and output prediction under time pressure.",
      "Each module drills the actual skill being tested — dry-running code by hand and tracking variable state accurately — with worked traces and MCQs rather than theory.",
    ],
    whyItMatters:
      "Pseudocode questions are scored purely on careful tracing, so they are among the most reliably winnable marks in an online test — and among the most commonly lost to rushing.",
    faqs: [
      {
        q: "Which tests include a pseudocode section?",
        a: "TCS NQT is the best-known, and similar output-prediction questions appear in several other mass-recruiter and aptitude platforms.",
      },
      {
        q: "How do I avoid mistakes in output prediction?",
        a: "Maintain a variable table on paper for every iteration. Mental tracing is where most marks are lost.",
      },
      {
        q: "Do I need to know a specific language?",
        a: "No — questions use C-like pseudocode, and the course teaches the constructs you need to read it.",
      },
    ],
    related: [
      { label: "Free DSA Essentials", to: F("dsa-essentials") },
      { label: "Free Aptitude Essentials", to: F("aptitude-essentials") },
      { label: "Company-Specific Tracks", to: S("company-tracks") },
    ],
  },
};

export function getCourseSeoContent(id?: string): CourseSeoContent | undefined {
  return id ? COURSE_SEO_CONTENT[id] : undefined;
}
