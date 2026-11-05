import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, Layers, ArrowUpRight, ArrowDown, BookOpen, Code2, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { techDepthCategories, technologySlug } from "@/data/techDepthCatalog";
import { TechDepthPoster } from "@/components/TechDepthPoster";

const title = "TechDepth — Technology Mastery | CodeStudio";
const description = "Explore upcoming interview-focused learning paths across programming, frontend, backend, databases, cloud, AI and core CS.";
export const Route = createFileRoute("/techdepth")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://codestudio.pro/techdepth" }] }),
  component: TechDepthPage,
});

function TechDepthPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All technologies");
  const groups = techDepthCategories.filter(g => category === "All technologies" || g.name === category).map(g => ({ ...g, technologies: g.technologies.filter(t => t.toLowerCase().includes(query.toLowerCase())) })).filter(g => g.technologies.length);
  const explore = (c?: string) => { if (c) setCategory(c); document.getElementById("technology-library")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); };
  return <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <DepthWorkbench onExplore={explore} />
    <div className="depth-principles cs-container">{[{icon:Code2,title:"Understand the concepts",text:"Know the why, not only the how."},{icon:Layers,title:"Go deeper, topic by topic",text:"From basic usage to technical understanding."},{icon:Check,title:"Prepare for the interview",text:"Learn what interviewers actually ask."}].map(({icon:Icon,title,text}) => <div key={title}><Icon /><div><strong>{title}</strong><p>{text}</p></div></div>)}</div>
    <main id="technology-library" className="depth-library cs-container">
      <div className="product-section-heading"><div><p className="cs-eyebrow">Built around your resume</p><h2>Every technology. A deeper understanding.</h2></div><p>Curated learning paths for languages, frameworks, tools and core computer science. All paths below are coming soon.</p></div>
      <div className="depth-filter-bar">
        <label className="depth-search"><Search className="h-4 w-4 text-muted-foreground" /><input aria-label="Search technologies" placeholder="Search technologies…" value={query} onChange={e => setQuery(e.target.value)} /></label>
        <label className="sr-only" htmlFor="technology-category">Technology category</label>
        <select id="technology-category" className="depth-select" value={category} onChange={e => setCategory(e.target.value)}><option>All technologies</option>{techDepthCategories.map(g => <option key={g.name}>{g.name}</option>)}</select>
      </div>
      {groups.length === 0 && <div role="status" className="py-16 text-center text-muted-foreground">No technologies match “{query}”.</div>}
      {groups.map((group) => <section key={group.name} className="depth-category">
        <div className="mb-5 flex items-center justify-between gap-3"><h2 className="text-xl font-semibold">{group.name}</h2><span className="text-sm text-muted-foreground">{group.technologies.length} technologies</span></div>
        <div className="depth-grid">{group.technologies.map(tech => <TechDepthPoster key={tech} technology={tech} category={group.name} />)}</div>
      </section>)}
      <section className="depth-bottom"><div><h2 className="text-xl font-semibold">Your resume. Your next step.</h2><p className="mt-2 text-muted-foreground">Start preparing with CodeStudio’s available interview tools.</p></div><Button asChild variant="outline"><Link to="/r2i-ai">Explore R2I AI <ArrowUpRight /></Link></Button></section>
    </main><Footer />
  </div>;
}
function DepthWorkbench({ onExplore }: { onExplore: (c?: string) => void }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = techDepthCategories.reduce((n, g) => n + g.technologies.length, 0);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive(a => (a + 1) % techDepthCategories.length), 3200);
    return () => clearInterval(t);
  }, [paused]);
  const g = techDepthCategories[active];
  const stages = ["Concepts", "Internals", "Practice", "Interview Q&A"];
  return <section className="dw-hero">
    <div className="dw-grid-bg" aria-hidden />
    <div className="cs-container dw-inner">
      <div className="dw-copy">
        <p className="cs-eyebrow">The CodeStudio technology library</p>
        <h1>Master your tech stack.<span> Not just tutorials.</span></h1>
        <p className="dw-lead">Turn every technology on your resume into interview-ready knowledge. Go beyond syntax. Build real technical depth.</p>
        <div className="dw-actions">
          <Button size="lg" onClick={() => onExplore()}>Explore technologies <ArrowDown /></Button>
          <Button asChild size="lg" variant="outline"><Link to="/premium-vault"><BookOpen />Explore Premium Vault</Link></Button>
        </div>
        <dl className="dw-stats"><div><dt>{total}+</dt><dd>Technologies</dd></div><div><dt>{techDepthCategories.length}</dt><dd>Tracks</dd></div><div><dt>4</dt><dd>Depth stages</dd></div></dl>
      </div>
      <div className="dw-bench" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="dw-bench-bar"><span /><span /><span /><em>techdepth / roadmap-matrix</em></div>
        <div className="dw-bench-body">
          <ul className="dw-tracks" role="tablist" aria-label="Technology tracks">
            {techDepthCategories.map((c, i) => <li key={c.name}><button role="tab" aria-selected={i === active} className={i === active ? "is-active" : ""} onClick={() => setActive(i)} onFocus={() => setPaused(true)}><span>{c.name}</span><b>{c.technologies.length}</b></button></li>)}
          </ul>
          <div className="dw-panel" key={g.name}>
            <p className="dw-panel-label">{g.name}</p>
            <div className="dw-chips">{g.technologies.slice(0, 8).map((t, i) => <Link key={t} to="/techdepth/$technology" params={{ technology: technologySlug(t) }} className="dw-chip" style={{ animationDelay: `${i * 60}ms` }}>{t}</Link>)}</div>
            <div className="dw-path">{stages.map((s, i) => <div key={s} className="dw-step" style={{ animationDelay: `${300 + i * 120}ms` }}><i>{i + 1}</i><span>{s}</span></div>)}</div>
            <button className="dw-panel-link" onClick={() => onExplore(g.name)}>View all {g.technologies.length} in {g.name} <ArrowUpRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
