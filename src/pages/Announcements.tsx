import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MessageCircle, Send, CheckCircle2, Sparkles, Rocket, Quote } from "lucide-react";

const PAGE_TITLE = "Engineer Placement Preparation Community — ₹299 Lifetime | CodeStudio";
const PAGE_DESC = "Everything a B.Tech / MCA student needs for placements — DSA sheets, core CS notes, interview kits, resume templates, hiring alerts and a private WhatsApp community — organized in one place. Lifetime access for ₹299.";
const PAGE_URL = "https://codestudio.pro/announcements";
const PAGE_IMG = "https://codestudio.pro/codestudio-logo.png";

const WHATSAPP_URL = "https://pages.razorpay.com/codestudio01";
const TELEGRAM_URL = "https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66";

const WHAT_YOU_GET: { title: string; body: string }[] = [
  {
    title: "DSA + LeetCode coding sheets",
    body: "Curated coding sheets covering Arrays, Strings, Linked Lists, Trees, Graphs, Dynamic Programming, Greedy, Backtracking, Sliding Window, Binary Search and company-wise question lists used by top product and service-based companies.",
  },
  {
    title: "Placement resource library",
    body: "A growing collection of interview notes, cheat sheets, coding PDFs, revision guides, important links and a curated Google Drive resource library — everything organized topic-wise for quick revision.",
  },
  {
    title: "Resume-ready projects",
    body: "Projects with source code, GitHub repositories, deployment ideas and resume guidance to help you build a stronger portfolio.",
  },
  {
    title: "Interview preparation kits",
    body: "Complete preparation resources for DSA, HR, SQL, Aptitude, OOP, DBMS, Operating Systems, Computer Networks, Java, Python and System Design basics — designed for internship and placement interviews.",
  },
  {
    title: "Notes for core subjects",
    body: "Interview-focused notes for Operating Systems, DBMS, Computer Networks, OOP, SQL, Java, Python, C++ and Data Structures & Algorithms — easy to revise before interviews.",
  },
  {
    title: "Resume templates & portfolio guides",
    body: "ATS-friendly resume templates, portfolio ideas, GitHub profile tips, LinkedIn optimization and placement checklists.",
  },
  {
    title: "Hiring alerts & internship updates",
    body: "Regular, filtered, spam-free updates on internships, off-campus drives, placement drives, referral opportunities and company hiring alerts.",
  },
  {
    title: "Semester notes (all branches)",
    body: "Well-organized semester notes for engineering students from 1st year to final year.",
  },
  {
    title: "Career tips & placement strategies",
    body: "Practical strategies for cracking coding rounds, resume improvement, interview roadmaps, placement planning, productivity and long-term career guidance.",
  },
  {
    title: "Private WhatsApp community",
    body: "Exclusive access to ask doubts, get quick support, stay consistent with daily tasks, receive important updates and learn alongside other placement-focused students.",
  },
];

const WHY_STUDENTS_LOVE = [
  "Everything organized in one place",
  "Daily structured roadmap",
  "No broken links, no outdated PDFs",
  "Curated placement resources",
  "Daily updates & new resources",
  "Beginner-friendly",
  "Saves months of preparation time",
  "Lifetime access — one-time payment",
  "Trusted by hundreds of engineering students",
];

const PERFECT_FOR = [
  "B.Tech Students",
  "MCA Students",
  "Freshers",
  "Internship Aspirants",
  "Campus Placement Preparation",
  "Off-Campus Job Preparation",
  "Software Engineering Interviews",
];

const TESTIMONIALS = [
  { quote: "Cracked Infosys using the HR + Aptitude resources. Totally worth it!", author: "Rohit", role: "MCA" },
  { quote: "The coding sheets covered many questions similar to my TCS NQT round.", author: "Sneha", role: "B.Tech Final Year" },
  { quote: "The System Design and CS Core notes helped me clear my technical interview.", author: "Arjun", role: "CSE" },
  { quote: "Everything is organized in one place. I no longer waste time searching different websites.", author: "Meena", role: "ECE" },
];

