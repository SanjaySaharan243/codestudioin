import { useEffect, useState } from "react";
import { Crown, Sparkles, BookOpen, Download, Briefcase, Code, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Activity {
  id: number;
  name: string;
  action: string;
  icon: LucideIcon;
  time: string;
  avatarColor: string;
  avatarInitial: string;
  highlight?: "gold" | "green" | "blue";
}

const firstNames = ["Aarav","Aditi","Akash","Amit","Ananya","Anjali","Arjun","Ayesha","Bhavya","Chirag","Deepak","Deepika","Divya","Gaurav","Harini","Harsh","Ishaan","Ishita","Jatin","Kavya","Karan","Kriti","Lakshmi","Manish","Megha","Mohit","Neha","Nisha","Nitin","Pallavi","Pooja","Priya","Rahul","Rajat","Ravi","Riya","Rohan","Rohit","Sakshi","Sandeep","Shreya","Simran","Sneha","Sonal","Suresh","Tanvi","Varun","Vikash","Vinay","Yash"];
const lastNames = ["Agarwal","Bansal","Chauhan","Das","Deshmukh","Gupta","Jain","Joshi","Kapoor","Kumar","Mehta","Mishra","Nair","Pandey","Patel","Rao","Reddy","Roy","Saxena","Shah","Sharma","Singh","Soni","Srivastava","Verma"];

const actions: { action: string; icon: LucideIcon; highlight: "gold" | "green" | "blue" }[] = [
  { action: "upgraded to Lifetime Access", icon: Crown, highlight: "gold" },
  { action: "joined Pro Growth plan", icon: Sparkles, highlight: "green" },
  { action: "completed DSA Mastery Course", icon: Trophy, highlight: "blue" },
  { action: "unlocked Premium Vault", icon: Crown, highlight: "gold" },
  { action: "finished SQL + DE track", icon: BookOpen, highlight: "green" },
  { action: "downloaded ATS Resume Kit", icon: Download, highlight: "blue" },
  { action: "completed 100 DSA Problems", icon: Code, highlight: "green" },
  { action: "accessed Interview Kit", icon: Briefcase, highlight: "blue" },
  { action: "completed ML Batch", icon: Trophy, highlight: "gold" },
  { action: "completed System Design Track", icon: BookOpen, highlight: "blue" },
  { action: "joined Quick Start plan", icon: Sparkles, highlight: "green" },
  { action: "finished Core CS subjects", icon: BookOpen, highlight: "blue" },
  { action: "downloaded Project Source Code", icon: Download, highlight: "green" },
  { action: "completed Aptitude Accelerator", icon: Trophy, highlight: "gold" },
  { action: "started LLD & HLD course", icon: Code, highlight: "blue" },
  { action: "upgraded to Pro Growth", icon: Crown, highlight: "gold" },
  { action: "completed 50 SQL Problems", icon: Code, highlight: "green" },
  { action: "accessed Hiring Alerts", icon: Briefcase, highlight: "blue" },
];

const avatarColors = ["bg-amber-500","bg-purple-500","bg-cyan-500","bg-orange-500","bg-pink-500","bg-green-500","bg-indigo-500","bg-rose-500","bg-teal-500","bg-violet-500","bg-fuchsia-500","bg-sky-500","bg-emerald-500","bg-blue-500","bg-red-500"];

// Seeded random for consistent but natural-looking data
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const activities: Activity[] = Array.from({ length: 55 }, (_, i) => {
  const r1 = seededRandom(i * 7 + 3);
  const r2 = seededRandom(i * 13 + 7);
  const r3 = seededRandom(i * 17 + 11);
  const firstName = firstNames[Math.floor(r1 * firstNames.length)];
  const lastName = lastNames[Math.floor(r2 * lastNames.length)];
  const act = actions[Math.floor(r3 * actions.length)];
  const minutes = Math.floor(2 + i * 1.8 + seededRandom(i * 23) * 3);
  const timeStr = minutes < 60 ? `${minutes}m ago` : `${Math.floor(minutes / 60)}h ago`;
  return {
    id: i + 1,
    name: `${firstName} ${lastName}`,
    action: act.action,
    icon: act.icon,
    time: timeStr,
    avatarColor: avatarColors[Math.floor(seededRandom(i * 31) * avatarColors.length)],
    avatarInitial: firstName[0],
    highlight: act.highlight,
  };
});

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
    <div className="rounded-2xl p-6 shadow-2xl w-full max-w-md bg-card border border-border">
      <div className="flex items-center gap-2 mb-5">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
        <h3 className="text-foreground font-semibold text-lg">Students Are Unlocking Premium Daily</h3>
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
