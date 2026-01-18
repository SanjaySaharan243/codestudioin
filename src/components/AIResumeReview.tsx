import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileSearch, Sparkles, Upload, Loader2, Copy, Check } from "lucide-react";
import { toast } from "sonner";

export const AIResumeReview = () => {
  const [resumeText, setResumeText] = useState("");
  const [reviewResult, setReviewResult] = useState("");
  const [enhanceResult, setEnhanceResult] = useState("");
  const [isReviewing, setIsReviewing] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type === "text/plain" || file.name.endsWith(".txt")) {
      const text = await file.text();
      setResumeText(text);
      toast.success("Resume uploaded successfully!");
    } else {
      toast.info("Please paste your resume text directly for best results.");
    }
  };

  const streamAnalysis = async (action: "review" | "enhance", setResult: (text: string) => void) => {
    const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-resume-review`;

    const resp = await fetch(CHAT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
      body: JSON.stringify({ resumeText, action }),
    });

    if (!resp.ok) {
      const errorData = await resp.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to analyze resume");
    }

    const reader = resp.body?.getReader();
    if (!reader) throw new Error("No response body");

    const decoder = new TextDecoder();
    let textBuffer = "";
    let fullContent = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      textBuffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
        let line = textBuffer.slice(0, newlineIndex);
        textBuffer = textBuffer.slice(newlineIndex + 1);

        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (line.startsWith(":") || line.trim() === "") continue;
        if (!line.startsWith("data: ")) continue;

        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") break;

        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content as string | undefined;
          if (content) {
            fullContent += content;
            setResult(fullContent);
          }
        } catch {
          textBuffer = line + "\n" + textBuffer;
          break;
        }
      }
    }
  };

  const handleReview = async () => {
    if (!resumeText.trim()) {
      toast.error("Please provide your resume text first.");
      return;
    }

    setIsReviewing(true);
    setReviewResult("");

    try {
      await streamAnalysis("review", setReviewResult);
      toast.success("Resume review complete!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to review resume");
    } finally {
      setIsReviewing(false);
    }
  };

  const handleEnhance = async () => {
    if (!resumeText.trim()) {
      toast.error("Please provide your resume text first.");
      return;
    }

    setIsEnhancing(true);
    setEnhanceResult("");

    try {
      await streamAnalysis("enhance", setEnhanceResult);
      toast.success("Resume enhancement complete!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to enhance resume");
    } finally {
      setIsEnhancing(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const renderMarkdown = (text: string) => {
    // Simple markdown rendering for display
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold text-foreground mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold text-foreground mt-6 mb-3">$1</h2>')
      .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold text-foreground mt-6 mb-4">$1</h1>')
      .replace(/^- (.*$)/gm, '<li class="ml-4 text-muted-foreground">• $1</li>')
      .replace(/✨/g, '<span class="text-yellow-400">✨</span>')
      .replace(/\n/g, '<br />');
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <FileSearch className="w-6 h-6 text-primary" />
          AI Resume Review & Enhance
        </CardTitle>
        <CardDescription>
          Get detailed feedback on your resume and AI-powered improvements
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Your Resume</label>
          <div className="flex gap-2">
            <label className="flex-1">
              <div className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
                <Upload className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Upload .txt file or paste below</span>
              </div>
              <input type="file" accept=".txt" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
          <Textarea
            placeholder="Paste your resume text here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="min-h-[150px] bg-secondary/50 border-border"
          />
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleReview}
            disabled={isReviewing || isEnhancing || !resumeText.trim()}
            variant="outline"
            className="flex-1"
          >
            {isReviewing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Reviewing...
              </>
            ) : (
              <>
                <FileSearch className="w-4 h-4 mr-2" />
                Review Resume
              </>
            )}
          </Button>
          <Button
            onClick={handleEnhance}
            disabled={isReviewing || isEnhancing || !resumeText.trim()}
            className="flex-1 btn-neon"
          >
            {isEnhancing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Enhancing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Enhance Resume
              </>
            )}
          </Button>
        </div>

        {(reviewResult || enhanceResult) && (
          <Tabs defaultValue={reviewResult ? "review" : "enhance"} className="mt-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="review" disabled={!reviewResult}>
                Review Results
              </TabsTrigger>
              <TabsTrigger value="enhance" disabled={!enhanceResult}>
                Enhanced Version
              </TabsTrigger>
            </TabsList>
            <TabsContent value="review" className="mt-4">
              {reviewResult && (
                <div className="relative">
                  <div
                    className="p-4 bg-secondary/30 rounded-lg border border-border max-h-[400px] overflow-y-auto prose prose-invert prose-sm"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(reviewResult) }}
                  />
                </div>
              )}
            </TabsContent>
            <TabsContent value="enhance" className="mt-4">
              {enhanceResult && (
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(enhanceResult)}
                    className="absolute top-2 right-2 z-10"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                  <div
                    className="p-4 bg-secondary/30 rounded-lg border border-border max-h-[400px] overflow-y-auto prose prose-invert prose-sm"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(enhanceResult) }}
                  />
                </div>
              )}
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
};
