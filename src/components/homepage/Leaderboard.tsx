import { Trophy, Medal, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const rankColors = ["text-amber-500", "text-gray-400", "text-orange-600"];
const rankLabels = ["Gold", "Silver", "Bronze"];

const leaderboardData = [
  { rank: 1, name: "Aarav Singh", college: "IIT Delhi", solved: 47, streak: 12 },
  { rank: 2, name: "Sneha Gupta", college: "NIT Warangal", solved: 43, streak: 9 },
  { rank: 3, name: "Rohan Mehta", college: "BITS Pilani", solved: 41, streak: 11 },
  { rank: 4, name: "Kavya Nair", college: "VIT Vellore", solved: 38, streak: 7 },
  { rank: 5, name: "Vikram Joshi", college: "IIIT Hyderabad", solved: 36, streak: 8 },
  { rank: 6, name: "Ananya Das", college: "NIT Trichy", solved: 34, streak: 6 },
  { rank: 7, name: "Karthik R", college: "SRM Chennai", solved: 32, streak: 5 },
  { rank: 8, name: "Ishita Sharma", college: "DTU Delhi", solved: 30, streak: 4 },
  { rank: 9, name: "Manish Yadav", college: "NIT Surathkal", solved: 28, streak: 6 },
  { rank: 10, name: "Pooja Reddy", college: "CBIT Hyderabad", solved: 26, streak: 3 },
];

export const Leaderboard = () => {
  return (
    <section className="py-20 bg-secondary/30 dark:bg-[#0A0E1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            Leaderboard
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Top Performers This Week
          </h2>
          <p className="text-muted-foreground text-lg">Solve daily challenges to climb the board</p>
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-card border border-border overflow-hidden">
          <div className="grid grid-cols-[50px_1fr_1fr_80px_60px] md:grid-cols-[60px_1fr_1fr_100px_80px] gap-2 px-4 py-3 bg-secondary/50 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <span>Rank</span>
            <span>Student</span>
            <span className="hidden sm:block">College</span>
            <span className="text-center">Solved</span>
            <span className="text-center">Streak</span>
          </div>
          {leaderboardData.map((row) => (
            <div key={row.rank} className="grid grid-cols-[50px_1fr_1fr_80px_60px] md:grid-cols-[60px_1fr_1fr_100px_80px] gap-2 px-4 py-3 border-t border-border items-center hover:bg-secondary/30 transition-colors">
              <span className="font-bold text-sm">
                {row.rank <= 3 ? (
                  <Medal className={`w-5 h-5 ${rankColors[row.rank - 1]}`} />
                ) : (
                  <span className="text-muted-foreground">#{row.rank}</span>
                )}
              </span>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                  {row.name[0]}
                </div>
                <span className="text-sm font-medium text-foreground truncate">{row.name}</span>
              </div>
              <span className="text-xs text-muted-foreground hidden sm:block truncate">{row.college}</span>
              <span className="text-sm font-semibold text-center text-foreground">{row.solved}</span>
              <span className="text-xs text-center text-primary font-medium">{row.streak}d</span>
            </div>
          ))}
          {/* User's Row */}
          <div className="grid grid-cols-[50px_1fr_1fr_80px_60px] md:grid-cols-[60px_1fr_1fr_100px_80px] gap-2 px-4 py-3 border-t-2 border-primary/20 bg-primary/5 items-center">
            <span className="text-sm text-muted-foreground">—</span>
            <span className="text-sm text-muted-foreground">Your Rank: Not on board yet</span>
            <span className="hidden sm:block" />
            <span className="text-sm text-center text-muted-foreground">0</span>
            <span className="text-xs text-center text-muted-foreground">0d</span>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link to="/dsa-practice" className="inline-flex items-center gap-2 text-primary hover:underline font-medium text-sm">
            Solve Daily Challenges to Climb the Board <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
