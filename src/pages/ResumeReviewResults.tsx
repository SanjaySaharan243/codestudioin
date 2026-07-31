import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  CheckCircle2, AlertCircle, XCircle, Download, ArrowRight,
  Loader2, Copy, FileText, Linkedin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

interface Section { score: number; status: string; feedback: string; }
interface LineFeedback { original_text: string; issue: string; rewrite: string; }
interface AnalysisResult {
  overall_ats_score: number;
  sections: Record<string, Section>;
  missing_keywords: string[];
  keyword_matches: string[];
  top_recommendations: string[];
  ats_compatibility: string;
  interview_probability: string;
  line_by_line_feedback?: LineFeedback[];
  linkedin_tips?: string[];
  cover_letter_template?: string;
  raw_feedback?: string;
}

function renderMarkdown(text: string) {
  return text
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>')
    .replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold text-foreground mt-5 mb-2">$1</h3>')
    .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold text-foreground mt-6 mb-3">$1</h2>')
    .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold text-foreground mt-6 mb-4">$1</h1>')
    .replace(/^[-*] (.*$)/gm, '<li class="ml-5 list-disc text-muted-foreground">$1</li>')
    .replace(/\n/g, "<br />");
}


export default function ResumeReviewResults() {
  const { reviewId } = useParams<{ reviewId: string }>();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [review, setReview] = useState<any>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user || !reviewId) return;
    let interval: ReturnType<typeof setInterval>;
    const fetch = async () => {
      const { data } = await supabase
        .from("resume_reviews")
        .select("*")
        .eq("id", reviewId)
        .eq("user_id", user.id)
        .single();
      if (!data) { navigate("/resume-review"); return; }
      setReview(data);
      if (data.analysis_result) {
        setAnalysis(data.analysis_result as unknown as AnalysisResult);
        setLoading(false);
        if (interval) clearInterval(interval);
      } else if (data.status === "pending" || data.status === "analyzing") {
        // keep polling
      } else {
        setLoading(false);
      }
    };
    fetch();
    interval = setInterval(fetch, 3000);
    return () => clearInterval(interval);
  }, [user, reviewId, navigate]);

  const statusDot = (status: string) => {
    if (status === "good") return "bg-green-500";
    if (status === "warning") return "bg-yellow-500";
    return "bg-red-500";
  };

  const scoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Analyzing your resume...</p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Analysis Not Ready</h1>
          <p className="text-muted-foreground mb-6">Please wait while we analyze your resume.</p>
          <Button onClick={() => navigate("/resume-review")}>Back to Resume Review</Button>
        </div>
        <Footer />
      </div>
    );
  }

  // Markdown-only report (AI returns narrative feedback rather than structured JSON)
  if (!analysis.sections || typeof analysis.overall_ats_score !== "number") {
    const raw = analysis.raw_feedback || "";
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <CheckCircle2 className="w-10 h-10 text-green-500 mx-auto mb-3" />
            <h1 className="text-3xl font-bold text-foreground mb-2">Resume Analysis Complete</h1>
            {review?.target_role && <Badge variant="outline">{review.target_role}</Badge>}
          </div>
          {raw ? (
            <Card className="border-border mb-8">
              <CardContent className="pt-6">
                <div className="prose prose-sm dark:prose-invert max-w-none text-sm text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(raw) }} />
              </CardContent>
            </Card>
          ) : (
            <p className="text-center text-muted-foreground mb-8">No analysis content was returned. Please try again.</p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 print:hidden">
            <Button onClick={() => window.print()} variant="outline" className="flex-1">
              <Download className="w-4 h-4 mr-2" /> Download Report
            </Button>
            <Button onClick={() => navigate("/resume-review")} className="flex-1">
              Get Another Review <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const hasAdvanced = !!(analysis.line_by_line_feedback || analysis.linkedin_tips);


  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-12 print:py-4">
        {/* Header */}
        <div className="text-center mb-10">
          <CheckCircle2 className="w-10 h-10 text-green-500 mx-auto mb-3" />
          <h1 className="text-3xl font-bold text-foreground mb-2">Resume Analysis Complete</h1>
          <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
            <Badge variant="outline" className="capitalize">{review?.tier?.replace("_", " ")}</Badge>
            <Badge variant="outline">{review?.target_role}</Badge>
          </div>
        </div>

        {/* ATS Score */}
        <Card className="mb-8 border-border">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative w-36 h-36">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8" className="text-secondary" />
                  <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8"
                    className={scoreColor(analysis.overall_ats_score)}
                    strokeDasharray={`${(analysis.overall_ats_score / 100) * 327} 327`}
                    strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-3xl font-bold ${scoreColor(analysis.overall_ats_score)}`}>{analysis.overall_ats_score}</span>
                  <span className="text-xs text-muted-foreground">ATS Score</span>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">ATS Compatibility: {analysis.ats_compatibility}</Badge>
                  <Badge variant="outline">Interview Probability: {analysis.interview_probability}</Badge>
                </div>
                {review?.tier === "makeover" && review?.status !== "completed" && (
                  <div className="mt-3 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-sm text-yellow-600 dark:text-yellow-400">
                    AI Analysis complete. Human expert review in progress — expected within 48 hours.
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section Scores */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {Object.entries(analysis.sections ?? {}).map(([key, section]) => (
            <Card key={key} className="border-border">
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${statusDot(section.status)}`} />
                  <span className="text-xs font-medium text-foreground capitalize">{key.replace(/_/g, " ")}</span>
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className={`text-xl font-bold ${scoreColor(section.score)}`}>{section.score}</span>
                  <span className="text-xs text-muted-foreground">/100</span>
                </div>
                <p className="text-xs text-muted-foreground">{section.feedback}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Keywords */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-border">
            <CardHeader className="pb-3"><CardTitle className="text-sm text-red-500 flex items-center gap-2"><XCircle className="w-4 h-4" /> Missing Keywords</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {(analysis.missing_keywords ?? []).map((k, i) => (
                  <Badge key={i} variant="destructive" className="bg-red-500/10 text-red-500 border-red-500/30">{k}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardHeader className="pb-3"><CardTitle className="text-sm text-green-500 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Matched Keywords</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {(analysis.keyword_matches ?? []).map((k, i) => (
                  <Badge key={i} className="bg-green-500/10 text-green-500 border-green-500/30">{k}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations */}
        <Card className="mb-8 border-border">
          <CardHeader className="pb-3"><CardTitle className="text-lg">Top Recommendations</CardTitle></CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {(analysis.top_recommendations ?? []).map((rec, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  {rec}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {/* Advanced sections for Expert/Makeover tiers */}
        {hasAdvanced && (
          <Tabs defaultValue="feedback" className="mb-8">
            <TabsList>
              {analysis.line_by_line_feedback && <TabsTrigger value="feedback">Line-by-Line Feedback</TabsTrigger>}
              {analysis.linkedin_tips && <TabsTrigger value="linkedin">LinkedIn Tips</TabsTrigger>}
              {analysis.cover_letter_template && <TabsTrigger value="cover">Cover Letter</TabsTrigger>}
            </TabsList>

            {analysis.line_by_line_feedback && (
              <TabsContent value="feedback">
                <Card className="border-border">
                  <CardContent className="pt-4">
                    <div className="space-y-4">
                      {analysis.line_by_line_feedback.map((item, i) => (
                        <div key={i} className="border border-border rounded-lg p-4 space-y-2">
                          <div className="p-2 rounded bg-yellow-500/10 text-sm text-foreground">{item.original_text}</div>
                          <p className="text-xs text-yellow-600 dark:text-yellow-400">{item.issue}</p>
                          <div className="p-2 rounded bg-green-500/10 text-sm text-foreground">{item.rewrite}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            {analysis.linkedin_tips && (
              <TabsContent value="linkedin">
                <Card className="border-border">
                  <CardHeader className="pb-3"><CardTitle className="text-lg flex items-center gap-2"><Linkedin className="w-5 h-5 text-blue-500" /> LinkedIn Tips</CardTitle></CardHeader>
                  <CardContent>
                    <ol className="space-y-3">
                      {analysis.linkedin_tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/10 text-blue-500 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                          {tip}
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            {analysis.cover_letter_template && (
              <TabsContent value="cover">
                <Card className="border-border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> Cover Letter</CardTitle>
                      <Button size="sm" variant="outline" onClick={() => { navigator.clipboard.writeText(analysis.cover_letter_template!); toast.success("Copied!"); }}>
                        <Copy className="w-3 h-3 mr-1" /> Copy
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap text-sm text-foreground">
                      {analysis.cover_letter_template}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}
          </Tabs>
        )}

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 print:hidden">
          <Button onClick={() => window.print()} variant="outline" className="flex-1">
            <Download className="w-4 h-4 mr-2" /> Download Report
          </Button>
          <Button onClick={() => navigate("/resume-review")} className="flex-1">
            Get Another Review <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
