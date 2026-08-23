import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Building2 } from "lucide-react";
import { examPrepCompanies } from "@/data/examPrepCompanies";
import { getHiringMeta } from "@/data/companySegments";

const LOGO_TOKEN = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY as string | undefined;

const HomeLogo = ({
  domain,
  name,
  brandColor,
}: {
  domain: string;
  name: string;
  brandColor: string;
}) => {
  const [failed, setFailed] = useState(false);
  if (failed || !LOGO_TOKEN) {
    return (
      <div
        style={{ backgroundColor: brandColor }}
        className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white"
      >
        {name.charAt(0)}
      </div>
    );
  }
  return (
    <img
      src={`https://img.logo.dev/${domain}?token=${LOGO_TOKEN}&size=96&format=png`}
      alt={`${name} logo`}
      width={48}
      height={48}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-12 w-12 rounded-xl border border-border bg-white object-contain p-1"
    />
  );
};

// Featured companies for the homepage — all have full exam-pattern pages
const featuredSlugs = [
  "tcs",
  "infosys",
  "wipro",
  "cognizant",
  "accenture",
  "capgemini",
  "google-prep",
  "microsoft-prep",
  "flipkart-prep",
];

export const CompanyPrep = () => {
  const featured = featuredSlugs
    .map((s) => examPrepCompanies.find((c) => c.slug === s))
    .filter(Boolean) as typeof examPrepCompanies;

  return (
    <section className="cs-section bg-background">
      <div className="cs-container">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Building2 className="h-3.5 w-3.5" /> Company-Wise Prep
          </div>
          <h2 className="cs-h2 text-foreground">
            Prepare for Your <span className="gradient-text-neon">Target Company</span>
          </h2>
          <p className="cs-lead mx-auto mt-3 max-w-2xl text-muted-foreground">
            Exact exam patterns, section-wise syllabus, previous-year questions and week-by-week
            roadmaps for {examPrepCompanies.length}+ top recruiters.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => {
            const meta = getHiringMeta(c.slug);
            return (
              <Link
                key={c.slug}
                to={`/company-prep/${c.slug}`}
                className="cs-card group block p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
              >
                <div className="mb-4 flex items-start gap-3">
                  <HomeLogo domain={c.domain} name={c.name} brandColor={c.brandColor} />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-display text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                      {c.name}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {c.examStructure.length} rounds • {c.category}
                    </span>
                  </div>
                </div>

                <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">{c.intro}</p>

                {meta && (
                  <p className="mb-3 truncate text-[11px] text-muted-foreground">
                    <span className="font-semibold text-foreground/80">Package:</span> {meta.package}
                  </p>
                )}

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {c.examStructure.slice(0, 3).map((s) => (
                    <span
                      key={s.name}
                      className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all group-hover:gap-2">
                  View exam pattern <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/company-problems"
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
          >
            View all {examPrepCompanies.length}+ companies <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
