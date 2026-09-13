import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { requireAdmin, adminCorsHeaders } from "../_shared/adminAuth.ts";

const corsHeaders = adminCorsHeaders;


type ProviderReport = {
  provider: "jsearch" | "adzuna" | "apify_internshala" | "arbeitnow";
  status: "success" | "warning" | "error" | "skipped";
  received: number;
  inserted: number;
  duplicates: number;
  errors: string[];
  http_statuses: number[];
};

type NormalizedJob = {
  external_id: string;
  job_id: string;
  job_title: string;
  company_name: string;
  company_domain: string | null;
  company_type: string;
  role_category: string;
  city: string;
  location: string;
  location_type: string;
  salary_display: string | null;
  salary_min: number | null;
  salary_max: number | null;
  description: string;
  skills: string[];
  apply_url: string;
  source: string;
  posted_date: string;
  is_internship: boolean;
  has_ppo: boolean;
  is_faang: boolean;
  is_active: boolean;
  location_country?: string;
  source_name?: string;
  source_type?: string;
  source_url?: string;
  is_verified?: boolean;
};

const FAANG_LIST = [
  "google", "amazon", "microsoft", "meta", "apple", "netflix", "uber",
  "airbnb", "linkedin", "twitter", "bytedance", "salesforce", "adobe",
  "atlassian", "goldman sachs", "morgan stanley", "de shaw", "walmart",
  "samsung", "oracle",
];

const SERVICE_LIST = [
  "tcs", "infosys", "wipro", "accenture", "cognizant", "capgemini",
  "hcl", "tech mahindra", "mphasis", "hexaware", "mindtree", "l&t technology",
];

const DOMAIN_MAP: Record<string, string> = {
  amazon: "amazon.com", google: "google.com", microsoft: "microsoft.com",
  meta: "meta.com", apple: "apple.com", netflix: "netflix.com",
  tcs: "tcs.com", infosys: "infosys.com", wipro: "wipro.com",
  accenture: "accenture.com", cognizant: "cognizant.com",
  capgemini: "capgemini.com", hcl: "hcltech.com", flipkart: "flipkart.com",
  paytm: "paytm.com", swiggy: "swiggy.com", zomato: "zomato.com",
  razorpay: "razorpay.com", phonepe: "phonepe.com", cred: "cred.club",
  meesho: "meesho.com", ola: "olacabs.com", byju: "byjus.com",
  freshworks: "freshworks.com", zoho: "zoho.com", atlassian: "atlassian.com",
  adobe: "adobe.com", uber: "uber.com", oracle: "oracle.com",
  salesforce: "salesforce.com", linkedin: "linkedin.com", walmart: "walmart.com",
  samsung: "samsung.com",
};

function report(provider: ProviderReport["provider"]): ProviderReport {
  return { provider, status: "success", received: 0, inserted: 0, duplicates: 0, errors: [], http_statuses: [] };
}

