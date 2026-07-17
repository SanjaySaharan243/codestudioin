import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { roadmapCourses } from "@/data/problems";
import {
  Code,
  Database,
  Server,
  Laptop,
  Layers,
  BookOpen,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  GraduationCap,
  Briefcase,
  Rocket,
  Target,
  CheckCircle,
  MapPin,
  Clock,
  BarChart3,
  Search,
  Plus,
  Brain,
  Globe,
  Cpu,
  Calculator,
  Wrench,
  Cloud,
  Swords,
  ClipboardList,
  FlaskConical,
  Trophy,
  ArrowRight,
  Zap,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { RoadmapPreview } from "@/components/homepage/RoadmapPreview";

// ── Data ────────────────────────────────────────────────────────────
const courseCategories = [
  { title: "Python", icon: Code, color: "text-blue-400", bgColor: "bg-blue-500/10", courses: roadmapCourses.python },
  { title: "Data Structures & Algorithms", icon: Layers, color: "text-green-400", bgColor: "bg-green-500/10", courses: roadmapCourses.dsa },
  { title: "Object-Oriented Design", icon: BookOpen, color: "text-purple-400", bgColor: "bg-purple-500/10", courses: roadmapCourses.oop },
  { title: "Databases", icon: Database, color: "text-orange-400", bgColor: "bg-orange-500/10", courses: roadmapCourses.databases },
  { title: "System Design", icon: Server, color: "text-pink-400", bgColor: "bg-pink-500/10", courses: roadmapCourses.systemDesign },
  { title: "Full Stack", icon: Laptop, color: "text-primary", bgColor: "bg-primary/10", courses: roadmapCourses.fullStack },
];

const yearlyRoadmap = [
  {
    year: "Year 1", title: "Build Strong Foundations", goal: "Become clear with basics & comfortable with coding",
    icon: GraduationCap, color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-500/30",
    focusAreas: [
      { title: "Learn one programming language deeply", description: "(C++ / Java / Python) - Java recommended" },
      { title: "Master fundamentals", items: ["Variables, loops, functions, arrays, strings", "Time & space complexity basics"] },
      { title: "Start DSA slowly", description: "Arrays, strings, linked lists" },
      { title: "Build simple projects", items: ["Portfolio website", "Basic calculator", "Weather app"] },
      { title: "Community & Networking", description: "Join tech communities, hackathons, college coding clubs" },
      { title: "Online Presence", description: "Make LinkedIn + GitHub active from Day 1" },
    ],
  },
  {
    year: "Year 2", title: "DSA + Development + Internship Prep", goal: "Become internship-ready",
    icon: Briefcase, color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30",
    focusAreas: [
      { title: "Start serious DSA", items: ["Recursion, backtracking", "Stacks, queues", "Trees, BST", "Hashing & sliding window"] },
      { title: "Build 2-3 solid projects", description: "(any one tech is also fine)", items: ["MERN project", "Android app", "AI/ML beginner project"] },
      { title: "Competitive programming", description: "LeetCode/GFG regular practice" },
      { title: "Apply for open-source programs", items: ["GSoC", "LF Mentorship", "GirlsScript, Script Winter of Code"] },
      { title: "Resume Preparation", description: "Start preparing a good resume" },
    ],
  },
  {
    year: "Year 3", title: "Internship + Advanced Concepts + System Design Basics", goal: "Crack internship → convert to PPO",
    icon: Rocket, color: "text-purple-400", bgColor: "bg-purple-500/10", borderColor: "border-purple-500/30",
    focusAreas: [
      { title: "DSA at peak", description: "LeetCode 300+ level problems" },
      { title: "Learn core CS subjects", items: ["Operating Systems", "DBMS", "CN", "OOPs in depth"] },
      { title: "Build 1 major project", description: "(end-to-end, deploy it)", items: ["Scalable MERN app", "ML/AI real-world model", "Mobile app"] },
      { title: "Learn basic System Design", items: ["HLD fundamentals", "Cache, load balancing, sharding, queues"] },
      { title: "Internship Applications", description: "Prepare & apply aggressively for SDE internships" },
    ],
  },
  {
    year: "Year 4", title: "Full Placement Prep", goal: "Strong resume + interview mastery",
    icon: Target, color: "text-orange-400", bgColor: "bg-orange-500/10", borderColor: "border-orange-500/30",
    focusAreas: [
      { title: "Complete DSA (top 150 patterns)", items: ["Graphs", "DP", "Tries", "Heaps", "Segment Tree (optional)"] },
      { title: "Build résumé around", items: ["1-2 high-impact projects", "Internship experience", "Open-source contributions"] },
      { title: "Mock interviews", description: "1-2 every week" },
      { title: "Learn deeper System Design", description: "(for big companies)", items: ["URL shortener", "Instagram feed", "WhatsApp chat service", "Food delivery system"] },
      { title: "Apply on", items: ["Careers pages", "LinkedIn", "Referrals", "Hiring Challenges"] },
    ],
  },
];

import { roadmapCards, type DifficultyLevel } from "@/data/roadmapCatalog";


const filterTabs = ["All", "DSA", "Web Dev", "ML/AI", "Core CS", "Aptitude", "System Design"];

const difficultyDots: Record<DifficultyLevel, { dots: number; color: string }> = {
  Easy: { dots: 1, color: "bg-green-400" },
  "Easy-Medium": { dots: 2, color: "bg-yellow-400" },
  Medium: { dots: 2, color: "bg-yellow-400" },
  Hard: { dots: 3, color: "bg-red-400" },
};

const timelineSteps = [
  { icon: Target, title: "Pick Your Goal", desc: "Choose your target role or company", color: "text-blue-400", bgColor: "bg-blue-500/10", borderTop: "border-t-blue-400" },
  { icon: ClipboardList, title: "Follow the Roadmap", desc: "Week-by-week structured plan", color: "text-green-400", bgColor: "bg-green-500/10", borderTop: "border-t-green-400" },
  { icon: FlaskConical, title: "Practice & Test", desc: "Quizzes, problems, mock tests", color: "text-purple-400", bgColor: "bg-purple-500/10", borderTop: "border-t-purple-400" },
  { icon: Trophy, title: "Get Placed", desc: "Apply with confidence", color: "text-amber-400", bgColor: "bg-amber-500/10", borderTop: "border-t-amber-400" },
];

const personas = [
  { icon: Code, title: "I want to crack FAANG", recommended: ["DSA Mastery", "System Design", "OS / DBMS / CN", "Behavioral"], timeline: "6–12 months", color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-500/30" },
  { icon: Globe, title: "I want a web dev job", recommended: ["HTML / CSS / JS", "React", "Node + Express", "MongoDB", "DSA Basics", "Git"], timeline: "3–5 months", color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30" },
  { icon: BarChart3, title: "I want a data / analyst role", recommended: ["Excel", "SQL", "Python (Pandas)", "Statistics", "Power BI / Tableau", "Aptitude"], timeline: "2–4 months", color: "text-purple-400", bgColor: "bg-purple-500/10", borderColor: "border-purple-500/30" },
  { icon: Brain, title: "I want to be an AI / ML Engineer", recommended: ["Python", "Linear Algebra & Stats", "Pandas / NumPy", "Scikit-learn", "Deep Learning (PyTorch)", "LLMs & RAG"], timeline: "6–9 months", color: "text-fuchsia-400", bgColor: "bg-fuchsia-500/10", borderColor: "border-fuchsia-500/30" },
  { icon: Cpu, title: "I want a Software Developer (SDE) role", recommended: ["Java / C++ / Python", "DSA", "OOP", "DBMS / SQL", "Git", "1 Full-stack Project"], timeline: "4–6 months", color: "text-cyan-400", bgColor: "bg-cyan-500/10", borderColor: "border-cyan-500/30" },
  { icon: Cloud, title: "I want a DevOps / Cloud Engineer role", recommended: ["Linux & Bash", "Docker", "Kubernetes", "AWS / GCP", "CI/CD", "Terraform"], timeline: "4–7 months", color: "text-sky-400", bgColor: "bg-sky-500/10", borderColor: "border-sky-500/30" },
  { icon: Laptop, title: "I want a Mobile App Developer role", recommended: ["Dart + Flutter / React Native", "REST APIs", "Firebase", "State Management", "App Deployment"], timeline: "3–5 months", color: "text-emerald-400", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-500/30" },
  { icon: Database, title: "I want a Backend Engineer role", recommended: ["Node.js / Spring / Django", "REST + GraphQL", "PostgreSQL", "Redis", "System Design", "Docker"], timeline: "4–6 months", color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30" },
  { icon: Wrench, title: "I want a service-company job", recommended: ["Aptitude", "C / Java basics", "DBMS & SQL", "Communication", "1 Mini Project"], timeline: "2–3 months", color: "text-orange-400", bgColor: "bg-orange-500/10", borderColor: "border-orange-500/30" },
];

const faqs = [
  { q: "Are these roadmaps beginner-friendly?", a: "Yes! Each roadmap starts from scratch with prerequisites clearly listed. Even if you're in 2nd year with no coding background, you can start." },
  { q: "How long does it take to complete a roadmap?", a: "Depending on your pace, DSA takes 8–12 weeks (2–3 hrs/day). Aptitude can be done in 3–4 weeks. We show estimated durations on each roadmap card." },
  { q: "Can I follow multiple roadmaps at once?", a: "We recommend picking 1 primary roadmap (DSA or Web Dev) and 1 supporting roadmap (Aptitude or Core CS) simultaneously." },
  { q: "Are roadmaps updated for current hiring trends?", a: "Yes, we update roadmaps every quarter based on company hiring patterns and student feedback." },
  { q: "Do roadmaps include practice problems?", a: "Free roadmaps show the learning path. Premium unlocks 450+ linked practice problems, quizzes, and mock tests at each node." },
];

// ── Component ───────────────────────────────────────────────────────
const Roadmaps = () => {
  const [activeTab, setActiveTab] = useState<"cards" | "yearly" | "courses">("cards");
  const [filter, setFilter] = useState("All");
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredCards = filter === "All" ? roadmapCards : roadmapCards.filter(c => c.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── HERO ─────────────────────────────────── */}
      <section className="pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-background dark:from-[#0a0e27] dark:via-[#0f172a] dark:to-[#1e1b4b]" />
        <div className="absolute inset-0 bg-grid-animated opacity-20 dark:opacity-30" />
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[150px] animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground">
            Your Step-by-Step Path to a{" "}
            <span className="gradient-text-neon">Tech Job</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
            Stop random grinding. Follow structured roadmaps used by 12,000+ students to crack Amazon, Google, Microsoft & more.
          </p>

          {/* Stat badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            {[
              { icon: MapPin, label: "10+ Roadmaps" },
              { icon: Clock, label: "Avg. 3–6 months to placement-ready" },
              { icon: CheckCircle, label: "Used by 700+ placed students" },
            ].map((s) => (
              <div key={s.label} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel text-sm font-medium text-foreground">
                <s.icon className="w-4 h-4 text-primary" />
                {s.label}
              </div>
            ))}
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filterTabs.map((t) => (
              <button
                key={t}
                onClick={() => { setFilter(t); setActiveTab("cards"); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW ROADMAPS WORK — Timeline ─────────── */}
      <section className="py-16 border-b border-border">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-12">
            How Roadmaps Work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* connector line (desktop) */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 border-t-2 border-dashed border-border" />

            {timelineSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="relative flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-full ${step.bgColor} flex items-center justify-center mb-4 relative z-10 border-2 ${step.borderTop.replace("border-t-", "border-")} bg-card`}>
                    <Icon className={`w-7 h-7 ${step.color}`} />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground italic border-t border-border pt-6 max-w-2xl mx-auto">
              "Most students who follow a structured roadmap get placed 2× faster than those who don't."
            </p>
          </div>
        </div>
      </section>

      {/* ── TAB NAVIGATION ───────────────────────── */}
      <section className="py-4 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto">
            {([
              { key: "cards" as const, icon: Layers, label: "Roadmap Cards" },
              { key: "yearly" as const, icon: GraduationCap, label: "4-Year Roadmap" },
              { key: "courses" as const, icon: BookOpen, label: "Course Progress" },
            ]).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeTab === tab.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROADMAP CARDS GRID ───────────────────── */}
      {activeTab === "cards" && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCards.map((card) => {
                const Icon = card.icon;
                const diff = difficultyDots[card.difficulty];
                return (
                  <div
                    key={card.title}
                    className={`p-6 rounded-2xl bg-card border ${card.borderColor} hover:border-primary/50 transition-all group`}
                  >
                    {/* top gradient banner */}
                    <div className={`h-2 rounded-full ${card.bgColor} mb-5`} />

                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${card.color}`} />
                      </div>
                      <span className={`px-2.5 py-0.5 text-xs rounded-full ${card.bgColor} ${card.color} font-medium`}>
                        {card.category}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-foreground mb-2">{card.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{card.description}</p>

                    {/* info rows */}
                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>Duration: <span className="text-foreground font-medium">{card.duration}</span></span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <BarChart3 className="w-4 h-4 text-primary" />
                        <span>Difficulty:</span>
                        <span className="flex gap-1">
                          {Array.from({ length: 3 }).map((_, i) => (
                            <span key={i} className={`w-2.5 h-2.5 rounded-full ${i < diff.dots ? diff.color : "bg-secondary"}`} />
                          ))}
                        </span>
                        <span className="text-foreground font-medium">{card.difficulty}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Target className="w-4 h-4 text-primary" />
                        <span>Goal: <span className="text-foreground font-medium">{card.goal}</span></span>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground mb-4">
                      <span className="font-medium text-foreground">Prereq:</span> {card.prereq}
                    </p>

                    {/* progress */}
                    <div className="mb-4">
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full w-0 bg-primary rounded-full" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">0% — Start Now</p>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setExpandedCard(expandedCard === card.title ? null : card.title)}
                        className="flex-1 text-center px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                      >
                        {expandedCard === card.title ? "Hide Syllabus" : "View Roadmap"}
                        <ChevronDown className={`w-4 h-4 transition-transform ${expandedCard === card.title ? "rotate-180" : ""}`} />
                      </button>
                      <button className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors flex items-center gap-1">
                        <Plus className="w-4 h-4" /> Add to Plan
                      </button>
                    </div>

                    {/* Expanded Syllabus */}
                    {expandedCard === card.title && (
                      <div className="mt-5 pt-5 border-t border-border space-y-3 max-h-[500px] overflow-y-auto pr-1">
                        <p className="text-xs font-bold text-primary uppercase tracking-wider mb-3">
                          📚 {card.syllabus.length} Modules • Full Syllabus
                        </p>
                        {card.syllabus.map((mod, mIdx) => (
                          <div key={mIdx} className="p-3 rounded-xl bg-secondary/50 border border-border">
                            <h4 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                              <span className={`w-6 h-6 rounded-md ${card.bgColor} flex items-center justify-center text-xs font-bold ${card.color}`}>
                                {mIdx + 1}
                              </span>
                              {mod.title.replace(/^\d+\.\s*/, '')}
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {mod.topics.map((topic, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-2 py-0.5 text-xs rounded-md bg-background border border-border text-muted-foreground"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 4-YEAR ROADMAP ───────────────────────── */}
      {activeTab === "yearly" && (
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                Complete 4-Year B.Tech Placement Roadmap
              </h2>
              <p className="text-muted-foreground">
                From freshman to placement-ready — follow this structured path.
              </p>
            </div>
            <div className="space-y-8">
              {yearlyRoadmap.map((year, idx) => {
                const Icon = year.icon;
                return (
                  <div key={idx} className={`p-6 md:p-8 rounded-2xl bg-card border ${year.borderColor} hover:border-primary/50 transition-all`}>
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${year.bgColor}`}>
                        <Icon className={`w-7 h-7 ${year.color}`} />
                      </div>
                      <div>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${year.bgColor} ${year.color}`}>{year.year}</span>
                        <h3 className="font-display font-bold text-2xl text-foreground mt-1">{year.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1"><span className="text-primary font-medium">Goal:</span> {year.goal}</p>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {year.focusAreas.map((area, areaIdx) => (
                        <div key={areaIdx} className="p-4 rounded-xl bg-secondary/50 border border-border">
                          <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                            <CheckCircle className={`w-4 h-4 ${year.color}`} />
                            {area.title}
                          </h4>
                          {area.description && <p className="text-sm text-muted-foreground mb-2">{area.description}</p>}
                          {area.items && (
                            <ul className="space-y-1">
                              {area.items.map((item, i) => (
                                <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />{item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── FREE LANGUAGE COURSES (always visible) ────────── */}
      <section className="py-12 border-t border-border bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-3">
              <Code className="w-4 h-4" />
              Free Programming Courses
            </div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">
              Master a Language — End-to-End
            </h2>
            <p className="text-muted-foreground">
              Self-paced course pages with topics, examples, and quick references.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              { name: "C Programming", href: "/courses/c", color: "from-emerald-500/20 to-teal-500/10", icon: "C" },
              { name: "C++ Complete", href: "/courses/cpp", color: "from-blue-500/20 to-indigo-500/10", icon: "C++" },
              { name: "Java Mastery", href: "/courses/java", color: "from-purple-500/20 to-pink-500/10", icon: "Ja" },
              { name: "Python Pro", href: "/courses/python", color: "from-yellow-500/20 to-amber-500/10", icon: "Py" },
              { name: "HTML & Web", href: "/courses/html", color: "from-green-500/20 to-lime-500/10", icon: "</>" },
            ].map((c) => (
              <Link
                key={c.name}
                to={c.href}
                className={`group rounded-2xl p-6 border border-border bg-gradient-to-br ${c.color} hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-xl`}
              >
                <div className="w-12 h-12 rounded-xl bg-background/80 backdrop-blur flex items-center justify-center mb-4 font-display font-bold text-primary text-lg group-hover:scale-110 transition-transform">
                  {c.icon}
                </div>
                <h4 className="text-lg font-bold text-foreground mb-1">{c.name}</h4>
                <div className="flex items-center gap-1 text-primary text-sm font-semibold mt-3">
                  Open Course
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSE PROGRESS ──────────────────────── */}
      {activeTab === "courses" && (
        <>
          <section className="py-8 border-b border-border">
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-xl text-foreground">Your Progress</h2>
                <p className="text-sm text-muted-foreground">Track your learning journey</p>
              </div>
              <Link to="/dsa-practice" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                Go to Practice <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground mb-8">Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {courseCategories.map((category, idx) => {
                  const Icon = category.icon;
                  const totalLessons = category.courses.reduce((acc, c) => acc + c.total, 0);
                  const completedLessons = category.courses.reduce((acc, c) => acc + c.completed, 0);
                  const progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
                  return (
                    <div key={idx} className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${category.bgColor}`}>
                          <Icon className={`w-6 h-6 ${category.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-display font-bold text-foreground">{category.title}</h3>
                          <p className="text-sm text-muted-foreground">{progress}% Complete</p>
                        </div>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden mb-4">
                        <div className="h-full bg-gradient-to-r from-primary to-blue-500 transition-all" style={{ width: `${progress}%` }} />
                      </div>
                      <div className="space-y-3">
                        {category.courses.map((course, cIdx) => {
                          const cp = course.total > 0 ? Math.round((course.completed / course.total) * 100) : 0;
                          return (
                            <a key={cIdx} href={course.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                              <div>
                                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{course.name}</p>
                                <p className="text-xs text-muted-foreground">{course.completed} / {course.total}</p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-muted-foreground">{cp}%</span>
                                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── Interactive Roadmap Preview ───────────── */}
      <RoadmapPreview />

      {/* ── WHICH PATH IS RIGHT FOR YOU? ─────────── */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
              Which Path Is Right For You?
            </h2>
            <p className="text-muted-foreground">Not sure where to start? Pick your goal.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personas.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className={`p-6 rounded-2xl bg-card border ${p.borderColor} hover:border-primary/50 transition-all text-center`}>
                  <div className={`w-16 h-16 rounded-full ${p.bgColor} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-8 h-8 ${p.color}`} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-3">{p.title}</h3>
                  <div className="flex flex-wrap gap-2 justify-center mb-3">
                    {p.recommended.map((r) => (
                      <span key={r} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">{r}</span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground mb-4">
                    <Clock className="w-3 h-3" /> {p.timeline}
                  </span>
                  <Link
                    to="/roadmaps"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors"
                  >
                    Start This Path <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────── */}
      <section className="py-16 border-t border-border">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground text-center mb-10">
            Common Questions About Roadmaps
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-bold text-foreground pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Practice CTA ─────────────────────────── */}
      <section className="py-12 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">Ready to Practice?</h2>
          <p className="text-muted-foreground mb-6">Apply what you've learned with our curated problem sets.</p>
          <Link to="/dsa-practice" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon">
            Start Practicing <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Roadmaps;
