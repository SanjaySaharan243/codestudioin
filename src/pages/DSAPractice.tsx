import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProblemCard } from "@/components/ProblemCard";
import { dsaProblems } from "@/data/resources";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const DSAPractice = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);

  const topics = useMemo(() => {
    return Array.from(new Set(dsaProblems.map((p) => p.topic)));
  }, []);

  const difficulties = ["Easy", "Medium", "Hard"];

  const filteredProblems = useMemo(() => {
    return dsaProblems.filter((problem) => {
      const matchesSearch =
        problem.problem.toLowerCase().includes(searchQuery.toLowerCase()) ||
        problem.note.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTopic = !selectedTopic || problem.topic === selectedTopic;
      const matchesDifficulty = !selectedDifficulty || problem.difficulty === selectedDifficulty;
      return matchesSearch && matchesTopic && matchesDifficulty;
    });
  }, [searchQuery, selectedTopic, selectedDifficulty]);

  const groupedProblems = useMemo(() => {
    const groups: Record<string, typeof dsaProblems> = {};
    filteredProblems.forEach((problem) => {
      if (!groups[problem.topic]) {
        groups[problem.topic] = [];
      }
      groups[problem.topic].push(problem);
    });
    return groups;
  }, [filteredProblems]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/3 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            DSA <span className="gradient-text">Practice</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Solve NeetCode 75 with structured notes, video links & progress tracking.
          </p>

          {/* Progress Bar */}
          <div className="mt-8 max-w-md mx-auto">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progress</span>
              <span className="text-primary font-medium">
                0 / {dsaProblems.length}
              </span>
            </div>
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: "0%" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search problems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Topic Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTopic(null)}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-full border transition-colors",
                  !selectedTopic
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-muted-foreground border-border hover:border-primary"
                )}
              >
                All Topics
              </button>
              {topics.map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(selectedTopic === topic ? null : topic)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-full border transition-colors",
                    selectedTopic === topic
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary text-muted-foreground border-border hover:border-primary"
                  )}
                >
                  {topic}
                </button>
              ))}
            </div>

            {/* Difficulty Filter */}
            <div className="flex gap-2">
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(selectedDifficulty === diff ? null : diff)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-full border transition-colors",
                    selectedDifficulty === diff
                      ? diff === "Easy"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : diff === "Medium"
                        ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                        : "bg-red-500/20 text-red-400 border-red-500/30"
                      : "bg-secondary text-muted-foreground border-border hover:border-primary"
                  )}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {Object.entries(groupedProblems).map(([topic, problems]) => (
            <div key={topic} className="mb-12">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-primary rounded-full" />
                {topic}
                <span className="text-sm text-muted-foreground font-normal">
                  ({problems.length} problems)
                </span>
              </h2>
              <div className="grid gap-4">
                {problems.map((problem) => (
                  <ProblemCard key={problem.id} problem={problem} />
                ))}
              </div>
            </div>
          ))}

          {filteredProblems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No problems found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DSAPractice;
