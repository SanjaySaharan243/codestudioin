import { useState, useEffect } from "react";
import { CalendarDays, ArrowRight, Bell } from "lucide-react";
import { Link } from "react-router-dom";

const hiringMonths = [
  { month: "Jul", companies: ["AM", "FL", "IN"] },
  { month: "Aug", companies: ["GO", "MS", "AM"] },
  { month: "Sep", companies: ["FL", "WP", "AM"] },
  { month: "Oct", companies: ["GO", "MS", "ME"] },
  { month: "Nov", companies: ["AM", "GO", "FL"] },
  { month: "Dec", companies: ["MS", "IN", "WP"] },
  { month: "Jan", companies: ["AM", "FL", "GO"] },
  { month: "Feb", companies: ["MS", "ME", "IN"] },
];

const companyColorMap: Record<string, string> = {
  AM: "bg-orange-500", GO: "bg-blue-500", MS: "bg-cyan-600",
  FL: "bg-yellow-500", IN: "bg-blue-700", WP: "bg-purple-500", ME: "bg-emerald-500",
};

export const HiringCalendar = () => {
  const [daysLeft, setDaysLeft] = useState(47);

  useEffect(() => {
    // Calculate days until next major hiring season (approx Aug 1)
    const now = new Date();
    const target = new Date(now.getFullYear(), 7, 1);
    if (target < now) target.setFullYear(target.getFullYear() + 1);
    setDaysLeft(Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
  }, []);

  return (
    <section className="py-20 bg-secondary/30 dark:bg-[#0A0E1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <CalendarDays className="w-4 h-4" />
            Hiring Season
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Upcoming Hiring Calendar
          </h2>
        </div>

        {/* Urgency Banner */}
        <div className="max-w-3xl mx-auto mb-10 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 text-center">
          <p className="text-sm md:text-base font-medium text-foreground">
            <Bell className="w-4 h-4 inline-block mr-1 align-text-bottom text-amber-500" />
            Amazon & Flipkart hiring season starts in <span className="font-bold text-primary">{daysLeft} days</span> — Are you ready?
          </p>
        </div>

        {/* Scrollable Month Cards */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {hiringMonths.map((item) => (
            <div key={item.month} className="flex-shrink-0 w-36 snap-center p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all text-center">
              <p className="text-lg font-bold text-foreground mb-3">{item.month}</p>
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                {item.companies.map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${companyColorMap[c] || "bg-muted"} flex items-center justify-center text-white text-[10px] font-bold`}>
                    {c}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/leetcode-premium-company-wise-sheet"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            <Bell className="w-4 h-4" />
            Start Company-Wise Prep <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
