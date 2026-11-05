import { Gift } from "lucide-react";
import PremiumCourseCard from "@/components/vault/PremiumCourseCard";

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




export default function FreeCoursesSection() {
  return (
    <section id="free-courses" className="py-16 border-t border-border">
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
            <PremiumCourseCard
              key={c.id}
              id={c.id}
              title={c.title}
              category={c.category}
              stats={c.stats}
              href={c.path}
              ctaLabel="Start Free"
              freeBadge
            />
          ))}
        </div>
      </div>
    </section>
  );
}
