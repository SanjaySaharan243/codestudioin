import { Link } from "react-router-dom";
import { Cpu, Database, Network, Boxes, Lock } from "lucide-react";

const subjects = [
  {
    icon: Cpu,
    title: "Operating Systems",
    topics: "Process scheduling, Memory management, Deadlocks, File systems",
    sample: "What is the difference between a process and a thread?",
    count: 85,
  },
  {
    icon: Database,
    title: "DBMS",
    topics: "Normalization, SQL joins, Transactions, Indexing",
    sample: "What is ACID compliance?",
    count: 92,
  },
  {
    icon: Network,
    title: "Computer Networks",
    topics: "OSI model, TCP/IP, HTTP/HTTPS, DNS, Routing",
    sample: "Explain the TCP 3-way handshake",
    count: 78,
  },
  {
    icon: Boxes,
    title: "OOPs",
    topics: "Inheritance, Polymorphism, SOLID principles",
    sample: "What is the difference between abstraction and encapsulation?",
    count: 68,
  },
];

export const CSSubjects = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal-3d">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
            Core CS Subjects — <span className="gradient-text-neon">Interview Ready</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            90% of technical interviews test these 4 subjects. Don't walk in unprepared.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {subjects.map((s, i) => (
            <div
              key={s.title}
              className="glass-card tilt-card reveal-3d rounded-2xl p-6 flex flex-col"
              data-delay={i}
            >
              <s.icon className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-display font-bold text-lg text-foreground mb-2">{s.title}</h3>
              <p className="text-xs text-muted-foreground mb-3">{s.topics}</p>

              <div className="bg-secondary/40 rounded-lg p-3 mb-3 border border-border">
                <p className="text-[11px] text-muted-foreground mb-1">Sample question:</p>
                <p className="text-sm text-foreground italic">"{s.sample}"</p>
              </div>

              <div className="flex items-center justify-between text-xs mb-4">
                <span className="text-foreground font-semibold">{s.count} interview questions</span>
                <span className="text-muted-foreground flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Premium
                </span>
              </div>

              <Link
                to="/core-cs"
                className="mt-auto block text-center py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Preview 10 Free →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
