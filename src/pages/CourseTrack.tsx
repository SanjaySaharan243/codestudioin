import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourseById, type Module as CourseModule, type Topic } from "@/data/courseData";
import { useAuth } from "@/contexts/AuthContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  X,
  Menu,
  BookOpen,
  Play,
  FileText,
  Code,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  List,
} from "lucide-react";

const diffColors: Record<string, string> = {
  Easy: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Medium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Hard: "bg-red-500/20 text-red-400 border-red-500/30",
};

const resourceIcons: Record<string, typeof Play> = {
  video: Play,
  article: FileText,
  practice: Code,
};
const resourceColors: Record<string, string> = {
  video: "text-red-400 bg-red-400/10",
  article: "text-blue-400 bg-blue-400/10",
  practice: "text-emerald-400 bg-emerald-400/10",
};

// Simple markdown renderer
const renderMarkdown = (md: string) => {
  const lines = md.split("\n");
  const html: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (inCodeBlock) {
        html.push(`<pre class="bg-[#0f0f1a] rounded-lg p-4 my-4 overflow-x-auto font-mono text-sm text-slate-300 border border-border/30"><code>${codeLines.join("\n")}</code></pre>`);
        codeLines = [];
      }
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) { codeLines.push(line); continue; }
    if (line.startsWith("### ")) html.push(`<h3 class="text-lg font-bold text-purple-400 mt-6 mb-2">${line.slice(4)}</h3>`);
    else if (line.startsWith("## ")) html.push(`<h2 class="text-xl font-bold text-foreground mt-8 mb-3 pb-2 border-b border-border/30">${line.slice(3)}</h2>`);
    else if (line.startsWith("---")) html.push(`<hr class="my-6 border-border/30" />`);
    else if (line.startsWith("- ") || line.startsWith("• ")) html.push(`<div class="flex items-start gap-2 my-1"><span class="text-purple-400 mt-1">▸</span><span class="text-muted-foreground leading-relaxed">${formatInline(line.slice(2))}</span></div>`);
    else if (line.trim()) html.push(`<p class="text-muted-foreground leading-relaxed my-2">${formatInline(line)}</p>`);
  }
  return html.join("");
};

const formatInline = (s: string) =>
  s.replace(/\*\*(.*?)\*\*/g, '<strong class="text-purple-400">$1</strong>')
   .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 font-mono text-sm">$1</code>');

