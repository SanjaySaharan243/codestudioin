import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Layers, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import atmosphere from "@/assets/launch-atmosphere.jpg";

export function CourseIntroduction({ title, subtitle, description, badge, facts, onStart, onQuestions, techDepth = false, locked = false }: { title: string; subtitle: string; description: string; badge: string; facts: string[]; onStart: () => void; onQuestions: () => void; techDepth?: boolean; locked?: boolean }) {
  return <header className="td-course-intro launch-hero">
    <img className="launch-hero-image" src={atmosphere} alt="" aria-hidden="true" />
    <div className="cs-container td-course-intro-inner">
      <Link to={techDepth ? "/techdepth" : "/premium-vault"} className="td-course-back"><ArrowLeft />Back to {techDepth ? "TechDepth" : "Premium Vault"}</Link>
      <div className="launch-announcement"><Layers /><span>{techDepth ? "TechDepth" : "Premium Vault"} / {title}</span><span className="td-free-label">{badge}</span></div>
      <p className="launch-brand-label">CODESTUDIO / GO BEYOND SYNTAX</p>
      <h1>{title}<span>{subtitle}</span></h1>
      <p className="td-course-description">{description}</p>
      <div className="launch-hero-actions"><Button size="lg" className="launch-primary-action" onClick={onStart}><BookOpen />{locked ? "View plans" : "Start learning"}<ArrowRight /></Button>{!locked && <Button size="lg" variant="outline" className="launch-secondary-action" onClick={onQuestions}><MessageCircle />Explore Q&amp;A</Button>}</div>
      <div className="td-course-facts">{facts.map(fact => <span key={fact}><BookOpen />{fact}</span>)}</div>
    </div>
  </header>;
}