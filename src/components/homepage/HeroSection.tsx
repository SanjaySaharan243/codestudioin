import { Link } from "react-router-dom";

import { HeroDashboard } from "./HeroDashboard";
import { Rocket, FolderGit2, Brain, BookOpen, Layers, Crown, ArrowRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const badges = [
  { icon: Rocket, label: "FAANG Ready Resources" },
  { icon: FolderGit2, label: "500+ Projects" },
  { icon: Brain, label: "AI/ML Sheet" },
  { icon: BookOpen, label: "50+ Topics" },
  { icon: Layers, label: "MERN Stack Full Course" },
  { icon: Crown, label: "Premium Exclusive Access" },
];

export const HeroSection = () => {
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden pt-24 lg:pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-3/4 bg-gradient-to-b from-secondary/70 to-transparent" />

      <div className="cs-container relative">
        <div className="grid min-h-[calc(100svh-7rem)] items-center gap-12 pb-16 pt-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:pb-20">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-semibold text-primary shadow-sm">
              <Rocket className="h-4 w-4" />
              Join 12,000+ Students Preparing Daily
            </div>

            <h1 className="mt-7 max-w-3xl font-display text-5xl font-bold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
              Crack Your Dream{" "}
              <span className="gradient-text-neon">Tech Job</span>
            </h1>

            <p className="cs-lead mt-5 max-w-xl text-foreground/80 lg:mx-0 mx-auto">
              All-in-one Placement Preparation Hub for B.Tech CSE Students
            </p>
            <p className="cs-body mt-2 max-w-xl text-muted-foreground lg:mx-0 mx-auto">
              DSA, Aptitude, Projects, Notes, Job Portals, CS Subjects, Interview Prep &amp; more.
            </p>

            {/* Feature badges */}
            <ul className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {badges.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  {label}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <Link
                to={user ? "/dsa-practice" : "/auth"}
                className="cs-btn cs-btn-primary cs-btn-lg w-full sm:w-auto"
              >
                Start Learning Free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/roadmaps" className="cs-btn cs-btn-secondary cs-btn-lg w-full sm:w-auto">
                Browse Roadmaps
              </Link>
            </div>

            <p className="mt-5 text-xs text-muted-foreground">
              Join Priya from VIT, Rahul from NIT Raipur, and 11,998 others already preparing →
            </p>
          </div>

          {/* Dashboard visual */}
          <div className="flex justify-center lg:justify-end">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>

  );
};
