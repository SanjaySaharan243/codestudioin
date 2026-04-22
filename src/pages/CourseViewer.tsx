import { useParams, Link, Navigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, ExternalLink } from "lucide-react";

const COURSES: Record<string, { file: string; title: string }> = {
  c: { file: "/courses/c.html", title: "C Programming — Complete Course" },
  cpp: { file: "/courses/cpp.html", title: "C++ Complete Course" },
  java: { file: "/courses/java.html", title: "Java Mastery" },
  python: { file: "/courses/python.html", title: "Python Pro" },
  html: { file: "/courses/html.html", title: "HTML & Web Fundamentals" },
};

export default function CourseViewer() {
  const { lang } = useParams<{ lang: string }>();
  const course = lang ? COURSES[lang.toLowerCase()] : undefined;

  if (!course) return <Navigate to="/roadmaps" replace />;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="border-b border-border bg-card/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link
            to="/roadmaps"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Roadmaps
          </Link>
          <h1 className="text-sm md:text-base font-display font-semibold text-foreground truncate">
            {course.title}
          </h1>
          <a
            href={course.file}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="hidden sm:inline">Open Full Page</span>
          </a>
        </div>
      </div>
      <div className="flex-1 w-full bg-background">
        <iframe
          src={course.file}
          title={course.title}
          className="w-full"
          style={{ height: "calc(100vh - 64px - 49px)", border: 0 }}
        />
      </div>
      <Footer />
    </div>
  );
}
