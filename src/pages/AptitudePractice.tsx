import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calculator, Clock, Mail, BookOpen, Puzzle, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const previewModules = [
  {
    icon: Calculator,
    title: "Quantitative Aptitude",
    description: "Arithmetic, algebra, percentages, ratios, time-speed-distance and data interpretation.",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
  },
  {
    icon: Puzzle,
    title: "Logical Reasoning",
    description: "Puzzles, seating arrangements, blood relations, syllogisms and pattern recognition.",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
  },
  {
    icon: MessageCircle,
    title: "Verbal Ability",
    description: "Reading comprehension, grammar, vocabulary, sentence correction and para jumbles.",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
  },
];

export default function AptitudePractice() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        eyebrow="Aptitude Practice"
        badge="COMING SOON"
        title="Master Quantitative, Logical &"
        highlight="Verbal Aptitude"
        subtitle="A dedicated practice hub for placement aptitude. Curated question banks, timed quizzes and pattern-based shortcuts — launching soon."
        accent="amber"
        chips={[
          { icon: BookOpen, label: "3 practice modules" },
          { icon: Clock, label: "Timed mock tests" },
          { icon: Calculator, label: "Company-pattern focused" },
        ]}
      />

      <main className="pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Coming Soon Banner */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12 mb-10">
            <div className="absolute top-0 right-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 mb-6">
                <Calculator className="w-8 h-8" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-3">
                We&apos;re Building Something Big
              </h2>
              <p className="text-muted-foreground max-w-2xl mb-6">
                The Aptitude Practice module is under active development. It will bring topic-wise drills, company-specific mock tests and detailed solutions for every major placement exam.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild>
                  <Link to="/roadmaps/aptitude">
                    Explore Aptitude Roadmap
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/assessment">
                    Take Skill Assessment
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Preview Modules */}
          <h3 className="font-display text-xl font-bold text-foreground mb-6">What&apos;s Coming</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {previewModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className={`rounded-2xl border ${mod.borderColor} ${mod.bgColor} p-6 transition-all hover:shadow-lg hover:-translate-y-1`}
                >
                  <div className={`w-12 h-12 rounded-xl ${mod.bgColor} border ${mod.borderColor} flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${mod.color}`} />
                  </div>
                  <h4 className="font-display font-bold text-foreground text-lg mb-2">{mod.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mod.description}</p>
                </div>
              );
            })}
          </div>

          {/* Notify CTA */}
          <div className="rounded-2xl border border-border bg-secondary/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">Get notified when Aptitude goes live</h4>
                <p className="text-sm text-muted-foreground">We&apos;ll drop a note on Announcements as soon as the first module is ready.</p>
              </div>
            </div>
            <Button variant="outline" asChild>
              <Link to="/announcements">View Announcements</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
