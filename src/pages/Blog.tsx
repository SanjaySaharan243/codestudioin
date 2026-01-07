import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { blogArticles } from "@/data/problems";
import { BookOpen, ExternalLink, Calendar, ArrowRight, Clock } from "lucide-react";

const featuredArticles = [
  {
    title: "How to Crack DSA Interviews in 3 Months: Complete Roadmap",
    excerpt: "If you're preparing for tech interviews at companies like Google, Amazon, Microsoft, or any product-based company, you know that Data Structures and Algorithms are the key to success. This comprehensive guide breaks down exactly what you need to study.",
    url: "https://medium.com/@sanjaysaharan243/how-to-crack-dsa-interviews-in-3-months-complete-roadmap",
    date: "Jan 2026",
    readTime: "12 min read",
    tags: ["DSA", "Interview Prep", "Career"],
  },
  {
    title: "What Is Machine Learning? Explained for Absolute Beginners",
    excerpt: "If you've ever used Netflix recommendations, asked Siri a question, or unlocked your phone with your face, you've experienced Machine Learning in action. This beginner-friendly guide explains ML concepts without the jargon.",
    url: "https://medium.com/@sanjaysaharan243/what-is-machine-learning-explained-for-absolute-beginners",
    date: "Jan 2026",
    readTime: "8 min read",
    tags: ["Machine Learning", "AI", "Beginners"],
  },
];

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

      {/* Featured Articles */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded-full" />
            Featured Articles
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredArticles.map((article, idx) => (
              <a
                key={idx}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30 hover:border-primary/60 transition-all"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {article.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 text-primary">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded-full" />
            All Articles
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
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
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
