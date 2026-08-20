import { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { FIELD_LIMITS, checkText, firstError } from "@/lib/validation";
import { 
  User, 
  GraduationCap, 
  BookOpen, 
  Trophy, 
  Plus, 
  Trash2, 
  CheckCircle2,
  Save,
  Loader2,
  Calendar,
  CalendarDays,
  Filter,
  Flame,
  Bot,
  FileSearch,
  ArrowRight,
  Target
} from "lucide-react";
import { useStudentProfile } from "@/hooks/useStudentProfile";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const branches = [
  "Computer Science (CSE)",
  "Information Technology (IT)",
  "Electronics & Communication (ECE)",
  "Electrical Engineering (EE)",
  "Mechanical Engineering (ME)",
  "Civil Engineering (CE)",
  "Chemical Engineering",
  "Biotechnology",
  "Other",
];

const years = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduate"];

interface Problem {
  id: string;
  user_id: string;
  title: string;
  difficulty: string | null;
  is_checked: boolean;
  link: string | null;
  notes: string | null;
  solved_at: string | null;
  created_at: string;
}

interface Routine {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  days: string[] | null;
  time: string | null;
  is_active: boolean;
  created_at: string;
}

interface Task {
  id: string;
  user_id: string;
  title: string;
  completed: boolean;
  week_day: string | null;
  created_at: string;
}

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function Dashboard() {
  const { user, userProfile, loading: authLoading, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { profile: studentProfile } = useStudentProfile();



  // Profile state
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Problems state
  const [problems, setProblems] = useState<Problem[]>([]);
  const [newProblemTitle, setNewProblemTitle] = useState("");
  const [newProblemDifficulty, setNewProblemDifficulty] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  // Routines state
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [newRoutineTitle, setNewRoutineTitle] = useState("");
  const [newRoutineDesc, setNewRoutineDesc] = useState("");

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDay, setNewTaskDay] = useState("Monday");

  const [loading, setLoading] = useState(true);

  // AI data
  const [interviewSessions, setInterviewSessions] = useState<any[]>([]);
  const [resumeReviews, setResumeReviews] = useState<any[]>([]);

  // Stats
  const [problemsSolvedCount, setProblemsSolvedCount] = useState(0);
  const [tasksCompletedCount, setTasksCompletedCount] = useState(0);
  const [tasksTotalCount, setTasksTotalCount] = useState(0);
  const [routinesCount, setRoutinesCount] = useState(0);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name || "");
      setCollege(userProfile.college_name || "");
      setBranch(userProfile.branch || "");
      setYear(userProfile.year || "");
    }
  }, [userProfile]);

  const fetchAllData = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    try {
      // Fetch problems
      const { data: problemsData } = await supabase
        .from("problems")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      setProblems((problemsData || []) as Problem[]);

      // Fetch routines
      const { data: routinesData } = await supabase
        .from("routines")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      setRoutines((routinesData || []) as Routine[]);

      // Fetch tasks
      const { data: tasksData } = await supabase
        .from("tasks")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      setTasks((tasksData || []) as Task[]);

      // Stats — count solves from every practice surface (own list, DSA sheets, company sheets)
      const [sheetProgress, companyProgress] = await Promise.all([
        supabase.from("problem_progress").select("id").eq("firebase_uid", user.id),
        supabase
          .from("user_problem_progress")
          .select("id")
          .eq("user_id", user.id)
          .eq("solved", true),
      ]);
      const solved =
        (problemsData || []).filter((p: any) => p.is_checked).length +
        (sheetProgress.data?.length ?? 0) +
        (companyProgress.data?.length ?? 0);
      setProblemsSolvedCount(solved);
      setTasksCompletedCount((tasksData || []).filter((t: any) => t.completed).length);
      setTasksTotalCount((tasksData || []).length);
      setRoutinesCount((routinesData || []).length);

      // Fetch AI interview sessions (last 3)
      const { data: sessionsData } = await supabase
        .from("ai_interview_sessions")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(3);
      setInterviewSessions(sessionsData || []);

      // Fetch resume reviews (last 3)
      const { data: reviewsData } = await supabase
        .from("resume_reviews")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(3);
      setResumeReviews(reviewsData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) fetchAllData();
  }, [user, fetchAllData]);

  // ========== PROFILE ==========
  const saveProfile = async () => {
    if (!user) return;
    const invalid = firstError(
      checkText(name, "Name", FIELD_LIMITS.name),
      checkText(college, "College name", FIELD_LIMITS.collegeName),
    );
    if (invalid) {
      toast({ title: "Check your details", description: invalid, variant: "destructive" });
      return;
    }
    setSavingProfile(true);
    try {
      const currentStudy = [branch, year].filter(Boolean).join(" - ") || null;
      const { error } = await supabase
        .from("profiles")
        .upsert({
          user_id: user.id,
          firebase_uid: user.id,
          name: name.trim() || null,
          email: user.email,
          college_name: college.trim() || null,
          branch: branch || null,
          year: year || null,
          current_study: currentStudy,
        }, { onConflict: "user_id" });

      if (error) throw error;
      toast({ title: "Profile saved!", description: "Your profile has been updated successfully." });
      await refreshProfile();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to save profile. Please try again.", variant: "destructive" });
    } finally {
      setSavingProfile(false);
    }
  };

  // ========== PROBLEMS ==========
  const addProblem = async () => {
    if (!user) return;
    const invalid = checkText(newProblemTitle, "Problem title", FIELD_LIMITS.problemTitle, { required: true });
    if (invalid) {
      toast({ title: "Check your input", description: invalid, variant: "destructive" });
      return;
    }
    try {
      const { error } = await supabase.from("problems").insert({
        user_id: user.id,
        title: newProblemTitle.trim(),
        difficulty: newProblemDifficulty || null,
      });
      if (error) throw error;
      setNewProblemTitle("");
      setNewProblemDifficulty("");
      toast({ title: "Problem added!" });
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to add problem. Please try again.", variant: "destructive" });
    }
  };

  const toggleProblem = async (problemId: string, currentChecked: boolean) => {
    try {
      const { error } = await supabase
        .from("problems")
        .update({ 
          is_checked: !currentChecked,
          solved_at: !currentChecked ? new Date().toISOString() : null,
        })
        .eq("id", problemId);
      if (error) throw error;
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to update problem. Please try again.", variant: "destructive" });
    }
  };

  const deleteProblem = async (problemId: string) => {
    try {
      const { error } = await supabase.from("problems").delete().eq("id", problemId);
      if (error) throw error;
      toast({ title: "Problem deleted" });
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to delete problem. Please try again.", variant: "destructive" });
    }
  };

  // ========== ROUTINES ==========
  const addRoutine = async () => {
    if (!user) return;
    const invalid = firstError(
      checkText(newRoutineTitle, "Routine title", FIELD_LIMITS.routineTitle, { required: true }),
      checkText(newRoutineDesc, "Routine description", FIELD_LIMITS.routineDescription),
    );
    if (invalid) {
      toast({ title: "Check your input", description: invalid, variant: "destructive" });
      return;
    }
    try {
      const { error } = await supabase.from("routines").insert({
        user_id: user.id,
        title: newRoutineTitle.trim(),
        description: newRoutineDesc.trim() || null,
      });
      if (error) throw error;
      setNewRoutineTitle("");
      setNewRoutineDesc("");
      toast({ title: "Routine created!" });
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to create routine. Please try again.", variant: "destructive" });
    }
  };

  const toggleRoutineActive = async (routineId: string, currentActive: boolean) => {
    try {
      const { error } = await supabase
        .from("routines")
        .update({ is_active: !currentActive })
        .eq("id", routineId);
      if (error) throw error;
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to update routine. Please try again.", variant: "destructive" });
    }
  };

  const deleteRoutine = async (routineId: string) => {
    try {
      const { error } = await supabase.from("routines").delete().eq("id", routineId);
      if (error) throw error;
      toast({ title: "Routine deleted" });
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to delete routine. Please try again.", variant: "destructive" });
    }
  };

  // ========== TASKS ==========
  const addTask = async () => {
    if (!user) return;
    const invalid = checkText(newTaskTitle, "Task title", FIELD_LIMITS.taskTitle, { required: true });
    if (invalid) {
      toast({ title: "Check your input", description: invalid, variant: "destructive" });
      return;
    }
    try {
      const { error } = await supabase.from("tasks").insert({
        user_id: user.id,
        title: newTaskTitle.trim(),
        week_day: newTaskDay,
      });
      if (error) throw error;
      setNewTaskTitle("");
      toast({ title: "Task added!" });
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to add task. Please try again.", variant: "destructive" });
    }
  };

  const toggleTask = async (taskId: string, currentCompleted: boolean) => {
    try {
      const { error } = await supabase
        .from("tasks")
        .update({ completed: !currentCompleted })
        .eq("id", taskId);
      if (error) throw error;
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to update task. Please try again.", variant: "destructive" });
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      const { error } = await supabase.from("tasks").delete().eq("id", taskId);
      if (error) throw error;
      toast({ title: "Task deleted" });
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to delete task. Please try again.", variant: "destructive" });
    }
  };

  const filteredProblems = difficultyFilter === "all"
    ? problems
    : problems.filter(p => p.difficulty === difficultyFilter);

  const tasksByDay = DAYS_OF_WEEK.reduce((acc, day) => {
    acc[day] = tasks.filter(t => t.week_day === day);
    return acc;
  }, {} as Record<string, Task[]>);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <PageHero
        eyebrow="Your Workspace"
        title="My"
        highlight="Dashboard"
        subtitle="Track your progress, manage routines and stay organized — all in one place."
        accent="primary"
        align="left"
      />

      <main className="pt-10 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Personalised overview (additive) */}
          <Link to="/dashboard/overview" className="block mb-6">
            <Card className="border-primary/30 bg-gradient-to-r from-primary/10 to-transparent hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/15">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">Placement Overview</h3>
                      <p className="text-sm text-muted-foreground">
                        {studentProfile?.target_role
                          ? `Personalised for ${studentProfile.target_role}${studentProfile.graduation_year ? ` · ${studentProfile.graduation_year}` : ""} · goal ${studentProfile.weekly_goal_problems}/week`
                          : "Set your goals to get a personalised progress view"}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Open Overview <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Stats Overview */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[1,2,3,4].map(i => (
                <Card key={i} className="border-border bg-card">
                  <CardContent className="pt-6">
                    <Skeleton className="h-12 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-border bg-card">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Trophy className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{problemsSolvedCount}</p>
                      <p className="text-xs text-muted-foreground">Problems Solved</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border bg-card">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-green-500/10">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{tasksCompletedCount}/{tasksTotalCount}</p>
                      <p className="text-xs text-muted-foreground">Tasks Done</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border bg-card">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Calendar className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{routinesCount}</p>
                      <p className="text-xs text-muted-foreground">Routines</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Link to="/weekly-planner">
                <Card className="border-border bg-card hover:border-primary/50 transition-colors cursor-pointer h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-purple-500/10">
                        <CalendarDays className="w-5 h-5 text-purple-500" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground">Weekly</p>
                        <p className="text-xs text-muted-foreground">Planner →</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          )}

          {/* Daily Challenge Widget */}
          <Card className="border-border bg-card mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-orange-500/10">
                    <Flame className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground flex items-center gap-2">
                      Today's Challenge
                      <Badge variant="outline" className="text-xs">FREE</Badge>
                    </h3>
                    <p className="text-sm text-muted-foreground">Solve one problem daily to build consistency</p>
                  </div>
                </div>
                <Link to="/dsa-practice">
                  <Button size="sm">
                    Solve Now <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* AI Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Interview Reports */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bot className="w-4 h-4 text-primary" /> My Interview Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                {interviewSessions.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">No interview reports yet.</p>
                ) : (
                  <div className="space-y-3">
                    {interviewSessions.map((s) => (
                      <Link key={s.id} to={`/mock-interviews/report/${s.id}`} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary transition-colors">
                        <div>
                          <p className="text-sm font-medium text-foreground capitalize">{s.interview_type?.replace("_", " ") || "DSA"}</p>
                          <p className="text-xs text-muted-foreground">{new Date(s.created_at).toLocaleDateString("en-IN")}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {s.overall_score && <Badge variant="outline">{s.overall_score}/100</Badge>}
                          <Badge variant={s.status === "completed" ? "default" : "secondary"} className="text-xs">{s.status}</Badge>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Resume Reviews */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileSearch className="w-4 h-4 text-primary" /> My Resume Reviews
                </CardTitle>
              </CardHeader>
              <CardContent>
                {resumeReviews.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">No resume reviews yet.</p>
                ) : (
                  <div className="space-y-3">
                    {resumeReviews.map((r) => (
                      <Link key={r.id} to={`/resume-review/results/${r.id}`} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary transition-colors">
                        <div>
                          <p className="text-sm font-medium text-foreground capitalize">{r.tier?.replace("_", " ")}</p>
                          <p className="text-xs text-muted-foreground">{r.target_role} · {new Date(r.created_at).toLocaleDateString("en-IN")}</p>
                        </div>
                        <Badge variant={r.status === "completed" ? "default" : "secondary"} className="text-xs capitalize">{r.status}</Badge>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Section */}
            <Card className="border-border bg-card lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <User className="w-5 h-5 text-primary" />
                  My Profile
                </CardTitle>
                <CardDescription>Update your personal information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {loading ? (
                  <div className="space-y-3">
                    {[1,2,3,4].map(i => <Skeleton key={i} className="h-10 w-full" />)}
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Name</label>
                      <Input placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} className="bg-background border-border" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">
                        <GraduationCap className="w-4 h-4 inline mr-1" />
                        College Name
                      </label>
                      <Input placeholder="Your college/university" value={college} onChange={(e) => setCollege(e.target.value)} className="bg-background border-border" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">
                        <BookOpen className="w-4 h-4 inline mr-1" />
                        Branch
                      </label>
                      <Select value={branch} onValueChange={setBranch}>
                        <SelectTrigger className="bg-background border-border">
                          <SelectValue placeholder="Select branch" />
                        </SelectTrigger>
                        <SelectContent>
                          {branches.map((b) => (
                            <SelectItem key={b} value={b}>{b}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        Year
                      </label>
                      <Select value={year} onValueChange={setYear}>
                        <SelectTrigger className="bg-background border-border">
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          {years.map((y) => (
                            <SelectItem key={y} value={y}>{y}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={saveProfile} disabled={savingProfile} className="w-full">
                      {savingProfile ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                      Save Profile
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Routines Section */}
            <Card className="border-border bg-card lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Calendar className="w-5 h-5 text-primary" />
                  My Routines
                </CardTitle>
                <CardDescription>Create and manage your daily routines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input placeholder="Routine title..." value={newRoutineTitle} onChange={(e) => setNewRoutineTitle(e.target.value)} className="bg-background border-border" />
                  <Input placeholder="Description (optional)" value={newRoutineDesc} onChange={(e) => setNewRoutineDesc(e.target.value)} className="bg-background border-border sm:w-48" />
                  <Button onClick={addRoutine} size="icon" className="shrink-0">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {loading ? (
                  <div className="space-y-3">
                    {[1,2].map(i => <Skeleton key={i} className="h-16 w-full" />)}
                  </div>
                ) : routines.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No routines yet. Create one to get started!</p>
                ) : (
                  <div className="space-y-3">
                    {routines.map((routine) => (
                      <div key={routine.id} className={`border rounded-lg p-4 ${routine.is_active ? "border-border" : "border-border/50 opacity-60"}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="font-medium text-foreground">{routine.title}</h3>
                            {routine.description && <p className="text-sm text-muted-foreground">{routine.description}</p>}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toggleRoutineActive(routine.id, routine.is_active)}
                              className={routine.is_active ? "text-green-500 border-green-500/30" : "text-muted-foreground"}
                            >
                              {routine.is_active ? "Active" : "Inactive"}
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteRoutine(routine.id)} className="text-red-400 hover:text-red-500">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Problems Section */}
          <Card className="border-border bg-card mt-6">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Trophy className="w-5 h-5 text-primary" />
                    Problems
                  </CardTitle>
                  <CardDescription>Track your DSA practice progress</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                    <SelectTrigger className="w-28 bg-background border-border h-8 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="Easy">Easy</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-2 mb-6">
                <Input
                  placeholder="Problem title (e.g., Two Sum)"
                  value={newProblemTitle}
                  onChange={(e) => setNewProblemTitle(e.target.value)}
                  className="bg-background border-border"
                  onKeyDown={(e) => e.key === "Enter" && addProblem()}
                />
                <Select value={newProblemDifficulty} onValueChange={setNewProblemDifficulty}>
                  <SelectTrigger className="bg-background border-border sm:w-32">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Easy">Easy</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={addProblem}>
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>

              {loading ? (
                <div className="space-y-2">
                  {[1,2,3].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
              ) : filteredProblems.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  {problems.length === 0 ? "No problems yet. Start adding!" : "No problems match this filter."}
                </p>
              ) : (
                <div className="space-y-2">
                  {filteredProblems.map((problem) => (
                    <div key={problem.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 group">
                      <Checkbox
                        checked={problem.is_checked}
                        onCheckedChange={() => toggleProblem(problem.id, problem.is_checked)}
                      />
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium truncate ${problem.is_checked ? "line-through text-muted-foreground" : "text-foreground"}`}>
                          {problem.title}
                        </p>
                      </div>
                      {problem.difficulty && (
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          problem.difficulty === "Easy" ? "bg-green-500/10 text-green-500" :
                          problem.difficulty === "Medium" ? "bg-yellow-500/10 text-yellow-500" :
                          "bg-red-500/10 text-red-500"
                        }`}>
                          {problem.difficulty}
                        </span>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteProblem(problem.id)}
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 text-red-400"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tasks / Weekly Planner Section */}
          <Card className="border-border bg-card mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <CalendarDays className="w-5 h-5 text-primary" />
                Tasks / Weekly Planner
              </CardTitle>
              <CardDescription>Add tasks grouped by day of the week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-2 mb-6">
                <Input
                  placeholder="Task title..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="bg-background border-border"
                  onKeyDown={(e) => e.key === "Enter" && addTask()}
                />
                <Select value={newTaskDay} onValueChange={setNewTaskDay}>
                  <SelectTrigger className="bg-background border-border sm:w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DAYS_OF_WEEK.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={addTask}>
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>

              {loading ? (
                <div className="space-y-3">
                  {[1,2].map(i => <Skeleton key={i} className="h-20 w-full" />)}
                </div>
              ) : tasks.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No tasks yet. Start planning your week!</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {DAYS_OF_WEEK.map((day) => {
                    const dayTasks = tasksByDay[day] || [];
                    if (dayTasks.length === 0) return null;
                    return (
                      <div key={day} className="border border-border rounded-lg p-3">
                        <h4 className="font-semibold text-sm text-foreground mb-2">{day}</h4>
                        <div className="space-y-2">
                          {dayTasks.map((task) => (
                            <div key={task.id} className="flex items-center gap-2 group">
                              <Checkbox
                                checked={task.completed}
                                onCheckedChange={() => toggleTask(task.id, task.completed)}
                              />
                              <span className={`flex-1 text-sm ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                                {task.title}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => deleteTask(task.id)}
                                className="h-5 w-5 opacity-0 group-hover:opacity-100 text-red-400"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
