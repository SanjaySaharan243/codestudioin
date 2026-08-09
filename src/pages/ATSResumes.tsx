import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  FileText,
  ExternalLink,
  Download,
  CheckCircle,
  Star,
  Lock,
  Eye,
  Mail,
  MessageSquare,
  Copy,
  XCircle,
  ArrowRight,
  AlertTriangle,
  Users,
  Phone,
  Building2,
  ChevronDown,
  Clipboard,
  GraduationCap,
  Briefcase,
  Wrench,
  Award,
  Search,
  Zap,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { ATSResumeTeaser } from "@/components/homepage/ATSResumeTeaser";
import { toast } from "sonner";
import { ResumeFormattingRules } from "@/components/ats/ResumeFormattingRules";
import { SampleResumes } from "@/components/ats/SampleResumes";
import { FreeATSChecker } from "@/components/ats/FreeATSChecker";


// ── Existing data preserved ─────────────────────────────────────────

const resumeTemplates = [
  { title: "Classic Professional", description: "Clean, traditional format perfect for corporate roles", features: ["ATS-Optimized", "Easy to Edit", "Word & PDF"], url: "https://topmate.io/codestudio/1736341" },
  { title: "Modern Developer", description: "Tech-focused layout with skills section emphasis", features: ["GitHub Integration", "Projects Section", "Skills Matrix"], url: "https://topmate.io/codestudio/1736341" },
  { title: "FAANG Format", description: "Format used by candidates at top tech companies", features: ["Amazon Format", "Google Style", "Microsoft Ready"], url: "https://topmate.io/codestudio/1736341" },
  { title: "Fresher Template", description: "Perfect for students and recent graduates", features: ["Academic Focus", "Internship Ready", "Project Highlight"], url: "https://topmate.io/codestudio/1736341" },
];

