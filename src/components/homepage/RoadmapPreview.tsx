import { useState } from "react";
import { Link } from "react-router-dom";
import { Lock, CheckCircle2, ArrowRight, Map } from "lucide-react";

const tabs = ["DSA", "Web Dev", "ML/AI", "System Design"] as const;

const tabSlug: Record<string, string> = {
  DSA: "dsa-mastery",
  "Web Dev": "web-dev-mern",
  "ML/AI": "machine-learning-ai",
  "System Design": "system-design-hld",
};

const roadmapData: Record<string, { title: string; unlocked: boolean }[]> = {
  DSA: [
    { title: "Arrays & Hashing", unlocked: true },
    { title: "Strings & Two Pointers", unlocked: true },
    { title: "Linked Lists", unlocked: true },
    { title: "Stacks & Queues", unlocked: false },
    { title: "Binary Trees", unlocked: false },
    { title: "Dynamic Programming", unlocked: false },
  ],
  "Web Dev": [
    { title: "HTML & CSS Fundamentals", unlocked: true },
    { title: "JavaScript Deep Dive", unlocked: true },
    { title: "React.js Mastery", unlocked: true },
    { title: "Node.js & Express", unlocked: false },
    { title: "MongoDB & APIs", unlocked: false },
    { title: "Full-Stack Projects", unlocked: false },
  ],
  "ML/AI": [
    { title: "Python & NumPy", unlocked: true },
    { title: "Data Preprocessing", unlocked: true },
    { title: "Supervised Learning", unlocked: true },
    { title: "Deep Learning Basics", unlocked: false },
    { title: "NLP & Computer Vision", unlocked: false },
    { title: "Model Deployment", unlocked: false },
  ],
  "System Design": [
    { title: "Basics & Networking", unlocked: true },
    { title: "Load Balancing & Caching", unlocked: true },
    { title: "Database Design", unlocked: true },
    { title: "Distributed Systems", unlocked: false },
    { title: "Real-world Case Studies", unlocked: false },
    { title: "Mock Design Reviews", unlocked: false },
  ],
};

export const RoadmapPreview = () => {
  const [activeTab, setActiveTab] = useState<string>("DSA");
  const nodes = roadmapData[activeTab];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Map className="w-4 h-4" />
            Interactive Roadmaps
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Follow a Structured Path
          </h2>
          <p className="text-muted-foreground text-lg">First 3 modules free — unlock full roadmaps with Premium</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/40"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Vertical Roadmap */}
        <div className="max-w-md mx-auto">
          {nodes.map((node, i) => (
            <div key={i} className="flex items-start gap-4 mb-1">
              {/* Connector */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  node.unlocked 
                    ? "bg-primary/10 text-primary border-2 border-primary" 
                    : "bg-muted text-muted-foreground border-2 border-border"
                }`}>
                  {node.unlocked ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                </div>
                {i < nodes.length - 1 && (
                  <div className={`w-0.5 h-8 ${node.unlocked ? "bg-primary/30" : "bg-border"}`} />
                )}
              </div>
              {/* Node Content */}
              <div className={`pt-2 pb-4 ${!node.unlocked ? "opacity-50" : ""}`}>
                <p className={`font-medium text-sm ${node.unlocked ? "text-foreground" : "text-muted-foreground"}`}>
                  {node.title}
                </p>
                {!node.unlocked && i === 3 && (
                  <span className="text-xs text-primary">Unlock with Premium</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to={`/roadmaps/card/${tabSlug[activeTab] ?? "dsa-mastery"}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            View Full {activeTab} Roadmap <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