export default function Announcements() {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={PAGE_IMG} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESC} />
        <meta name="twitter:image" content={PAGE_IMG} />
      </Helmet>

      <Navbar />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Latest Announcements
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
              Engineer Placement Preparation Community
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
              Your shortcut to cracking internships, placements and tech jobs — without wasting
              months on scattered YouTube videos, PDFs and Telegram channels.
            </p>
          </div>

          {/* WhatsApp Section */}
          <section className="mb-10 rounded-3xl border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold">
              NEW · Lifetime ₹299
            </div>
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                  Engineer Placement Preparation Community
                </h2>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                  Private WhatsApp Community · Lifetime access · One-time ₹299
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-4 leading-relaxed">
              Inside this community, you'll get everything an engineering student needs for
              placements, organized in one place and delivered through our private WhatsApp
              Community. Whether you're preparing for on-campus placements, off-campus hiring,
              internships or coding interviews, we've already organized the roadmap for you.
            </p>

            <h3 className="font-display font-bold text-xl text-foreground mt-8 mb-4">
              What You'll Get Instantly
            </h3>
            <ul className="grid sm:grid-cols-2 gap-4 mb-8">
              {WHAT_YOU_GET.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="font-display font-bold text-xl text-foreground mb-4">
              Why Students Love This Community
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
              {WHY_STUDENTS_LOVE.map((w) => (
                <div
                  key={w}
                  className="flex items-start gap-2 text-sm text-foreground/90"
                >
                  <span className="text-emerald-500">✔</span>
                  <span>{w}</span>
                </div>
              ))}
            </div>

            <h3 className="font-display font-bold text-xl text-foreground mb-4">Perfect For</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {PERFECT_FOR.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold"
                >
                  {p}
                </span>
              ))}
            </div>

            <h3 className="font-display font-bold text-xl text-foreground mb-4">
              Student Testimonials
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.author}
                  className="p-4 rounded-xl bg-card border border-border relative"
                >
                  <Quote className="w-4 h-4 text-emerald-500/40 absolute top-3 right-3" />
                  <p className="text-sm text-foreground italic mb-2">"{t.quote}"</p>
                  <footer className="text-xs text-muted-foreground">
                    — {t.author} ({t.role})
                  </footer>
                </blockquote>
              ))}
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/30 p-6 text-center">
              <p className="font-display font-bold text-lg sm:text-xl text-foreground mb-2">
                Stop Searching. Start Preparing.
              </p>
              <p className="text-sm text-muted-foreground mb-5">
                One Community = Everything You Need. Join now for lifetime access at just{" "}
                <strong className="text-emerald-500">₹299</strong>.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-500/30 transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                Join Community — ₹299 Lifetime
              </a>
            </div>
          </section>

          {/* Telegram Section */}
          <section className="rounded-3xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-sky-500/5 to-transparent p-6 sm:p-10">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-sky-500 flex items-center justify-center flex-shrink-0">
                <Send className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                  Premium Telegram Community for Tech Placements
                </h2>
                <p className="text-sm text-sky-600 dark:text-sky-400 font-semibold mt-1">
                  Advanced LeetCode, Hiring Alerts & Interview Kits
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              This community is designed for students who want higher-level problem sets,
              FAANG-style questions, and real-time guidance. You'll receive advanced LeetCode
              patterns, hiring alerts, interview kits, resume templates and GitHub project ideas
              tailored to software engineering roles.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 mb-8">
              {[
                "LeetCode-style FAANG problem sets",
                "Internship and job hiring alerts",
                "Interview kits for DSA, DBMS, OS, CN",
                "ATS-friendly resume templates & project repositories",
                "Real-time doubt solving and community guidance",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-sky-500 flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold shadow-lg shadow-sky-500/30 transition-all hover:scale-105"
            >
              <Send className="w-5 h-5" />
              Join Premium Telegram Community
            </a>
          </section>

          <div className="mt-14 text-center">
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Rocket className="w-4 h-4 text-primary" />
              Built for B.Tech CSE students aiming for internships & placements.
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
