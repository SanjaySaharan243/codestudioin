import { BookOpen, ArrowDown, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ProductHero } from "@/components/ProductHero";

export function VaultHero({ unlocked = false, name }: { unlocked?: boolean; name?: string }) {
  const scrollToDestination = () => document.getElementById(unlocked ? "vault-courses" : "pricing")?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return <>
    <ProductHero name="Premium Vault" badge={unlocked ? "UNLOCKED" : "THE COMPLETE PREPARATION LIBRARY"} eyebrow={unlocked ? "YOUR NEXT CHAPTER STARTS HERE" : "LESS SEARCHING. MORE PROGRESS."} title={unlocked ? "Your ambition." : "One library."} highlight={unlocked ? "Everything to move it forward." : "Your next big opportunity."} description={unlocked ? `Welcome back, ${name || "Premium Member"}. Your courses, interview tools and revision material — ready when you are.` : "Your shortcut to cracking internships, placements and tech jobs. Structured courses, AI tools and revision material, without months of hunting random PDFs."}>
      <Button size="lg" onClick={scrollToDestination}><BookOpen />{unlocked ? "Continue learning" : "View plans"}<ArrowDown /></Button>
      {unlocked ? <Button asChild variant="outline" size="lg"><Link to="/mock-interviews"><Sparkles />Practice an interview<ArrowUpRight /></Link></Button> : <Button size="lg" variant="outline" onClick={() => document.getElementById("pricing")?.scrollIntoView({behavior:'smooth'})}>Compare plans<ArrowUpRight /></Button>}
    </ProductHero>
    <div className="vault-value-strip cs-container"><span><BookOpen /><strong>17</strong> premium courses</span><span><Sparkles />{unlocked ? "AI Suite included" : "Interview preparation tools"}</span><span><Check /><strong>8</strong> free revision courses</span></div>
  </>;
}