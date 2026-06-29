import { useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Bell, ExternalLink, MapPin, Clock, Building2 } from "lucide-react";
import { HiringCalendar } from "@/components/homepage/HiringCalendar";
import { supabase } from "@/integrations/supabase/client";

type Job = {
  id: string;
  job_title: string;
  company_name: string | null;
  location: string | null;
  apply_url: string | null;
  skills: string[] | null;
  posted_date: string | null;
  category: string | null;
  description: string | null;
};

const FAANG = ["amazon", "apple", "google", "meta", "microsoft", "netflix"];
const SERVICE = ["tcs", "infosys", "wipro", "accenture", "cognizant", "hcl", "capgemini"];

type Filter = "all" | "faang" | "service" | "startup" | "intern";

function classify(j: Job): Filter[] {
  const tags: Filter[] = ["all"];
  const co = (j.company_name || "").toLowerCase();
  const role = (j.job_title || "").toLowerCase();
  const cat = (j.category || "").toLowerCase();
  if (FAANG.some((f) => co.includes(f))) tags.push("faang");
  if (SERVICE.some((f) => co.includes(f))) tags.push("service");
  if (role.includes("intern") || cat.includes("intern")) tags.push("intern");
  if (!tags.includes("faang") && !tags.includes("service")) tags.push("startup");
  return tags;
}

function timeAgo(iso: string | null) {
  if (!iso) return "recently";
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3600000);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

function logoFor(company: string | null) {
  if (!company) return null;
  const slug = company.toLowerCase().replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}

const HiringAlerts = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from("jobs")
      .select("*")
      .order("posted_date", { ascending: false })
      .limit(50)
      .then(({ data }) => {
        setJobs((data as Job[]) || []);
        if (data && data.length) setLastUpdated(data[0].posted_date);
      });
  }, []);

  const filtered = useMemo(
    () => jobs.filter((j) => classify(j).includes(filter)),
    [jobs, filter],
  );

  const filterBtns: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "faang", label: "FAANG" },
    { key: "service", label: "Service Companies" },
    { key: "startup", label: "Startups" },
    { key: "intern", label: "Internships" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-10 relative">
        <div className="absolute top-40 left-1/4 w-96 h-96 bg-green-500/20 blur-[120px] rounded-full" />
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Bell className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            Hiring <span className="gradient-text">Alerts</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Real-time internship & off-campus job alerts — fetched daily.
          </p>
        </div>
      </section>

      <HiringCalendar />

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap gap-2">
              {filterBtns.map((b) => (
                <button
                  key={b.key}
                  onClick={() => setFilter(b.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    filter === b.key
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground border-border hover:border-primary/50"
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
            {lastUpdated && (
              <div className="text-xs text-muted-foreground">
                Last updated: {timeAgo(lastUpdated)}
              </div>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              No jobs yet. The feed refreshes daily at 8:00 AM IST.
            </div>
          ) : (
            <div className="grid gap-4">
              {filtered.map((j) => {
                const logo = logoFor(j.company_name);
                return (
                  <a
                    key={j.id}
                    href={j.apply_url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                        {logo ? (
                          <img
                            src={logo}
                            alt={j.company_name || ""}
                            className="w-full h-full object-contain"
                            onError={(e) =>
                              ((e.target as HTMLImageElement).style.display = "none")
                            }
                          />
                        ) : (
                          <Building2 className="w-6 h-6 text-primary" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="font-display font-bold text-foreground group-hover:text-primary transition-colors truncate">
                            {j.company_name || "Company"}
                          </h3>
                          <span className="px-2 py-0.5 text-xs rounded-full bg-blue-500/20 text-blue-400">
                            {j.category || "Full-time"}
                          </span>
                        </div>
                        <p className="text-muted-foreground truncate">{j.job_title}</p>
                        {j.skills && j.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {j.skills.slice(0, 5).map((s, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 text-xs rounded bg-secondary text-secondary-foreground"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground shrink-0">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" /> {j.location || "—"}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" /> {timeAgo(j.posted_date)}
                      </div>
                      <ExternalLink className="w-4 h-4 group-hover:text-primary transition-colors" />
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HiringAlerts;
