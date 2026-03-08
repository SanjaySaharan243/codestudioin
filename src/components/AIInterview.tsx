import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Bot, Send, Upload, User, Loader2, RefreshCw, History, Trash2, FileText,
  Video, VideoOff, Mic, MicOff, Circle, Square, Clock, Sparkles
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

async function updateInterviewSession(sessionId: string, messages: any): Promise<boolean> {
  const { error } = await supabase.from("interview_history").update({ messages }).eq("id", sessionId);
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
  const { user } = useAuth();
  const [resumeText, setResumeText] = useState("");
  const [role, setRole] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [history, setHistory] = useState<InterviewSession[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Webcam & Voice states
  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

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
    if (interviewStarted && elapsedTime === 0) {
      timerRef.current = setInterval(() => setElapsedTime(t => t + 1), 1000);
    }
    if (!interviewStarted && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setElapsedTime(0);
    }
  }, [interviewStarted]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch {
      toast.error("Unable to access camera. Please check permissions.");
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
      if (micOn) recognition.start(); // auto-restart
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
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/parse-resume`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}` },
        body: formData,
      });
      if (!response.ok) throw new Error((await response.json()).error || 'Failed to parse');
      const data = await response.json();
      setResumeText(data.text);
      setUploadedFileName(file.name);
      toast.success("Resume parsed!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to parse file.");
    } finally {
      setIsUploading(false);
    }
  };

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: "smooth" });

  const saveToHistory = async (finalMessages: Message[]) => {
    if (!user) return;
    if (currentSessionId) {
      await updateInterviewSession(currentSessionId, finalMessages);
    } else {
      const sessionId = await saveInterviewSession({
        firebase_uid: user.id, role, resume_text: resumeText,
        messages: finalMessages, score: null, feedback: null,
      });
      setCurrentSessionId(sessionId);
    }
  };

  const streamResponse = async (messagesPayload: Message[]) => {
    const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-interview`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
      body: JSON.stringify({ resumeText, role, previousMessages: messagesPayload }),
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
    setCurrentSessionId(null);
    try {
      await streamResponse([{ role: "user", content: "Start the interview" }]);
      setMessages(prev => { if (user) saveToHistory(prev); return prev; });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to start");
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
      toast.error(error instanceof Error ? error.message : "Failed to get response");
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  const resetInterview = () => {
    setMessages([]);
    setInterviewStarted(false);
    setUserInput("");
    setCurrentSessionId(null);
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
          <span className="text-sm text-muted-foreground hidden sm:inline">Role: <strong className="text-foreground">{role}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={resetInterview} className="border-border">
            <RefreshCw className="w-4 h-4 mr-1" /> End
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
            {cameraOn ? (
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            ) : (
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
