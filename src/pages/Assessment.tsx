import { useState, useEffect, useCallback } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { QuizPlayer } from "@/components/QuizPlayer";
import { quizDataMap } from "@/data/assessmentQuizData";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import {
  Code, Database, Globe, Server, Cpu, Brain, Layers, Terminal,
  ArrowRight, Users, Clock, BarChart3, CheckCircle2, Sparkles, History, Trophy
} from "lucide-react";

interface AssessmentCategory {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  borderColor: string;
  bgColor: string;
  questions: number;
  duration: string;
  difficulty: string;
  topics: string[];
  takers: string;
}

const categories: AssessmentCategory[] = [
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    description: "Arrays, Trees, Graphs, DP, Sorting, Searching, Recursion & more",
    icon: Code,
    color: "text-primary",
    borderColor: "border-primary/20",
    bgColor: "bg-primary/5",
    questions: 15,
    duration: "20 min",
    difficulty: "Medium-Hard",
    topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "DP", "Sorting", "Searching", "Recursion", "Stacks & Queues"],
    takers: "12,400+",
  },
  {
    id: "dbms",
    title: "Database Management (DBMS)",
    description: "Normalization, SQL queries, Transactions, Indexing, ER diagrams",
    icon: Database,
    color: "text-emerald-500",
    borderColor: "border-emerald-500/20",
    bgColor: "bg-emerald-500/5",
    questions: 12,
    duration: "15 min",
    difficulty: "Medium",
    topics: ["Normalization", "SQL Joins", "Transactions", "ACID", "Indexing", "ER Diagrams"],
    takers: "8,200+",
  },
  {
    id: "os",
    title: "Operating Systems",
    description: "Process management, Memory, Scheduling, Deadlocks, File systems",
    icon: Cpu,
    color: "text-orange-500",
    borderColor: "border-orange-500/20",
    bgColor: "bg-orange-500/5",
    questions: 12,
    duration: "15 min",
    difficulty: "Medium-Hard",
    topics: ["Processes", "Threads", "Scheduling", "Memory Management", "Deadlocks", "Virtual Memory"],
    takers: "7,800+",
  },
  {
    id: "cn",
    title: "Computer Networks",
    description: "OSI Model, TCP/IP, Routing, HTTP, DNS, Subnetting, Protocols",
    icon: Globe,
    color: "text-blue-500",
    borderColor: "border-blue-500/20",
    bgColor: "bg-blue-500/5",
    questions: 12,
    duration: "15 min",
    difficulty: "Medium",
    topics: ["OSI Model", "TCP/IP", "HTTP/HTTPS", "DNS", "Routing", "Subnetting", "Protocols"],
    takers: "6,500+",
  },
  {
    id: "sql",
    title: "SQL Mastery",
    description: "Queries, Joins, Subqueries, Window Functions, Optimization",
    icon: Terminal,
    color: "text-violet-500",
    borderColor: "border-violet-500/20",
    bgColor: "bg-violet-500/5",
    questions: 15,
    duration: "20 min",
    difficulty: "Easy-Medium",
    topics: ["SELECT", "JOINs", "GROUP BY", "Subqueries", "Window Functions", "CTEs", "Query Optimization"],
    takers: "9,100+",
  },
  {
    id: "oops",
    title: "OOP & Core CS",
    description: "Inheritance, Polymorphism, Design Patterns, SOLID principles",
    icon: Layers,
    color: "text-pink-500",
    borderColor: "border-pink-500/20",
    bgColor: "bg-pink-500/5",
    questions: 10,
    duration: "12 min",
    difficulty: "Medium",
    topics: ["Inheritance", "Polymorphism", "Abstraction", "Encapsulation", "SOLID", "Design Patterns"],
    takers: "7,300+",
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Regression, Classification, Neural Networks, NLP, Evaluation metrics",
    icon: Brain,
    color: "text-amber-500",
    borderColor: "border-amber-500/20",
    bgColor: "bg-amber-500/5",
    questions: 12,
    duration: "15 min",
    difficulty: "Medium-Hard",
    topics: ["Linear Regression", "Logistic Regression", "Decision Trees", "Neural Networks", "NLP Basics", "Evaluation Metrics"],
    takers: "5,600+",
  },
  {
    id: "fullstack",
    title: "Full Stack Development",
    description: "React, Node.js, REST APIs, Auth, Databases, Deployment",
    icon: Server,
    color: "text-teal-500",
    borderColor: "border-teal-500/20",
    bgColor: "bg-teal-500/5",
    questions: 15,
    duration: "20 min",
    difficulty: "Medium",
    topics: ["React", "Node.js", "REST APIs", "Authentication", "MongoDB", "Express", "Deployment"],
    takers: "10,200+",
  },
];

