// Hiring-segment metadata used to filter and enrich the /company-problems directory.
// Data source: 2026 fresher hiring landscape (on/off-campus routes, typical roles, packages, peak months).

export const COMPANY_SEGMENTS = [
  "Big Tech / Product",
  "Indian Unicorn",
  "Finance & Quant",
  "IT Services (Mass Hiring)",
  "Consulting / Big 4",
] as const;

export type CompanySegment = (typeof COMPANY_SEGMENTS)[number];

export interface CompanyHiringMeta {
  segment: CompanySegment;
  campus: string;
  roles: string;
  package: string;
  peak: string;
}

export const segmentColors: Record<CompanySegment, string> = {
  "Big Tech / Product": "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  "Indian Unicorn": "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
  "Finance & Quant": "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  "IT Services (Mass Hiring)":
    "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  "Consulting / Big 4": "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
};

const bigTech = (roles: string, pkg: string, campus = "On + Off campus"): CompanyHiringMeta => ({
  segment: "Big Tech / Product",
  campus,
  roles,
  package: pkg,
  peak: "Aug–Nov (intern + full-time university hiring)",
});

const unicorn = (roles: string, pkg: string): CompanyHiringMeta => ({
  segment: "Indian Unicorn",
  campus: "On + Off campus",
  roles,
  package: pkg,
  peak: "Aug–Oct drives, Nov final push",
});

const itServices = (roles: string, pkg: string): CompanyHiringMeta => ({
  segment: "IT Services (Mass Hiring)",
  campus: "On + Off campus (high volume)",
  roles,
  package: pkg,
  peak: "Feb–Mar test windows, Aug–Nov drives",
});

const finance = (roles: string, pkg: string, campus = "On + Off campus"): CompanyHiringMeta => ({
  segment: "Finance & Quant",
  campus,
  roles,
  package: pkg,
  peak: "Aug–Oct summer analyst, Oct–Nov full-time",
});

const consulting = (roles: string, pkg: string): CompanyHiringMeta => ({
  segment: "Consulting / Big 4",
  campus: "On + Off campus",
  roles,
  package: pkg,
  peak: "Sep–Nov consulting cycle",
});

