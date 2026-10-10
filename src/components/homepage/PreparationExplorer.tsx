import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Code2, Brain, FolderGit2, BookOpen, Target, Sparkles, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  { icon: Code2, label: "DSA Practice", title: "Build the intuition. Solve the problem.", desc: "Practice patterns, not just problems. Work through curated sheets and prepare for coding rounds.", topics: ["Arrays & strings", "Trees & graphs", "Dynamic programming"], href: "/dsa-practice", action: "Explore DSA practice" },
  { icon: Brain, label: "Aptitude & Reasoning", title: "Think sharper. Approach every round confidently.", desc: "Prepare quantitative aptitude, logical reasoning and verbal ability in one focused place.", topics: ["Quantitative aptitude", "Logical reasoning", "Verbal ability"], href: "/aptitude", action: "Explore aptitude" },
  { icon: FolderGit2, label: "Projects & MERN Stack", title: "Build something worth talking about.", desc: "Discover resume-ready projects and full-stack resources, from your first API to a complete application.", topics: ["Full-stack projects", "GitHub repositories", "MERN stack"], href: "/projects", action: "Explore projects" },
  { icon: BookOpen, label: "Notes & CS Subjects", title: "Understand what happens under the hood.", desc: "Connect the fundamentals of operating systems, databases, networks and object-oriented programming.", topics: ["Operating systems", "DBMS & networks", "OOP fundamentals"], href: "/core-cs", action: "Explore core CS" },
  { icon: Target, label: "Interview & FAANG Prep", title: "Turn preparation into a conversation.", desc: "Practice your technical explanations, defend your projects and prepare for behavioral questions.", topics: ["Technical depth", "Project defense", "Behavioral rounds"], href: "/mock-interviews", action: "Explore interview prep" },
  { icon: Sparkles, label: "AI/ML & GenAI", title: "Go deeper into the intelligence stack.", desc: "Explore the upcoming technology library for machine learning, generative AI and the tools behind them.", topics: ["Machine learning", "RAG & embeddings", "AI agents · Coming Soon"], href: "/techdepth", action: "Explore TechDepth" },
] as const;

export function PreparationExplorer() {
  const [active, setActive] = useState(0);
  const current = categories[active] ?? categories[0];
  const Icon = current.icon;
  return <section className="launch-explorer" aria-label="Explore preparation categories">
    <div className="cs-container">
      <div className="launch-tabs" role="tablist" aria-label="Preparation categories">{categories.map((c, i) => <Button key={c.label} variant="ghost" role="tab" id={`prep-tab-${i}`} aria-selected={i === active} aria-controls="prep-panel" className="launch-category-tab" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}><c.icon /><span>{c.label}</span></Button>)}</div>
      <div id="prep-panel" role="tabpanel" aria-labelledby={`prep-tab-${active}`} className="launch-prep-panel">
        <div className="launch-panel-copy"><span className="launch-panel-icon"><Icon /></span><div><p className="launch-small-label">{current.label}</p><h2>{current.title}</h2><p className="launch-panel-description">{current.desc}</p></div></div>
        <div className="launch-panel-topics">{current.topics.map(t => <span key={t}><Check />{t}</span>)}<Button asChild variant="link" className="justify-start p-0"><Link to={current.href}>{current.action}<ArrowUpRight /></Link></Button></div>
      </div>
      <div className="launch-metrics">{[{ value: "FAANG Ready", label: "Curated placement resources" }, { value: "500+ Projects", label: "Full-stack, MERN, AI/ML" }, { value: "50+ Topics", label: "CS core & system design" }, { value: "6+ Languages", label: "C, C++, Java, Python, JS, TS" }].map(m => <div key={m.value}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>
    </div>
  </section>;
}