import { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SyllabusSection } from "@/components/SyllabusSection";
import { 
  Check, 
  Sparkles, 
  Crown, 
  Loader2,
  Code,
  Play,
  Briefcase,
  BookOpen,
  FileText,
  Star,
  MessageSquare,
  FileCheck,
  Bell,
  Send,
  Download,
  ExternalLink,
  Lock,
  Brain,
  Server,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  GraduationCap,
  BookOpenCheck,
  FlaskConical,
  Users
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { pricingPlans, initiatePayment, PricingPlan } from "@/lib/razorpay";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { machineLearningSheet, mernStackSheet, getTotalProblems, getDifficultyCount } from "@/data/techSheets";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

// Course data for the 14 cards
const courses = [
  { title: "DSA (Data Structures & Algorithms)", category: "DSA", categoryColor: "amber", stats: ["18 Modules", "160+ Topics", "18 Quizzes", "400+ Problems"], link: "https://docs.google.com/document/d/1bMJdIGb4oXgQm6VloMSfWvbr1Ww4a-3w/edit" },
  { title: "DSA Quick Revision", category: "DSA", categoryColor: "amber", stats: ["12 Modules", "70+ Rapid Topics", "12 Practice Tests"], link: "https://docs.google.com/document/d/1d82DxUc3dg5N760Hx5a_xbsXu6MOQigT/edit" },
  { title: "SQL", category: "Core CS", categoryColor: "blue", stats: ["12 Modules", "100+ Topics", "Quizzes & Practice"], link: "https://docs.google.com/document/d/150oUq39t8c9EoCi1fkmtdXExFVwlhbeM/edit" },
  { title: "LLD (Low Level Design)", category: "Design", categoryColor: "purple", stats: ["8 Modules", "46 Topics", "23 Patterns", "14 Projects"], link: "https://docs.google.com/document/d/1HLE1aNPu8zTtQO0rFFKSDA6OnQmfieCH/edit" },
  { title: "HLD (High Level Design)", category: "Design", categoryColor: "purple", stats: ["12 Modules", "80+ Concepts", "10+ Case Studies"], link: "https://docs.google.com/document/d/1r1uFse4__cT3d1UiQq9n5G7_g7p21w_l/edit" },
  { title: "Operating Systems", category: "Core CS", categoryColor: "blue", stats: ["9 Modules", "55+ Topics", "9 Quizzes"], link: "https://docs.google.com/document/d/1rm7W-Du4rG4aGWKcwf2s1WQGsRrUu2LA/edit" },
  { title: "DBMS", category: "Core CS", categoryColor: "blue", stats: ["14 Modules", "94 Topics", "14 Quizzes"], link: "https://docs.google.com/document/d/12tnEAyuWBxMj8SvRyTyKkvRDTGlOzcOj/edit" },
  { title: "Computer Networks", category: "Core CS", categoryColor: "blue", stats: ["10 Modules", "55+ Topics", "10 Quizzes"], link: "https://docs.google.com/document/d/1RDmmhriw4muhmDfuaVFlFdb0oB88afgC/edit" },
  { title: "Object-Oriented Programming", category: "Core CS", categoryColor: "blue", stats: ["6 Modules", "30+ Topics", "Quizzes & Practice"], link: "https://docs.google.com/document/d/1aLhTnSbuVO9U-mY_CHWg7R1yozinvRB5/edit" },
  { title: "Logical Reasoning", category: "Aptitude", categoryColor: "green", stats: ["12 Modules", "85+ Topics", "12 Quizzes"], link: "https://docs.google.com/document/d/1HGDi3pm7PjTg_g5p3_qs_RIGUf39yIIS/edit" },
  { title: "Quantitative Aptitude", category: "Aptitude", categoryColor: "green", stats: ["14 Modules", "110+ Topics", "14 Quizzes"], link: "https://docs.google.com/document/d/1_YOcED3mV_HXoIfJpXPbDFjM9gd7eZ1y/edit" },
  { title: "Verbal Ability", category: "Aptitude", categoryColor: "green", stats: ["12 Modules", "95+ Topics", "12 Quizzes"], link: "https://docs.google.com/document/d/1bAc08AA1mkXDa2vkKr1hiRgtO4zXMVHS/edit" },
  { title: "HR Interview Preparation", category: "Soft Skills", categoryColor: "rose", stats: ["10 Modules", "120+ Questions", "Mock Interviews"], link: "https://docs.google.com/document/d/16rA_MLBenJ3i7KyI7uM-AY_NZWespEAf/edit" },
  { title: "Company-Specific Tracks", category: "Soft Skills", categoryColor: "rose", stats: ["8 Tracks", "Structured Roadmaps", "Mock Tests"], link: "https://docs.google.com/document/d/1RwsM9xQY5ojMueTdtU8EkU1O2mqhnlQB/edit" },
];

const categoryBorderColors: Record<string, string> = {
  amber: "border-t-amber-500",
  blue: "border-t-blue-500",
  purple: "border-t-purple-500",
  green: "border-t-emerald-500",
  rose: "border-t-rose-500",
};
const categoryBadgeColors: Record<string, string> = {
  amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  green: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  rose: "bg-rose-500/20 text-rose-400 border-rose-500/30",
};
const categoryGlowColors: Record<string, string> = {
  amber: "hover:border-amber-500/60 hover:shadow-amber-500/20",
  blue: "hover:border-blue-500/60 hover:shadow-blue-500/20",
  purple: "hover:border-purple-500/60 hover:shadow-purple-500/20",
  green: "hover:border-emerald-500/60 hover:shadow-emerald-500/20",
  rose: "hover:border-rose-500/60 hover:shadow-rose-500/20",
};

// Animated counter component
const AnimatedCounter = ({ target, isVisible }: { target: number; isVisible: boolean }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    const dur = 1500;
    const steps = 50;
    const inc = target / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { setVal(target); clearInterval(t); }
      else setVal(Math.floor(cur));
    }, dur / steps);
    return () => clearInterval(t);
  }, [isVisible, target]);
  return <span>{isVisible ? val.toLocaleString() : "0"}+</span>;
};

