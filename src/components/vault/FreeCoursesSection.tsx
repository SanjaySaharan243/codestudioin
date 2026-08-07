import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Gift } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface FreeCourseMeta {
  id: string;
  title: string;
  category: string;
  color: "amber" | "blue" | "purple" | "green" | "rose";
  path: string;
  stats: string[];
}

export const freeVaultCourses: FreeCourseMeta[] = [
  {
    id: "dsa-essentials",
    title: "DSA Essentials",
    category: "DSA",
    color: "amber",
    path: "/courses/dsa-essentials",
    stats: ["8 Modules", "Cheatsheet", "MCQs"],
  },
  {
    id: "oops-essentials",
    title: "OOPs Essentials",
    category: "Core CS",
    color: "purple",
    path: "/courses/oops-essentials",
    stats: ["6 Modules", "Key Points", "Exam Traps"],
  },
  {
    id: "os-essentials",
    title: "Operating Systems Essentials",
    category: "Core CS",
    color: "blue",
    path: "/courses/os-essentials",
    stats: ["7 Modules", "Quick Revision", "MCQs"],
  },
  {
    id: "computer-networks-essentials",
    title: "Computer Networks Essentials",
    category: "Core CS",
    color: "blue",
    path: "/courses/computer-networks-essentials",
    stats: ["7 Modules", "Cheatsheet", "MCQs"],
  },
  {
    id: "dbms-essentials",
    title: "DBMS Essentials",
    category: "Core CS",
    color: "green",
    path: "/courses/dbms-essentials",
    stats: ["7 Modules", "Key Points", "MCQs"],
  },
  {
    id: "sql-essentials",
    title: "SQL Essentials",
    category: "Core CS",
    color: "blue",
    path: "/courses/sql-essentials",
    stats: ["6 Modules", "Query Practice", "Interview Q&A"],
  },
  {
    id: "pseudocode-essentials",
    title: "Pseudocode Essentials",
    category: "Aptitude",
    color: "purple",
    path: "/courses/pseudocode-essentials",
    stats: ["6 Modules", "Dry Runs", "Output MCQs"],
  },
  {
    id: "aptitude-essentials",
    title: "Aptitude Essentials",
    category: "Aptitude",
    color: "rose",
    path: "/courses/aptitude-essentials",
    stats: ["6 Modules", "Shortcuts", "Solved MCQs"],
  },
];

const borderTop: Record<string, string> = {
  amber: "border-t-amber-500",
  blue: "border-t-blue-500",
  purple: "border-t-purple-500",
  green: "border-t-emerald-500",
  rose: "border-t-rose-500",
};
const badgeColor: Record<string, string> = {
  amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  green: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  rose: "bg-rose-500/20 text-rose-400 border-rose-500/30",
};

export default function FreeCoursesSection() {
  return (
    <section className="py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-sm font-medium mb-4">
            <Gift className="w-4 h-4" />
            100% Free — No Login Required
          </div>
          <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
            8 Free Revision Courses
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cheatsheets, key interview points, high-yield MCQs and quick-revision notes. The 17 premium
            courses above go much deeper with full explanations, code walkthroughs and practice sets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {freeVaultCourses.map((c) => (
            <div
              key={c.id}
              className={`group rounded-2xl border border-t-4 ${borderTop[c.color]} border-border/50 bg-card/70 backdrop-blur-xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/50`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="text-base font-display font-bold text-foreground group-hover:text-primary transition-colors">
                  {c.title}
                </h3>
                <Badge variant="outline" className={`text-[10px] shrink-0 ${badgeColor[c.color]}`}>
                  {c.category}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {c.stats.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-secondary/80 text-foreground border border-border"
                  >
                    {s}
                  </span>
                ))}
                <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                  Free
                </span>
              </div>
              <Link
                to={c.path}
                className="w-full py-2.5 rounded-xl bg-secondary/80 text-foreground text-sm font-semibold border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 flex items-center justify-center gap-2 group/btn"
              >
                <BookOpen className="w-4 h-4" />
                Start Free
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
