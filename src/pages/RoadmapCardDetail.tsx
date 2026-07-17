import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getRoadmapCard } from "@/data/roadmapCatalog";
import { ArrowLeft, ArrowRight, Clock, Target, BarChart3, CheckCircle2, BookOpen, Sparkles } from "lucide-react";

const RoadmapCardDetail = () => {
  const { slug = "" } = useParams();
  const card = getRoadmapCard(slug);

  if (!card) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-3">Roadmap not found</h1>
          <Link to="/roadmaps" className="text-primary underline">Back to roadmaps</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const Icon = card.icon;
  const totalTopics = card.syllabus.reduce((s, m) => s + m.topics.length, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className={`absolute inset-0 ${card.bgColor} opacity-40`} />
          <div className="max-w-5xl mx-auto px-4 py-14 relative z-10">
            <Link to="/roadmaps" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="w-4 h-4" /> All roadmaps
            </Link>
            <div className="flex items-start gap-5">
              <div className={`w-20 h-20 rounded-2xl ${card.bgColor} flex items-center justify-center border ${card.borderColor} animate-fade-in hover-scale`}>
                <Icon className={`w-10 h-10 ${card.color} animate-pulse-glow`} />
              </div>
              <div className="flex-1">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${card.bgColor} ${card.color} mb-2`}>{card.category}</span>
                <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">{card.title}</h1>
                <p className="text-lg text-muted-foreground max-w-3xl">{card.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
              {[
                { icon: Clock, label: "Duration", value: card.duration },
                { icon: BarChart3, label: "Difficulty", value: card.difficulty },
                { icon: Target, label: "Goal", value: card.goal },
                { icon: BookOpen, label: "Modules", value: `${card.syllabus.length} • ${totalTopics} topics` },
              ].map((s) => (
                <div key={s.label} className="p-4 rounded-xl bg-card border border-border">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <s.icon className="w-3.5 h-3.5" />{s.label}
                  </div>
                  <div className="font-bold text-foreground text-sm">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes */}
        {card.outcomes && card.outcomes.length > 0 && (
          <section className="py-12">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" /> What you'll achieve
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {card.outcomes.map((o, i) => (
                  <div key={i} className="p-5 rounded-xl bg-card border border-border">
                    <CheckCircle2 className={`w-5 h-5 ${card.color} mb-2`} />
                    <p className="text-sm text-foreground">{o}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Syllabus */}
        <section className="py-12 border-t border-border">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">Full Syllabus</h2>
            <p className="text-muted-foreground mb-8">Every module and topic in this roadmap.</p>
            <div className="space-y-4">
              {card.syllabus.map((mod, i) => (
                <div key={i} className={`rounded-2xl border ${card.borderColor} bg-card p-5`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-9 h-9 rounded-lg ${card.bgColor} ${card.color} flex items-center justify-center font-bold text-sm`}>
                      {i + 1}
                    </div>
                    <h3 className="font-bold text-foreground text-lg">{mod.title.replace(/^\d+\.\s*/, "")}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-12">
                    {mod.topics.map((t, ti) => (
                      <span key={ti} className="px-3 py-1 text-xs rounded-full bg-secondary border border-border text-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Prereq + Resources */}
        <section className="py-12 border-t border-border bg-secondary/20">
          <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="font-bold text-foreground mb-2">Prerequisites</h3>
              <p className="text-sm text-muted-foreground">{card.prereq}</p>
            </div>
            {card.resources && card.resources.length > 0 && (
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-bold text-foreground mb-3">Related resources</h3>
                <div className="space-y-2">
                  {card.resources.map((r) => (
                    <Link key={r.href} to={r.href} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition text-sm">
                      <span className="text-foreground font-medium">{r.label}</span>
                      <ArrowRight className={`w-4 h-4 ${card.color}`} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 border-t border-border">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
              Start learning today
            </h2>
            <p className="text-muted-foreground mb-6">
              Unlock the Premium Vault to get curated problems, quizzes, and mentor-crafted notes for every module.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link to="/premium-vault" className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition inline-flex items-center gap-2">
                Explore Premium Vault <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/roadmaps" className="px-8 py-3.5 rounded-xl border border-border text-foreground font-bold hover:border-primary/50 transition">
                Browse other roadmaps
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RoadmapCardDetail;