export const companyHiringMeta: Record<string, CompanyHiringMeta> = {
  // Big tech / product
  google: bigTech("SWE Intern, SWE University Hire (L3)", "₹25–50+ LPA · intern ₹1.5–2.2L/mo"),
  microsoft: bigTech("SWE Intern (Explore/Engage), SWE University Grad", "₹30–55 LPA · intern ₹1.2–2L/mo"),
  amazon: bigTech("SDE Intern, SDE-I, Cloud Support Associate", "₹24–45 LPA · intern ~₹1.2L/mo"),
  meta: bigTech("SWE Intern, SWE University Hire", "₹35–60+ LPA · intern ₹1.8–2.4L/mo", "Mostly off-campus + select campuses"),
  apple: bigTech("Software Engineer, SWE Intern", "₹25–45 LPA"),
  netflix: bigTech("Software Engineer (rare fresher hiring)", "₹40–70 LPA"),
  adobe: bigTech("MTS (Member of Technical Staff), Full-Stack Engineer", "₹25–45 LPA"),
  salesforce: bigTech("AMTS, Solution Engineer", "₹22–40 LPA"),
  oracle: bigTech("Software Developer 1, Applications Engineer", "₹12–25 LPA"),
  uber: bigTech("SDE-I, Data Scientist", "₹22–40 LPA", "Mostly off-campus + top campuses"),
  atlassian: bigTech("Graduate Engineer, SDE-I", "₹28–45 LPA"),
  walmart: bigTech("SDE-I, Data Engineer (Walmart Global Tech)", "₹20–35 LPA"),
  linkedin: bigTech("Software Engineer, SWE Intern", "₹30–55 LPA"),
  samsung: bigTech("Software Engineer (SRI-B / SRI-D)", "₹12–30 LPA"),
  nvidia: bigTech("System Software Engineer, Deep Learning Engineer", "₹25–50 LPA"),
  qualcomm: bigTech("Engineer Trainee, SoC Design, SWE", "₹22–38 LPA"),
  cisco: bigTech("Software Engineer, Consulting Engineer", "₹15–28 LPA"),

  // Indian unicorns
  flipkart: unicorn("SDE-1, PM Intern, Data Analyst (GRiD / Runway)", "₹18–32 LPA · intern ₹80k–1.2L/mo"),
  swiggy: unicorn("SDE-1, SDET, Product Analyst", "₹16–30 LPA"),
  zomato: unicorn("SDE-1, Product Analyst, Ops", "₹14–28 LPA"),
  "flipkart-prep": unicorn("GRiD / SDE-1, Runway, PM Intern, Data Analyst", "₹18–32 LPA · intern ₹80k–1.2L/mo"),
  "swiggy-prep": unicorn("SDE-1, SDET, Product Analyst", "₹16–30 LPA"),
  "zomato-blinkit-prep": unicorn("SDE-1, Product Analyst, Operations", "₹14–28 LPA"),
  meesho: unicorn("SDE-1", "₹18–30 LPA"),
  phonepe: unicorn("SDE-1, Product Analyst, Data Science", "₹18–30 LPA"),
  razorpay: unicorn("SDE-1, Junior Analyst", "₹16–28 LPA"),
  cred: unicorn("SDE-1, Growth, Data", "₹20–35 LPA"),
  paytm: unicorn("SDE-1, Data Analyst", "₹12–24 LPA"),
  zoho: unicorn("Member Technical Staff, Software Developer", "₹6–10 LPA"),
  freshworks: unicorn("Associate Software Engineer", "₹10–20 LPA"),
  myntra: unicorn("SDE-1", "₹16–28 LPA"),
  groww: unicorn("SDE-1, PM, Growth", "₹18–28 LPA"),
  zerodha: unicorn("Software Engineer", "₹14–25 LPA"),
  "myntra-prep": unicorn("SDE-1 (Backend / Frontend)", "₹16–28 LPA"),
  "meesho-prep": unicorn("SDE-1", "₹18–30 LPA"),
  "phonepe-prep": unicorn("SDE-1, Product Analyst, Data Science", "₹18–30 LPA"),
  "razorpay-prep": unicorn("SDE-1, Junior Analyst", "₹16–28 LPA"),
  "cred-prep": unicorn("SDE-1, Growth, Data", "₹20–35 LPA"),
  "postman-prep": unicorn("Associate Software Engineer", "₹18–28 LPA"),
  "ola-krutrim-prep": unicorn("SDE-1, ML Engineer", "₹16–32 LPA"),
  "makemytrip-prep": unicorn("SDE-1, Product Analyst", "₹14–26 LPA"),
  "nykaa-prep": unicorn("Software Engineer, Analytics", "₹12–24 LPA"),
  "delhivery-prep": unicorn("SWE, Data Analyst", "₹12–24 LPA"),
  "groww-prep": finance("SDE-1, Product Manager, Growth", "₹18–28 LPA"),
  "zerodha-prep": finance("Software Engineer", "₹14–25 LPA"),
  "google-prep": bigTech("SWE Intern, SWE University Hire (L3)", "₹25–50+ LPA · intern ₹1.5–2.2L/mo"),
  "microsoft-prep": bigTech("SWE Intern (Explore/Engage), SWE University Grad", "₹30–55 LPA · intern ₹1.2–2L/mo"),

  // Finance & quant
  "goldman-sachs": finance("Engineering Summer Analyst, Full-time Analyst / SWE", "₹25–45 LPA · intern ₹1–1.6L/mo"),
  "morgan-stanley": finance("Technology Summer Analyst, SWE", "₹20–35 LPA"),
  "jp-morgan": finance("Technology Summer Analyst, Full-time Analyst", "₹22–35 LPA"),
  "de-shaw": finance("SWE, Quant Analyst", "₹30–50+ LPA", "Mostly off-campus + select campuses"),
  "jane-street": finance("Software Developer, Quant Trader", "₹60+ LPA", "Off-campus"),
  optiver: finance("Graduate SWE, Trader", "₹50+ LPA", "Off-campus"),
  arcesium: finance("Software Engineer", "₹22–32 LPA"),
  barclays: finance("Technology Analyst", "₹12–22 LPA"),

  // IT services
  tcs: itServices("Ninja, Digital, Prime (via NQT)", "₹3.5–12 LPA"),
  infosys: itServices("Systems Engineer, DSE, Specialist Programmer", "₹6.25–21 LPA"),
  wipro: itServices("Project Engineer, Junior Associate SE (Elite NLTH / Turbo)", "₹3.5–8 LPA"),
  cognizant: itServices("GenC, GenC Next, GenC Pro", "₹4–9 LPA"),
  accenture: itServices("ASE, AASC, Advanced App Engineer", "₹4.5–11 LPA"),
  hcltech: itServices("GET, TechBee", "₹3.5–6 LPA"),
  "tech-mahindra": itServices("Associate Software Engineer, Supercoder", "₹3.3–6.5 LPA"),
  ltimindtree: itServices("Graduate Engineer Trainee", "₹4–7 LPA"),
  capgemini: itServices("Analyst, Software Engineer", "₹4–7.5 LPA"),
  mphasis: itServices("Software Engineer Trainee", "₹4–6 LPA"),
  "ntt-data": itServices("Software Engineer Associate", "₹4.5–7 LPA"),
  dxc: itServices("Associate Professional, Apprentice", "₹3.5–5.5 LPA"),
  virtusa: itServices("Regular Coder, Super Coder", "₹3.5–7 LPA"),

  // Consulting
  deloitte: consulting("Analyst, Business Technology Analyst", "₹7–12 LPA"),
  ey: consulting("Technology Consulting, Analyst, Cyber Trainee", "₹6–11 LPA"),
  pwc: consulting("Associate Consultant, Tech Analyst", "₹6–11 LPA"),
  kpmg: consulting("Consultant, Analyst", "₹6–10 LPA"),
  "zs-associates": consulting("Business Technology Solutions Associate", "₹9–14 LPA"),
  thoughtworks: consulting("Graduate Consultant Developer", "₹8–14 LPA"),
};

const tierFallback: Record<string, CompanySegment> = {
  FAANG: "Big Tech / Product",
  Product: "Big Tech / Product",
  Startup: "Indian Unicorn",
  "Indian IT": "IT Services (Mass Hiring)",
  "IT Services": "IT Services (Mass Hiring)",
  "Consulting / IT Services": "IT Services (Mass Hiring)",
};

export function getCompanySegment(slug: string, tier?: string): CompanySegment {
  return companyHiringMeta[slug]?.segment ?? tierFallback[tier ?? ""] ?? "Big Tech / Product";
}

export function getHiringMeta(slug: string): CompanyHiringMeta | undefined {
  return companyHiringMeta[slug];
}
