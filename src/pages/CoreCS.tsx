import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { ExternalLink, Monitor, Server, Database, Code, Cpu } from "lucide-react";

const subjects = [
  {
    title: "Operating Systems",
    icon: Monitor,
    description: "Processes, Threads, Memory Management, File Systems, Deadlocks",
    topics: ["Process Management", "Memory Management", "File Systems", "Scheduling", "Deadlocks"],
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
  },
  {
    title: "Database Management",
    icon: Database,
    description: "SQL, Normalization, Transactions, Indexing, Query Optimization",
    topics: ["ER Model", "Normalization", "SQL Queries", "Transactions", "Indexing"],
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    url: "https://cs145-fa20.github.io/",
  },
  {
    title: "Computer Networks",
    icon: Server,
    description: "OSI Model, TCP/IP, HTTP, DNS, Network Security",
    topics: ["OSI Model", "TCP/IP", "HTTP/HTTPS", "DNS", "Network Security"],
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    url: "https://www.geeksforgeeks.org/computer-network-tutorials/",
  },
  {
    title: "Object-Oriented Programming",
    icon: Code,
    description: "Classes, Inheritance, Polymorphism, Design Patterns",
    topics: ["Classes & Objects", "Inheritance", "Polymorphism", "Abstraction", "Design Patterns"],
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/",
  },
  {
    title: "SQL",
    icon: Cpu,
    description: "Queries, Joins, Subqueries, Stored Procedures, Optimization",
    topics: ["Basic Queries", "Joins", "Subqueries", "Aggregations", "Optimization"],
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    url: "https://leetcode.com/problemset/database/",
  },
];

const CoreCS = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/2 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Core <span className="gradient-text">CS Subjects</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Master the fundamentals that every software engineer must know. Essential for technical interviews.
          </p>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, idx) => {
              const Icon = subject.icon;
              return (
                <a
                  key={idx}
                  href={subject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-hover"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${subject.bgColor} group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${subject.color}`} />
                    </div>
                    <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                    {subject.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4">
                    {subject.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {subject.topics.slice(0, 3).map((topic, topicIdx) => (
                      <span
                        key={topicIdx}
                        className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                    {subject.topics.length > 3 && (
                      <span className="px-2 py-1 text-xs rounded-full bg-secondary text-primary">
                        +{subject.topics.length - 3} more
                      </span>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Study Tips */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
            Study Strategy for Core CS
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-display font-semibold text-foreground mb-3">For Interviews</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Focus on OS, DBMS, and CN for most companies</li>
                <li>• Learn commonly asked questions from each topic</li>
                <li>• Practice SQL queries on LeetCode</li>
                <li>• Understand concepts, don't just memorize</li>
              </ul>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-display font-semibold text-foreground mb-3">For GATE/Exams</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Cover syllabus comprehensively</li>
                <li>• Practice previous year questions</li>
                <li>• Focus on numerical problems</li>
                <li>• Make short notes for quick revision</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CoreCS;
