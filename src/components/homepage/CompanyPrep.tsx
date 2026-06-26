import { Link } from "react-router-dom";

const companies = [
  { slug: "amazon", name: "Amazon", count: 180, easy: 30, med: 50, hard: 20, tags: ["DP", "Trees", "Graphs"] },
  { slug: "tcs", name: "TCS NQT", count: 240, easy: 60, med: 30, hard: 10, tags: ["Aptitude", "Coding"] },
  { slug: "microsoft", name: "Microsoft", count: 160, easy: 35, med: 45, hard: 20, tags: ["Arrays", "Trees"] },
  { slug: "google", name: "Google", count: 200, easy: 25, med: 50, hard: 25, tags: ["DP", "Graphs"] },
  { slug: "infosys", name: "Infosys", count: 200, easy: 65, med: 30, hard: 5, tags: ["Aptitude", "Basic DSA"] },
  { slug: "wipro", name: "Wipro", count: 180, easy: 60, med: 35, hard: 5, tags: ["Verbal", "Aptitude"] },
  { slug: "flipkart", name: "Flipkart", count: 140, easy: 30, med: 45, hard: 25, tags: ["DP", "System Design"] },
  { slug: "paytm", name: "Paytm", count: 120, easy: 35, med: 50, hard: 15, tags: ["SQL", "Backend"] },
  { slug: "zoho", name: "Zoho", count: 150, easy: 40, med: 45, hard: 15, tags: ["Arrays", "SQL"] },
];

export const CompanyPrep = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal-3d">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
            Prepare for Your <span className="gradient-text-neon">Target Company</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Company-specific question banks, interview patterns, and preparation strategies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {companies.map((c, i) => (
            <Link
              key={c.name}
              to={`/company-problems/${c.slug}`}
              className="glass-card tilt-card reveal-3d rounded-2xl p-6 hover:border-primary/40 transition-colors group block"
              data-delay={i}
            >
              <div className="flex items-baseline justify-between mb-3">
                <h3 className="font-display font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                  {c.name}
                </h3>
                <span className="text-sm text-muted-foreground">{c.count} questions</span>
              </div>

              <div className="mb-3">
                <div className="flex h-2 rounded-full overflow-hidden bg-secondary">
                  <div className="bg-emerald-500" style={{ width: `${c.easy}%` }} />
                  <div className="bg-yellow-500" style={{ width: `${c.med}%` }} />
                  <div className="bg-red-500" style={{ width: `${c.hard}%` }} />
                </div>
                <div className="flex text-[10px] text-muted-foreground mt-1 justify-between">
                  <span>Easy {c.easy}%</span>
                  <span>Medium {c.med}%</span>
                  <span>Hard {c.hard}%</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {c.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-medium">
                    {t}
                  </span>
                ))}
              </div>

              <span className="text-sm font-semibold text-primary">Prepare now →</span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/company-problems" className="text-primary font-medium hover:underline">
            View all 20+ companies →
          </Link>
        </div>
      </div>
    </section>
  );
};
