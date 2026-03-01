import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Code, Zap, TrendingUp, BookOpen } from "lucide-react";

const FloatingCard = ({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay + 0.5, duration: 0.6 }}
    className={`absolute bg-card rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.1)] border border-border p-4 hidden lg:flex ${className}`}
    style={{ animation: `floatCard ${6 + delay}s ease-in-out infinite`, animationDelay: `${delay}s` }}
  >
    {children}
  </motion.div>
);

export const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-background">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-neon-green/[0.02]" />

      {/* Floating Cards */}
      <FloatingCard className="top-[18%] left-[6%] items-center gap-3 z-20" delay={0}>
        <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
          <CheckCircle className="w-5 h-5 text-green-500" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">450+ Problems</p>
          <p className="text-xs text-muted-foreground">DSA Solved</p>
        </div>
      </FloatingCard>

      <FloatingCard className="top-[22%] right-[8%] flex-col gap-2 z-20" delay={1.5}>
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-500" />
          <span className="text-sm font-semibold text-foreground">Daily Practice</span>
        </div>
        <p className="text-xs text-muted-foreground">Keep your streak going 🔥</p>
      </FloatingCard>

      <FloatingCard className="bottom-[22%] left-[10%] items-center gap-3 z-20" delay={2.5}>
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">12,000+</p>
          <p className="text-xs text-muted-foreground">Active Students</p>
        </div>
      </FloatingCard>

      <FloatingCard className="bottom-[28%] right-[6%] items-center gap-3 z-20" delay={3}>
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-purple-500" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">50+ Topics</p>
          <p className="text-xs text-muted-foreground">Comprehensive</p>
        </div>
      </FloatingCard>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-muted-foreground mb-8 shadow-sm"
          >
            <span className="text-base">🔥</span>
            Join 12,000+ Students Preparing Daily
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1] mb-6 max-w-4xl"
          >
            Crack Your Dream
            <br />
            <span className="gradient-text-neon">Tech Job</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground mb-4 max-w-2xl"
          >
            All-in-one Placement Preparation Hub for B.Tech CSE Students
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="text-base text-muted-foreground/80 mb-10 max-w-xl"
          >
            DSA, Aptitude, Projects, Notes, Job Portals, CS Subjects, Interview Prep & more.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-10"
          >
            <Link
              to="/auth"
              className="btn-gradient px-8 py-4 rounded-xl text-base shadow-lg hover:shadow-xl w-full sm:w-auto text-center flex items-center justify-center gap-2"
            >
              Start Learning Free
              <span>→</span>
            </Link>

            <Link
              to="/roadmaps"
              className="btn-glass px-8 py-4 rounded-xl text-base w-full sm:w-auto text-center"
            >
              Browse Roadmaps
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-wrap items-center gap-6 justify-center text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-green-500" /> 100% Free Core Content
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-green-500" /> No Credit Card
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-green-500" /> Trusted by 200+ Colleges
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
