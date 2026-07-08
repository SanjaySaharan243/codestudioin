import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Building2 } from "lucide-react";
import { companyDetails } from "@/data/companyDetails";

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
        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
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
      className="w-12 h-12 rounded-xl object-contain bg-white p-1 border border-border"
    />
  );
};

// Featured 9 for homepage
const featuredSlugs = [
  "amazon",
  "google",
  "microsoft",
  "meta",
  "flipkart",
  "adobe",
  "paytm",
  "tcs",
  "zoho",
];

export const CompanyPrep = () => {
  const featured = featuredSlugs
    .map((s) => companyDetails.find((c) => c.slug === s))
    .filter(Boolean) as typeof companyDetails;

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal-3d">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-4">
            <Building2 className="w-3.5 h-3.5" /> Company-Wise Prep
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
            Prepare for Your <span className="gradient-text-neon">Target Company</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Company-specific question banks, interview patterns, must-solve problems, and year-wise
            trends — everything for {featured.length}+ top hirers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((c, i) => (
            <Link
              key={c.slug}
              to={`/company-problems/${c.slug}`}
              className="glass-card tilt-card reveal-3d rounded-2xl p-6 hover:border-primary/40 transition-colors group block"
              data-delay={i}
            >
              <div className="flex items-start gap-3 mb-4">
                <HomeLogo domain={c.domain} name={c.name} brandColor={c.brandColor} />
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-xl text-foreground group-hover:text-primary transition-colors truncate">
                    {c.name}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {c.totalProblems} curated problems • {c.tier}
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {c.overview || c.strategy}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {c.topics.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <span className="text-sm font-semibold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Full prep <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/company-problems"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View all {companyDetails.length}+ companies <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
