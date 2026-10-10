import { Link } from "@tanstack/react-router";
import { Sparkles, Code2, Check, ArrowUpRight, Map, FileText, Mic, Github, Terminal, Layers } from "lucide-react";

function CornerPreview({ kind }: { kind: "r2i" | "placement" | "depth" }) {
  const Icon = kind === "r2i" ? Sparkles : kind === "depth" ? Code2 : Map;
  return <div className="preview-corner-content" aria-hidden="true">
    <div className="preview-corner-name"><Icon /><strong>{kind === "r2i" ? "R2I AI" : kind === "depth" ? "TechDepth" : "Placement"}</strong></div>
    <p>{kind === "r2i" ? "Your resume. Your next move." : kind === "depth" ? "Go beyond syntax." : "Prepare with purpose."}</p>
    {kind === "r2i" ? <div className="corner-resume"><FileText /><span>Skills · Projects · Interview</span><i /></div> : kind === "depth" ? <div className="corner-stack"><span>React</span><span>C++</span><span>SQL</span></div> : <div className="corner-progress"><span>Learn → Practice → Interview</span><div><i /><i /><i /><i /><i /><i /><i /></div></div>}
    <small>{kind === "r2i" ? "PREVIEW" : kind === "depth" ? "COMING SOON" : "EXPLORE YOUR PATH"}<ArrowUpRight /></small>
  </div>;
}

export function ProductPreviews() {
  return <div className="launch-showcase" aria-label="Explore CodeStudio workspaces">
    <Link to="/techdepth" className="showcase-window showcase-depth" aria-label="Explore TechDepth">
      <CornerPreview kind="depth" />
      <div className="preview-window-bar"><span className="preview-dots"><i /><i /><i /></span><Code2 /> TechDepth <span className="preview-status">Coming Soon</span></div>
      <div className="preview-window-body"><p className="preview-kicker">GO BEYOND THE SYNTAX</p><h3>Understand your stack.<br />Inside out.</h3><div className="preview-tech-grid">{["React.js", "C++", "Node.js", "Python", "SQL", "System Design"].map((t,i) => <span key={t}><Code2 /><strong>{t}</strong><small>Coming Soon</small></span>)}</div></div>
    </Link>
    <Link to="/dashboard" className="showcase-window showcase-placement" aria-label="Open your placement dashboard">
      <CornerPreview kind="placement" />
      <div className="preview-window-bar"><span className="preview-dots"><i /><i /><i /></span><Map /> Placement workspace <ArrowUpRight /></div>
      <div className="preview-window-body"><p className="preview-kicker">YOUR NEXT CHAPTER</p><h3>Prepare with purpose.</h3><div className="preview-track"><span>01</span><div><strong>Build your foundation</strong><small>DSA · Core CS · Aptitude</small></div><Check /></div><div className="preview-track"><span>02</span><div><strong>Go deeper into your stack</strong><small>Projects · System design</small></div><Code2 /></div><div className="preview-track"><span>03</span><div><strong>Walk into the interview ready</strong><small>Mock interviews · Resume review</small></div><Mic /></div><div className="preview-chart" aria-hidden="true">{Array.from({length:18},(_,i) => <i key={i} />)}</div></div>
    </Link>
    <Link to="/r2i-ai" className="showcase-window showcase-r2i" aria-label="Explore R2I AI">
      <CornerPreview kind="r2i" />
      <div className="preview-window-bar"><span className="preview-dots"><i /><i /><i /></span><Sparkles /> R2I AI <span className="preview-status">Preview</span><ArrowUpRight /></div>
      <div className="preview-r2i-layout"><aside><Sparkles /><FileText /><Map /><Mic /></aside><div className="preview-window-body"><p className="preview-kicker">RESUME TO INTERVIEW INTELLIGENCE</p><h3>Your story.<br /><span>Your next opportunity.</span></h3><p>Bring your experience into focus.</p><div className="preview-composer"><FileText /><span>Explore preparation for my next interview</span><ArrowUpRight /></div><div className="preview-tags"><span>Resume</span><span>Projects</span><span>Interview prep</span></div></div></div>
    </Link>
  </div>;
}

export function ToolAnimation({ kind }: { kind: "interview" | "resume" | "questions" }) {
  if (kind === "interview") return <div className="tool-scene tool-voice" aria-hidden="true"><div className="voice-emblem"><Mic /></div><div className="voice-wave">{Array.from({length:27},(_,i) => <i key={i} />)}</div><div className="scene-caption">“Tell me about a project you built.”</div><div className="scene-micro-label"><span /> AI INTERVIEWER</div></div>;
  if (kind === "resume") return <div className="tool-scene tool-resume" aria-hidden="true"><div className="resume-sheet"><div className="resume-sheet-title"><FileText /><span>YOUR RESUME</span></div><strong>Experience that stands out.</strong><div className="resume-lines"><i /><i /><i /><i /><i /></div><div className="resume-check"><Check /> Impact & clarity</div><div className="resume-check"><Check /> Skills & keywords</div><div className="resume-scan" /></div><div className="resume-floating-label"><Sparkles /> A stronger first impression</div></div>;
  return <div className="tool-scene tool-questions" aria-hidden="true"><div className="question-node question-node-top"><FileText /> Your resume</div><div className="question-path" /><div className="question-node question-node-middle"><Sparkles /> Interview intelligence</div><div className="question-branches"><span><Code2 />Skills</span><span><Github />Projects</span><span><Mic />Questions</span></div></div>;
}

export function ResourcePreview({ index }: { index: number }) {
  return <div className={`resource-preview resource-preview-${index % 4}`} aria-hidden="true"><div className="resource-preview-toolbar"><span className="preview-dots"><i /><i /><i /></span><span>{["practice.ts", "interview-prep", "resume.pdf", "learning-path"][index % 4]}</span></div>{index % 4 === 0 ? <div className="mini-code"><span>// Learn the pattern</span><p>function <b>solve</b>(problem) {'{'}</p><p>&nbsp; const approach = <b>practice</b>;</p><p>&nbsp; return <b>confidence</b>;</p><p>{'}'}</p></div> : index % 4 === 1 ? <div className="mini-checklist">{["Understand the fundamentals", "Practice the patterns", "Prepare your explanation"].map(t => <span key={t}><Check />{t}</span>)}</div> : index % 4 === 2 ? <div className="mini-document"><FileText /><div><i /><i /><i /><i /></div><span><Check /> Ready for your next step</span></div> : <div className="mini-path"><Terminal /><i /><Layers /><i /><Sparkles /></div>}</div>;
}