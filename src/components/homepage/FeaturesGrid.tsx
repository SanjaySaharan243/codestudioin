import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { 
  Bot, 
  FileCode2, 
  Bell, 
  FolderGit2, 
  BookOpen, 
  FileText,
  MessageCircleQuestion,
  Sparkles,
  ArrowRight,
  Check,
  Crown,
  Loader2,
  Code2,
  Coffee,
  Globe2,
  Terminal,
  Braces,
  Building2

} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type LanguageCategory = "All" | "Systems" | "Backend" | "Frontend" | "Data";

interface LanguageCourse {
  icon: LucideIcon;
  name: string;
  tagline: string;
  href: string;
  accent: string;
  category: Exclude<LanguageCategory, "All">;
  tags: string[];
}

const languageCourses: LanguageCourse[] = [
  { icon: Terminal, name: "C Programming", tagline: "Master the foundation of all modern languages.", href: "/courses/c", accent: "from-emerald-500/20 to-teal-500/10", category: "Systems", tags: ["c", "systems", "low-level", "pointers"] },
  { icon: Braces, name: "C++ Complete", tagline: "OOP, STL & competitive programming essentials.", href: "/courses/cpp", accent: "from-blue-500/20 to-indigo-500/10", category: "Systems", tags: ["cpp", "c++", "stl", "oop", "competitive"] },
  { icon: Coffee, name: "Java Mastery", tagline: "Enterprise-ready Java for placements & SDE roles.", href: "/courses/java", accent: "from-purple-500/20 to-pink-500/10", category: "Backend", tags: ["java", "oop", "backend", "spring", "placements"] },
  { icon: Code2, name: "Python Pro", tagline: "From scripting to data science & AI in one course.", href: "/courses/python", accent: "from-yellow-500/20 to-amber-500/10", category: "Data", tags: ["python", "data science", "ai", "ml", "scripting"] },
  { icon: Globe2, name: "HTML & Web", tagline: "Build modern web pages with semantic HTML5.", href: "/courses/html", accent: "from-green-500/20 to-lime-500/10", category: "Frontend", tags: ["html", "web", "frontend", "semantic", "css"] },
];

const LANGUAGE_FILTERS: LanguageCategory[] = ["All", "Systems", "Backend", "Frontend", "Data"];
import { useAuth } from "@/contexts/AuthContext";
import { pricingPlans, initiatePayment, PricingPlan } from "@/lib/razorpay";
import { PricingSection } from "@/components/PricingSection";
import { toast } from "sonner";
import { CountdownTimer, MoneyBackBadge } from "./CountdownTimer";
import { FeaturedResourceVisual } from "./FeaturedResourceVisual";
import { ResourcePreview } from "./ProductPreviews";
import { Button } from "@/components/ui/button";

interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  badge?: string;
  featured?: boolean;
}

const features: FeatureItem[] = [
  { icon: FolderGit2, title: "Projects with Code", description: "Resume-ready projects with GitHub repos (Web, Python, ML).", href: "/projects", badge: "Try Now", featured: true },
  { icon: FileCode2, title: "DSA Sheets & Roadmaps", description: "FAANG-style DSA sheets, Blind 75, Top 150 patterns, and company-wise questions.", href: "/dsa-sheets" },
  { icon: Building2, title: "Company-Wise Sheets", description: "LeetCode questions asked by 650+ companies — filtered by last 30 days, 3 months or all time.", href: "/leetcode-premium-company-wise-sheet", badge: "New" },

  { icon: BookOpen, title: "Interview Kits", description: "HR, Aptitude, SQL & System Design interview prep kits.", href: "/interview-kits" },
  { icon: FileText, title: "ATS-Friendly Resumes", description: "Templates that clear ATS bots + portfolio guides used by top candidates.", href: "/ats-resumes" },
  { icon: MessageCircleQuestion, title: "Private Q&A", description: "Ask doubts directly inside our exclusive Telegram community.", href: "/private-qa" },
  { icon: Sparkles, title: "Premium Resources", description: "Curated guides, cheat sheets, and courses to accelerate your developer journey.", href: "/premium-resources" },
  { icon: Bot, title: "AI Mock Interview", description: "Practice with our AI interviewer. Get instant feedback and detailed scoring.", href: "/mock-interviews", badge: "AI-Powered", featured: true },
  { icon: Bot, title: "AI Resume Review", description: "Get your resume analyzed by AI with ATS scoring and keyword optimization.", href: "/resume-review", badge: "AI-Powered" },
  { icon: FileText, title: "Resume Interview Kit", description: "Personalized AI prep — upload your resume and get a tailored interview kit instantly.", href: "/resume-interview-kit", badge: "AI-Powered" },
  { icon: Sparkles, title: "AI Tutor", description: "Ask any DSA or CS question and get instant AI-powered explanations.", href: "/premium-vault", badge: "PREMIUM" },
];

