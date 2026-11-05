import { useEffect, useState } from "react";
import { BookOpen, ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { allCourses } from "@/data/courseData";

const FREE = ["DSA Essentials", "OOPs Essentials", "Operating Systems Essentials", "Computer Networks Essentials", "DBMS Essentials", "SQL Essentials", "Pseudocode Essentials", "Aptitude Essentials"];
const AI = ["AI Mock Interview", "AI Resume Review", "AI Interview Prep", "R2I AI"];

export function VaultHero({ unlocked = false, name }: { unlocked?: boolean; name?: string }) {
  const tracks = [
    { name: "Premium courses", items: allCourses.map(c => c.title), target: "vault-courses" },
    { name: "Free courses", items: FREE, target: "free-courses" },
    { name: "AI tools", items: AI, target: unlocked ? "vault-courses" : "pricing" },
  ];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive(a => (a + 1) % tracks.length), 3400);
    return () => clearInterval(t);
  }, [paused, tracks.length]);
  const go = (id: string) => (document.getElementById(id) ?? document.getElementById("vault-courses"))?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  const g = tracks[active];
  return <section className="dw-hero dw-vault-hero">
    <div className="dw-grid-bg" aria-hidden />
    <div className="cs-container dw-inner">
      <div className="dw-copy">
        <div className="dw-crumb"><Sparkles /><span>Premium Vault</span><b>{unlocked ? "UNLOCKED" : "PREPARATION LIBRARY"}</b></div>
        <h1>{unlocked ? "Your ambition." : "One library."}<span>{unlocked ? "Everything to move it forward." : "Your next big opportunity."}</span></h1>
        <p className="dw-lead">{unlocked ? `Welcome back, ${name || "Premium Member"}. Your courses, interview tools and revision material — ready when you are.` : "Your shortcut to cracking internships, placements and tech jobs. Structured courses, AI tools and revision material, without months of hunting random PDFs."}</p>
        <div className="dw-actions">
          <Button size="lg" onClick={() => go(unlocked ? "vault-courses" : "pricing")}><BookOpen />{unlocked ? "Continue learning" : "View plans"}<ArrowDown /></Button>
          {unlocked ? <Button asChild variant="outline" size="lg"><Link to="/mock-interviews"><Sparkles />Practice an interview<ArrowUpRight /></Link></Button> : <Button size="lg" variant="outline" onClick={() => go("vault-courses")}>Browse courses<ArrowUpRight /></Button>}
        </div>
        <dl className="dw-stats"><div><dt>{allCourses.length}</dt><dd>Premium courses</dd></div><div><dt>{FREE.length}</dt><dd>Free courses</dd></div><div><dt>{AI.length}</dt><dd>AI tools</dd></div></dl>
      </div>
      <div className="dw-bench" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="dw-bench-bar"><span /><span /><span /><em>premium-vault / library</em></div>
        <div className="dw-bench-body">
          <ul className="dw-tracks" role="tablist" aria-label="Vault sections">
            {tracks.map((t, i) => <li key={t.name}><button role="tab" aria-selected={i === active} className={i === active ? "is-active" : ""} onClick={() => setActive(i)} onFocus={() => setPaused(true)}><span>{t.name}</span><b>{t.items.length}</b></button></li>)}
          </ul>
          <div className="dw-panel" key={g.name}>
            <p className="dw-panel-label">{g.name}</p>
            <div className="dw-chips">{g.items.slice(0, 10).map((t, i) => <button key={t} className="dw-chip" style={{ animationDelay: `${i * 50}ms` }} onClick={() => go(g.target)}>{t}</button>)}</div>
            <button className="dw-panel-link" onClick={() => go(g.target)}>Jump to {g.name.toLowerCase()} <ArrowDown className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
