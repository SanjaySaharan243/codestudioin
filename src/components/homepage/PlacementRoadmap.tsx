import { Link } from "react-router-dom";
import { Rocket, Zap, Trophy, ArrowRight } from "lucide-react";

const tracks = [
  {
    id: "3mo",
    slug: "3-month",
    name: "3-Month Sprint",
    tag: "Service companies | TCS, Infosys, Wipro",
    icon: Zap,
    iconColor: "text-emerald-500",
    months: [
      "Month 1: DSA basics + Aptitude",
      "Month 2: Core CS (OS, DBMS, CN) + Practice",
      "Month 3: Mock interviews + Company Q-banks",
    ],
    target: "TCS Digital, Infosys SP, Wipro Elite",
    popular: false,
  },
  {
    id: "6mo",
    slug: "6-month",
    name: "6-Month Deep Dive",
    tag: "Product companies | Paytm, Flipkart, Zoho",
    icon: Rocket,
    iconColor: "text-primary",
    months: [
      "Month 1-2: DSA fundamentals + CS theory",
      "Month 3-4: Advanced DSA + System Design basics",
      "Month 5-6: Projects + Mock interviews + Placement prep",
    ],
    target: "Paytm, Flipkart, Zoho, Meesho, Swiggy",
    popular: true,
  },
  {
    id: "1yr",
    slug: "1-year",
    name: "1-Year FAANG Prep",
    tag: "FAANG+ | Amazon, Microsoft, Google",
    icon: Trophy,
    iconColor: "text-purple-500",
    months: [
      "Month 1-3: Strong DSA foundation",
      "Month 4-6: Advanced DSA + System Design",
      "Month 7-9: Projects, LLD, HLD",
      "Month 10-12: Mock interviews + Company prep",
    ],
    target: "Amazon, Microsoft, Google, Meta",
    popular: false,
  },
];

export const PlacementRoadmap = () => {
  return (
    <section className="cs-section bg-secondary/30">
      <div className="cs-container">
        <div className="cs-header-block mx-auto text-center">
          <p className="cs-eyebrow">Preparation tracks</p>
          <h2 className="cs-h2 mt-3 text-foreground">
            Which track fits <span className="gradient-text-neon">your timeline?</span>
          </h2>
          <p className="cs-lead mt-3">
            Pick your preparation track based on when your placements start.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {tracks.map((t) => (
            <div
              key={t.id}
              className={`cs-card cs-card-interactive cs-card-flush flex flex-col ${
                t.popular ? "cs-card-accent lg:-mt-2 lg:mb-2" : ""
              }`}
            >
              {t.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  Most Popular
                </span>
              )}
              <t.icon className={`h-7 w-7 ${t.iconColor}`} />
              <h3 className="cs-h3 mt-4 text-foreground">{t.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{t.tag}</p>

              <ul className="mt-4 space-y-2">
                {t.months.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm text-foreground/80">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    {m}
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-border pt-4">
                <p className="mb-3 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Target:</span> {t.target}
                </p>
                <Link
                  to={`/tracks/${t.slug}`}
                  className={`cs-btn w-full ${t.popular ? "cs-btn-primary" : "cs-btn-secondary"}`}
                >
                  Start {t.name.split(" ")[0]} plan <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
