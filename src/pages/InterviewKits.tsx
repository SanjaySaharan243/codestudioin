import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Briefcase, ExternalLink, FileText, Brain, Database, Users } from "lucide-react";

const interviewKits = [
  {
    title: "DSA Interview Kit",
    description: "Complete DSA preparation with patterns, problems, and solutions",
    icon: Brain,
    topics: ["Arrays", "Trees", "Graphs", "DP", "Sorting"],
    url: "https://topmate.io/codestudio/1664177",
  },
  {
    title: "HR Interview Kit",
    description: "Common HR questions with best answers and tips",
    icon: Users,
    topics: ["Tell me about yourself", "Strengths & Weaknesses", "Salary Negotiation"],
    url: "https://topmate.io/codestudio/1746105",
  },
  {
    title: "SQL Interview Kit",
    description: "SQL queries and database concepts for interviews",
    icon: Database,
    topics: ["Joins", "Subqueries", "Aggregations", "Indexes"],
    url: "https://topmate.io/codestudio/1831645",
  },
  {
    title: "Aptitude Kit",
    description: "Quantitative aptitude and logical reasoning",
    icon: FileText,
    topics: ["Number System", "Probability", "Permutations", "Time & Work"],
    url: "https://superprofile.bio/vp/68de5e3ae1910c0013a6d23c",
  },
  {
    title: "System Design Kit",
    description: "System design concepts and interview questions",
    icon: Briefcase,
    topics: ["Scalability", "Load Balancing", "Caching", "Databases"],
    url: "https://superprofile.bio/vp/68de60d7e1910c0013a70995",
  },
  {
    title: "Complete Placement Kit",
    description: "All-in-one bundle for placement preparation",
    icon: Briefcase,
    topics: ["DSA", "HR", "Aptitude", "Projects", "Resume"],
    url: "https://topmate.io/codestudio/1698524",
  },
];

const InterviewKits = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/3 w-96 h-96 bg-purple-500/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-8 h-8 text-purple-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Interview <span className="gradient-text">Kits</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            HR, Aptitude, SQL & System Design interview prep kits.
          </p>
        </div>
      </section>

      {/* Kits Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interviewKits.map((kit, idx) => {
              const Icon = kit.icon;
              return (
                <a
                  key={idx}
                  href={kit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                    {kit.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4">
                    {kit.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {kit.topics.slice(0, 3).map((topic, i) => (
                      <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                        {topic}
                      </span>
                    ))}
                    {kit.topics.length > 3 && (
                      <span className="px-2 py-1 text-xs rounded-full bg-secondary text-primary">
                        +{kit.topics.length - 3}
                      </span>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Get All Interview Kits
          </h2>
          <p className="text-muted-foreground mb-6">
            Complete placement bundle with everything you need.
          </p>
          <a
            href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Unlock Premium Vault
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InterviewKits;