const CourseTrack = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { user, isPremium, isOwner } = useAuth();
  const course = getCourseById(courseId || "");
  const isMobile = useIsMobile();

  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Set<number>>(new Set([1]));
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"content" | "quiz">("content");
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    if (!courseId || !user) return;
    const key = `course_progress_${user.uid}_${courseId}`;
    const saved = localStorage.getItem(key);
    if (saved) setCompleted(new Set(JSON.parse(saved)));
  }, [courseId, user]);

  // Save progress
  useEffect(() => {
    if (!courseId || !user || completed.size === 0) return;
    const key = `course_progress_${user.uid}_${courseId}`;
    localStorage.setItem(key, JSON.stringify([...completed]));
  }, [completed, courseId, user]);

  const totalTopics = useMemo(() => course?.modules.reduce((a, m) => a + m.topics.length, 0) || 0, [course]);
  const completedCount = completed.size;

  const allTopicsFlat = useMemo(() => course?.modules.flatMap(m => m.topics) || [], [course]);

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Course not found</h1>
          <Button onClick={() => navigate("/premium-vault")}>Back to Vault</Button>
        </div>
      </div>
    );
  }

  if (!isPremium && !isOwner) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-bold mb-4">Premium Content</h1>
            <p className="text-muted-foreground mb-6">Subscribe to access this course.</p>
            <Button onClick={() => navigate("/premium-vault")}>View Plans</Button>
          </div>
        </div>
      </div>
    );
  }

  const toggleModule = (id: number) => {
    setExpandedModules(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const toggleComplete = (topicId: number) => {
    setCompleted(prev => {
      const n = new Set(prev);
      n.has(topicId) ? n.delete(topicId) : n.add(topicId);
      return n;
    });
  };

  const openTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setDrawerOpen(true);
    setActiveTab("content");
    setQuizAnswers({});
    setQuizSubmitted(false);
    if (isMobile) setMobileSheetOpen(false);
  };

  const navigateTopic = (dir: -1 | 1) => {
    if (!selectedTopic) return;
    const idx = allTopicsFlat.findIndex(t => t.id === selectedTopic.id);
    const next = allTopicsFlat[idx + dir];
    if (next) openTopic(next);
  };

  const getModuleCompletion = (mod: CourseModule) => {
    const done = mod.topics.filter(t => completed.has(t.id)).length;
    return { done, total: mod.topics.length };
  };

  const resetProgress = () => {
    if (!courseId || !user) return;
    setCompleted(new Set());
    localStorage.removeItem(`course_progress_${user.uid}_${courseId}`);
  };

  const quizScore = selectedTopic ? selectedTopic.quiz.filter((q, i) => quizAnswers[i] === q.answer).length : 0;

  // Sidebar content component (reusable for desktop and mobile)
  const SidebarContent = () => (
    <>
      {/* Stats */}
      <div className="p-4 grid grid-cols-2 gap-2">
        {course.stats.map((s, i) => (
          <div key={i} className="text-center p-2 rounded-lg bg-purple-500/[0.06] border border-purple-500/10">
            <div className="text-sm font-bold text-purple-400">{s.split(" ")[0]}</div>
            <div className="text-[10px] text-slate-500">{s.split(" ").slice(1).join(" ")}</div>
          </div>
        ))}
      </div>

      {/* Modules */}
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {course.modules.map(mod => {
          const { done, total } = getModuleCompletion(mod);
          const isExpanded = expandedModules.has(mod.id);
          const borderColor = done === 0 ? "border-slate-700" : done === total ? "border-emerald-500" : "border-amber-500";
          return (
            <div key={mod.id} className="mb-1">
              <button
                onClick={() => toggleModule(mod.id)}
                className={`w-full flex items-center gap-2 p-3 rounded-lg hover:bg-purple-500/[0.06] transition text-left border-l-2 ${borderColor}`}
              >
                <span className="text-base">{mod.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{mod.title}</div>
                  <div className="text-[10px] text-slate-500">{total} topics</div>
                </div>
                <span className="text-xs text-slate-400">{done}/{total}</span>
                {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
              </button>
              {isExpanded && (
                <div className="ml-4 mt-1 space-y-0.5">
                  {mod.topics.map(topic => {
                    const isSelected = selectedTopic?.id === topic.id;
                    const isDone = completed.has(topic.id);
                    return (
                      <button
                        key={topic.id}
                        onClick={() => openTopic(topic)}
                        className={`w-full flex items-center gap-2 p-2 rounded-lg text-left text-sm transition ${
                          isSelected ? "bg-purple-500/10 border-l-2 border-purple-500" : "hover:bg-white/[0.03]"
                        }`}
                      >
                        <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${isDone ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-600"}`}>
                          {isDone && "✓"}
                        </span>
                        <span className={`flex-1 truncate ${isDone ? "text-slate-500 line-through" : ""}`}>{topic.title}</span>
                        <Badge variant="outline" className={`text-[9px] px-1 py-0 ${diffColors[topic.difficulty]}`}>{topic.difficulty}</Badge>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#080812] text-slate-200">
      {/* Top Header */}
      <header className="sticky top-0 z-50 h-[60px] flex items-center px-4 border-b border-purple-500/15 bg-[rgba(8,8,18,0.95)] backdrop-blur-[20px]">
        {isMobile ? (
          <button onClick={() => setMobileSheetOpen(true)} className="p-2 rounded-lg hover:bg-purple-500/10 transition mr-2">
            <List className="w-5 h-5" />
          </button>
        ) : (
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-purple-500/10 transition mr-3">
            <Menu className="w-5 h-5" />
          </button>
        )}
        <button onClick={() => navigate("/premium-vault")} className="p-2 rounded-lg hover:bg-purple-500/10 transition mr-2">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm md:text-lg font-bold truncate flex-1">{course.title}</span>
        <Badge className="ml-2 bg-purple-500/20 text-purple-400 border-purple-500/30 hidden sm:inline-flex">PREMIUM</Badge>
        <div className="ml-auto flex items-center gap-2">
          <Progress value={(completedCount / totalTopics) * 100} className="w-20 md:w-40 h-1.5 bg-purple-500/10" />
          <span className="text-xs md:text-sm text-slate-400">{completedCount}/{totalTopics}</span>
        </div>
      </header>

      {/* Mobile Bottom Sheet for Topics */}
      <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
        <SheetContent side="bottom" className="h-[80vh] bg-[#0a0a16] border-purple-500/20 p-0">
          <SheetHeader className="p-4 border-b border-purple-500/10">
            <SheetTitle className="text-white">Course Topics</SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto h-[calc(100%-60px)]">
            <SidebarContent />
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <aside className={`${sidebarOpen ? "w-[300px] min-w-[300px]" : "w-0 min-w-0 overflow-hidden"} transition-all duration-200 border-r border-purple-500/10 bg-[#0a0a16] h-[calc(100vh-60px)] sticky top-[60px] flex flex-col`}>
            <SidebarContent />
          </aside>
        )}
          <div className="p-4 grid grid-cols-2 gap-2">
            {course.stats.map((s, i) => (
              <div key={i} className="text-center p-2 rounded-lg bg-purple-500/[0.06] border border-purple-500/10">
                <div className="text-sm font-bold text-purple-400">{s.split(" ")[0]}</div>
                <div className="text-[10px] text-slate-500">{s.split(" ").slice(1).join(" ")}</div>
              </div>
            ))}
          </div>

          {/* Modules */}
          <div className="flex-1 overflow-y-auto px-2 pb-4">
            {course.modules.map(mod => {
              const { done, total } = getModuleCompletion(mod);
              const isExpanded = expandedModules.has(mod.id);
              const borderColor = done === 0 ? "border-slate-700" : done === total ? "border-emerald-500" : "border-amber-500";
              return (
                <div key={mod.id} className="mb-1">
                  <button
                    onClick={() => toggleModule(mod.id)}
                    className={`w-full flex items-center gap-2 p-3 rounded-lg hover:bg-purple-500/[0.06] transition text-left border-l-2 ${borderColor}`}
                  >
                    <span className="text-base">{mod.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{mod.title}</div>
                      <div className="text-[10px] text-slate-500">{total} topics</div>
                    </div>
                    <span className="text-xs text-slate-400">{done}/{total}</span>
                    {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
                  </button>
                  {isExpanded && (
                    <div className="ml-4 mt-1 space-y-0.5">
                      {mod.topics.map(topic => {
                        const isSelected = selectedTopic?.id === topic.id;
                        const isDone = completed.has(topic.id);
                        return (
                          <button
                            key={topic.id}
                            onClick={() => openTopic(topic)}
                            className={`w-full flex items-center gap-2 p-2 rounded-lg text-left text-sm transition ${
                              isSelected ? "bg-purple-500/10 border-l-2 border-purple-500" : "hover:bg-white/[0.03]"
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${isDone ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-600"}`}>
                              {isDone && "✓"}
                            </span>
                            <span className={`flex-1 truncate ${isDone ? "text-slate-500 line-through" : ""}`}>{topic.title}</span>
                            <Badge variant="outline" className={`text-[9px] px-1 py-0 ${diffColors[topic.difficulty]}`}>{topic.difficulty}</Badge>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-60px)]">
          {selectedTopic && drawerOpen ? (
            <div className="max-w-[780px] mx-auto px-4 md:px-6 py-6 md:py-8">
              {/* Topic Header */}
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline" className={diffColors[selectedTopic.difficulty]}>{selectedTopic.difficulty}</Badge>
                <span className="text-sm text-slate-500">⏱ {selectedTopic.readTime} min read</span>
              </div>
              <h1 className="text-2xl font-bold text-white mb-4">{selectedTopic.title}</h1>

              {/* Tabs & Complete */}
              <div className="flex items-center gap-2 mb-8 border-b border-purple-500/10 pb-3">
                <button
                  onClick={() => setActiveTab("content")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "content" ? "bg-purple-500/20 text-purple-400" : "text-slate-400 hover:text-white"}`}
                >
                  📖 Content
                </button>
                <button
                  onClick={() => setActiveTab("quiz")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "quiz" ? "bg-purple-500/20 text-purple-400" : "text-slate-400 hover:text-white"}`}
                >
                  ❓ Quiz ({selectedTopic.quiz.length})
                </button>
                <div className="ml-auto">
                  <Button
                    size="sm"
                    variant={completed.has(selectedTopic.id) ? "default" : "outline"}
                    onClick={() => toggleComplete(selectedTopic.id)}
                    className={completed.has(selectedTopic.id) ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    {completed.has(selectedTopic.id) ? "Completed" : "Mark Complete"}
                  </Button>
                </div>
              </div>

              {activeTab === "content" ? (
                <>
                  {/* Rendered content */}
                  <div dangerouslySetInnerHTML={{ __html: renderMarkdown(selectedTopic.content) }} />

                  {/* Resources */}
                  <div className="mt-10">
                    <h3 className="text-lg font-bold text-purple-400 mb-4">🔗 Resources</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {selectedTopic.resources.map((r, i) => {
                        const Icon = resourceIcons[r.type] || FileText;
                        return (
                          <a
                            key={i}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-3 p-4 rounded-xl border border-purple-500/10 bg-[#0f0f1e] hover:border-purple-500/30 transition group`}
                          >
                            <div className={`p-2 rounded-lg ${resourceColors[r.type]}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium group-hover:text-purple-400 transition">{r.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between mt-10 pt-6 border-t border-purple-500/10">
                    <Button variant="outline" size="sm" onClick={() => navigateTopic(-1)} disabled={allTopicsFlat[0]?.id === selectedTopic.id}>
                      <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => navigateTopic(1)} disabled={allTopicsFlat[allTopicsFlat.length - 1]?.id === selectedTopic.id}>
                      Next <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </>
              ) : (
                /* Quiz Tab */
                <div className="space-y-6">
                  {quizSubmitted && (
                    <div className={`p-4 rounded-xl text-center font-bold ${quizScore === selectedTopic.quiz.length ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}>
                      {quizScore === selectedTopic.quiz.length ? `🏆 ${quizScore}/${selectedTopic.quiz.length} Perfect!` : `📊 ${quizScore}/${selectedTopic.quiz.length} — Review explanations below`}
                    </div>
                  )}

                  {selectedTopic.quiz.map((q, qi) => (
                    <div key={qi} className="p-5 rounded-xl border border-purple-500/10 bg-[#0f0f1e]">
                      <p className="font-medium mb-4">Q{qi + 1}. {q.q}</p>
                      <div className="space-y-2">
                        {q.options.map((opt, oi) => {
                          const selected = quizAnswers[qi] === oi;
                          const isCorrect = q.answer === oi;
                          let style = "border-slate-700 hover:border-purple-500/40";
                          if (quizSubmitted) {
                            if (isCorrect) style = "border-emerald-500 bg-emerald-500/10";
                            else if (selected && !isCorrect) style = "border-red-500 bg-red-500/10";
                          } else if (selected) {
                            style = "border-purple-500 bg-purple-500/10";
                          }
                          return (
                            <button
                              key={oi}
                              onClick={() => !quizSubmitted && setQuizAnswers(p => ({ ...p, [qi]: oi }))}
                              className={`w-full text-left p-3 rounded-lg border text-sm transition ${style}`}
                            >
                              <span className="font-mono mr-2">{String.fromCharCode(65 + oi)}.</span>
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizSubmitted && (
                        <p className="mt-3 text-sm text-slate-400 bg-slate-800/50 p-3 rounded-lg">{q.explanation}</p>
                      )}
                    </div>
                  ))}

                  <div className="flex gap-3">
                    {!quizSubmitted ? (
                      <Button
                        onClick={() => setQuizSubmitted(true)}
                        disabled={Object.keys(quizAnswers).length < selectedTopic.quiz.length}
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        Submit Quiz ({Object.keys(quizAnswers).length}/{selectedTopic.quiz.length} answered)
                      </Button>
                    ) : (
                      <Button variant="outline" onClick={() => { setQuizAnswers({}); setQuizSubmitted(false); }}>
                        <RotateCcw className="w-4 h-4 mr-1" /> Retry
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Empty state */
            <div className="flex items-center justify-center h-full text-slate-500">
              <div className="text-center">
                <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg">Select a topic from the sidebar to start learning</p>
                <Button variant="outline" className="mt-4" onClick={resetProgress}>
                  <RotateCcw className="w-4 h-4 mr-2" /> Reset Progress
                </Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CourseTrack;
