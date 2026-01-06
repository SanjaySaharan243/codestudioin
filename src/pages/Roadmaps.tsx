import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { roadmapCourses } from "@/data/problems";
import { 
  Code, 
  Database, 
  Server, 
  Laptop, 
  Layers, 
  BookOpen,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";

const courseCategories = [
  {
    title: "Python",
    icon: Code,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    courses: roadmapCourses.python,
  },
  {
    title: "Data Structures & Algorithms",
    icon: Layers,
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    courses: roadmapCourses.dsa,
  },
  {
    title: "Object-Oriented Design",
    icon: BookOpen,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    courses: roadmapCourses.oop,
  },
  {
    title: "Databases",
    icon: Database,
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    courses: roadmapCourses.databases,
  },
  {
    title: "System Design",
    icon: Server,
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    courses: roadmapCourses.systemDesign,
  },
  {
    title: "Full Stack",
    icon: Laptop,
    color: "text-primary",
    bgColor: "bg-primary/10",
    courses: roadmapCourses.fullStack,
  },
];

const Roadmaps = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/3 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Learning <span className="gradient-text">Roadmaps</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Track your learning journey with structured courses and practice problems.
          </p>
        </div>
      </section>

      {/* Progress Overview */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-xl text-foreground">Your Progress</h2>
              <p className="text-sm text-muted-foreground">Track your learning journey</p>
            </div>
            <Link 
              to="/dsa-practice"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              Go to Practice
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8">Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courseCategories.map((category, idx) => {
              const Icon = category.icon;
              const totalLessons = category.courses.reduce((acc, c) => acc + c.total, 0);
              const completedLessons = category.courses.reduce((acc, c) => acc + c.completed, 0);
              const progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${category.bgColor}`}>
                      <Icon className={`w-6 h-6 ${category.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-foreground">{category.title}</h3>
                      <p className="text-sm text-muted-foreground">{progress}% Complete</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-2 bg-secondary rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-blue-500 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Courses List */}
                  <div className="space-y-3">
                    {category.courses.map((course, courseIdx) => {
                      const courseProgress = course.total > 0 
                        ? Math.round((course.completed / course.total) * 100) 
                        : 0;
                      return (
                        <a
                          key={courseIdx}
                          href={course.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                        >
                          <div>
                            <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                              {course.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {course.completed} / {course.total}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-muted-foreground">{courseProgress}%</span>
                            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practice Problems Link */}
      <section className="py-12 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Ready to Practice?
          </h2>
          <p className="text-muted-foreground mb-6">
            Apply what you've learned with our curated problem sets.
          </p>
          <Link
            to="/dsa-practice"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Start Practicing
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Roadmaps;
