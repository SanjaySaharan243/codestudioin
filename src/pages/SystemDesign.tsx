import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExternalLink, BookOpen, Server, Database, Zap, Globe, Lock, CheckCircle } from "lucide-react";
import { systemDesignProblems } from "@/data/problems";

const systemDesignTopics = [
  {
    title: "Basics & Fundamentals",
    difficulty: "Beginner",
    icon: BookOpen,
    topics: [
      {
        name: "Client-Server Architecture",
        description: "Understanding how clients communicate with servers",
        resources: [
          { title: "Client-Server Model - GeeksforGeeks", url: "https://www.geeksforgeeks.org/client-server-model/" },
          { title: "How the Web Works - MDN", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works" },
        ],
      },
      {
        name: "IP, TCP, UDP, HTTP/HTTPS",
        description: "Core networking protocols every engineer should know",
        resources: [
          { title: "TCP vs UDP - Cloudflare", url: "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/" },
          { title: "HTTP vs HTTPS - Cloudflare", url: "https://www.cloudflare.com/learning/ssl/why-is-http-not-secure/" },
        ],
      },
      {
        name: "REST APIs vs GraphQL",
        description: "Comparing API design approaches",
        resources: [
          { title: "REST vs GraphQL - Apollo", url: "https://www.apollographql.com/blog/graphql/basics/graphql-vs-rest/" },
          { title: "RESTful API Design - Microsoft", url: "https://docs.microsoft.com/en-us/azure/architecture/best-practices/api-design" },
        ],
      },
      {
        name: "DNS & CDN Basics",
        description: "How domain resolution and content delivery work",
        resources: [
          { title: "What is DNS? - Cloudflare", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
          { title: "What is a CDN? - Cloudflare", url: "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/" },
        ],
      },
      {
        name: "Load Balancing",
        description: "Distributing traffic across multiple servers",
        resources: [
          { title: "Load Balancing - AWS", url: "https://aws.amazon.com/what-is/load-balancing/" },
          { title: "NGINX Load Balancing", url: "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/" },
        ],
      },
    ],
    color: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  {
    title: "Databases & Storage",
    difficulty: "Intermediate",
    icon: Database,
    topics: [
      {
        name: "SQL vs NoSQL",
        description: "When to use relational vs non-relational databases",
        resources: [
          { title: "SQL vs NoSQL - MongoDB", url: "https://www.mongodb.com/nosql-explained/nosql-vs-sql" },
          { title: "Database Comparison - IBM", url: "https://www.ibm.com/think/topics/sql-vs-nosql" },
        ],
      },
      {
        name: "Database Sharding",
        description: "Horizontal partitioning of data across databases",
        resources: [
          { title: "Database Sharding - DigitalOcean", url: "https://www.digitalocean.com/community/tutorials/understanding-database-sharding" },
          { title: "Sharding Patterns - MongoDB", url: "https://www.mongodb.com/docs/manual/sharding/" },
        ],
      },
      {
        name: "Replication & Partitioning",
        description: "Data redundancy and distribution strategies",
        resources: [
          { title: "Database Replication - AWS", url: "https://aws.amazon.com/what-is/database-replication/" },
          { title: "Data Partitioning - Microsoft", url: "https://docs.microsoft.com/en-us/azure/architecture/best-practices/data-partitioning" },
        ],
      },
      {
        name: "CAP Theorem",
        description: "Understanding distributed system trade-offs",
        resources: [
          { title: "CAP Theorem - IBM", url: "https://www.ibm.com/topics/cap-theorem" },
          { title: "CAP Explained - ScyllaDB", url: "https://www.scylladb.com/glossary/cap-theorem/" },
        ],
      },
      {
        name: "Caching Strategies (Redis, Memcached)",
        description: "Improving performance with in-memory caching",
        resources: [
          { title: "Caching Best Practices - AWS", url: "https://aws.amazon.com/caching/best-practices/" },
          { title: "Redis vs Memcached - AWS", url: "https://aws.amazon.com/elasticache/redis-vs-memcached/" },
        ],
      },
    ],
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
  },
  {
    title: "Scalability Patterns",
    difficulty: "Intermediate",
    icon: Zap,
    topics: [
      {
        name: "Horizontal vs Vertical Scaling",
        description: "Scale out vs scale up strategies",
        resources: [
          { title: "Scaling Strategies - AWS", url: "https://aws.amazon.com/blogs/architecture/lets-architect-architecting-for-scale/" },
          { title: "Horizontal vs Vertical - MongoDB", url: "https://www.mongodb.com/basics/horizontal-vs-vertical-scaling" },
        ],
      },
      {
        name: "Microservices Architecture",
        description: "Breaking monoliths into distributed services",
        resources: [
          { title: "Microservices - Martin Fowler", url: "https://martinfowler.com/articles/microservices.html" },
          { title: "Microservices Guide - AWS", url: "https://aws.amazon.com/microservices/" },
        ],
      },
      {
        name: "Message Queues (Kafka, RabbitMQ)",
        description: "Asynchronous communication between services",
        resources: [
          { title: "Apache Kafka Intro", url: "https://kafka.apache.org/intro" },
          { title: "RabbitMQ Tutorials", url: "https://www.rabbitmq.com/tutorials" },
        ],
      },
      {
        name: "Event-Driven Architecture",
        description: "Building reactive, decoupled systems",
        resources: [
          { title: "Event-Driven Architecture - AWS", url: "https://aws.amazon.com/event-driven-architecture/" },
          { title: "Event Sourcing - Martin Fowler", url: "https://martinfowler.com/eaaDev/EventSourcing.html" },
        ],
      },
      {
        name: "Rate Limiting & Throttling",
        description: "Protecting systems from abuse and overload",
        resources: [
          { title: "Rate Limiting - Cloudflare", url: "https://www.cloudflare.com/learning/bots/what-is-rate-limiting/" },
          { title: "API Rate Limiting - Kong", url: "https://docs.konghq.com/hub/kong-inc/rate-limiting/" },
        ],
      },
    ],
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
  {
    title: "Real System Designs",
    difficulty: "Advanced",
    icon: Globe,
    topics: [
      {
        name: "Design Twitter",
        description: "Social media feed, followers, trending topics",
        resources: [
          { title: "Twitter System Design - GitHub", url: "https://github.com/donnemartin/system-design-primer#design-twitter" },
          { title: "Twitter Architecture - InfoQ", url: "https://www.infoq.com/presentations/Twitter-Timeline-Scalability/" },
        ],
      },
      {
        name: "Design Instagram",
        description: "Photo sharing, stories, explore feed",
        resources: [
          { title: "Instagram System Design", url: "https://github.com/donnemartin/system-design-primer#design-instagram" },
          { title: "Instagram Engineering Blog", url: "https://instagram-engineering.com/" },
        ],
      },
      {
        name: "Design WhatsApp",
        description: "Real-time messaging, presence, encryption",
        resources: [
          { title: "WhatsApp Architecture", url: "https://www.youtube.com/watch?v=vvhC64hQZMk" },
          { title: "Messaging System Design", url: "https://systemdesign.one/design-whatsapp-system-design/" },
        ],
      },
      {
        name: "Design YouTube",
        description: "Video streaming, recommendations, search",
        resources: [
          { title: "YouTube System Design", url: "https://github.com/donnemartin/system-design-primer#design-youtube" },
          { title: "Video Streaming Architecture", url: "https://www.youtube.com/watch?v=jPKTo1iGQiE" },
        ],
      },
      {
        name: "Design Uber",
        description: "Real-time location, matching, surge pricing",
        resources: [
          { title: "Uber Engineering Blog", url: "https://www.uber.com/en-IN/blog/engineering/" },
          { title: "Uber System Design", url: "https://www.youtube.com/watch?v=umWABit-wbk" },
        ],
      },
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

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy":
      return "text-green-400";
    case "Medium":
      return "text-yellow-400";
    case "Hard":
      return "text-red-400";
    default:
      return "text-muted-foreground";
  }
};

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

      {/* Topics Grid with Resources */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {systemDesignTopics.map((section, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <section.icon className={`w-5 h-5 ${section.color}`} />
                    <h3 className="font-display font-bold text-xl text-foreground">
                      {section.title}
                    </h3>
                  </div>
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

                <div className="space-y-4">
                  {section.topics.map((topic, topicIdx) => (
                    <div
                      key={topicIdx}
                      className="p-3 rounded-lg bg-secondary/30 border border-border/50"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle className={`w-4 h-4 ${section.color}`} />
                        <span className="font-medium text-foreground">{topic.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{topic.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {topic.resources.map((resource, rIdx) => (
                          <a
                            key={rIdx}
                            href={resource.url}
                            target="_blank" rel="noopener noreferrer"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {resource.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interview Questions Table */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Lock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-display font-bold text-foreground">
              System Design Interview Questions
            </h2>
          </div>

          <div className="rounded-xl bg-card border border-border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-4 text-muted-foreground font-medium">Problem</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {systemDesignProblems.map((problem, idx) => (
                  <tr key={idx} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                    <td className="p-4 font-medium text-foreground">{problem.problem}</td>
                    <td className={`p-4 ${getDifficultyColor(problem.difficulty)}`}>{problem.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 border-t border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
            Recommended Resources
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.url}
                target="_blank" rel="noopener noreferrer"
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

      {/* CTA */}
      <section className="py-12 bg-gradient-to-r from-primary/10 to-blue-600/10 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Want Complete System Design Roadmap?
          </h2>
          <p className="text-muted-foreground mb-6">
            Get our premium course with video explanations, diagrams, and mock interviews.
          </p>
          <a
            href="https://superprofile.bio/vp/68de60d7e1910c0013a70995"
            target="_blank" rel="noopener noreferrer"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Get Premium Access - ₹99
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SystemDesign;
