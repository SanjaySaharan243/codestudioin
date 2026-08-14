/**
 * Authoritative SEO metadata for the 29 company interview-prep pages.
 * Wording is exact — do not paraphrase titles, descriptions or H1s.
 *
 * `canonical` is always absolute and self-referencing, except the secondary
 * Flipkart page (/company-problems/flipkart) which consolidates onto the
 * primary /company-prep/flipkart-prep page.
 */
export interface CompanySeoEntry {
  company: string;
  path: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  canonical: string;
  h1: string;
}

const SITE = "https://codestudio.pro";

const rows: Omit<CompanySeoEntry, "canonical" | "h1"> &
  Record<never, never> extends never
  ? never
  : never = undefined as never;
void rows;

type Row = {
  company: string;
  path: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  /** Only set when the canonical is not self-referencing. */
  canonicalPath?: string;
  /** Only set when the H1 differs from `${company} Interview Questions & Placement Prep (2026)`. */
  h1?: string;
};

const ROWS: Row[] = [
  {
    company: "Virtusa",
    path: "/company-prep/virtusa",
    title: "Virtusa Interview Questions 2026 - Exam & Prep | CodeStudio",
    metaDescription:
      "Crack Virtusa placement with topic-wise DSA questions, exam pattern, and role-specific prep for Regular Coder and Super Coder tracks. Packages ₹3.5–7 LPA.",
    primaryKeyword: "virtusa interview questions",
  },
  {
    company: "Cognizant",
    path: "/company-prep/cognizant",
    title: "Cognizant Interview Questions 2026 - GenC Prep | CodeStudio",
    metaDescription:
      "Prepare for Cognizant GenC, GenC Next, and GenC Pro with aptitude questions, coding rounds, and interview tips. Packages ₹4–9 LPA.",
    primaryKeyword: "cognizant interview questions",
  },
  {
    company: "Accenture",
    path: "/company-prep/accenture",
    title: "Accenture Interview Questions 2026 - ASE & AASC Prep | CodeStudio",
    metaDescription:
      "Ace Accenture placement with role-wise prep for ASE, AASC, and Advanced App Engineer. Aptitude, coding, and HR rounds covered. Packages ₹4.5–11 LPA.",
    primaryKeyword: "accenture interview questions",
  },
  {
    company: "TCS",
    path: "/company-prep/tcs",
    title: "TCS Interview Questions 2026 - NQT Ninja & Digital | CodeStudio",
    metaDescription:
      "Complete TCS NQT prep: Ninja, Digital, and Prime tracks. Aptitude syllabus, coding questions, and exam pattern for 2026 placements. Packages ₹3.5–12 LPA.",
    primaryKeyword: "tcs interview questions",
  },
  {
    company: "Infosys",
    path: "/company-prep/infosys",
    title: "Infosys Interview Questions 2026 - DSE & SP Prep | CodeStudio",
    metaDescription:
      "Prepare for Infosys Systems Engineer, DSE, and Specialist Programmer roles. 9 curated questions, aptitude tips, and interview strategies. Packages ₹6.25–21 LPA.",
    primaryKeyword: "infosys interview questions",
  },
  {
    company: "Wipro",
    path: "/company-prep/wipro",
    title: "Wipro Interview Questions 2026 - Elite NLTH Prep | CodeStudio",
    metaDescription:
      "Crack Wipro Elite NLTH and Turbo with aptitude, verbal, and coding prep. 9 curated questions for Project Engineer and Junior Associate roles. Packages ₹3.5–8 LPA.",
    primaryKeyword: "wipro interview questions",
  },
  {
    company: "HCLTech",
    path: "/company-prep/hcltech",
    title: "HCLTech Interview Questions 2026 - GET Prep | CodeStudio",
    metaDescription:
      "Prepare for HCLTech GET and TechBee roles with aptitude, technical, and HR interview questions. Complete placement guide. Packages ₹3.5–6 LPA.",
    primaryKeyword: "hcl interview questions",
  },
  {
    company: "Tech Mahindra",
    path: "/company-prep/tech-mahindra",
    title: "Tech Mahindra Interview Questions 2026 - ASE Prep | CodeStudio",
    metaDescription:
      "Crack Tech Mahindra Associate Software Engineer and Supercoder placement with aptitude, coding, and HR prep. Packages ₹3.3–6.5 LPA.",
    primaryKeyword: "tech mahindra interview questions",
  },
  {
    company: "LTIMindtree",
    path: "/company-prep/ltimindtree",
    title: "LTIMindtree Interview Questions 2026 - GET Prep | CodeStudio",
    metaDescription:
      "Prepare for LTIMindtree Graduate Engineer Trainee placement with aptitude, coding, and interview tips. Full prep guide. Packages ₹4–7 LPA.",
    primaryKeyword: "ltimindtree interview questions",
  },
  {
    company: "Capgemini",
    path: "/company-prep/capgemini",
    title: "Capgemini Interview Questions 2026 - Analyst Prep | CodeStudio",
    metaDescription:
      "Ace Capgemini placement for Analyst and Software Engineer roles. Aptitude, pseudocode, essay, and technical interview prep. Packages ₹4–7.5 LPA.",
    primaryKeyword: "capgemini interview questions",
  },
  {
    company: "Mphasis",
    path: "/company-prep/mphasis",
    title: "Mphasis Interview Questions 2026 - SET Prep | CodeStudio",
    metaDescription:
      "Crack Mphasis Software Engineer Trainee placement with aptitude, coding, and HR interview questions. Complete 2026 prep guide. Packages ₹4–6 LPA.",
    primaryKeyword: "mphasis interview questions",
  },
  {
    company: "NTT DATA",
    path: "/company-prep/ntt-data",
    title: "NTT DATA Interview Questions 2026 - SEA Prep | CodeStudio",
    metaDescription:
      "Prepare for NTT DATA Software Engineer Associate placement with aptitude, technical, and HR rounds. Full 2026 guide. Packages ₹4.5–7 LPA.",
    primaryKeyword: "ntt data interview questions",
  },
  {
    company: "DXC Technology",
    path: "/company-prep/dxc",
    title: "DXC Technology Interview Questions 2026 - Prep Guide | CodeStudio",
    metaDescription:
      "Crack DXC Technology Associate Professional placement with aptitude, technical, and HR interview prep. Full 2026 guide. Packages ₹3.5–5.5 LPA.",
    primaryKeyword: "dxc technology interview questions",
  },
  {
    company: "Flipkart",
    path: "/company-prep/flipkart-prep",
    title: "Flipkart Interview Questions 2026 - SDE-1 & GRiD Prep | CodeStudio",
    metaDescription:
      "Crack Flipkart GRiD and SDE-1 with 20+ DSA questions, system design prep, and interview tips. Packages ₹18–32 LPA, intern ₹80k–1.2L/mo.",
    primaryKeyword: "flipkart interview questions",
  },
  {
    company: "Swiggy",
    path: "/company-prep/swiggy-prep",
    title: "Swiggy Interview Questions 2026 - SDE-1 Prep Guide | CodeStudio",
    metaDescription:
      "Prepare for Swiggy SDE-1, SDET, and Product Analyst roles with DSA questions, system design, and interview tips. Packages ₹16–30 LPA.",
    primaryKeyword: "swiggy interview questions",
  },
  {
    company: "Zomato & Blinkit",
    path: "/company-prep/zomato-blinkit-prep",
    title: "Zomato Interview Questions 2026 - SDE-1 & Blinkit Prep | CodeStudio",
    metaDescription:
      "Crack Zomato and Blinkit SDE-1 interviews with DSA questions, system design, and product analyst prep. Packages ₹14–28 LPA.",
    primaryKeyword: "zomato interview questions",
  },
  {
    company: "Paytm",
    path: "/company-problems/paytm",
    title: "Paytm Interview Questions 2026 - SDE-1 DSA Prep | CodeStudio",
    metaDescription:
      "Practice 18 curated Paytm DSA interview questions for SDE-1 and Data Analyst roles. Full prep guide with tips. Packages ₹12–24 LPA.",
    primaryKeyword: "paytm interview questions",
  },
  {
    company: "Zoho",
    path: "/company-problems/zoho",
    title: "Zoho Interview Questions 2026 - MTS & Dev Prep | CodeStudio",
    metaDescription:
      "Crack Zoho Member Technical Staff and Software Developer interviews with 12 curated questions, coding rounds, and prep tips. Packages ₹6–10 LPA.",
    primaryKeyword: "zoho interview questions",
  },
  {
    company: "Amazon",
    path: "/company-problems/amazon",
    title: "Amazon Interview Questions 2026 - SDE-1 DSA Prep | CodeStudio",
    metaDescription:
      "Practice 78 curated Amazon SDE-1 DSA questions, Leadership Principles prep, and system design tips. Packages ₹24–45 LPA, intern ~₹1.2L/mo.",
    primaryKeyword: "amazon interview questions",
  },
  {
    company: "Google",
    path: "/company-problems/google",
    title: "Google Interview Questions 2026 - SWE DSA Prep | CodeStudio",
    metaDescription:
      "Practice 59 curated Google SWE DSA questions, coding interview strategies, and system design prep. Packages ₹25–50+ LPA, intern ₹1.5–2.2L/mo.",
    primaryKeyword: "google interview questions",
  },
  {
    company: "Microsoft",
    path: "/company-problems/microsoft",
    title: "Microsoft Interview Questions 2026 - SWE DSA Prep | CodeStudio",
    metaDescription:
      "Practice 62 curated Microsoft SWE DSA questions, behavioral prep, and system design tips. Packages ₹30–55 LPA, intern ₹1.2–2L/mo.",
    primaryKeyword: "microsoft interview questions",
  },
  {
    company: "Meta",
    path: "/company-problems/meta",
    title: "Meta Interview Questions 2026 - SWE DSA Prep | CodeStudio",
    metaDescription:
      "Practice 63 curated Meta SWE DSA questions, system design, and behavioral interview prep. Packages ₹35–60+ LPA, intern ₹1.8–2.4L/mo.",
    primaryKeyword: "meta interview questions",
  },
  {
    company: "Apple",
    path: "/company-problems/apple",
    title: "Apple Interview Questions 2026 - SWE DSA Prep | CodeStudio",
    metaDescription:
      "Practice 61 curated Apple Software Engineer DSA questions with interview tips and system design prep. Packages ₹25–45 LPA.",
    primaryKeyword: "apple interview questions",
  },
  {
    company: "Netflix",
    path: "/company-problems/netflix",
    title: "Netflix Interview Questions 2026 - SWE DSA Prep | CodeStudio",
    metaDescription:
      "Practice 50 curated Netflix Software Engineer DSA questions, system design, and culture fit prep. Packages ₹40–70 LPA.",
    primaryKeyword: "netflix interview questions",
  },
  {
    company: "Uber",
    path: "/company-problems/uber",
    title: "Uber Interview Questions 2026 - SDE-1 DSA Prep | CodeStudio",
    metaDescription:
      "Practice 62 curated Uber SDE-1 DSA questions with system design and behavioral interview tips. Packages ₹22–40 LPA.",
    primaryKeyword: "uber interview questions",
  },
  {
    company: "Adobe",
    path: "/company-problems/adobe",
    title: "Adobe Interview Questions 2026 - MTS DSA Prep | CodeStudio",
    metaDescription:
      "Practice 57 curated Adobe MTS DSA questions with system design and full-stack interview tips. Packages ₹25–45 LPA.",
    primaryKeyword: "adobe interview questions",
  },
  {
    company: "LinkedIn",
    path: "/company-problems/linkedin",
    title: "LinkedIn Interview Questions 2026 - SWE DSA Prep | CodeStudio",
    metaDescription:
      "Practice 58 curated LinkedIn Software Engineer DSA questions with system design and behavioral prep. Packages ₹30–55 LPA.",
    primaryKeyword: "linkedin interview questions",
  },
  {
    company: "Walmart",
    path: "/company-problems/walmart",
    title: "Walmart Interview Questions 2026 - SDE-1 DSA Prep | CodeStudio",
    metaDescription:
      "Practice 70 curated Walmart Global Tech SDE-1 DSA questions with system design and interview tips. Packages ₹20–35 LPA.",
    primaryKeyword: "walmart interview questions",
  },
  {
    company: "Salesforce",
    path: "/company-problems/salesforce",
    title: "Salesforce Interview Questions 2026 - AMTS DSA Prep | CodeStudio",
    metaDescription:
      "Practice 64 curated Salesforce AMTS and Solution Engineer DSA questions with system design prep. Packages ₹22–40 LPA.",
    primaryKeyword: "salesforce interview questions",
  },
  // Secondary Flipkart page — consolidates onto the primary prep page.
  {
    company: "Flipkart",
    path: "/company-problems/flipkart",
    title: "Flipkart Interview Questions 2026 - SDE-1 & GRiD Prep | CodeStudio",
    metaDescription:
      "Crack Flipkart GRiD and SDE-1 with 20+ DSA questions, system design prep, and interview tips. Packages ₹18–32 LPA, intern ₹80k–1.2L/mo.",
    primaryKeyword: "flipkart interview questions",
    canonicalPath: "/company-prep/flipkart-prep",
  },
];

export const COMPANY_SEO: Record<string, CompanySeoEntry> = Object.fromEntries(
  ROWS.map((r) => [
    r.path,
    {
      company: r.company,
      path: r.path,
      title: r.title,
      metaDescription: r.metaDescription,
      primaryKeyword: r.primaryKeyword,
      canonical: `${SITE}${r.canonicalPath ?? r.path}`,
      h1: r.h1 ?? `${r.company} Interview Questions & Placement Prep (2026)`,
    },
  ]),
);

/** Lookup for a route path, tolerating a trailing slash. */
export function getCompanySeo(pathname: string): CompanySeoEntry | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return COMPANY_SEO[clean];
}
