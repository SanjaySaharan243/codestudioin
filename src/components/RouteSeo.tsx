import { Seo, breadcrumbLd, organizationLd } from "@/components/Seo";
import { useLocation } from "react-router-dom";
// Slim title maps only — importing the full course/company data sets here would
// pull hundreds of KB into the bundle that every single page has to download.
import {
  seoCompanyNames,
  seoRoadmapTitles,
  seoSheetMeta,
  seoCourseTitles,
} from "@/data/seoSlugTitles";
import { getSeoSpec } from "@/data/seoMeta";

interface Meta {
  title: string;
  description: string;
  noindex?: boolean;
  /** Set when this route consolidates onto another URL. */
  canonical?: string;
}

/** Routes that render their own <Seo>/<Helmet> — skipped here to avoid duplicates. */
const SELF_MANAGED = [/^\/blog\/[^/]+$/, /^\/announcements$/, /^\/resume-interview-kit$/, /^\/company-prep\/[^/]+$/];


const STATIC_META: Record<string, Meta> = {
  "/": {
    title: "CodeStudio | Crack Your Next Tech Interview",
    description:
      "All-in-one placement prep for B.Tech CSE students — DSA sheets, company-wise problems, mock interviews, resume review and daily hiring alerts.",
  },
  "/dsa-practice": {
    title: "DSA 101 Practice Sheet",
    description:
      "Work through the DSA 101 sheet: curated arrays, strings, trees, graphs and DP problems with difficulty filters and progress tracking.",
  },
  "/dsa-sheets": {
    title: "Curated DSA Sheets",
    description:
      "Every popular DSA sheet in one place — Striver, Blind 75, Love Babbar and more, with progress tracking and direct problem links.",
  },
  "/blog": {
    title: "Placement Prep Blog",
    description:
      "Guides on DSA roadmaps, resume writing, HR interviews, full-stack careers and system design for Indian tech freshers.",
  },
  "/roadmaps": {
    title: "Tech Career Roadmaps",
    description:
      "Step-by-step roadmaps for DSA, full stack, backend, data science, DevOps and more — pick a path that matches your timeline.",
  },
  "/premium-vault": {
    title: "Premium Vault — 17 Placement Courses",
    description:
      "Unlock 17 structured placement courses covering DSA, DBMS, OS, CN, OOP, system design, aptitude and HR interviews from ₹499.",
  },
  "/premium": {
    title: "Premium Vault — 17 Placement Courses",
    description:
      "Unlock 17 structured placement courses covering DSA, DBMS, OS, CN, OOP, system design, aptitude and HR interviews from ₹499.",
  },
  "/company-problems": {
    title: "Company-Wise Interview Problems",
    description:
      "Interview problems, rounds and preparation plans for Google, Amazon, Microsoft, TCS, Infosys and other top recruiters in India.",
  },
  "/resources": {
    title: "Free Placement Resources",
    description: "Handpicked free resources: cheat sheets, notes, templates and practice links for tech placement preparation.",
  },
  "/system-design": {
    title: "System Design for Freshers",
    description: "Learn low-level and high-level system design with fresher-friendly explanations, diagrams and interview questions.",
  },
  "/core-cs": {
    title: "Core CS Interview Questions",
    description: "260+ free OS, DBMS, computer networks and OOP interview questions with concise, interview-ready answers.",
  },
  "/projects": {
    title: "Resume-Worthy Project Ideas",
    description: "Project ideas with tech stacks and feature breakdowns that actually stand out on a fresher software resume.",
  },
  "/assessment": {
    title: "Placement Readiness Assessment",
    description: "Take a timed assessment across DSA, core CS and aptitude to find out exactly where your placement prep stands.",
  },
  "/skill-quiz": {
    title: "Tech Skill Quiz",
    description: "Quick topic-wise quizzes to test your DSA, core CS and programming fundamentals before interviews.",
  },
  "/interview-kits": {
    title: "Interview Preparation Kits",
    description: "Ready-made interview kits with question banks, answer frameworks and revision checklists for tech roles.",
  },
  "/ats-resumes": {
    title: "ATS-Friendly Resume Templates",
    description: "Free ATS-optimised resume templates and LaTeX files built for Indian tech fresher applications.",
  },
  "/mock-interviews": {
    title: "AI Mock Interviews",
    description: "Practise realistic technical and HR interviews with an AI interviewer and get a scored feedback report.",
  },
  "/resume-review": {
    title: "AI Resume Review",
    description: "Upload your resume and get an instant ATS score, keyword gaps and line-by-line improvements for tech roles.",
  },
  "/ai-tools": {
    title: "AI Career Tools",
    description: "AI mock interviews, resume review and personalised interview prep kits built for placement season.",
  },
  "/success-stories": {
    title: "Student Success Stories",
    description: "Real placement stories from students who cracked product and service company offers using CodeStudio.",
  },
  "/premium-resources": {
    title: "Premium Resources",
    description: "Exclusive notes, sheets and templates available to CodeStudio premium members.",
  },
  "/tracks/3-month": {
    title: "3-Month Placement Track",
    description: "An intensive 3-month placement plan with weekly DSA, core CS and project milestones plus AI coaching.",
  },
  "/tracks/6-month": {
    title: "6-Month Placement Track",
    description: "A balanced 6-month placement roadmap covering DSA, core CS, projects and interview practice week by week.",
  },
  "/tracks/1-year": {
    title: "1-Year Placement Track",
    description: "A complete 1-year preparation track that takes you from fundamentals to product-company interview ready.",
  },
  "/courses/c": { title: "C Programming Course", description: "Learn C from basics to pointers, structures and file handling with examples and practice questions." },
  "/courses/cpp": { title: "C++ Programming Course", description: "Master C++ fundamentals, OOP and STL with interview-focused examples and exercises." },
  "/courses/java": { title: "Java Programming Course", description: "Learn Java syntax, OOP, collections and exception handling with placement-oriented examples." },
  "/courses/python": { title: "Python Programming Course", description: "Learn Python from basics to OOP and libraries with hands-on examples for interviews." },
  "/courses/webdev": { title: "Web Development Course", description: "Learn HTML, CSS, JavaScript and modern front-end workflows through a structured beginner course." },
  "/courses/html": { title: "HTML & Web Basics Course", description: "Learn HTML, CSS, JavaScript and modern front-end workflows through a structured beginner course." },
  "/about-us": {
    title: "About CodeStudio",
    description: "CodeStudio is an Indian placement preparation platform helping B.Tech students crack tech interviews with structured content.",
  },
  "/contact-us": { title: "Contact Us", description: "Get in touch with the CodeStudio team for support, partnerships or feedback." },
  "/privacy-policy": { title: "Privacy Policy", description: "How CodeStudio collects, uses, stores and protects your personal data." },
  "/terms-and-conditions": { title: "Terms and Conditions", description: "The terms governing your use of CodeStudio's website, courses and paid services." },
  "/refund-policy": { title: "Refund Policy", description: "CodeStudio's refund eligibility, timelines and process for paid plans." },
  "/shipping-policy": { title: "Delivery Policy", description: "How digital course access is delivered after a successful CodeStudio purchase." },
  "/disclaimer": { title: "Disclaimer", description: "Important disclaimers about the educational content and outcomes on CodeStudio." },
  "/auth": { title: "Sign In", description: "Sign in or create a free CodeStudio account to track progress and unlock your prep dashboard.", noindex: true },
  "/dashboard": { title: "Your Dashboard", description: "Track your DSA progress, streaks and placement readiness.", noindex: true },
  "/admin": { title: "Admin", description: "CodeStudio admin dashboard.", noindex: true },
};

