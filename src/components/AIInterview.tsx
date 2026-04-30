import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Bot, Send, Upload, User, Loader2, RefreshCw, History, Trash2, FileText,
  Video, VideoOff, Mic, MicOff, Circle, Square, Clock, Sparkles,
  Code, Brain, Users, Award, TrendingUp, AlertTriangle, CheckCircle2
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

type InterviewSession = {
  id: string;
  firebase_uid: string;
  role: string;
  resume_text: string | null;
  messages: { role: "user" | "assistant"; content: string }[];
  score: number | null;
  feedback: string | null;
  created_at: string;
  updated_at: string;
};

type InterviewCategory = "behavioral" | "dsa" | "system-design" | "mixed";

async function getInterviewHistory(userId: string): Promise<InterviewSession[]> {
  const { data, error } = await supabase
    .from("interview_history")
    .select("*")
    .eq("firebase_uid", userId)
    .order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return (data || []).map(s => ({ ...s, messages: Array.isArray(s.messages) ? s.messages as any : [] }));
}

async function saveInterviewSession(d: { firebase_uid: string; role: string; resume_text: string | null; messages: any; score: number | null; feedback: string | null }): Promise<string | null> {
  const { data, error } = await supabase.from("interview_history").insert(d).select("id").single();
  if (error) { console.error(error); return null; }
  return data?.id || null;
}

async function updateInterviewSession(sessionId: string, updates: { messages?: any; score?: number | null; feedback?: string | null }): Promise<boolean> {
  const { error } = await supabase.from("interview_history").update(updates).eq("id", sessionId);
  if (error) { console.error(error); return false; }
  return true;
}

async function deleteInterviewSession(sessionId: string): Promise<boolean> {
  const { error } = await supabase.from("interview_history").delete().eq("id", sessionId);
  if (error) { console.error(error); return false; }
  return true;
}

type Message = { role: "user" | "assistant"; content: string };

const CATEGORIES: { id: InterviewCategory; label: string; icon: any; description: string }[] = [
  { id: "mixed", label: "Full Interview", icon: Sparkles, description: "Technical + Behavioral mix" },
  { id: "dsa", label: "DSA / Coding", icon: Code, description: "Data structures & algorithms" },
  { id: "system-design", label: "System Design", icon: Brain, description: "HLD, LLD & architecture" },
  { id: "behavioral", label: "Behavioral", icon: Users, description: "STAR method, leadership" },
];

