import { useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Search,
  Monitor,
  Server,
  Database,
  Code,
  Cpu,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { coreQA, coreCategories } from "@/data/coreQA";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Monitor,
  Server,
  Database,
  Code,
  Cpu,
  BookOpen,
};

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

const difficultyClass: Record<string, string> = {
  Easy: "bg-green-500/15 text-green-400 border-green-500/30",
  Medium: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  Hard: "bg-red-500/15 text-red-400 border-red-500/30",
};

const CoreCS = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [difficulty, setDifficulty] = useState<Difficulty>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return coreQA.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      if (difficulty !== "All" && item.difficulty !== difficulty) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeCategory, difficulty]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 relative">
        <div className="absolute top-40 left-1/2 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow -translate-x-1/2" />
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            Core <span className="gradient-text">CS Q&amp;A Bank</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
            {coreQA.length} interview-style questions across {coreCategories.length} core CS subjects. Search,
            filter by difficulty, and revise before any technical round.
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions, topics, or tags (e.g. deadlock, joins, TCP)..."
              className="pl-10 h-12 text-base"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Category chips */}
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            <Button
              variant={activeCategory === "All" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory("All")}
            >
              All ({coreQA.length})
            </Button>
            {coreCategories.map((cat) => {
              const Icon = ICONS[cat.icon] ?? BookOpen;
              const active = activeCategory === cat.name;
              return (
                <Button
                  key={cat.name}
                  variant={active ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat.name)}
                  className="gap-1.5"
                >
                  <Icon className={cn("w-3.5 h-3.5", !active && cat.color)} />
                  {cat.name} ({cat.count})
                </Button>
              );
            })}
          </div>

          {/* Difficulty chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            {DIFFICULTIES.map((d) => (
              <Button
                key={d}
                variant={difficulty === d ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setDifficulty(d)}
              >
                {d}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-muted-foreground mb-4">
            Showing <span className="text-foreground font-semibold">{filtered.length}</span> of{" "}
            {coreQA.length} questions
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-16 rounded-xl border border-dashed border-border bg-card/50">
              <Search className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No questions match your filters. Try a different search.</p>
            </div>
          ) : (
            <Accordion type="multiple" className="space-y-3">
              {filtered.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={`q-${item.id}`}
                  className="rounded-xl border border-border bg-card px-4 data-[state=open]:border-primary/40"
                >
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-start gap-3 text-left flex-1 min-w-0">
                      <span className="text-xs font-mono text-muted-foreground mt-1 flex-shrink-0">
                        #{item.id}
                      </span>
                      <span className="font-medium text-foreground flex-1">{item.question}</span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className={cn(
                            "hidden sm:inline-block px-2 py-0.5 text-xs font-medium rounded border",
                            difficultyClass[item.difficulty]
                          )}
                        >
                          {item.difficulty}
                        </span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <p className="text-muted-foreground leading-relaxed pl-8">{item.answer}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-3 pl-8">
                      <span className="text-xs text-muted-foreground/70">{item.category}</span>
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-xs rounded-full bg-secondary text-muted-foreground"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CoreCS;
