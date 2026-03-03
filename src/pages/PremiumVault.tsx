import { useState } from "react";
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
  ChevronUp
} from "lucide-react";
import { Link, useNavigate, Navigate } from "react-router-dom";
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

interface PremiumSection {
  title: string;
  description: string;
  icon: React.ElementType;
  items: { name: string; tag?: string }[];
  color: string;
  count: number;
}

const premiumSections: PremiumSection[] = [
  {
    title: "DSA & LeetCode Premium Sheets",
    description: "Curated problem lists from top sheets and company-wise questions",
    icon: Code,
    color: "text-cyan-400",
    count: 500,
    items: [
      { name: "Blind 75", tag: "75 Problems" },
      { name: "Top 150 Patterns", tag: "Pattern-wise" },
      { name: "Company-wise DSA", tag: "Google, Amazon, Meta" },
      { name: "Revision Checklists", tag: "Quick Review" },
    ],
  },
  {
    title: "Paid Courses (Free for Premium)",
    description: "Premium courses from top educators - completely free for members",
    icon: Play,
    color: "text-purple-400",
    count: 25,
    items: [
      { name: "Web Development", tag: "Full Stack" },
      { name: "Python Programming", tag: "Beginner to Advanced" },
      { name: "Machine Learning", tag: "With Projects" },
      { name: "React.js Masterclass", tag: "Modern React" },
    ],
  },
  {
    title: "Projects with Code + GitHub",
    description: "Production-ready projects with complete source code and documentation",
    icon: Briefcase,
    color: "text-green-400",
    count: 50,
    items: [
      { name: "Web Projects", tag: "MERN, React" },
      { name: "Python Projects", tag: "ML, Automation" },
      { name: "Resume-ready Descriptions", tag: "Interview Ready" },
      { name: "GitHub Repo Links", tag: "Clone & Use" },
    ],
  },
  {
    title: "Core CS Notes",
    description: "Comprehensive notes for core CS subjects - interview ready",
    icon: BookOpen,
    color: "text-yellow-400",
    count: 200,
    items: [
      { name: "Operating Systems", tag: "Complete" },
      { name: "DBMS", tag: "SQL + Theory" },
      { name: "Computer Networks", tag: "Protocols" },
      { name: "OOP Concepts", tag: "With Examples" },
      { name: "Semester Notes (All Branches)", tag: "Full Syllabus" },
    ],
  },
  {
    title: "System Design",
    description: "Low-Level and High-Level Design patterns with real examples",
    icon: FileText,
    color: "text-orange-400",
    count: 40,
    items: [
      { name: "LLD Concepts", tag: "Design Patterns" },
      { name: "HLD Basics", tag: "Scalable Systems" },
      { name: "Interview-ready Diagrams", tag: "UML" },
      { name: "Case Studies", tag: "Netflix, Uber" },
    ],
  },
  {
    title: "Aptitude & HR Preparation",
    description: "Quantitative aptitude, logical reasoning, and HR questions",
    icon: Star,
    color: "text-pink-400",
    count: 300,
    items: [
      { name: "Aptitude Formulas", tag: "Quick Reference" },
      { name: "HR Interview Questions", tag: "50+ Questions" },
      { name: "Behavioural Questions", tag: "With Answers" },
      { name: "Mock Tests", tag: "Timed Practice" },
    ],
  },
  {
    title: "Interview Kits & Hiring Alerts",
    description: "Complete interview preparation kits and job notifications",
    icon: Bell,
    color: "text-red-400",
    count: 50,
    items: [
      { name: "SQL Interview Kit", tag: "100+ Queries" },
      { name: "System Design Kit", tag: "End-to-End" },
      { name: "Internship Alerts", tag: "Daily Updates" },
      { name: "Off-Campus Drives", tag: "All Companies" },
    ],
  },
  {
    title: "Resume & Career",
    description: "ATS-friendly templates and career guidance",
    icon: FileCheck,
    color: "text-emerald-400",
    count: 20,
    items: [
      { name: "ATS Resume Templates", tag: "15+ Designs" },
      { name: "Portfolio Guide", tag: "Step-by-Step" },
      { name: "Career Reels", tag: "Tips & Tricks" },
      { name: "Placement Strategy", tag: "Complete Guide" },
    ],
  },
];

