import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { dsaSheets } from "@/data/resources";
import { ExternalLink, FileSpreadsheet } from "lucide-react";

const DSASheets = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            DSA <span className="gradient-text">Sheets</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Curated DSA sheets from top educators. Pick one and stick to it!
          </p>
        </div>
      </section>

      {/* Sheets Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dsaSheets.map((sheet, idx) => (
              <a
                key={idx}
                href={sheet.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FileSpreadsheet className="w-6 h-6 text-primary" />
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {sheet.name}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  {sheet.description}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground">
                    {sheet.problems} Problems
                  </span>
                  <span className="text-xs text-primary font-medium">
                    {sheet.progress}% Complete
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-blue-500 transition-all duration-1000"
                    style={{ width: `${sheet.progress}%` }}
                  />
                </div>
              </a>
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

      <Footer />
    </div>
  );
};

export default DSASheets;
