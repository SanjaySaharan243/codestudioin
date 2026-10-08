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
import { useLiveVoice, type LiveEvent } from "@/hooks/use-live-voice";
import { LiveInterviewRoom } from "@/components/interview/LiveInterviewRoom";
import { captionMessages, type Caption } from "@/lib/interview-live";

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
  const category = "mixed";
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

  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [elapsedTime, setElapsedTime] = useState(0);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const captionsRef = useRef<Caption[]>([]);
  const finishIntent = useRef(false);
  const [billableSeconds, setBillableSeconds] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onVoiceEvent = (event: LiveEvent) => {
    if (event.type === "app.connected") startedAtRef.current ??= Date.now();
    if (event.type === "session.input_transcript.delta" || event.type === "session.output_transcript.delta") {
      if (typeof event.delta !== "string") return;
      const fragment: Caption = { role: event.type === "session.input_transcript.delta" ? "user" : "assistant", text: event.delta, start: typeof event.start_ms === "number" ? event.start_ms : 0, end: typeof event.end_ms === "number" ? event.end_ms : 0 };
      captionsRef.current = [...captionsRef.current, fragment];
      setCaptions(captionsRef.current);
      setMessages(captionMessages(captionsRef.current));
    }
    if (event.type === "session.usage.updated" || event.type === "session.closed") {
      if (typeof event.usage?.seconds === "number") setBillableSeconds(Math.max(15, event.usage.seconds));
    }
    if (event.type === "app.interview.expired") { finishIntent.current = true; voice.stop(); }
    if (event.type === "app.closed" && finishIntent.current) { finishIntent.current = false; void endInterview(); }
  };
  const voice = useLiveVoice({ onEvent: onVoiceEvent, getStartData: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) throw new Error("Please sign in to start an interview.");
    return { token: session.access_token, candidateName, resumeText, role };
  } });
  const audio = <audio ref={voice.audioRef} className="sr-only" aria-label="AI interviewer audio" />;
  useEffect(() => {
    if (user && historyOpen) fetchHistory();
  }, [user, historyOpen]);

  useEffect(() => {
    return () => {
      stopCamera();
      voice.stop();
      if (timerRef.current) clearInterval(timerRef.current);
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!interviewStarted || interviewEnded) return;
    timerRef.current = setInterval(() => {
      if (startedAtRef.current !== null) setElapsedTime(Math.min(INTERVIEW_SECONDS, Math.floor((Date.now() - startedAtRef.current) / 1000)));
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [interviewStarted, interviewEnded]);

  useEffect(() => {
    if (interviewStarted && !interviewEnded && !finishingRef.current && shouldFinishInterview(elapsedTime, isLoading)) { finishIntent.current = true; voice.stop(); }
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
      setCameraError("");
      setCameraOn(true);
    } catch (err) {
      setCameraError("Camera unavailable. Allow camera access in your browser to enable it.");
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

  const startInterview = () => {
    if (!resumeText.trim() || !role.trim() || !candidateName.trim()) { toast.error("Please provide your name, resume and role."); return; }
    captionsRef.current = []; setCaptions([]); setMessages([]);
    setElapsedTime(0); startedAtRef.current = null; finishingRef.current = false; finishIntent.current = false;
    setFeedbackReport(""); setInterviewError(""); setIsLoading(false);
    setInterviewStarted(true); setInterviewEnded(false); setFeedbackSummary(null); setCurrentSessionId(null); setBillableSeconds(null);
    setFullScreen(true);
    void document.documentElement.requestFullscreen?.().catch(() => {});
    voice.start();
    void startCamera();
  };
  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    else void document.documentElement.requestFullscreen?.().catch(() => {});
    setFullScreen(value => !value);
  };
  useEffect(() => { if (cameraOn && videoRef.current && streamRef.current) { videoRef.current.srcObject = streamRef.current; void videoRef.current.play().catch(() => {}); } }, [cameraOn, fullScreen]);
  const endInterview = async () => {
    if (finishingRef.current) return;
    finishingRef.current = true;
    setInterviewEnded(true);
    setIsLoading(true);
    setInterviewError("");
    stopCamera();
    voice.stop();
    try {
      const complete = captionsRef.current.length ? captionMessages(captionsRef.current) : messages;
      setMessages(complete);
      const report = await streamResponse(complete, true);
      setFeedbackReport(report);
      const scoreMatch = report.match(/overall(?:\s+score)?[^\d\n]*(\d+(?:\.\d+)?)\s*(?:\/|out of)\s*10/i);
      const score = scoreMatch ? Number(scoreMatch[1]) : null;
      if (user && currentSessionId) {
        await updateInterviewSession(currentSessionId, { messages: complete, score, feedback: report });
      } else if (user) {
        const id = await saveInterviewSession({ firebase_uid: user.id, role, resume_text: resumeText, messages: complete, score, feedback: report });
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
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    captionsRef.current = []; setCaptions([]); finishIntent.current = false;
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
    voice.stop();
  };

  const loadSession = (session: InterviewSession) => {
    setMessages(session.messages);
    setRole(session.role);
    setResumeText(session.resume_text ?? "");
    setFeedbackReport(session.feedback ?? "");
    setInterviewEnded(true);
    captionsRef.current = [];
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
    return <>{audio}{fullScreen ? createPortal(reportView, document.body) : reportView}</>;
  }

  // Setup form
  if (!interviewStarted) {
    return (
      <div className="space-y-6">
        {audio}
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

        <div className="live-interview-mode"><Bot size={24} /><div><p className="font-bold text-foreground">Full Interview</p><p className="text-sm text-muted-foreground">Technical + Behavioral mix</p></div><span className="ml-auto text-sm text-primary">30 minutes</span></div>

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

  const room = <LiveInterviewRoom voice={voice} name={candidateName} role={role} remaining={formatTime(Math.max(0, INTERVIEW_SECONDS - elapsedTime))} captions={captions} cameraOn={cameraOn} cameraError={cameraError} videoRef={videoRef} toggleCamera={toggleCamera} fullScreen={fullScreen} toggleFullscreen={toggleFullscreen} billableSeconds={billableSeconds} finish={() => { finishIntent.current = true; voice.stop(); }} leave={resetInterview} retry={() => { startedAtRef.current = null; setElapsedTime(0); voice.start(); }} />;
  return <>{audio}{fullScreen ? createPortal(<div className="interview-focus live-interview-focus">{room}</div>, document.body) : room}</>;
};
