import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileSearch, Sparkles, Upload, Loader2, Copy, Check, FileText, Shield, Target, TrendingUp, RefreshCw, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { AISignInPrompt, makeRequestId, readErrorFromResponse, AIErrorState } from "@/components/ai/AIUtils";

export const AIResumeReview = () => {
  const { user } = useAuth();
  const [resumeText, setResumeText] = useState("");
  const [reviewResult, setReviewResult] = useState("");
  const [enhanceResult, setEnhanceResult] = useState("");
  const [isReviewing, setIsReviewing] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [lastError, setLastError] = useState<AIErrorState | null>(null);
  const [lastAction, setLastAction] = useState<null | (() => void)>(null);

  if (!user) return <AISignInPrompt feature="AI Resume Review" />;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !['pdf', 'doc', 'docx', 'txt'].includes(ext)) {
      toast.error("Please upload a PDF, DOC, DOCX, or TXT file.");
      return;
    }
    if (ext === 'txt') {
      setResumeText(await file.text());
      setUploadedFileName(file.name);
      toast.success("Resume uploaded!");
      return;
    }
    setIsUploading(true);
    const requestId = makeRequestId();
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        toast.error("Please sign in to upload a resume.");
        setIsUploading(false);
        return;
      }
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/parse-resume`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          'X-Request-Id': requestId,
        },
        body: formData,
      });
      if (!response.ok) {
        const err = await readErrorFromResponse(response, requestId);
        setLastError(err);
        setLastAction(() => () => handleFileUpload(e));
        toast.error(err.message);
        return;
      }
      const data = await response.json();
      setResumeText(data.text);
      setUploadedFileName(file.name);
      setLastError(null);
      toast.success("Resume parsed!");
    } catch (error: any) {
      const msg = error?.message || "Network error parsing file.";
      setLastError({ message: msg, requestId });
      toast.error(msg);
    } finally {
      setIsUploading(false);
    }
  };

  const streamAnalysis = async (action: "review" | "enhance", setResult: (text: string) => void) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      throw new Error("Please sign in to use the resume analyzer.");
    }
    const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-resume-review`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      },
      body: JSON.stringify({ resumeText, action }),
    });
    if (!resp.ok) throw new Error((await resp.json().catch(() => ({}))).error || "Failed to analyze");
    const reader = resp.body?.getReader();
    if (!reader) throw new Error("No response body");
    const decoder = new TextDecoder();
    let textBuffer = "", fullContent = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      textBuffer += decoder.decode(value, { stream: true });
      let i: number;
      while ((i = textBuffer.indexOf("\n")) !== -1) {
        let line = textBuffer.slice(0, i);
        textBuffer = textBuffer.slice(i + 1);
        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (line.startsWith(":") || line.trim() === "" || !line.startsWith("data: ")) continue;
        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") break;
        try {
          const content = JSON.parse(jsonStr).choices?.[0]?.delta?.content;
          if (content) { fullContent += content; setResult(fullContent); }
        } catch { textBuffer = line + "\n" + textBuffer; break; }
      }
    }
  };

  const streamAnalysis = async (action: "review" | "enhance", setResult: (text: string) => void) => {
    const requestId = makeRequestId();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      throw Object.assign(new Error("Please sign in to use the resume analyzer."), { requestId });
    }
    const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-resume-review`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        'X-Request-Id': requestId,
      },
      body: JSON.stringify({ resumeText, action }),
    });
    if (!resp.ok) {
      const err = await readErrorFromResponse(resp, requestId);
      throw Object.assign(new Error(err.message), { aiError: err });
    }
    const reader = resp.body?.getReader();
    if (!reader) throw new Error("No response body");
    const decoder = new TextDecoder();
    let textBuffer = "", fullContent = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      textBuffer += decoder.decode(value, { stream: true });
      let i: number;
      while ((i = textBuffer.indexOf("\n")) !== -1) {
        let line = textBuffer.slice(0, i);
        textBuffer = textBuffer.slice(i + 1);
        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (line.startsWith(":") || line.trim() === "" || !line.startsWith("data: ")) continue;
        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") break;
        try {
          const content = JSON.parse(jsonStr).choices?.[0]?.delta?.content;
          if (content) { fullContent += content; setResult(fullContent); }
        } catch { textBuffer = line + "\n" + textBuffer; break; }
      }
    }
  };

  const runAction = async (action: "review" | "enhance") => {
    if (!resumeText.trim()) { toast.error("Provide your resume first."); return; }
    const isReview = action === "review";
    isReview ? setIsReviewing(true) : setIsEnhancing(true);
    isReview ? setReviewResult("") : setEnhanceResult("");
    setLastError(null);
    setLastAction(() => () => runAction(action));
    try {
      await streamAnalysis(action, isReview ? setReviewResult : setEnhanceResult);
      toast.success(isReview ? "Review complete!" : "Enhancement complete!");
    } catch (error: any) {
      const err: AIErrorState = error.aiError || { message: error?.message || "Failed", requestId: error?.requestId };
      setLastError(err);
      toast.error(err.message);
    } finally {
      isReview ? setIsReviewing(false) : setIsEnhancing(false);
    }
  };

  const handleReview = () => runAction("review");
  const handleEnhance = () => runAction("enhance");

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true); toast.success("Copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const renderMarkdown = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold text-foreground mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold text-foreground mt-6 mb-3">$1</h2>')
      .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold text-foreground mt-6 mb-4">$1</h1>')
      .replace(/^- (.*$)/gm, '<li class="ml-4 text-muted-foreground">• $1</li>')
      .replace(/✨/g, '<span class="text-yellow-400">★</span>')
      .replace(/\n/g, '<br />');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <FileSearch className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold text-foreground">AI Resume Analyzer</h2>
          <p className="text-sm text-muted-foreground">ATS scoring, improvements & enhanced version</p>
        </div>
      </div>

      {/* Feature pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { icon: Shield, label: "ATS Score" },
          { icon: Target, label: "Keyword Optimization" },
          { icon: TrendingUp, label: "Impact Enhancement" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-xs font-medium text-primary">
            <Icon className="w-3 h-3" /> {label}
          </div>
        ))}
      </div>

      {/* Upload */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" /> Upload Resume
        </label>
        <label className="block">
          <div className={`flex items-center justify-center gap-3 p-6 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
            isUploading ? 'border-primary bg-primary/5' : uploadedFileName ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-secondary/50'
          }`}>
            {isUploading ? (
              <><Loader2 className="w-5 h-5 text-primary animate-spin" /><span className="text-primary font-medium">Parsing...</span></>
            ) : uploadedFileName ? (
              <><FileText className="w-5 h-5 text-primary" /><span className="text-primary font-medium">{uploadedFileName}</span></>
            ) : (
              <><Upload className="w-5 h-5 text-muted-foreground" /><span className="text-muted-foreground">Upload PDF, DOC, DOCX, or TXT</span></>
            )}
          </div>
          <input type="file" accept=".pdf,.doc,.docx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
            onChange={handleFileUpload} className="hidden" disabled={isUploading} />
        </label>
        <Textarea placeholder="Or paste your resume text here..." value={resumeText}
          onChange={(e) => setResumeText(e.target.value)} className="min-h-[120px] bg-secondary/30 border-border resize-none" />
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button onClick={handleReview} disabled={isReviewing || isEnhancing || isUploading || !resumeText.trim()}
          variant="outline" className="h-12 border-border hover:border-primary/50">
          {isReviewing ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...</>
            : <><FileSearch className="w-4 h-4 mr-2" /> Review Resume</>}
        </Button>
        <Button onClick={handleEnhance} disabled={isReviewing || isEnhancing || isUploading || !resumeText.trim()}
          className="h-12 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold">
          {isEnhancing ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Enhancing...</>
            : <><Sparkles className="w-4 h-4 mr-2" /> Enhance Resume</>}
        </Button>
      </div>

      {/* Results */}
      {(reviewResult || enhanceResult) && (
        <Tabs defaultValue={reviewResult ? "review" : "enhance"} className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="review" disabled={!reviewResult}>Review Results</TabsTrigger>
            <TabsTrigger value="enhance" disabled={!enhanceResult}>Enhanced Version</TabsTrigger>
          </TabsList>
          <TabsContent value="review" className="mt-4">
            {reviewResult && (
              <div className="p-4 bg-secondary/20 rounded-2xl border border-border max-h-[400px] overflow-y-auto prose prose-invert prose-sm"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(reviewResult) }} />
            )}
          </TabsContent>
          <TabsContent value="enhance" className="mt-4">
            {enhanceResult && (
              <div className="relative">
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(enhanceResult)}
                  className="absolute top-2 right-2 z-10">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
                <div className="p-4 bg-secondary/20 rounded-2xl border border-border max-h-[400px] overflow-y-auto prose prose-invert prose-sm"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(enhanceResult) }} />
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
};
