import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Github, ExternalLink, Folder, Search, Sparkles } from "lucide-react";
import { aiMlProjects, webDevProjects, projectCategories, aiProjectGallery } from "@/data/projects";
import { cn } from "@/lib/utils";

const Projects = () => {
  const [selectedTab, setSelectedTab] = useState<"ai" | "web">("ai");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const currentProjects = selectedTab === "ai" ? aiMlProjects : webDevProjects;

  const filteredProjects = useMemo(() => {
    return currentProjects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [currentProjects, searchQuery, selectedCategory]);

  const difficultyColors: Record<string, string> = {
    Beginner: "badge-easy",
    Intermediate: "badge-medium",
    Advanced: "badge-hard",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Github className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Projects with <span className="gradient-text">Code</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore AI/ML projects and web development projects with complete source code.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-6 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col gap-4">
            {/* Main Tabs */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setSelectedTab("ai");
                  setSelectedCategory("All");
                }}
                className={cn(
                  "px-6 py-2 rounded-full font-medium transition-all",
                  selectedTab === "ai"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                AI & ML Projects (180+)
              </button>
              <button
                onClick={() => {
                  setSelectedTab("web");
                  setSelectedCategory("All");
                }}
                className={cn(
                  "px-6 py-2 rounded-full font-medium transition-all",
                  selectedTab === "web"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                Web Dev Projects (50+)
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center">
              {/* Search */}
              <div className="relative flex-1 w-full md:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {projectCategories.slice(0, 6).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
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
        </div>
      </section>

      {/* AI Project Gallery Featured Link */}
      {selectedTab === "ai" && (
        <section className="py-6 bg-gradient-to-br from-primary/10 to-blue-600/10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4">
            <a
              href={aiProjectGallery.url}
              target="_blank" rel="noopener noreferrer"
              rel="noopener noreferrer"
              className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-card border border-primary/30 hover:border-primary transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                    {aiProjectGallery.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{aiProjectGallery.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-primary font-medium">
                <span>View Gallery</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </a>
          </div>
        </section>
      )}

      {/* Source Link */}
      {selectedTab === "ai" && (
        <section className="py-4 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-sm text-muted-foreground">
              Source:{" "}
              <a
                href="https://github.com/ashishpatel26/500-AI-Machine-learning-Deep-learning-Computer-vision-NLP-Projects-with-code"
                target="_blank" rel="noopener noreferrer"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                GitHub Repository - 500+ AI/ML Projects
              </a>
            </p>
          </div>
        </section>
      )}

      {/* Projects Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank" rel="noopener noreferrer"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Folder className="w-5 h-5 text-primary" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <h3 className="font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-primary">{project.category}</span>
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs rounded border",
                      difficultyColors[project.difficulty] || "badge-medium"
                    )}
                  >
                    {project.difficulty}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No projects found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Want 500+ Projects with Source Code?
          </h2>
          <p className="text-muted-foreground mb-6">
            Get access to our complete project vault with GitHub repos and documentation.
          </p>
          <a
            href="https://topmate.io/codestudio/1746093"
            target="_blank" rel="noopener noreferrer"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            <Sparkles className="w-5 h-5" />
            Get 500+ Projects Bundle
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
