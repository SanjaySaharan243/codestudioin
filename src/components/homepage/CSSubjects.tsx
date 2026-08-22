import { Link } from "react-router-dom";
import { Cpu, Database, Network, Boxes, ArrowRight } from "lucide-react";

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
    <section className="cs-section bg-secondary/30">
      <div className="cs-container">
        <div className="cs-header-block mx-auto text-center">
          <p className="cs-eyebrow">Core CS</p>
          <h2 className="cs-h2 mt-3 text-foreground">
            Core CS Subjects — <span className="gradient-text-neon">Interview Ready</span>
          </h2>
          <p className="cs-lead mt-3">
            90% of technical interviews test these 4 subjects. Don't walk in unprepared.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((s) => (
            <div key={s.title} className="cs-card cs-card-interactive cs-card-flush flex flex-col">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="cs-h3 mt-4 text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground">{s.topics}</p>

              <div className="mt-4 rounded-xl border border-border bg-secondary/50 p-3">
                <p className="text-[11px] font-medium text-muted-foreground">Sample question</p>
                <p className="mt-1 text-sm italic text-foreground">"{s.sample}"</p>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">{s.count} interview questions</span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  Free
                </span>
              </div>

              <Link to="/core-cs" className="cs-btn cs-btn-secondary cs-btn-sm mt-4 w-full">
                Explore Q&amp;A <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
