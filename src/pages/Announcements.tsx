import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Send, CheckCircle2, Sparkles, Rocket, Gift, ExternalLink, Instagram } from "lucide-react";
import { SpecSeo } from "@/components/Seo";
import {
  TELEGRAM_URL,
  TOPMATE_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_CTA,
  TELEGRAM_HEADLINE,
  TELEGRAM_TAGLINE,
  TELEGRAM_COPY,
  TELEGRAM_CTA,
  TOPMATE_HEADLINE,
  TOPMATE_TAGLINE,
  TOPMATE_CTA,
  TOPMATE_UNLOCK_NOTE,
  TOPMATE_RESOURCES,
} from "@/config/community";


const WHAT_YOU_GET: { title: string; body: string }[] = [
  {
    title: "DSA + LeetCode coding sheets",
    body: "Curated coding sheets covering Arrays, Strings, Linked Lists, Trees, Graphs, Dynamic Programming, Greedy, Backtracking, Sliding Window, Binary Search and company-wise question lists used by top product and service-based companies.",
  },
  {
    title: "Placement resource library",
    body: "A growing collection of interview notes, cheat sheets, coding PDFs, revision guides and important links — everything organized topic-wise for quick revision.",
  },
  {
    title: "Resume-ready projects",
    body: "Projects with source code, GitHub repositories, deployment ideas and resume guidance to help you build a stronger portfolio.",
  },
  {
    title: "Interview preparation kits",
    body: "Complete preparation resources for DSA, HR, SQL, Aptitude, OOP, DBMS, Operating Systems, Computer Networks, Java, Python and System Design basics.",
  },
  {
    title: "Notes for core subjects",
    body: "Interview-focused notes for Operating Systems, DBMS, Computer Networks, OOP, SQL, Java, Python, C++ and Data Structures & Algorithms.",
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
    title: "Career tips & placement strategies",
    body: "Practical strategies for cracking coding rounds, resume improvement, interview roadmaps, placement planning and long-term career guidance.",
  },
  {
    title: "Telegram doubt support",
    body: "Ask doubts, get quick support, stay consistent with daily tasks and learn alongside other placement-focused students.",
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
  "Active community of peers",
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

export default function Announcements() {
  return (
    <div className="min-h-screen bg-background">
      <SpecSeo path="/announcements" />

      <Navbar />

      <PageHero
        eyebrow="Latest Announcements"
        badge="NEW"
        title={TELEGRAM_HEADLINE}
        subtitle={TELEGRAM_COPY}
        accent="primary"
        chips={[
          { icon: Send, label: "Telegram community" },
          { icon: Gift, label: "Free resource drops" },
        ]}
      />

      <main className="pt-10 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Telegram Section */}
          <section className="mb-10 rounded-3xl border-2 border-sky-500/40 bg-gradient-to-br from-sky-500/10 via-sky-500/5 to-transparent p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-sky-500 text-white text-xs font-bold">
              NEW
            </div>
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-sky-500 flex items-center justify-center flex-shrink-0">
                <Send className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                  CodeStudio Telegram Community
                </h2>
                <p className="text-sm text-sky-600 dark:text-sky-400 font-semibold mt-1">{TELEGRAM_TAGLINE}</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-4 leading-relaxed">{TELEGRAM_COPY}</p>

            <h3 className="font-display font-bold text-xl text-foreground mt-8 mb-4">What You'll Get Instantly</h3>
            <ul className="grid sm:grid-cols-2 gap-4 mb-8">
              {WHAT_YOU_GET.map((item) => (
                <li key={item.title} className="flex items-start gap-3 p-4 rounded-xl bg-sky-500/5 border border-sky-500/20">
                  <CheckCircle2 className="w-5 h-5 text-sky-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="font-display font-bold text-xl text-foreground mb-4">Why Students Love This Community</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
              {WHY_STUDENTS_LOVE.map((w) => (
                <div key={w} className="flex items-start gap-2 text-sm text-foreground/90">
                  <span className="text-sky-500">✔</span>
                  <span>{w}</span>
                </div>
              ))}
            </div>

            <h3 className="font-display font-bold text-xl text-foreground mb-4">Perfect For</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {PERFECT_FOR.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-semibold"
                >
                  {p}
                </span>
              ))}
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-sky-500/20 to-sky-500/5 border border-sky-500/30 p-6 text-center">
              <p className="font-display font-bold text-lg sm:text-xl text-foreground mb-2">
                Stop Searching. Start Preparing.
              </p>
              <p className="text-sm text-muted-foreground mb-5">
                One community = doubt support, hiring alerts and every resource you need.
              </p>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold shadow-lg shadow-sky-500/30 transition-all hover:scale-105"
              >
                <Send className="w-5 h-5" />
                {TELEGRAM_CTA}
              </a>
            </div>
          </section>

          {/* Instagram Section */}
          <section className="mb-10 rounded-3xl border-2 border-pink-500/40 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-transparent p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-pink-500 text-white text-xs font-bold">
              SOCIAL
            </div>
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                <Instagram className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                  CodeStudio on Instagram
                </h2>
                <p className="text-sm text-pink-600 dark:text-pink-400 font-semibold mt-1">
                  {INSTAGRAM_HANDLE} · daily tips, reels & placement updates
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              Bite-sized DSA tips, interview reels, hiring updates and behind-the-scenes of CodeStudio —
              everything we post is built to keep your preparation consistent.
            </p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold shadow-lg shadow-pink-500/30 transition-all hover:scale-105"
            >
              <Instagram className="w-5 h-5" />
              {INSTAGRAM_CTA}
            </a>
          </section>

          <section className="mb-10 rounded-3xl border-2 border-primary/40 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
              FREE WITH PRO
            </div>
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
                <Gift className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground">{TOPMATE_HEADLINE}</h2>
                <p className="text-sm text-primary font-semibold mt-1">{TOPMATE_TAGLINE}</p>
              </div>
            </div>

            <div className="rounded-xl border border-primary/30 bg-primary/10 p-4 mb-6">
              <p className="text-sm font-semibold text-foreground">{TOPMATE_UNLOCK_NOTE}</p>
            </div>

            <h3 className="font-display font-bold text-xl text-foreground mb-4">Resources Inside</h3>
            <ul className="grid sm:grid-cols-2 gap-3 mb-8">
              {TOPMATE_RESOURCES.map((r) => (
                <li key={r} className="flex items-start gap-2.5 p-3 rounded-xl bg-primary/5 border border-primary/20">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/90">{r}</span>
                </li>
              ))}
            </ul>

            <a
              href={TOPMATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity"
            >
              {TOPMATE_CTA}
              <ExternalLink className="w-4 h-4" />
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
