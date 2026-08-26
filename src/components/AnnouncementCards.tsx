import { Link } from "react-router-dom";
import { Send, CheckCircle2, ArrowRight, Gift, Instagram } from "lucide-react";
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
  TELEGRAM_BENEFITS,
  TOPMATE_HEADLINE,
  TOPMATE_TAGLINE,
  TOPMATE_CTA,
  TOPMATE_UNLOCK_NOTE,
  TOPMATE_RESOURCES,
} from "@/config/community";

interface Props {
  onNavigate?: () => void;
}

export function AnnouncementCards({ onNavigate }: Props) {
  return (
    <div className="space-y-4">
      {/* Telegram — Primary */}
      <div className="relative rounded-2xl border-2 border-sky-500/50 bg-gradient-to-br from-sky-500/10 to-sky-500/5 p-4 sm:p-5">
        <div className="absolute -top-2 left-4 px-2 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-bold tracking-wide">
          NEW
        </div>
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center flex-shrink-0">
            <Send className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-foreground leading-tight">
              {TELEGRAM_HEADLINE}
            </h3>
            <p className="text-xs text-sky-600 dark:text-sky-400 font-medium mt-0.5">{TELEGRAM_TAGLINE}</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{TELEGRAM_COPY}</p>
        <ul className="space-y-1.5 mb-4">
          {TELEGRAM_BENEFITS.slice(0, 4).map((f) => (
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
          {TELEGRAM_CTA} →
        </a>
      </div>

      {/* Instagram — Follow */}
      <div className="relative rounded-2xl border-2 border-pink-500/40 bg-gradient-to-br from-pink-500/10 to-purple-500/5 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <Instagram className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-foreground leading-tight">
              CodeStudio on Instagram
            </h3>
            <p className="text-xs text-pink-600 dark:text-pink-400 font-medium mt-0.5">
              {INSTAGRAM_HANDLE} · reels, tips & updates
            </p>
          </div>
        </div>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="mt-3 block w-full text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-bold hover:opacity-90 transition-opacity"
        >
          {INSTAGRAM_CTA} →
        </a>
      </div>

      {/* Topmate resource library */}
      <div className="relative rounded-2xl border-2 border-primary/40 bg-gradient-to-br from-primary/10 to-primary/5 p-4 sm:p-5">
        <div className="absolute -top-2 left-4 px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold tracking-wide">
          FREE WITH PRO
        </div>
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
            <Gift className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-foreground leading-tight">
              {TOPMATE_HEADLINE}
            </h3>
            <p className="text-xs text-primary font-medium mt-0.5">{TOPMATE_TAGLINE}</p>
          </div>
        </div>
        <p className="text-xs font-semibold text-primary bg-primary/10 border border-primary/25 rounded-lg px-3 py-2 mb-3 leading-relaxed">
          {TOPMATE_UNLOCK_NOTE}
        </p>
        <ul className="space-y-1.5 mb-4">
          {TOPMATE_RESOURCES.map((r) => (
            <li key={r} className="flex items-start gap-2 text-xs text-foreground/90">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
        <a
          href={TOPMATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="block w-full text-center px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors"
        >
          {TOPMATE_CTA} →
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
