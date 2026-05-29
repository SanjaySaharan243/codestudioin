import { Link } from "react-router-dom";
import { Rocket, Zap, Trophy } from "lucide-react";

const tracks = [
  {
    id: "3mo",
    slug: "3-month",
    name: "3-Month Sprint",
    tag: "Service companies | TCS, Infosys, Wipro",
    accent: "from-emerald-500/15 to-teal-500/5",
    ring: "border-emerald-500/30 hover:border-emerald-500/50",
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
    accent: "from-primary/15 to-blue-500/5",
    ring: "border-primary/40 hover:border-primary/60",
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
    accent: "from-purple-500/15 to-pink-500/5",
    ring: "border-purple-500/30 hover:border-purple-500/50",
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
    <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal-3d">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
            Which track fits <span className="gradient-text-neon">your timeline?</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Pick your preparation track based on when your placements start.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tracks.map((t, i) => (
            <div
              key={t.id}
              className={`glass-card tilt-card reveal-3d rounded-2xl p-6 border ${t.ring} bg-gradient-to-br ${t.accent} flex flex-col relative ${t.popular ? "md:scale-105 md:shadow-xl" : ""}`}
              data-delay={i}
            >
              {t.popular && (
                <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-blue-500 text-white text-xs font-bold">
                  Most Popular
                </span>
              )}
              <t.icon className={`w-8 h-8 ${t.iconColor} mb-3`} />
              <h3 className="font-display font-bold text-xl text-foreground mb-1">{t.name}</h3>
              <p className="text-xs text-muted-foreground mb-4">{t.tag}</p>

              <div className="space-y-2 mb-4">
                {t.months.map((m, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                    <span className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    {m}
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-3">
                  <span className="font-semibold text-foreground">Target:</span> {t.target}
                </p>
                <Link
                  to={`/tracks/${t.slug}`}
                  className="block text-center py-2.5 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
                >
                  Start {t.name.split(" ")[0]} plan →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
