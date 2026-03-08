import { useState } from "react";
import { Link } from "react-router-dom";
import { Lock, ArrowRight, Building2, GraduationCap, IndianRupee } from "lucide-react";

const companies = ["All", "Amazon", "Google", "Microsoft", "Flipkart", "Startups"] as const;

const companyColors: Record<string, string> = {
  Amazon: "bg-orange-500",
  Google: "bg-blue-500",
  Microsoft: "bg-cyan-600",
  Flipkart: "bg-yellow-500",
  Startups: "bg-emerald-500",
};

const experiences = [
  {
    company: "Amazon",
    name: "Rahul Sharma",
    college: "IIT Bombay",
    role: "SDE-1",
    package: "32 LPA",
    excerpt: "The interview process had 4 rounds — 2 DSA, 1 System Design, and 1 Behavioral. Arrays and Trees were heavily tested.",
    locked: false,
  },
  {
    company: "Google",
    name: "Priya Patel",
    college: "NIT Trichy",
    role: "SDE-2",
    package: "45 LPA",
    excerpt: "Google's process was unique — heavy focus on problem-solving approach rather than just getting the optimal solution.",
    locked: true,
  },
  {
    company: "Microsoft",
    name: "Arjun Reddy",
    college: "BITS Pilani",
    role: "SDE-1",
    package: "28 LPA",
    excerpt: "Microsoft asked questions on DP, Graphs, and OOP design. The interviewers were very approachable and gave hints.",
    locked: true,
  },
];

export const CompanyInterviews = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredExperiences = activeFilter === "All" 
    ? experiences 
    : experiences.filter(e => e.company === activeFilter);

  return (
    <section className="py-20 bg-secondary/30 dark:bg-[#0A0E1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Building2 className="w-4 h-4" />
            Interview Experiences
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Company Interview Experiences
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real stories from students who cracked top tech companies
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {companies.map(company => (
            <button
              key={company}
              onClick={() => setActiveFilter(company)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === company
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/40"
              }`}
            >
              {company}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {filteredExperiences.map((exp, i) => (
            <div key={i} className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
              {exp.locked && (
                <div className="absolute inset-0 backdrop-blur-sm bg-background/60 z-10 rounded-2xl flex flex-col items-center justify-center gap-3 p-6">
                  <Lock className="w-5 h-5 text-primary" />
                  <p className="text-sm text-muted-foreground text-center">Unlock 200+ Interview Experiences with Premium</p>
                  <Link to="/premium-vault" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-medium">
                    Unlock <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-full ${companyColors[exp.company] || "bg-primary"} flex items-center justify-center text-white text-sm font-bold`}>
                  {exp.company[0]}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{exp.name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <GraduationCap className="w-3 h-3" /> {exp.college}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary text-xs font-medium text-foreground">{exp.role}</span>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-green-600 dark:text-green-400">
                  <IndianRupee className="w-3 h-3" />{exp.package}
                </span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">{exp.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
