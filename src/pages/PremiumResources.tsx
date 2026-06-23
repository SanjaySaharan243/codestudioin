import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ResourceCard } from "@/components/ResourceCard";
import { premiumResources } from "@/data/resources";
import { Search, Sparkles, Crown, Star, Zap, Gift } from "lucide-react";
import { cn } from "@/lib/utils";

const PremiumResourcesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    premiumResources.forEach((r) => cats.add(r.category));
    return Array.from(cats);
  }, []);

  const filteredResources = useMemo(() => {
    return premiumResources.filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || resource.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const freeResources = filteredResources.filter(r => r.price === "FREE");
  const paidResources = filteredResources.filter(r => r.price !== "FREE");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/30 blur-[150px] rounded-full animate-pulse-glow" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary mb-6">
            <Crown className="w-4 h-4" />
            <span className="text-sm font-medium">Exclusive Premium Content</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Premium <span className="gradient-text">Resources</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Curated premium courses, cheat sheets, interview kits, and career resources 
            to accelerate your journey from student to software engineer.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{premiumResources.length}+</div>
              <div className="text-sm text-muted-foreground">Premium Resources</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{categories.length}</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{freeResources.length}</div>
              <div className="text-sm text-muted-foreground">Free Resources</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search premium resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-full border transition-colors",
                  !selectedCategory
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-muted-foreground border-border hover:border-primary"
                )}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-full border transition-colors",
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary text-muted-foreground border-border hover:border-primary"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Free Resources Section */}
      {freeResources.length > 0 && (
        <section className="py-12 bg-gradient-to-b from-green-500/5 to-transparent">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-green-500/10">
                <Gift className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground">Free Resources</h2>
                <p className="text-muted-foreground">Premium quality, zero cost</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {freeResources.map((resource, idx) => (
                <ResourceCard
                  key={idx}
                  title={resource.title}
                  benefit={resource.description}
                  tags={[resource.category]}
                  url={resource.link}
                  source="Topmate"
                  isPremium
                  price={resource.price}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Paid Resources Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-primary/10">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground">Premium Resources</h2>
              <p className="text-muted-foreground">Invest in your career growth</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paidResources.map((resource, idx) => (
              <ResourceCard
                key={idx}
                title={resource.title}
                benefit={resource.description}
                tags={[resource.category]}
                url={resource.link}
                source={resource.link.includes("topmate") ? "Topmate" : "SuperProfile"}
                isPremium
                price={resource.price}
              />
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No resources found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Category Highlights */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-12">
            Resources by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const count = premiumResources.filter(r => r.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="p-4 rounded-xl bg-card border border-border hover:border-primary transition-all group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Star className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{count}</span>
                  </div>
                  <h3 className="font-medium text-foreground text-left">{cat}</h3>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium Vault CTA */}
      <section className="py-16 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">Ultimate Bundle</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-4">
            Want Everything in One Place?
          </h2>
          <p className="text-muted-foreground mb-8">
            Get lifetime access to all premium resources, projects, interview kits, and exclusive content.
          </p>
          <a
            href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
            target="_blank" rel="noopener noreferrer"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            <Crown className="w-5 h-5" />
            Unlock Premium Vault
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PremiumResourcesPage;
