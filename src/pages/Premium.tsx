import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FreeVsPremium } from "@/components/homepage/FreeVsPremium";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { 
  Crown, 
  Code, 
  BookOpen, 
  Briefcase, 
  FileText, 
  Users, 
  MessageSquare, 
  FileCheck, 
  Bell, 
  Send,
  Lock,
  Loader2,
  ExternalLink,
  Play,
  Download,
  Star
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PremiumSection {
  title: string;
  description: string;
  icon: React.ElementType;
  items: { name: string; tag?: string; link?: string }[];
  color: string;
  count: number;
}

const premiumSections: PremiumSection[] = [
  {
    title: "DSA + LeetCode Premium Sheets",
    description: "Curated problem lists from top sheets and company-wise questions",
    icon: Code,
    color: "text-cyan-400",
    count: 500,
    items: [
      { name: "Striver's SDE Sheet", tag: "191 Problems" },
      { name: "NeetCode 150", tag: "150 Problems" },
      { name: "Blind 75", tag: "75 Problems" },
      { name: "Company-wise Questions", tag: "Google, Amazon, Meta" },
      { name: "Topic-wise Practice", tag: "Arrays, Trees, DP" },
    ],
  },
  {
    title: "Paid Courses (Free Access)",
    description: "Premium courses from top educators - completely free for members",
    icon: Play,
    color: "text-purple-400",
    count: 25,
    items: [
      { name: "Complete DSA Course", tag: "40+ Hours" },
      { name: "System Design Masterclass", tag: "HLD + LLD" },
      { name: "Web Development Bootcamp", tag: "MERN Stack" },
      { name: "Java Complete Course", tag: "Core + Advanced" },
      { name: "Python for Interviews", tag: "With Projects" },
    ],
  },
  {
    title: "Projects with Code + GitHub",
    description: "Production-ready projects with complete source code and documentation",
    icon: Briefcase,
    color: "text-green-400",
    count: 50,
    items: [
      { name: "E-commerce Platform", tag: "Full Stack" },
      { name: "Chat Application", tag: "Real-time" },
      { name: "Job Portal", tag: "MERN" },
      { name: "Social Media Clone", tag: "React + Firebase" },
      { name: "Portfolio Templates", tag: "5+ Designs" },
    ],
  },
  {
    title: "OS, DBMS, CN, OOP Notes",
    description: "Comprehensive notes for core CS subjects - interview ready",
    icon: BookOpen,
    color: "text-yellow-400",
    count: 200,
    items: [
      { name: "Operating Systems", tag: "Complete Notes" },
      { name: "Database Management", tag: "SQL + NoSQL" },
      { name: "Computer Networks", tag: "Protocols & Layers" },
      { name: "Object-Oriented Programming", tag: "With Examples" },
      { name: "One-shot Revision PDFs", tag: "Quick Prep" },
    ],
  },
  {
    title: "LLD & HLD Resources",
    description: "Low-Level and High-Level Design patterns with real examples",
    icon: FileText,
    color: "text-orange-400",
    count: 40,
    items: [
      { name: "Design Patterns", tag: "23 Patterns" },
      { name: "LLD Case Studies", tag: "Parking Lot, ATM" },
      { name: "HLD System Designs", tag: "Netflix, Uber" },
      { name: "UML Diagrams", tag: "Templates" },
      { name: "Interview Questions", tag: "Top 50" },
    ],
  },
  {
    title: "Aptitude & Interview Prep",
    description: "Quantitative aptitude, logical reasoning, and verbal ability",
    icon: Star,
    color: "text-pink-400",
    count: 300,
    items: [
      { name: "Quantitative Aptitude", tag: "1000+ MCQs" },
      { name: "Logical Reasoning", tag: "Pattern Practice" },
      { name: "Verbal Ability", tag: "Grammar & RC" },
      { name: "Company-specific Tests", tag: "TCS, Infosys" },
      { name: "Mock Tests", tag: "Timed Practice" },
    ],
  },
  {
    title: "HR & Behavioural Questions",
    description: "Most asked HR questions with winning answers",
    icon: MessageSquare,
    color: "text-blue-400",
    count: 100,
    items: [
      { name: "Tell Me About Yourself", tag: "Framework" },
      { name: "Strengths & Weaknesses", tag: "Examples" },
      { name: "Why This Company?", tag: "Research Tips" },
      { name: "Situational Questions", tag: "STAR Method" },
      { name: "Salary Negotiation", tag: "Scripts" },
    ],
  },
  {
    title: "Resume Templates",
    description: "ATS-friendly templates that get shortlisted",
    icon: FileCheck,
    color: "text-emerald-400",
    count: 15,
    items: [
      { name: "Fresher Resume", tag: "No Experience" },
      { name: "Experienced Resume", tag: "2-5 Years" },
      { name: "MAANG Format", tag: "Proven" },
      { name: "Creative Designs", tag: "For Startups" },
      { name: "Cover Letter Templates", tag: "Bonus" },
    ],
  },
  {
    title: "Hiring Alerts",
    description: "Never miss a job opening - instant notifications",
    icon: Bell,
    color: "text-red-400",
    count: 50,
    items: [
      { name: "Fresher Openings", tag: "Daily Updates" },
      { name: "Off-Campus Drives", tag: "All Companies" },
      { name: "Internship Alerts", tag: "Paid + Stipend" },
      { name: "Walk-in Drives", tag: "Location-wise" },
      { name: "Referral Opportunities", tag: "Direct" },
    ],
  },
  {
    title: "Private Telegram Access",
    description: "Join our exclusive community for updates and discussions",
    icon: Send,
    color: "text-sky-400",
    count: 1,
    items: [
      { name: "Premium Telegram Group", tag: "700+ Members" },
      { name: "Daily Job Updates", tag: "Curated" },
      { name: "Doubt Resolution", tag: "Quick Help" },
      { name: "Interview Experiences", tag: "Real Stories" },
      { name: "Resource Drops", tag: "Exclusive" },
    ],
  },
];

export default function Premium() {
  const { user, loading, isPremium } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (!isPremium) {
    return <Navigate to="/premium-vault" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full animate-pulse-glow" />
        
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-yellow-400 text-sm font-medium mb-6">
            <Crown className="w-4 h-4" />
            Premium Member Access
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Welcome to the{" "}
            <span className="gradient-text">Premium Vault</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            You now have access to everything we've built. Explore all resources below.
          </p>
        </div>
      </section>

      <FreeVsPremium />

      {/* Premium Content Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {premiumSections.map((section, idx) => (
              <Card 
                key={idx} 
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl bg-secondary ${section.color}`}>
                      <section.icon className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {section.count}+ items
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-foreground mt-4 group-hover:text-primary transition-colors">
                    {section.title}
                  </CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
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
                    className="w-full mt-4 bg-secondary hover:bg-primary hover:text-primary-foreground transition-all"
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
            onClick={() => window.open("https://t.me/+PD1Pqc1BTVUwZTM9", "_blank")}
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
