import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Send, Sparkles, ChevronRight, Target, LogIn, RefreshCw } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { safeErrorMessage } from "@/lib/safeError";

type TrackId = "3-month" | "6-month" | "1-year";

interface TrackConfig {
  id: TrackId;
  title: string;
  tag: string;
  companies: string[];
  level: string;
  duration: string;
  autoFirstMessage: string;
  milestones: { title: string; topics: string[]; resources: string }[];
}

const TRACKS: Record<TrackId, TrackConfig> = {
  "3-month": {
    id: "3-month",
    title: "3-Month Sprint",
    tag: "Service Companies",
    companies: ["TCS Digital", "Infosys SP", "Wipro Elite"],
    level: "Beginner to Intermediate",
    duration: "3 months",
    autoFirstMessage:
      "I have selected the 3-Month Sprint track. I want to crack TCS Digital, Infosys SP, and Wipro Elite. Please give me a complete step-by-step preparation plan with: 1) Week-by-week DSA topics with LeetCode problem links, 2) Aptitude preparation schedule, 3) Core CS subjects (OS, DBMS, CN) schedule, 4) Company-specific preparation for TCS/Infosys/Wipro, 5) Mock interview schedule, 6) Free resource links for each topic. Be detailed and practical.",
    milestones: [
      {
        title: "Month 1: DSA Basics + Aptitude",
        topics: ["Arrays, Strings, Sorting, Searching", "Two Pointers, Sliding Window, Basic Math", "Quant formulas + Logical Reasoning"],
        resources: "LeetCode Easy problems, IndiaBix aptitude",
      },
      {
        title: "Month 2: Core CS + Practice",
        topics: ["OS: processes, scheduling, memory", "DBMS: SQL, normalization, transactions", "CN: OSI, TCP/IP, HTTP"],
        resources: "3–4 DSA problems daily on LeetCode",
      },
      {
        title: "Month 3: Mock Tests + Company Prep",
        topics: ["TCS NQT pattern, Infosys InfyTQ, Wipro Elite NTH", "10 mock tests", "HR interview preparation"],
        resources: "CodeStudio Assessments + Company-Wise Problems",
      },
    ],
  },
  "6-month": {
    id: "6-month",
    title: "6-Month Deep Dive",
    tag: "Product Companies",
    companies: ["Paytm", "Flipkart", "Zoho", "Meesho", "Swiggy"],
    level: "Intermediate",
    duration: "6 months",
    autoFirstMessage:
      "I have selected the 6-Month Deep Dive track. I want to crack product companies like Paytm, Flipkart, Zoho, Meesho, and Swiggy. Please give me a complete month-by-month plan with: 1) Month-by-month DSA topics (beginner to advanced), 2) Core CS fundamentals schedule, 3) Advanced DSA and system design basics, 4) Projects I should build to strengthen my resume, 5) Mock interview preparation, 6) Company-specific prep for each target company, 7) Free resource links. Be detailed with specific LeetCode problem numbers.",
    milestones: [
      { title: "Month 1–2: Foundations", topics: ["DSA fundamentals (Arrays → Trees)", "Core CS theory: OS, DBMS, CN, OOP"], resources: "Striver A2Z + Neetcode 150" },
      { title: "Month 3–4: Advanced DSA + LLD", topics: ["DP, Graphs, Tries, Heaps", "OOP design patterns, SOLID, basic LLD"], resources: "Leetcode Medium + LowLevelDesign.io" },
      { title: "Month 5–6: Projects + Mocks", topics: ["1–2 full-stack/backend projects", "20+ mock interviews", "Company prep: Paytm/Flipkart/Zoho/Meesho/Swiggy"], resources: "CodeStudio Mock Interviews + Company-Wise Problems" },
    ],
  },
  "1-year": {
    id: "1-year",
    title: "1-Year FAANG Prep",
    tag: "FAANG+",
    companies: ["Amazon", "Microsoft", "Google", "Meta"],
    level: "Intermediate to Advanced",
    duration: "12 months",
    autoFirstMessage:
      "I have selected the 1-Year FAANG Preparation track. I want to crack Amazon, Microsoft, Google, and Meta. Please give me a complete month-by-month plan with: 1) Month 1-3 DSA foundation (specific problems), 2) Month 4-6 advanced DSA patterns, 3) Month 7-9 System Design / LLD / HLD / projects, 4) Month 10-12 mock interviews and company prep, 5) Specific LeetCode problems for each pattern, 6) System design topics and resources, 7) How to build a strong resume and LinkedIn, 8) Behavioral interview preparation. Be comprehensive with specific problem links.",
    milestones: [
      { title: "Month 1–3: DSA Foundation", topics: ["Patterns: Two Pointer, Sliding Window, Binary Search", "Trees, Recursion, Backtracking"], resources: "Striver A2Z + Neetcode 150" },
      { title: "Month 4–6: Advanced DSA", topics: ["DP, Graphs (Dijkstra, MST, Topo)", "Tries, Segment Trees, Advanced Heaps"], resources: "Leetcode Hard + CP Algorithms" },
      { title: "Month 7–9: System Design + Projects", topics: ["HLD: caching, sharding, queues", "LLD: design patterns, OOP modelling", "2 portfolio projects"], resources: "Grokking SD + ByteByteGo" },
      { title: "Month 10–12: Mocks + Resume + Behavioral", topics: ["20+ mock interviews", "STAR-format behavioral prep", "Resume + LinkedIn polish"], resources: "CodeStudio Mock Interviews + ATS Resumes" },
    ],
  },
};

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function TrackRoadmapPage({ trackId }: { trackId: TrackId }) {
  const track = TRACKS[trackId];
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [autoSent, setAutoSent] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll only the chat container internally so the whole page doesn't jump.
    const el = chatScrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isLoading]);

  const sendMessage = async (text: string, history: Message[] = messages) => {
    if (!user) {
      toast.error("Please sign in to chat with your AI coach.");
      return;
    }
    if (!text.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content: text };
    setMessages([...history, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const resp = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-tutor`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
            apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          },
          body: JSON.stringify({ message: text, conversationHistory: history }),
        }
      );

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "AI service error" }));
        throw new Error(err.error || "Failed to get response");
      }

      const reader = resp.body?.getReader();
      if (!reader) throw new Error("No response stream");
      const decoder = new TextDecoder();
      let assistantText = "";
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, nl);
          buffer = buffer.slice(nl + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantText += content;
              setMessages(prev => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant") {
                  return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantText } : m);
                }
                return [...prev, { role: "assistant", content: assistantText }];
              });
            }
          } catch {}
        }
      }
    } catch (err: any) {
      toast.error(safeErrorMessage(err, "get an AI response"));
      setMessages(prev => [...prev, { role: "assistant", content: `_Sorry — ${err.message || "the AI failed to respond"}. Please retry._` }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-send opening message on mount (only once, only when signed in)
  useEffect(() => {
    if (user && !autoSent) {
      setAutoSent(true);
      sendMessage(track.autoFirstMessage, []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, trackId]);

  const completion = 0; // checklist persistence would plug in here

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>Tracks</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-foreground font-medium">{track.title}</span>
        </nav>

        {/* Header */}
        <div className="glass-card rounded-2xl p-6 mb-6 border border-border">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              {track.title} <span className="text-muted-foreground font-normal">| {track.tag}</span>
            </h1>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {track.companies.map(c => (
              <Badge key={c} variant="secondary">{c}</Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Estimated completion: <span className="text-foreground font-medium">{track.duration}</span> · Level: <span className="text-foreground font-medium">{track.level}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left panel — sticky overview */}
          <aside className="lg:col-span-2 space-y-4 lg:sticky lg:top-24 self-start">
            <div className="glass-card rounded-2xl p-5 border border-border">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 text-primary" />
                <h3 className="font-display font-bold text-foreground">Progress</h3>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden mb-2">
                <div className="h-full bg-primary" style={{ width: `${completion}%` }} />
              </div>
              <p className="text-xs text-muted-foreground">{completion}% complete</p>
              <p className="text-xs text-muted-foreground mt-3">
                Ask your AI coach anything about this roadmap →
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-border">
              <h3 className="font-display font-bold text-foreground mb-3">Milestones</h3>
              <ul className="space-y-3">
                {track.milestones.map((m, i) => (
                  <li key={i} className="border-l-2 border-primary/50 pl-3">
                    <div className="font-semibold text-sm text-foreground">{m.title}</div>
                    <ul className="text-xs text-muted-foreground mt-1 space-y-0.5">
                      {m.topics.map((t, j) => <li key={j}>• {t}</li>)}
                    </ul>
                    <p className="text-[11px] text-muted-foreground/80 mt-1.5 italic">Resources: {m.resources}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right panel — AI chat */}
          <section className="lg:col-span-3">
            <div className="glass-card rounded-2xl border border-border flex flex-col h-[70vh] min-h-[520px]">
              <div className="p-4 border-b border-border flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <div>
                  <h2 className="font-display font-bold text-foreground">Your Personal Placement Coach</h2>
                  <p className="text-xs text-muted-foreground">Powered by CodeStudio AI · tailored to your track</p>
                </div>
              </div>

              <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                {!user && (
                  <div className="text-center py-8 space-y-4">
                    <LogIn className="w-10 h-10 text-primary mx-auto" />
                    <div>
                      <p className="font-semibold text-foreground">Sign in to chat with your AI coach</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Your personalised {track.duration} plan will be generated as soon as you sign in.
                      </p>
                    </div>
                    <Link to="/auth">
                      <Button>Sign in to start</Button>
                    </Link>
                  </div>
                )}

                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground"
                    }`}>
                      {msg.role === "assistant" ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none [&_pre]:bg-muted [&_pre]:rounded-lg [&_pre]:p-3 [&_a]:text-primary [&_a]:underline">
                          <ReactMarkdown>{msg.content}</ReactMarkdown>
                        </div>
                      ) : msg.content}
                    </div>
                  </div>
                ))}

                {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
                  <div className="flex justify-start">
                    <div className="bg-secondary rounded-2xl px-4 py-2.5 text-sm">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
                
              </div>

              {user && (
                <div className="p-3 border-t border-border space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {["Give me Week 1 in detail", "Best resources for DP?", "Mock interview tips"].map(q => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        disabled={isLoading}
                        className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-secondary/80 text-foreground disabled:opacity-50"
                      >
                        {q}
                      </button>
                    ))}
                    {messages.length > 0 && !isLoading && (
                      <button
                        onClick={() => sendMessage(track.autoFirstMessage, [])}
                        className="text-xs px-3 py-1.5 rounded-full border border-border hover:bg-secondary text-foreground inline-flex items-center gap-1"
                      >
                        <RefreshCw className="w-3 h-3" /> Regenerate plan
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
                      placeholder="Ask anything about your track…"
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                      disabled={isLoading}
                    />
                    <Button size="icon" onClick={() => sendMessage(input)} disabled={isLoading || !input.trim()}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Static milestone reference cards */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {track.milestones.map((m, i) => (
                <div key={i} className="glass-card rounded-xl p-4 border border-border">
                  <div className="text-xs text-primary font-semibold mb-1">Phase {i + 1}</div>
                  <h4 className="font-display font-bold text-foreground mb-2">{m.title}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {m.topics.map((t, j) => <li key={j}>• {t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
