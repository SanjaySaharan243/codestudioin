import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExternalLink, BookOpen, Server, Database, Code, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const systemDesignTopics = [
  {
    title: "Basics & Fundamentals",
    difficulty: "Beginner",
    topics: [
      "Client-Server Architecture",
      "IP, TCP, UDP, HTTP/HTTPS",
      "REST APIs vs GraphQL",
      "DNS & CDN Basics",
      "Load Balancing",
    ],
    color: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  {
    title: "Databases & Storage",
    difficulty: "Intermediate",
    topics: [
      "SQL vs NoSQL",
      "Database Sharding",
      "Replication & Partitioning",
      "CAP Theorem",
      "Caching Strategies (Redis, Memcached)",
    ],
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
  },
  {
    title: "Scalability Patterns",
    difficulty: "Intermediate",
    topics: [
      "Horizontal vs Vertical Scaling",
      "Microservices Architecture",
      "Message Queues (Kafka, RabbitMQ)",
      "Event-Driven Architecture",
      "Rate Limiting & Throttling",
    ],
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
  {
    title: "Real System Designs",
    difficulty: "Advanced",
    topics: [
      "Design Twitter",
      "Design Instagram",
      "Design WhatsApp",
      "Design YouTube",
      "Design Uber",
    ],
    color: "text-red-400",
    bgColor: "bg-red-500/10",
  },
];

const resources = [
  {
    title: "System Design Primer",
    url: "https://github.com/donnemartin/system-design-primer",
    description: "Best free resource on GitHub",
  },
  {
    title: "Grokking System Design",
    url: "https://www.designgurus.io/course/grokking-the-system-design-interview",
    description: "Comprehensive paid course",
  },
  {
    title: "ByteByteGo",
    url: "https://bytebytego.com/",
    description: "Visual system design explanations",
  },
];

const SystemDesign = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 right-1/3 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            System <span className="gradient-text">Design</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Master the art of designing scalable systems. Essential for senior roles and FAANG interviews.
          </p>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {systemDesignTopics.map((section, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold text-xl text-foreground">
                    {section.title}
                  </h3>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full border ${
                      section.difficulty === "Beginner"
                        ? "badge-easy"
                        : section.difficulty === "Intermediate"
                        ? "badge-medium"
                        : "badge-hard"
                    }`}
                  >
                    {section.difficulty}
                  </span>
                </div>

                <ul className="space-y-3">
                  {section.topics.map((topic, topicIdx) => (
                    <li
                      key={topicIdx}
                      className="flex items-center gap-3 text-muted-foreground"
                    >
                      <div className={`w-2 h-2 rounded-full ${section.color} ${section.bgColor}`} />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
            Recommended Resources
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all card-hover"
              >
                <div className="flex items-center justify-between mb-3">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {resource.title}
                </h3>
                <p className="text-sm text-muted-foreground">{resource.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SystemDesign;
