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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Link as LinkIcon,
} from "lucide-react";

const diffColors: Record<string, string> = {
  Easy: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  Medium: "bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30",
  Hard: "bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30",
};

const resourceIcons: Record<string, typeof Play> = {
  video: Play,
  article: FileText,
  practice: Code,
};
const resourceColors: Record<string, string> = {
  video: "text-red-500 dark:text-red-400 bg-red-500/10",
  article: "text-blue-500 dark:text-blue-400 bg-blue-500/10",
  practice: "text-emerald-500 dark:text-emerald-400 bg-emerald-500/10",
};

type CodeLang = "cpp" | "java" | "python";

const langLabels: Record<CodeLang, string> = {
  cpp: "C++",
  java: "Java",
  python: "Python",
};

// Language aliases for code block matching
const langAliases: Record<string, CodeLang> = {
  cpp: "cpp",
  "c++": "cpp",
  cc: "cpp",
  java: "java",
  python: "python",
  py: "python",
  python3: "python",
};

// Markdown renderer with language filtering
const renderMarkdown = (md: string, selectedLang: CodeLang) => {
  const lines = md.split("\n");
  const html: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];
  let currentCodeLang: string | null = null;
  let inTable = false;
  let tableRows: string[] = [];

  const processTable = () => {
    if (tableRows.length < 2) return;
    let tableHtml = '<div class="overflow-x-auto my-4"><table class="w-full text-sm border-collapse">';
    tableRows.forEach((row, idx) => {
      const cells = row.split("|").filter(c => c.trim() !== "");
      if (idx === 0) {
        tableHtml += "<thead><tr>";
        cells.forEach(c => {
          tableHtml += `<th class="border border-border/50 bg-secondary/50 px-3 py-2 text-left font-semibold text-foreground">${formatInline(c.trim())}</th>`;
        });
        tableHtml += "</tr></thead><tbody>";
      } else if (idx === 1 && row.includes("---")) {
        // Skip separator row
      } else {
        tableHtml += "<tr>";
        cells.forEach(c => {
          tableHtml += `<td class="border border-border/50 px-3 py-2 text-muted-foreground">${formatInline(c.trim())}</td>`;
        });
        tableHtml += "</tr>";
      }
    });
    tableHtml += "</tbody></table></div>";
    html.push(tableHtml);
    tableRows = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Handle code blocks
    if (line.startsWith("```")) {
      if (inCodeBlock) {
        // End code block - check if we should render it
        const normalizedLang = currentCodeLang ? langAliases[currentCodeLang.toLowerCase()] : null;
        const shouldShow = !normalizedLang || normalizedLang === selectedLang;
        
        if (shouldShow && codeLines.length > 0) {
          const langDisplay = normalizedLang ? langLabels[normalizedLang] : "";
          html.push(`<div class="relative group my-4">
            ${langDisplay ? `<div class="absolute top-2 right-2 text-xs text-muted-foreground/60 font-mono">${langDisplay}</div>` : ""}
            <pre class="bg-secondary rounded-lg p-4 overflow-x-auto font-mono text-sm text-foreground/80 border border-border/30"><code>${codeLines.join("\n")}</code></pre>
          </div>`);
        }
        codeLines = [];
        currentCodeLang = null;
        inCodeBlock = false;
      } else {
        // Start code block
        if (inTable) {
          processTable();
          inTable = false;
        }
        inCodeBlock = true;
        currentCodeLang = line.slice(3).trim() || null;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    // Handle tables
    if (line.includes("|") && line.trim().startsWith("|")) {
      if (!inTable) inTable = true;
      tableRows.push(line);
      continue;
    } else if (inTable) {
      processTable();
      inTable = false;
    }

    // Handle headers
    if (line.startsWith("#### ")) {
      html.push(`<h4 class="text-base font-bold text-primary/90 mt-5 mb-2">${formatInline(line.slice(5))}</h4>`);
    } else if (line.startsWith("### ")) {
      html.push(`<h3 class="text-lg font-bold text-primary mt-6 mb-2">${formatInline(line.slice(4))}</h3>`);
    } else if (line.startsWith("## ")) {
      html.push(`<h2 class="text-xl font-bold text-foreground mt-8 mb-3 pb-2 border-b border-border/30">${formatInline(line.slice(3))}</h2>`);
    } else if (line.startsWith("# ")) {
      html.push(`<h1 class="text-2xl font-bold text-foreground mt-8 mb-4">${formatInline(line.slice(2))}</h1>`);
    }
    // Handle horizontal rules
    else if (line.startsWith("---")) {
      html.push(`<hr class="my-6 border-border/30" />`);
    }
    // Handle blockquotes
    else if (line.startsWith("> ")) {
      html.push(`<blockquote class="border-l-4 border-primary/50 bg-primary/5 px-4 py-2 my-4 text-muted-foreground italic">${formatInline(line.slice(2))}</blockquote>`);
    }
    // Handle list items
    else if (line.startsWith("- ") || line.startsWith("* ")) {
      html.push(`<div class="flex items-start gap-2 my-1"><span class="text-primary mt-1 flex-shrink-0">-</span><span class="text-muted-foreground leading-relaxed">${formatInline(line.slice(2))}</span></div>`);
    }
    // Handle numbered lists
    else if (/^\d+\.\s/.test(line)) {
      const match = line.match(/^(\d+)\.\s(.*)$/);
      if (match) {
        html.push(`<div class="flex items-start gap-2 my-1"><span class="text-primary font-mono text-sm mt-0.5 flex-shrink-0">${match[1]}.</span><span class="text-muted-foreground leading-relaxed">${formatInline(match[2])}</span></div>`);
      }
    }
    // Regular paragraph
    else if (line.trim()) {
      html.push(`<p class="text-muted-foreground leading-relaxed my-2">${formatInline(line)}</p>`);
    }
  }

  // Process any remaining table
  if (inTable) processTable();

  return html.join("");
};

const formatInline = (s: string) =>
  s.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
   .replace(/\*(.*?)\*/g, '<em class="text-foreground/80">$1</em>')
   .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-sm">$1</code>');

const CourseTrack = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { user, isPremium, isOwner } = useAuth();
  const course = getCourseById(courseId || "");
  const isMobile = useIsMobile();

  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Set<string | number>>(new Set([1, "m1"]));
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"content" | "quiz">("content");
  const [completed, setCompleted] = useState<Set<string | number>>(new Set());
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [codeLang, setCodeLang] = useState<CodeLang>("java");

  // Load progress from localStorage
  useEffect(() => {
    if (!courseId || !user) return;
    const key = `course_progress_${user.id}_${courseId}`;
    const saved = localStorage.getItem(key);
    if (saved) setCompleted(new Set(JSON.parse(saved)));
    
    // Load language preference
    const langKey = `code_lang_preference`;
    const savedLang = localStorage.getItem(langKey) as CodeLang | null;
    if (savedLang && ["cpp", "java", "python"].includes(savedLang)) {
      setCodeLang(savedLang);
    }
  }, [courseId, user]);

  // Save progress
  useEffect(() => {
    if (!courseId || !user || completed.size === 0) return;
    const key = `course_progress_${user.id}_${courseId}`;
    localStorage.setItem(key, JSON.stringify([...completed]));
  }, [completed, courseId, user]);

  // Save language preference
  useEffect(() => {
    localStorage.setItem("code_lang_preference", codeLang);
  }, [codeLang]);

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

  const toggleModule = (id: string | number) => {
    setExpandedModules(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const toggleComplete = (topicId: string | number) => {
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
    localStorage.removeItem(`course_progress_${user.id}_${courseId}`);
  };

  const quizScore = selectedTopic ? selectedTopic.quiz.filter((q, i) => quizAnswers[i] === q.answer).length : 0;

  // Sidebar content component (reusable for desktop and mobile)
  const SidebarContent = () => (
    <>
      {/* Stats */}
      <div className="p-4 grid grid-cols-2 gap-2">
        {course.stats.map((s, i) => (
          <div key={i} className="text-center p-2 rounded-lg bg-primary/[0.06] border border-primary/10">
            <div className="text-sm font-bold text-primary">{s.split(" ")[0]}</div>
            <div className="text-[10px] text-muted-foreground">{s.split(" ").slice(1).join(" ")}</div>
          </div>
        ))}
      </div>

      {/* Modules */}
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {course.modules.map(mod => {
          const { done, total } = getModuleCompletion(mod);
          const isExpanded = expandedModules.has(mod.id);
          const borderColor = done === 0 ? "border-border" : done === total ? "border-emerald-500" : "border-amber-500";
          return (
            <div key={mod.id} className="mb-1">
              <button
                onClick={() => toggleModule(mod.id)}
                className={`w-full flex items-center gap-2 p-3 rounded-lg hover:bg-primary/[0.06] transition text-left border-l-2 ${borderColor}`}
              >
                <span className="text-base">{mod.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate text-foreground">{mod.title}</div>
                  <div className="text-[10px] text-muted-foreground">{total} topics</div>
                </div>
                <span className="text-xs text-muted-foreground">{done}/{total}</span>
                {isExpanded ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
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
                          isSelected ? "bg-primary/10 border-l-2 border-primary" : "hover:bg-accent"
                        }`}
                      >
                        <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${isDone ? "bg-emerald-500 border-emerald-500 text-white" : "border-muted-foreground/40"}`}>
                          {isDone && "✓"}
                        </span>
                        <span className={`flex-1 truncate ${isDone ? "text-muted-foreground line-through" : "text-foreground"}`}>{topic.title}</span>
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
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Header */}
      <header className="sticky top-0 z-50 h-[60px] flex items-center px-4 border-b border-border bg-background/95 backdrop-blur-[20px]">
        {isMobile ? (
          <button onClick={() => setMobileSheetOpen(true)} className="p-2 rounded-lg hover:bg-primary/10 transition mr-2">
            <List className="w-5 h-5" />
          </button>
        ) : (
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-primary/10 transition mr-3">
            <Menu className="w-5 h-5" />
          </button>
        )}
        <button onClick={() => navigate("/premium-vault")} className="p-2 rounded-lg hover:bg-primary/10 transition mr-2">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm md:text-lg font-bold truncate flex-1">{course.title}</span>
        <Badge className="ml-2 bg-primary/20 text-primary border-primary/30 hidden sm:inline-flex">PREMIUM</Badge>
        <div className="ml-auto flex items-center gap-2">
          <Progress value={(completedCount / totalTopics) * 100} className="w-20 md:w-40 h-1.5 bg-primary/10" />
          <span className="text-xs md:text-sm text-muted-foreground">{completedCount}/{totalTopics}</span>
        </div>
      </header>

      {/* Mobile Bottom Sheet for Topics */}
      <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
        <SheetContent side="bottom" className="h-[80vh] bg-card border-border p-0">
          <SheetHeader className="p-4 border-b border-border">
            <SheetTitle>Course Topics</SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto h-[calc(100%-60px)]">
            <SidebarContent />
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <aside className={`${sidebarOpen ? "w-[300px] min-w-[300px]" : "w-0 min-w-0 overflow-hidden"} transition-all duration-200 border-r border-border bg-card h-[calc(100vh-60px)] sticky top-[60px] flex flex-col`}>
            <SidebarContent />
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-60px)]">
          {selectedTopic && drawerOpen ? (
            <div className="max-w-[780px] mx-auto px-4 md:px-6 py-6 md:py-8">
              {/* Topic Header */}
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline" className={diffColors[selectedTopic.difficulty]}>{selectedTopic.difficulty}</Badge>
                <span className="text-sm text-muted-foreground">{selectedTopic.readTime} min read</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-4">{selectedTopic.title}</h1>

              {/* Tabs, Language Selector & Complete */}
              <div className="flex items-center gap-2 mb-8 border-b border-border pb-3 flex-wrap">
                <button
                  onClick={() => setActiveTab("content")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "content" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Content
                </button>
                <button
                  onClick={() => setActiveTab("quiz")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "quiz" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Quiz ({selectedTopic.quiz.length})
                </button>
                
                {/* Language Selector */}
                <div className="ml-auto flex items-center gap-2">
                  <Select value={codeLang} onValueChange={(v) => setCodeLang(v as CodeLang)}>
                    <SelectTrigger className="w-[100px] h-8 text-xs">
                      <Code className="w-3 h-3 mr-1" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cpp">C++</SelectItem>
                      <SelectItem value="java">Java</SelectItem>
                      <SelectItem value="python">Python</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Button
                    size="sm"
                    variant={completed.has(selectedTopic.id) ? "default" : "outline"}
                    onClick={() => toggleComplete(selectedTopic.id)}
                    className={completed.has(selectedTopic.id) ? "bg-emerald-600 hover:bg-emerald-700 text-white" : ""}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    <span className="hidden sm:inline">{completed.has(selectedTopic.id) ? "Completed" : "Mark Complete"}</span>
                    <span className="sm:hidden">{completed.has(selectedTopic.id) ? "Done" : "Done"}</span>
                  </Button>
                </div>
              </div>

              {activeTab === "content" ? (
                <>
                  {/* Rendered content */}
                  <div dangerouslySetInnerHTML={{ __html: renderMarkdown(selectedTopic.content, codeLang) }} />

                  {/* Resources */}
                  <div className="mt-10">
                    <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2"><LinkIcon className="w-5 h-5" /> Resources</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {selectedTopic.resources.map((r, i) => {
                        const Icon = resourceIcons[r.type] || FileText;
                        return (
                          <a
                            key={i}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition group"
                          >
                            <div className={`p-2 rounded-lg ${resourceColors[r.type]}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium group-hover:text-primary transition">{r.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between mt-10 pt-6 border-t border-border">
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
                    <div className={`p-4 rounded-xl text-center font-bold ${quizScore === selectedTopic.quiz.length ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400" : "bg-amber-500/20 text-amber-600 dark:text-amber-400"}`}>
                      {quizScore === selectedTopic.quiz.length ? `${quizScore}/${selectedTopic.quiz.length} Perfect!` : `${quizScore}/${selectedTopic.quiz.length} - Review explanations below`}
                    </div>
                  )}

                  {selectedTopic.quiz.map((q, qi) => (
                    <div key={qi} className="p-5 rounded-xl border border-border bg-card">
                      <p className="font-medium mb-4">Q{qi + 1}. {q.q}</p>
                      <div className="space-y-2">
                        {q.options.map((opt, oi) => {
                          const selected = quizAnswers[qi] === oi;
                          const isCorrect = q.answer === oi;
                          let style = "border-border hover:border-primary/40";
                          if (quizSubmitted) {
                            if (isCorrect) style = "border-emerald-500 bg-emerald-500/10";
                            else if (selected && !isCorrect) style = "border-red-500 bg-red-500/10";
                          } else if (selected) {
                            style = "border-primary bg-primary/10";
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
                        <p className="mt-3 text-sm text-muted-foreground bg-secondary p-3 rounded-lg">{q.explanation}</p>
                      )}
                    </div>
                  ))}

                  <div className="flex gap-3">
                    {!quizSubmitted ? (
                      <Button
                        onClick={() => setQuizSubmitted(true)}
                        disabled={Object.keys(quizAnswers).length < selectedTopic.quiz.length}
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
            <div className="flex items-center justify-center h-full text-muted-foreground">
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
