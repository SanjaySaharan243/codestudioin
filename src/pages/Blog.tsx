import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { blogArticles } from "@/data/problems";
import { BookOpen, ExternalLink, Calendar, ArrowRight } from "lucide-react";

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            CodeStudio <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Tips, guides, and insights for your tech career journey.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <a
            href="https://medium.com/@sanjaysaharan243"
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30 hover:border-primary/60 transition-all"
          >
            <div className="flex items-center gap-2 text-sm text-primary mb-4">
              <Calendar className="w-4 h-4" />
              Featured
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
              How to Crack DSA Interviews in 3 Months
            </h2>
            <p className="text-muted-foreground mb-6">
              A complete roadmap for mastering Data Structures and Algorithms, from choosing the right resources to building a consistent practice routine.
            </p>
            <div className="inline-flex items-center gap-2 text-primary">
              Read on Medium
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8">
            Latest Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogArticles.map((article, idx) => (
              <a
                key={idx}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover"
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <Calendar className="w-3 h-3" />
                  {article.date}
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm text-primary">
                  Read More
                  <ExternalLink className="w-3 h-3" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Follow for More Content
          </h2>
          <p className="text-muted-foreground mb-6">
            Subscribe to our Medium blog for weekly tips and guides.
          </p>
          <a
            href="https://medium.com/@sanjaysaharan243"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Follow on Medium
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
