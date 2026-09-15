/**
 * Jobs & Internships domain helpers.
 *
 * Nothing here invents data: every formatter returns an explicit
 * "Not disclosed" style fallback when the source did not provide a value.
 */

export type JobStatus = "draft" | "pending_review" | "published" | "expired" | "rejected" | "archived";

export interface JobRow {
  id: string;
  slug: string | null;
  job_title: string;
  company_name: string | null;
  company_slug: string | null;
  company_logo_url: string | null;
  company_website: string | null;
  company_domain: string | null;
  source_name: string | null;
  source_url: string | null;
  official_apply_url: string | null;
  apply_url: string | null;
  source_type: string | null;
  description: string | null;
  responsibilities: string[] | null;
  required_skills: string[] | null;
  preferred_skills: string[] | null;
  skills: string[] | null;
  role_category: string | null;
  employment_type: string | null;
  work_mode: string | null;
  location: string | null;
  location_city: string | null;
  location_state: string | null;
  location_country: string | null;
  is_remote: boolean | null;
  experience_min: number | null;
  experience_max: number | null;
  eligible_batches: string[] | null;
  education_requirements: string | null;
  stipend_min: number | null;
  stipend_max: number | null;
  currency: string | null;
  salary_period: string | null;
  date_posted_original: string | null;
  posted_date: string | null;
  valid_through: string | null;
  imported_at: string | null;
  last_verified_at: string | null;
  status: JobStatus;
  is_verified: boolean | null;
  duplicate_key: string | null;
  canonical_job_id: string | null;
  duplicate_score: number | null;
  seo_title: string | null;
  seo_description: string | null;
  published_at: string | null;
  created_at: string | null;
  updated_at: string | null;
}

/** Columns the public hub / detail page needs (never raw_payload). */
export const PUBLIC_JOB_COLUMNS =
  "id,slug,job_title,company_name,company_slug,company_logo_url,company_website,company_domain," +
  "source_name,source_url,official_apply_url,apply_url,source_type,description,responsibilities," +
  "required_skills,preferred_skills,skills,role_category,employment_type,work_mode,location," +
  "location_city,location_state,location_country,is_remote,experience_min,experience_max," +
  "eligible_batches,education_requirements,stipend_min,stipend_max,currency,salary_period," +
  "date_posted_original,posted_date,valid_through,last_verified_at,status,is_verified," +
  "seo_title,seo_description,published_at,created_at,updated_at,canonical_job_id";

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

/** Public detail path: /hiring-opportunities/{company}/{role-slug-shortid}/ */
export function jobPath(job: Pick<JobRow, "company_slug" | "slug" | "company_name" | "job_title" | "id">): string {
  const company = job.company_slug || slugify(job.company_name || "company");
  const slug = job.slug || `${slugify(job.job_title)}-${job.id.slice(0, 8)}`;
  return `/hiring-opportunities/${company}/${slug}`;
}

export const ROLE_CATEGORIES = [
  "Software Development",
  "Data / AI / ML",
  "Web Development",
  "QA / Testing",
  "DevOps / Cloud",
  "Other",
] as const;