const ALIASES: Record<string, string> = {
  "/dsa-101": "/dsa-practice",
  "/terms-of-service": "/terms-and-conditions",
  "/terms": "/terms-and-conditions",
  "/privacy": "/privacy-policy",
  "/about": "/about-us",
  "/contact": "/contact-us",
  "/refunds": "/refund-policy",
  "/community-updates": "/announcements",
};

function resolveMeta(pathname: string): Meta | null {
  const path = ALIASES[pathname] || pathname;

  // The published SEO specification wins over any generated fallback.
  const spec = getSeoSpec(path);
  if (spec) return spec;

  if (STATIC_META[path]) return STATIC_META[path];


  let m = path.match(/^\/company-problems\/([^/]+)$/);
  if (m) {
    const c = companyDetails.find((x) => x.slug === m![1]);
    return c
      ? {
          title: `${c.name} Interview Questions & Preparation`,
          description: `${c.name} interview process, round-wise questions and a focused preparation plan for freshers applying in India.`,
        }
      : null;
  }

  m = path.match(/^\/roadmaps\/([^/]+)$/);
  if (m) {
    const r = roadmaps.find((x) => x.slug === m![1]);
    return r
      ? { title: `${r.title} Roadmap`, description: `${r.title} roadmap with stage-by-stage topics, resources and progress tracking for placements.` }
      : null;
  }

  m = path.match(/^\/dsa-sheets\/([^/]+)$/);
  if (m) {
    const s = dsaSheetsData.find((x) => x.id === m![1]);
    return s ? { title: `${s.name} — DSA Sheet`, description: s.description.slice(0, 158) } : null;
  }

  m = path.match(/^\/syllabus\/([^/]+)$/);
  if (m) {
    const c = allCourses.find((x) => x.id === m![1]);
    return c
      ? { title: `${c.title} — Course Syllabus`, description: `Module-wise syllabus for the ${c.title} placement course on CodeStudio, including topics, drills and outcomes.` }
      : null;
  }

  if (/^\/premium\//.test(path) || /^\/vault\//.test(path)) {
    return { title: "Premium Course", description: "A CodeStudio premium placement course.", noindex: true };
  }

  return null;
}

