import { useEffect, useState } from "react";
import { Bell } from "lucide-react";

type Note = { text: string; href: string };
const TOPMATE = "https://topmate.io/codestudio";

export const NOTIFICATIONS: Note[] = [
  { text: "Access all Premium Resources — Lifetime", href: "/premium-vault" },
  { text: "Diwali Offer: Lifetime ₹999 · Yearly ₹499", href: "/premium-vault" },
  { text: "R2I AI — Turn your resume into interview prep", href: "/r2i-ai" },
  { text: "Practice AI Mock Interviews with instant feedback", href: "/mock-interviews" },
  { text: "TechDepth — Go beyond syntax in your tech stack", href: "/techdepth" },
  { text: "Company-wise interview prep for 50+ companies", href: "/company-problems" },
  { text: "Complete Aptitude Placement Course (Aman Sir · 47+ lectures)", href: TOPMATE },
  { text: "GFG — DSA Masterclass (Videos, Notes, Problems)", href: TOPMATE },
  { text: "Placement Preparation Booklet (DSA + Core Subjects)", href: TOPMATE },
  { text: "TCS NQT Kit — Aptitude + Coding + Interview + PYQs", href: TOPMATE },
  { text: "Resume for Amazon, Google & 30+ Top Companies", href: TOPMATE },
  { text: "25+ Free Certificates from Google, AWS & More", href: TOPMATE },
  { text: "Priority DM — 1:1 personal chat on WhatsApp", href: TOPMATE },
  { text: "Delta Δ — Complete Web Development (MERN · Apna College)", href: TOPMATE },
  { text: "Engineer Placement Prep Kit 2026 (DSA + Interview)", href: TOPMATE },
  { text: "Ultimate DSA & Coding Interview Preparation Drive", href: TOPMATE },
  { text: "Placement Starter Pack 2026 (Roadmaps + Cheatsheets)", href: TOPMATE },
  { text: "Engineer Placement Bundle — BTech to FAANG", href: TOPMATE },
  { text: "Interview Prep Drive — Aptitude, CN, OS, SQL, DSA", href: TOPMATE },
  { text: "All Topmate courses included in Yearly & Lifetime", href: TOPMATE },
  { text: "87+ structured courses with 3000+ practice problems", href: "/premium-vault" },
  { text: "Join 12,000+ students preparing for placements", href: "/premium-vault" },
];

const SHOW_MS = 3000;
const GAP_MS = 75000; // ~1.25 min between notifications

export function NotificationTicker() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hide: ReturnType<typeof setTimeout>;
    let next: ReturnType<typeof setTimeout>;
    const show = (i: number) => {
      setIndex(i);
      setVisible(true);
      hide = setTimeout(() => setVisible(false), SHOW_MS);
      next = setTimeout(() => show((i + 1) % NOTIFICATIONS.length), SHOW_MS + GAP_MS);
    };
    const first = setTimeout(() => show(0), 4000);
    return () => { clearTimeout(first); clearTimeout(hide); clearTimeout(next); };
  }, []);

  const note = NOTIFICATIONS[index];
  const external = note.href.startsWith("http");

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none absolute right-0 top-full z-50 mt-3 transition-all duration-500 ${visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
    >
      <a
        href={note.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        tabIndex={visible ? 0 : -1}
        className={`flex max-w-[420px] items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-lg hover:text-primary ${visible ? "pointer-events-auto" : ""}`}
      >
        <Bell className="h-4 w-4 shrink-0 text-primary" />
        <span className="truncate">{note.text}</span>
      </a>
    </div>
  );
}
