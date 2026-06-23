import { Linkedin, Mail, CheckCircle2 } from "lucide-react";

export const FounderSection = () => {
  return (
    <section className="py-20 bg-background reveal-3d">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-[280px_1fr] gap-10 items-start">
          <div className="glass-card tilt-card rounded-2xl p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-blue-600 mx-auto mb-4 flex items-center justify-center text-white font-display font-bold text-2xl">
              SS
            </div>
            <h3 className="font-display font-bold text-xl text-foreground">Sanjay Saharan</h3>
            <p className="text-sm text-muted-foreground mb-4">Founder, CodeStudio.pro</p>

            <a
              href="https://www.linkedin.com/in/sanjay-saharan-codestudio/"
              target="_blank" rel="noopener noreferrer"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full mb-2 py-2 rounded-full bg-[#0A66C2] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Linkedin className="w-4 h-4" /> Connect on LinkedIn →
            </a>
            <a
              href="mailto:sanjay@codestudio.pro"
              className="flex items-center justify-center gap-2 w-full py-2 rounded-full border border-border text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" /> Message me
            </a>

            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Responds within 7 days
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Why I built <span className="gradient-text-neon">CodeStudio</span>
            </h2>
            <div className="space-y-4 text-foreground/85 leading-relaxed">
              <p>
                I failed 6 placement interviews before I figured out the pattern. Most students from
                Tier 2/3 colleges face the same problem — information overload with zero structure.
              </p>
              <p>
                I built CodeStudio to give every engineering student the same preparation quality
                that IIT students get — structured, complete, and affordable.
              </p>
              <p>
                If you're struggling with placements, message me on LinkedIn. I read every message.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