function truncate(text: unknown, max = 1200) {
  return String(text ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function htmlToText(value: unknown, max = 1800) {
  return truncate(
    String(value ?? "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'"),
    max,
  );
}

function classifyCompany(name: string) {
  const lower = (name || "").toLowerCase();
  if (FAANG_LIST.some((f) => lower.includes(f))) return { type: "FAANG", isFaang: true };
  if (SERVICE_LIST.some((s) => lower.includes(s))) return { type: "Service", isFaang: false };
  return { type: "Product", isFaang: false };
}

function classifyRole(title: string) {
  const t = (title || "").toLowerCase();
  if (t.includes("data") || t.includes("machine learning") || t.includes(" ml ") || t.includes("ai engineer") || t.includes("artificial intelligence")) return "Data / AI / ML";
  if (t.includes("devops") || t.includes("sre") || t.includes("cloud")) return "DevOps / Cloud";
  if (t.includes("qa") || t.includes("test") || t.includes("quality")) return "QA / Testing";
  if (t.includes("frontend") || t.includes("front-end") || t.includes("web developer") || t.includes("full stack") || t.includes("full-stack")) return "Web Development";
  return "Software Development";
}

function extractCity(location: string) {
  if (!location) return "Bangalore";
  const cities = [
    "Bangalore", "Bengaluru", "Mumbai", "Delhi", "Hyderabad", "Pune", "Chennai",
    "Kolkata", "Noida", "Gurugram", "Gurgaon", "Ahmedabad", "Kochi",
    "Chandigarh", "Jaipur", "Indore", "Bhubaneswar", "Coimbatore", "Nagpur", "Remote",
  ];
  const low = location.toLowerCase();
  for (const c of cities) {
    if (low.includes(c.toLowerCase())) {
      if (c === "Bengaluru") return "Bangalore";
      if (c === "Gurgaon") return "Gurugram";
      return c;
    }
  }
  if (low.includes("work from home") || low.includes("wfh") || low.includes("remote")) return "Remote";
  return location.split(",")[0]?.trim() || "Bangalore";
}

function extractDomain(url: string | null | undefined, companyName: string): string | null {
  try {
    if (url) {
      const d = new URL(url).hostname.replace(/^www\./, "").replace(/^careers\./, "").replace(/^jobs\./, "");
      if (d && !d.includes("linkedin") && !d.includes("indeed") && !d.includes("adzuna") && !d.includes("internshala")) return d;
    }
  } catch { /* ignore malformed provider URLs */ }
  const lower = (companyName || "").toLowerCase();
  for (const [k, v] of Object.entries(DOMAIN_MAP)) if (lower.includes(k)) return v;
  return null;
}

function hash(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = ((h << 5) - h) + value.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h).toString(36).padStart(8, "0");
}

function safeDate(value: unknown) {
  if (!value) return new Date().toISOString();
  const d = new Date(String(value));
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

function uniqueSkills(values: unknown[]): string[] {
  return Array.from(new Set(values.flatMap((v) => String(v ?? "").split(/[,.|/]/)).map((s) => s.trim()).filter(Boolean))).slice(0, 8);
}

async function insertJob(supabase: any, job: NormalizedJob, r: ProviderReport) {
  const { data, error } = await supabase
    .from("jobs")
    .upsert(job, { onConflict: "external_id", ignoreDuplicates: true })
    .select("id")
    .maybeSingle();

  if (error) {
    r.errors.push(`insert ${job.external_id}: ${error.message}`);
    return;
  }
  if (data?.id) r.inserted += 1;
  else r.duplicates += 1;
}

async function fetchFromJSearch(supabase: any): Promise<ProviderReport> {
  const r = report("jsearch");
  const key = Deno.env.get("JSEARCH_API_KEY") || Deno.env.get("RAPIDAPI_JSEARCH_KEY");
  if (!key) {
    r.status = "skipped";
    r.errors.push("Missing JSEARCH_API_KEY / RAPIDAPI_JSEARCH_KEY");
    return r;
  }

  const queries = [
    "software engineer fresher India",
    "software developer intern India",
    "backend developer fresher India",
    "frontend developer fresher India",
    "data engineer fresher India",
  ];

  for (const query of queries) {
    try {
      const url = new URL("https://jsearch.p.rapidapi.com/search");
      url.searchParams.set("query", query);
      url.searchParams.set("num_pages", "1");
      url.searchParams.set("date_posted", "month");
      url.searchParams.set("country", "in");

      const res = await fetch(url.toString(), {
        headers: { "x-rapidapi-key": key, "x-rapidapi-host": "jsearch.p.rapidapi.com" },
        signal: AbortSignal.timeout(20_000),
      });
      r.http_statuses.push(res.status);
      const bodyText = await res.text();
      if (!res.ok) {
        r.errors.push(`HTTP ${res.status}: ${truncate(bodyText, 500)}`);
        continue;
      }

      const payload = JSON.parse(bodyText || "{}");
      const items = Array.isArray(payload.data) ? payload.data : [];
      r.received += items.length;

      for (const item of items) {
        const title = truncate(item.job_title, 220);
        const company = truncate(item.employer_name || "Unknown Company", 180);
        const applyUrl = item.job_apply_link || item.job_google_link;
        if (!title || !company || !applyUrl) continue;
        const location = [item.job_city, item.job_state, item.job_country].filter(Boolean).join(", ") || item.job_location || "India";
        const { type, isFaang } = classifyCompany(company);
        const posted = safeDate(item.job_posted_at_datetime_utc || (item.job_posted_at_timestamp ? Number(item.job_posted_at_timestamp) * 1000 : null));
        const externalId = `jsearch_${item.job_id || hash(`${title}-${company}-${posted}`)}`;
        await insertJob(supabase, {
          external_id: externalId,
          job_id: externalId,
          job_title: title,
          company_name: company,
          company_domain: extractDomain(item.employer_website, company),
          company_type: type,
          role_category: classifyRole(title),
          city: extractCity(location),
          location,
          location_type: item.job_is_remote ? "Remote" : "On-site",
          salary_display: null,
          salary_min: null,
          salary_max: null,
          description: truncate(item.job_description, 1800),
          skills: uniqueSkills([item.job_required_skills, item.job_highlights?.Qualifications, item.job_highlights?.Responsibilities]),
          apply_url: applyUrl,
          source: "jsearch",
          posted_date: posted,
          is_internship: title.toLowerCase().includes("intern"),
          has_ppo: false,
          is_faang: isFaang,
          is_active: true,
        }, r);
      }
    } catch (e) {
      r.errors.push(`runtime: ${(e as Error).message}`);
    }
  }

  if (r.errors.length && r.inserted === 0) r.status = "error";
  else if (r.errors.length) r.status = "warning";
  return r;
}

async function fetchFromAdzuna(supabase: any): Promise<ProviderReport> {
  const r = report("adzuna");
  const appId = Deno.env.get("ADZUNA_APP_ID");
  const appKey = Deno.env.get("ADZUNA_APP_KEY");
  if (!appId || !appKey) {
    r.status = "skipped";
    r.errors.push("Missing ADZUNA_APP_ID / ADZUNA_APP_KEY");
    return r;
  }

  const searches = [
    { what: "software engineer", where: "India" },
    { what: "software developer fresher", where: "Bangalore" },
    { what: "backend developer", where: "Mumbai" },
    { what: "software engineer graduate", where: "Hyderabad" },
  ];

  for (const search of searches) {
    try {
      const url = new URL("https://api.adzuna.com/v1/api/jobs/in/search/1");
      url.searchParams.set("app_id", appId);
      url.searchParams.set("app_key", appKey);
      url.searchParams.set("what", search.what);
      url.searchParams.set("where", search.where);
      url.searchParams.set("results_per_page", "20");
      url.searchParams.set("max_days_old", "30");
      url.searchParams.set("content-type", "application/json");

      const res = await fetch(url.toString(), { signal: AbortSignal.timeout(20_000) });
      r.http_statuses.push(res.status);
      const bodyText = await res.text();
      if (!res.ok) {
        r.errors.push(`HTTP ${res.status}: ${truncate(bodyText, 500)}`);
        continue;
      }

      const payload = JSON.parse(bodyText || "{}");
      const items = Array.isArray(payload.results) ? payload.results : [];
      r.received += items.length;

      for (const item of items) {
        const title = truncate(item.title, 220);
        const company = truncate(item.company?.display_name || "Unknown Company", 180);
        if (!title || !item.redirect_url) continue;
        const location = item.location?.display_name || search.where || "India";
        const { type, isFaang } = classifyCompany(company);
        const salaryMin = Number.isFinite(Number(item.salary_min)) ? Math.round(Number(item.salary_min) / 100000) : null;
        const salaryMax = Number.isFinite(Number(item.salary_max)) ? Math.round(Number(item.salary_max) / 100000) : null;
        const salary = salaryMin && salaryMax ? `₹${salaryMin}–${salaryMax} LPA` : null;
        const posted = safeDate(item.created);
        const externalId = `adzuna_${item.id || hash(`${title}-${company}-${posted}`)}`;
        await insertJob(supabase, {
          external_id: externalId,
          job_id: externalId,
          job_title: title,
          company_name: company,
          company_domain: extractDomain(null, company),
          company_type: type,
          role_category: classifyRole(title),
          city: extractCity(location),
          location,
          location_type: location.toLowerCase().includes("remote") ? "Remote" : "On-site",
          salary_display: salary,
          salary_min: salaryMin,
          salary_max: salaryMax,
          description: truncate(item.description, 1800),
          skills: uniqueSkills([title, item.description]),
          apply_url: item.redirect_url,
          source: "adzuna",
          posted_date: posted,
          is_internship: title.toLowerCase().includes("intern"),
          has_ppo: false,
          is_faang: isFaang,
          is_active: true,
        }, r);
      }
    } catch (e) {
      r.errors.push(`runtime: ${(e as Error).message}`);
    }
  }

  if (r.errors.length && r.inserted === 0) r.status = "error";
  else if (r.errors.length) r.status = "warning";
  return r;
}

async function fetchFromApify(supabase: any): Promise<ProviderReport> {
  const r = report("apify_internshala");
  const token = Deno.env.get("APIFY_TOKEN");
  if (!token) {
    r.status = "skipped";
    r.errors.push("Missing APIFY_TOKEN");
    return r;
  }

  const actorInputs = [
    { searchQuery: "computer-science", maxResults: 50 },
    { searchQuery: "web-development", maxResults: 50 },
  ];

  for (const body of actorInputs) {
    try {
      const res = await fetch("https://api.apify.com/v2/acts/automation-lab~internshala-scraper/run-sync-get-dataset-items?maxItems=50&timeout=90", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(100_000),
      });
      r.http_statuses.push(res.status);
      const bodyText = await res.text();
      if (!res.ok) {
        r.errors.push(`HTTP ${res.status}: ${truncate(bodyText, 500)}`);
        continue;
      }

      const items = JSON.parse(bodyText || "[]");
      const rows = Array.isArray(items) ? items : [];
      r.received += rows.length;

      for (const item of rows) {
        const title = truncate(item.title || item.jobTitle || item.profileName, 220);
        const company = truncate(item.companyName || item.company || "Unknown Company", 180);
        if (!title || !company) continue;
        const rawUrl = item.url || item.applyUrl || item.link;
        const applyUrl = rawUrl ? (String(rawUrl).startsWith("http") ? String(rawUrl) : `https://internshala.com${rawUrl}`) : "https://internshala.com/internships/computer-science-internship/";
        const location = item.location || item.locations || item.place || "India";
        const stipend = item.stipend || item.salary || "Unpaid/Negotiable";
        const posted = safeDate(item.postedAt || item.posted_date || item.datePosted);
        const externalId = `apify_${hash(`${title}-${company}-${location}-${posted}-${applyUrl}`)}`;
        await insertJob(supabase, {
          external_id: externalId,
          job_id: externalId,
          job_title: title,
          company_name: company,
          company_domain: extractDomain(null, company),
          company_type: "Internship",
          role_category: classifyRole(title),
          city: extractCity(String(location)),
          location: String(location),
          location_type: item.isWorkFromHome || String(location).toLowerCase().includes("remote") || String(location).toLowerCase().includes("work from home") ? "Remote" : "On-site",
          salary_display: String(stipend).slice(0, 120),
          salary_min: null,
          salary_max: null,
          description: truncate(item.description || item.details || title, 1800),
          skills: Array.isArray(item.skills) ? item.skills.slice(0, 8).map(String) : uniqueSkills([item.skills, title]),
          apply_url: applyUrl,
          source: "apify_internshala",
          posted_date: posted,
          is_internship: true,
          has_ppo: !!(item.isPpo || item.ppo || String(item.description || "").toLowerCase().includes("ppo")),
          is_faang: false,
          is_active: true,
        }, r);
      }
    } catch (e) {
      r.errors.push(`runtime: ${(e as Error).message}`);
    }
  }

  if (r.errors.length && r.inserted === 0) r.status = "error";
  else if (r.errors.length) r.status = "warning";
  return r;
}

async function fetchFromArbeitnow(supabase: any): Promise<ProviderReport> {
  const r = report("arbeitnow");

  try {
    const res = await fetch("https://www.arbeitnow.com/api/job-board-api", {
      headers: { Accept: "application/json", "User-Agent": "CodeStudio-Jobs/1.0" },
      signal: AbortSignal.timeout(20_000),
    });
    r.http_statuses.push(res.status);
    const bodyText = await res.text();
    if (!res.ok) {
      r.status = "error";
      r.errors.push(`HTTP ${res.status}: ${truncate(bodyText, 500)}`);
      return r;
    }

    const payload = JSON.parse(bodyText || "{}");
    const items = Array.isArray(payload.data) ? payload.data : [];
    const techTerms = [
      "software", "developer", "engineer", "frontend", "backend", "full stack",
      "web", "mobile", "android", "ios", "data", "machine learning", " ai ",
      "devops", "cloud", "sre", "qa", "test", "security", "cyber", "intern",
      "javascript", "typescript", "react", "python", "java", "c++", "product",
    ];
    const relevant = items.filter((item: any) => {
      const searchable = ` ${item.title || ""} ${(item.tags || []).join(" ")} ${(item.job_types || []).join(" ")} `.toLowerCase();
      return techTerms.some((term) => searchable.includes(term));
    });
    r.received = relevant.length;

    for (const item of relevant) {
      const title = truncate(item.title, 220);
      const company = truncate(item.company_name || "Unknown Company", 180);
      const applyUrl = String(item.url || "");
      if (!title || !company || !applyUrl.startsWith("https://")) continue;

      const location = truncate(item.location || (item.remote ? "Remote" : "Europe"), 220);
      const posted = safeDate(Number(item.created_at) * 1000);
      const externalId = `arbeitnow_${item.slug || hash(`${title}-${company}-${posted}`)}`;
      const tags = Array.isArray(item.tags) ? item.tags : [];
      const jobTypes = Array.isArray(item.job_types) ? item.job_types.map(String) : [];
      const isInternship = title.toLowerCase().includes("intern") || jobTypes.some((type: string) => type.toLowerCase().includes("intern"));
      const { type, isFaang } = classifyCompany(company);

      await insertJob(supabase, {
        external_id: externalId,
        job_id: externalId,
        job_title: title,
        company_name: company,
        company_domain: extractDomain(applyUrl, company),
        company_type: type,
        role_category: classifyRole(title),
        city: item.remote ? "Remote" : extractCity(location),
        location,
        location_type: item.remote ? "Remote" : "On-site",
        salary_display: null,
        salary_min: null,
        salary_max: null,
        description: htmlToText(item.description),
        skills: uniqueSkills([tags, title]),
        apply_url: applyUrl,
        source: "Arbeitnow",
        source_name: "Arbeitnow",
        source_type: "verified_listing",
        source_url: applyUrl,
        is_verified: true,
        posted_date: posted,
        is_internship: isInternship,
        has_ppo: false,
        is_faang: isFaang,
        is_active: true,
        location_country: item.remote ? "Remote" : (location.split(",").at(-1)?.trim() || "Not specified"),
      }, r);
    }
  } catch (e) {
    r.status = "error";
    r.errors.push(`runtime: ${(e as Error).message}`);
  }

  if (r.errors.length && r.inserted > 0) r.status = "warning";
  return r;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const gate = await requireAdmin(req);
  if (!gate.ok) return gate.response!;



  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) {
    return new Response(JSON.stringify({ success: false, error: "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });
  const startedAt = new Date().toISOString();
  const logRes = await supabase.from("automation_logs").insert({
    function_name: "fetch-real-jobs",
    status: "running",
    success: null,
    started_at: startedAt,
    result: { providers: [], warnings: [] },
  }).select("id").maybeSingle();
  const logId = logRes.data?.id;

  const providerResults = await Promise.allSettled([
    fetchFromJSearch(supabase),
    fetchFromAdzuna(supabase),
    fetchFromApify(supabase),
    fetchFromArbeitnow(supabase),
  ]);

  const providers: ProviderReport[] = providerResults.map((result, index) => {
    if (result.status === "fulfilled") return result.value;
    const names: ProviderReport["provider"][] = ["jsearch", "adzuna", "apify_internshala", "arbeitnow"];
    return { provider: names[index], status: "error", received: 0, inserted: 0, duplicates: 0, errors: [result.reason?.message || String(result.reason)], http_statuses: [] };
  });

  await supabase.from("jobs").update({ is_active: false })
    .lt("posted_date", new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString());

  const totalInserted = providers.reduce((sum, p) => sum + p.inserted, 0);
  const totalReceived = providers.reduce((sum, p) => sum + p.received, 0);
  const allErrors = providers.flatMap((p) => p.errors.map((e) => `${p.provider}: ${e}`));
  const finishedAt = new Date().toISOString();
  const hasAnyProviderAvailable = providers.some((p) => p.status !== "skipped");
  const hasFatal = !hasAnyProviderAvailable || providers.every((p) => p.status === "error" || p.status === "skipped");

  const payload = {
    success: !hasFatal,
    total_received: totalReceived,
    total_added: totalInserted,
    breakdown: {
      jsearch: providers.find((p) => p.provider === "jsearch")?.inserted ?? 0,
      adzuna: providers.find((p) => p.provider === "adzuna")?.inserted ?? 0,
      apify_internshala: providers.find((p) => p.provider === "apify_internshala")?.inserted ?? 0,
      arbeitnow: providers.find((p) => p.provider === "arbeitnow")?.inserted ?? 0,
    },
    providers,
    errors: allErrors,
  };

  if (logId) {
    await supabase.from("automation_logs").update({
      status: hasFatal ? "error" : "success",
      success: !hasFatal,
      jobs_added: totalInserted,
      result: payload,
      error: allErrors.length ? allErrors.slice(0, 8).join("\n") : null,
      error_message: allErrors.length ? allErrors.slice(0, 8).join("\n") : null,
      finished_at: finishedAt,
      completed_at: finishedAt,
    }).eq("id", logId);
  }

  return new Response(JSON.stringify(payload), {
    status: hasFatal ? 500 : 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});