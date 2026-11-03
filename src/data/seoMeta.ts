/**
 * Exact per-route SEO specification (titles, meta descriptions, canonicals).
 * Wording here is authoritative — do not paraphrase.
 *
 * `canonical` is optional: when omitted the canonical is self-referencing
 * (`https://codestudio.pro` + the route path). It is only set where two routes
 * intentionally share content (see /roadmaps/card/*).
 */
export interface SeoSpec {
  title: string;
  description: string;
  /** Absolute path the canonical should point at, when not self-referencing. */
  canonical?: string;
}

import { COMPANY_SEO } from "./companySeoConfig";

const SITE = "https://codestudio.pro";

/** The 29 company pages from the published company SEO sheet. */
function companySeoSpecs(): Record<string, SeoSpec> {
  return Object.fromEntries(
    Object.values(COMPANY_SEO).map((e) => [
      e.path,
      {
        title: e.title,
        description: e.metaDescription,
        ...(e.canonical === `${SITE}${e.path}` ? {} : { canonical: e.canonical.replace(SITE, "") }),
      },
    ]),
  );
}

export const SEO_SPEC: Record<string, SeoSpec> = {
  // ── Section 1: Core platform pages ──────────────────────────────────────
  "/": {
    title: "CodeStudio - Crack Your Next Tech Interview",
    description:
      "All-in-one placement prep for BTech CSE students. DSA, mock interviews, resume review, system design, roadmaps. 12,000+ students trust CodeStudio.",
  },
  "/dashboard/overview": {
    title: "Placement Overview - Your Progress | CodeStudio",
    description:
      "Your personalised placement overview: DSA progress, streaks, assessments, mock interviews and weekly goals in one dashboard.",
  },
  "/dashboard/goals": {
    title: "My Placement Goals | CodeStudio",
    description:
      "Set your graduation year, target role, dream companies, weekly study hours and problem goal to personalise your CodeStudio prep.",
  },
  "/dsa-practice": {
    title: "DSA Practice Problems - Interview Ready",
    description:
      "Master data structures & algorithms with 1000+ curated problems. Practice by topic, difficulty, company. Ace your coding interviews.",
  },
  "/dsa-sheets": {
    title: "DSA Problem Sheets - Striver, Blind 75, FAANG",
    description:
      "Curated DSA sheets: Striver A2Z, Blind 75, FAANG, NeetCode 150. Complete problem lists for placement prep.",
  },
  "/mock-interviews": {
    title: "AI Mock Interviews - Practice Like Real",
    description:
      "AI-powered mock interviews with real-time feedback. Practice with top companies. Improve confidence & performance.",
  },
  "/system-design": {
    title: "System Design Interview Prep - HLD & LLD",
    description:
      "Master system design for FAANG interviews. Learn architecture, scalability, trade-offs. Step-by-step roadmap included.",
  },
  "/company-problems": {
    title: "Company Interview Questions - All Companies",
    description:
      "Browse interview questions by company. Amazon, Google, Microsoft, Meta, Apple, Netflix, Uber & 11+ more.",
  },
  "/roadmaps": {
    title: "Tech Career Roadmaps - CSE Students",
    description:
      "Complete roadmaps for DSA, web dev, ML/AI, system design, DevOps, competitive programming & more.",
  },
  "/blog": {
    title: "Placement Prep Blog - Tips & Strategies",
    description:
      "Expert articles on DSA, interviews, resumes, aptitude, HR prep. Learn from real placement experiences.",
  },
  "/premium-vault": {
    title: "Premium Placement Courses - 17 Courses",
    description:
      "17 premium courses: DSA, system design, web dev, ML/AI, DevOps. Lifetime access, expert instructors.",
  },
  "/resources": {
    title: "Free Placement Resources - Study Materials",
    description:
      "Free DSA sheets, roadmaps, syllabus, interview guides. Everything you need for placement prep.",
  },
  "/core-cs": {
    title: "Core CS Subjects - OS, DBMS, CN, OOP",
    description: "Master operating systems, DBMS, computer networks, OOP. Essential for technical interviews.",
  },
  "/projects": {
    title: "Resume-Worthy Projects - Build Your Portfolio",
    description: "50+ project ideas for your resume. Full-stack, backend, ML, DevOps. Impress recruiters.",
  },
  "/assessment": {
    title: "Placement Readiness Test - Skill Assessment",
    description: "Evaluate your placement readiness. Get personalized feedback & improvement areas.",
  },
  "/aptitude": {
    title: "Aptitude Practice - Quant, Logical & Verbal",
    description: "Placement aptitude practice hub for quantitative, logical reasoning and verbal ability. Coming soon with company-specific mock tests.",
  },
  "/skill-quiz": {
    title: "Topic-Wise Skill Quizzes - Test Yourself",
    description: "Quick quizzes on DSA, core CS, aptitude. Identify weak areas. Improve systematically.",
  },
  "/interview-kits": {
    title: "Interview Prep Kits - By Role & Company",
    description: "Complete kits: DSA, system design, behavioral, HR. Role-specific: SDE, DevOps, data engineer.",
  },
  "/ats-resumes": {
    title: "ATS-Optimized Resume Builder & Templates",
    description: "Build ATS-friendly resumes. Free templates. Avoid common mistakes. Get hired.",
  },
  "/resume-review": {
    title: "AI Resume Review Service - Expert Feedback",
    description: "Get AI-powered resume review. Improve content, formatting, ATS score. Stand out.",
  },
  "/resume-interview-kit": {
    title: "Resume + Interview Prep Bundle - Complete",
    description: "Bundle: resume review + interview prep. Save time. Master both. Get placed.",
  },
  "/ai-tools": {
    title: "AI-Powered Placement Tools - Smart Prep",
    description: "AI tools: resume review, mock interviews, skill assessment. Personalized learning paths.",
  },
  "/interview-experience": {
    title: "Company Interview Experiences - Real Rounds & Tips | CodeStudio",
    description: "Read and share real company interview experiences: rounds, questions, outcomes and preparation tips from B.Tech students.",
  },
  "/announcements": {
    title: "Platform Announcements - Updates & News",
    description: "Latest updates, new features, course launches. Stay informed.",
  },
  "/challenges": {
    title: "Challenges | CodeStudio",
    description: "Join CodeStudio challenges, build real projects, create content and win cash rewards.",
  },
  "/premium-resources": {
    title: "Premium Study Resources - Exclusive Content",
    description: "Premium DSA sheets, roadmaps, interview guides. Unlock advanced materials.",
  },
  "/leetcode-premium-company-wise-sheet": {
    title: "LeetCode Premium Company-Wise Sheet",
    description: "Company-specific LeetCode problems. Amazon, Google, Meta, Microsoft & more. Curated lists.",
  },

  // ── Section 2: Tracks ───────────────────────────────────────────────────
  "/tracks/3-month": {
    title: "3-Month Placement Prep Track - Intensive",
    description: "Intensive 3-month plan. DSA, system design, interviews. Perfect for quick prep.",
  },
  "/tracks/6-month": {
    title: "6-Month Placement Prep Track - Balanced",
    description: "Balanced 6-month roadmap. Build strong fundamentals. Ace interviews. Structured learning.",
  },
  "/tracks/1-year": {
    title: "1-Year Placement Prep Track - Mastery",
    description: "Complete 1-year mastery program. Deep learning. Master all topics. Guaranteed placement.",
  },

  // ── Section 3: Courses ──────────────────────────────────────────────────
  "/courses/c": {
    title: "CodeStudio - C Complete Course",
    description: "Master C programming from basics to advanced. Pointers, memory management, DSA. Placement-ready.",
  },
  "/courses/cpp": {
    title: "CodeStudio - C++ Complete Course",
    description: "Complete C++ course: OOP, STL, competitive programming. Build strong foundations.",
  },
  "/courses/java": {
    title: "CodeStudio - Java Complete Course",
    description: "Java mastery: OOP, collections, multithreading. Industry-standard language.",
  },
  "/courses/python": {
    title: "CodeStudio - Python Complete Course",
    description: "Python from basics to advanced. Data structures, libraries, automation. Versatile language.",
  },
  "/courses/webdev": {
    title: "Web Development (MERN) Complete Course",
    description: "Full-stack MERN: React, Node.js, MongoDB, Express. Build real projects. Get hired.",
  },

  // ── Section 4: Company problems ─────────────────────────────────────────
  ...companyProblemSpecs(),

  // ── Section 5: DSA sheets ───────────────────────────────────────────────
  "/dsa-sheets/top-interview": {
    title: "Top Interview DSA Problems Sheet",
    description: "Top 100 DSA problems for interviews. Most asked by FAANG. Master these.",
  },
  "/dsa-sheets/faang": {
    title: "FAANG Interview DSA Sheet",
    description: "FAANG-specific DSA problems. Amazon, Google, Meta, Apple, Netflix. Curated list.",
  },
  "/dsa-sheets/most-asked": {
    title: "Most Asked DSA Problems Sheet",
    description: "Most frequently asked DSA problems in interviews. Focus on high-probability topics.",
  },
  "/dsa-sheets/1-week": {
    title: "1-Week DSA Crash Course Sheet",
    description: "Quick 1-week DSA prep. Essential problems. Last-minute preparation.",
  },
  "/dsa-sheets/1-month": {
    title: "1-Month DSA Prep Sheet",
    description: "Complete 1-month DSA roadmap. All topics covered. Structured learning.",
  },
  "/dsa-sheets/2-month": {
    title: "2-Month DSA Mastery Sheet",
    description: "2-month comprehensive DSA course. Deep dive into all patterns.",
  },
  "/dsa-sheets/3-month": {
    title: "3-Month DSA Complete Sheet",
    description: "3-month complete DSA mastery. Advanced problems. Interview-ready.",
  },
  "/dsa-sheets/6-month": {
    title: "6-Month DSA Mastery Sheet",
    description: "6-month in-depth DSA program. Master every concept. Competitive programming ready.",
  },

  // ── Section 6: Roadmaps ─────────────────────────────────────────────────
  "/roadmaps/dsa-mastery": {
    title: "DSA Mastery Roadmap - Step by Step",
    description: "Complete DSA roadmap from basics to advanced. Master all patterns. Interview-ready.",
  },
  "/roadmaps/web-dev": {
    title: "Web Development Roadmap - MERN Stack",
    description: "Full-stack web dev roadmap: HTML, CSS, JS, React, Node, MongoDB. Build projects.",
  },
  "/roadmaps/ml-ai": {
    title: "Machine Learning & AI Roadmap - Beginner",
    description: "ML/AI roadmap: Python, ML algorithms, deep learning, NLP. Start your AI journey.",
  },
  "/roadmaps/core-cs": {
    title: "Core CS Roadmap - OS, DBMS, CN, OOP",
    description: "Core CS roadmap: operating systems, DBMS, networks, OOP. Essential fundamentals.",
  },
  "/roadmaps/sql": {
    title: "SQL & Data Engineering Roadmap - Mastery",
    description: "SQL mastery roadmap: queries, optimization, data engineering. Database expert.",
  },
  "/roadmaps/aptitude": {
    title: "Aptitude & Reasoning Roadmap - Complete",
    description: "Aptitude roadmap: quantitative, logical, verbal. Placement exam ready.",
  },
  "/roadmaps/system-design": {
    title: "System Design Roadmap - HLD & LLD",
    description: "System design roadmap: architecture, scalability, design patterns. FAANG ready.",
  },
  "/roadmaps/lld": {
    title: "Low-Level Design Roadmap - OOP & Design",
    description: "LLD roadmap: design patterns, OOP, coding. Master object-oriented design.",
  },
  "/roadmaps/devops": {
    title: "DevOps & Cloud Roadmap - Docker, K8s",
    description: "DevOps roadmap: Docker, Kubernetes, CI/CD, cloud. Cloud engineer ready.",
  },
  "/roadmaps/competitive-programming": {
    title: "Competitive Programming Roadmap - Coder",
    description: "Competitive programming roadmap: algorithms, contests, optimization.",
  },

  // Roadmap card variants — same content as /roadmaps/*, so the canonical is
  // consolidated onto the primary roadmap URL to avoid duplicate content.
  "/roadmaps/card/dsa-mastery": {
    title: "DSA Mastery Roadmap - Step by Step",
    description: "Complete DSA roadmap from basics to advanced. Master all patterns. Interview-ready.",
    canonical: "/roadmaps/dsa-mastery",
  },
  "/roadmaps/card/web-dev-mern": {
    title: "Web Dev (MERN) Roadmap - Step by Step",
    description: "Full-stack MERN roadmap: React, Node, MongoDB, Express. Build real projects.",
    canonical: "/roadmaps/web-dev",
  },
  "/roadmaps/card/machine-learning-ai": {
    title: "Machine Learning & AI Roadmap - Beginner",
    description: "ML/AI roadmap: Python, algorithms, deep learning, NLP. Start your AI journey.",
    canonical: "/roadmaps/ml-ai",
  },
  "/roadmaps/card/system-design-hld": {
    title: "System Design (HLD) Roadmap - Architecture",
    description: "System design roadmap: architecture, scalability, trade-offs. FAANG ready.",
    canonical: "/roadmaps/system-design",
  },
  "/roadmaps/card/core-cs": {
    title: "Core CS Roadmap - OS, DBMS, CN, OOP",
    description: "Core CS roadmap: operating systems, DBMS, networks, OOP. Essential fundamentals.",
    canonical: "/roadmaps/core-cs",
  },
  "/roadmaps/card/sql-data-engineering": {
    title: "SQL & Data Engineering Roadmap - Mastery",
    description: "SQL & data engineering roadmap: queries, optimization, databases. Expert level.",
    canonical: "/roadmaps/sql",
  },
  "/roadmaps/card/aptitude-reasoning": {
    title: "Aptitude & Reasoning Roadmap - Complete",
    description: "Aptitude roadmap: quantitative, logical, verbal. Placement exam ready.",
    canonical: "/roadmaps/aptitude",
  },
  "/roadmaps/card/low-level-design": {
    title: "Low-Level Design Roadmap - OOP & Design",
    description: "LLD roadmap: design patterns, OOP, coding. Master object-oriented design.",
    canonical: "/roadmaps/lld",
  },
  "/roadmaps/card/devops-cloud": {
    title: "DevOps & Cloud Roadmap - Docker, K8s",
    description: "DevOps roadmap: Docker, Kubernetes, CI/CD, cloud. Cloud engineer ready.",
    canonical: "/roadmaps/devops",
  },
  "/roadmaps/card/competitive-programming": {
    title: "Competitive Programming Roadmap - Coder",
    description: "Competitive programming roadmap: algorithms, contests, optimization.",
    canonical: "/roadmaps/competitive-programming",
  },

  // ── Section 7: Syllabus ─────────────────────────────────────────────────
  "/syllabus/dsa": {
    title: "DSA Notes & Interview Questions for Placement",
    description:
      "Pattern-based DSA notes for placement prep: arrays, trees, graphs, DP, complexity analysis, plus curated interview questions and module quizzes. Free syllabus, premium course.",
  },
  "/syllabus/dsa-quick-revision": {
    title: "DSA Quick Revision Notes & Cheatsheet",
    description:
      "Last-minute DSA revision: complexity cheatsheet, 15 patterns, tree/graph templates, DP recap and timed drills. Built for the week before a coding round.",
  },
  "/syllabus/sql": {
    title: "SQL Notes & Interview Questions for Freshers",
    description:
      "SQL notes for placement prep: joins, GROUP BY, subqueries, CTEs and window functions with the query patterns asked in interviews — ranking, top-N and duplicates.",
  },
  "/syllabus/lld": {
    title: "LLD Notes & Machine Coding Interview Questions",
    description:
      "Low-level design notes for interviews: SOLID, UML, design patterns and full machine-coding problems — parking lot, splitwise, elevator, rate limiter, BookMyShow.",
  },
  "/syllabus/hld": {
    title: "System Design (HLD) Notes & Interview Prep",
    description:
      "High-level design notes for interviews: scaling, caching, sharding, queues, CAP trade-offs, plus walkthroughs of URL shortener, chat, feed and file storage systems.",
  },
  "/syllabus/os": {
    title: "Operating Systems Notes & Interview Questions",
    description:
      "Complete OS notes for placement prep: processes, threads, CPU scheduling numericals, deadlock, paging, virtual memory and page replacement, with interview questions.",
  },
  "/syllabus/dbms": {
    title: "DBMS Notes & Interview Questions for Placement",
    description:
      "DBMS notes for placement prep: ER models, keys, normalisation to BCNF, ACID, isolation levels, concurrency control and indexing, with quizzes and interview questions.",
  },
  "/syllabus/cn": {
    title: "Computer Networks Notes & Interview Questions",
    description:
      "Computer networks notes for placements: OSI and TCP/IP layers, TCP vs UDP, handshake, subnetting, routing, DNS, HTTPS and TLS — plus the classic URL walkthrough question.",
  },
  "/syllabus/oops": {
    title: "OOP Notes & Interview Questions for Freshers",
    description:
      "OOP notes for placement interviews: four pillars, overloading vs overriding, abstract class vs interface, virtual functions, SOLID and small design questions with answers.",
  },
  "/syllabus/logical-reasoning": {
    title: "Logical Reasoning Notes & Practice Questions",
    description:
      "Logical reasoning notes for placement exams: series, coding-decoding, blood relations, directions, seating arrangement, syllogism and data sufficiency with shortcuts.",
  },
  "/syllabus/quantitative-aptitude": {
    title: "Quantitative Aptitude Notes, Formulas & Tricks",
    description:
      "Quantitative aptitude notes for placement tests: percentages, ratio, time and work, speed-distance, P&C, probability and data interpretation with formulas and shortcuts.",
  },
  "/syllabus/verbal-ability": {
    title: "Verbal Ability Notes & Practice for Placements",
    description:
      "Verbal ability notes for placement tests: reading comprehension, grammar rules, sentence correction, vocabulary, para jumbles and cloze tests with practice sets.",
  },
  "/syllabus/hr-interview": {
    title: "HR Interview Questions & Answers for Freshers",
    description:
      "HR interview preparation for freshers: self-introduction, strengths and weaknesses, why this company, salary expectations and STAR answers for behavioural questions.",
  },
  "/syllabus/company-tracks": {
    title: "Company-Wise Placement Preparation Tracks",
    description:
      "Company-wise placement tracks: round structure, topic weightage and study order for mass recruiters like TCS and Infosys and for product companies. Targeted prep.",
  },
  "/syllabus/ml": {
    title: "Machine Learning Notes & Interview Questions",
    description:
      "Machine learning notes for interviews: regression, trees, ensembles, SVM, clustering, bias-variance, regularisation, cross-validation and choosing the right metric.",
  },
  "/syllabus/data-science": {
    title: "Data Science Notes & Interview Preparation",
    description:
      "Data science notes for analyst interviews: statistics, hypothesis testing, data cleaning, EDA, SQL for analytics, pandas, visualisation and business case questions.",
  },
  "/syllabus/full-stack-web-development": {
    title: "Full Stack Web Development Course & Interview",
    description:
      "Full stack web development syllabus: HTML, CSS, JavaScript, React, Node, Express, MongoDB, auth and deployment, plus the JS and React interview questions asked.",
  },

  // ── Section 7b: Free revision courses ───────────────────────────────────
  "/courses/os-essentials": {
    title: "Free OS Notes for Placement Revision",
    description:
      "Free operating systems notes and MCQs: processes, threads, scheduling, deadlock, paging, virtual memory and disk scheduling. Quick revision before your interview.",
  },
  "/courses/dbms-essentials": {
    title: "Free DBMS Notes for Placement Revision",
    description:
      "Free DBMS notes and MCQs: ER models, keys, normalisation, ACID, isolation levels and indexing. A one-sitting revision pass before a technical interview.",
  },
  "/courses/computer-networks-essentials": {
    title: "Free Computer Networks Notes & Revision",
    description:
      "Free computer networks notes and MCQs: OSI layers, TCP vs UDP, handshake, subnetting, DNS, HTTP and HTTPS. Quick revision for placement technical rounds.",
  },
  "/courses/oops-essentials": {
    title: "Free OOP Notes & Interview Questions",
    description:
      "Free OOP revision notes and MCQs: encapsulation, inheritance, polymorphism, abstract class vs interface, SOLID and the OOP questions asked to freshers.",
  },
  "/courses/sql-essentials": {
    title: "Free SQL Notes & Query Practice",
    description:
      "Free SQL revision notes: joins, GROUP BY, subqueries, CTEs and window functions with the interview query patterns — second highest salary, top-N and duplicates.",
  },
  "/courses/dsa-essentials": {
    title: "Free DSA Notes & Pattern Revision",
    description:
      "Free DSA revision notes: complexity, array and string patterns, trees, graphs, recursion and DP families with templates and drills for coding rounds.",
  },
  "/courses/aptitude-essentials": {
    title: "Free Aptitude Notes, Formulas & Practice",
    description:
      "Free aptitude revision notes: percentages, ratio, averages, profit and loss, time and work, speed-distance and data interpretation with formulas and shortcuts.",
  },
  "/courses/pseudocode-essentials": {
    title: "Free Pseudocode Notes for TCS NQT Prep",
    description:
      "Free pseudocode revision for TCS NQT style tests: loop tracing, arrays, functions, recursion traces and output prediction with worked dry runs and MCQs.",
  },

  // ── Section 8: Paths ────────────────────────────────────────────────────
  "/paths/crack-faang": {
    title: "Crack FAANG Path - Complete Roadmap",
    description: "Complete path to crack FAANG interviews. DSA, system design, behavioral.",
  },
  "/paths/web-dev-job": {
    title: "Web Dev Job Path - Full-Stack Ready",
    description: "Full-stack web dev path. MERN, projects, interviews. Get hired as web dev.",
  },
  "/paths/data-analyst": {
    title: "Data Analyst Path - Analytics Ready",
    description: "Data analyst path: SQL, Excel, visualization, analytics. Land data analyst role.",
  },
  "/paths/ai-ml-engineer": {
    title: "AI/ML Engineer Path - Machine Learning",
    description: "AI/ML engineer path: Python, ML, deep learning, NLP. Become ML engineer.",
  },
  "/paths/sde-role": {
    title: "SDE Role Path - Software Engineer Ready",
    description: "SDE path: DSA, system design, coding. Become software engineer.",
  },
  "/paths/devops-cloud-engineer": {
    title: "DevOps Engineer Path - Cloud Ready",
    description: "DevOps path: Docker, Kubernetes, CI/CD, cloud. Become DevOps engineer.",
  },
  "/paths/mobile-developer": {
    title: "Mobile Developer Path - App Development",
    description: "Mobile dev path: Android, iOS, Flutter. Become mobile developer.",
  },
  "/paths/backend-engineer": {
    title: "Backend Engineer Path - Server-Side",
    description: "Backend engineer path: Node, databases, APIs, design. Become backend engineer.",
  },
  "/paths/service-company": {
    title: "Service Company Path - TCS, Infosys",
    description: "Service company path: aptitude, coding, HR. Get placed in TCS, Infosys, Wipro.",
  },

  // ── Section 9: Blog posts ───────────────────────────────────────────────
  "/blog/90-day-placement-roadmap": {
    title: "90-Day Placement Roadmap - Intensive",
    description: "Complete 90-day placement roadmap. DSA, system design, interviews. Get placed.",
  },
  "/blog/dsa-patterns-you-actually-need": {
    title: "DSA Patterns You Actually Need - Essential",
    description: "Essential DSA patterns for interviews. Master these 15 patterns. Ace coding rounds.",
  },
  "/blog/ats-resume-mistakes": {
    title: "ATS Resume Mistakes - Avoid These",
    description: "Common ATS resume mistakes to avoid. Optimize for ATS. Get past screening.",
  },
  "/blog/tell-me-about-yourself-without-sounding-rehearsed": {
    title: "Tell Me About Yourself - Natural Answer",
    description: 'How to answer "tell me about yourself" naturally. Impress interviewers.',
  },
  "/blog/system-design-for-freshers": {
    title: "System Design for Freshers - Beginner",
    description: "System design guide for freshers. Learn architecture, scalability, design.",
  },
  "/blog/aptitude-prep-in-30-days": {
    title: "Aptitude Prep in 30 Days - Quick Guide",
    description: "30-day aptitude preparation guide. Quantitative, logical, verbal. Exam ready.",
  },
  "/blog/zero-dsa-to-placement-ready": {
    title: "Zero to DSA to Placement Ready - Journey",
    description: "Complete journey from zero DSA to placement ready. Step-by-step guide.",
  },
  "/blog/why-students-fail-technical-interviews": {
    title: "Why Students Fail Technical Interviews",
    description: "Common reasons students fail technical interviews. Learn from mistakes.",
  },
  "/blog/off-campus-placements-guide": {
    title: "Off-Campus Placements Guide - Complete",
    description: "Complete guide to off-campus placements. Strategies, tips, resources.",
  },
  "/blog/best-dsa-sheets-for-placement-preparation-2026": {
    title: "Best DSA Sheets for Placement Prep 2026",
    description:
      "Striver A2Z, Love Babbar 450, NeetCode 150, Blind 75 compared. Pick the right DSA sheet for your timeline and level.",
  },
  "/blog/how-to-prepare-for-placement-in-3-months": {
    title: "Placement Prep in 3 Months - Week by Week",
    description:
      "A week-by-week 3-month placement preparation roadmap with daily targets for DSA, CS core, aptitude and mock interviews.",
  },

  // ── Section 10: Legal & info ────────────────────────────────────────────
  "/about-us": {
    title: "About CodeStudio - Our Mission",
    description: "Learn about CodeStudio. Our mission: empower students for placements.",
  },
  "/contact-us": {
    title: "Contact CodeStudio - Get in Touch",
    description: "Contact us for support, partnerships, feedback. We're here to help.",
  },
  "/privacy-policy": {
    title: "Privacy Policy - Data Protection",
    description: "CodeStudio privacy policy. How we protect your data. Read our commitment.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions - Legal Agreement",
    description: "CodeStudio terms and conditions. Read before using our platform.",
  },
  "/refund-policy": {
    title: "Refund Policy - Money-Back Guarantee",
    description: "CodeStudio refund policy. 30-day money-back guarantee. No questions asked.",
  },
  "/shipping-policy": {
    title: "Shipping Policy - Delivery Information",
    description: "Shipping policy for physical products. Fast, reliable delivery.",
  },
  "/disclaimer": {
    title: "Disclaimer - Legal Notice",
    description: "CodeStudio disclaimer. Important legal information. Read carefully.",
  },

  // ── Section 11: Additional ──────────────────────────────────────────────
  "/company-prep/virtusa": {
    title: "Virtusa Interview Questions - Practice",
    description: "Virtusa interview questions: DSA, system design, coding. Prepare for Virtusa.",
  },

  // ── Company pages (authoritative sheet — overrides the generated fallbacks)
  ...companySeoSpecs(),
};

