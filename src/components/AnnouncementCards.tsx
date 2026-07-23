import { Link } from "react-router-dom";
import { MessageCircle, Send, CheckCircle2, ArrowRight } from "lucide-react";

const WHATSAPP_URL = "https://pages.razorpay.com/codestudio01";
const TELEGRAM_URL = "https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66";

interface Props {
  onNavigate?: () => void;
}

export function AnnouncementCards({ onNavigate }: Props) {
  return (
    <div className="space-y-4">
      {/* WhatsApp — Primary */}
      <div className="relative rounded-2xl border-2 border-emerald-500/50 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 p-4 sm:p-5">
        <div className="absolute -top-2 left-4 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold tracking-wide">
          NEW · Lifetime ₹299
        </div>
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center flex-shrink-0">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-foreground leading-tight">
              Engineer Placement Preparation Community
            </h3>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
              WhatsApp · Lifetime access · ₹299
            </p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
          Your shortcut to cracking internships, placements and tech jobs — DSA sheets, core CS
          notes, interview kits, resume templates and hiring alerts, organized in one place.
        </p>
        <ul className="space-y-1.5 mb-4">
          {[
            "DSA + LeetCode coding sheets (Arrays → DP, company-wise lists)",
            "Interview kits: DSA, HR, SQL, Aptitude, OOP, DBMS, OS, CN",
            "ATS resume templates, portfolio & LinkedIn guides",
            "Hiring alerts + private WhatsApp doubt support",
          ].map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs text-foreground/90">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="block w-full text-center px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold transition-colors"
        >
          Join Community (₹299 Lifetime) →
        </a>
      </div>

      {/* Telegram — Secondary */}
      <div className="rounded-2xl border border-sky-500/40 bg-gradient-to-br from-sky-500/10 to-sky-500/5 p-4 sm:p-5">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center flex-shrink-0">
            <Send className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-foreground leading-tight">
              Unlock Your Dream Tech Job — Premium Telegram
            </h3>
            <p className="text-xs text-sky-600 dark:text-sky-400 font-medium mt-0.5">
              Advanced LeetCode · Hiring Alerts · Interview Kits
            </p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
          Exclusive premium Telegram community where engineering students access top-tier
          resources to crack internships, placements and interviews.
        </p>
        <ul className="space-y-1.5 mb-4">
          {[
            "LeetCode Premium-style Questions (FAANG-focused)",
            "Company Hiring Alerts & Internships",
            "Interview Kits — DSA, DBMS, OS, CN",
            "Resume Templates + GitHub-ready Projects",
          ].map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs text-foreground/90">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="block w-full text-center px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition-colors"
        >
          Join Premium Telegram Community →
        </a>
      </div>

      <Link
        to="/announcements"
        onClick={onNavigate}
        className="flex items-center justify-center gap-1 text-xs text-primary hover:underline font-medium pt-1"
      >
        View all community announcements <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );
}
