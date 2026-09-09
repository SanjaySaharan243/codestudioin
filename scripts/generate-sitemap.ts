// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
// Static routes are listed explicitly; dynamic routes are derived from the same
// data modules the pages render from, so the sitemap stays in sync automatically.

import { writeFileSync } from "fs";
import { resolve } from "path";
import { blogPosts } from "../src/data/blogPosts";
import { companyDetails } from "../src/data/companyDetails";
import { roadmaps } from "../src/data/roadmaps";
import { roadmapCards, personaPaths } from "../src/data/roadmapCatalog";
import { dsaSheetsData } from "../src/data/dsaSheetsData";
import { allCourses } from "../src/data/courseData";
import { examPrepCompanies } from "../src/data/examPrepCompanies";

const BASE_URL = "https://codestudioin.lovable.app";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  /**
   * Only set from a genuine, page-specific content timestamp (e.g. a blog
   * post's publish date). Never from the build/generation date — a synthetic
   * lastmod is worse than none.
   */
  lastmod?: string;
}

/** Returns YYYY-MM-DD for a real date string, or undefined when unparseable. */
function isoDay(value?: string): string | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}


const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/dsa-practice", changefreq: "weekly", priority: "0.9" },
  { path: "/dsa-sheets", changefreq: "weekly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.9" },
  { path: "/roadmaps", changefreq: "monthly", priority: "0.8" },
  { path: "/premium-vault", changefreq: "weekly", priority: "0.9" },
  { path: "/company-problems", changefreq: "weekly", priority: "0.9" },
  { path: "/leetcode-premium-company-wise-sheet", changefreq: "weekly", priority: "0.9" },
  { path: "/resources", changefreq: "monthly", priority: "0.7" },
  { path: "/system-design", changefreq: "monthly", priority: "0.7" },
  { path: "/core-cs", changefreq: "monthly", priority: "0.7" },
  { path: "/projects", changefreq: "monthly", priority: "0.7" },
  { path: "/assessment", changefreq: "monthly", priority: "0.6" },
  { path: "/skill-quiz", changefreq: "monthly", priority: "0.6" },
  { path: "/interview-kits", changefreq: "monthly", priority: "0.7" },
  { path: "/ats-resumes", changefreq: "monthly", priority: "0.7" },
  { path: "/mock-interviews", changefreq: "monthly", priority: "0.8" },
  { path: "/resume-review", changefreq: "monthly", priority: "0.8" },
  { path: "/resume-interview-kit", changefreq: "monthly", priority: "0.8" },
  { path: "/ai-tools", changefreq: "monthly", priority: "0.7" },
  { path: "/success-stories", changefreq: "monthly", priority: "0.6" },
  { path: "/announcements", changefreq: "weekly", priority: "0.6" },
  { path: "/premium-resources", changefreq: "monthly", priority: "0.6" },
  { path: "/tracks/3-month", changefreq: "monthly", priority: "0.7" },
  { path: "/tracks/6-month", changefreq: "monthly", priority: "0.7" },
  { path: "/tracks/1-year", changefreq: "monthly", priority: "0.7" },
  { path: "/courses/c", changefreq: "monthly", priority: "0.7" },
  { path: "/courses/cpp", changefreq: "monthly", priority: "0.7" },
  { path: "/courses/java", changefreq: "monthly", priority: "0.7" },
  { path: "/courses/python", changefreq: "monthly", priority: "0.7" },
  { path: "/courses/webdev", changefreq: "monthly", priority: "0.7" },
  { path: "/courses/dsa-essentials", changefreq: "monthly", priority: "0.8" },
  { path: "/courses/os-essentials", changefreq: "monthly", priority: "0.8" },
  { path: "/courses/dbms-essentials", changefreq: "monthly", priority: "0.8" },
  { path: "/courses/computer-networks-essentials", changefreq: "monthly", priority: "0.8" },
  { path: "/courses/oops-essentials", changefreq: "monthly", priority: "0.8" },
  { path: "/courses/sql-essentials", changefreq: "monthly", priority: "0.8" },
  { path: "/courses/aptitude-essentials", changefreq: "monthly", priority: "0.8" },
  { path: "/courses/pseudocode-essentials", changefreq: "monthly", priority: "0.8" },
  { path: "/aptitude", changefreq: "monthly", priority: "0.7" },
  { path: "/about-us", changefreq: "yearly", priority: "0.5" },
  { path: "/contact-us", changefreq: "yearly", priority: "0.5" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.4" },
  { path: "/terms-and-conditions", changefreq: "yearly", priority: "0.4" },
  { path: "/refund-policy", changefreq: "yearly", priority: "0.4" },
  { path: "/shipping-policy", changefreq: "yearly", priority: "0.3" },
  { path: "/disclaimer", changefreq: "yearly", priority: "0.3" },
];

const dynamicEntries: SitemapEntry[] = [
  ...blogPosts.map((p) => ({
    path: `/blog/${p.slug}`,
    changefreq: "monthly" as const,
    priority: "0.8",
    // Genuine per-post publish date — the only authoritative timestamp we have.
    lastmod: isoDay(p.publishedAt),
  })),
  ...companyDetails.map((c) => ({ path: `/company-problems/${c.slug}`, changefreq: "monthly" as const, priority: "0.8" })),
  ...roadmaps.map((r) => ({ path: `/roadmaps/${r.slug}`, changefreq: "monthly" as const, priority: "0.7" })),
  // /roadmaps/card/* is canonicalised onto /roadmaps/* — excluded on purpose.
  ...personaPaths.map((p) => ({ path: `/paths/${p.slug}`, changefreq: "monthly" as const, priority: "0.6" })),
  ...dsaSheetsData.map((s) => ({ path: `/dsa-sheets/${s.id}`, changefreq: "monthly" as const, priority: "0.7" })),
  ...allCourses.map((c) => ({ path: `/syllabus/${c.id}`, changefreq: "monthly" as const, priority: "0.8" })),
  ...examPrepCompanies.map((c) => ({ path: `/company-prep/${c.slug}`, changefreq: "monthly" as const, priority: "0.8" })),
];

function generateSitemap(entries: SitemapEntry[]) {
  const seen = new Set<string>();
  const urls = entries
    .filter((e) => (seen.has(e.path) ? false : (seen.add(e.path), true)))
    .map((e) =>
      [
        `  <url>`,
        `    <loc>${BASE_URL}${e.path}</loc>`,
        e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
        e.priority ? `    <priority>${e.priority}</priority>` : null,
        e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
        `  </url>`,
      ]
        .filter(Boolean)
        .join("\n"),
    );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

async function fetchCompanySheetEntries(): Promise<SitemapEntry[]> {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(
      `${url}/rest/v1/companies_index?select=company&sheet_type=eq.all&limit=5000`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } },
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as { company: string }[];
    return rows.map((r) => ({
      path: `/leetcode-premium-company-wise-sheet/${r.company}`,
      changefreq: "weekly" as const,
      priority: "0.7",
    }));
  } catch {
    return [];
  }
}

const companySheetEntries = await fetchCompanySheetEntries();

const all = [...staticEntries, ...dynamicEntries, ...companySheetEntries];
writeFileSync(resolve("public/sitemap.xml"), generateSitemap(all));
console.log(`sitemap.xml written (${all.length} entries)`);
