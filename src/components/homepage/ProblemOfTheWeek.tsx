import { Link } from "react-router-dom";
import { Lock, Star } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export const ProblemOfTheWeek = () => {
  const { isPremium } = useAuth();

  return (
    <section className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card tilt-card reveal-3d rounded-3xl overflow-hidden">
          <div className="grid md:grid-cols-[1fr_320px]">
            <div className="p-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> Problem of the Week
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 text-xs font-semibold">
                  Asked at: Amazon
                </span>
                <span className="px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 text-xs font-bold">
                  Medium
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
                Longest Subarray with Sum K
              </h3>

              <div className="flex gap-2 mb-4">
                {["Sliding Window", "Arrays"].map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-medium">
                    {t}
                  </span>
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                Given an array of integers and a sum K, find the length of the longest subarray with sum K.
              </p>
            </div>

            <div className="p-6 bg-secondary/40 border-t md:border-t-0 md:border-l border-border flex flex-col justify-center">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                This week's stats
              </p>
              <div className="space-y-2 text-sm mb-5">
                <div className="flex justify-between"><span className="text-muted-foreground">Solved by</span><span className="font-bold text-foreground">1,247 students</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Avg time</span><span className="font-bold text-foreground">18 minutes</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Acceptance</span><span className="font-bold text-emerald-500">62%</span></div>
              </div>
              <Link
                to="/daily-challenge"
                className="block text-center py-3 rounded-full bg-primary text-primary-foreground font-bold mb-2 hover:opacity-90"
              >
                Solve Now →
              </Link>
              <Link
                to={isPremium ? "/daily-challenge" : "/premium-vault"}
                className="block text-center py-2 text-sm text-muted-foreground hover:text-primary"
              >
                {isPremium ? "View solution →" : <span className="inline-flex items-center gap-1"><Lock className="w-3 h-3" /> View solution (Premium)</span>}
              </Link>
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-4">
          Changed every Monday.{" "}
          <Link to="/dsa-practice" className="text-primary hover:underline">
            Explore all 450+ problems →
          </Link>
        </p>
      </div>
    </section>
  );
};
