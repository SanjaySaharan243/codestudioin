import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Flame, Target, TrendingUp, BookOpen, ArrowRight } from "lucide-react";

export const PlacementReadiness = () => {
  const { user, userProfile } = useAuth();
  const [solved, setSolved] = useState(0);
  const [thisWeek, setThisWeek] = useState(0);
  const [quizPct, setQuizPct] = useState(0);
  const streak = Number(localStorage.getItem("cs-streak") || 0);
  const lastModule = localStorage.getItem("cs-last-module") || "DSA Foundations";

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: prog } = await supabase
        .from("problem_progress")
        .select("solved_at")
        .eq("firebase_uid", user.id);
      const total = prog?.length ?? 0;
      setSolved(total);
      const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
      setThisWeek((prog ?? []).filter((p) => new Date(p.solved_at).getTime() > weekAgo).length);

      const { data: quiz } = await supabase
        .from("assessment_results")
        .select("percentage")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      setQuizPct(quiz?.percentage ?? 0);
    })();
  }, [user]);

  const modulesVisited = 3; // placeholder, localStorage tracked elsewhere
  const readiness = Math.min(
    100,
    Math.round((solved / 450) * 40 + (quizPct / 100) * 30 + (modulesVisited / 14) * 30)
  );
  const ringColor = readiness >= 70 ? "text-emerald-500" : readiness >= 40 ? "text-yellow-500" : "text-red-500";

  if (!user) {
    return (
      <section className="py-12 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <div className="glass-card reveal-3d rounded-2xl p-8 text-center">
            <Target className="w-10 h-10 text-primary mx-auto mb-3" />
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              See your placement readiness score
            </h3>
            <p className="text-muted-foreground mb-5">
              Take our free assessment to see where you stand. 8,400+ students have tried it.
            </p>
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 btn-gradient-neon px-6 py-3 rounded-full text-white font-bold"
            >
              Start Free Assessment <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const firstName = (userProfile?.name || user.email?.split("@")[0] || "there").split(" ")[0];

  return (
    <section className="py-12 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="glass-card reveal-3d rounded-2xl p-6 md:p-8">
          <h3 className="font-display font-bold text-2xl text-foreground mb-1">
            Welcome back, {firstName}. <span className="text-muted-foreground font-normal text-lg">Here's your status.</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="flex flex-col items-center">
              <div className={`relative w-20 h-20 rounded-full flex items-center justify-center mb-2 ${ringColor}`}>
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
                  <circle
                    cx="18" cy="18" r="16" fill="none"
                    stroke="currentColor" strokeWidth="3"
                    strokeDasharray={`${readiness} 100`}
                    pathLength={100}
                    strokeLinecap="round"
                  />
                </svg>
                <span className={`text-lg font-bold ${ringColor}`}>{readiness}%</span>
              </div>
              <span className="text-xs text-muted-foreground text-center">Placement Readiness</span>
            </div>

            <div className="flex flex-col items-center text-center">
              <Flame className="w-8 h-8 text-orange-500 mb-2" />
              <span className="font-bold text-foreground">{streak} day streak</span>
              <span className="text-xs text-muted-foreground">Keep going</span>
            </div>

            <div className="flex flex-col items-center text-center">
              <TrendingUp className="w-8 h-8 text-emerald-500 mb-2" />
              <span className="font-bold text-foreground">{thisWeek} this week</span>
              <span className="text-xs text-muted-foreground">Problems solved</span>
            </div>

            <div className="flex flex-col items-center text-center">
              <BookOpen className="w-8 h-8 text-primary mb-2" />
              <Link to="/dsa-sheets" className="font-bold text-foreground text-sm hover:text-primary truncate max-w-[140px]">
                {lastModule}
              </Link>
              <span className="text-xs text-muted-foreground">Continue →</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
