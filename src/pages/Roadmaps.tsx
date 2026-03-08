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
  GraduationCap,
  Briefcase,
  Rocket,
  Target,
  CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { RoadmapPreview } from "@/components/homepage/RoadmapPreview";

const courseCategories = [
  {
    title: "Python",
    icon: Code,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    courses: roadmapCourses.python,
  },
  {
    title: "Data Structures & Algorithms",
    icon: Layers,
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    courses: roadmapCourses.dsa,
  },
  {
    title: "Object-Oriented Design",
    icon: BookOpen,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    courses: roadmapCourses.oop,
  },
  {
    title: "Databases",
    icon: Database,
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    courses: roadmapCourses.databases,
  },
  {
    title: "System Design",
    icon: Server,
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    courses: roadmapCourses.systemDesign,
  },
  {
    title: "Full Stack",
    icon: Laptop,
    color: "text-primary",
    bgColor: "bg-primary/10",
    courses: roadmapCourses.fullStack,
  },
];

const yearlyRoadmap = [
  {
    year: "Year 1",
    title: "Build Strong Foundations",
    goal: "Become clear with basics & comfortable with coding",
    icon: GraduationCap,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    focusAreas: [
      {
        title: "Learn one programming language deeply",
        description: "(C++ / Java / Python) - Java recommended",
      },
      {
        title: "Master fundamentals",
        items: ["Variables, loops, functions, arrays, strings", "Time & space complexity basics"],
      },
      {
        title: "Start DSA slowly",
        description: "Arrays, strings, linked lists",
      },
      {
        title: "Build simple projects",
        items: ["Portfolio website", "Basic calculator", "Weather app"],
      },
      {
        title: "Community & Networking",
        description: "Join tech communities, hackathons, college coding clubs",
      },
      {
        title: "Online Presence",
        description: "Make LinkedIn + GitHub active from Day 1",
      },
    ],
  },
  {
    year: "Year 2",
    title: "DSA + Development + Internship Prep",
    goal: "Become internship-ready",
    icon: Briefcase,
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    focusAreas: [
      {
        title: "Start serious DSA",
        items: ["Recursion, backtracking", "Stacks, queues", "Trees, BST", "Hashing & sliding window"],
      },
      {
        title: "Build 2-3 solid projects",
        description: "(any one tech is also fine, if more then also fine)",
        items: ["MERN project", "Android app", "AI/ML beginner project"],
      },
      {
        title: "Competitive programming",
        description: "LeetCode/GFG regular practice",
      },
      {
        title: "Apply for open-source programs",
        items: ["GSoC", "LF Mentorship", "GirlsScript, Script Winter of Code"],
      },
      {
        title: "Resume Preparation",
        description: "Start preparing a good resume",
      },
    ],
  },
  {
    year: "Year 3",
    title: "Internship + Advanced Concepts + System Design Basics",
    goal: "Crack internship → convert to PPO",
    icon: Rocket,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
    focusAreas: [
      {
        title: "DSA at peak",
        description: "LeetCode 300+ level problems",
      },
      {
        title: "Learn core CS subjects",
        items: ["Operating Systems", "DBMS", "CN", "OOPs in depth"],
      },
      {
        title: "Build 1 major project",
        description: "(end-to-end, deploy it)",
        items: ["Scalable MERN app", "ML/AI real-world model", "Mobile app"],
      },
      {
        title: "Learn basic System Design",
        items: ["HLD fundamentals", "Cache, load balancing, sharding, queues"],
      },
      {
        title: "Internship Applications",
        description: "Prepare & apply aggressively for SDE internships",
      },
    ],
  },
  {
    year: "Year 4",
    title: "Full Placement Prep",
    goal: "Strong resume + interview mastery",
    icon: Target,
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    focusAreas: [
      {
        title: "Complete DSA (top 150 patterns)",
        items: ["Graphs", "DP", "Tries", "Heaps", "Segment Tree (optional)"],
      },
      {
        title: "Build résumé around",
        items: ["1-2 high-impact projects", "Internship experience", "Open-source contributions"],
      },
      {
        title: "Mock interviews",
        description: "1-2 every week",
      },
      {
        title: "Learn deeper System Design",
        description: "(for big companies - basic understanding is fine)",
        items: ["URL shortener", "Instagram feed", "WhatsApp chat service", "Food delivery system"],
      },
      {
        title: "Apply on",
        items: ["Careers pages", "LinkedIn", "Referrals", "Hiring Challenges"],
      },
    ],
  },
];

