import { useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Calculator,
  Clock,
  BookOpen,
  Puzzle,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  Search,
  ListChecks,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  aptitudeSections,
  aptitudeStats,
  aptitudeAddons,
  topicBlocks,
  approachChecklist,
  type AptitudeTopic,
} from "@/data/aptitudeSyllabus";

const sectionIcons: Record<string, typeof Calculator> = {
  quantitative: Calculator,
  reasoning: Puzzle,
  verbal: MessageCircle,
};

const difficultyStyle: Record<AptitudeTopic["difficulty"], string> = {
  Easy: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  Medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  Hard: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

const frequencyStyle: Record<AptitudeTopic["frequency"], string> = {
  "Very High": "bg-primary/10 text-primary border-primary/20",
  High: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  Medium: "bg-muted text-muted-foreground border-border",
};

function TopicDetail({ topic }: { topic: AptitudeTopic }) {
  return (
    <div className="grid gap-5 rounded-2xl border border-border bg-secondary/20 p-5 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
            Covered inside this topic
          </h5>
          <ul className="space-y-1.5">
            {topic.points.map((p) => (
              <li key={p} className="flex gap-2 text-sm text-foreground/90">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
            Study blocks on the topic page
          </h5>
          <div className="flex flex-wrap gap-2">
            {topicBlocks.map((b) => (
              <span
                key={b}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
              >
                {b}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Detailed notes for these blocks are being written — topic list and structure are live now.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center gap-2">
          <ListChecks className="h-4 w-4 text-primary" />
          <h5 className="font-display text-sm font-bold text-foreground">Approach checklist</h5>
        </div>
        <ol className="space-y-2">
          {approachChecklist.map((step, i) => (
            <li key={step} className="flex gap-2 text-xs text-muted-foreground">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function AptitudePractice() {
  const [query, setQuery] = useState("");
  const [openTopic, setOpenTopic] = useState<string | null>(null);

  const q = query.trim().toLowerCase();

  const filteredSections = useMemo(
    () =>
      aptitudeSections.map((section) => ({
        ...section,
        groups: section.groups
          .map((g) => ({
            ...g,
            topics: q
              ? g.topics.filter(
                  (t) =>
                    t.title.toLowerCase().includes(q) ||
                    t.points.some((p) => p.toLowerCase().includes(q)) ||
                    t.companies.some((c) => c.toLowerCase().includes(q)),
                )
              : g.topics,
          }))
          .filter((g) => g.topics.length > 0),
      })),
    [q],
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        eyebrow="Aptitude Practice"
        badge="SYLLABUS LIVE"
        title="Complete Aptitude Syllabus for"
        highlight="Placements"
        subtitle="Quantitative Aptitude, Logical Reasoning and Verbal Ability broken into every topic companies actually test — with formulas, tricks, traps, solved examples and practice sets planned for each."
        accent="amber"
        chips={[
          { icon: BookOpen, label: `${aptitudeStats.topics} topics` },
          { icon: Puzzle, label: `${aptitudeStats.groups} modules` },
          { icon: Clock, label: "Company-pattern focused" },
        ]}
      />

      <main className="pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics, sub-topics or companies (e.g. syllogism, TCS, alligation)"
              className="h-12 rounded-xl pl-11"
              aria-label="Search aptitude topics"
            />
          </div>

          <Tabs defaultValue={aptitudeSections[0].id} className="w-full">
            <TabsList className="mb-8 grid h-auto w-full grid-cols-1 gap-2 bg-transparent p-0 sm:grid-cols-3">
              {aptitudeSections.map((section) => {
                const Icon = sectionIcons[section.id] ?? Calculator;
                const count = section.groups.reduce((s, g) => s + g.topics.length, 0);
                return (
                  <TabsTrigger
                    key={section.id}
                    value={section.id}
                    className="flex h-auto flex-col items-start gap-1 rounded-2xl border border-border bg-card p-4 text-left data-[state=active]:border-primary/40 data-[state=active]:bg-primary/5"
                  >
                    <span className="flex items-center gap-2 font-display font-bold text-foreground">
                      <Icon className="h-4 w-4 text-primary" />
                      {section.title}
                    </span>
                    <span className="text-xs text-muted-foreground">{section.tagline}</span>
                    <span className="text-xs font-semibold text-primary">{count} topics</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {filteredSections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="space-y-10">
                {section.groups.length === 0 && (
                  <p className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                    No topics match &ldquo;{query}&rdquo; in this section.
                  </p>
                )}

                {section.groups.map((group) => (
                  <section key={group.id} className="rounded-3xl border border-border bg-card overflow-hidden">
                    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl" aria-hidden>{group.emoji}</span>
                        <div>
                          <h3 className="font-display text-lg font-bold text-foreground">{group.title}</h3>
                          {group.note && (
                            <p className="text-xs text-muted-foreground">{group.note}</p>
                          )}
                        </div>
                      </div>
                      <span className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs text-muted-foreground">
                        {group.topics.length} topics
                      </span>
                    </header>

                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-12">#</TableHead>
                            <TableHead className="min-w-[220px]">Topic</TableHead>
                            <TableHead>Difficulty</TableHead>
                            <TableHead>Frequency</TableHead>
                            <TableHead className="min-w-[180px]">Companies</TableHead>
                            <TableHead className="text-right">Details</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {group.topics.map((topic, idx) => {
                            const key = `${section.id}-${group.id}-${topic.id}`;
                            const isOpen = openTopic === key;
                            return (
                              <>
                                <TableRow
                                  key={key}
                                  className="cursor-pointer"
                                  onClick={() => setOpenTopic(isOpen ? null : key)}
                                >
                                  <TableCell className="text-muted-foreground">{idx + 1}</TableCell>
                                  <TableCell className="font-medium text-foreground">
                                    {topic.title}
                                  </TableCell>
                                  <TableCell>
                                    <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-medium", difficultyStyle[topic.difficulty])}>
                                      {topic.difficulty}
                                    </span>
                                  </TableCell>
                                  <TableCell>
                                    <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-medium", frequencyStyle[topic.frequency])}>
                                      {topic.frequency}
                                    </span>
                                  </TableCell>
                                  <TableCell>
                                    <div className="flex flex-wrap gap-1">
                                      {topic.companies.map((c) => (
                                        <span key={c} className="rounded-md bg-secondary/50 px-2 py-0.5 text-[11px] text-muted-foreground">
                                          {c}
                                        </span>
                                      ))}
                                    </div>
                                  </TableCell>
                                  <TableCell className="text-right">
                                    <ChevronDown
                                      className={cn(
                                        "ml-auto h-4 w-4 text-muted-foreground transition-transform",
                                        isOpen && "rotate-180 text-primary",
                                      )}
                                    />
                                  </TableCell>
                                </TableRow>
                                {isOpen && (
                                  <TableRow key={`${key}-detail`} className="hover:bg-transparent">
                                    <TableCell colSpan={6} className="p-4">
                                      <TopicDetail topic={topic} />
                                    </TableCell>
                                  </TableRow>
                                )}
                              </>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </section>
                ))}
              </TabsContent>
            ))}
          </Tabs>

          {/* Add-ons */}
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h3 className="font-display text-xl font-bold text-foreground">
                Company-specific add-ons
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aptitudeAddons.map((a) => (
                <div key={a.title} className="rounded-2xl border border-border bg-card p-5">
                  <h4 className="font-display font-bold text-foreground">{a.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{a.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-secondary/30 p-6 sm:flex-row sm:items-center">
            <div>
              <h4 className="font-display font-bold text-foreground">
                Detailed topic pages are on the way
              </h4>
              <p className="text-sm text-muted-foreground">
                Formulas, shortcuts, traps, solved examples and graded practice sets will open from each topic.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link to="/roadmaps/aptitude">
                  Aptitude Roadmap
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/assessment">Take Skill Assessment</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