export const FeaturesGrid = () => {
  const { user, userProfile, isPremium, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);
  const [langQuery, setLangQuery] = useState("");
  const [langFilter, setLangFilter] = useState<LanguageCategory>("All");

  const filteredCourses = useMemo(() => {
    const q = langQuery.trim().toLowerCase();
    return languageCourses.filter((c) => {
      const matchesFilter = langFilter === "All" || c.category === langFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.tags.some((t) => t.includes(q))
      );
    });
  }, [langQuery, langFilter]);

  const handlePurchase = async (plan: PricingPlan) => {
    if (!user) {
      toast.error("Please sign in to purchase a plan");
      navigate("/auth");
      return;
    }
    setProcessingPlan(plan.id);
    try {
      await initiatePayment({
        plan,
        userEmail: user.email || "",
        userName: userProfile?.name || user.user_metadata?.name || "",
        userId: user.id,
        onSuccess: async () => {
          toast.success("Payment successful! Welcome to Premium!");
          await refreshProfile();
          navigate("/premium-vault");
        },
        onError: (error) => {
          toast.error(error?.description || "Payment failed. Please try again.");
        },
      });
    } catch {
      toast.error("Could not initiate payment. Please try again.");
    } finally {
      setProcessingPlan(null);
    }
  };

  return (
    <section className="launch-resource-section cs-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="cs-header-block mx-auto text-center">
          <p className="cs-eyebrow mb-3">The preparation library</p>
          <h2 className="cs-h2 text-foreground mb-4">
            Everything You Need to <span className="gradient-text-neon">Get Hired</span>
          </h2>
          <p className="cs-lead">
            We've organized everything students waste months searching for — in one powerful vault.
          </p>
        </div>

        {/* Features Grid */}
        <div className="launch-resource-grid mb-20">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              to={feature.href}
              className={`ios-bento group relative flex flex-col p-6 ${feature.featured ? "featured-card-with-3d md:col-span-2" : "resource-card-small"}`}
            >
              {!feature.featured && <ResourcePreview index={index} />}
              {feature.badge && (
                <span className="absolute right-4 top-4 rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-semibold text-primary">
                  {feature.badge}
                </span>
              )}
              {feature.title === "Projects with Code" && <FeaturedResourceVisual kind="projects" />}
              {feature.title === "AI Mock Interview" && <FeaturedResourceVisual kind="interview" />}
              <div className={feature.featured ? "featured-card-copy flex h-full flex-col" : "resource-card-copy flex flex-col"}>
                <span className="ios-app-icon mb-5 h-12 w-12 text-primary"><feature.icon className="h-6 w-6" /></span>
                <h3 className={`${feature.featured ? "mt-auto text-2xl" : "text-xl"} mb-2 font-bold text-foreground transition-colors group-hover:text-primary`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
                <span className="resource-card-link">Explore <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>

        {/* Programming Languages Section */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Code2 className="w-4 h-4" />
              Programming Courses
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
              Programming Courses — <span className="gradient-text-neon">Absolutely Free</span>
            </h3>
            <p className="text-muted-foreground text-lg">
              Structured, in-depth course pages for every major programming language — with quizzes and practice drills.
            </p>
          </div>

          {/* Search + Filter chips */}
          <div className="max-w-3xl mx-auto mb-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={langQuery}
                onChange={(e) => setLangQuery(e.target.value)}
                placeholder="Search a language (e.g. python, java, cpp)..."
                className="w-full pl-11 pr-4 py-3 rounded-full border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {LANGUAGE_FILTERS.map((f) => (
                <Button variant="outline"
                  key={f}
                  onClick={() => setLangFilter(f)}
                  className={`min-h-11 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                    langFilter === f
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {f}
                </Button>
              ))}
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No languages match your search. Try a different keyword.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {filteredCourses.map((course) => (
                <Link
                  key={course.name}
                  to={course.href}
                  className="ios-bento group relative p-6"
                >
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-background/70 text-[10px] font-semibold text-muted-foreground border border-border">
                    {course.category}
                  </span>
                  <div className="ios-app-icon mb-4 h-12 w-12 transition-transform group-hover:scale-105">
                    <course.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-1">{course.name}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{course.tagline}</p>
                  <div className="flex items-center gap-1 text-primary text-sm font-semibold">
                    Start Learning
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Pricing Section (new premium 3-tier + add-ons) */}
        <div className="mb-20">
          <PricingSection showHeader showVaultCTA />
        </div>

      </div>
    </section>
  );
};
