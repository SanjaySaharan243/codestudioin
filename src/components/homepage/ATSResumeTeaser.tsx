import { Link } from "react-router-dom";
import { Upload, ArrowRight, FileCheck, AlertTriangle, Search, Users } from "lucide-react";

const demoScores = [
  { label: "ATS Score", value: "73%", icon: FileCheck, color: "text-green-600 dark:text-green-400" },
  { label: "Missing Keywords", value: "8", icon: Search, color: "text-amber-600 dark:text-amber-400" },
  { label: "Formatting Issues", value: "3", icon: AlertTriangle, color: "text-red-500 dark:text-red-400" },
];

export const ATSResumeTeaser = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <FileCheck className="w-4 h-4" />
              Free ATS Check
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Is Your Resume ATS-Ready?
            </h2>
            <p className="text-muted-foreground text-lg">
              See how recruiters see your resume — instant free analysis
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-card border border-border">
            {/* Upload Area */}
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center mb-8 hover:border-primary/40 transition-colors">
              <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground mb-1">Drop your resume PDF here</p>
              <p className="text-xs text-muted-foreground">or click to browse</p>
            </div>

            {/* Demo Score Cards (blurred) */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {demoScores.map((score) => (
                <div key={score.label} className="relative p-4 rounded-xl bg-secondary/50 text-center overflow-hidden">
                  <div className="absolute inset-0 backdrop-blur-sm bg-background/40 z-10" />
                  <div className="relative z-0">
                    <score.icon className={`w-5 h-5 mx-auto mb-2 ${score.color}`} />
                    <p className={`text-2xl font-bold ${score.color}`}>{score.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{score.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                to="/ats-resumes"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Check My Resume Free <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-xs text-muted-foreground mt-4">
                <Users className="w-3 h-3 inline-block mr-1 align-text-bottom" />
                Used by <span className="font-semibold text-foreground">3,200+</span> students — average ATS score improved by <span className="font-semibold text-primary">31%</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
