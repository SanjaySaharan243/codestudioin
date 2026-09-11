import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";

const rows = [
  ["DSA Sheet (Top 150)", "Free", "Included"],
  ["All 1000+ DSA Problems", "50 only", "Full access"],
  ["Core CS Notes (OS, DBMS, CN)", "Preview only", "Full notes"],
  ["Aptitude Practice", "20 questions", "200+ questions"],
  ["Company Q-Banks", false, "20+ companies"],
  ["System Design Content", false, "Full course"],
  ["Projects with Code (500+)", "5 samples", "All 500+"],
  ["Resume Templates", "1 basic", "10+ ATS templates"],
  ["AI Mock Interviews", false, "Add-on ₹299"],
  ["AI Resume Review", false, "Add-on ₹299"],
  ["Priority Telegram Support", false, "Included"],
  ["Placement Strategy Guide", false, "PDF included"],
  ["All Future Updates", false, "Lifetime plan"],
] as Array<[string, string | false, string]>;

const Cell = ({ v, premium }: { v: string | false; premium?: boolean }) => {
  if (v === false) {
    return (
      <span className="inline-flex items-center gap-1 text-red-500 text-sm">
        <X className="w-4 h-4" /> —
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-sm ${
        premium ? "text-emerald-500 font-semibold" : "text-muted-foreground"
      }`}
    >
      <Check className="w-4 h-4 text-emerald-500" />
      {v}
    </span>
  );
};

export const FreeVsPremium = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 reveal-3d">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
            Everything <span className="gradient-text-neon">free users miss</span>
          </h2>
          <p className="text-muted-foreground">See exactly what's unlocked with premium.</p>
        </div>

        <div className="glass-card reveal-3d rounded-2xl overflow-hidden border border-border">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-secondary/50">
                <th className="px-4 py-3 text-sm font-bold text-foreground">Feature</th>
                <th className="px-4 py-3 text-sm font-bold text-foreground">Free</th>
                <th className="px-4 py-3 text-sm font-bold text-primary">Premium</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([feature, free, premium], i) => (
                <tr
                  key={feature as string}
                  className={i % 2 === 0 ? "bg-background" : "bg-secondary/20"}
                >
                  <td className="px-4 py-3 text-sm text-foreground">{feature}</td>
                  <td className="px-4 py-3"><Cell v={free} /></td>
                  <td className="px-4 py-3"><Cell v={premium} premium /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-8 reveal-3d">
          <p className="text-muted-foreground mb-3">
            <span className="font-bold text-foreground">Pro Lifetime for ₹999 one-time</span> — access for your entire degree
          </p>
          <Link
            to="/premium-vault"
            className="inline-flex items-center gap-2 btn-gradient-neon px-8 py-3 rounded-full text-white font-bold"
          >
            Unlock Premium →
          </Link>
        </div>
      </div>
    </section>
  );
};
