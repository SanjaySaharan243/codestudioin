import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProblemCard } from "@/components/ProblemCard";
import { 
  neetcode75, 
  dataStructureProblems, 
  sortingProblems, 
  graphAlgorithmProblems, 
  dpProblems, 
  designPatternProblems, 
  mlProblems,
  systemDesignProblems
} from "@/data/problems";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const DSAPractice = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("neetcode75");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);

  const categories = [
    { id: "neetcode75", label: "NeetCode 75", count: 75 },
    { id: "dataStructures", label: "Data Structures", count: 9 },
    { id: "sorting", label: "Sorting", count: 3 },
    { id: "graphs", label: "Graph Algorithms", count: 6 },
    { id: "dp", label: "Dynamic Programming", count: 2 },
    { id: "designPatterns", label: "Design Patterns", count: 10 },
    { id: "ml", label: "Machine Learning", count: 15 },
  ];

  const difficulties = ["Easy", "Medium", "Hard"];

  const currentProblems = useMemo(() => {
    const problemMap: Record<string, any[]> = {
      neetcode75,
      dataStructures: dataStructureProblems,
      sorting: sortingProblems,
      graphs: graphAlgorithmProblems,
      dp: dpProblems,
      designPatterns: designPatternProblems,
      ml: mlProblems,
    };
    return problemMap[selectedCategory] || neetcode75;
  }, [selectedCategory]);

  const filteredProblems = useMemo(() => {
    return currentProblems.filter((problem) => {
      const matchesSearch =
        problem.problem.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (problem.note && problem.note.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesDifficulty = !selectedDifficulty || problem.difficulty === selectedDifficulty;
      return matchesSearch && matchesDifficulty;
    });
  }, [currentProblems, searchQuery, selectedDifficulty]);

  const groupedProblems = useMemo(() => {
    const groups: Record<string, typeof currentProblems> = {};
    filteredProblems.forEach((problem) => {
      const topic = problem.topic || "General";
      if (!groups[topic]) {
        groups[topic] = [];
      }
      groups[topic].push(problem);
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
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
            Master algorithms with NeetCode 75, Data Structures, Design Patterns & ML problems.
          </p>
          <Link
            to="/dsa-101"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            📋 Start 101 DSA Sheet (Recommended)
          </Link>

          {/* Progress Bar */}
          <div className="mt-8 max-w-md mx-auto">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progress</span>
              <span className="text-primary font-medium">
                0 / {currentProblems.length}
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

      {/* Category Tabs */}
      <section className="py-4 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedDifficulty(null);
                }}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                  selectedCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-4 border-b border-border">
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

            {/* Difficulty Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedDifficulty(null)}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-full border transition-colors",
                  !selectedDifficulty
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-muted-foreground border-border hover:border-primary"
                )}
              >
                All
              </button>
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

      {/* System Design Section */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                System Design Interview Questions
              </h2>
              <p className="text-muted-foreground">
                Practice designing large-scale systems
              </p>
            </div>
            <Link
              to="/system-design"
              className="text-primary hover:text-primary/80 transition-colors text-sm"
            >
              View All →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {systemDesignProblems.slice(0, 6).map((problem) => (
              <div
                key={problem.id}
                className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-foreground">{problem.problem}</h3>
                  <span className={cn(
                    "px-2 py-0.5 text-xs rounded border",
                    problem.difficulty === "Easy" ? "badge-easy" :
                    problem.difficulty === "Medium" ? "badge-medium" : "badge-hard"
                  )}>
                    {problem.difficulty}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {problem.topics.map((t, i) => (
                    <span key={i} className="text-xs text-muted-foreground">
                      {t}{i < problem.topics.length - 1 ? " • " : ""}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DSAPractice;
