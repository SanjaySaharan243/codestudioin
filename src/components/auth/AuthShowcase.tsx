import { useEffect, useState } from "react";
import { Sparkles, Layers, Mic, Code2, CheckCircle2 } from "lucide-react";
import { AnimatedLogo } from "@/components/AnimatedLogo";

const slides = [
  { icon: Sparkles, tag: "R2I AI", title: "Turn your resume into interview questions", lines: ["Skills parsed from your resume", "Project deep-dive questions", "Personalised prep roadmap"] },
  { icon: Layers, tag: "TechDepth", title: "57 technology paths, explained deeply", lines: ["C, C++, Java, Python & more", "Interview Q&A per topic", "Progress saved as you learn"] },
  { icon: Mic, tag: "AI Mock Interview", title: "Practise with a live AI interviewer", lines: ["30-minute resume-led rounds", "Counter-questions like real panels", "Detailed feedback report"] },
  { icon: Code2, tag: "DSA Sheets", title: "Pattern-based DSA for placements", lines: ["3, 6 & 12-month plans", "Company-tagged problems", "Revision checklists"] },
];

/** Left-side brand panel on the sign-in page; purely presentational. */
export function AuthShowcase() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), 4000);
    return () => window.clearInterval(id);
  }, [active]);
  const slide = slides[active];
  const Icon = slide.icon;

  return (
    <aside className="auth-showcase">
      <div className="auth-orb auth-orb-1" aria-hidden="true" />
      <div className="auth-orb auth-orb-2" aria-hidden="true" />
      <div className="relative z-10 flex h-full flex-col">
        <AnimatedLogo size="md" />
        <div className="mt-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] auth-muted">All-in-one placement prep</p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight">
            Crack your dream <span className="auth-accent">tech job.</span>
          </h2>

          <div key={active} className="auth-slide">
            <div className="flex items-center gap-3">
              <span className="auth-slide-icon"><Icon className="h-5 w-5" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide auth-accent">{slide.tag}</p>
                <p className="font-semibold">{slide.title}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-2">
              {slide.lines.map((l, i) => (
                <li key={l} className="auth-line" style={{ animationDelay: `${i * 120}ms` }}>
                  <CheckCircle2 className="h-4 w-4 auth-accent" /> {l}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex gap-2" role="tablist" aria-label="Features">
            {slides.map((s, i) => (
              <button key={s.tag} role="tab" aria-selected={i === active} aria-label={s.tag} onClick={() => setActive(i)} className={`auth-dot ${i === active ? "is-active" : ""}`} />
            ))}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[["10K+", "Students"], ["57", "Tech paths"], ["300+", "Projects"]].map(([v, l]) => (
              <div key={l} className="auth-stat"><strong>{v}</strong><span>{l}</span></div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
