import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { Trophy, Linkedin, Search, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Story {
  id: string;
  name: string;
  college_name: string;
  company_name: string;
  job_role: string;
  package_lpa: string | null;
  linkedin_url: string;
  story: string;
  created_at: string;
}

const filters = ["All", "FAANG", "Product", "Service", "Startup"];
const faangCompanies = ["Google", "Amazon", "Apple", "Netflix", "Meta", "Microsoft", "Facebook"];
const serviceCompanies = ["TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "HCL", "Deloitte", "Capgemini"];

const SuccessStories = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStories = async () => {
      const { data } = await supabase
        .from("success_stories")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false });
      setStories((data as Story[]) || []);
      setLoading(false);
    };
    fetchStories();
  }, []);

  const filtered = stories.filter(s => {
    const matchSearch = !search || s.company_name.toLowerCase().includes(search.toLowerCase()) || s.college_name.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;
    if (filter === "All") return true;
    if (filter === "FAANG") return faangCompanies.some(c => s.company_name.toLowerCase().includes(c.toLowerCase()));
    if (filter === "Service") return serviceCompanies.some(c => s.company_name.toLowerCase().includes(c.toLowerCase()));
    if (filter === "Startup") return !faangCompanies.some(c => s.company_name.toLowerCase().includes(c.toLowerCase())) && !serviceCompanies.some(c => s.company_name.toLowerCase().includes(c.toLowerCase()));
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Student <span className="gradient-text">Success Stories</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Real placement stories from students who used CodeStudio to crack top companies
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-4 mb-8 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.map(f => (
                <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" onClick={() => setFilter(f)}>
                  {f}
                </Button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search company or college" value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12 text-muted-foreground">Loading stories...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Be the first to share your placement story!</h3>
              <p className="text-muted-foreground mb-4">Inspire the next batch of students.</p>
              <Button asChild><a href="/">Submit Your Story →</a></Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(story => (
                <div key={story.id} className="feature-card-glass rounded-2xl p-6 border border-border">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                      {story.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{story.name}</h4>
                      <p className="text-xs text-muted-foreground">{story.college_name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">{story.company_name}</span>
                    <span className="text-xs text-muted-foreground">{story.job_role}</span>
                    {story.package_lpa && <span className="text-xs font-bold text-neon-green">₹{story.package_lpa} LPA</span>}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-4">{story.story}</p>
                  <a href={story.linkedin_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                    <Linkedin className="w-3 h-3" /> Verified on LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default SuccessStories;