const PremiumVault = () => {
  const { user, userProfile, isPremium, loading, refreshProfile, isOwner } = useAuth();
  const navigate = useNavigate();
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);
  const [mlSheetOpen, setMlSheetOpen] = useState(false);
  const [mernSheetOpen, setMernSheetOpen] = useState(false);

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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {premiumSections.map((section, idx) => (
                <Card 
                  key={idx} 
                  className="bg-card border-border hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className={`p-3 rounded-xl bg-secondary ${section.color}`}>
                        <section.icon className="w-6 h-6" />
                      </div>
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {section.count}+ items
                      </Badge>
                    </div>
                    <CardTitle className="text-lg text-foreground mt-4 group-hover:text-primary transition-colors">
                      {section.title}
                    </CardTitle>
                    <CardDescription className="text-sm">{section.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {section.items.map((item, itemIdx) => (
                        <li 
                          key={itemIdx} 
                          className="flex items-center justify-between p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                        >
                          <span className="text-sm text-foreground">{item.name}</span>
                          {item.tag && (
                            <span className="text-xs text-muted-foreground bg-background px-2 py-0.5 rounded">
                              {item.tag}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all"
                      variant="secondary"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Access Resources
                    </Button>
                  </CardContent>
                </Card>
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
                          <div 
                            key={problemIdx} 
                            className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                          >
                            <span className="text-sm text-foreground">{problem.name}</span>
                            <div className="flex items-center gap-2">
                              {problem.tags?.slice(0, 1).map((tag, tagIdx) => (
                                <span key={tagIdx} className="text-xs text-muted-foreground bg-background px-2 py-0.5 rounded">{tag}</span>
                              ))}
                              <Badge 
                                variant="outline" 
                                className={
                                  problem.difficulty === 'Easy' ? 'badge-easy' : 
                                  problem.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'
                                }
                              >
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
                          <div 
                            key={problemIdx} 
                            className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                          >
                            <span className="text-sm text-foreground">{problem.name}</span>
                            <div className="flex items-center gap-2">
                              {problem.tags?.slice(0, 1).map((tag, tagIdx) => (
                                <span key={tagIdx} className="text-xs text-muted-foreground bg-background px-2 py-0.5 rounded">{tag}</span>
                              ))}
                              <Badge 
                                variant="outline" 
                                className={
                                  problem.difficulty === 'Easy' ? 'badge-easy' : 
                                  problem.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'
                                }
                              >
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

      {/* What's Inside Preview */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-4">
            What's Inside the <span className="text-primary">Premium Vault</span>?
          </h2>
          <p className="text-xs text-center text-muted-foreground mb-12">
            <span className="font-semibold text-primary">1,200+</span> students unlocked this month • Premium members solve 3× faster
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {premiumSections.slice(0, 8).map((section, idx) => (
              <div 
                key={idx}
                className="relative p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all text-center group overflow-hidden"
              >
                <div className="absolute top-2 right-2">
                  <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
                <div className={`inline-flex p-3 rounded-xl bg-secondary ${section.color} mb-3`}>
                  <section.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                  {section.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{section.count}+ resources</p>
                <div className="mt-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    <Crown className="w-2.5 h-2.5" /> Premium
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Syllabus Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { emoji: "🚀", title: "DSA", desc: "Designed for beginners as well as experts to prepare DSA.", stats: ["19+ Topics", "16+ Contests", "474+ Problems"], gradient: "from-cyan-500/20 to-blue-500/20", border: "border-cyan-500/30", hoverBorder: "hover:border-cyan-500/60" },
              { emoji: "📚", title: "DSA (Concept Revision)", desc: "For people looking to study concepts for similar problems.", stats: ["40+ Topics", "199+ Problems"], gradient: "from-purple-500/20 to-pink-500/20", border: "border-purple-500/30", hoverBorder: "hover:border-purple-500/60" },
              { emoji: "⚡", title: "DSA (Quick Revision)", desc: "Bump up your last moment confidence with quick revision.", stats: ["10+ Topics", "79+ Problems"], gradient: "from-yellow-500/20 to-orange-500/20", border: "border-yellow-500/30", hoverBorder: "hover:border-yellow-500/60" },
              { emoji: "💻", title: "SQL + DE Foundations", desc: "Master SQL and data engineering concepts for technical interviews.", stats: ["106+ Topics", "16+ Quiz", "87+ Problems"], gradient: "from-green-500/20 to-emerald-500/20", border: "border-green-500/30", hoverBorder: "hover:border-green-500/60" },
              { emoji: "🖥️", title: "Low Level Design (LLD)", desc: "From OOP Fundamentals to Machine Coding Interview Preparation.", stats: ["46 Topics", "8 Modules", "23 Design Patterns", "14 Real-World Projects"], gradient: "from-orange-500/20 to-red-500/20", border: "border-orange-500/30", hoverBorder: "hover:border-orange-500/60", link: "https://docs.google.com/document/d/1HLE1aNPu8zTtQO0rFFKSDA6OnQmfieCH/edit?usp=sharing&ouid=108256025207943413114&rtpof=true&sd=true" },
              { emoji: "💻", title: "OOPS", desc: "Learn object-oriented programming principles and design patterns.", stats: ["6+ Topics", "18+ Quizzes", "52+ Problems"], gradient: "from-indigo-500/20 to-purple-500/20", border: "border-indigo-500/30", hoverBorder: "hover:border-indigo-500/60" },
              { emoji: "💻", title: "Operating Systems", desc: "Master OS concepts for technical interviews.", stats: ["9+ Topics", "9+ Quiz", "63+ Chapters"], gradient: "from-rose-500/20 to-pink-500/20", border: "border-rose-500/30", hoverBorder: "hover:border-rose-500/60" },
              { emoji: "🗄️", title: "Database Management", desc: "From Fundamentals to Distributed Systems, Security, Scalability & Big Data.", stats: ["14 Modules", "94 Topics", "14 Quizzes"], gradient: "from-teal-500/20 to-cyan-500/20", border: "border-teal-500/30", hoverBorder: "hover:border-teal-500/60", link: "https://docs.google.com/document/d/12tnEAyuWBxMj8SvRyTyKkvRDTGlOzcOj/edit?usp=sharing&ouid=111683426840434005285&rtpof=true&sd=true" },
              { emoji: "🌐", title: "Computer Networks", desc: "From Network Fundamentals to Advanced Concepts, Security & SDN.", stats: ["10 Modules", "55+ Topics", "10 Quizzes"], gradient: "from-blue-500/20 to-indigo-500/20", border: "border-blue-500/30", hoverBorder: "hover:border-blue-500/60", link: "https://docs.google.com/document/d/1RDmmhriw4muhmDfuaVFlFdb0oB88afgC/edit?usp=sharing&ouid=108256025207943413114&rtpof=true&sd=true" },
              { emoji: "🧩", title: "Logical Reasoning", desc: "Improve your logical thinking and problem solving.", stats: ["13+ Topics", "840+ Problems"], gradient: "from-amber-500/20 to-yellow-500/20", border: "border-amber-500/30", hoverBorder: "hover:border-amber-500/60" },
              { emoji: "🧮", title: "Quantitative Aptitude", desc: "Master aptitude questions for placement tests.", stats: ["25+ Topics", "1500+ Problems"], gradient: "from-emerald-500/20 to-green-500/20", border: "border-emerald-500/30", hoverBorder: "hover:border-emerald-500/60" },
              { emoji: "💬", title: "Verbal Ability", desc: "Enhance your verbal and communication skills.", stats: ["8+ Topics", "480+ Problems"], gradient: "from-pink-500/20 to-rose-500/20", border: "border-pink-500/30", hoverBorder: "hover:border-pink-500/60" },
              { emoji: "📝", title: "Mock Test", desc: "Practice with comprehensive mock tests.", stats: ["3+ Topics", "60+ Quizzes", "1500+ Problems"], gradient: "from-violet-500/20 to-purple-500/20", border: "border-violet-500/30", hoverBorder: "hover:border-violet-500/60" },
            ].map((card, idx) => (
              <div
                key={idx}
                className={`group relative p-6 rounded-2xl bg-gradient-to-br ${card.gradient} border ${card.border} ${card.hoverBorder} transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden`}
              >
                {/* Animated shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
                
                <div className="relative z-10">
                  <span className="text-4xl mb-4 block">{card.emoji}</span>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {card.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {card.stats.map((stat, sIdx) => (
                      <span key={sIdx} className="px-2.5 py-1 text-xs font-semibold rounded-full bg-background/60 text-foreground border border-border">
                        {stat}
                      </span>
                    ))}
                  </div>
                  {card.link ? (
                    <a href={card.link} target="_blank" rel="noopener noreferrer" className="w-full py-2.5 rounded-xl bg-background/80 text-foreground text-sm font-semibold border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 flex items-center justify-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      View Syllabus
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <button className="w-full py-2.5 rounded-xl bg-background/80 text-foreground text-sm font-semibold border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 flex items-center justify-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      View Syllabus
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-4">
            Choose Your Plan
          </h2>
          <p className="text-muted-foreground text-center mb-12">
            One-time payment. Instant access. No hidden fees.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-br from-primary/10 to-blue-600/10 border-primary/50 scale-105 z-10"
                    : plan.highlight
                    ? "bg-card border-primary/30"
                    : "bg-card border-border hover:border-primary/50"
                }`}
              >
                {/* Discount Badge */}
                <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {plan.discount}
                </div>

                {plan.popular && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-foreground text-background text-xs font-bold">
                    Most Popular
                  </div>
                )}

                <h3 className="font-display font-bold text-2xl text-foreground mt-4 mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.subtitle}</p>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-muted-foreground line-through text-lg">
                    {plan.originalPrice}
                  </span>
                  <span className="text-4xl font-display font-bold text-foreground">
                    {plan.displayPrice}
                  </span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3 text-sm">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePurchase(plan)}
                  disabled={!!processingPlan}
                  className={`block w-full text-center py-3 rounded-full font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                    plan.popular || plan.highlight
                      ? "bg-primary text-primary-foreground hover:bg-foreground btn-neon"
                      : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground"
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
            ))}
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
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon neon-glow disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5" />
              {processingPlan ? "Processing..." : "Get Lifetime Access"}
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
