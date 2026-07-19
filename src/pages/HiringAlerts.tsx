import { useEffect, useMemo, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Bell, MapPin, Building2, Search, Loader2, ExternalLink, X } from "lucide-react";

type Job = {
  id: string;
  job_title: string;
  company_name: string | null;
  company_domain: string | null;
  company_type: string | null;
  role_category: string | null;
  city: string | null;
  location: string | null;
  location_type: string | null;
  salary_display: string | null;
  description: string | null;
  skills: string[] | null;
  apply_url: string | null;
  source: string | null;
  is_internship: boolean | null;
  has_ppo?: boolean | null;
  is_faang: boolean | null;
  posted_date: string | null;
};

const LOGO_TOKEN = "pk_VzaLQL7oRaeIJB-bdl7nkQ";

function timeAgo(iso: string | null) {
  if (!iso) return "recently";
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

function typeBadge(type: string | null, isFaang: boolean | null, isIntern: boolean | null) {
  if (isFaang) return { label: "FAANG", bg: "#3b82f6", fg: "#fff" };
  if (isIntern || type === "Internship") return { label: "Internship", bg: "#7c3aed", fg: "#fff" };
  if (type === "Service") return { label: "Service", bg: "#6b7280", fg: "#fff" };
  if (type === "Product") return { label: "Product", bg: "#22c55e", fg: "#001a08" };
  return { label: "Startup", bg: "#f59e0b", fg: "#1a0f00" };
}

function sourceLabel(s: string | null) {
  if (s === "jsearch") return "via LinkedIn/Indeed";
  if (s === "adzuna") return "via Adzuna";
  if (s === "apify_internshala") return "via Internshala";
  return "Direct";
}

const COMPANY_FILTERS = ["All", "FAANG", "Product", "Service", "Startup", "Internship"] as const;
const ROLE_FILTERS = ["All Roles", "SDE", "Data", "ML/AI", "DevOps", "QA"] as const;
const LOCATIONS = ["All India", "Bangalore", "Mumbai", "Delhi", "Hyderabad", "Pune", "Chennai", "Remote"];
const SOURCES = ["All Sources", "LinkedIn/Indeed", "Internshala", "Direct"];

const PAGE = 20;

export default function HiringAlerts() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [companyFilter, setCompanyFilter] = useState<(typeof COMPANY_FILTERS)[number]>("All");
  const [roleFilter, setRoleFilter] = useState<(typeof ROLE_FILTERS)[number]>("All Roles");
  const [location, setLocation] = useState<string>(() => searchParams.get("city") || "All India");
  const [source, setSource] = useState<string>("All Sources");
  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const [stats, setStats] = useState({ total: 0, today: 0, intern: 0, faang: 0 });
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const buildQuery = useCallback(() => {
    let q = supabase.from("jobs").select("*", { count: "exact" }).eq("is_active", true);

    if (companyFilter === "FAANG") q = q.eq("is_faang", true);
    else if (companyFilter === "Internship") q = q.eq("is_internship", true);
    else if (companyFilter !== "All") q = q.eq("company_type", companyFilter);

    if (roleFilter !== "All Roles") q = q.eq("role_category", roleFilter);

    if (location !== "All India") q = q.eq("city", location);

    if (source !== "All Sources") {
      const map: Record<string, string> = {
        "LinkedIn/Indeed": "jsearch",
        Internshala: "apify_internshala",
        Direct: "adzuna",
      };
      q = q.eq("source", map[source]);
    }

    if (search.trim()) {
      const s = search.trim();
      q = q.or(`job_title.ilike.%${s}%,company_name.ilike.%${s}%`);
    }
    return q.order("posted_date", { ascending: false, nullsFirst: false });
  }, [companyFilter, roleFilter, location, source, search]);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    const { data, count } = await buildQuery().range(0, PAGE - 1);
    setJobs((data as Job[]) || []);
    setTotal(count || 0);
    setOffset(PAGE);
    setLoading(false);
  }, [buildQuery]);

  const loadMore = async () => {
    setLoadingMore(true);
    const { data } = await buildQuery().range(offset, offset + PAGE - 1);
    setJobs((prev) => [...prev, ...((data as Job[]) || [])]);
    setOffset(offset + PAGE);
    setLoadingMore(false);
  };

  useEffect(() => { loadInitial(); }, [loadInitial]);

  // Stats
  useEffect(() => {
    (async () => {
      const midnight = new Date();
      midnight.setHours(0, 0, 0, 0);
      const [t, today, intern, faang, log] = await Promise.all([
        supabase.from("jobs").select("id", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("jobs").select("id", { count: "exact", head: true }).gte("created_at", midnight.toISOString()),
        supabase.from("jobs").select("id", { count: "exact", head: true }).eq("is_active", true).eq("is_internship", true),
        supabase.from("jobs").select("id", { count: "exact", head: true }).eq("is_active", true).eq("is_faang", true),
        supabase.from("automation_logs").select("finished_at,completed_at").eq("function_name", "fetch-real-jobs").order("started_at", { ascending: false }).limit(1).maybeSingle(),
      ]);
      setStats({ total: t.count || 0, today: today.count || 0, intern: intern.count || 0, faang: faang.count || 0 });
      setLastUpdated(log.data?.completed_at || log.data?.finished_at || null);
    })();
  }, []);

  const clearFilters = () => {
    setCompanyFilter("All"); setRoleFilter("All Roles");
    setLocation("All India"); setSource("All Sources"); setSearch("");
  };

  const trackClick = (jobId: string) => {
    supabase.from("job_clicks").insert({ job_id: jobId, user_id: user?.id || null }).then(() => {});
  };

  const openApply = (job: Job) => {
    if (!job.apply_url) return;
    trackClick(job.id);
    window.open(job.apply_url, "_blank", "noopener,noreferrer");
  };

  const StatCard = ({ label, value, color }: any) => (
    <div style={{ background: "#0d1b2e", border: "1px solid #1e2d50", padding: "12px 16px", borderRadius: 10, minWidth: 130 }}>
      <div style={{ color, fontSize: 22, fontWeight: 800 }}>{value}</div>
      <div style={{ color: "#94a3b8", fontSize: 12 }}>{label}</div>
    </div>
  );

  return (
    <div style={{ background: "#0b1220", minHeight: "100vh" }}>
      <title>Hiring Alerts — Real Fresher Jobs & Internships in India | CodeStudio</title>
      <meta name="description" content="Real fresher software jobs and internships in India — fetched daily from LinkedIn, Indeed, Internshala. Click any job to apply directly." />
      <Navbar />

      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 20px 60px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
          <div style={{ width: 52, height: 52, background: "rgba(34,197,94,0.15)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Bell size={24} color="#22c55e" />
          </div>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: "#fff", margin: 0 }}>Hiring Alerts</h1>
            <p style={{ color: "#94a3b8", margin: "4px 0 0" }}>
              Real fresher jobs and internships — fetched from LinkedIn, Indeed, Internshala daily
            </p>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "18px 0 6px" }}>
          <StatCard label="Total Jobs" value={stats.total} color="#fff" />
          <StatCard label="Added Today" value={stats.today} color="#22c55e" />
          <StatCard label="Internships" value={stats.intern} color="#a78bfa" />
          <StatCard label="FAANG Roles" value={stats.faang} color="#3b82f6" />
        </div>
        <div style={{ color: "#64748b", fontSize: 12, marginBottom: 22 }}>
          Last updated: {lastUpdated ? timeAgo(lastUpdated) : "—"}
        </div>

        {/* Filters */}
        <div style={{ position: "sticky", top: 76, zIndex: 20, background: "rgba(11,18,32,0.94)", backdropFilter: "blur(8px)", padding: "14px", borderRadius: 12, border: "1px solid #1e2d50", marginBottom: 20 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
            {COMPANY_FILTERS.map((c) => (
              <button key={c} onClick={() => setCompanyFilter(c)}
                style={{ padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 600, cursor: "pointer",
                  background: companyFilter === c ? "#22c55e" : "#0d1b2e",
                  color: companyFilter === c ? "#001a08" : "#cbd5e1",
                  border: `1px solid ${companyFilter === c ? "#22c55e" : "#1e2d50"}` }}>
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
            {ROLE_FILTERS.map((r) => (
              <button key={r} onClick={() => setRoleFilter(r)}
                style={{ padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 500, cursor: "pointer",
                  background: roleFilter === r ? "#3b82f6" : "#0d1b2e",
                  color: roleFilter === r ? "#fff" : "#94a3b8",
                  border: `1px solid ${roleFilter === r ? "#3b82f6" : "#1e2d50"}` }}>
                {r}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <select value={location} onChange={(e) => setLocation(e.target.value)}
              style={{ background: "#0d1b2e", color: "#e2e8f0", border: "1px solid #1e2d50", padding: "8px 12px", borderRadius: 8, fontSize: 13 }}>
              {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
            </select>
            <select value={source} onChange={(e) => setSource(e.target.value)}
              style={{ background: "#0d1b2e", color: "#e2e8f0", border: "1px solid #1e2d50", padding: "8px 12px", borderRadius: 8, fontSize: 13 }}>
              {SOURCES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
              <Search size={14} style={{ position: "absolute", left: 10, top: 11, color: "#64748b" }} />
              <input value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company or role..."
                style={{ width: "100%", background: "#0d1b2e", color: "#e2e8f0", border: "1px solid #1e2d50", padding: "8px 12px 8px 30px", borderRadius: 8, fontSize: 13 }} />
            </div>
          </div>
        </div>

        {/* Jobs grid */}
        {loading ? (
          <div style={{ textAlign: "center", padding: 60, color: "#94a3b8" }}>
            <Loader2 className="animate-spin" size={28} style={{ margin: "0 auto 10px" }} />
            Loading real jobs...
          </div>
        ) : jobs.length === 0 ? (
          <div style={{ textAlign: "center", padding: 60, color: "#94a3b8", background: "#0d1b2e", borderRadius: 12, border: "1px solid #1e2d50" }}>
            {stats.total === 0 ? (
              <>
                <Loader2 className="animate-spin" size={28} style={{ margin: "0 auto 10px" }} />
                Job data is loading — check back in a few minutes
              </>
            ) : (
              <>
                <div style={{ marginBottom: 12 }}>No jobs found for these filters</div>
                <button onClick={clearFilters}
                  style={{ background: "#22c55e", color: "#001a08", border: "none", padding: "8px 20px", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>
                  Clear filters
                </button>
              </>
            )}
          </div>
        ) : (
          <>
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 12 }}>
              Showing {jobs.length} of {total} jobs
            </div>
            <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(420px, 1fr))" }}>
              {jobs.map((job) => {
                const badge = typeBadge(job.company_type, job.is_faang, job.is_internship);
                const leftBorder = job.is_faang ? "#3b82f6" : (job.is_internship || job.company_type === "Internship") ? "#7c3aed" : "transparent";
                return (
                  <div key={job.id} onClick={() => setSelectedJob(job)} role="button" tabIndex={0}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setSelectedJob(job); }}
                    style={{ background: "#0d1b2e", border: "1px solid #1e2d50", borderLeft: `3px solid ${leftBorder === "transparent" ? "#1e2d50" : leftBorder}`, borderRadius: 12, padding: 16, display: "flex", flexDirection: "column", gap: 10, cursor: "pointer" }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <div style={{ width: 44, height: 44, background: "#162040", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                        {job.company_domain ? (
                          <img src={`https://img.logo.dev/${job.company_domain}?token=${LOGO_TOKEN}&size=80`}
                            alt={job.company_name || ""}
                            width={40} height={40}
                            style={{ borderRadius: 6, objectFit: "contain" }}
                            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
                        ) : (
                          <Building2 size={22} color="#64748b" />
                        )}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                          <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 14 }}>{job.company_name}</div>
                          <span style={{ background: badge.bg, color: badge.fg, padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700 }}>
                            {badge.label}
                          </span>
                        </div>
                        <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginTop: 4, lineHeight: 1.3 }}>{job.job_title}</div>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, color: "#94a3b8", fontSize: 12 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <MapPin size={12} /> {job.city || job.location || "India"}
                      </span>
                      {job.location_type && <span>💻 {job.location_type}</span>}
                      {job.salary_display && <span style={{ color: "#22c55e", fontWeight: 600 }}>💰 {job.salary_display}</span>}
                    </div>

                    {job.skills && job.skills.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {job.skills.slice(0, 5).map((s, i) => (
                          <span key={i} style={{ background: "#162040", color: "#cbd5e1", padding: "2px 8px", borderRadius: 6, fontSize: 10 }}>
                            {s}
                          </span>
                        ))}
                      </div>
                    )}

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4, paddingTop: 10, borderTop: "1px solid #1e2d50" }}>
                      <div style={{ color: "#64748b", fontSize: 11 }}>
                        {sourceLabel(job.source)} · {timeAgo(job.posted_date)}
                      </div>
                      <a href={job.apply_url || "#"} target="_blank" rel="noopener noreferrer"
                        onClick={(e) => { e.stopPropagation(); trackClick(job.id); }}
                        style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "8px 16px", background: "#22c55e", color: "#001a08", borderRadius: 8, fontWeight: 700, fontSize: 12, textDecoration: "none" }}>
                        Apply Now <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {jobs.length < total && (
              <div style={{ textAlign: "center", marginTop: 24 }}>
                <button onClick={loadMore} disabled={loadingMore}
                  style={{ background: "#3b82f6", color: "#fff", border: "none", padding: "10px 24px", borderRadius: 10, fontWeight: 600, cursor: loadingMore ? "wait" : "pointer" }}>
                  {loadingMore ? "Loading..." : `Load ${Math.min(PAGE, total - jobs.length)} more`}
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {selectedJob && (
        <div onClick={() => setSelectedJob(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.62)", zIndex: 80, display: "flex", justifyContent: "flex-end" }}>
          <aside onClick={(e) => e.stopPropagation()} style={{ width: "min(520px, 100%)", height: "100%", background: "#0d1b2e", borderLeft: "1px solid #1e2d50", padding: 22, overflowY: "auto", color: "#e2e8f0", boxShadow: "-20px 0 60px rgba(0,0,0,0.35)" }}>
            <button onClick={() => setSelectedJob(null)} aria-label="Close job details" style={{ float: "right", background: "#162040", border: "1px solid #1e2d50", color: "#cbd5e1", borderRadius: 8, width: 34, height: 34, display: "grid", placeItems: "center", cursor: "pointer" }}>
              <X size={16} />
            </button>

            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 18, paddingRight: 44 }}>
              <div style={{ width: 52, height: 52, background: "#162040", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                {selectedJob.company_domain ? (
                  <img src={`https://img.logo.dev/${selectedJob.company_domain}?token=${LOGO_TOKEN}&size=96`} alt={selectedJob.company_name || ""} width={46} height={46} style={{ borderRadius: 8, objectFit: "contain" }} />
                ) : <Building2 size={24} color="#64748b" />}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>{selectedJob.company_name || "Company"}</div>
                <h2 style={{ color: "#fff", fontSize: 22, lineHeight: 1.25, margin: "4px 0 0", fontWeight: 800 }}>{selectedJob.job_title}</h2>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
              <span style={{ background: "#162040", border: "1px solid #1e2d50", borderRadius: 999, padding: "6px 10px", fontSize: 12 }}><MapPin size={12} style={{ display: "inline", marginRight: 4 }} />{selectedJob.city || selectedJob.location || "India"}</span>
              {selectedJob.location_type && <span style={{ background: "#162040", border: "1px solid #1e2d50", borderRadius: 999, padding: "6px 10px", fontSize: 12 }}>{selectedJob.location_type}</span>}
              {selectedJob.salary_display && <span style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.35)", color: "#86efac", borderRadius: 999, padding: "6px 10px", fontSize: 12 }}>{selectedJob.salary_display}</span>}
              {selectedJob.has_ppo && <span style={{ background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.35)", color: "#93c5fd", borderRadius: 999, padding: "6px 10px", fontSize: 12 }}>PPO</span>}
            </div>

            <section style={{ marginBottom: 22 }}>
              <h3 style={{ fontSize: 14, color: "#fff", fontWeight: 700, margin: "0 0 8px" }}>Job description</h3>
              <p style={{ color: "#cbd5e1", fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-wrap", margin: 0 }}>
                {selectedJob.description || "No description provided by the source. Open the apply link for full details."}
              </p>
            </section>

            <section style={{ marginBottom: 22 }}>
              <h3 style={{ fontSize: 14, color: "#fff", fontWeight: 700, margin: "0 0 8px" }}>Skills</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {(selectedJob.skills?.length ? selectedJob.skills : [selectedJob.role_category || "Software Engineering"]).map((skill, index) => (
                  <span key={`${skill}-${index}`} style={{ background: "#162040", color: "#cbd5e1", border: "1px solid #1e2d50", padding: "5px 9px", borderRadius: 7, fontSize: 12 }}>{skill}</span>
                ))}
              </div>
            </section>

            <div style={{ borderTop: "1px solid #1e2d50", paddingTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div style={{ color: "#64748b", fontSize: 12 }}>{sourceLabel(selectedJob.source)} · {timeAgo(selectedJob.posted_date)}</div>
              <button onClick={() => openApply(selectedJob)} disabled={!selectedJob.apply_url} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 18px", background: "#22c55e", color: "#001a08", border: "none", borderRadius: 9, fontWeight: 800, fontSize: 13, cursor: selectedJob.apply_url ? "pointer" : "not-allowed" }}>
                Apply Now <ExternalLink size={13} />
              </button>
            </div>
          </aside>
        </div>
      )}

      <Footer />
    </div>
  );
}
