import type { ReactNode } from "react";
import { ArrowUpRight, BookOpen, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import atmosphere from "@/assets/launch-atmosphere.jpg";

export function ProductHero({ name, badge, eyebrow, title, highlight, description, children }: {
  name: string; badge?: string; eyebrow: string; title: string; highlight: string; description: string; children?: ReactNode;
}) {
  return <header className="product-hero launch-hero">
    <img className="launch-hero-image" src={atmosphere} alt="" aria-hidden="true" />
    <div className="cs-container product-hero-inner">
      <div className="product-hero-wordmark"><Sparkles /><span>{name}</span>{badge && <span className="product-status">{badge}</span>}</div>
      <p className="launch-brand-label">{eyebrow}</p>
      <h1>{title}<span>{highlight}</span></h1>
      <p className="launch-hero-description">{description}</p>
      <div className="product-hero-actions">{children}</div>
      <div className="product-hero-footnote"><BookOpen /><span>CODESTUDIO / PREPARE WITH PURPOSE</span><Link to="/premium-vault">The preparation library <ArrowUpRight /></Link></div>
    </div>
  </header>;
}