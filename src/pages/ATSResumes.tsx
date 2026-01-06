import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FileText, ExternalLink, Download, CheckCircle } from "lucide-react";

const resumeTemplates = [
  {
    title: "Classic Professional",
    description: "Clean, traditional format perfect for corporate roles",
    features: ["ATS-Optimized", "Easy to Edit", "Word & PDF"],
    url: "https://topmate.io/codestudio/1736341",
  },
  {
    title: "Modern Developer",
    description: "Tech-focused layout with skills section emphasis",
    features: ["GitHub Integration", "Projects Section", "Skills Matrix"],
    url: "https://topmate.io/codestudio/1736341",
  },
  {
    title: "FAANG Format",
    description: "Format used by candidates at top tech companies",
    features: ["Amazon Format", "Google Style", "Microsoft Ready"],
    url: "https://topmate.io/codestudio/1736341",
  },
  {
    title: "Fresher Template",
    description: "Perfect for students and recent graduates",
    features: ["Academic Focus", "Internship Ready", "Project Highlight"],
    url: "https://topmate.io/codestudio/1736341",
  },
];

const tips = [
  "Keep your resume to 1 page for freshers",
  "Use action verbs like 'Developed', 'Implemented', 'Designed'",
  "Quantify achievements with numbers and percentages",
  "Include relevant keywords from the job description",
  "Use a clean, readable font like Arial or Calibri",
  "Add links to GitHub, LinkedIn, and portfolio",
];

const ATSResumes = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 right-1/3 w-96 h-96 bg-orange-500/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8 text-orange-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            ATS-Friendly <span className="gradient-text">Resumes</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Templates that clear ATS bots + portfolio guides used by top candidates.
          </p>
        </div>
      </section>

      {/* Free Resume Download */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30 text-center">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              Free Resume Templates
            </h2>
            <p className="text-muted-foreground mb-6">
              Download the exact format that landed interviews at Amazon, Google & Flipkart.
            </p>
            <a
              href="https://topmate.io/codestudio/1736341"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
            >
              <Download className="w-5 h-5" />
              Download Free Templates
            </a>
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
            Premium Resume Templates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resumeTemplates.map((template, idx) => (
              <a
                key={idx}
                href={template.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-orange-400" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {template.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  {template.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {template.features.map((feature, i) => (
                    <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                      {feature}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
            Resume Tips from Top Candidates
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {tips.map((tip, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ATSResumes;
