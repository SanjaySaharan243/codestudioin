import { useState, useMemo, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RelatedLinks, practiceHubLinksExcept } from "@/components/RelatedLinks";
import { dsa101Problems, getDifficultyCounts, getAllTopics, DSA101Problem } from "@/data/dsa101Problems";
import { 
  Search, 
  CheckCircle2, 
  ExternalLink, 
  Youtube, 
  FileText, 
  StickyNote,
  ChevronDown,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ProblemProgress {
  problem_name: string;
}

interface ProblemNote {
  problem_name: string;
  note: string;
}

const DSA101Sheet = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  
  // Database state
  const [solvedProblems, setSolvedProblems] = useState<Set<string>>(new Set());
  const [problemNotes, setProblemNotes] = useState<Map<string, string>>(new Map());
  const [loading, setLoading] = useState(false);
  
  // Note dialog state
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [currentNoteProblem, setCurrentNoteProblem] = useState<DSA101Problem | null>(null);
  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  const difficulties = ["Easy", "Medium", "Hard"];
  const allTopics = useMemo(() => getAllTopics(dsa101Problems), []);
  const counts = useMemo(() => getDifficultyCounts(dsa101Problems), []);

  // Fetch user progress from database
  useEffect(() => {
    if (user) {
      fetchProgress();
    }
  }, [user]);

  const fetchProgress = async () => {
    if (!user) return;
    setLoading(true);
    
    try {
      // Fetch progress using firebase_uid
      const { data, error } = await supabase
        .from("problem_progress")
        .select("problem_name")
        .eq("firebase_uid", user.id)
        .eq("problem_category", "dsa101");
      
      if (error) throw error;
      
      const solved = new Set<string>(data?.map(p => p.problem_name) || []);
      setSolvedProblems(solved);

      // Fetch notes from database
      const { data: notesData } = await supabase
        .from("problem_notes")
        .select("problem_name, note")
        .eq("firebase_uid", user.id)
        .eq("problem_category", "dsa101");
      
      if (notesData) {
        const notesMap = new Map<string, string>();
        notesData.forEach((n: any) => notesMap.set(n.problem_name, n.note));
        setProblemNotes(notesMap);
      }
    } catch (error) {
      console.error("Error fetching progress:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSolved = async (problem: DSA101Problem) => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to track your progress.",
        variant: "destructive",
      });
      return;
    }

    const isSolved = solvedProblems.has(problem.title);
    
    try {
      if (isSolved) {
        // Remove from solved
        const { error } = await supabase
          .from("problem_progress")
          .delete()
          .eq("firebase_uid", user.id)
          .eq("problem_name", problem.title)
          .eq("problem_category", "dsa101");
        
        if (error) throw error;
        
        setSolvedProblems(prev => {
          const newSet = new Set(prev);
          newSet.delete(problem.title);
          return newSet;
        });
      } else {
        // Add to solved - use firebase_uid, don't send id
        const { error } = await supabase
          .from("problem_progress")
          .insert({
            firebase_uid: user.id,
            problem_name: problem.title,
            problem_category: "dsa101",
            difficulty: problem.difficulty,
          });
        
        if (error) throw error;
        
        setSolvedProblems(prev => new Set(prev).add(problem.title));
        
        toast({
          title: "Problem solved!",
          description: `${problem.title} marked as complete.`,
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update progress. Please try again.",
        variant: "destructive",
      });
    }
  };

  const openNoteDialog = (problem: DSA101Problem) => {
    setCurrentNoteProblem(problem);
    setNoteText(problemNotes.get(problem.title) || "");
    setNoteDialogOpen(true);
  };

  const saveNote = async () => {
    if (!currentNoteProblem || !user) return;
    setSavingNote(true);
    
    try {
      // Check if note exists
      const existingNote = problemNotes.get(currentNoteProblem.title);
      
      if (noteText.trim()) {
        if (existingNote) {
          // Update existing note
          const { error } = await supabase
            .from("problem_notes")
            .update({ note: noteText })
            .eq("firebase_uid", user.id)
            .eq("problem_name", currentNoteProblem.title)
            .eq("problem_category", "dsa101");
          
          if (error) throw error;
        } else {
          // Insert new note
          const { error } = await supabase
            .from("problem_notes")
            .insert({
              firebase_uid: user.id,
              problem_name: currentNoteProblem.title,
              problem_category: "dsa101",
              note: noteText,
            });
          
          if (error) throw error;
        }
        
        setProblemNotes(prev => new Map(prev).set(currentNoteProblem.title, noteText));
        
        toast({
          title: "Note saved!",
          description: "Your note has been saved to database.",
        });
      } else if (existingNote) {
        // Delete note if empty
        const { error } = await supabase
          .from("problem_notes")
          .delete()
          .eq("firebase_uid", user.id)
          .eq("problem_name", currentNoteProblem.title)
          .eq("problem_category", "dsa101");
        
        if (error) throw error;
        
        setProblemNotes(prev => {
          const newMap = new Map(prev);
          newMap.delete(currentNoteProblem.title);
          return newMap;
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to save note. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSavingNote(false);
      setNoteDialogOpen(false);
    }
  };

  const filteredProblems = useMemo(() => {
    return dsa101Problems.filter(problem => {
      const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        problem.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesDifficulty = !selectedDifficulty || problem.difficulty === selectedDifficulty;
      const matchesTopic = !selectedTopic || problem.topics.includes(selectedTopic);
      return matchesSearch && matchesDifficulty && matchesTopic;
    });
  }, [searchQuery, selectedDifficulty, selectedTopic]);

  const solvedCount = solvedProblems.size;
  const progressPercent = Math.round((solvedCount / dsa101Problems.length) * 100);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 relative">
        <div className="absolute top-40 left-1/3 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            Start Solving <span className="gradient-text">DSA</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Curated list of 101 essential DSA problems for interview preparation
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto">
            <div className="p-4 rounded-xl bg-card border border-border">
              <p className="text-2xl font-bold text-primary">{solvedCount}/{dsa101Problems.length}</p>
              <p className="text-xs text-muted-foreground">Solved</p>
            </div>
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
              <p className="text-2xl font-bold text-green-500">{counts.easy}</p>
              <p className="text-xs text-muted-foreground">Easy</p>
            </div>
            <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
              <p className="text-2xl font-bold text-yellow-500">{counts.medium}</p>
              <p className="text-xs text-muted-foreground">Medium</p>
            </div>
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p className="text-2xl font-bold text-red-500">{counts.hard}</p>
              <p className="text-xs text-muted-foreground">Hard</p>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <p className="text-2xl font-bold text-primary">{progressPercent}%</p>
              <p className="text-xs text-muted-foreground">Progress</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-4 border-y border-border sticky top-16 bg-background/95 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search problems or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Difficulty Filter */}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setSelectedDifficulty(null)}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-full border transition-colors",
                  !selectedDifficulty
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-muted-foreground border-border hover:border-primary"
                )}
              >
                All Difficulties
              </button>
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(selectedDifficulty === diff ? null : diff)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-full border transition-colors",
                    selectedDifficulty === diff
                      ? diff === "Easy"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : diff === "Medium"
                        ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                        : "bg-red-500/20 text-red-400 border-red-500/30"
                      : "bg-secondary text-muted-foreground border-border hover:border-primary"
                  )}
                >
                  {diff}
                </button>
              ))}
            </div>

            {/* Topics Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  {selectedTopic || "All Topics"}
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="max-h-64 overflow-y-auto">
                <DropdownMenuItem onClick={() => setSelectedTopic(null)}>
                  All Topics
                </DropdownMenuItem>
                {allTopics.map(topic => (
                  <DropdownMenuItem key={topic} onClick={() => setSelectedTopic(topic)}>
                    {topic}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {selectedTopic && (
              <Button variant="ghost" size="sm" onClick={() => setSelectedTopic(null)}>
                <X className="w-4 h-4 mr-1" /> Clear
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Problems Table */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="rounded-xl border border-border overflow-hidden bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead className="w-16 text-center">Status</TableHead>
                  <TableHead className="min-w-[250px]">Title</TableHead>
                  <TableHead className="w-24 text-center">Difficulty</TableHead>
                  <TableHead className="w-20 text-center">Notes</TableHead>
                  <TableHead className="min-w-[200px]">Topics</TableHead>
                  <TableHead className="w-32 text-center">Solution</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProblems.map((problem) => {
                  const isSolved = solvedProblems.has(problem.title);
                  const hasNote = problemNotes.has(problem.title);
                  
                  return (
                    <TableRow 
                      key={problem.id} 
                      className={cn(
                        "hover:bg-secondary/30 transition-colors",
                        isSolved && "bg-primary/5"
                      )}
                    >
                      {/* Status */}
                      <TableCell className="text-center">
                        <button
                          onClick={() => toggleSolved(problem)}
                          className={cn(
                            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all mx-auto",
                            isSolved
                              ? "bg-primary border-primary"
                              : "border-muted-foreground hover:border-primary"
                          )}
                        >
                          {isSolved && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
                        </button>
                      </TableCell>

                      {/* Title */}
                      <TableCell>
                        <a
                          href={problem.leetcodeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "font-medium hover:text-primary transition-colors inline-flex items-center gap-1.5",
                            isSolved ? "text-muted-foreground line-through" : "text-foreground"
                          )}
                        >
                          {problem.title}
                          <ExternalLink className="w-3.5 h-3.5 opacity-50" />
                        </a>
                      </TableCell>

                      {/* Difficulty */}
                      <TableCell className="text-center">
                        <span
                          className={cn(
                            "px-2 py-0.5 text-xs font-medium rounded border",
                            problem.difficulty === "Easy"
                              ? "bg-green-500/20 text-green-400 border-green-500/30"
                              : problem.difficulty === "Medium"
                              ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                              : "bg-red-500/20 text-red-400 border-red-500/30"
                          )}
                        >
                          {problem.difficulty}
                        </span>
                      </TableCell>

                      {/* Notes */}
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openNoteDialog(problem)}
                          className={cn(
                            "h-8 w-8 p-0",
                            hasNote && "text-primary"
                          )}
                        >
                          <StickyNote className="w-4 h-4" />
                        </Button>
                      </TableCell>

                      {/* Topics */}
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {problem.topics.slice(0, 3).map((topic, i) => (
                            <span
                              key={i}
                              className="px-1.5 py-0.5 text-xs rounded bg-secondary text-muted-foreground"
                            >
                              {topic}
                            </span>
                          ))}
                          {problem.topics.length > 3 && (
                            <span className="px-1.5 py-0.5 text-xs rounded bg-secondary text-muted-foreground">
                              +{problem.topics.length - 3}
                            </span>
                          )}
                        </div>
                      </TableCell>

                      {/* Solutions */}
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          {problem.youtubeLink ? (
                            <a
                              href={problem.youtubeLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-red-500 hover:text-red-400 transition-colors"
                            >
                              <Youtube className="w-5 h-5" />
                            </a>
                          ) : (
                            <span className="text-muted-foreground/30">
                              <Youtube className="w-5 h-5" />
                            </span>
                          )}
                          {problem.blogLink ? (
                            <a
                              href={problem.blogLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-500 hover:text-blue-400 transition-colors"
                            >
                              <FileText className="w-5 h-5" />
                            </a>
                          ) : (
                            <span className="text-muted-foreground/30">
                              <FileText className="w-5 h-5" />
                            </span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {filteredProblems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No problems found matching your criteria.</p>
            </div>
          )}

          <p className="text-center text-sm text-muted-foreground mt-4">
            Showing {filteredProblems.length} of {dsa101Problems.length} problems
          </p>
        </div>
      </section>

      {/* Note Dialog */}
      <Dialog open={noteDialogOpen} onOpenChange={setNoteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Notes for: {currentNoteProblem?.title}</DialogTitle>
          </DialogHeader>
          <Textarea
            placeholder="Add your notes, approach, or hints here..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            className="min-h-[150px]"
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setNoteDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveNote} disabled={savingNote}>
              {savingNote ? "Saving..." : "Save Note"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="max-w-6xl mx-auto px-4 pb-4">
        <RelatedLinks
          subheading="Keep the momentum going with the rest of the CodeStudio practice stack."
          links={practiceHubLinksExcept("/dsa-practice")}
        />
      </div>

      <Footer />
    </div>
  );
};

export default DSA101Sheet;