const Roadmaps = () => {
  const [activeTab, setActiveTab] = useState<"courses" | "yearly">("yearly");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/3 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Learning <span className="gradient-text">Roadmaps</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Track your learning journey with structured courses and a complete 4-year placement roadmap.
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-4 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab("yearly")}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeTab === "yearly"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="w-4 h-4 inline mr-2" />
              4-Year Roadmap
            </button>
            <button
              onClick={() => setActiveTab("courses")}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeTab === "courses"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <BookOpen className="w-4 h-4 inline mr-2" />
              Course Progress
            </button>
          </div>
        </div>
      </section>

      {activeTab === "yearly" && (
        <>
          {/* 4-Year Roadmap */}
          <section className="py-12">
            <div className="max-w-5xl mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Complete 4-Year B.Tech Placement Roadmap
                </h2>
                <p className="text-muted-foreground">
                  From freshman to placement-ready — follow this structured path to land your dream tech job.
                </p>
              </div>

              <div className="space-y-8">
                {yearlyRoadmap.map((year, idx) => {
                  const Icon = year.icon;
                  return (
                    <div
                      key={idx}
                      className={`p-6 md:p-8 rounded-2xl bg-card border ${year.borderColor} hover:border-primary/50 transition-all`}
                    >
                      <div className="flex items-start gap-4 mb-6">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${year.bgColor}`}>
                          <Icon className={`w-7 h-7 ${year.color}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${year.bgColor} ${year.color}`}>
                              {year.year}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-2xl text-foreground">{year.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            <span className="text-primary font-medium">Goal:</span> {year.goal}
                          </p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        {year.focusAreas.map((area, areaIdx) => (
                          <div
                            key={areaIdx}
                            className="p-4 rounded-xl bg-secondary/50 border border-border"
                          >
                            <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                              <CheckCircle className={`w-4 h-4 ${year.color}`} />
                              {area.title}
                            </h4>
                            {area.description && (
                              <p className="text-sm text-muted-foreground mb-2">{area.description}</p>
                            )}
                            {area.items && (
                              <ul className="space-y-1">
                                {area.items.map((item, itemIdx) => (
                                  <li key={itemIdx} className="text-sm text-muted-foreground flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                                    {item}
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
        </>
      )}

      {activeTab === "courses" && (
        <>
          {/* Progress Overview */}
          <section className="py-8 border-b border-border">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-xl text-foreground">Your Progress</h2>
                  <p className="text-sm text-muted-foreground">Track your learning journey</p>
                </div>
                <Link 
                  to="/dsa-practice"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                >
                  Go to Practice
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Courses */}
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
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${category.bgColor}`}>
                          <Icon className={`w-6 h-6 ${category.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-display font-bold text-foreground">{category.title}</h3>
                          <p className="text-sm text-muted-foreground">{progress}% Complete</p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 bg-secondary rounded-full overflow-hidden mb-4">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-blue-500 transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      {/* Courses List */}
                      <div className="space-y-3">
                        {category.courses.map((course, courseIdx) => {
                          const courseProgress = course.total > 0 
                            ? Math.round((course.completed / course.total) * 100) 
                            : 0;
                          return (
                            <a
                              key={courseIdx}
                              href={course.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                            >
                              <div>
                                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                  {course.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {course.completed} / {course.total}
                                </p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-muted-foreground">{courseProgress}%</span>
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

      {/* Interactive Roadmap Preview */}
      <RoadmapPreview />

      {/* Practice Problems Link */}
      <section className="py-12 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Ready to Practice?
          </h2>
          <p className="text-muted-foreground mb-6">
            Apply what you've learned with our curated problem sets.
          </p>
          <Link
            to="/dsa-practice"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Start Practicing
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Roadmaps;