export const EMPLOYMENT_TYPES = ["Internship", "Full-time", "Part-time", "Contract"] as const;
export const WORK_MODES = ["Remote", "Hybrid", "On-site"] as const;
export const EXPERIENCE_BANDS = ["0 years", "0–1 years", "1–2 years"] as const;
export const DATE_POSTED_OPTIONS = [
  { value: "1", label: "Today" },
  { value: "3", label: "Last 3 days" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
] as const;
export const SOURCE_TYPES = [
  { value: "official_careers", label: "Official company careers page" },
  { value: "trusted_partner", label: "Trusted partner" },
  { value: "verified_listing", label: "Verified listing" },
] as const;

export const SORT_OPTIONS = [
  { value: "recent", label: "Most recent" },
  { value: "deadline", label: "Deadline soon" },
  { value: "match", label: "Best match" },
  { value: "pay", label: "Highest stipend/package" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

export const QUICK_CHIPS = [
  { id: "all", label: "All opportunities" },
  { id: "internships", label: "Internships" },
  { id: "fresher", label: "Fresher jobs" },
  { id: "software", label: "Software development" },
  { id: "data", label: "Data / AI / ML" },
  { id: "web", label: "Web development" },
  { id: "qa", label: "QA / Testing" },
  { id: "remote", label: "Remote" },
  { id: "india", label: "India" },
  { id: "closing", label: "Closing soon" },
] as const;

export type QuickChip = (typeof QUICK_CHIPS)[number]["id"];

/* ------------------------- display helpers ------------------------- */

export const NOT_DISCLOSED = "Not disclosed";

export function jobLocationLabel(job: JobRow): string {
  const parts = [job.location_city, job.location_state, job.location_country].filter(Boolean);
  if (parts.length) return parts.join(", ");
  if (job.location) return job.location;
  if (job.is_remote) return "Remote";
  return "Location not specified";
}

export function compensationLabel(job: JobRow): string {
  const { stipend_min, stipend_max } = job;
  if (stipend_min == null && stipend_max == null) return NOT_DISCLOSED;
  const cur = job.currency || "INR";
  const symbol = cur === "INR" ? "₹" : `${cur} `;
  const fmt = (n: number) => (cur === "INR" ? n.toLocaleString("en-IN") : n.toLocaleString("en-US"));
  const period = job.salary_period ? ` / ${job.salary_period.toLowerCase()}` : "";
  if (stipend_min != null && stipend_max != null && stipend_min !== stipend_max)
    return `${symbol}${fmt(stipend_min)} – ${symbol}${fmt(stipend_max)}${period}`;
  const one = stipend_min ?? stipend_max;
  if (one == null) return NOT_DISCLOSED;
  return `${symbol}${fmt(one)}${period}`;
}

export function postedDate(job: JobRow): string | null {
  return job.date_posted_original || job.posted_date || job.published_at || job.created_at;
}

export function formatDate(value?: string | null): string {
  if (!value) return NOT_DISCLOSED;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return NOT_DISCLOSED;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function relativeDate(value?: string | null): string {
  if (!value) return "Date not available";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "Date not available";
  const days = Math.floor((Date.now() - d.getTime()) / 86400000);
  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  if (days < 30) return `Posted ${days} days ago`;
  return `Posted ${formatDate(value)}`;
}

export type DeadlineState = { label: string; tone: "open" | "soon" | "expired" | "review" };

export function deadlineState(job: JobRow): DeadlineState {
  if (job.status === "expired") return { label: "Expired", tone: "expired" };
  if (job.status !== "published") return { label: "Under Review", tone: "review" };
  if (!job.valid_through) return { label: "Open", tone: "open" };
  const end = new Date(job.valid_through).getTime();
  if (Number.isNaN(end)) return { label: "Open", tone: "open" };
  const days = Math.ceil((end - Date.now()) / 86400000);
  if (days < 0) return { label: "Expired", tone: "expired" };
  if (days <= 7) return { label: days <= 1 ? "Closing today" : `Closing in ${days} days`, tone: "soon" };
  return { label: "Open", tone: "open" };
}

export function sourceBadge(job: JobRow): { label: string; verified: boolean } {
  if (job.source_type === "official_careers")
    return { label: "Official careers page", verified: true };
  if (job.source_type === "trusted_partner") return { label: "Trusted partner", verified: true };
  return { label: job.is_verified ? "Verified listing" : "Unverified source", verified: !!job.is_verified };
}

export function isInternship(job: JobRow): boolean {
  return (job.employment_type || "").toLowerCase() === "internship";
}

export function jobLogoUrl(job: JobRow): string | null {
  const token = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY as string | undefined;
  if (!token) return job.company_logo_url;

  const websiteDomain = (() => {
    if (!job.company_website) return null;
    try {
      return new URL(
        job.company_website.startsWith("http") ? job.company_website : `https://${job.company_website}`,
      ).hostname.replace(/^www\./, "");
    } catch {
      return null;
    }
  })();
  const domain = job.company_domain?.replace(/^www\./, "") || websiteDomain;

  if (domain) {
    return `https://img.logo.dev/${encodeURIComponent(domain)}?token=${encodeURIComponent(token)}&size=96&format=png`;
  }

  return job.company_logo_url;
}

export const JOBS_DISCLAIMER =
  "CodeStudio aggregates opportunities from official company career pages and other verified sources. Always confirm eligibility, deadlines and application details on the official employer website before applying.";

/* ------------------------- structured data ------------------------- */

const SITE_URL = "https://codestudio.pro";

const EMPLOYMENT_TYPE_MAP: Record<string, string> = {
  internship: "INTERN",
  "full-time": "FULL_TIME",
  "part-time": "PART_TIME",
  contract: "CONTRACTOR",
};

/**
 * JobPosting JSON-LD, built only from fields genuinely present on the page.
 * Returns null when the listing is not a live published job.
 */
export function jobPostingLd(job: JobRow): Record<string, unknown> | null {
  if (job.status !== "published") return null;
  const posted = postedDate(job);
  if (!posted || !job.company_name) return null;

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.job_title,
    description: job.description || `${job.job_title} at ${job.company_name}.`,
    datePosted: new Date(posted).toISOString(),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company_name,
      ...(job.company_website ? { sameAs: job.company_website } : {}),
      ...(job.company_logo_url ? { logo: job.company_logo_url } : {}),
    },
    url: `${SITE_URL}${jobPath(job)}`,
  };

  if (job.valid_through) ld.validThrough = new Date(job.valid_through).toISOString();

  const et = EMPLOYMENT_TYPE_MAP[(job.employment_type || "").toLowerCase()];
  if (et) ld.employmentType = et;

  if (job.is_remote) {
    ld.jobLocationType = "TELECOMMUTE";
    ld.applicantLocationRequirements = {
      "@type": "Country",
      name: job.location_country || "India",
    };
  } else if (job.location_city || job.location_state) {
    ld.jobLocation = {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        ...(job.location_city ? { addressLocality: job.location_city } : {}),
        ...(job.location_state ? { addressRegion: job.location_state } : {}),
        addressCountry: job.location_country || "IN",
      },
    };
  }

  if (job.stipend_min != null || job.stipend_max != null) {
    ld.baseSalary = {
      "@type": "MonetaryAmount",
      currency: job.currency || "INR",
      value: {
        "@type": "QuantitativeValue",
        ...(job.stipend_min != null ? { minValue: job.stipend_min } : {}),
        ...(job.stipend_max != null ? { maxValue: job.stipend_max } : {}),
        unitText: (job.salary_period || "MONTH").toUpperCase(),
      },
    };
  }

  if (job.experience_min != null) {
    ld.experienceRequirements = {
      "@type": "OccupationalExperienceRequirements",
      monthsOfExperience: Math.round(job.experience_min * 12),
    };
  }

  return ld;
}

export function jobSeoTitle(job: JobRow): string {
  return job.seo_title || `${job.job_title} at ${job.company_name} | Jobs for B.Tech Students | CodeStudio`;
}

export function jobSeoDescription(job: JobRow): string {
  return (
    job.seo_description ||
    `Apply for ${job.job_title} at ${job.company_name}. Check eligibility, skills, location, deadline and placement preparation resources for B.Tech students.`
  );
}
