import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Send, Upload, User, Loader2, RefreshCw, History, Trash2, FileText } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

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

  useEffect(() => {
    if (user && historyOpen) {
      fetchHistory();
    }
  }, [user, historyOpen]);

  const fetchHistory = async () => {
    if (!user) return;
    try {
      const data = await getInterviewHistory(user.id);
      setHistory(data);
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedExtensions = ['pdf', 'doc', 'docx', 'txt'];
    const extension = file.name.split('.').pop()?.toLowerCase();
    
    if (!extension || !allowedExtensions.includes(extension)) {
      toast.error("Please upload a PDF, DOC, DOCX, or TXT file.");
      return;
    }

    if (extension === 'txt') {
      const text = await file.text();
      setResumeText(text);
      setUploadedFileName(file.name);
      toast.success("Resume uploaded successfully!");
      return;
    }

    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/parse-resume`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to parse file');
      }

      const data = await response.json();
      setResumeText(data.text);
      setUploadedFileName(file.name);
      toast.success("Resume parsed successfully!");
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(error instanceof Error ? error.message : "Failed to parse file. Please paste your resume text.");
    } finally {
      setIsUploading(false);
    }
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const saveToHistory = async (finalMessages: Message[]) => {
    if (!user) return;

    try {
      if (currentSessionId) {
        await updateInterviewSession(currentSessionId, finalMessages);
      } else {
        const sessionId = await saveInterviewSession({
          firebase_uid: user.id,
          role,
          resume_text: resumeText,
          messages: finalMessages,
          score: null,
          feedback: null,
        });
        setCurrentSessionId(sessionId);
      }
    } catch (error) {
      console.error('Error saving history:', error);
    }
  };

  const streamResponse = async (messagesPayload: Message[]) => {
    const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-interview`;

    const resp = await fetch(CHAT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
      body: JSON.stringify({
        resumeText,
        role,
        previousMessages: messagesPayload,
      }),
    });

    if (!resp.ok) {
      const errorData = await resp.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to get response");
    }

    const reader = resp.body?.getReader();
    if (!reader) throw new Error("No response body");

    const decoder = new TextDecoder();
    let textBuffer = "";
    let assistantContent = "";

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
            assistantContent += content;
            setMessages((prev) => {
              const last = prev[prev.length - 1];
              if (last?.role === "assistant") {
                return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantContent } : m));
              }
              return [...prev, { role: "assistant", content: assistantContent }];
            });
            scrollToBottom();
          }
        } catch {
          textBuffer = line + "\n" + textBuffer;
          break;
        }
      }
    }

    return assistantContent;
  };

  const startInterview = async () => {
    if (!resumeText.trim() || !role.trim()) {
      toast.error("Please provide your resume and the role you're applying for.");
      return;
    }

    setIsLoading(true);
    setInterviewStarted(true);
    setCurrentSessionId(null);

    try {
      const initialMessage: Message = { role: "user", content: "Start the interview" };
      await streamResponse([initialMessage]);
      
      setMessages((prev) => {
        const finalMessages = prev.length > 0 ? prev : [{ role: "assistant" as const, content: "" }];
        if (user) saveToHistory(finalMessages);
        return finalMessages;
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to start interview");
      setInterviewStarted(false);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!userInput.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: userInput };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setUserInput("");
    setIsLoading(true);

    try {
      await streamResponse(updatedMessages);
      
      setMessages((prev) => {
        if (user) saveToHistory(prev);
        return prev;
      });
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
  };

  const loadSession = (session: InterviewSession) => {
    setMessages(session.messages);
    setRole(session.role);
    setInterviewStarted(true);
    setCurrentSessionId(session.id || null);
    setHistoryOpen(false);
    toast.success("Interview session loaded!");
  };

  const handleDeleteSession = async (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    try {
      await deleteInterviewSession(sessionId);
      setHistory(prev => prev.filter(s => s.id !== sessionId));
      toast.success("Session deleted");
    } catch (error) {
      toast.error("Failed to delete session");
    }
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Bot className="w-6 h-6 text-primary" />
              AI Mock Interview
            </CardTitle>
            <CardDescription>
              Upload your resume (PDF, DOC, DOCX, TXT), enter the role, and practice
            </CardDescription>
          </div>
          {user && (
            <Dialog open={historyOpen} onOpenChange={setHistoryOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <History className="w-4 h-4 mr-2" />
                  History
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Interview History</DialogTitle>
                </DialogHeader>
                <ScrollArea className="max-h-[400px]">
                  {history.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No interview history yet</p>
                  ) : (
                    <div className="space-y-2">
                      {history.map((session) => (
                        <div
                          key={session.id}
                          onClick={() => loadSession(session)}
                          className="p-3 rounded-lg bg-secondary/50 border border-border hover:border-primary cursor-pointer transition-colors group"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">{session.role}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(session.created_at).toLocaleDateString()} • {session.messages.length} messages
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => handleDeleteSession(session.id!, e)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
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
      </CardHeader>
      <CardContent className="space-y-4">
        {!interviewStarted ? (
          <>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Your Resume</label>
              <div className="flex gap-2">
                <label className="flex-1">
                  <div className={`flex items-center justify-center gap-2 p-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                    isUploading ? 'border-primary bg-primary/5' : 'border-border hover:border-primary'
                  }`}>
                    {isUploading ? (
                      <>
                        <Loader2 className="w-5 h-5 text-primary animate-spin" />
                        <span className="text-primary">Parsing document...</span>
                      </>
                    ) : uploadedFileName ? (
                      <>
                        <FileText className="w-5 h-5 text-primary" />
                        <span className="text-primary">{uploadedFileName}</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5 text-muted-foreground" />
                        <span className="text-muted-foreground">Upload PDF, DOC, DOCX, or TXT</span>
                      </>
                    )}
                  </div>
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx,.txt" 
                    onChange={handleFileUpload} 
                    className="hidden" 
                    disabled={isUploading}
                  />
                </label>
              </div>
              <Textarea
                placeholder="Or paste your resume text here..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                className="min-h-[150px] bg-secondary/50 border-border"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Role / Position</label>
              <Input
                placeholder="e.g., Software Engineer, Frontend Developer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-secondary/50 border-border"
              />
            </div>

            <Button onClick={startInterview} disabled={isLoading || isUploading} className="w-full btn-neon">
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Starting Interview...
                </>
              ) : (
                "Start Mock Interview"
              )}
            </Button>
            
            {!user && (
              <p className="text-xs text-muted-foreground text-center">
                Sign in to save your interview history
              </p>
            )}
          </>
        ) : (
          <>
            <div className="flex justify-end mb-2">
              <Button variant="outline" size="sm" onClick={resetInterview}>
                <RefreshCw className="w-4 h-4 mr-2" />
                New Interview
              </Button>
            </div>

            <div className="h-[400px] overflow-y-auto space-y-4 p-4 bg-secondary/30 rounded-lg border border-border">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-foreground" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-card border border-border p-3 rounded-lg">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Type your answer..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                className="bg-secondary/50 border-border"
                disabled={isLoading}
              />
              <Button onClick={sendMessage} disabled={isLoading || !userInput.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
