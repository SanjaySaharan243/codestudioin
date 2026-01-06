import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Github, ExternalLink, Code, Folder } from "lucide-react";

const projects = [
  { title: "E-Commerce Platform", tech: ["React", "Node.js", "MongoDB"], category: "Full Stack", url: "https://github.com" },
  { title: "Weather Dashboard", tech: ["React", "API"], category: "Web Dev", url: "https://github.com" },
  { title: "Chat Application", tech: ["Socket.io", "Express"], category: "Full Stack", url: "https://github.com" },
  { title: "Task Manager", tech: ["React", "Redux"], category: "Web Dev", url: "https://github.com" },
  { title: "Portfolio Website", tech: ["HTML", "CSS", "JS"], category: "Web Dev", url: "https://github.com" },
  { title: "Blog Platform", tech: ["Next.js", "Prisma"], category: "Full Stack", url: "https://github.com" },
  { title: "Image Classifier", tech: ["Python", "TensorFlow"], category: "ML", url: "https://github.com" },
  { title: "Sentiment Analyzer", tech: ["Python", "NLP"], category: "ML", url: "https://github.com" },
  { title: "Stock Predictor", tech: ["Python", "LSTM"], category: "ML", url: "https://github.com" },
  { title: "Face Recognition", tech: ["OpenCV", "Python"], category: "ML", url: "https://github.com" },
  { title: "URL Shortener", tech: ["Python", "Flask"], category: "Python", url: "https://github.com" },
  { title: "Web Scraper", tech: ["Python", "BeautifulSoup"], category: "Python", url: "https://github.com" },
  { title: "Expense Tracker", tech: ["React Native"], category: "Mobile", url: "https://github.com" },
  { title: "Quiz App", tech: ["Flutter"], category: "Mobile", url: "https://github.com" },
  { title: "Todo CLI", tech: ["Python"], category: "Python", url: "https://github.com" },
  { title: "Password Generator", tech: ["JavaScript"], category: "Web Dev", url: "https://github.com" },
];

const categories = ["All", "Full Stack", "Web Dev", "ML", "Python", "Mobile"];

const Projects = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Github className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Projects with <span className="gradient-text">Code</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Resume-ready projects with GitHub repos (Web, Python, ML).
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-full bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors text-sm"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map((project, idx) => (
              <a
                key={idx}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Folder className="w-5 h-5 text-primary" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <h3 className="font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>

                <span className="text-xs text-primary">{project.category}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Want 500+ Projects?
          </h2>
          <p className="text-muted-foreground mb-6">
            Get access to our complete project vault with source code.
          </p>
          <a
            href="https://topmate.io/codestudio/1746093"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Get 500+ Projects Bundle
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
