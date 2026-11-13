import { useEffect, useState } from "react";
import { Bell } from "lucide-react";

type Note = { text: string; href: string };
const TOPMATE = "https://topmate.io/codestudio";

export const NOTIFICATIONS: Note[] = [
  { text: "Access all Premium Resources — Lifetime", href: "/premium-vault" },
  { text: "Lifetime ₹999 · Yearly ₹499 — all AI tools included", href: "/premium-vault" },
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
  { text: "Delta Δ — Complete Web Development (MERN · Apna College)", href: TOPMATE },
  { text: "Placement Starter Pack 2026 (Roadmaps + Cheatsheets)", href: TOPMATE },
  { text: "All Topmate courses included in Yearly & Lifetime", href: TOPMATE },
  { text: "87+ structured courses with 3000+ practice problems", href: "/premium-vault" },
  { text: "Join 12,000+ students preparing for placements", href: "/premium-vault" },
];

const NAMES = ["Aarav", "Priya", "Rohan", "Ananya", "Vikram", "Sneha", "Karan", "Isha", "Aditya", "Neha", "Rahul", "Pooja", "Arjun", "Kavya", "Siddharth", "Meera", "Harsh", "Riya", "Yash", "Tanvi", "Nikhil", "Divya", "Manish", "Shreya", "Varun", "Aditi", "Kunal", "Simran", "Abhishek", "Nisha", "Gaurav", "Pallavi", "Dev", "Sakshi", "Ritik", "Muskan"];
const CITIES = ["Delhi", "Pune", "Jaipur", "Bengaluru", "Hyderabad", "Mumbai", "Chennai", "Lucknow", "Indore", "Kolkata", "Bhopal", "Noida"];
const COURSES = ["Machine Learning", "React.js", "DSA Masterclass", "Java Mastery", "Python Pro", "System Design", "C Programming", "DBMS", "Operating Systems", "Node.js"];

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

function socialNote(): Note {
  const name = `${pick(NAMES)} from ${pick(CITIES)}`;
  const kinds: (() => Note)[] = [
    () => ({ text: `🎉 ${name} just purchased Lifetime Premium access`, href: "/premium-vault" }),
    () => ({ text: `🔥 ${name} unlocked Yearly Premium for ₹499`, href: "/premium-vault" }),
    () => ({ text: `🎤 ${name} just gave an AI Mock Interview — you try too!`, href: "/mock-interviews" }),
    () => ({ text: `🏆 Congratulations ${name} for completing ${pick(COURSES)}!`, href: "/techdepth" }),
    () => ({ text: `📄 ${name} prepared interview questions with R2I AI`, href: "/r2i-ai" }),
    () => ({ text: `💼 ${name} started Company-wise interview prep`, href: "/company-problems" }),
  ];
  return pick(kinds)();
}

function nextNote(): Note {
  return Math.random() < 0.55 ? socialNote() : pick(NOTIFICATIONS);
}

const SHOW_MS = 3000;
const GAP_MS = 75000; // ~1.25 min between notifications

export function NotificationTicker() {
  const [note, setNote] = useState<Note>(NOTIFICATIONS[0]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hide: ReturnType<typeof setTimeout>;
    let next: ReturnType<typeof setTimeout>;
    let last = "";
    const show = () => {
      let n = nextNote();
      for (let i = 0; i < 5 && n.text === last; i++) n = nextNote();
      last = n.text;
      setNote(n);
      setVisible(true);
      hide = setTimeout(() => setVisible(false), SHOW_MS);
      next = setTimeout(show, SHOW_MS + GAP_MS);
    };
    const first = setTimeout(show, 4000);
    return () => { clearTimeout(first); clearTimeout(hide); clearTimeout(next); };
  }, []);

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