export const AIInterview = () => {
  const { user } = useAuth();
  const [resumeText, setResumeText] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState<InterviewCategory>("mixed");
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewEnded, setInterviewEnded] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [history, setHistory] = useState<InterviewSession[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [feedbackSummary, setFeedbackSummary] = useState<{ score: number; strengths: string[]; weaknesses: string[]; overall: string } | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Webcam & Voice states
  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (user && historyOpen) fetchHistory();
  }, [user, historyOpen]);

  useEffect(() => {
    return () => {
      stopCamera();
      stopRecognition();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (interviewStarted && !interviewEnded && elapsedTime === 0) {
      timerRef.current = setInterval(() => setElapsedTime(t => t + 1), 1000);
    }
    if ((!interviewStarted || interviewEnded) && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [interviewStarted, interviewEnded]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  // CRITICAL: getUserMedia called directly in click handler
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraOn(true);
    } catch (err) {
      if (err instanceof Error && err.name === "NotAllowedError") {
        toast.error("Camera access denied. Please check browser permissions.");
      } else {
        toast.error("Unable to access camera. Please check permissions.");
      }
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraOn(false);
  };

  const toggleCamera = () => cameraOn ? stopCamera() : startCamera();

  const startRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Speech recognition not supported in this browser. Try Chrome.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    let finalTranscript = "";
    recognition.onresult = (event: any) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + " ";
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      setUserInput(finalTranscript + interim);
    };
    recognition.onerror = () => toast.error("Speech recognition error.");
    recognition.onend = () => {
      if (micOn) recognition.start();
    };
    recognition.start();
    recognitionRef.current = recognition;
    setMicOn(true);
    setIsRecording(true);
  };

  const stopRecognition = () => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setMicOn(false);
    setIsRecording(false);
  };

  const toggleMic = () => micOn ? stopRecognition() : startRecognition();

  const fetchHistory = async () => {
    if (!user) return;
    const data = await getInterviewHistory(user.id);
    setHistory(data);
  };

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
        },
        body: formData,
      });
      if (!response.ok) throw new Error((await response.json()).error || 'Failed to parse');
      const data = await response.json();
      setResumeText(data.text);
      setUploadedFileName(file.name);
      toast.success("Resume parsed!");
    } catch (error) {
      toast.error("Failed to parse file. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: "smooth" });

  const saveToHistory = async (finalMessages: Message[]) => {
    if (!user) return;
    if (currentSessionId) {
      await updateInterviewSession(currentSessionId, { messages: finalMessages });
    } else {
      const sessionId = await saveInterviewSession({
        firebase_uid: user.id, role, resume_text: resumeText,
        messages: finalMessages, score: null, feedback: null,
      });
      setCurrentSessionId(sessionId);
    }
  };

  const streamResponse = async (messagesPayload: Message[]) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      throw new Error("Please sign in to start an interview.");
    }
    const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-interview`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      },
      body: JSON.stringify({ resumeText, role, category, previousMessages: messagesPayload }),
    });
    if (!resp.ok) throw new Error((await resp.json().catch(() => ({}))).error || "Failed to get response");
    const reader = resp.body?.getReader();
    if (!reader) throw new Error("No response body");
    const decoder = new TextDecoder();
    let textBuffer = "", assistantContent = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      textBuffer += decoder.decode(value, { stream: true });
      let newlineIndex: number;
      while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
        let line = textBuffer.slice(0, newlineIndex);
        textBuffer = textBuffer.slice(newlineIndex + 1);
        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (line.startsWith(":") || line.trim() === "" || !line.startsWith("data: ")) continue;
        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") break;
        try {
          const content = JSON.parse(jsonStr).choices?.[0]?.delta?.content;
          if (content) {
            assistantContent += content;
            setMessages(prev => {
              const last = prev[prev.length - 1];
              if (last?.role === "assistant") return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantContent } : m);
              return [...prev, { role: "assistant", content: assistantContent }];
            });
            scrollToBottom();
          }
        } catch { textBuffer = line + "\n" + textBuffer; break; }
      }
    }
    return assistantContent;
  };

  const startInterview = async () => {
    if (!resumeText.trim() || !role.trim()) {
      toast.error("Please provide your resume and role.");
      return;
    }
    setIsLoading(true);
    setInterviewStarted(true);
    setInterviewEnded(false);
    setFeedbackSummary(null);
    setCurrentSessionId(null);

    // Start camera directly in click handler for browser permission context
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      setCameraOn(true);
      // We'll assign to video ref after render via effect
      setTimeout(() => {
        if (videoRef.current && streamRef.current) {
          videoRef.current.srcObject = streamRef.current;
          videoRef.current.play().catch(() => {});
        }
      }, 100);
    } catch {
      // Camera denied — continue without it
    }

    try {
      await streamResponse([{ role: "user", content: "Start the interview" }]);
      setMessages(prev => { if (user) saveToHistory(prev); return prev; });
    } catch (error) {
      toast.error("Failed to start interview. Please try again.");
      setInterviewStarted(false);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!userInput.trim() || isLoading) return;
    const userMessage: Message = { role: "user", content: userInput };
    const updated = [...messages, userMessage];
    setMessages(updated);
    setUserInput("");
    setIsLoading(true);
    try {
      await streamResponse(updated);
      setMessages(prev => { if (user) saveToHistory(prev); return prev; });
    } catch (error) {
      toast.error("Failed to get response. Please try again.");
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  const endInterview = async () => {
    setIsLoading(true);
    stopCamera();
    stopRecognition();

    // Request feedback summary from AI
    const feedbackRequest: Message = { role: "user", content: "The interview is now over. Please provide a detailed feedback summary in this exact JSON format (no markdown, just raw JSON): {\"score\": <number 1-10>, \"strengths\": [\"strength1\", \"strength2\", \"strength3\"], \"weaknesses\": [\"weakness1\", \"weakness2\", \"weakness3\"], \"overall\": \"brief overall assessment\"}" };
    const allMessages = [...messages, feedbackRequest];
    setMessages(allMessages);

    try {
      const response = await streamResponse(allMessages);
      // Try to parse JSON from the response
      try {
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          setFeedbackSummary({
            score: Math.min(10, Math.max(1, parsed.score || 5)),
            strengths: parsed.strengths || [],
            weaknesses: parsed.weaknesses || [],
            overall: parsed.overall || "Interview completed.",
          });
          // Save score & feedback to history
          if (user && currentSessionId) {
            await updateInterviewSession(currentSessionId, {
              messages: allMessages,
              score: parsed.score,
              feedback: parsed.overall,
            });
          }
        }
      } catch {
        // If JSON parsing fails, show generic feedback
        setFeedbackSummary({
          score: 6,
          strengths: ["Good communication", "Attempted all questions"],
          weaknesses: ["Could improve depth of answers"],
          overall: response.slice(0, 200),
        });
      }
    } catch (error) {
      toast.error("Failed to generate feedback");
    } finally {
      setIsLoading(false);
      setInterviewEnded(true);
    }
  };

  const resetInterview = () => {
    setMessages([]);
    setInterviewStarted(false);
    setInterviewEnded(false);
    setUserInput("");
    setCurrentSessionId(null);
    setFeedbackSummary(null);
    setElapsedTime(0);
    stopCamera();
    stopRecognition();
  };

  const loadSession = (session: InterviewSession) => {
    setMessages(session.messages);
    setRole(session.role);
    setInterviewStarted(true);
    setCurrentSessionId(session.id || null);
    setHistoryOpen(false);
    toast.success("Session loaded!");
  };

  const handleDeleteSession = async (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteInterviewSession(sessionId);
    setHistory(prev => prev.filter(s => s.id !== sessionId));
    toast.success("Deleted");
  };

  // Feedback summary screen
  if (interviewEnded && feedbackSummary) {
    const scoreColor = feedbackSummary.score >= 7 ? "text-emerald-500" : feedbackSummary.score >= 5 ? "text-yellow-500" : "text-red-500";
    const scoreBg = feedbackSummary.score >= 7 ? "from-emerald-500/20 to-emerald-600/10" : feedbackSummary.score >= 5 ? "from-yellow-500/20 to-yellow-600/10" : "from-red-500/20 to-red-600/10";

    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4">
            <Award className="w-4 h-4" /> Interview Complete
          </div>
          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Performance Summary</h2>
          <p className="text-sm text-muted-foreground">Role: {role} • Duration: {formatTime(elapsedTime)} • {messages.length} exchanges</p>
        </div>

        {/* Score circle */}
        <div className={`flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br ${scoreBg} border border-border`}>
          <div className={`text-6xl font-display font-black ${scoreColor}`}>{feedbackSummary.score}</div>
          <div className="text-sm text-muted-foreground font-medium mt-1">out of 10</div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-foreground">Strengths</h3>
            </div>
            <ul className="space-y-2">
              {feedbackSummary.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-2xl bg-yellow-500/5 border border-yellow-500/20">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              <h3 className="font-bold text-foreground">Areas to Improve</h3>
            </div>
            <ul className="space-y-2">
              {feedbackSummary.weaknesses.map((w, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <AlertTriangle className="w-3.5 h-3.5 text-yellow-500 mt-0.5 flex-shrink-0" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Overall */}
        <div className="p-4 rounded-2xl bg-secondary/30 border border-border">
          <h3 className="font-bold text-foreground mb-2">Overall Assessment</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{feedbackSummary.overall}</p>
        </div>

        <div className="flex gap-3">
          <Button onClick={resetInterview} className="flex-1 h-12 bg-gradient-to-r from-primary to-blue-600 text-primary-foreground font-bold">
            <RefreshCw className="w-4 h-4 mr-2" /> Start New Interview
          </Button>
        </div>
      </div>
    );
  }

  // Setup form
  if (!interviewStarted) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/30">
              <Bot className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-foreground">AI Mock Interview</h2>
              <p className="text-sm text-muted-foreground">Webcam + Voice enabled interview simulator</p>
            </div>
          </div>
          {user && (
            <Dialog open={historyOpen} onOpenChange={setHistoryOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="border-border">
                  <History className="w-4 h-4 mr-2" /> History
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader><DialogTitle>Interview History</DialogTitle></DialogHeader>
                <ScrollArea className="max-h-[400px]">
                  {history.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No history yet</p>
                  ) : (
                    <div className="space-y-2">
                      {history.map(session => (
                        <div key={session.id} onClick={() => loadSession(session)}
                          className="p-3 rounded-lg bg-secondary/50 border border-border hover:border-primary cursor-pointer transition-colors group">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">{session.role}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(session.created_at).toLocaleDateString()} • {session.messages.length} msgs
                                {session.score && <> • Score: {session.score}/10</>}
                              </p>
                            </div>
                            <Button variant="ghost" size="icon"
                              onClick={(e) => handleDeleteSession(session.id!, e)}
                              className="opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Interview Category */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground">Interview Type</label>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setCategory(cat.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                  category === cat.id
                    ? 'border-primary bg-primary/5 shadow-md shadow-primary/10'
                    : 'border-border bg-secondary/20 hover:border-primary/30'
                }`}>
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  category === cat.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                }`}>
                  <cat.icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className={`text-sm font-bold ${category === cat.id ? 'text-primary' : 'text-foreground'}`}>{cat.label}</p>
                  <p className="text-[11px] text-muted-foreground truncate">{cat.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Resume Upload */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" /> Your Resume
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
            <input type="file" accept=".pdf,.doc,.docx,.txt" onChange={handleFileUpload} className="hidden" disabled={isUploading} />
          </label>
          <Textarea placeholder="Or paste your resume text here..." value={resumeText}
            onChange={(e) => setResumeText(e.target.value)} className="min-h-[120px] bg-secondary/30 border-border resize-none" />
        </div>

        {/* Role */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Target Role</label>
          <Input placeholder="e.g., Software Engineer at Google" value={role}
            onChange={(e) => setRole(e.target.value)} className="bg-secondary/30 border-border" />
        </div>

        <Button onClick={startInterview} disabled={isLoading || isUploading}
          className="w-full h-12 text-base font-bold btn-neon bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90">
          {isLoading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Starting...</> : <><Sparkles className="w-5 h-5 mr-2" /> Start Live Interview</>}
        </Button>

        {!user && <p className="text-xs text-muted-foreground text-center">Sign in to save interview history</p>}
      </div>
    );
  }

  // Interview environment
  return (
    <div className="space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30">
            <Circle className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
            <span className="text-sm font-bold text-red-500">LIVE</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-border">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-sm font-mono text-foreground">{formatTime(elapsedTime)}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 hidden sm:flex">
            <span className="text-sm font-medium text-primary">Q {messages.filter(m => m.role === "assistant").length} / 7</span>
          </div>
          <span className="text-sm text-muted-foreground hidden md:inline">Role: <strong className="text-foreground">{role}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={endInterview} disabled={isLoading}
            className="border-destructive/50 text-destructive hover:bg-destructive/10">
            <Square className="w-3 h-3 mr-1 fill-current" /> End & Score
          </Button>
          {user && (
            <Dialog open={historyOpen} onOpenChange={setHistoryOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm"><History className="w-4 h-4" /></Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader><DialogTitle>Interview History</DialogTitle></DialogHeader>
                <ScrollArea className="max-h-[400px]">
                  {history.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No history</p>
                  ) : (
                    <div className="space-y-2">
                      {history.map(session => (
                        <div key={session.id} onClick={() => loadSession(session)}
                          className="p-3 rounded-lg bg-secondary/50 border border-border hover:border-primary cursor-pointer group">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">{session.role}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(session.created_at).toLocaleDateString()} • {session.messages.length} msgs
                              </p>
                            </div>
                            <Button variant="ghost" size="icon"
                              onClick={(e) => handleDeleteSession(session.id!, e)}
                              className="opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Main interview area: webcam + chat */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Webcam panel */}
        <div className="lg:col-span-1">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-secondary/50 border-2 border-border">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover ${cameraOn ? 'block' : 'hidden'}`}
            />
            {!cameraOn && (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                <div className="w-20 h-20 rounded-full bg-secondary border-2 border-border flex items-center justify-center">
                  <User className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground">Camera Off</p>
              </div>
            )}

            {/* Webcam controls */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
              <button onClick={toggleCamera}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
                  cameraOn ? 'bg-primary text-primary-foreground' : 'bg-destructive/90 text-destructive-foreground'
                }`}>
                {cameraOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>
              <button onClick={toggleMic}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
                  micOn ? 'bg-primary text-primary-foreground animate-pulse' : 'bg-destructive/90 text-destructive-foreground'
                }`}>
                {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>
            </div>

            {isRecording && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-500/90 text-white text-[10px] font-bold">
                <Circle className="w-2 h-2 fill-white animate-pulse" /> REC
              </div>
            )}
          </div>

          {/* Voice hint */}
          <div className="mt-3 p-3 rounded-xl bg-primary/5 border border-primary/20">
            <p className="text-xs text-muted-foreground leading-relaxed">
              <strong className="text-primary">💡 Tip:</strong> Enable mic to speak your answers. Your speech will be transcribed in real-time and sent as your response.
            </p>
          </div>
        </div>

        {/* Chat panel */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="flex-1 h-[350px] lg:h-[400px] overflow-y-auto space-y-3 p-4 bg-secondary/20 rounded-2xl border border-border">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center flex-shrink-0 shadow-md">
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
                <div className={`max-w-[80%] p-3 rounded-2xl ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-card border border-border rounded-bl-md"
                }`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
                {msg.role === "user" && (
                  <div className="w-9 h-9 rounded-xl bg-secondary border border-border flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="p-3 rounded-2xl bg-card border border-border rounded-bl-md">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input area */}
          <div className="flex gap-2 mt-3">
            <div className="flex-1 relative">
              <Input
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder={micOn ? "🎤 Listening... speak your answer" : "Type your answer or enable mic..."}
                className={`pr-12 h-12 bg-secondary/30 border-border rounded-xl ${micOn ? 'border-primary/50 ring-1 ring-primary/20' : ''}`}
                disabled={isLoading}
              />
              {micOn && (
                <div className="absolute right-12 top-1/2 -translate-y-1/2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                </div>
              )}
            </div>
            <Button onClick={sendMessage} disabled={isLoading || !userInput.trim()}
              className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
