import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useIsMobile } from "@/hooks/use-mobile";
import { RefreshCw, X, ArrowRight } from "lucide-react";

// ---------- Static data ----------
const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  Bangalore: { lat: 12.9716, lng: 77.5946 },
  Bengaluru: { lat: 12.9716, lng: 77.5946 },
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Delhi: { lat: 28.7041, lng: 77.1025 },
  "New Delhi": { lat: 28.6139, lng: 77.209 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Pune: { lat: 18.5204, lng: 73.8567 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
  Kolkata: { lat: 22.5726, lng: 88.3639 },
  Ahmedabad: { lat: 23.0225, lng: 72.5714 },
  Noida: { lat: 28.5355, lng: 77.391 },
  Gurugram: { lat: 28.4595, lng: 77.0266 },
  Gurgaon: { lat: 28.4595, lng: 77.0266 },
  Kochi: { lat: 9.9312, lng: 76.2673 },
  Chandigarh: { lat: 30.7333, lng: 76.7794 },
  Jaipur: { lat: 26.9124, lng: 75.7873 },
  Indore: { lat: 22.7196, lng: 75.8577 },
};

const FAANG = new Set([
  "google", "meta", "facebook", "amazon", "apple", "netflix", "microsoft",
]);
const PRODUCT = new Set([
  "flipkart", "swiggy", "zomato", "razorpay", "cred", "phonepe", "paytm",
  "uber", "ola", "atlassian", "adobe", "salesforce", "oracle", "linkedin",
  "walmart", "myntra", "nykaa", "zerodha", "groww", "postman", "freshworks",
  "zoho", "intuit", "servicenow", "vmware", "nvidia", "arista",
]);
const SERVICE = new Set([
  "tcs", "infosys", "wipro", "cognizant", "accenture", "capgemini", "hcl",
  "tech mahindra", "ibm", "mindtree", "ltimindtree", "deloitte", "pwc", "ey",
]);

const MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#0d1b2e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#6b7a99" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0b1220" }] },
  { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#1e2d50" }] },
  { featureType: "administrative.land_parcel", elementType: "labels.text.fill", stylers: [{ color: "#334155" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#162040" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#1a2d50" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#060e1a" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#1e3a5f" }] },
];

type FilterKey = "all" | "faang" | "product" | "service" | "internship";

interface JobRow {
  id: string;
  job_title: string;
  company_name: string | null;
  location: string | null;
  apply_url: string | null;
  category: string | null;
  posted_date: string | null;
}

interface JobEnriched extends JobRow {
  city: string | null;
  is_faang: boolean;
  is_internship: boolean;
  company_type: "FAANG" | "Product" | "Service" | "Startup";
  company_domain: string | null;
}

interface CityAgg {
  city: string;
  lat: number;
  lng: number;
  jobs: JobEnriched[];
  count: number;
  faang: number;
  product: number;
  service: number;
  intern: number;
  majorityType: JobEnriched["company_type"] | "Mixed";
}

function guessDomain(name: string): string | null {
  if (!name) return null;
  const key = name.toLowerCase().trim();
  const map: Record<string, string> = {
    google: "google.com", meta: "meta.com", facebook: "meta.com",
    amazon: "amazon.com", apple: "apple.com", netflix: "netflix.com",
    microsoft: "microsoft.com", flipkart: "flipkart.com", swiggy: "swiggy.com",
    zomato: "zomato.com", razorpay: "razorpay.com", cred: "cred.club",
    phonepe: "phonepe.com", paytm: "paytm.com", uber: "uber.com",
    ola: "olacabs.com", adobe: "adobe.com", salesforce: "salesforce.com",
    oracle: "oracle.com", linkedin: "linkedin.com", walmart: "walmart.com",
    tcs: "tcs.com", infosys: "infosys.com", wipro: "wipro.com",
    cognizant: "cognizant.com", accenture: "accenture.com", capgemini: "capgemini.com",
    hcl: "hcltech.com", ibm: "ibm.com", deloitte: "deloitte.com",
  };
  for (const k of Object.keys(map)) if (key.includes(k)) return map[k];
  const slug = key.replace(/[^a-z0-9]/g, "");
  if (!slug) return null;
  return `${slug}.com`;
}

function classifyJob(j: JobRow): JobEnriched {
  const nameLower = (j.company_name || "").toLowerCase();
  const titleLower = (j.job_title || "").toLowerCase();
  const catLower = (j.category || "").toLowerCase();

  let is_faang = false;
  for (const k of FAANG) if (nameLower.includes(k)) { is_faang = true; break; }

  let company_type: JobEnriched["company_type"] = "Startup";
  if (is_faang) company_type = "FAANG";
  else {
    for (const k of PRODUCT) if (nameLower.includes(k)) { company_type = "Product"; break; }
    if (company_type === "Startup") for (const k of SERVICE) if (nameLower.includes(k)) { company_type = "Service"; break; }
  }

  const is_internship = titleLower.includes("intern") || catLower.includes("intern");

  // parse city
  let city: string | null = null;
  if (j.location) {
    const parts = j.location.split(",").map((s) => s.trim());
    for (const p of parts) {
      const found = Object.keys(CITY_COORDS).find(
        (c) => c.toLowerCase() === p.toLowerCase(),
      );
      if (found) { city = found === "Bengaluru" ? "Bangalore" : found; break; }
    }
  }

  return {
    ...j,
    city,
    is_faang,
    is_internship,
    company_type,
    company_domain: guessDomain(j.company_name || ""),
  };
}

const TYPE_COLOR: Record<string, string> = {
  FAANG: "#3b82f6",
  Product: "#22c55e",
  Service: "#f59e0b",
  Startup: "#a78bfa",
  Mixed: "#38bdf8",
};

// ---------- Google Maps loader ----------
let mapsPromise: Promise<any> | null = null;
function loadGoogleMaps(): Promise<any> {
  if (mapsPromise) return mapsPromise;
  const key = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY;
  const channel = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID;
  mapsPromise = new Promise((resolve, reject) => {
    if ((window as any).google?.maps) { resolve((window as any).google); return; }
    (window as any).__initIndiaJobsMap = () => resolve((window as any).google);
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__initIndiaJobsMap${channel ? `&channel=${channel}` : ""}`;
    s.async = true;
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return mapsPromise;
}

// ---------- Component ----------
export default function IndiaJobsMap() {
  const isMobile = useIsMobile();
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const infoRef = useRef<any>(null);

  const [jobs, setJobs] = useState<JobEnriched[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [sheetCity, setSheetCity] = useState<CityAgg | null>(null); // mobile bottom sheet

  const fetchJobs = useCallback(async () => {
    const { data, error } = await supabase
      .from("jobs")
      .select("id, job_title, company_name, location, apply_url, category, posted_date")
      .order("posted_date", { ascending: false })
      .limit(1000);
    if (!error && data) {
      setJobs(data.map(classifyJob));
    }
    // last_updated from automation_logs
    const { data: log } = await supabase
      .from("automation_logs")
      .select("finished_at")
      .eq("function_name", "fetch-jobs")
      .eq("success", true)
      .order("finished_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (log?.finished_at) setLastUpdated(new Date(log.finished_at));
    setLoading(false);
  }, []);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      if (!j.city) return false;
      switch (filter) {
        case "faang": return j.is_faang;
        case "product": return j.company_type === "Product";
        case "service": return j.company_type === "Service";
        case "internship": return j.is_internship;
        default: return true;
      }
    });
  }, [jobs, filter]);

  const cityAggs = useMemo<CityAgg[]>(() => {
    const map = new Map<string, CityAgg>();
    for (const j of filtered) {
      const coords = CITY_COORDS[j.city!];
      if (!coords) continue;
      let agg = map.get(j.city!);
      if (!agg) {
        agg = { city: j.city!, lat: coords.lat, lng: coords.lng, jobs: [], count: 0, faang: 0, product: 0, service: 0, intern: 0, majorityType: "Mixed" };
        map.set(j.city!, agg);
      }
      agg.jobs.push(j);
      agg.count++;
      if (j.is_faang) agg.faang++;
      if (j.company_type === "Product") agg.product++;
      if (j.company_type === "Service") agg.service++;
      if (j.is_internship) agg.intern++;
    }
    for (const agg of map.values()) {
      const counts: Array<[CityAgg["majorityType"], number]> = [
        ["FAANG", agg.faang], ["Product", agg.product], ["Service", agg.service],
        ["Startup", agg.jobs.filter((x) => x.company_type === "Startup").length],
      ];
      counts.sort((a, b) => b[1] - a[1]);
      agg.majorityType = counts[0][1] > 0 ? counts[0][0] : "Mixed";
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count).slice(0, 20);
  }, [filtered]);

  const totals = useMemo(() => {
    const faang = jobs.filter((j) => j.is_faang).length;
    const product = jobs.filter((j) => j.company_type === "Product").length;
    const service = jobs.filter((j) => j.company_type === "Service").length;
    const intern = jobs.filter((j) => j.is_internship).length;
    const cities = new Set(jobs.filter((j) => j.city).map((j) => j.city)).size;
    return { faang, product, service, intern, cities, total: jobs.length };
  }, [jobs]);

  // Init map
  useEffect(() => {
    let cancelled = false;
    loadGoogleMaps().then((google) => {
      if (cancelled || !mapEl.current || mapRef.current) return;
      mapRef.current = new google.maps.Map(mapEl.current, {
        center: { lat: 20.5937, lng: 78.9629 },
        zoom: isMobile ? 4 : 5,
        disableDefaultUI: true,
        zoomControl: true,
        styles: MAP_STYLES,
        backgroundColor: "#0b1220",
      });
      infoRef.current = new google.maps.InfoWindow({ disableAutoPan: false });
    }).catch((e) => console.error("Google Maps failed:", e));
    return () => { cancelled = true; };
  }, [isMobile]);

  // Render markers
  useEffect(() => {
    const google = (window as any).google;
    if (!google?.maps || !mapRef.current) return;
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    for (const agg of cityAggs) {
      const color = TYPE_COLOR[agg.majorityType];
      const size = 10 + Math.min(agg.count / 5, 20);
      const marker = new google.maps.Marker({
        position: { lat: agg.lat, lng: agg.lng },
        map: mapRef.current,
        title: `${agg.city} — ${agg.count} openings`,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: size / 2,
          fillColor: color,
          fillOpacity: 0.95,
          strokeColor: "#ffffff",
          strokeOpacity: 0.6,
          strokeWeight: 2,
        },
      });
      marker.addListener("click", () => openCity(agg));
      markersRef.current.push(marker);
    }
  }, [cityAggs]);

  const openCity = useCallback((agg: CityAgg) => {
    if (isMobile) { setSheetCity(agg); return; }
    const google = (window as any).google;
    if (!google?.maps || !mapRef.current) return;
    const companies = agg.jobs.slice(0, 6);
    const html = `
      <div style="background:#162040;color:#e2e8f0;padding:14px;border-radius:10px;max-width:280px;font-family:inherit;">
        <div style="font-size:16px;font-weight:700;color:#fff;">${agg.city}</div>
        <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">${agg.count} active openings</div>
        <div style="font-size:11px;color:#cbd5e1;margin-bottom:10px;">
          ⭐ ${agg.faang} FAANG &nbsp; 🚀 ${agg.product} Product &nbsp; 🎓 ${agg.intern} Interns
        </div>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Companies hiring here</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;">
          ${companies.map((c) => `
            <div style="background:#0d1b2e;padding:6px;border-radius:6px;border:1px solid #1e2d50;overflow:hidden;">
              ${c.company_domain
                ? `<img src="https://img.logo.dev/${c.company_domain}?token=pk_VzaLQL7oRaeIJB-bdl7nkQ&size=56" width="28" height="28" style="border-radius:4px;display:block;margin-bottom:3px;" onerror="this.style.display='none'"/>`
                : `<div style="width:28px;height:28px;background:#1e2d50;color:#fff;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;margin-bottom:3px;">${(c.company_name || "?")[0]}</div>`}
              <div style="font-size:9px;color:#e2e8f0;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.company_name || "—"}</div>
              <div style="font-size:8px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.job_title}</div>
            </div>`).join("")}
        </div>
        <a href="/hiring-alerts?city=${encodeURIComponent(agg.city)}" style="display:block;text-align:center;background:#3b82f6;color:#fff;padding:8px;border-radius:6px;font-size:12px;font-weight:600;text-decoration:none;">
          View all ${agg.count} jobs in ${agg.city} →
        </a>
      </div>`;
    infoRef.current.setContent(html);
    infoRef.current.setPosition({ lat: agg.lat, lng: agg.lng });
    infoRef.current.open(mapRef.current);
    mapRef.current.panTo({ lat: agg.lat, lng: agg.lng });
  }, [isMobile]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await supabase.functions.invoke("fetch-jobs");
      await fetchJobs();
    } finally {
      setRefreshing(false);
    }
  };

  const maxCount = cityAggs[0]?.count || 1;
  const updatedAgo = lastUpdated
    ? Math.round((Date.now() - lastUpdated.getTime()) / 3_600_000)
    : null;

  const filters: Array<{ key: FilterKey; label: string }> = [
    { key: "all", label: "🌐 All Jobs" },
    { key: "faang", label: "⭐ FAANG" },
    { key: "product", label: "🚀 Product" },
    { key: "service", label: "🏢 Service" },
    { key: "internship", label: "🎓 Internship" },
  ];

  return (
    <div style={{ background: "#0b1220", minHeight: "100vh" }}>
      {/* SEO */}
      <title>India Tech Jobs Map — Live Software Engineer Openings by City | CodeStudio</title>
      <meta name="description" content="Live map of software engineer and internship openings across India. See which companies are hiring in Bangalore, Mumbai, Delhi, Hyderabad, Pune, and 15+ cities. Updated every 6 hours." />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "India Tech Jobs Map",
        description: "Live map of software engineer openings across Indian cities updated every 6 hours",
      })}</script>

      <style>{`
        @keyframes ijm-pulse { 0% { transform: scale(1); opacity: 0.7 } 100% { transform: scale(2); opacity: 0 } }
        .ijm-pill { transition: all .2s ease; }
        .ijm-pill:hover { transform: translateY(-1px); }
      `}</style>

      <Navbar />

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 20px 40px" }}>
        {/* Header */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 20 }}>
          <div>
            <h1 style={{ fontSize: 34, fontWeight: 800, color: "#fff", margin: 0, lineHeight: 1.1 }}>India Tech Jobs Map</h1>
            <p style={{ color: "#94a3b8", marginTop: 8, maxWidth: 640 }}>
              Live map of where companies are actively hiring software engineers and interns across India
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#0d1b2e", border: "1px solid #1e2d50", padding: "10px 14px", borderRadius: 10, color: "#cbd5e1", fontSize: 13 }}>
            <span style={{ position: "relative", display: "inline-flex", width: 10, height: 10 }}>
              <span style={{ position: "absolute", inset: 0, borderRadius: 999, background: "#22c55e", animation: "ijm-pulse 1.6s infinite" }} />
              <span style={{ position: "relative", width: 10, height: 10, borderRadius: 999, background: "#22c55e" }} />
            </span>
            <span>
              <strong style={{ color: "#fff" }}>{totals.total}</strong> active openings across{" "}
              <strong style={{ color: "#fff" }}>{totals.cities}</strong> cities · Updated{" "}
              {updatedAgo === null ? "recently" : updatedAgo <= 0 ? "just now" : `${updatedAgo}h ago`}
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 16 }}>
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="ijm-pill"
              style={{
                whiteSpace: "nowrap",
                padding: "8px 16px",
                borderRadius: 999,
                border: `1px solid ${filter === f.key ? "#3b82f6" : "#1e2d50"}`,
                background: filter === f.key ? "#1e40af" : "#0d1b2e",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Map + sidebar */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 240px", gap: 16 }}>
          <div
            ref={mapEl}
            style={{
              width: "100%",
              height: isMobile ? "70vh" : 620,
              borderRadius: 12,
              border: "1px solid #1e2d50",
              background: "#0d1b2e",
            }}
          />

          {!isMobile && (
            <aside style={{ background: "#0d1b2e", border: "1px solid #1e2d50", borderRadius: 12, padding: 14, height: 620, display: "flex", flexDirection: "column" }}>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Top Cities by Openings</div>
              <div style={{ overflowY: "auto", flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                {cityAggs.length === 0 && (
                  <div style={{ color: "#64748b", fontSize: 12 }}>{loading ? "Loading jobs…" : "No data yet."}</div>
                )}
                {cityAggs.map((c) => (
                  <button
                    key={c.city}
                    onClick={() => { mapRef.current?.panTo({ lat: c.lat, lng: c.lng }); mapRef.current?.setZoom(8); openCity(c); }}
                    style={{ textAlign: "left", background: "transparent", border: "1px solid transparent", padding: "6px 8px", borderRadius: 8, cursor: "pointer", color: "#cbd5e1" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#162040")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, marginBottom: 4 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#fff", fontWeight: 600 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 999, background: TYPE_COLOR[c.majorityType] }} />
                        {c.city}
                      </span>
                      <span style={{ color: "#94a3b8" }}>{c.count}</span>
                    </div>
                    <div style={{ height: 4, background: "#0b1220", borderRadius: 999, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${(c.count / maxCount) * 100}%`, background: TYPE_COLOR[c.majorityType] }} />
                    </div>
                  </button>
                ))}
              </div>
              <div style={{ borderTop: "1px solid #1e2d50", paddingTop: 10, marginTop: 10, color: "#94a3b8", fontSize: 11 }}>
                Last updated: {lastUpdated ? lastUpdated.toLocaleString() : "—"}
                <button
                  onClick={handleRefresh}
                  disabled={refreshing}
                  style={{ marginTop: 8, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#1e40af", color: "#fff", border: 0, padding: "8px 10px", borderRadius: 8, cursor: refreshing ? "wait" : "pointer", fontSize: 12, fontWeight: 600 }}
                >
                  <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
                  {refreshing ? "Refreshing…" : "Refresh data"}
                </button>
              </div>
            </aside>
          )}
        </div>

        {/* Mobile chip row */}
        {isMobile && (
          <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "12px 0 4px" }}>
            {cityAggs.map((c) => (
              <button
                key={c.city}
                onClick={() => { mapRef.current?.panTo({ lat: c.lat, lng: c.lng }); mapRef.current?.setZoom(8); openCity(c); }}
                style={{ whiteSpace: "nowrap", background: "#0d1b2e", border: "1px solid #1e2d50", borderRadius: 999, padding: "8px 12px", color: "#fff", fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}
              >
                <span style={{ width: 8, height: 8, borderRadius: 999, background: TYPE_COLOR[c.majorityType] }} />
                {c.city} · {c.count}
              </button>
            ))}
          </div>
        )}

        {/* Bottom cards */}
        <div style={{ marginTop: 32 }}>
          <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 700, marginBottom: 14 }}>Browse by company type</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
            {[
              { label: "FAANG Roles", icon: "⭐", count: totals.faang, type: "FAANG" },
              { label: "Product Companies", icon: "🚀", count: totals.product, type: "Product" },
              { label: "Service Companies", icon: "🏢", count: totals.service, type: "Service" },
              { label: "Internships", icon: "🎓", count: totals.intern, type: "Internship" },
            ].map((c) => (
              <Link
                key={c.type}
                to={`/hiring-alerts?type=${c.type}`}
                style={{ background: "#0d1b2e", border: "1px solid #1e2d50", borderRadius: 12, padding: 18, color: "#fff", textDecoration: "none", display: "block" }}
              >
                <div style={{ fontSize: 26, marginBottom: 6 }}>{c.icon}</div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{c.label}</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>{c.count} openings</div>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 18 }}>
            <Link to="/company-problems" style={{ color: "#38bdf8", fontWeight: 600 }}>
              Prepare for companies hiring near you →
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile bottom sheet */}
      {isMobile && sheetCity && (
        <div
          onClick={() => setSheetCity(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 60, display: "flex", alignItems: "flex-end" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: "#162040", width: "100%", borderRadius: "16px 16px 0 0", padding: 18, maxHeight: "80vh", overflowY: "auto", border: "1px solid #2a4080" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ color: "#fff", fontSize: 18, fontWeight: 700 }}>{sheetCity.city}</div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>{sheetCity.count} active openings</div>
              </div>
              <button onClick={() => setSheetCity(null)} style={{ background: "transparent", border: 0, color: "#fff" }}>
                <X size={20} />
              </button>
            </div>
            <div style={{ color: "#cbd5e1", fontSize: 12, marginTop: 8 }}>
              ⭐ {sheetCity.faang} FAANG · 🚀 {sheetCity.product} Product · 🎓 {sheetCity.intern} Interns
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginTop: 12 }}>
              {sheetCity.jobs.slice(0, 6).map((c) => (
                <div key={c.id} style={{ background: "#0d1b2e", padding: 8, borderRadius: 8, border: "1px solid #1e2d50" }}>
                  {c.company_domain ? (
                    <img src={`https://img.logo.dev/${c.company_domain}?token=pk_VzaLQL7oRaeIJB-bdl7nkQ&size=56`} width={28} height={28} style={{ borderRadius: 4, marginBottom: 4 }} onError={(e) => ((e.currentTarget.style.display = "none"))} />
                  ) : (
                    <div style={{ width: 28, height: 28, background: "#1e2d50", color: "#fff", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, marginBottom: 4 }}>
                      {(c.company_name || "?")[0]}
                    </div>
                  )}
                  <div style={{ color: "#e2e8f0", fontSize: 10, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.company_name}</div>
                  <div style={{ color: "#94a3b8", fontSize: 9, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.job_title}</div>
                </div>
              ))}
            </div>
            <Link to={`/hiring-alerts?city=${encodeURIComponent(sheetCity.city)}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, background: "#3b82f6", color: "#fff", padding: 10, borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
              View all {sheetCity.count} jobs in {sheetCity.city} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
