import { Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Users, Trophy } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CompanyLogo } from "@/components/CompanyLogo";

const companies = [
  { name: "Amazon", slug: "amazon" },
  { name: "Microsoft", slug: "microsoft" },
  { name: "Google", slug: "google" },
  { name: "Flipkart", slug: "flipkart" },
  { name: "Paytm", slug: "paytm" },
  { name: "TCS", slug: "tcs" },
  { name: "Infosys", slug: "infosys" },
  { name: "Wipro", slug: "wipro" },
  { name: "Accenture", slug: "accenture" },
  { name: "Adobe", slug: "adobe" },
  { name: "Oracle", slug: "oracle" },
  { name: "Samsung", slug: "samsung" },
  { name: "Uber", slug: "uber" },
  { name: "Atlassian", slug: "atlassian" },
  { name: "Goldman Sachs", slug: "goldman-sachs" },
  { name: "DE Shaw", slug: "de-shaw" },
  { name: "Walmart", slug: "walmart" },
  { name: "Deloitte", slug: "deloitte" },
  { name: "Zoho", slug: "zoho" },
  { name: "PhonePe", slug: "phonepe" },
  { name: "Razorpay", slug: "razorpay" },
  { name: "Swiggy", slug: "swiggy" },
  { name: "Zomato", slug: "zomato" },
];

const trustBadges = [
  { label: "Trusted by 200+ Colleges", icon: Users },
  { label: "Built for Tier 2/3 Students", icon: Trophy },
];

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const liveStats: StatItem[] = [
  { value: 12000, suffix: "+", label: "Students Enrolled" },
  { value: 50000, suffix: "+", label: "Problems Solved" },
  { value: 450, suffix: "+", label: "DSA Problems Available" },
  { value: 8400, suffix: "+", label: "Assessments Taken" },
  { value: 1200, suffix: "+", label: "Premium Unlocked This Month" },
  { value: 200, suffix: "+", label: "Colleges Represented" },
];

const AnimatedCounter = ({ target, isVisible }: { target: number; isVisible: boolean }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(target);
      return;
    }
    const dur = 2000;
    const steps = 60;
    const inc = target / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { setVal(target); clearInterval(t); }
      else setVal(Math.floor(cur));
    }, dur / steps);
    return () => clearInterval(t);
  }, [isVisible, target]);
  return <>{isVisible ? val.toLocaleString() : "0"}</>;
};

export function StudentActivityWall() {
  const { user } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: "", college_name: "", company_name: "", job_role: "",
    package_lpa: "", linkedin_url: "", story: "",
  });

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error("Please sign in first"); return; }
    if (!formData.name || !formData.college_name || !formData.company_name || !formData.job_role || !formData.linkedin_url || !formData.story) {
      toast.error("Please fill all required fields"); return;
    }
    if (formData.story.length > 1000) { toast.error("Story must be under 1000 characters"); return; }
    const linkedin = formData.linkedin_url.trim();
    if (!/^https:\/\/([a-z0-9-]+\.)?linkedin\.com\/.+/i.test(linkedin)) {
      toast.error("Please enter a valid https LinkedIn profile URL (e.g. https://www.linkedin.com/in/your-name)");
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from("success_stories").insert({
        user_id: user.id,
        name: formData.name.trim(),
        college_name: formData.college_name.trim(),
        company_name: formData.company_name.trim(),
        job_role: formData.job_role.trim(),
        package_lpa: formData.package_lpa.trim() || null,
        linkedin_url: linkedin,
        story: formData.story.trim(),
      });
      if (error) throw error;
      toast.success("Thanks! Your story will appear after verification.");
      setShowForm(false);
      setFormData({ name: "", college_name: "", company_name: "", job_role: "", package_lpa: "", linkedin_url: "", story: "" });
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} className="community-section cs-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="community-overview">
          <div className="community-copy">
            <p className="cs-eyebrow">The CodeStudio community</p>
            <h2>What's Happening on <span>CodeStudio Right Now</span></h2>
            <p className="community-description">A snapshot of the students, practice and preparation that bring CodeStudio together.</p>
          </div>
          <div className="community-stats-grid">
            {liveStats.map((stat) => (
              <div key={stat.label} className="community-stat">
                <p className="community-stat-prefix">{stat.label === "Colleges Represented" ? "across" : "over"}</p>
                <div className="community-stat-number">
                  <AnimatedCounter target={stat.value} isVisible={isVisible} /><span>{stat.suffix}</span>
                </div>
                <p className="community-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interview experiences */}
        <div className="community-story-cta">
          <Trophy className="w-10 h-10 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-display font-bold text-foreground mb-2">Cracked an interview? Share your experience</h3>
          <p className="text-muted-foreground mb-4">Post the rounds, questions and tips from your company interview so the next batch knows what to expect.</p>
          <Button asChild className="btn-neon"><Link to="/interview-experience">Read & share interview experiences →</Link></Button>
        </div>

        {/* Company Marquee */}
        <div className="company-showcase mb-12" aria-label="Companies hiring from the CodeStudio community">
          <div className="mb-6 text-center">
            <p className="text-xs font-bold uppercase text-primary">Placement network</p>
            <h3 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
              Companies That Hire from Our Community
            </h3>
          </div>

          <div className="company-perspective">
            <div className="company-rail">
              <div className="company-edge company-edge-left" aria-hidden="true" />
              <div className="company-edge company-edge-right" aria-hidden="true" />
              <div ref={marqueeRef} className="company-track">
                {[...companies, ...companies].map((company, idx) => (
                  <div className="company-logo-card" key={`${company.slug}-${idx}`} aria-hidden={idx >= companies.length}>
                    <CompanyLogo slug={company.slug} name={company.name} size={38} className="company-logo-image" />
                    <span className="whitespace-nowrap text-sm font-bold text-foreground">{company.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-center gap-3 text-xs font-medium text-muted-foreground sm:text-sm">
            <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
            <span>Offers secured across 20+ leading technology companies</span>
            <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {trustBadges.map((badge, idx) => (
            <div key={idx} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm text-foreground">
              <badge.icon className="w-4 h-4 text-primary" />
              {badge.label}
            </div>
          ))}
        </div>
      </div>

      {/* Success Story Form Modal */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">Share Your Placement Story</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input placeholder="Full Name *" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} required maxLength={100} />
            <Input placeholder="College Name *" value={formData.college_name} onChange={e => setFormData(p => ({ ...p, college_name: e.target.value }))} required maxLength={200} />
            <Input placeholder="Company Name *" value={formData.company_name} onChange={e => setFormData(p => ({ ...p, company_name: e.target.value }))} required maxLength={100} />
            <Input placeholder="Job Role (e.g. SDE-1) *" value={formData.job_role} onChange={e => setFormData(p => ({ ...p, job_role: e.target.value }))} required maxLength={100} />
            <Input placeholder="Package (LPA) — optional" value={formData.package_lpa} onChange={e => setFormData(p => ({ ...p, package_lpa: e.target.value }))} maxLength={20} />
            <Input placeholder="https://www.linkedin.com/in/your-name *" value={formData.linkedin_url} onChange={e => setFormData(p => ({ ...p, linkedin_url: e.target.value }))} required type="url" maxLength={500} />
            <Textarea placeholder="Your story in 150 words *" value={formData.story} onChange={e => setFormData(p => ({ ...p, story: e.target.value }))} required maxLength={1000} rows={4} />
            <Button type="submit" disabled={submitting} className="w-full btn-neon">
              {submitting ? "Submitting..." : "Submit Story"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
