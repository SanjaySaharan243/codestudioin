import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ResourceCard } from "@/components/ResourceCard";
import { freeResources, premiumResources } from "@/data/resources";
import { Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState<"free" | "premium">("free");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const freeTags = useMemo(() => {
    const tags = new Set<string>();
    freeResources.forEach((r) => r.tags.forEach((t) => tags.add(t)));
    return Array.from(tags);
  }, []);

  const premiumCategories = useMemo(() => {
    const cats = new Set<string>();
    premiumResources.forEach((r) => cats.add(r.category));
    return Array.from(cats);
  }, []);

  const filteredFreeResources = useMemo(() => {
    return freeResources.filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.benefit.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag = !selectedTag || resource.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [searchQuery, selectedTag]);

  const filteredPremiumResources = useMemo(() => {
    return premiumResources.filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedTag || resource.category === selectedTag;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedTag]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Curated <span className="gradient-text">Resources</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Handpicked free and premium resources to accelerate your developer journey.
          </p>
        </div>
      </section>

      {/* Tabs & Filters */}
      <section className="py-6 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col gap-4">
            {/* Tabs */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setSelectedTab("free");
                  setSelectedTag(null);
                }}
                className={cn(
                  "px-6 py-2 rounded-full font-medium transition-all",
                  selectedTab === "free"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                Free Resources
              </button>
              <button
                onClick={() => {
                  setSelectedTab("premium");
                  setSelectedTag(null);
                }}
                className={cn(
                  "px-6 py-2 rounded-full font-medium transition-all inline-flex items-center gap-2",
                  selectedTab === "premium"
                    ? "bg-gradient-to-r from-primary to-blue-500 text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                <Sparkles className="w-4 h-4" />
                Premium
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center">
              {/* Search */}
              <div className="relative flex-1 w-full md:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedTag(null)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-full border transition-colors",
                    !selectedTag
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary text-muted-foreground border-border hover:border-primary"
                  )}
                >
                  All
                </button>
                {(selectedTab === "free" ? freeTags : premiumCategories).slice(0, 8).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                    className={cn(
                      "px-3 py-1.5 text-sm rounded-full border transition-colors",
                      selectedTag === tag
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-secondary text-muted-foreground border-border hover:border-primary"
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {selectedTab === "free" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFreeResources.map((resource, idx) => (
                <ResourceCard
                  key={idx}
                  title={resource.title}
                  benefit={resource.benefit}
                  tags={resource.tags}
                  url={resource.url}
                  source={resource.source}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPremiumResources.map((resource, idx) => (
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
          )}

          {(selectedTab === "free" ? filteredFreeResources : filteredPremiumResources).length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No resources found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Premium CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-4">
            Want Access to Everything?
          </h2>
          <p className="text-muted-foreground mb-8">
            Get lifetime access to all premium resources, projects, and interview kits.
          </p>
          <a
            href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
            target="_blank" rel="noopener noreferrer"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            <Sparkles className="w-5 h-5" />
            Unlock Premium Vault
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Resources;
