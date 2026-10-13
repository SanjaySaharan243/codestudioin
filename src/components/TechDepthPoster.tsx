import { FREE_TECHDEPTH_SLUGS } from "@/config/subscriptions";
import { Braces, Check, Database, GitBranch, Layers, Network, Terminal } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { technologySlug } from "@/data/techDepthCatalog";
import { Button } from "@/components/ui/button";

const categories: Record<string, { family: string; scene: string; icon: typeof Braces; description: string; topics: string[] }> = {
  "Programming languages": { family: "dsa", scene: "code", icon: Braces, description: "From language fundamentals to confident technical explanations.", topics: ["Syntax", "Memory", "Patterns"] },
  "Frontend development": { family: "coreCS", scene: "layout", icon: Layers, description: "Build interfaces with a deeper understanding of the browser.", topics: ["Interfaces", "Rendering", "Performance"] },
  "Backend development": { family: "industry", scene: "pipeline", icon: Network, description: "Explore the systems behind reliable, production-ready APIs.", topics: ["Requests", "Services", "Security"] },
  Databases: { family: "softSkills", scene: "database", icon: Database, description: "Understand how data is modeled, queried and stored.", topics: ["Modeling", "Queries", "Storage"] },
  "DevOps & cloud": { family: "coreCS", scene: "pipeline", icon: GitBranch, description: "Connect development, deployment and infrastructure concepts.", topics: ["Build", "Deploy", "Operate"] },
  "AI, ML & GenAI": { family: "aptitude", scene: "chart", icon: Network, description: "Explore data, model behavior and intelligent applications.", topics: ["Data", "Models", "Applications"] },
  "Core computer science": { family: "design", scene: "systems", icon: Layers, description: "Connect the fundamentals to real engineering decisions.", topics: ["Concepts", "Internals", "Trade-offs"] },
};

export function TechDepthPoster({ technology, category }: { technology: string; category: string }) {
  const meta = categories[category] ?? categories["Core computer science"];
  const Icon = meta.icon;
  return <article className={`techdepth-poster poster-${meta.family}`}>
    <div className="td-poster-brand"><span><Layers />TechDepth</span><span className="td-coming-soon">{FREE_TECHDEPTH_SLUGS.has(technologySlug(technology)) ? "Free course" : "Coming Soon"}</span></div>
    <div className="td-poster-heading"><span className="td-poster-category">{category}</span><h3>{technology}</h3><p>{meta.description}</p></div>
    <div className={`td-poster-scene td-scene-${meta.scene}`} aria-hidden="true">
      <div className="td-scene-top"><Terminal /><span>{technology} / concepts</span><i /><i /><i /></div>
      {meta.scene === "code" && <div className="td-code"><span><b>01</b> // understand the why</span><span><b>02</b> <em>learn</em>({technology});</span><span><b>03</b> <em>practice</em>(concepts);</span><span><b>04</b> explain(tradeoffs);<i /></span></div>}
      {meta.scene === "layout" && <div className="td-layout"><div /><section><i /><i /><div><b /><b /><b /></div></section></div>}
      {meta.scene === "pipeline" && <div className="td-pipeline">{meta.topics.map((topic, i) => <div key={topic}><span>{i === 1 ? <Icon /> : <Check />}</span><small>{topic}</small></div>)}</div>}
      {meta.scene === "database" && <div className="td-database"><Database /><div>{["id", "name", "relation"].map(label => <span key={label}><small>{label}</small><i /><i /></span>)}</div></div>}
      {meta.scene === "chart" && <div className="td-chart"><div>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div><Network /><span>data → understanding</span></div>}
      {meta.scene === "systems" && <div className="td-systems"><span><Layers />Concepts</span><div><span>Internals</span><span>Trade-offs</span></div></div>}
    </div>
    <div className="td-poster-footer"><Icon /><span>Concepts · Revision · Interview practice</span></div>
    {technology === "C" ? <Button asChild variant="outline" className="td-foundations-link"><Link to="/techdepth/$technology" params={{ technology: "c" }}>Start C foundations</Link></Button> : <Button asChild variant="outline" className="td-foundations-link"><Link to="/techdepth/$technology" params={{ technology: technologySlug(technology) }}>{FREE_TECHDEPTH_SLUGS.has(technologySlug(technology)) ? "Start learning" : "Explore course preview"}</Link></Button>}
  </article>;
}