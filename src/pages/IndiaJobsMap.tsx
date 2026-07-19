import { useEffect, useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { RefreshCw, X, ArrowRight } from "lucide-react";

// ---------- City SVG coordinates ----------
const CITY_POS: Record<string, { cx: number; cy: number }> = {
  Bangalore: { cx: 280, cy: 430 },
  Mumbai: { cx: 185, cy: 340 },
  Delhi: { cx: 250, cy: 190 },
  Hyderabad: { cx: 285, cy: 370 },
  Pune: { cx: 200, cy: 355 },
  Chennai: { cx: 295, cy: 450 },
  Kolkata: { cx: 370, cy: 280 },
  Noida: { cx: 260, cy: 185 },
  Gurugram: { cx: 245, cy: 195 },
  Ahmedabad: { cx: 175, cy: 270 },
  Kochi: { cx: 245, cy: 490 },
  Chandigarh: { cx: 235, cy: 150 },
  Jaipur: { cx: 215, cy: 225 },
};

const INDIA_PATH =
  "M 230,30 L 280,25 L 330,45 L 370,80 L 390,120 L 400,160 L 410,200 L 420,240 L 415,280 L 400,320 L 380,360 L 360,395 L 340,425 L 310,455 L 290,480 L 270,500 L 250,520 L 230,500 L 210,480 L 185,455 L 160,425 L 140,395 L 120,360 L 105,320 L 90,280 L 85,240 L 95,200 L 105,160 L 115,120 L 130,80 L 160,50 L 195,35 Z";

const FAANG = new Set(["google", "meta", "facebook", "amazon", "apple", "netflix", "microsoft"]);
const PRODUCT = new Set([
  "flipkart", "swiggy", "zomato", "razorpay", "cred", "phonepe", "paytm",
  "uber", "ola", "atlassian", "adobe", "salesforce", "oracle", "linkedin",
  "walmart", "myntra", "nykaa", "freshworks", "zoho",
]);
const SERVICE = new Set([
  "tcs", "infosys", "wipro", "cognizant", "accenture", "capgemini", "hcl",
  "tech mahindra", "ibm", "mindtree",
]);

const LOGO_TOKEN = "pk_VzaLQL7oRaeIJB-bdl7nkQ";

type Job = {
  id: string;
  job_title: string;
  company_name: string | null;
  company_domain: string | null;
  company_type: string | null;
  city: string | null;
  location: string | null;
  apply_url: string | null;
  is_faang: boolean | null;
  is_internship: boolean | null;
  posted_date: string | null;
};

type EnrichedJob = Job & {
  cityKey: string | null;
  type: "FAANG" | "Product" | "Service" | "Startup";
  domain: string | null;
};

type CityAgg = {
  city: string;
  cx: number;
  cy: number;
  count: number;
  jobs: EnrichedJob[];
  faang: number;
  product: number;
  service: number;
  intern: number;
  majority: "FAANG" | "Product" | "Service" | "Startup" | "Mixed";
};

type CityCountRow = {
  city: string | null;
  count: number;
};

type FilterKey = "all" | "faang" | "product" | "service" | "internship";

const TYPE_COLOR: Record<string, string> = {
  FAANG: "#3b82f6",
  Product: "#22c55e",
  Service: "#f59e0b",
  Startup: "#a78bfa",
  Mixed: "#38bdf8",
};

function guessDomain(name: string): string | null {
  if (!name) return null;
  const key = name.toLowerCase().trim();
  const map: Record<string, string> = {
    google: "google.com", meta: "meta.com", facebook: "meta.com",
    amazon: "amazon.com", apple: "apple.com", netflix: "netflix.com",
    microsoft: "microsoft.com", flipkart: "flipkart.com", swiggy: "swiggy.com",
    zomato: "zomato.com", razorpay: "razorpay.com", cred: "cred.club",
    phonepe: "phonepe.com", paytm: "paytm.com", uber: "uber.com",
    tcs: "tcs.com", infosys: "infosys.com", wipro: "wipro.com",
    cognizant: "cognizant.com", accenture: "accenture.com",
  };
  for (const k of Object.keys(map)) if (key.includes(k)) return map[k];
  return null;
}

function classify(j: Job): EnrichedJob {
  const co = (j.company_name || "").toLowerCase();
  let type: EnrichedJob["type"] = "Startup";
  if (j.is_faang || [...FAANG].some((k) => co.includes(k))) type = "FAANG";
  else if (j.company_type === "Product" || [...PRODUCT].some((k) => co.includes(k))) type = "Product";
  else if (j.company_type === "Service" || [...SERVICE].some((k) => co.includes(k))) type = "Service";

  // resolve city key
  let cityKey: string | null = null;
  if (j.city && CITY_POS[j.city]) cityKey = j.city;
  else if (j.location) {
    for (const c of Object.keys(CITY_POS)) {
      if (j.location.toLowerCase().includes(c.toLowerCase())) { cityKey = c; break; }
    }
  }

  return {
    ...j,
    cityKey,
    type,
    domain: j.company_domain || guessDomain(j.company_name || ""),
  };
}

export default function IndiaJobsMap() {
  const [jobs, setJobs] = useState<EnrichedJob[]>([]);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selected, setSelected] = useState<CityAgg | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    await supabase.rpc("get_city_job_counts" as any).then(({ data }) => {
      if (Array.isArray(data)) {
        console.info("City counts", (data as CityCountRow[]).filter((row) => row.city && Number(row.count) > 0));
      }
    });

    const { data } = await supabase
      .from("jobs")
      .select("id,job_title,company_name,company_domain,company_type,city,location,apply_url,is_faang,is_internship,posted_date")
      .eq("is_active", true)
      .order("posted_date", { ascending: false, nullsFirst: false })
      .limit(1000);
    setJobs(((data as Job[]) || []).map(classify));
    const { data: log } = await supabase
      .from("automation_logs")
      .select("finished_at, completed_at")
      .in("function_name", ["fetch-real-jobs", "fetch-jobs"])
      .order("started_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    const ts = log?.completed_at || log?.finished_at;
    if (ts) setLastUpdated(new Date(ts));
    setLoading(false);
  }, []);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const filtered = useMemo(() => jobs.filter((j) => {
    if (!j.cityKey) return false;
    switch (filter) {
      case "faang": return j.type === "FAANG";
      case "product": return j.type === "Product";
      case "service": return j.type === "Service";
      case "internship": return !!j.is_internship;
      default: return true;
    }
  }), [jobs, filter]);

  const cityAggs = useMemo<CityAgg[]>(() => {
    const map = new Map<string, CityAgg>();
    for (const j of filtered) {
      const pos = CITY_POS[j.cityKey!];
      if (!pos) continue;
      let a = map.get(j.cityKey!);
      if (!a) {
        a = { city: j.cityKey!, cx: pos.cx, cy: pos.cy, count: 0, jobs: [], faang: 0, product: 0, service: 0, intern: 0, majority: "Mixed" };
        map.set(j.cityKey!, a);
      }
      a.jobs.push(j);
      a.count++;
      if (j.type === "FAANG") a.faang++;
      else if (j.type === "Product") a.product++;
      else if (j.type === "Service") a.service++;
      if (j.is_internship) a.intern++;
    }
    for (const a of map.values()) {
      const startup = a.count - a.faang - a.product - a.service;
      const ranks: Array<[CityAgg["majority"], number]> = [
        ["FAANG", a.faang], ["Product", a.product], ["Service", a.service], ["Startup", startup],
      ];
      ranks.sort((x, y) => y[1] - x[1]);
      a.majority = ranks[0][1] > 0 ? ranks[0][0] : "Mixed";
    }
    return Array.from(map.values());
  }, [filtered]);

  const totals = useMemo(() => ({
    total: jobs.length,
    cities: new Set(jobs.filter((j) => j.cityKey).map((j) => j.cityKey)).size,
    faang: jobs.filter((j) => j.type === "FAANG").length,
    product: jobs.filter((j) => j.type === "Product").length,
    service: jobs.filter((j) => j.type === "Service").length,
    intern: jobs.filter((j) => j.is_internship).length,
  }), [jobs]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await supabase.functions.invoke("fetch-real-jobs");
      await fetchJobs();
    } finally { setRefreshing(false); }
  };

  const updatedAgo = lastUpdated ? Math.round((Date.now() - lastUpdated.getTime()) / 3_600_000) : null;

  const filters: Array<{ key: FilterKey; label: string }> = [
    { key: "all", label: "🌐 All Jobs" },
    { key: "faang", label: "⭐ FAANG" },
    { key: "product", label: "🚀 Product" },
    { key: "service", label: "🏢 Service" },
    { key: "internship", label: "🎓 Internship" },
  ];

  return (
    <div style={{ background: "#0b1220", minHeight: "100vh" }}>
      <title>India Tech Jobs Map — Live Software Engineer Openings by City | CodeStudio</title>
      <meta name="description" content="Live map of software engineer and internship openings across India. See which companies are hiring in Bangalore, Mumbai, Delhi, Hyderabad, Pune, and 15+ cities. Updated every 6 hours." />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org", "@type": "WebPage",
        name: "India Tech Jobs Map",
        description: "Live map of software engineer openings across Indian cities updated every 6 hours",
      })}</script>

      <Navbar />

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 20px 40px" }}>
        {/* Header */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, marginBottom: 20 }}>
          <div>
            <h1 style={{ fontSize: 34, fontWeight: 800, color: "#fff", margin: 0 }}>India Tech Jobs Map</h1>
            <p style={{ color: "#94a3b8", marginTop: 8, maxWidth: 640 }}>
              Live map of where companies are actively hiring software engineers and interns across India
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#0d1b2e", border: "1px solid #1e2d50", padding: "10px 14px", borderRadius: 10, color: "#cbd5e1", fontSize: 13 }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} />
            <span>
              <strong style={{ color: "#fff" }}>{totals.total}</strong> active openings ·{" "}
              <strong style={{ color: "#fff" }}>{totals.cities}</strong> cities · Updated{" "}
              {updatedAgo === null ? "recently" : updatedAgo <= 0 ? "just now" : `${updatedAgo}h ago`}
            </span>
            <button onClick={handleRefresh} disabled={refreshing}
              style={{ marginLeft: 6, background: "transparent", border: "1px solid #1e2d50", color: "#cbd5e1", borderRadius: 6, padding: 6, cursor: refreshing ? "wait" : "pointer" }}>
              <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {/* Filter pills */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 16 }}>
          {filters.map((f) => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              style={{
                whiteSpace: "nowrap", padding: "8px 16px", borderRadius: 999, fontSize: 13, fontWeight: 600, cursor: "pointer",
                background: filter === f.key ? "#3b82f6" : "#0d1b2e",
                color: filter === f.key ? "#fff" : "#cbd5e1",
                border: `1px solid ${filter === f.key ? "#3b82f6" : "#1e2d50"}`,
              }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* SVG Map + Sidebar */}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 320px", gap: 16 }}>
          <div style={{ background: "#0d1b2e", border: "1px solid #1e2d50", borderRadius: 14, padding: 12, position: "relative", minHeight: 500 }}>
            {loading && (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8" }}>
                Loading job map...
              </div>
            )}
            <svg viewBox="0 0 500 600" style={{ width: "100%", height: "auto", display: "block" }}>
              <defs>
                <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="500" height="600" fill="url(#glow)" />

              {/* India outline */}
              <path d={INDIA_PATH} fill="#0d1a35" stroke="#22c55e" strokeWidth="0.8" strokeLinejoin="round" />

              {/* City dots */}
              {cityAggs.map((agg) => {
                const color = TYPE_COLOR[agg.majority];
                const baseR = Math.min(6 + agg.count * 0.5, 20);
                return (
                  <g key={agg.city} onClick={() => setSelected(agg)} style={{ cursor: "pointer" }}>
                    {/* Pulse */}
                    <circle cx={agg.cx} cy={agg.cy} r={baseR} fill={color} opacity="0.3">
                      <animate attributeName="r" values={`${baseR};${baseR * 2.5};${baseR}`} dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
                    </circle>
                    {/* Solid dot */}
                    <circle cx={agg.cx} cy={agg.cy} r={baseR * 0.55} fill={color}
                      style={{ filter: `drop-shadow(0 0 ${baseR / 2}px ${color})` }} />
                    {/* Label */}
                    <text x={agg.cx + baseR + 5} y={agg.cy - 2} fill="#e2e8f0" fontSize="9" fontWeight="600" textAnchor="start" style={{ pointerEvents: "none" }}>
                      {agg.city}
                    </text>
                    <text x={agg.cx + baseR + 5} y={agg.cy + 8} fill="#94a3b8" fontSize="8" textAnchor="start" style={{ pointerEvents: "none" }}>
                      {agg.count} jobs
                    </text>
                  </g>
                );
              })}

              {cityAggs.length === 0 && !loading && (
                <text x="250" y="300" fill="#64748b" fontSize="14" textAnchor="middle">
                  No jobs for this filter yet
                </text>
              )}
            </svg>

            {/* Legend */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 10, padding: "8px 4px", borderTop: "1px solid #1e2d50", fontSize: 11, color: "#94a3b8" }}>
              {(["FAANG", "Product", "Service", "Startup"] as const).map((t) => (
                <span key={t} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 999, background: TYPE_COLOR[t] }} />
                  {t}
                </span>
              ))}
              <span style={{ marginLeft: "auto", color: "#64748b" }}>Circle size = number of openings</span>
            </div>
          </div>

          {/* Sidebar */}
          <aside style={{ background: "#0d1b2e", border: "1px solid #1e2d50", borderRadius: 14, padding: 16, height: "fit-content" }}>
            <h3 style={{ color: "#fff", fontSize: 14, fontWeight: 700, margin: "0 0 12px" }}>Top hiring cities</h3>
            {cityAggs.sort((a, b) => b.count - a.count).slice(0, 10).map((agg) => (
              <button key={agg.city} onClick={() => setSelected(agg)}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: selected?.city === agg.city ? "#162040" : "transparent", border: "1px solid #1e2d50", borderRadius: 8, padding: "8px 10px", marginBottom: 6, cursor: "pointer", color: "#e2e8f0" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 999, background: TYPE_COLOR[agg.majority] }} />
                  <span style={{ fontSize: 13 }}>{agg.city}</span>
                </span>
                <span style={{ color: "#94a3b8", fontSize: 12 }}>{agg.count}</span>
              </button>
            ))}
            <div style={{ borderTop: "1px solid #1e2d50", marginTop: 12, paddingTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12 }}>
              <div><div style={{ color: "#3b82f6", fontWeight: 700 }}>{totals.faang}</div><div style={{ color: "#94a3b8" }}>FAANG</div></div>
              <div><div style={{ color: "#22c55e", fontWeight: 700 }}>{totals.product}</div><div style={{ color: "#94a3b8" }}>Product</div></div>
              <div><div style={{ color: "#f59e0b", fontWeight: 700 }}>{totals.service}</div><div style={{ color: "#94a3b8" }}>Service</div></div>
              <div><div style={{ color: "#a78bfa", fontWeight: 700 }}>{totals.intern}</div><div style={{ color: "#94a3b8" }}>Interns</div></div>
            </div>
          </aside>
        </div>
      </div>

      {/* Fixed popup on selected city */}
      {selected && (
        <div onClick={() => setSelected(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 60, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()}
            style={{ background: "#0d1b2e", border: "1px solid #1e2d50", borderRadius: 14, padding: 18, maxWidth: 420, width: "100%", color: "#e2e8f0", position: "relative" }}>
            <button onClick={() => setSelected(null)}
              style={{ position: "absolute", right: 10, top: 10, background: "transparent", border: "none", color: "#94a3b8", cursor: "pointer" }}>
              <X size={18} />
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <span style={{ width: 12, height: 12, borderRadius: 999, background: TYPE_COLOR[selected.majority] }} />
              <h3 style={{ margin: 0, fontSize: 20, color: "#fff", fontWeight: 800 }}>{selected.city}</h3>
            </div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 10 }}>{selected.count} active openings</div>
            <div style={{ color: "#cbd5e1", fontSize: 12, marginBottom: 14 }}>
              ⭐ {selected.faang} FAANG · 🚀 {selected.product} Product · 🏢 {selected.service} Service · 🎓 {selected.intern} Interns
            </div>
            <div style={{ color: "#94a3b8", fontSize: 11, marginBottom: 6 }}>Companies hiring here</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, marginBottom: 12 }}>
              {selected.jobs.slice(0, 6).map((c) => (
                <div key={c.id} style={{ background: "#162040", border: "1px solid #1e2d50", padding: 6, borderRadius: 6, overflow: "hidden" }}>
                  {c.domain ? (
                    <img src={`https://img.logo.dev/${c.domain}?token=${LOGO_TOKEN}&size=56`}
                      alt={c.company_name || ""}
                      width={28} height={28}
                      style={{ borderRadius: 4, marginBottom: 3 }}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
                  ) : (
                    <div style={{ width: 28, height: 28, background: "#1e2d50", color: "#fff", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, marginBottom: 3, fontSize: 12 }}>
                      {(c.company_name || "?")[0]}
                    </div>
                  )}
                  <div style={{ fontSize: 10, color: "#e2e8f0", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {c.company_name || "—"}
                  </div>
                  <div style={{ fontSize: 9, color: "#94a3b8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {c.job_title}
                  </div>
                </div>
              ))}
            </div>
            <Link to={`/hiring-alerts?city=${encodeURIComponent(selected.city)}`}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#3b82f6", color: "#fff", padding: "10px", borderRadius: 8, fontWeight: 600, fontSize: 13, textDecoration: "none" }}>
              View all {selected.count} jobs in {selected.city} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
