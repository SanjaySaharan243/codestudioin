import { useState, useMemo } from "react";
import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ResourceCard } from "@/components/ResourceCard";
import { freeResources, premiumResources } from "@/data/resources";
import { Search, Sparkles, GraduationCap, ExternalLink } from "lucide-react";
import { freeAiCourses, freeAiCourseCategories } from "@/data/freeAiCourses";
import { cn } from "@/lib/utils";

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState<"free" | "premium" | "courses">("free");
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

  const filteredCourses = useMemo(() => {
    return freeAiCourses.filter((c) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q);
      const matchesCategory = !selectedTag || c.category === selectedTag;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedTag]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        eyebrow="Curated Resource Hub"
        badge="FREE"
        title="Curated"
        highlight="Resources"
        subtitle="Handpicked free and premium resources to accelerate your developer journey — sheets, notes, templates and tools."
        accent="violet"
      />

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
              <button
                onClick={() => {
                  setSelectedTab("courses");
                  setSelectedTag(null);
                }}
                className={cn(
                  "px-6 py-2 rounded-full font-medium transition-all inline-flex items-center gap-2",
                  selectedTab === "courses"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                <GraduationCap className="w-4 h-4" />
                Free AI/ML Courses ({freeAiCourses.length})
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
                {(selectedTab === "free" ? freeTags : selectedTab === "premium" ? premiumCategories : freeAiCourseCategories).slice(0, 13).map((tag) => (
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
          {selectedTab === "courses" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCourses.map((course, idx) => (
                <a
                  key={`${course.title}-${idx}`}
                  href={course.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary">
                      {course.category}
                    </span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-display font-bold text-foreground group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{course.instructor}</p>
                  {course.year && (
                    <p className="text-xs text-muted-foreground mt-auto">{course.year}</p>
                  )}
                </a>
              ))}
            </div>
          ) : selectedTab === "free" ? (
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

          {(selectedTab === "free"
            ? filteredFreeResources.length
            : selectedTab === "premium"
            ? filteredPremiumResources.length
            : filteredCourses.length) === 0 && (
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
            target="_blank"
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
