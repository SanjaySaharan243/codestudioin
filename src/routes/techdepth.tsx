import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Layers, ArrowUpRight, ArrowDown, BookOpen, Code2, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { techDepthCategories } from "@/data/techDepthCatalog";
import { ProductHero } from "@/components/ProductHero";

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
  return <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <ProductHero name="TechDepth" badge="Coming Soon" eyebrow="THE CODESTUDIO TECHNOLOGY LIBRARY" title="Master your tech stack." highlight="Not just tutorials." description="Turn every technology on your resume into interview-ready knowledge. Go beyond syntax. Build real technical depth.">
      <Button size="lg" onClick={() => document.getElementById("technology-library")?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Explore technologies <ArrowDown /></Button>
      <Button asChild size="lg" variant="outline"><Link to="/premium-vault"><BookOpen />Explore Premium Vault</Link></Button>
    </ProductHero>
    <div className="depth-principles cs-container">{[{icon:Code2,title:"Understand the concepts",text:"Know the why, not only the how."},{icon:Layers,title:"Go deeper, topic by topic",text:"From basic usage to technical understanding."},{icon:Check,title:"Prepare for the interview",text:"Learn what interviewers actually ask."}].map(({icon:Icon,title,text}) => <div key={title}><Icon /><div><strong>{title}</strong><p>{text}</p></div></div>)}</div>
    <main id="technology-library" className="depth-library cs-container">
      <div className="product-section-heading"><div><p className="cs-eyebrow">Built around your resume</p><h2>Every technology. A deeper understanding.</h2></div><p>Curated learning paths for languages, frameworks, tools and core computer science. All paths below are coming soon.</p></div>
      <div className="depth-filter-bar">
        <label className="depth-search"><Search className="h-4 w-4 text-muted-foreground" /><input aria-label="Search technologies" placeholder="Search technologies…" value={query} onChange={e => setQuery(e.target.value)} /></label>
        <label className="sr-only" htmlFor="technology-category">Technology category</label>
        <select id="technology-category" className="depth-select" value={category} onChange={e => setCategory(e.target.value)}><option>All technologies</option>{techDepthCategories.map(g => <option key={g.name}>{g.name}</option>)}</select>
      </div>
      {groups.length === 0 && <div role="status" className="py-16 text-center text-muted-foreground">No technologies match “{query}”.</div>}
      {groups.map((group, i) => <section key={group.name} className="depth-category">
        <div className="mb-5 flex items-center justify-between gap-3"><h2 className="text-xl font-semibold">{group.name}</h2><span className="text-sm text-muted-foreground">{group.technologies.length} technologies</span></div>
        <div className="depth-grid">{group.technologies.map(tech => <article key={tech} className={`depth-tile depth-tone-${i % 3}`}><div className="flex items-center justify-between gap-2"><span className="depth-tech-mark" aria-hidden="true">{tech === "C++" ? "C++" : group.mark}</span><span className="product-status">Coming Soon</span></div><h3 className="mt-7 text-lg font-semibold">{tech}</h3><p className="mt-2 text-xs text-muted-foreground">Concepts · Revision · Interview practice</p></article>)}</div>
      </section>)}
      <section className="depth-bottom"><div><h2 className="text-xl font-semibold">Your resume. Your next step.</h2><p className="mt-2 text-muted-foreground">Start preparing with CodeStudio’s available interview tools.</p></div><Button asChild variant="outline"><Link to="/r2i-ai">Explore R2I AI <ArrowUpRight /></Link></Button></section>
    </main><Footer />
  </div>;
}