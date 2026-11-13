import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Layers, Gem, BookOpen, Mic, FileSearch, Building2, Swords, CheckCircle } from "lucide-react";

const products = [
  { icon: Layers, tag: "Deep courses", title: "TechDepth", href: "/techdepth", desc: "Go beyond syntax. Learn React, C, SQL and more from fundamentals to internals, with modules, Q&A and revision.", points: ["Module-wise lessons", "40–50 Q&A per course", "Progress saved"], featured: true },
  { icon: Gem, tag: "Premium", title: "Premium Vault", href: "/premium-vault", desc: "Every premium course, interview kit and AI tool in one place. ₹499/year or ₹999 lifetime.", points: ["All AI tools included", "Placement booklets", "Company-wise sheets"], featured: true },
  { icon: BookOpen, tag: "Free", title: "Programming Courses", href: "/courses/c", desc: "Free C, C++, Java and Python courses built for B.Tech students.", points: ["C · C++ · Java · Python", "Beginner friendly", "Free forever"] },
  { icon: Sparkles, tag: "AI", title: "R2I AI", href: "/r2i-ai", desc: "Turn your resume into project-based interview questions.", points: ["Reads your projects", "Follow-up questions"] },
  { icon: Mic, tag: "AI", title: "Mock Interview", href: "/mock-interviews", desc: "Practise a real 30-minute voice interview and get a scored report.", points: ["Voice + typed answers", "Detailed feedback"] },
  { icon: FileSearch, tag: "AI", title: "Resume Review", href: "/resume-review", desc: "ATS check, missing keywords and rewritten bullet points.", points: ["ATS score", "Better bullets"] },
  { icon: Building2, tag: "Placement", title: "Company Prep", href: "/company-problems", desc: "Company-wise questions and interview patterns for top recruiters.", points: ["Company-wise problems", "Interview patterns"] },
  { icon: Swords, tag: "Practice", title: "Challenges", href: "/challenges", desc: "Daily coding challenges to keep your streak alive.", points: ["Daily problems", "Track your streak"] },
];

export function PlatformShowcase() {
  return (
    <section className="rm-showcase">
      <div className="max-w-7xl mx-auto px-4">
        <div className="rm-showcase-head">
          <span className="rm-eyebrow"><Sparkles /> Everything on CodeStudio</span>
          <h2>One platform. Every step to your <span>placement.</span></h2>
          <p>Pick a roadmap below, then jump straight into the course, tool or practice set you need.</p>
        </div>
        <div className="rm-grid">
          {products.map(({ icon: Icon, ...p }) => (
            <Link key={p.title} to={p.href} className={`rm-card${p.featured ? " rm-card-featured" : ""}`}>
              <div className="rm-card-top"><span className="rm-icon"><Icon /></span><span className="rm-tag">{p.tag}</span></div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <ul>{p.points.map((x) => <li key={x}><CheckCircle />{x}</li>)}</ul>
              <span className="rm-open">Open {p.title} <ArrowRight /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
