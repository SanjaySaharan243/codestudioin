import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  CheckCircle2, ArrowRight, Download, Trophy, Brain,
  Code, MessageSquare, Clock, Star, Loader2, AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface FeedbackReport {
  overall_score: number;
  problem_solving: number;
  code_quality: number;
  communication: number;
  time_management: number;
  readiness_level: string;
  strengths: string[];
  improvements: string[];
  detailed_feedback: string;
  next_steps: string[];
}

export default function InterviewReport() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [report, setReport] = useState<FeedbackReport | null>(null);
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user || !sessionId) return;
    const fetchReport = async () => {
      const { data, error } = await supabase
        .from("ai_interview_sessions")
        .select("*")
        .eq("id", sessionId)
        .eq("user_id", user.id)
        .single();
      if (error || !data) {
        navigate("/mock-interviews");
        return;
      }
      setSession(data);
      if (data.feedback_report) {
        setReport(data.feedback_report as unknown as FeedbackReport);
      }
      setLoading(false);
    };
    fetchReport();
  }, [user, sessionId, navigate]);

  const scoreColor = (score: number, max = 100) => {
    const pct = (score / max) * 100;
    if (pct >= 80) return "text-green-500";
    if (pct >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const progressColor = (score: number) => {
    if (score >= 8) return "bg-green-500";
    if (score >= 5) return "bg-yellow-500";
    return "bg-red-500";
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Report Not Available</h1>
          <p className="text-muted-foreground mb-6">This interview session hasn't been completed yet.</p>
          <Button onClick={() => navigate("/mock-interviews")}>Back to Mock Interviews</Button>
        </div>
        <Footer />
      </div>
    );
  }

  const scores = [
    { label: "Problem Solving", value: report.problem_solving, icon: Brain },
    { label: "Code Quality", value: report.code_quality, icon: Code },
    { label: "Communication", value: report.communication, icon: MessageSquare },
    { label: "Time Management", value: report.time_management, icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-12 print:py-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 p-3 rounded-full bg-green-500/10 mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Interview Complete</h1>
          <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
            {session?.started_at && (
              <span>{new Date(session.started_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
            )}
            <Badge variant="outline" className="capitalize">{session?.interview_type?.replace("_", " ") || "DSA"}</Badge>
          </div>
        </div>

        {/* Overall Score */}
        <Card className="mb-8 border-border">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative w-36 h-36">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8" className="text-secondary" />
                  <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8"
                    className={scoreColor(report.overall_score)}
                    strokeDasharray={`${(report.overall_score / 100) * 327} 327`}
                    strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-3xl font-bold ${scoreColor(report.overall_score)}`}>{report.overall_score}</span>
                  <span className="text-xs text-muted-foreground">/ 100</span>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-xl font-bold text-foreground mb-1">Overall Score</h2>
                <Badge className="bg-green-500/10 text-green-500 border-green-500/30 mb-3">
                  <Star className="w-3 h-3 mr-1" /> {report.readiness_level}
                </Badge>
                <p className="text-sm text-muted-foreground">{report.detailed_feedback}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Score Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {scores.map((s) => (
            <Card key={s.label} className="border-border">
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <s.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{s.label}</span>
                  <span className={`ml-auto text-sm font-bold ${scoreColor(s.value, 10)}`}>{s.value}/10</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${progressColor(s.value)}`} style={{ width: `${s.value * 10}%` }} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Strengths & Improvements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" /> Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {report.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="mt-1 w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-500" /> Areas to Improve
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {report.improvements.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="mt-1 w-2 h-2 rounded-full bg-yellow-500 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Next Steps */}
        <Card className="mb-8 border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" /> Next Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {report.next_steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 print:hidden">
          <Button onClick={() => window.print()} variant="outline" className="flex-1">
            <Download className="w-4 h-4 mr-2" /> Download as PDF
          </Button>
          <Button onClick={() => navigate("/mock-interviews")} variant="outline" className="flex-1">
            Book Human Expert Interview
          </Button>
          <Button onClick={() => navigate("/mock-interviews")} className="flex-1">
            Practice Again <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
