import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const FAANG_LIST = [
  "google", "amazon", "microsoft", "meta", "apple", "netflix", "uber",
  "airbnb", "linkedin", "twitter", "bytedance", "salesforce", "adobe",
  "atlassian", "goldman sachs", "morgan stanley", "de shaw", "walmart",
  "samsung", "oracle",
];
const SERVICE_LIST = [
  "tcs", "infosys", "wipro", "accenture", "cognizant", "capgemini",
  "hcl", "tech mahindra", "mphasis", "hexaware", "mindtree",
  "l&t technology",
];

function classifyCompany(name: string) {
  const lower = (name || "").toLowerCase();
  if (FAANG_LIST.some((f) => lower.includes(f))) return { type: "FAANG", isFaang: true };
  if (SERVICE_LIST.some((s) => lower.includes(s))) return { type: "Service", isFaang: false };
  return { type: "Product", isFaang: false };
}

function classifyRole(title: string) {
  const t = (title || "").toLowerCase();
  if (t.includes("data scientist") || t.includes("data analyst")) return "Data";
  if (t.includes("machine learning") || t.includes(" ml ") || t.includes("ai engineer")) return "ML/AI";
  if (t.includes("devops") || t.includes("sre") || t.includes("cloud")) return "DevOps";
  if (t.includes("qa") || t.includes("test") || t.includes("quality")) return "QA";
  return "SDE";
}

function extractCity(location: string) {
  if (!location) return "India";
  const cities = [
    "Bangalore", "Bengaluru", "Mumbai", "Delhi", "Hyderabad", "Pune",
    "Chennai", "Kolkata", "Noida", "Gurugram", "Gurgaon", "Ahmedabad",
    "Kochi", "Chandigarh", "Jaipur", "Indore", "Bhubaneswar",
    "Coimbatore", "Nagpur", "Remote",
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
  return location.split(",")[0].trim() || "India";
}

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
  salesforce: "salesforce.com", linkedin: "linkedin.com",
  walmart: "walmart.com", samsung: "samsung.com",
};
function extractDomain(url: string, companyName: string): string | null {
  try {
    if (url) {
      const d = new URL(url).hostname
        .replace("www.", "").replace("careers.", "").replace("jobs.", "");
      if (d && !d.includes("linkedin") && !d.includes("indeed") && !d.includes("adzuna")) return d;
    }
  } catch { /* empty */ }
  const lower = (companyName || "").toLowerCase();
  for (const [k, v] of Object.entries(DOMAIN_MAP)) if (lower.includes(k)) return v;
  return null;
}

function generateExternalId(title: string, company: string, date: string) {
  const s = `${title}-${company}-${date}`;
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h = h & h;
  }
  return Math.abs(h).toString(36).padStart(8, "0");
}

