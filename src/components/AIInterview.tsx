import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Bot, Send, Upload, User, Loader2, RefreshCw, History, Trash2, FileText,
  Video, VideoOff, Mic, MicOff, Circle, Square, Clock, Sparkles,
  Code, Brain, Users, Award, TrendingUp, AlertTriangle, CheckCircle2, Maximize2, Minimize2
} from "lucide-react";
import { toast } from "sonner";
import { createPortal } from "react-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { DefaultChatTransport, readUIMessageStream } from "ai";
import { INTERVIEW_SECONDS, shouldFinishInterview } from "@/lib/interviewPolicy";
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
  const { user, userProfile: profile } = useAuth();
  const [candidateName, setCandidateName] = useState("");
  const [fullScreen, setFullScreen] = useState(false);
  const [feedbackReport, setFeedbackReport] = useState("");
  const [interviewError, setInterviewError] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);
  const followChat = useRef(true);
  const finishingRef = useRef(false);
  const startedAtRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  useEffect(() => { if (profile?.name) setCandidateName(profile.name); }, [profile?.name]);
  useEffect(() => {
    if (!fullScreen) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setFullScreen(false); };
    window.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener("keydown", escape); };
  }, [fullScreen]);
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
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!interviewStarted || interviewEnded) return;
    startedAtRef.current ??= Date.now();
    timerRef.current = setInterval(() => {
      if (startedAtRef.current !== null) setElapsedTime(Math.min(INTERVIEW_SECONDS, Math.floor((Date.now() - startedAtRef.current) / 1000)));
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [interviewStarted, interviewEnded]);

  useEffect(() => {
    if (interviewStarted && !interviewEnded && !finishingRef.current && shouldFinishInterview(elapsedTime, isLoading)) void endInterview();
  }, [elapsedTime, isLoading, interviewStarted, interviewEnded]);

  useEffect(() => {
    if (!followChat.current) return;
    const frame = requestAnimationFrame(() => { const chat = chatRef.current; if (chat) chat.scrollTop = chat.scrollHeight; });
    return () => cancelAnimationFrame(frame);
  }, [messages]);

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
    setIsUploading(true);
    try {
      const { extractTextFromFile } = await import("@/lib/pdfExtract");
      const text = await extractTextFromFile(file);
      if (!text.trim()) throw new Error("No readable text found. Upload a text-based PDF or paste your resume.");
      setResumeText(text);
      setUploadedFileName(file.name);
      toast.success("Resume uploaded!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not read resume.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const scrollToBottom = () => {
    followChat.current = true;
    const chat = chatRef.current;
    if (chat) chat.scrollTop = chat.scrollHeight;
  };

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

  const streamResponse = async (messagesPayload: Message[], final = false) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) throw new Error("Please sign in to start an interview.");
    const controller = new AbortController();
    abortRef.current = controller;
    const transport = new DefaultChatTransport({ api: "/api/interview", headers: { Authorization: `Bearer ${session.access_token}` } });
    const stream = await transport.sendMessages({
      trigger: "submit-message", chatId: currentSessionId ?? "interview", messageId: undefined, abortSignal: controller.signal,
      messages: messagesPayload.map((message, index) => ({ id: String(index), role: message.role, parts: [{ type: "text" as const, text: message.content }] })),
      body: { resumeText, candidateName, role, category, elapsedSeconds: startedAtRef.current === null ? elapsedTime : Math.min(INTERVIEW_SECONDS, Math.floor((Date.now() - startedAtRef.current) / 1000)), final, previousMessages: messagesPayload },
    });
    let assistantContent = "";
    for await (const message of readUIMessageStream({ stream, terminateOnError: true })) {
      assistantContent = message.parts.filter(part => part.type === "text").map(part => part.type === "text" ? part.text : "").join("");
      if (!final) setMessages([...messagesPayload.filter(m => m.content !== "Start the interview"), { role: "assistant", content: assistantContent }]);
    }
    if (!assistantContent.trim()) throw new Error("No interview response was returned.");
    abortRef.current = null;
    return assistantContent;
  };

  const startInterview = async () => {
    if (!resumeText.trim() || !role.trim() || !candidateName.trim()) {
      toast.error("Please provide your name, resume and role.");
      return;
    }
    setMessages([]);
    setElapsedTime(0);
    startedAtRef.current = Date.now();
    finishingRef.current = false;
    setFeedbackReport("");
    setInterviewError("");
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
      const response = await streamResponse([{ role: "user", content: "Start the interview" }]);
      await saveToHistory([{ role: "assistant", content: response }]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to start interview.");
      stopCamera();
      setInterviewStarted(false);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!userInput.trim() || isLoading || interviewEnded || elapsedTime >= INTERVIEW_SECONDS) return;
    const userMessage: Message = { role: "user", content: userInput };
    const updated = [...messages, userMessage];
    followChat.current = true;
    setInterviewError("");
    setMessages(updated);
    setUserInput("");
    setIsLoading(true);
    try {
      const response = await streamResponse(updated);
      await saveToHistory([...updated, { role: "assistant", content: response }]);
    } catch (error) {
      setInterviewError(error instanceof Error ? error.message : "Failed to get response.");
    } finally {
      setIsLoading(false);
    }
  };

  const endInterview = async () => {
    if (finishingRef.current) return;
    finishingRef.current = true;
    setInterviewEnded(true);
    setIsLoading(true);
    setInterviewError("");
    stopCamera();
    stopRecognition();
    try {
      const report = await streamResponse(messages, true);
      setFeedbackReport(report);
      const scoreMatch = report.match(/overall(?:\s+score)?[^\d\n]*(\d+(?:\.\d+)?)\s*(?:\/|out of)\s*10/i);
      const score = scoreMatch ? Number(scoreMatch[1]) : null;
      if (user && currentSessionId) {
        await updateInterviewSession(currentSessionId, { messages, score, feedback: report });
      } else if (user) {
        const id = await saveInterviewSession({ firebase_uid: user.id, role, resume_text: resumeText, messages, score, feedback: report });
        setCurrentSessionId(id);
      }
    } catch (error) {
      setInterviewError(error instanceof Error ? error.message : "Failed to generate feedback.");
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
    startedAtRef.current = null;
    finishingRef.current = false;
    setFeedbackReport("");
    setInterviewError("");
    setFullScreen(false);
    stopCamera();
    stopRecognition();
  };

  const loadSession = (session: InterviewSession) => {
    setMessages(session.messages);
    setRole(session.role);
    setResumeText(session.resume_text ?? "");
    setFeedbackReport(session.feedback ?? "");
    setInterviewEnded(Boolean(session.feedback));
    setElapsedTime(0);
    startedAtRef.current = Date.now();
    finishingRef.current = false;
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

  // Final report remains available in interview history.
  if (interviewEnded) {
    const reportView = (
      <section className={fullScreen ? "interview-focus interview-report" : "space-y-6"}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-foreground">Interview Feedback</h2>
          {fullScreen && <Button variant="outline" size="icon" title="Exit full screen" aria-label="Exit full screen" onClick={() => setFullScreen(false)}><Minimize2 className="h-4 w-4" /></Button>}
        </div>
        <p className="text-sm text-muted-foreground">{candidateName} · {role} · {formatTime(elapsedTime)} · {messages.filter(m => m.role === "user").length} answers</p>
        {interviewError && <p role="alert" className="text-destructive">{interviewError}</p>}
        {isLoading && <p role="status" className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Preparing your complete feedback…</p>}
        <article className="prose prose-sm dark:prose-invert max-w-none overflow-x-auto text-foreground"><ReactMarkdown remarkPlugins={[remarkGfm]}>{feedbackReport}</ReactMarkdown></article>
        {interviewError && <Button variant="outline" disabled={isLoading} onClick={() => { finishingRef.current = false; void endInterview(); }}>Retry feedback</Button>}
        <Button onClick={resetInterview} disabled={isLoading}><RefreshCw className="mr-2 h-4 w-4" /> New Interview</Button>
      </section>
    );
    return fullScreen ? createPortal(reportView, document.body) : reportView;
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
                              onClick={(e) => handleDeleteSession(session.id, e)}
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
                <><Upload className="w-5 h-5 text-muted-foreground" /><span className="text-muted-foreground">Upload PDF, DOCX, or TXT</span></>
              )}
            </div>
            <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileUpload} className="hidden" disabled={isUploading} />
          </label>
          <Textarea placeholder="Or paste your resume text here..." value={resumeText}
            onChange={(e) => setResumeText(e.target.value)} className="min-h-[120px] bg-secondary/30 border-border resize-none" />
        </div>

        <div className="space-y-2">
          <label htmlFor="interview-candidate-name" className="text-sm font-semibold text-foreground">Your name</label>
          <Input id="interview-candidate-name" value={candidateName} onChange={e => setCandidateName(e.target.value)} placeholder="Your name" autoComplete="name" />
        </div>

        {/* Role */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Target Role</label>
          <Input placeholder="e.g., Software Engineer at Google" value={role}
            onChange={(e) => setRole(e.target.value)} className="bg-secondary/30 border-border" />
        </div>

        <Button onClick={startInterview} disabled={isLoading || isUploading}
          className="w-full h-12 text-base font-bold btn-neon bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90">
          {isLoading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Starting...</> : <><Sparkles className="w-5 h-5 mr-2" /> Start 30-minute Interview</>}
        </Button>

        {!user && <p className="text-xs text-muted-foreground text-center">Sign in to save interview history</p>}
      </div>
    );
  }

  // Interview environment
  const interviewView = (
    <section aria-label="Interview room" className={fullScreen ? "interview-focus" : "interview-room space-y-4"}>
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30">
            <Circle className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
            <span className="text-sm font-bold text-red-500">LIVE</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-border">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-sm font-mono text-foreground">{formatTime(Math.max(0, INTERVIEW_SECONDS - elapsedTime))} remaining</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 hidden sm:flex">
            <span className="text-sm font-medium text-primary">Q {messages.filter(m => m.role === "assistant").length}</span>
          </div>
          <span className="text-sm text-muted-foreground hidden md:inline">Role: <strong className="text-foreground">{role}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" title={fullScreen ? "Exit full screen" : "Full screen"} aria-label={fullScreen ? "Exit full screen" : "Full screen"} onClick={() => setFullScreen(value => !value)}>{fullScreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}</Button>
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
                              onClick={(e) => handleDeleteSession(session.id, e)}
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
      <div className="interview-layout grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Webcam panel */}
        <div className="interview-camera lg:col-span-1">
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
        <div className="interview-conversation lg:col-span-2 flex min-h-0 flex-col">
          <div ref={chatRef} aria-label="Interview conversation" role="log" onScroll={() => { const chat = chatRef.current; if (chat) followChat.current = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 80; }} className="interview-chat h-[350px] lg:h-[400px] overflow-y-auto space-y-3 p-4 bg-secondary/20 rounded-2xl border border-border">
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

          {interviewError && <p role="alert" className="mt-2 text-sm text-destructive">{interviewError}</p>}
          {/* Input area */}
          <div className="flex gap-2 mt-3">
            <div className="flex-1 relative">
              <Input
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder={micOn ? "🎤 Listening... speak your answer" : "Type your answer or enable mic..."}
                className={`pr-12 h-12 bg-secondary/30 border-border rounded-xl ${micOn ? 'border-primary/50 ring-1 ring-primary/20' : ''}`}
                disabled={isLoading || elapsedTime >= INTERVIEW_SECONDS}
              />
              {micOn && (
                <div className="absolute right-12 top-1/2 -translate-y-1/2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                </div>
              )}
            </div>
            <Button onClick={sendMessage} aria-label="Send answer" disabled={isLoading || !userInput.trim() || elapsedTime >= INTERVIEW_SECONDS}
              className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
  return fullScreen ? createPortal(interviewView, document.body) : interviewView;
};