interface AssessmentResult {
  id: string;
  category_id: string;
  category_title: string;
  score: number;
  total: number;
  percentage: number;
  time_taken: number;
  created_at: string;
}

const Assessment = () => {
  const { user } = useAuth();
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);
  const [results, setResults] = useState<AssessmentResult[]>([]);

  const fetchResults = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase
      .from("assessment_results")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50);
    if (data) setResults(data as AssessmentResult[]);
  }, [user]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  const getBestScore = (categoryId: string) => {
    const catResults = results.filter(r => r.category_id === categoryId);
    if (catResults.length === 0) return null;
    return Math.max(...catResults.map(r => r.percentage));
  };

  const getAttemptCount = (categoryId: string) => {
    return results.filter(r => r.category_id === categoryId).length;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Free Skill Assessment
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Test Your <span className="gradient-text">Placement Readiness</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Take topic-wise assessments to identify your strengths & weak areas. 
              Trusted by <strong className="text-foreground">75,000+</strong> students across India.
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {[
              { icon: Users, label: "75K+ Students", value: "Assessed" },
              { icon: BarChart3, label: "Avg Score", value: "54%" },
              { icon: CheckCircle2, label: "8 Categories", value: "Available" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-card border border-border">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`relative rounded-2xl border ${cat.borderColor} ${cat.bgColor} p-5 transition-all hover:shadow-lg hover:shadow-black/5 cursor-pointer group`}
                onClick={() => setExpandedCard(expandedCard === cat.id ? null : cat.id)}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl ${cat.bgColor} border ${cat.borderColor} flex items-center justify-center mb-4`}>
                  <cat.icon className={`w-6 h-6 ${cat.color}`} />
                </div>

                <h3 className="font-display font-bold text-foreground text-lg mb-1">{cat.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{cat.description}</p>

                {/* Meta */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-card border border-border text-muted-foreground">
                    <BarChart3 className="w-3 h-3" /> {cat.questions} Qs
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-card border border-border text-muted-foreground">
                    <Clock className="w-3 h-3" /> {cat.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-card border border-border text-muted-foreground">
                    {cat.difficulty}
                  </span>
                </div>

                {/* Topics (expanded) */}
                {expandedCard === cat.id && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {cat.topics.map(topic => (
                      <span key={topic} className={`text-[11px] px-2 py-0.5 rounded-full ${cat.bgColor} border ${cat.borderColor} ${cat.color} font-medium`}>
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                {/* Best Score Badge */}
                {getBestScore(cat.id) !== null && (
                  <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-card border border-border">
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-xs font-bold text-foreground">Best: {getBestScore(cat.id)}%</span>
                    <span className="text-xs text-muted-foreground ml-auto">{getAttemptCount(cat.id)} attempt{getAttemptCount(cat.id) !== 1 ? "s" : ""}</span>
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    <Users className="w-3 h-3 inline mr-1" />{cat.takers} taken
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveQuiz(cat.id);
                    }}
                    className={`inline-flex items-center gap-1 text-sm font-bold ${cat.color} hover:underline`}
                  >
                    {getBestScore(cat.id) !== null ? "Retake" : "Start"} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quiz Player */}
          {activeQuiz && quizDataMap[activeQuiz] && (() => {
            const cat = categories.find(c => c.id === activeQuiz)!;
            return (
              <QuizPlayer
                categoryId={cat.id}
                categoryTitle={cat.title}
                questions={quizDataMap[activeQuiz]}
                durationMinutes={parseInt(cat.duration)}
                color={cat.color}
                onClose={() => setActiveQuiz(null)}
                onResultSaved={fetchResults}
              />
            );
          })()}

          {/* Recent History */}
          {results.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-display font-bold text-foreground mb-4 flex items-center gap-2">
                <History className="w-5 h-5 text-primary" /> Your Recent Attempts
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {results.slice(0, 9).map((r) => (
                  <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                      r.percentage >= 70 ? "bg-emerald-500/10 text-emerald-500" :
                      r.percentage >= 40 ? "bg-amber-500/10 text-amber-500" :
                      "bg-red-500/10 text-red-500"
                    }`}>
                      {r.percentage}%
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{r.category_title}</p>
                      <p className="text-xs text-muted-foreground">
                        {r.score}/{r.total} • {Math.floor(r.time_taken / 60)}m {r.time_taken % 60}s • {new Date(r.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Want Detailed Analysis?</h2>
            <p className="text-muted-foreground mb-6">
              Upgrade to Premium for personalized study plans based on your assessment results.
            </p>
            <Link to="/premium-vault"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon">
              Unlock Premium <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Assessment;