function companyProblemSpecs(): Record<string, SeoSpec> {
  const rows: [string, string, string][] = [
    ["amazon", "Amazon", "Amazon interview questions: DSA, system design, behavioral. Real problems asked. Prepare well."],
    ["google", "Google", "Google interview questions: algorithms, design, coding. Master Google's style."],
    ["microsoft", "Microsoft", "Microsoft interview questions: DSA, system design, OOP. Ace Microsoft interviews."],
    ["meta", "Meta", "Meta (Facebook) interview questions: coding, design, behavioral. Get prepared."],
    ["apple", "Apple", "Apple interview questions: algorithms, system design, coding. Master Apple's process."],
    ["netflix", "Netflix", "Netflix interview questions: DSA, system design, culture fit. Prepare strategically."],
    ["uber", "Uber", "Uber interview questions: coding, design, behavioral. Real problems from candidates."],
    ["adobe", "Adobe", "Adobe interview questions: DSA, design, OOP. Prepare for Adobe interviews."],
    ["linkedin", "LinkedIn", "LinkedIn interview questions: algorithms, design, behavioral. Master LinkedIn's style."],
    ["walmart", "Walmart", "Walmart interview questions: DSA, system design, coding. Prepare effectively."],
    ["salesforce", "Salesforce", "Salesforce interview questions: coding, design, behavioral. Get Salesforce ready."],
    ["flipkart", "Flipkart", "Flipkart interview questions: DSA, system design, coding. Indian tech giant."],
    ["paytm", "Paytm", "Paytm interview questions: DSA, design, behavioral. Indian fintech leader."],
    ["zoho", "Zoho", "Zoho interview questions: coding, design, problem-solving. Zoho interview prep."],
    ["tcs", "TCS", "TCS interview questions: aptitude, coding, HR. Service company interview prep."],
    ["infosys", "Infosys", "Infosys interview questions: aptitude, coding, behavioral. Service company prep."],
    ["wipro", "Wipro", "Wipro interview questions: aptitude, coding, HR. Service company interview guide."],
  ];
  return Object.fromEntries(
    rows.map(([slug, name, description]) => [
      `/company-problems/${slug}`,
      { title: `${name} Interview Questions - Practice`, description },
    ]),
  );
}

export function getSeoSpec(pathname: string): SeoSpec | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return SEO_SPEC[clean];
}
