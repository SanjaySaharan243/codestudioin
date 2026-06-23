import { useParams, Link, Navigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, ExternalLink, Code2, Coffee, Globe2, Terminal, Braces } from "lucide-react";

const COURSES: Record<string, { name: string; tagline: string; file: string; icon: any; accent: string }> = {
  c:      { name: "C Programming",  tagline: "Master the foundation of all modern languages.", file: "/courses/c.html",      icon: Terminal, accent: "from-emerald-500/20 to-teal-500/10" },
  cpp:    { name: "C++ Complete",   tagline: "OOP, STL & competitive programming essentials.", file: "/courses/cpp.html",    icon: Braces,   accent: "from-blue-500/20 to-indigo-500/10" },
  java:   { name: "Java Mastery",   tagline: "Enterprise-ready Java for placements & SDE roles.", file: "/courses/java.html", icon: Coffee,   accent: "from-purple-500/20 to-pink-500/10" },
  python: { name: "Python Pro",     tagline: "From scripting to data science & AI in one course.", file: "/courses/python.html", icon: Code2, accent: "from-yellow-500/20 to-amber-500/10" },
  html:   { name: "HTML & Web",     tagline: "Build modern web pages with semantic HTML5.", file: "/courses/html.html",   icon: Globe2,   accent: "from-green-500/20 to-lime-500/10" },
};

export default function LanguageCourse() {
  const { lang } = useParams<{ lang: string }>();
  const course = lang ? COURSES[lang.toLowerCase()] : null;

  if (!course) return <Navigate to="/roadmaps" replace />;

  const Icon = course.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className={`border-b border-border bg-gradient-to-br ${course.accent}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <Link to="/roadmaps" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Roadmaps
            </Link>
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-background/80 backdrop-blur flex items-center justify-center flex-shrink-0">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">{course.name}</h1>
                <p className="text-muted-foreground text-lg">{course.tagline}</p>
              </div>
              <a
                href={course.file}
                target="_blank" rel="noopener noreferrer"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background/80 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                Open in new tab <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
            <iframe
              src={course.file}
              title={course.name}
              className="w-full"
              style={{ height: "calc(100vh - 240px)", minHeight: "600px", border: 0 }}
              loading="lazy"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
