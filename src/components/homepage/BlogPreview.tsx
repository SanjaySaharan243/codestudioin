import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, Eye, Share2, Linkedin, MessageCircle, Twitter } from "lucide-react";
import { blogPosts, BlogPost } from "@/data/blogPosts";

const FILTERS = ["All", "DSA", "Career", "Interview Prep", "Web Development"] as const;

function shareUrl(post: BlogPost): string {
  if (typeof window === "undefined") return "";
  return post.externalUrl || `${window.location.origin}/blog/${post.slug}`;
}

const ShareRow = ({ post }: { post: BlogPost }) => {
  const url = encodeURIComponent(shareUrl(post));
  const text = encodeURIComponent(post.title);
  const stop = (e: React.MouseEvent) => e.preventDefault();
  return (
    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border" onClick={stop}>
      <a target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
        className="p-1.5 rounded-full hover:bg-secondary text-muted-foreground hover:text-[#0A66C2]" aria-label="Share on LinkedIn">
        <Linkedin className="w-3.5 h-3.5" />
      </a>
      <a target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${text}%20${url}`}
        className="p-1.5 rounded-full hover:bg-secondary text-muted-foreground hover:text-emerald-500" aria-label="Share on WhatsApp">
        <MessageCircle className="w-3.5 h-3.5" />
      </a>
      <a target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${text}&url=${url}`}
        className="p-1.5 rounded-full hover:bg-secondary text-muted-foreground hover:text-sky-500" aria-label="Share on Twitter">
        <Twitter className="w-3.5 h-3.5" />
      </a>
      <button
        onClick={(e) => { e.preventDefault(); navigator.share?.({ url: shareUrl(post), title: post.title }).catch(() => {}); }}
        className="p-1.5 rounded-full hover:bg-secondary text-muted-foreground hover:text-primary ml-auto" aria-label="Share">
        <Share2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

const Avatar = ({ name }: { name: string }) => {
  const initials = name.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase() || "CS";
  return (
    <div className="w-6 h-6 rounded-full bg-primary/15 text-primary text-[10px] font-bold flex items-center justify-center">
      {initials}
    </div>
  );
};

const categoryGradient: Record<string, string> = {
  DSA: "from-blue-500 to-cyan-500",
  Career: "from-emerald-500 to-teal-500",
  "Interview Prep": "from-purple-500 to-pink-500",
  "Web Development": "from-orange-500 to-amber-500",
  "Machine Learning": "from-violet-500 to-fuchsia-500",
  "System Design": "from-rose-500 to-red-500",
  "Core CS": "from-indigo-500 to-blue-500",
  Projects: "from-yellow-500 to-orange-500",
};

export function BlogPreview() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const sorted = useMemo(
    () => [...blogPosts].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)),
    []
  );
  const filtered = filter === "All" ? sorted : sorted.filter((p) => p.category === filter);
  const [featured, ...rest] = filtered;
  const cards = rest.slice(0, 3);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 reveal-3d">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground mb-3">
            From the <span className="gradient-text">CodeStudio Blog</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Placement tips, DSA patterns, and interview experiences — straight from the team.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                filter === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Featured */}
        {featured && (
          <Link
            to={featured.externalUrl || `/blog/${featured.slug}`}
            target={featured.externalUrl ? "_blank" : undefined}
            className="glass-card tilt-card reveal-3d rounded-2xl overflow-hidden grid md:grid-cols-[280px_1fr] mb-8 hover:border-primary/40 transition-colors block"
          >
            <div className={`h-40 md:h-full bg-gradient-to-br ${categoryGradient[featured.category] || "from-primary to-blue-500"} flex items-center justify-center`}>
              <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-amber-500 text-white text-[10px] font-bold">
                Featured
              </span>
              <span className="text-white font-display font-bold text-3xl opacity-50">{featured.category}</span>
            </div>
            <div className="p-6">
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary border border-primary/30">
                {featured.category}
              </span>
              <h3 className="font-display font-bold text-2xl text-foreground mt-3 mb-2">{featured.title}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{featured.excerpt}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <Avatar name={featured.author.name} />
                <span>{featured.author.name}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.readTime}</span>
                <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{(1000 + Number(featured.id) * 137).toLocaleString()} views</span>
              </div>
            </div>
          </Link>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {cards.map((post, i) => (
            <Link
              key={post.id}
              to={post.externalUrl || `/blog/${post.slug}`}
              target={post.externalUrl ? "_blank" : undefined}
              className="glass-card tilt-card reveal-3d rounded-2xl p-6 group block"
              data-delay={i}
            >
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary border border-primary/30">
                {post.category}
              </span>
              <h3 className="font-display font-bold text-lg text-foreground mt-3 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Avatar name={post.author.name} />
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.publishedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                <span className="flex items-center gap-1 ml-auto"><Eye className="w-3 h-3" />{(800 + Number(post.id) * 211).toLocaleString()}</span>
              </div>
              <ShareRow post={post} />
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
