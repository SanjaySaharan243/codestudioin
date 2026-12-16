/**
 * Lightweight homepage summaries of featured company prep pages, so the
 * homepage does not load every company's full exam pattern.
 * examPrepFeatured.test.ts keeps these in sync with examPrepCompanies.
 */
export interface FeaturedCompanySummary {
  slug: string;
  name: string;
  domain: string;
  brandColor: string;
  category: string;
  intro: string;
  roundCount: number;
  rounds: string[];
}

export const examPrepCompanyCount = 30;

export const featuredCompanySummaries: FeaturedCompanySummary[] = [
  {
    "slug": "tcs",
    "name": "TCS",
    "domain": "tcs.com",
    "brandColor": "#0070C0",
    "category": "IT Services",
    "intro": "TCS hires freshers through the National Qualifier Test (NQT) on TCS iON — a single integrated test with a Foundation part (Numerical, Verbal, Reasoning) and an Advanced part (Advanced Quant/Reasoning + Coding) that together decide whether you're mapped to Ninja, Digital or Prime. This guide covers the full section-wise pattern, syllabus, role-wise interview expectations, PYQ-style questions, ready code, SQL/DBMS/OOP revision and a week-by-week roadmap.",
    "roundCount": 5,
    "rounds": [
      "Part A — Numerical Ability",
      "Part A — Verbal Ability",
      "Part A — Reasoning Ability"
    ]
  },
  {
    "slug": "infosys",
    "name": "Infosys",
    "domain": "infosys.com",
    "brandColor": "#007CC3",
    "category": "IT Services",
    "intro": "Infosys runs two distinct hiring tracks: Systems Engineer (SE) usually starts with a 100-minute aptitude, verbal, pseudocode and puzzle assessment, while Digital Specialist Engineer (DSE) and Specialist Programmer (SP) are selected mainly through a long coding assessment (typically 3 problems in 3 hours) followed by live technical interviews. This guide covers the exact section-wise pattern, full syllabus with formulas, representative questions, ready code, SQL/DBMS/OOP revision and an 8-week roadmap. The official assessment email always overrides any public preparation resource, including this guide.",
    "roundCount": 6,
    "rounds": [
      "SE — Logical Reasoning",
      "SE — Mathematical Ability",
      "SE — Verbal Ability"
    ]
  },
  {
    "slug": "wipro",
    "name": "Wipro",
    "domain": "wipro.com",
    "brandColor": "#341F6B",
    "category": "IT Services",
    "intro": "Wipro hires through two closely related tracks — Elite NLTH for Project Engineers and Turbo for Junior Associate Software Engineers. Both share a similar backbone: an aptitude block covering quant, logical and verbal reasoning, a written communication (essay) task, and a two-problem coding round, followed by a technical and HR interview (sometimes with a voice/communication assessment). This guide covers the exact section split, syllabus, formulas, previous-year questions, ready-to-use code and a 6-week roadmap.",
    "roundCount": 5,
    "rounds": [
      "Quantitative Ability",
      "Logical Reasoning",
      "Verbal Ability"
    ]
  },
  {
    "slug": "cognizant",
    "name": "Cognizant Technology Solutions",
    "domain": "cognizant.com",
    "brandColor": "#1B4CA1",
    "category": "Indian IT",
    "intro": "Everything you need for the Cognizant hiring process across PAN India: eligibility rules for GenC PAT (₹4 LPA), GenC Pro (₹5.4 LPA) and GenC Next (₹6.75 LPA), both reported aptitude formats, the three technical clusters (Java+SQL+Web UI, Python+SQL+Cloud, C#+SQL+Web UI), repeated coding and SQL patterns, and full technical + HR interview preparation.",
    "roundCount": 7,
    "rounds": [
      "Registration & PPT",
      "Communication Assessment",
      "Aptitude (Pattern A)"
    ]
  },
  {
    "slug": "accenture",
    "name": "Accenture",
    "domain": "accenture.com",
    "brandColor": "#A100FF",
    "category": "Consulting / IT Services",
    "intro": "Accenture's hiring process runs on HirePro across four rounds — a 90-minute cognitive + technical MCQ test, a 45-minute coding round, a 30-minute AI communication assessment and a combined technical + HR interview. This guide breaks down every section, the role-wise coding difficulty for ASE, AASC and AEH, previous-year question patterns, formulas, ready code in Python and C++, and a week-by-week plan.",
    "roundCount": 4,
    "rounds": [
      "Round 1 — Cognitive & Technical Assessment",
      "Round 2 — Coding Assessment",
      "Round 3 — Communication Assessment"
    ]
  },
  {
    "slug": "capgemini",
    "name": "Capgemini",
    "domain": "capgemini.com",
    "brandColor": "#0070AD",
    "category": "IT Services",
    "intro": "Capgemini's fresher hiring for Analyst and Software Engineer runs through a shared online assessment — technical MCQs and pseudocode, an English communication test, game-based cognitive ability, a PowerSkills behavioural section and two coding problems — followed by a technical interview and an HR interview. Role and package depend on your performance across every stage, not just clearing the cutoff. This guide covers every section, the syllabus, representative questions, ready code, SQL/OOP/OS revision and a week-by-week plan.",
    "roundCount": 7,
    "rounds": [
      "Round 1 — Technical MCQs & Pseudocode",
      "Round 2 — English Communication",
      "Round 3 — Game-based Cognitive Ability"
    ]
  },
  {
    "slug": "google-prep",
    "name": "Google",
    "domain": "google.com",
    "brandColor": "#4285F4",
    "category": "Big Tech / Product",
    "intro": "Preparing for Google requires high-bar DSA and problem-solving skills. The process for Interns and L3 University Hires involves rigorous coding interviews, algorithmic depth, and for L3, lightweight system design and the famous 'Googliness' behavioural evaluation. Use the patterns and roadmap below to structure your prep.",
    "roundCount": 5,
    "rounds": [
      "SWE Intern · Technical Interviews",
      "L3 · Technical Phone Screen",
      "L3 · On-site Coding"
    ]
  },
  {
    "slug": "microsoft-prep",
    "name": "Microsoft",
    "domain": "microsoft.com",
    "brandColor": "#00A4EF",
    "category": "Big Tech / Product",
    "intro": "Microsoft's hiring process for students and recent graduates focuses on strong DSA, clean coding, problem-solving, and alignment with their growth mindset culture. While Intern roles (Explore/Engage) prioritise learning potential and fundamentals, University Graduate roles include design and deep behavioural evaluation through the 'As Appropriate' (AA) round.",
    "roundCount": 6,
    "rounds": [
      "SWE Intern · Online Assessment",
      "SWE Intern · Technical Interviews (x2)",
      "University Graduate · Online Assessment"
    ]
  },
  {
    "slug": "flipkart-prep",
    "name": "Flipkart",
    "domain": "flipkart.com",
    "brandColor": "#2874F0",
    "category": "Indian Unicorn",
    "intro": "Flipkart does not run one common fresher exam. GRiD/SDE-1 is heavily DSA and design oriented, Runway is an early-career DSA program, and PM Internship and Data Analyst assessments lean on aptitude, product/business thinking, SQL and case analysis. Prepare for each program separately using the structures, syllabus and question banks below.",
    "roundCount": 8,
    "rounds": [
      "SDE-1 · Online coding assessment",
      "SDE-1 · Technical interview 1",
      "SDE-1 · Technical interview 2"
    ]
  }
];
