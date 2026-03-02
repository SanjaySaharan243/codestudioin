import { useEffect, useState } from "react";
import { Crown, Sparkles, BookOpen, Download, Briefcase, Code, Trophy } from "lucide-react";

interface Activity {
  id: number;
  name: string;
  action: string;
  icon: React.ElementType;
  time: string;
  avatarColor: string;
  avatarInitial: string;
  highlight?: "gold" | "green" | "blue";
}

const activities: Activity[] = [
  { id: 1, name: "Sneha Roy", action: "upgraded to Lifetime Access", icon: Crown, time: "2m ago", avatarColor: "bg-amber-500", avatarInitial: "S", highlight: "gold" },
  { id: 2, name: "Arjun Singh", action: "joined Pro Growth plan", icon: Sparkles, time: "5m ago", avatarColor: "bg-purple-500", avatarInitial: "A", highlight: "green" },
  { id: 3, name: "Neha Patel", action: "completed DSA Mastery Course", icon: Trophy, time: "8m ago", avatarColor: "bg-cyan-500", avatarInitial: "N", highlight: "blue" },
  { id: 4, name: "Vikash Jain", action: "unlocked Premium Vault", icon: Crown, time: "11m ago", avatarColor: "bg-orange-500", avatarInitial: "V", highlight: "gold" },
  { id: 5, name: "Ananya Gupta", action: "finished SQL + DE track", icon: BookOpen, time: "14m ago", avatarColor: "bg-pink-500", avatarInitial: "A", highlight: "green" },
  { id: 6, name: "Rahul Kumar", action: "downloaded ATS Resume Kit", icon: Download, time: "18m ago", avatarColor: "bg-green-500", avatarInitial: "R", highlight: "blue" },
  { id: 7, name: "Priya Sharma", action: "completed 100 DSA Problems", icon: Code, time: "22m ago", avatarColor: "bg-indigo-500", avatarInitial: "P", highlight: "green" },
  { id: 8, name: "Karan Mehta", action: "accessed Interview Kit", icon: Briefcase, time: "25m ago", avatarColor: "bg-rose-500", avatarInitial: "K", highlight: "blue" },
  { id: 9, name: "Riya Verma", action: "joined Pro Growth plan", icon: Sparkles, time: "28m ago", avatarColor: "bg-teal-500", avatarInitial: "R", highlight: "green" },
  { id: 10, name: "Amit Chauhan", action: "completed ML Batch", icon: Trophy, time: "32m ago", avatarColor: "bg-violet-500", avatarInitial: "A", highlight: "gold" },
  { id: 11, name: "Deepika Rao", action: "upgraded to Lifetime Access", icon: Crown, time: "35m ago", avatarColor: "bg-fuchsia-500", avatarInitial: "D", highlight: "gold" },
  { id: 12, name: "Manish Gupta", action: "completed System Design Track", icon: BookOpen, time: "38m ago", avatarColor: "bg-sky-500", avatarInitial: "M", highlight: "blue" },
];

const highlightClasses = {
  gold: "text-amber-500 dark:text-amber-400",
  green: "text-emerald-500 dark:text-emerald-400",
  blue: "text-primary",
};

export const LiveActivityFeed = () => {
  const [visibleActivities, setVisibleActivities] = useState(activities.slice(0, 5));
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % activities.length;
        const newActivities: Activity[] = [];
        for (let i = 0; i < 5; i++) {
          newActivities.push(activities[(nextIndex + i) % activities.length]);
        }
        setVisibleActivities(newActivities);
        return nextIndex;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl p-6 shadow-2xl w-full max-w-md bg-card border border-border dark:glass-card-hero">
      <div className="flex items-center gap-2 mb-5">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
        <h3 className="text-foreground font-semibold text-lg">Students Are Unlocking Premium Daily 🚀</h3>
      </div>

      <div className="space-y-3 overflow-hidden">
        {visibleActivities.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <div
              key={`${activity.id}-${currentIndex}-${index}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 dark:bg-white/5 border border-border dark:border-white/10 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-9 h-9 rounded-full ${activity.avatarColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 relative`}
              >
                {activity.avatarInitial}
                {activity.highlight === "gold" && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center">
                    <Crown className="w-2.5 h-2.5 text-white" />
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-foreground/90 text-sm truncate">
                  <span className="font-medium">{activity.name}</span>{" "}
                  <span className={highlightClasses[activity.highlight || "blue"]}>
                    {activity.action}
                  </span>
                </p>
                <p className="text-muted-foreground/60 text-xs mt-0.5">{activity.time}</p>
              </div>
              <Icon className={`w-4 h-4 flex-shrink-0 ${highlightClasses[activity.highlight || "blue"]}`} />
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-primary">1,200+</span> students unlocked this month
        </p>
      </div>
    </div>
  );
};
