import { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { blogPosts, blogCategories, getFeaturedPosts, BlogCategory } from "@/data/blogPosts";
import { BookOpen, ExternalLink, Calendar, ArrowRight, Clock, User, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | "All">("All");
  
  const featuredPosts = getFeaturedPosts();
  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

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
            Tips, guides, and insights for your tech career journey. Learn from real experiences and stay updated with the latest in tech.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 border-y border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button
              variant={selectedCategory === "All" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("All")}
              className={selectedCategory === "All" ? "btn-neon" : ""}
            >
              All Posts
            </Button>
            {blogCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "btn-neon" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {selectedCategory === "All" && featuredPosts.length > 0 && (
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-display font-bold text-foreground mb-8 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded-full" />
              Featured Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <article key={post.id} className="group">
                  {post.externalUrl ? (
                    <a
                      href={post.externalUrl}
                      target="_blank" rel="noopener noreferrer"
                      rel="noopener noreferrer"
                      className="block p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30 hover:border-primary/60 transition-all h-full"
                    >
                      <ArticleContent post={post} formatDate={formatDate} isExternal />
                    </a>
                  ) : (
                    <Link
                      to={`/blog/${post.slug}`}
                      className="block p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30 hover:border-primary/60 transition-all h-full"
                    >
                      <ArticleContent post={post} formatDate={formatDate} />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded-full" />
            {selectedCategory === "All" ? "All Articles" : `${selectedCategory} Articles`}
          </h2>
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No articles found in this category yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article key={post.id} className="group">
                  {post.externalUrl ? (
                    <a
                      href={post.externalUrl}
                      target="_blank" rel="noopener noreferrer"
                      rel="noopener noreferrer"
                      className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover h-full"
                    >
                      <ArticleCardContent post={post} formatDate={formatDate} isExternal />
                    </a>
                  ) : (
                    <Link
                      to={`/blog/${post.slug}`}
                      className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover h-full"
                    >
                      <ArticleCardContent post={post} formatDate={formatDate} />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          )}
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
            target="_blank" rel="noopener noreferrer"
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

interface ArticleContentProps {
  post: typeof blogPosts[0];
  formatDate: (date: string) => string;
  isExternal?: boolean;
}

const ArticleContent = ({ post, formatDate, isExternal }: ArticleContentProps) => (
  <>
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary border border-primary/30">
        {post.category}
      </span>
      {post.tags.slice(0, 2).map((tag, i) => (
        <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
          {tag}
        </span>
      ))}
    </div>
    <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
      {post.title}
    </h3>
    <p className="text-muted-foreground mb-6 line-clamp-3">
      {post.excerpt}
    </p>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <User className="w-3 h-3" />
          {post.author.name}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {formatDate(post.publishedAt)}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {post.readTime}
        </span>
      </div>
      <span className="inline-flex items-center gap-2 text-primary">
        Read More
        {isExternal ? (
          <ExternalLink className="w-4 h-4" />
        ) : (
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        )}
      </span>
    </div>
  </>
);

const ArticleCardContent = ({ post, formatDate, isExternal }: ArticleContentProps) => (
  <>
    <div className="flex items-center gap-2 mb-3">
      <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary border border-primary/30">
        {post.category}
      </span>
    </div>
    <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
      {post.title}
    </h3>
    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
      {post.excerpt}
    </p>
    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
      <span className="flex items-center gap-1">
        <Calendar className="w-3 h-3" />
        {formatDate(post.publishedAt)}
      </span>
      <span className="flex items-center gap-1">
        <Clock className="w-3 h-3" />
        {post.readTime}
      </span>
    </div>
    <div className="flex items-center gap-2 text-sm text-primary">
      Read More
      {isExternal ? (
        <ExternalLink className="w-3 h-3" />
      ) : (
        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
      )}
    </div>
  </>
);

export default Blog;