const templateGallery = [
  { id: 1, title: "Jake's Resume (LaTeX)", style: "Minimal", format: "LaTeX", preview: "/images/jake-resume-preview.png", downloadUrl: "/files/jake-resume.tex", description: "Popular single-column LaTeX template used by thousands", color: "blue" },
  { id: 2, title: "Software Engineer CV", style: "Modern", format: "LaTeX", preview: "/images/sourabh-resume-preview.png", downloadUrl: "/files/sourabh-bajaj-resume.tex", description: "Clean single-column format for SDE roles", color: "green" },
  { id: 3, title: "Harvard Resume Guide", style: "Professional", format: "PDF/DOCX", preview: "https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?w=300&h=400&fit=crop", downloadUrl: "https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/", description: "Official Harvard career services resume guidance & samples", color: "red" },
  { id: 4, title: "Awesome CV", style: "Colorful", format: "LaTeX", preview: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=300&h=400&fit=crop", downloadUrl: "https://github.com/posquit0/Awesome-CV", description: "Eye-catching design with color accents", color: "cyan" },
  { id: 5, title: "Google Docs Templates", style: "Minimal", format: "DOCX", preview: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=400&fit=crop", downloadUrl: "https://docs.google.com/templates", description: "Google's native template gallery — easy to customize", color: "yellow" },
  { id: 6, title: "ModernCV", style: "Elegant", format: "LaTeX", preview: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop", downloadUrl: "https://www.overleaf.com/latex/templates/moderncv-cv-and-cover-letter/sttkgjcysttn", description: "Classic elegant design with photo support", color: "indigo" },
  { id: 7, title: "AltaCV", style: "Creative", format: "LaTeX", preview: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=400&fit=crop", downloadUrl: "https://github.com/liantze/AltaCV", description: "Infographic-style resume with skill bars", color: "pink" },
  { id: 8, title: "Europass CV", style: "Standard", format: "DOCX/PDF", preview: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=300&h=400&fit=crop", downloadUrl: "https://europa.eu/europass/en/create-europass-cv", description: "EU standard format for international jobs", color: "blue" },
  { id: 9, title: "Overleaf CV Gallery", style: "Technical", format: "LaTeX", preview: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=400&fit=crop", downloadUrl: "https://www.overleaf.com/latex/templates/tagged/cv", description: "Overleaf's official CV template collection, incl. data/ML formats", color: "green" },
  { id: 10, title: "Canva Resume Templates", style: "Modern", format: "PNG/PDF", preview: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=400&fit=crop", downloadUrl: "https://www.canva.com/resumes/templates/", description: "Drag-and-drop builder with modern designs (free tier)", color: "purple" },
  { id: 11, title: "GitHub Resume", style: "Developer", format: "Markdown", preview: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=300&h=400&fit=crop", downloadUrl: "https://github.com/resume/resume.github.com", description: "Auto-generated from your GitHub profile", color: "gray" },
  { id: 12, title: "Novoresume", style: "Premium", format: "PDF/DOCX", preview: "https://images.unsplash.com/photo-1586281380614-bf7844cb9c5c?w=300&h=400&fit=crop", downloadUrl: "https://novoresume.com/resume-templates", description: "ATS-friendly with content suggestions (free tier)", color: "orange" },
  { id: 13, title: "Resume.io", style: "Professional", format: "PDF", preview: "https://images.unsplash.com/photo-1557425955-df376b5903c8?w=300&h=400&fit=crop", downloadUrl: "https://resume.io/resume-templates", description: "Guided resume builder with formatting presets", color: "teal" },
  { id: 14, title: "FlowCV", style: "Modern", format: "PDF/DOCX", preview: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=400&fit=crop", downloadUrl: "https://flowcv.com/resume-templates", description: "Free single-column builder with unlimited PDF downloads", color: "rose" },
  { id: 15, title: "Jake's Resume on Overleaf", style: "Minimal", format: "LaTeX", preview: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&h=400&fit=crop", downloadUrl: "https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs", description: "Edit Jake's template directly in Overleaf, no local LaTeX setup", color: "blue" },
  { id: 16, title: "Deedy Resume (Two-Column)", style: "Technical / Compact", format: "LaTeX", preview: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=300&h=400&fit=crop", downloadUrl: "https://www.overleaf.com/latex/templates/deedy-cv/bjryvfsjdyxz", altUrl: "https://github.com/deedydas/Deedy-Resume", description: "Popular two-column CS resume template — dense, high-signal layout used widely by software engineering candidates", bestFor: "Best for: direct application / referrals, NOT for ATS-heavy portals", warning: true, color: "amber" },
];


const emailTemplates = [
  { id: 1, type: "follow-up", title: "Cold Email the Founders (After Applying)", subtitle: "Full Email Template", subject: "Following up on [Position] application - [Your Name]", body: `Hi [Founder's Name],\n\nI hope this email finds you well. I recently applied for the [Position Title] role at [Company Name] and wanted to reach out directly to share my enthusiasm for what you're building.\n\n[Company Name]'s approach to [specific company focus/mission] really resonates with me, particularly [mention something specific about their product, recent news, or company values]. Having worked in [relevant experience/industry], I've seen firsthand how [relevant challenge they're solving].\n\nI'd love the opportunity to contribute to [Company Name]'s growth. My background in [2-3 key relevant skills/experiences] has prepared me to [specific value you can add]. I'm particularly excited about the possibility of [mention specific aspect of the role or company that excites you].\n\nWould you be open to a brief conversation about how I might contribute to your team? I'm happy to work around your schedule.\n\nBest regards,\n[Your Name]\n[Your Phone Number]\n[LinkedIn Profile]` },
  { id: 2, type: "follow-up-short", title: "Shorter DM Version (Under 120 Words)", subtitle: "After Applying - Quick Follow-up", subject: "Following up on [Position] application - [Your Name]", body: `Hi [Founder's Name],\n\nJust applied for the [Position Title] role and wanted to reach out directly. Really impressed by [Company Name]'s work on [specific product/mission].\n\nMy background in [2 key skills] aligns well with your goals, especially [specific relevant experience]. Would love to discuss how I can contribute to your team's growth.\n\nOpen to a brief call at your convenience?\n\nBest,\n[Your Name]\n[Phone] | [LinkedIn]` },
  { id: 3, type: "outreach", title: "Direct Founder Outreach (No Prior Application)", subtitle: "Full Email Template", subject: "Exploring opportunities at [Company Name] - [Your Name]", body: `Hi [Founder's Name],\n\nI hope you're doing well. I've been following [Company Name] and am genuinely impressed by [specific recent achievement, product launch, or company milestone].\n\nAs someone with experience in [your relevant field/expertise], I'm drawn to how you're [mention specific aspect of their mission or approach]. Your recent [mention something specific - funding round, product update, interview, etc.] particularly caught my attention.\n\nI'd love to explore if there might be ways for someone with my background in [2-3 key skills/areas] to contribute to [Company Name]'s journey. I'm not reaching out about a specific role, but rather to understand if my experience in [relevant area] could be valuable as you continue scaling.\n\nWould you be open to a brief 15-minute conversation? I'm happy to share more about my background and learn about your current priorities.\n\nBest regards,\n[Your Name]\n[Your Phone Number]\n[LinkedIn Profile]` },
  { id: 4, type: "outreach-short", title: "Shorter DM Version (Under 120 Words)", subtitle: "Direct Outreach - No Prior Application", subject: "Exploring opportunities at [Company Name] - [Your Name]", body: `Hi [Founder's Name],\n\nBeen following [Company Name] and really impressed by [specific achievement/product]. Your approach to [mention specific aspect] caught my attention.\n\nWith my background in [2 key areas], I'd love to explore how I might contribute to your journey. Not pitching for a specific role, just curious if my experience in [relevant area] could be valuable.\n\nOpen to a brief chat?\n\nBest,\n[Your Name]\n[Phone] | [LinkedIn]` },
];

const tips = [
  "Keep your resume to 1 page for freshers",
  "Use action verbs like 'Developed', 'Implemented', 'Designed'",
  "Quantify achievements with numbers and percentages",
  "Include relevant keywords from the job description",
  "Use a clean, readable font like Arial or Calibri",
  "Add links to GitHub, LinkedIn, and portfolio",
];

const formatColors: Record<string, string> = {
  LaTeX: "bg-blue-500/20 text-blue-400",
  DOCX: "bg-green-500/20 text-green-400",
  "PDF/DOCX": "bg-purple-500/20 text-purple-400",
  PDF: "bg-red-500/20 text-red-400",
  Markdown: "bg-gray-500/20 text-gray-400",
  "PNG/PDF": "bg-cyan-500/20 text-cyan-400",
  "DOCX/PDF": "bg-purple-500/20 text-purple-400",
};

// ── New ATS-specific data ───────────────────────────────────────────

const atsTemplateCards = [
  { name: "Classic ATS Pro", bestFor: "Freshers & 2025 grads", score: 98, downloads: "3,100+", category: "Fresher" },
  { name: "Minimal Tech", bestFor: "SDE roles", score: 97, downloads: "2,400+", category: "SDE-1" },
  { name: "FAANG Ready", bestFor: "FAANG applications", score: 99, downloads: "1,800+", category: "SDE-1" },
  { name: "Data Analyst Kit", bestFor: "Data/Analyst roles", score: 96, downloads: "1,200+", category: "Data Analyst" },
  { name: "Internship Starter", bestFor: "2nd/3rd year students", score: 97, downloads: "4,200+", category: "Internship" },
  { name: "Full Stack Dev", bestFor: "Web Dev roles", score: 95, downloads: "980+", category: "SDE-1" },
];

const atsFilterTabs = ["All", "Fresher", "Internship", "SDE-1", "Data Analyst"];

const resumeGuide = [
  {
    icon: Clipboard, title: "Header & Contact", color: "text-blue-400", bgColor: "bg-blue-500/10",
    dos: ["name@gmail.com", "LinkedIn + GitHub URLs", "City & State only"],
    donts: ["coolguy123@yahoo.com", "Full home address", "Photo or date of birth"],
  },
  {
    icon: GraduationCap, title: "Education", color: "text-green-400", bgColor: "bg-green-500/10",
    dos: ["Reverse chronological order", "CGPA if 7.5+", "Relevant coursework for freshers"],
    donts: ["High school if in final year", "Low CGPA (skip it)", "Unrelated certifications"],
  },
  {
    icon: Briefcase, title: "Experience / Internships", color: "text-purple-400", bgColor: "bg-purple-500/10",
    dos: ["STAR format: Situation→Result", "Numbers: 'Improved API speed by 40%'", "Action verbs: Built, Optimized, Led"],
    donts: ["Vague duties: 'Worked on project'", "Listing every task", "Including irrelevant jobs"],
  },
  {
    icon: FileText, title: "Projects", color: "text-orange-400", bgColor: "bg-orange-500/10",
    dos: ["2–3 strong projects minimum", "Tech stack in brackets: [React, Node.js]", "GitHub link for each project"],
    donts: ["Tutorial copy-paste projects", "No description or impact", "Too many small projects"],
  },
  {
    icon: Wrench, title: "Skills", color: "text-cyan-400", bgColor: "bg-cyan-500/10",
    dos: ["Group: Languages | Frameworks | Tools", "Only interview-ready skills", "Match job description keywords"],
    donts: ["MS Word as a skill", "Skills you can't explain", "Rating bars (1-5 stars)"],
  },
  {
    icon: Award, title: "Achievements & Certs", color: "text-amber-400", bgColor: "bg-amber-500/10",
    dos: ["Leetcode rating / CP rank", "Relevant certs (AWS, Google)", "Hackathon wins"],
    donts: ["Participation certificates", "Unverifiable claims", "Too many irrelevant awards"],
  },
];

const keywordCategories = [
  { title: "Programming Languages", icon: FileText, color: "bg-blue-500/10 text-blue-400", keywords: ["Python", "Java", "C++", "JavaScript", "TypeScript", "Go", "Kotlin", "Swift"] },
  { title: "Frameworks & Tools", icon: Wrench, color: "bg-green-500/10 text-green-400", keywords: ["React", "Node.js", "Spring Boot", "Django", "FastAPI", "Docker", "Kubernetes", "Git", "AWS", "GCP"] },
  { title: "Data & ML", icon: Search, color: "bg-purple-500/10 text-purple-400", keywords: ["SQL", "Pandas", "NumPy", "TensorFlow", "PyTorch", "Machine Learning", "Data Analysis", "Power BI"] },
  { title: "CS Concepts", icon: Zap, color: "bg-orange-500/10 text-orange-400", keywords: ["Data Structures", "Algorithms", "OOP", "System Design", "REST API", "Microservices", "CI/CD", "Agile"] },
  { title: "Soft Skills / Process", icon: Users, color: "bg-rose-500/10 text-rose-400", keywords: ["Agile", "Scrum", "Cross-functional Collaboration", "Code Review", "Technical Documentation", "Mentoring"] },
  { title: "Cloud & DevOps", icon: Shield, color: "bg-cyan-500/10 text-cyan-400", keywords: ["AWS", "GCP", "Azure", "CI/CD", "Terraform", "Jenkins", "Linux", "Bash Scripting", "Monitoring/Observability"] },
];


const testimonials = [
  { name: "Riya Mehta", college: "IIT Indore", quote: "Changed to ATS template, got 3 interview calls in 1 week. Previously 0 responses in 2 months." },
  { name: "Karan Tiwari", college: "NIT Bhopal", quote: "My resume was failing ATS because of columns. Fixed it, got Infosys and Wipro both." },
  { name: "Sneha Das", college: "Amity University", quote: "The keyword checklist was a game changer. TCS NQT cleared in first attempt." },
];

// ── Component ───────────────────────────────────────────────────────

const ATSResumes = () => {
  const [activeTab, setActiveTab] = useState<"resumes" | "emails">("resumes");
  const [atsFilter, setAtsFilter] = useState("All");
  const [openGuide, setOpenGuide] = useState<number | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const filteredAtsTemplates = atsFilter === "All" ? atsTemplateCards : atsTemplateCards.filter(t => t.category === atsFilter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── HERO ─────────────────────────────────── */}
      <section className="pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-background dark:from-[#0a0e27] dark:via-[#0f172a] dark:to-[#1e1b4b]" />
        <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[150px] animate-pulse-glow" />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-foreground">
                Get Your Resume Past the ATS Bot —{" "}
                <span className="gradient-text-neon">Into Human Hands</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                70% of resumes are rejected before a human sees them. Our ATS-optimized templates and guides fix that.
              </p>

              {/* Stat badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  { icon: AlertTriangle, label: "75% of resumes fail ATS screening", colorClass: "text-red-400" },
                  { icon: Shield, label: "Our templates pass 95%+ ATS systems", colorClass: "text-green-400" },
                  { icon: Building2, label: "Used by students at Amazon, Google, Flipkart", colorClass: "text-primary" },
                ].map((s) => (
                  <div key={s.label} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium text-foreground">
                    <s.icon className={`w-4 h-4 ${s.colorClass}`} />
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="https://topmate.io/codestudio/1736341" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors btn-neon">
                  <Download className="w-5 h-5" /> Download Free Template
                </a>
                <a href="#ats-tips" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-border text-foreground font-medium hover:border-primary/50 transition-colors">
                  Learn ATS Tips
                </a>
              </div>
            </div>

            {/* Before / After comparison */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border-2 border-red-500/30 bg-red-500/5">
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="w-5 h-5 text-red-400" />
                  <span className="font-bold text-red-400 text-sm">Normal Resume</span>
                </div>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="flex items-start gap-1.5"><XCircle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" /> Uses tables & columns</li>
                  <li className="flex items-start gap-1.5"><XCircle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" /> Missing job keywords</li>
                  <li className="flex items-start gap-1.5"><XCircle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" /> Fancy fonts & graphics</li>
                </ul>
                <div className="mt-3 text-center text-xs font-bold text-red-400">Fails ATS</div>
              </div>
              <div className="p-5 rounded-2xl border-2 border-green-500/30 bg-green-500/5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="font-bold text-green-400 text-sm">ATS Resume</span>
                </div>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="flex items-start gap-1.5"><CheckCircle className="w-3 h-3 text-green-400 mt-0.5 shrink-0" /> Clean single-column</li>
                  <li className="flex items-start gap-1.5"><CheckCircle className="w-3 h-3 text-green-400 mt-0.5 shrink-0" /> Keyword-optimized</li>
                  <li className="flex items-start gap-1.5"><CheckCircle className="w-3 h-3 text-green-400 mt-0.5 shrink-0" /> Standard formatting</li>
                </ul>
                <div className="mt-3 text-center text-xs font-bold text-green-400">Gets Interviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS ATS? ─────────────────────────── */}
      <section id="ats-tips" className="py-16 border-b border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Flowchart */}
            <div className="flex flex-col items-center gap-3">
              {[
                { label: "You Apply", color: "bg-blue-500/10 border-blue-500/30 text-blue-400" },
                { label: "ATS Bot Scans", color: "bg-purple-500/10 border-purple-500/30 text-purple-400" },
                { label: "Score Given", color: "bg-amber-500/10 border-amber-500/30 text-amber-400" },
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className={`px-6 py-3 rounded-xl border ${step.color} font-bold text-sm`}>{step.label}</div>
                  {i < 2 && <ArrowRight className="w-5 h-5 text-muted-foreground rotate-90 my-1" />}
                </div>
              ))}
              <ArrowRight className="w-5 h-5 text-muted-foreground rotate-90 my-1" />
              <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                <div className="px-4 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-center text-sm font-bold">
                  <XCircle className="w-4 h-4 mx-auto mb-1" /> Rejected
                </div>
                <div className="px-4 py-3 rounded-xl border border-green-500/30 bg-green-500/10 text-green-400 text-center text-sm font-bold">
                  <CheckCircle className="w-4 h-4 mx-auto mb-1" /> Human Review
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                Your Resume Meets a Robot First
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Applicant Tracking Systems (ATS) scan your resume for keywords, formatting, and structure before any human sees it. Companies like Amazon, TCS, Infosys, and Wipro all use ATS. A poorly formatted resume — even with great experience — gets auto-rejected.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Using tables or columns",
                  "Saving as .doc instead of .pdf",
                  "Missing job-specific keywords",
                  "Using graphics, icons, or photos",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-3 rounded-xl border border-red-500/20 bg-red-500/5">
                    <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TAB NAVIGATION ───────────────────────── */}
      <section className="py-4 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveTab("resumes")} className={`px-6 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${activeTab === "resumes" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
              <FileText className="w-4 h-4" /> Resume Templates
            </button>
            <button onClick={() => setActiveTab("emails")} className={`px-6 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${activeTab === "emails" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
              <Mail className="w-4 h-4" /> Cold Email & DM Templates
            </button>
          </div>
        </div>
      </section>

      {activeTab === "resumes" && (
        <>
          {/* ── ATS TEMPLATE CARDS ─────────────────── */}
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">ATS-Optimized Resume Templates</h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {atsFilterTabs.map((t) => (
                  <button key={t} onClick={() => setAtsFilter(t)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${atsFilter === t ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
                    {t}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAtsTemplates.map((t) => (
                  <div key={t.name} className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all">
                    {/* Placeholder thumbnail */}
                    <div className="aspect-[3/4] rounded-xl bg-secondary/50 border border-border mb-4 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                      <FileText className="w-10 h-10" />
                      <span className="text-xs">Preview</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground mb-1">{t.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">Best for: {t.bestFor}</p>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 font-medium">
                        <CheckCircle className="w-3 h-3" /> ATS Score: {t.score}%
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <Users className="w-3 h-3" /> {t.downloads} downloads
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <button className="flex-1 px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">Preview</button>
                      <a href="https://topmate.io/codestudio/1736341" target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2.5 rounded-xl bg-green-500/10 text-green-400 text-sm font-bold text-center hover:bg-green-500/20 transition-colors">
                        Download Free
                      </a>
                    </div>
                  </div>
                ))}
                {/* Premium locked card */}
                <div className="p-6 rounded-2xl bg-card border border-amber-500/30 hover:border-primary/50 transition-all flex flex-col items-center justify-center text-center">
                  <Lock className="w-12 h-12 text-amber-400 mb-4" />
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">Premium Bundle</h3>
                  <p className="text-sm text-muted-foreground mb-4">All 14 Templates + AI Review + Checklist</p>
                  <a href="https://superprofile.bio/vp/68de5f1be1910c0013a6e6b2" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors">
                    Unlock Premium
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ── SECTION-BY-SECTION GUIDE ────────────── */}
          <section className="py-16 bg-secondary/20 border-t border-border">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground text-center mb-10">
                How to Write Each Section of Your Resume
              </h2>
              <div className="space-y-4">
                {resumeGuide.map((section, i) => {
                  const Icon = section.icon;
                  return (
                    <div key={i} className="border border-border rounded-xl overflow-hidden bg-card">
                      <button onClick={() => setOpenGuide(openGuide === i ? null : i)} className="w-full flex items-center gap-3 p-5 text-left">
                        <div className={`w-10 h-10 rounded-lg ${section.bgColor} flex items-center justify-center shrink-0`}>
                          <Icon className={`w-5 h-5 ${section.color}`} />
                        </div>
                        <span className="font-bold text-foreground flex-1">{section.title}</span>
                        <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${openGuide === i ? "rotate-180" : ""}`} />
                      </button>
                      {openGuide === i && (
                        <div className="px-5 pb-5">
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-bold text-green-400 mb-2 flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Do</h4>
                              <ul className="space-y-1.5">
                                {section.dos.map((d) => (
                                  <li key={d} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {d}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-red-400 mb-2 flex items-center gap-1"><XCircle className="w-4 h-4" /> Don't</h4>
                              <ul className="space-y-1.5">
                                {section.donts.map((d) => (
                                  <li key={d} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <XCircle className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" /> {d}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ── ATS KEYWORDS CHEATSHEET ────────────── */}
          <section className="py-16 border-t border-border">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground text-center mb-10">
                Use These Keywords to Pass ATS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {keywordCategories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <div key={cat.title} className="p-5 rounded-2xl bg-card border border-border">
                      <div className="flex items-center gap-2 mb-4">
                        <Icon className={`w-5 h-5 ${cat.color.split(" ")[1]}`} />
                        <h3 className="font-bold text-foreground text-sm">{cat.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {cat.keywords.map((kw) => (
                          <span key={kw} className={`px-2.5 py-1 text-xs rounded-full font-medium ${cat.color}`}>{kw}</span>
                        ))}
                      </div>
                      <button
                        onClick={() => copyToClipboard(cat.keywords.join(", "))}
                        className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy All Keywords
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {[
                  { t: "Mirror exact JD phrases", d: 'If the JD says "REST APIs", write "REST APIs" — not "RESTful services" or "API development". ATS matches exact strings, not synonyms.' },
                  { t: "Spell out abbreviations once", d: 'On first mention write "Machine Learning (ML)" — then "ML" is fine. You match both acronym and full-term searches.' },
                  { t: "Aim for natural density", d: "Each core skill should appear 2–3 times across the whole document: once in Skills, once in a Project/Experience bullet, maybe once in the objective. Repeating it five times reads as spam to a human reviewer." },
                  { t: "No special characters", d: "Avoid emoji and fancy dividers (★, ➤, ✦) in section headers and bullets — stick to plain text and standard bullets." },
                ].map((k) => (
                  <div key={k.t} className="p-5 rounded-2xl border border-border bg-card">
                    <p className="font-bold text-foreground text-sm flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-amber-500 shrink-0" /> {k.t}
                    </p>
                    <p className="text-sm text-muted-foreground">{k.d}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <a href="#formatting-rules" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                  See all Resume Formatting Rules <ArrowRight className="w-4 h-4" />
                </a>
              </div>


              <div className="mt-8 p-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 text-center">
                <Lock className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Get role-specific keyword packs for Amazon, Google, TCS & 20+ more companies with{" "}
                  <a href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">
                    Premium
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* ── RESUME FORMATTING RULES ─────────────── */}
          <ResumeFormattingRules />

          {/* ── FREE ATS CHECKER ────────────────────── */}
          <FreeATSChecker />

          {/* ── SAMPLE RESUMES ──────────────────────── */}
          <SampleResumes />

          {/* ── Existing Template Gallery ────────────── */}

          <section className="py-12 bg-secondary/20">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Eye className="w-6 h-6 text-cyan-500" />
                  <h2 className="text-2xl font-display font-bold text-foreground">Template Gallery</h2>
                  <span className="px-2 py-1 text-xs rounded-full bg-cyan-500/20 text-cyan-500 font-medium">{templateGallery.length} Templates</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {templateGallery.map((template) => (
                  <a key={template.id} href={template.downloadUrl} target="_blank" rel="noopener noreferrer" className="group rounded-2xl bg-card border border-border hover:border-primary/50 transition-all overflow-hidden card-hover">
                    <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                      <img src={template.preview} alt={template.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                      <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${formatColors[template.format] || "bg-secondary text-muted-foreground"}`}>{template.format}</div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/50">
                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                          <Download className="w-6 h-6 text-primary-foreground" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-bold text-sm text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-2">{template.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-3">{template.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{template.style}</span>
                      </div>
                      {"bestFor" in template && template.bestFor && (
                        <p className="mt-2 text-[11px] leading-snug px-2 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-medium flex items-start gap-1.5">
                          <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
                          <span>{template.bestFor}</span>
                        </p>
                      )}
                      {"altUrl" in template && template.altUrl && (
                        <span className="mt-2 block text-[11px] text-muted-foreground">Raw source also on GitHub</span>
                      )}
                    </div>

                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* ── Tips ───────────────────────────────── */}
          <section className="py-16 bg-secondary/30 border-t border-border">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground text-center mb-8">Resume Tips That Actually Work</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tips.map((tip, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-muted-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── Premium Templates ─────────────────── */}
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center gap-3 mb-8">
                <Star className="w-6 h-6 text-yellow-500" />
                <h2 className="text-2xl font-display font-bold text-foreground">Premium Resume Bundles</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resumeTemplates.map((template, idx) => (
                  <a key={idx} href={template.url} target="_blank" rel="noopener noreferrer" className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center"><FileText className="w-6 h-6 text-orange-400" /></div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">{template.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {template.features.map((f, i) => (
                        <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">{f}</span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {activeTab === "emails" && (
        <>
          <section className="py-12">
            <div className="max-w-4xl mx-auto px-4 space-y-8">
              {emailTemplates.map((template) => (
                <div key={template.id} className="p-6 rounded-2xl bg-card border border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <MessageSquare className="w-5 h-5 text-primary" />
                        <h3 className="font-display font-bold text-lg text-foreground">{template.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{template.subtitle}</p>
                    </div>
                    <button onClick={() => copyToClipboard(template.body)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors">
                      <Copy className="w-4 h-4" /> Copy
                    </button>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary/50 border border-border mb-3">
                    <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Subject:</span> {template.subject}</p>
                  </div>
                  <pre className="p-4 rounded-xl bg-secondary/30 text-sm text-muted-foreground whitespace-pre-wrap font-sans leading-relaxed">{template.body}</pre>
                </div>
              ))}
            </div>
          </section>
          <section className="py-12 bg-secondary/20">
            <div className="max-w-4xl mx-auto px-4">
              <div className="p-8 rounded-2xl bg-card border border-border">
                <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Tips for Cold Emails & DMs</h2>
                <ul className="space-y-3">
                  {["Research the company and mention something specific about their work or mission", "Keep the email concise — under 200 words for emails, under 120 for DMs", "Always personalize — never send mass copy-paste emails", "Include your LinkedIn profile for credibility", "Send emails on Tuesday-Thursday mornings for best open rates"].map((tip, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── ATS Resume Teaser ────────────────────── */}
      <ATSResumeTeaser />

      {/* ── SOCIAL PROOF + TESTIMONIALS ───────────── */}
      <section className="py-16 border-t border-border">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground text-center mb-10">
            Students Who Fixed Their Resume Got Callbacks
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {testimonials.map((t) => (
              <div key={t.name} className="p-6 rounded-2xl bg-card border border-border">
                <p className="text-muted-foreground text-sm italic mb-4">"{t.quote}"</p>
                <p className="font-bold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.college}</p>
              </div>
            ))}
          </div>

          {/* Metrics */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground mb-10">
            <span className="flex items-center gap-1.5"><FileText className="w-4 h-4 text-primary" /> 18,000+ resumes improved</span>
            <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-primary" /> 73% saw callback increase</span>
            <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4 text-primary" /> Students hired at 50+ companies</span>
          </div>

          {/* Final CTA */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30 text-center">
            <h3 className="text-xl font-display font-bold text-foreground mb-2">Get Your Resume Reviewed by AI</h3>
            <p className="text-muted-foreground mb-6">Upload your resume and get an instant ATS score, missing keywords, and improvement suggestions.</p>
            <a href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon">
              Try AI Resume Review <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Premium CTA ──────────────────────────── */}
      <section className="py-16 bg-gradient-to-br from-orange-500/10 to-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">Get Premium Resume Bundle</h2>
          <p className="text-muted-foreground mb-6">10+ editable templates in Word, LaTeX & Google Docs + Cover Letter templates</p>
          <a href="https://superprofile.bio/vp/68de5f1be1910c0013a6e6b2" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon">
            Get Resume Bundle - ₹99
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ATSResumes;
