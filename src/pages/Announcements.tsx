import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MessageCircle, Send, CheckCircle2, Sparkles, Rocket } from "lucide-react";

const PAGE_TITLE = "Community Announcements — WhatsApp & Telegram | CodeStudio";
const PAGE_DESC = "Join CodeStudio's premium WhatsApp placement community (₹299 lifetime) and Telegram group for daily 3-month roadmaps, DSA drills, hiring alerts and CS core prep.";
const PAGE_URL = "https://codestudio.pro/announcements";
const PAGE_IMG = "https://codestudio.pro/codestudio-logo.png";

function useAnnouncementsSEO() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = PAGE_TITLE;
    const tags: { sel: string; attrs: Record<string, string> }[] = [
      { sel: 'meta[name="description"]', attrs: { name: "description", content: PAGE_DESC } },
      { sel: 'link[rel="canonical"]', attrs: { rel: "canonical", href: PAGE_URL } },
      { sel: 'meta[property="og:title"]', attrs: { property: "og:title", content: PAGE_TITLE } },
      { sel: 'meta[property="og:description"]', attrs: { property: "og:description", content: PAGE_DESC } },
      { sel: 'meta[property="og:url"]', attrs: { property: "og:url", content: PAGE_URL } },
      { sel: 'meta[property="og:type"]', attrs: { property: "og:type", content: "website" } },
      { sel: 'meta[property="og:image"]', attrs: { property: "og:image", content: PAGE_IMG } },
      { sel: 'meta[name="twitter:card"]', attrs: { name: "twitter:card", content: "summary_large_image" } },
      { sel: 'meta[name="twitter:title"]', attrs: { name: "twitter:title", content: PAGE_TITLE } },
      { sel: 'meta[name="twitter:description"]', attrs: { name: "twitter:description", content: PAGE_DESC } },
      { sel: 'meta[name="twitter:image"]', attrs: { name: "twitter:image", content: PAGE_IMG } },
    ];
    const created: Element[] = [];
    tags.forEach(({ sel, attrs }) => {
      let el = document.head.querySelector(sel);
      if (!el) {
        el = document.createElement(sel.startsWith("link") ? "link" : "meta");
        Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
        document.head.appendChild(el);
        created.push(el);
      } else {
        const key = attrs.href ? "href" : "content";
        el.setAttribute(key, attrs[key]);
      }
    });
    return () => {
      document.title = prevTitle;
      created.forEach((el) => el.remove());
    };
  }, []);
}

const WHATSAPP_URL = "https://pages.razorpay.com/codestudio01";
const TELEGRAM_URL = "https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66";

export default function Announcements() {
  useAnnouncementsSEO();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Latest Announcements
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
              CodeStudio Communities & Placement Announcements
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
              Join our curated communities for structured placement preparation, daily guidance,
              and high-signal resources built for B.Tech CSE students from Tier 2/3 colleges.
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
                  CodeStudio Placement Prep WhatsApp Community
                </h2>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                  Daily 3-Month Placement Roadmap — Delivered Directly on WhatsApp
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              If you feel overwhelmed by random videos and scattered notes, this WhatsApp community
              gives you a clear <strong>90-day roadmap</strong>. Each day, you get a structured
              Google Doc with DSA problems, CS core topics, and interview Q&amp;A, plus access to a
              placement preparation booklet and a shared drive of notes and resources.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 mb-8">
              {[
                "Daily to-do docs for 3 months (DSA + CS core + aptitude)",
                "Placement preparation booklet with step-by-step plan",
                "Google Drive of curated notes, cheat sheets & useful websites",
                "Hiring alerts and important placement updates",
                "Lifetime access with one-time payment via Razorpay",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-500/30 transition-all hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              Join WhatsApp Placement Community (₹299 Lifetime)
            </a>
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
              patterns, hiring alerts, interview kits, resume templates, and GitHub project ideas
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
              Built for B.Tech CSE students aiming for internships &amp; placements.
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