async function fetchFromJSearch(supabase: any): Promise<number> {
  const KEY = Deno.env.get("RAPIDAPI_JSEARCH_KEY") || Deno.env.get("JSEARCH_API_KEY");
  if (!KEY) { console.log("JSearch key missing, skipping"); return 0; }
  const queries = [
    "software engineer fresher India",
    "SDE intern Bangalore Mumbai",
    "backend developer fresher India",
    "frontend developer intern India",
    "data engineer fresher India",
  ];
  let added = 0;
  for (const q of queries) {
    try {
      const url = new URL("https://jsearch.p.rapidapi.com/search");
      url.searchParams.set("query", q);
      url.searchParams.set("num_pages", "2");
      url.searchParams.set("date_posted", "week");
      url.searchParams.set("country", "in");
      const res = await fetch(url.toString(), {
        headers: { "x-rapidapi-key": KEY, "x-rapidapi-host": "jsearch.p.rapidapi.com" },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) { console.error("JSearch", res.status); continue; }
      const data = await res.json();
      for (const job of (data.data || [])) {
        if (!job.job_apply_link || !job.job_title || !job.employer_name) continue;
        const { type, isFaang } = classifyCompany(job.employer_name);
        const city = extractCity(job.job_city || job.job_country || "");
        const domain = extractDomain(job.employer_website || "", job.employer_name);
        const eid = "jsearch_" + generateExternalId(job.job_title, job.employer_name, job.job_posted_at_datetime_utc || "");
        const { error } = await supabase.from("jobs").upsert({
          job_id: eid,
          external_id: eid,
          job_title: job.job_title,
          company_name: job.employer_name,
          company_domain: domain,
          company_type: type,
          role_category: classifyRole(job.job_title),
          city,
          location: [job.job_city, job.job_state, job.job_country].filter(Boolean).join(", ") || "India",
          location_type: job.job_is_remote ? "Remote" : "On-site",
          description: (job.job_description || "").slice(0, 600),
          apply_url: job.job_apply_link,
          source: "jsearch",
          is_internship: job.job_title.toLowerCase().includes("intern"),
          is_faang: isFaang,
          is_active: true,
          posted_date: job.job_posted_at_datetime_utc || new Date().toISOString(),
        }, { onConflict: "external_id", ignoreDuplicates: true });
        if (!error) added++;
      }
      await new Promise((r) => setTimeout(r, 400));
    } catch (e) {
      console.error("JSearch err", (e as Error).message);
    }
  }
  return added;
}

async function fetchFromAdzuna(supabase: any): Promise<number> {
  const APP_ID = Deno.env.get("ADZUNA_APP_ID");
  const APP_KEY = Deno.env.get("ADZUNA_APP_KEY");
  if (!APP_ID || !APP_KEY) { console.log("Adzuna keys missing, skipping"); return 0; }
  const searches = [
    { what: "software engineer", where: "India" },
    { what: "software developer fresher", where: "Bangalore" },
    { what: "backend developer", where: "Mumbai" },
    { what: "software engineer graduate", where: "Hyderabad" },
  ];
  let added = 0;
  for (const s of searches) {
    try {
      const url = new URL("https://api.adzuna.com/v1/api/jobs/in/search/1");
      url.searchParams.set("app_id", APP_ID);
      url.searchParams.set("app_key", APP_KEY);
      url.searchParams.set("what", s.what);
      url.searchParams.set("where", s.where);
      url.searchParams.set("results_per_page", "20");
      url.searchParams.set("max_days_old", "14");
      url.searchParams.set("content-type", "application/json");
      const res = await fetch(url.toString(), { signal: AbortSignal.timeout(15000) });
      if (!res.ok) { console.error("Adzuna", res.status); continue; }
      const data = await res.json();
      for (const job of (data.results || [])) {
        if (!job.redirect_url || !job.title) continue;
        const co = job.company?.display_name || "Unknown Company";
        const { type, isFaang } = classifyCompany(co);
        const loc = job.location?.display_name || "";
        const city = extractCity(loc);
        const eid = "adzuna_" + generateExternalId(job.title, co, job.created || "");
        const sal = job.salary_min && job.salary_max
          ? `₹${Math.round(job.salary_min / 100000)}–${Math.round(job.salary_max / 100000)} LPA`
          : null;
        const { error } = await supabase.from("jobs").upsert({
          job_id: eid,
          external_id: eid,
          job_title: job.title,
          company_name: co,
          company_domain: extractDomain("", co),
          company_type: type,
          role_category: classifyRole(job.title),
          city,
          location: loc,
          location_type: loc.toLowerCase().includes("remote") ? "Remote" : "On-site",
          salary_display: sal,
          salary_min: job.salary_min ? Math.round(job.salary_min / 100000) : null,
          salary_max: job.salary_max ? Math.round(job.salary_max / 100000) : null,
          description: (job.description || "").slice(0, 600),
          apply_url: job.redirect_url,
          source: "adzuna",
          is_internship: job.title.toLowerCase().includes("intern"),
          is_faang: isFaang,
          is_active: true,
          posted_date: job.created || new Date().toISOString(),
        }, { onConflict: "external_id", ignoreDuplicates: true });
        if (!error) added++;
      }
      await new Promise((r) => setTimeout(r, 400));
    } catch (e) {
      console.error("Adzuna err", (e as Error).message);
    }
  }
  return added;
}

async function fetchFromApify(supabase: any): Promise<number> {
  const TOKEN = Deno.env.get("APIFY_TOKEN");
  if (!TOKEN) { console.log("Apify token missing, skipping"); return 0; }
  try {
    const res = await fetch(
      "https://api.apify.com/v2/acts/automation-lab~internshala-scraper/run-sync-get-dataset-items?maxItems=50&timeout=90",
      {
        method: "POST",
        headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({ searchQuery: "computer-science", maxResults: 50 }),
        signal: AbortSignal.timeout(100000),
      },
    );
    if (!res.ok) { console.error("Apify", res.status); return 0; }
    const items = await res.json();
    let added = 0;
    for (const item of items) {
      if (!item.title || !item.companyName) continue;
      const applyUrl = item.url ? `https://internshala.com${item.url}` : "https://internshala.com";
      const eid = "apify_" + generateExternalId(item.title, item.companyName, item.postedAt || "");
      const stipend = item.stipend ? `₹${item.stipend}/month` : "Unpaid/Negotiable";
      const { error } = await supabase.from("jobs").upsert({
        job_id: eid,
        external_id: eid,
        job_title: item.title,
        company_name: item.companyName,
        company_domain: extractDomain("", item.companyName),
        company_type: "Internship",
        role_category: classifyRole(item.title),
        city: extractCity(item.location || "India"),
        location: item.location || "India",
        location_type: item.isWorkFromHome ? "Remote" : "On-site",
        salary_display: stipend,
        description: (item.description || "").slice(0, 600),
        apply_url: applyUrl,
        source: "apify_internshala",
        is_internship: true,
        has_ppo: !!item.isPpo,
        is_faang: false,
        is_active: true,
        skills: item.skills || [],
        posted_date: item.postedAt || new Date().toISOString(),
      }, { onConflict: "external_id", ignoreDuplicates: true });
      if (!error) added++;
    }
    return added;
  } catch (e) {
    console.error("Apify err", (e as Error).message);
    return 0;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const startedAt = new Date().toISOString();
  const logRes = await supabase.from("automation_logs").insert({
    function_name: "fetch-real-jobs",
    status: "running",
    started_at: startedAt,
  }).select().single();
  const logId = logRes.data?.id;

  try {
    const settled = await Promise.allSettled([
      fetchFromJSearch(supabase),
      fetchFromAdzuna(supabase),
      fetchFromApify(supabase),
    ]);
    const [jsearch, adzuna, apify] = settled.map((r) => r.status === "fulfilled" ? r.value : 0);
    const total = jsearch + adzuna + apify;

    // Mark stale jobs inactive
    await supabase.from("jobs").update({ is_active: false })
      .lt("posted_date", new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString());

    const finishedAt = new Date().toISOString();
    if (logId) {
      await supabase.from("automation_logs").update({
        status: "success",
        success: true,
        jobs_added: total,
        result: { jsearch, adzuna, apify_internshala: apify, total_added: total },
        finished_at: finishedAt,
        completed_at: finishedAt,
      }).eq("id", logId);
    }

    return new Response(JSON.stringify({
      success: true,
      total_added: total,
      breakdown: { jsearch, adzuna, apify_internshala: apify },
    }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (e) {
    const msg = (e as Error).message;
    const finishedAt = new Date().toISOString();
    if (logId) {
      await supabase.from("automation_logs").update({
        status: "error",
        success: false,
        error: msg,
        error_message: msg,
        finished_at: finishedAt,
        completed_at: finishedAt,
      }).eq("id", logId);
    }
    return new Response(JSON.stringify({ success: false, error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
