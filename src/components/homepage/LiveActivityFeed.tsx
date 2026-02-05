import { useEffect, useState } from "react";

interface Activity {
  id: number;
  name: string;
  action: string;
  detail: string;
  time: string;
  avatarColor: string;
  avatarInitial: string;
  isStreak?: boolean;
  isBadge?: boolean;
}

const activities: Activity[] = [
  {
    id: 1,
    name: "Rahul Kumar",
    action: "solved",
    detail: "Two Sum Problem",
    time: "2m ago",
    avatarColor: "bg-blue-500",
    avatarInitial: "R",
  },
  {
    id: 2,
    name: "Priya Shah",
    action: "hit",
    detail: "14-day streak! 🔥",
    time: "5m ago",
    avatarColor: "bg-purple-500",
    avatarInitial: "P",
    isStreak: true,
  },
  {
    id: 3,
    name: "Amit Verma",
    action: "solved",
    detail: "Binary Search",
    time: "8m ago",
    avatarColor: "bg-green-500",
    avatarInitial: "A",
  },
  {
    id: 4,
    name: "Sneha Roy",
    action: "unlocked",
    detail: "Arrays Master badge",
    time: "11m ago",
    avatarColor: "bg-orange-500",
    avatarInitial: "S",
    isBadge: true,
  },
  {
    id: 5,
    name: "Arjun Singh",
    action: "solved",
    detail: "Longest Substring",
    time: "15m ago",
    avatarColor: "bg-pink-500",
    avatarInitial: "A",
  },
  {
    id: 6,
    name: "Neha Patel",
    action: "completed",
    detail: "DP Level 1",
    time: "18m ago",
    avatarColor: "bg-cyan-500",
    avatarInitial: "N",
  },
  {
    id: 7,
    name: "Vikash Jain",
    action: "solved",
    detail: "Merge Sort",
    time: "22m ago",
    avatarColor: "bg-indigo-500",
    avatarInitial: "V",
  },
  {
    id: 8,
    name: "Ananya Gupta",
    action: "hit",
    detail: "30-day streak! 🔥",
    time: "25m ago",
    avatarColor: "bg-rose-500",
    avatarInitial: "A",
    isStreak: true,
  },
];

export const LiveActivityFeed = () => {
  const [visibleActivities, setVisibleActivities] = useState(activities.slice(0, 5));
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % activities.length;
        const endIndex = Math.min(nextIndex + 5, activities.length);
        const newActivities = activities.slice(nextIndex, endIndex);
        
        // If we need more items to fill 5, wrap around
        if (newActivities.length < 5) {
          newActivities.push(...activities.slice(0, 5 - newActivities.length));
        }
        
        setVisibleActivities(newActivities);
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card-hero rounded-2xl p-6 shadow-2xl w-full max-w-md">
      <div className="flex items-center gap-2 mb-5">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
        <h3 className="text-white font-semibold text-lg">Live Activity</h3>
      </div>

      <div className="space-y-3 overflow-hidden">
        {visibleActivities.map((activity, index) => (
          <div
            key={`${activity.id}-${currentIndex}-${index}`}
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div
              className={`w-9 h-9 rounded-full ${activity.avatarColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
            >
              {activity.avatarInitial}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/90 text-sm truncate">
                <span className="font-medium">{activity.name}</span>{" "}
                <span className="text-white/60">{activity.action}</span>{" "}
                <span className={activity.isStreak || activity.isBadge ? "text-yellow-400" : "text-primary"}>
                  {activity.detail}
                </span>
              </p>
              <p className="text-white/40 text-xs mt-0.5">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};