import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getPersonaPath, getRoadmapCard } from "@/data/roadmapCatalog";
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, Target, Sparkles } from "lucide-react";

const PathDetail = () => {
  const { slug = "" } = useParams();
  const path = getPersonaPath(slug);

  if (!path) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-3">Path not found</h1>
          <Link to="/roadmaps" className="text-primary underline">Back to roadmaps</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const Icon = path.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className={`absolute inset-0 ${path.bgColor} opacity-40`} />
          <div className="max-w-5xl mx-auto px-4 py-14 relative z-10">
            <Link to="/roadmaps" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="w-4 h-4" /> All paths
            </Link>
            <div className="flex items-start gap-5">
              <div className={`w-20 h-20 rounded-2xl ${path.bgColor} flex items-center justify-center border ${path.borderColor} hover-scale animate-fade-in`}>
                <Icon className={`w-10 h-10 ${path.color} animate-pulse-glow`} />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">{path.title}</h1>
                <p className="text-lg text-muted-foreground max-w-3xl">{path.tagline}</p>
                <div className="inline-flex items-center gap-2 mt-4 px-3 py-1.5 rounded-full bg-card border border-border text-sm">
                  <Clock className={`w-4 h-4 ${path.color}`} />
                  <span className="text-foreground font-medium">Timeline: {path.timeline}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-10">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-lg text-foreground leading-relaxed">{path.overview}</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {path.recommended.map((r) => (
                <span key={r} className={`px-3 py-1.5 text-xs rounded-full ${path.bgColor} ${path.color} font-medium border ${path.borderColor}`}>
                  {r}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="py-12 border-t border-border">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 flex items-center gap-2">
              <Target className={`w-6 h-6 ${path.color}`} /> Your milestones
            </h2>
            <div className="space-y-4">
              {path.milestones.map((m, i) => (
                <div key={i} className="relative pl-12">
                  <div className={`absolute left-0 top-1 w-9 h-9 rounded-full ${path.bgColor} ${path.color} flex items-center justify-center font-bold border ${path.borderColor}`}>
                    {i + 1}
                  </div>
                  {i < path.milestones.length - 1 && (
                    <div className="absolute left-[17px] top-11 bottom-0 w-0.5 bg-border" />
                  )}
                  <div className="p-5 rounded-2xl bg-card border border-border mb-4">
                    <h3 className="font-bold text-foreground text-lg mb-1">{m.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{m.description}</p>
                    <ul className="space-y-1.5">
                      {m.tasks.map((t, ti) => (
                        <li key={ti} className="flex items-start gap-2 text-sm text-foreground">
                          <CheckCircle2 className={`w-4 h-4 ${path.color} mt-0.5 flex-shrink-0`} />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className="py-12 border-t border-border bg-secondary/20">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
              <Sparkles className={`w-6 h-6 ${path.color}`} /> Outcomes by the end
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {path.outcomes.map((o, i) => (
                <div key={i} className="p-4 rounded-xl bg-card border border-border flex items-start gap-3">
                  <CheckCircle2 className={`w-5 h-5 ${path.color} mt-0.5`} />
                  <span className="text-sm text-foreground">{o}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related roadmaps */}
        {path.relatedRoadmaps.length > 0 && (
          <section className="py-12 border-t border-border">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">Roadmaps for this path</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {path.relatedRoadmaps.map((rs) => {
                  const r = getRoadmapCard(rs);
                  if (!r) return null;
                  const RI = r.icon;
                  return (
                    <Link key={rs} to={`/roadmaps/card/${r.slug}`} className={`p-5 rounded-2xl border ${r.borderColor} bg-card hover:border-primary/60 transition group`}>
                      <RI className={`w-7 h-7 ${r.color} mb-3 group-hover:scale-110 transition-transform`} />
                      <h3 className="font-bold text-foreground mb-1">{r.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">{r.description}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-14 border-t border-border">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">Ready to start?</h2>
            <p className="text-muted-foreground mb-6">Jump straight into the content built for this path.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {path.ctaLinks.map((c) => (
                <Link key={c.href} to={c.href} className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition inline-flex items-center gap-2">
                  {c.label} <ArrowRight className="w-4 h-4" />
                </Link>
              ))}
              <Link to="/premium-vault" className="px-6 py-3 rounded-xl border border-border text-foreground font-bold hover:border-primary/50 transition">
                Explore Premium Vault
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PathDetail;