const PremiumVault = () => {
  const { user, userProfile, isPremium, loading, refreshProfile, isOwner } = useAuth();
  const navigate = useNavigate();
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);
  const [mlSheetOpen, setMlSheetOpen] = useState(false);
  const [mernSheetOpen, setMernSheetOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setCardsVisible(true); }, { threshold: 0.1 });
    if (cardsRef.current) observer.observe(cardsRef.current);
    return () => observer.disconnect();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // If user is premium, show the premium content page
  if (isPremium) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />

        {/* Hero Section */}
        <section className="pt-32 pb-16 relative">
          <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full animate-pulse-glow" />
          
          <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-yellow-400 text-sm font-medium mb-6">
              <Crown className="w-4 h-4" />
              Engineer Premium Content Vault
            </div>

            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Everything you need for{" "}
              <span className="gradient-text">internships, placements & tech jobs</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Welcome back, {userProfile?.name || "Premium Member"}! Access all your exclusive resources below.
            </p>
          </div>
        </section>

        {/* Premium user course cards */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-4">
              Welcome back, <span className="text-primary">{userProfile?.name || "Premium Member"}</span> 👑
            </h2>
            <p className="text-muted-foreground text-center mb-4">
              {isOwner ? "Owner Mode — Full access granted" : "Premium Active — All resources unlocked"}
            </p>
            <p className="text-xs text-center text-muted-foreground mb-12">
              <span className="font-semibold text-primary">1,200+</span> students are preparing with Premium this month
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course, idx) => (
                <div
                  key={idx}
                  className={`group relative rounded-2xl border border-t-4 ${categoryBorderColors[course.categoryColor]} border-border/50 bg-card/80 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${categoryGlowColors[course.categoryColor]}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors">{course.title}</h3>
                    <Badge variant="outline" className={`text-xs ${categoryBadgeColors[course.categoryColor]}`}>{course.category}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {course.stats.map((s, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-foreground border border-border">{s}</span>
                    ))}
                  </div>
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-secondary text-foreground text-sm font-semibold border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  >
                    <BookOpen className="w-4 h-4" />
                    View Syllabus
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Machine Learning Sheet Section */}
        <section className="py-16 bg-secondary/20">
          <div className="max-w-6xl mx-auto px-4">
            <Collapsible open={mlSheetOpen} onOpenChange={setMlSheetOpen}>
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/30 hover:border-pink-500/50 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-pink-500/20">
                      <Brain className="w-8 h-8 text-pink-400" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-2xl font-display font-bold text-foreground">Machine Learning Sheet</h3>
                      <p className="text-muted-foreground">
                        {getTotalProblems(machineLearningSheet)} topics • 
                        <span className="text-green-400 ml-2">{getDifficultyCount(machineLearningSheet, 'Easy')} Easy</span> •
                        <span className="text-yellow-400 ml-2">{getDifficultyCount(machineLearningSheet, 'Medium')} Medium</span> •
                        <span className="text-red-400 ml-2">{getDifficultyCount(machineLearningSheet, 'Hard')} Hard</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-pink-500/20 text-pink-400 border-pink-500/30">Premium</Badge>
                    {mlSheetOpen ? <ChevronUp className="w-6 h-6 text-muted-foreground" /> : <ChevronDown className="w-6 h-6 text-muted-foreground" />}
                  </div>
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="mt-4 space-y-4">
                  {machineLearningSheet.map((topic, topicIdx) => (
                    <div key={topicIdx} className="p-4 rounded-xl bg-card border border-border">
                      <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                        <Code className="w-4 h-4 text-pink-400" />
                        {topic.name}
                        <Badge variant="outline" className="ml-auto">{topic.problems.length} topics</Badge>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {topic.problems.map((problem, problemIdx) => (
                          <div key={problemIdx} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                            <span className="text-sm text-foreground">{problem.name}</span>
                            <div className="flex items-center gap-2">
                              {problem.tags?.slice(0, 1).map((tag, tagIdx) => (
                                <span key={tagIdx} className="text-xs text-muted-foreground bg-background px-2 py-0.5 rounded">{tag}</span>
                              ))}
                              <Badge variant="outline" className={problem.difficulty === 'Easy' ? 'badge-easy' : problem.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'}>
                                {problem.difficulty}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </section>

        {/* MERN Stack Sheet Section */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <Collapsible open={mernSheetOpen} onOpenChange={setMernSheetOpen}>
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 hover:border-cyan-500/50 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-cyan-500/20">
                      <Server className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-2xl font-display font-bold text-foreground">MERN Stack Sheet</h3>
                      <p className="text-muted-foreground">
                        {getTotalProblems(mernStackSheet)} topics • 
                        <span className="text-green-400 ml-2">{getDifficultyCount(mernStackSheet, 'Easy')} Easy</span> •
                        <span className="text-yellow-400 ml-2">{getDifficultyCount(mernStackSheet, 'Medium')} Medium</span> •
                        <span className="text-red-400 ml-2">{getDifficultyCount(mernStackSheet, 'Hard')} Hard</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">Premium</Badge>
                    {mernSheetOpen ? <ChevronUp className="w-6 h-6 text-muted-foreground" /> : <ChevronDown className="w-6 h-6 text-muted-foreground" />}
                  </div>
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="mt-4 space-y-4">
                  {mernStackSheet.map((topic, topicIdx) => (
                    <div key={topicIdx} className="p-4 rounded-xl bg-card border border-border">
                      <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                        <Code className="w-4 h-4 text-cyan-400" />
                        {topic.name}
                        <Badge variant="outline" className="ml-auto">{topic.problems.length} topics</Badge>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {topic.problems.map((problem, problemIdx) => (
                          <div key={problemIdx} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                            <span className="text-sm text-foreground">{problem.name}</span>
                            <div className="flex items-center gap-2">
                              {problem.tags?.slice(0, 1).map((tag, tagIdx) => (
                                <span key={tagIdx} className="text-xs text-muted-foreground bg-background px-2 py-0.5 rounded">{tag}</span>
                              ))}
                              <Badge variant="outline" className={problem.difficulty === 'Easy' ? 'badge-easy' : problem.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'}>
                                {problem.difficulty}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </section>

        {/* Telegram CTA */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-blue-600/10 border-y border-border">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <Send className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-4">
              Join Our Private Telegram Community
            </h2>
            <p className="text-muted-foreground mb-8">
              Get instant updates, ask doubts, and connect with 700+ other premium members
            </p>
            <Button 
              size="lg" 
              className="btn-neon neon-glow"
              onClick={() => window.open("https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66", "_blank")}
            >
              <Send className="w-5 h-5 mr-2" />
              Join Telegram Group
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  // Non-premium users see the pricing page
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
        userName: userProfile?.name || user.displayName || "",
        userId: user.uid,
        onSuccess: async (response) => {
          toast.success("Payment successful! Welcome to Premium!");
          await refreshProfile();
          navigate("/premium-vault");
        },
        onError: (error) => {
          console.error("Payment error:", error);
          toast.error(error?.description || "Payment failed. Please try again.");
        },
      });
    } catch (error) {
      console.error("Payment initiation error:", error);
      toast.error("Could not initiate payment. Please try again.");
    } finally {
      setProcessingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
            <Crown className="w-4 h-4" />
            Engineer Premium Content Vault
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Your shortcut to cracking{" "}
            <span className="gradient-text">internships, placements & tech jobs</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            — without wasting months hunting random PDFs.
          </p>
        </div>
      </section>

      {/* What's Inside Header */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-4">
            What's Inside the <span className="text-primary">Premium Vault</span>?
          </h2>
          <p className="text-xs text-center text-muted-foreground mb-16">
            <span className="font-semibold text-primary">1,200+</span> students unlocked this month • Premium members solve 3× faster
          </p>

          {/* Section heading for 14 cards */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
              What You'll{" "}
              <span className="bg-gradient-to-r from-primary via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Unlock After Subscribing
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              14 complete structured courses — from DSA to System Design to HR prep. Everything in one place.
            </p>
            <div className="mt-3 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-primary to-purple-500" />
          </div>

          {/* 14 Course Cards */}
          <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, idx) => (
              <div
                key={idx}
                className={`group relative rounded-2xl border border-t-4 ${categoryBorderColors[course.categoryColor]} border-border/40 bg-card/60 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${categoryGlowColors[course.categoryColor]} overflow-hidden`}
                style={{
                  opacity: cardsVisible ? 1 : 0,
                  transform: cardsVisible ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.5s ease ${idx * 0.07}s, transform 0.5s ease ${idx * 0.07}s`,
                }}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors pr-2">
                      {course.title}
                    </h3>
                    <Badge variant="outline" className={`text-[10px] shrink-0 ${categoryBadgeColors[course.categoryColor]}`}>
                      {course.category}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {course.stats.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-secondary/80 text-foreground border border-border">
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-secondary/80 text-foreground text-sm font-semibold border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  >
                    <BookOpen className="w-4 h-4" />
                    View Syllabus
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section ref={statsRef} className="py-12 border-y border-border bg-card/50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: GraduationCap, label: "Complete Courses", value: 14, color: "text-primary" },
              { icon: BookOpenCheck, label: "Topics Covered", value: 700, color: "text-blue-400" },
              { icon: FlaskConical, label: "Quizzes & Tests", value: 100, color: "text-purple-400" },
              { icon: Users, label: "Active Students", value: 700, color: "text-emerald-400" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4">
                <stat.icon className={`w-7 h-7 mx-auto mb-2 ${stat.color}`} />
                <div className={`text-3xl md:text-4xl font-bold font-display ${stat.color}`}>
                  <AnimatedCounter target={stat.value} isVisible={statsVisible} />
                </div>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-3">
            Choose Your Plan
          </h2>
          <p className="text-muted-foreground text-center mb-14">
            One-time payment. Instant access. No hidden fees.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {pricingPlans.map((plan, idx) => {
              const isPopular = !!plan.popular;
              const isHighlight = !!plan.highlight;
              return (
                <div
                  key={idx}
                  className={`group relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden ${
                    isPopular
                      ? "border-primary/60 bg-gradient-to-br from-primary/10 via-blue-600/5 to-purple-600/10 scale-[1.03] z-10 shadow-lg shadow-primary/10"
                      : isHighlight
                      ? "border-primary/30 bg-gradient-to-br from-card to-primary/5 hover:border-primary/50"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                  style={isPopular ? { animation: "pulse-border 3s ease-in-out infinite" } : {}}
                >
                  {/* Shimmer on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>

                  {/* Badges */}
                  <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                    {plan.discount}
                  </div>

                  {isPopular && (
                    <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold flex items-center gap-1 animate-pulse">
                      🔥 Most Popular
                    </div>
                  )}

                  <h3 className="font-display font-bold text-2xl text-foreground mt-5 mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">{plan.subtitle}</p>

                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-red-400/70 line-through text-lg">
                      {plan.originalPrice}
                    </span>
                    <span className="text-4xl font-display font-bold text-emerald-400">
                      {plan.displayPrice}
                    </span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-3 text-sm">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePurchase(plan)}
                    disabled={!!processingPlan}
                    className={`block w-full text-center py-3.5 rounded-full font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 ${
                      isPopular || isHighlight
                        ? "bg-gradient-to-r from-primary to-blue-500 text-primary-foreground hover:from-primary hover:to-purple-500 shadow-lg shadow-primary/20"
                        : "bg-secondary text-foreground hover:bg-gradient-to-r hover:from-primary hover:to-blue-500 hover:text-primary-foreground"
                    }`}
                  >
                    {processingPlan === plan.id ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      plan.buttonText
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Syllabus Section */}
      <SyllabusSection />

      {/* Bottom CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-4">
            One Vault = Everything You Need to Get Placed.
          </h2>
          <p className="text-muted-foreground mb-8">
            Stop wasting 6 months hunting PDFs. Start preparing smart.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => handlePurchase(pricingPlans[2])}
              disabled={!!processingPlan}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-blue-500 text-primary-foreground font-bold hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/20 disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5" />
              {processingPlan ? "Processing..." : "Get Lifetime Access — ₹1,999"}
            </button>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all"
            >
              Browse Free Resources
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PremiumVault;
