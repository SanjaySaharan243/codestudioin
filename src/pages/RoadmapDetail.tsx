import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Checkbox } from "@/components/ui/checkbox";
import { getRoadmap } from "@/data/roadmaps";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, CheckCircle2, Trophy } from "lucide-react";
import { toast } from "sonner";
import { useTrackView } from "@/hooks/useTrackView";

const diffColor: Record<string, string> = {
  Easy: "bg-emerald-500",
  Medium: "bg-yellow-500",
  Hard: "bg-red-500",
};

const STORAGE_KEY = (slug: string) => `roadmap-progress:${slug}`;

const RoadmapDetail = () => {
  const { slug = "" } = useParams();
  const { user } = useAuth();
  const roadmap = getRoadmap(slug);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  useTrackView("roadmap", roadmap ? slug : undefined, roadmap?.title);


  useEffect(() => {
    if (!roadmap) return;
    let cancelled = false;
    (async () => {
      const local = localStorage.getItem(STORAGE_KEY(slug));
      if (local) {
        try { if (!cancelled) setCompleted(new Set(JSON.parse(local))); } catch { /* noop */ }
      }
      if (user) {
        try {
          const { data } = await supabase
            .from("roadmap_progress" as any)
            .select("completed_keys")
            .eq("user_id", user.id)
            .eq("roadmap_slug", slug)
            .maybeSingle();
          const remote = (data as any)?.completed_keys as string[] | undefined;
          if (remote && !cancelled) {
            const merged = new Set<string>([...(local ? JSON.parse(local) : []), ...remote]);
            setCompleted(merged);
            localStorage.setItem(STORAGE_KEY(slug), JSON.stringify([...merged]));
          }
        } catch { /* offline-safe */ }
      }
      if (!cancelled) setLoaded(true);
    })();
    return () => { cancelled = true; };
  }, [slug, roadmap, user]);

  const totalTopics = useMemo(
    () => roadmap?.weeks.reduce((sum, w) => sum + w.topics.length, 0) ?? 0,
    [roadmap]
  );
  const pct = totalTopics === 0 ? 0 : Math.round((completed.size / totalTopics) * 100);

  const toggle = async (topicId: string) => {
    const next = new Set(completed);
    if (next.has(topicId)) next.delete(topicId); else next.add(topicId);
    setCompleted(next);
    const arr = [...next];
    localStorage.setItem(STORAGE_KEY(slug), JSON.stringify(arr));

    if (user) {
      try {
        await supabase.from("roadmap_progress" as any).upsert(
          { user_id: user.id, roadmap_slug: slug, completed_keys: arr },
          { onConflict: "user_id,roadmap_slug" }
        );
      } catch { /* offline-safe */ }
    }

    if (next.size === totalTopics && totalTopics > 0) {
      toast.success("Roadmap complete!");
    }
  };

  if (!roadmap) {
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 pt-28 pb-16">
        <Link to="/roadmaps" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="w-4 h-4" /> All roadmaps
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">{roadmap.title}</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">{roadmap.description}</p>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card border border-border">
            {pct === 100 ? <Trophy className="w-5 h-5 text-amber-500" /> : <CheckCircle2 className="w-5 h-5 text-primary" />}
            <div>
              <div className="text-xs text-muted-foreground">Progress</div>
              <div className="text-xl font-bold text-foreground">{pct}% <span className="text-sm font-normal text-muted-foreground">({completed.size}/{totalTopics})</span></div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {roadmap.weeks.map((week) => {
            const weekDone = week.topics.filter((t) => completed.has(t.id)).length;
            return (
              <section key={week.id} className="rounded-xl border border-border bg-card overflow-hidden">
                <header className="p-4 border-b border-border flex items-center justify-between bg-secondary/30">
                  <h2 className="font-semibold text-foreground">{week.title}</h2>
                  <span className="text-xs text-muted-foreground">{weekDone}/{week.topics.length} done</span>
                </header>
                <ul className="divide-y divide-border">
                  {week.topics.map((t) => {
                    const isDone = completed.has(t.id);
                    return (
                      <li key={t.id} className="flex items-center gap-3 p-3 hover:bg-secondary/30">
                        <Checkbox checked={isDone} onCheckedChange={() => toggle(t.id)} />
                        <span className={`flex-1 text-sm ${isDone ? "line-through text-muted-foreground" : "text-foreground"}`}>{t.title}</span>
                        <span className="text-xs text-muted-foreground">{t.time}</span>
                        <span className={`inline-block w-2 h-2 rounded-full ${diffColor[t.difficulty]}`} title={t.difficulty} />
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        {!user && loaded && (
          <p className="text-xs text-muted-foreground text-center mt-6">
            Progress saved on this device. <Link to="/auth" className="text-primary underline">Sign in</Link> to sync across devices.
          </p>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default RoadmapDetail;
