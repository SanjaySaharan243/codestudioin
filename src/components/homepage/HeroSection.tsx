import { Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight, BookOpen, Star } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import heroBlue from "@/assets/launch-atmosphere.jpg";
import { ProductPreviews } from "./ProductPreviews";

export const HeroSection = () => {
  const { user } = useAuth();

  return (
    <section className="launch-hero">
      <img className="launch-hero-image" src={heroBlue} alt="" aria-hidden="true" width={1920} height={1024} fetchPriority="high" />
      <div className="cs-container launch-hero-inner">
        <div className="launch-announcement"><Sparkles /><span>All in One Placement Preparation Platform</span><ArrowRight /></div>
        <p className="launch-brand-label">CODESTUDIO / PREPARE WITH PURPOSE</p>
        <h1>Master Coding &amp; Ace Your <span>Placement Interviews.</span></h1>
        <p className="launch-hero-description">The ultimate repository for B.Tech &amp; CS students — concepts, internals, practice problems, and interview blueprints all in one place.</p>
        <div className="launch-hero-actions"><Button asChild size="lg" className="launch-primary-action"><Link to={user ? "/dsa-practice" : "/auth"}>Get Started Free<ArrowRight /></Link></Button><Button asChild size="lg" variant="outline" className="launch-secondary-action"><Link to="/premium-vault"><BookOpen />Explore Premium Vault</Link></Button></div>
        <div className="launch-trust"><div className="launch-trust-stars" aria-label="Five stars">{[0,1,2,3,4].map(i => <Star key={i} />)}</div><p>Trusted by <strong>10,000+</strong> CS &amp; B.Tech students</p></div>
      </div>
      <ProductPreviews />
    </section>

  );
};
