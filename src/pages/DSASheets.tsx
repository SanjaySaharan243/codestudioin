import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RelatedLinks, practiceHubLinksExcept } from "@/components/RelatedLinks";
import { dsaSheets } from "@/data/resources";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const DSASheets = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-4 mb-6">
            <span className="text-4xl font-bold text-primary">8</span>
            <span className="text-muted-foreground">Practice Sheets</span>
            <span className="text-4xl font-bold text-primary">769</span>
            <span className="text-muted-foreground">Total Problems</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Master Data Structures{" "}
            <span className="gradient-text">& Algorithms</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Curated problem sets for every preparation timeline. From 1-week sprints to 6-month mastery journeys.
          </p>
        </div>
      </section>

      {/* Sheets Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8">
            Practice Sheets
            <span className="text-muted-foreground font-normal ml-2">— Choose your preparation timeline</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dsaSheets.map((sheet, idx) => (
              <Link
                key={idx}
                to={sheet.url}
                className="group block p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl font-bold text-primary">{sheet.problems}</div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {sheet.name}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  {sheet.description}
                </p>

                {/* Difficulty breakdown */}
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    <span className="text-green-400">{sheet.easy}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                    <span className="text-yellow-400">{sheet.medium}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    <span className="text-red-400">{sheet.hard}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <span className="text-sm text-primary font-medium group-hover:underline">
                    Start Practicing →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-6 text-center">
            How to Use DSA Sheets Effectively
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="text-3xl font-bold text-primary mb-3">01</div>
              <h3 className="font-display font-semibold text-foreground mb-2">Pick One Sheet</h3>
              <p className="text-sm text-muted-foreground">
                Don't jump between sheets. Complete one fully before moving to another.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="text-3xl font-bold text-primary mb-3">02</div>
              <h3 className="font-display font-semibold text-foreground mb-2">Solve Daily</h3>
              <p className="text-sm text-muted-foreground">
                Consistency beats intensity. Solve 2-3 problems daily rather than 20 in a day.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="text-3xl font-bold text-primary mb-3">03</div>
              <h3 className="font-display font-semibold text-foreground mb-2">Revise Patterns</h3>
              <p className="text-sm text-muted-foreground">
                Focus on understanding patterns, not memorizing solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 pb-4">
        <RelatedLinks
          subheading="Keep the momentum going with the rest of the CodeStudio practice stack."
          links={practiceHubLinksExcept("/dsa-sheets")}
        />
      </div>

      <Footer />
    </div>
  );
};

export default DSASheets;