/**
 * Routes that are private, user-specific, transactional or thin. These get
 * `noindex, follow` automatically, even when no metadata entry exists.
 */
const PRIVATE_PREFIXES = [
  "/auth",
  "/reset-password",
  "/dashboard",
  "/account",
  "/admin",
  "/checkout",
  "/payment",
  "/vault/",
  "/premium/",
  "/unlock-check",
  "/weekly-planner",
  "/interview-report",
  "/resume-review-results",
  "/search",
];

function isPrivatePath(pathname: string) {
  return PRIVATE_PREFIXES.some((p) => pathname === p || pathname.startsWith(p.endsWith("/") ? p : `${p}/`));
}

/** Renders per-route head tags for every route that doesn't manage its own. */
export function RouteSeo() {
  const { pathname, search } = useLocation();
  if (SELF_MANAGED.some((re) => re.test(pathname))) return null;

  const isPrivate = isPrivatePath(pathname);
  // Filter/search parameter URLs are crawl-wasteful duplicates of their hub.
  const hasFilterParams = /[?&](?!utm_)[a-z]/i.test(search || "");
  const meta = resolveMeta(pathname);

  if (!meta) {
    // Unknown private route: still emit an explicit noindex directive.
    return isPrivate ? <Seo title="CodeStudio" description="CodeStudio" path={pathname} robots="noindex, follow" /> : null;
  }

  const robots = isPrivate || meta.noindex || hasFilterParams ? "noindex, follow" : "index, follow";

  const crumbs =
    pathname === "/"
      ? null
      : breadcrumbLd([
          { name: "Home", path: "/" },
          { name: meta.title.replace(/ \| CodeStudio$/, ""), path: pathname },
        ]);

  const jsonLd =
    pathname === "/"
      ? [organizationLd(), {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "CodeStudio",
          url: "https://codestudio.pro",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://codestudio.pro/blog?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }]
      : crumbs ? [crumbs] : undefined;

  return (
    <Seo
      title={meta.title}
      description={meta.description}
      path={pathname}
      canonicalPath={meta.canonical}
      robots={robots}
      jsonLd={jsonLd}
    />
  );
}


export default RouteSeo;
