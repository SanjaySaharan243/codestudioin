import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Flame, Lock, ArrowRight, Tag, BarChart3 } from "lucide-react";

const todaysProblem = {
  title: "Two Sum",
  difficulty: "Easy" as const,
  topic: "Array",
  description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
  link: "https://leetcode.com/problems/two-sum/"
};

const tomorrowsProblem = {
  title: "Longest Substring Without Repeating Characters",
  difficulty: "Medium" as const,
  topic: "Sliding Window",
};

const difficultyColors = {
  Easy: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  Medium: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  Hard: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
};

export const DailyDSAChallenge = () => {
  const [streak, setStreak] = useState(3);
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      const diff = tomorrow.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Flame className="w-4 h-4" />
            Daily Challenge
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Today's DSA Challenge
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Solve one problem daily to build consistency. New challenge drops in <span className="text-primary font-semibold">{timeLeft}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Today's Problem */}
          <div className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                  <Flame className="w-3 h-3" />
                  Day {streak} Streak
                </div>
              </div>
              <span className="text-xs text-muted-foreground">Today</span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{todaysProblem.title}</h3>
            <div className="flex items-center gap-2 mb-4">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${difficultyColors[todaysProblem.difficulty]}`}>
                {todaysProblem.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground text-xs">
                <Tag className="w-3 h-3" />
                {todaysProblem.topic}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-6 line-clamp-2">{todaysProblem.description}</p>
            <a
              href={todaysProblem.link}
              target="_blank" rel="noopener noreferrer"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
            >
              Solve Now <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Tomorrow's Problem (Locked) */}
          <div className="relative p-6 rounded-2xl bg-card border border-border overflow-hidden">
            <div className="absolute inset-0 backdrop-blur-sm bg-background/60 z-10 flex flex-col items-center justify-center gap-4 p-6">
              <div className="p-3 rounded-full bg-primary/10">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground text-center font-medium">Tomorrow's Challenge</p>
              <Link
                to="/premium-vault"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
              >
                Unlock 450+ Problems <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="opacity-30">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-muted-foreground">Tomorrow</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{tomorrowsProblem.title}</h3>
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${difficultyColors[tomorrowsProblem.difficulty]}`}>
                  {tomorrowsProblem.difficulty}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground text-xs">
                  <Tag className="w-3 h-3" />
                  {tomorrowsProblem.topic}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            to="/dsa-practice"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            <BarChart3 className="w-4 h-4" />
            View All DSA Problems
          </Link>
        </div>
      </div>
    </section>
  );
};
