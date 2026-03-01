import { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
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
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getUserProfile,
  updateUserProfile,
  getRoutines,
  createRoutine,
  deleteRoutine,
  addRoutineTask,
  toggleRoutineTask,
  deleteRoutineTask,
  getRecentProgress,
  addProgress,
  RoutineWithTasks,
  ProblemProgress,
  UserProfile,
} from "@/lib/supabaseService";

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

export default function Dashboard() {
  const { user, loading: authLoading, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [routines, setRoutines] = useState<RoutineWithTasks[]>([]);
  const [newRoutineTitle, setNewRoutineTitle] = useState("");
  const [newTaskInputs, setNewTaskInputs] = useState<Record<string, string>>({});
  const [recentProblems, setRecentProblems] = useState<ProblemProgress[]>([]);
  const [newProblemName, setNewProblemName] = useState("");
  const [newProblemTopic, setNewProblemTopic] = useState("");
  const [newProblemDifficulty, setNewProblemDifficulty] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  const fetchAllData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const profileData = await getUserProfile(user.uid);
      if (profileData) {
        setProfile(profileData);
        setName(profileData.name || "");
        setCollege(profileData.college_name || "");
        const study = profileData.current_study || "";
        const parts = study.split(" - ");
        setBranch(parts[0] || "");
        setYear(parts[1] || "");
      }
      const routinesData = await getRoutines(user.uid);
      setRoutines(routinesData);
      const problemsData = await getRecentProgress(user.uid, 10);
      setRecentProblems(problemsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) fetchAllData();
  }, [user, fetchAllData]);

  const saveProfile = async () => {
    if (!user) return;
    setSavingProfile(true);
    try {
      const currentStudy = [branch, year].filter(Boolean).join(" - ") || null;
      await updateUserProfile(user.uid, { name: name.trim() || null, college_name: college.trim() || null, current_study: currentStudy });
      toast({ title: "Profile saved!", description: "Your profile has been updated successfully." });
      await refreshProfile();
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Failed to save profile.", variant: "destructive" });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCreateRoutine = async () => {
    if (!user || !newRoutineTitle.trim()) return;
    try {
      await createRoutine(user.uid, newRoutineTitle.trim());
      setNewRoutineTitle("");
      fetchAllData();
      toast({ title: "Routine created!", description: "Your new routine template has been created." });
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Failed to create routine.", variant: "destructive" });
    }
  };

  const handleDeleteRoutine = async (routineId: string) => {
    try {
      await deleteRoutine(routineId);
      fetchAllData();
      toast({ title: "Routine deleted", description: "The routine has been removed." });
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Failed to delete routine.", variant: "destructive" });
    }
  };

  const handleAddTask = async (routine: RoutineWithTasks) => {
    const taskTitle = newTaskInputs[routine.id]?.trim();
    if (!user || !taskTitle) return;
    try {
      await addRoutineTask({ firebase_uid: user.uid, routine_id: routine.id, title: taskTitle, sort_order: routine.tasks.length });
      setNewTaskInputs((prev) => ({ ...prev, [routine.id]: "" }));
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Failed to add task.", variant: "destructive" });
    }
  };

  const handleToggleTask = async (taskId: string, isCompleted: boolean) => {
    try {
      await toggleRoutineTask(taskId, isCompleted);
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Failed to update task.", variant: "destructive" });
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteRoutineTask(taskId);
      fetchAllData();
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Failed to delete task.", variant: "destructive" });
    }
  };

  const handleAddProblem = async () => {
    if (!user || !newProblemName.trim()) return;
    try {
      await addProgress({ firebase_uid: user.uid, problem_name: newProblemName.trim(), problem_category: newProblemTopic.trim() || null, difficulty: newProblemDifficulty.trim() || null });
      setNewProblemName("");
      setNewProblemTopic("");
      setNewProblemDifficulty("");
      fetchAllData();
      toast({ title: "Problem added!", description: "Your solved problem has been recorded." });
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Failed to add problem.", variant: "destructive" });
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const completedTasksCount = routines.reduce((acc, r) => acc + (r.tasks || []).filter((t) => t.is_completed).length, 0);
  const totalTasksCount = routines.reduce((acc, r) => acc + (r.tasks || []).length, 0);
  const userName = name || user.displayName || "Student";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 pb-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Greeting */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-1">
              Good morning, <span className="gradient-text-neon">{userName}</span>
            </h1>
            <p className="text-muted-foreground">
              Track your progress, manage routines, and stay organized
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: Trophy, label: "Problems Solved", value: recentProblems.length, color: "text-primary", bg: "bg-primary/10" },
              { icon: CheckCircle2, label: "Tasks Done", value: `${completedTasksCount}/${totalTasksCount}`, color: "text-green-500", bg: "bg-green-500/10" },
              { icon: Calendar, label: "Routines", value: routines.length, color: "text-blue-500", bg: "bg-blue-500/10" },
            ].map((stat, i) => (
              <Card key={i} className="border-border bg-card shadow-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${stat.bg}`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Link to="/weekly-planner">
              <Card className="border-border bg-card hover:border-primary/30 transition-colors cursor-pointer h-full shadow-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-purple-500/10">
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

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Section */}
            <Card className="border-border bg-card lg:col-span-1 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground text-lg">
                  <User className="w-5 h-5 text-primary" />
                  My Profile
                </CardTitle>
                <CardDescription>Update your personal information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Name</label>
                  <Input placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} className="bg-background border-border" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">
                    <GraduationCap className="w-4 h-4 inline mr-1" />College Name
                  </label>
                  <Input placeholder="Your college/university" value={college} onChange={(e) => setCollege(e.target.value)} className="bg-background border-border" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">
                    <BookOpen className="w-4 h-4 inline mr-1" />Branch
                  </label>
                  <Select value={branch} onValueChange={setBranch}>
                    <SelectTrigger className="bg-background border-border"><SelectValue placeholder="Select branch" /></SelectTrigger>
                    <SelectContent>{branches.map((b) => (<SelectItem key={b} value={b}>{b}</SelectItem>))}</SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">
                    <Calendar className="w-4 h-4 inline mr-1" />Year
                  </label>
                  <Select value={year} onValueChange={setYear}>
                    <SelectTrigger className="bg-background border-border"><SelectValue placeholder="Select year" /></SelectTrigger>
                    <SelectContent>{years.map((y) => (<SelectItem key={y} value={y}>{y}</SelectItem>))}</SelectContent>
                  </Select>
                </div>
                <Button onClick={saveProfile} disabled={savingProfile} className="w-full">
                  {savingProfile ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                  Save Profile
                </Button>
              </CardContent>
            </Card>

            {/* Routines Section */}
            <Card className="border-border bg-card lg:col-span-2 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground text-lg">
                  <Calendar className="w-5 h-5 text-primary" />
                  My Routines
                </CardTitle>
                <CardDescription>Create and manage your daily routines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-2">
                  <Input placeholder="New routine name..." value={newRoutineTitle} onChange={(e) => setNewRoutineTitle(e.target.value)} className="bg-background border-border" onKeyDown={(e) => { if (e.key === "Enter") handleCreateRoutine(); }} />
                  <Button onClick={handleCreateRoutine} size="icon"><Plus className="w-4 h-4" /></Button>
                </div>

                {routines.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No routines yet. Create one to get started!</p>
                ) : (
                  <div className="space-y-4">
                    {routines.map((routine) => (
                      <div key={routine.id} className="border border-border rounded-xl p-4 bg-background">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-foreground">{routine.title}</h3>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteRoutine(routine.id)} className="text-destructive hover:text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="space-y-2 mb-3">
                          {(routine.tasks || []).map((task) => (
                            <div key={task.id} className="flex items-center gap-2 group">
                              <Checkbox checked={task.is_completed} onCheckedChange={() => handleToggleTask(task.id, task.is_completed)} />
                              <span className={`flex-1 text-sm ${task.is_completed ? "line-through text-muted-foreground" : "text-foreground"}`}>{task.title}</span>
                              <Button variant="ghost" size="icon" onClick={() => handleDeleteTask(task.id)} className="h-6 w-6 opacity-0 group-hover:opacity-100 text-destructive">
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <Input placeholder="Add task..." value={newTaskInputs[routine.id] || ""} onChange={(e) => setNewTaskInputs((prev) => ({ ...prev, [routine.id]: e.target.value }))} className="h-8 text-sm bg-card border-border" onKeyDown={(e) => e.key === "Enter" && handleAddTask(routine)} />
                          <Button size="sm" onClick={() => handleAddTask(routine)}><Plus className="w-3 h-3" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Problems */}
          <Card className="border-border bg-card mt-6 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground text-lg">
                <Trophy className="w-5 h-5 text-primary" />
                Recent Solved Problems
              </CardTitle>
              <CardDescription>Track your DSA practice progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-2 mb-6">
                <Input placeholder="Problem name (e.g., Two Sum)" value={newProblemName} onChange={(e) => setNewProblemName(e.target.value)} className="bg-background border-border" />
                <Input placeholder="Topic (optional)" value={newProblemTopic} onChange={(e) => setNewProblemTopic(e.target.value)} className="bg-background border-border sm:w-40" />
                <Select value={newProblemDifficulty} onValueChange={setNewProblemDifficulty}>
                  <SelectTrigger className="bg-background border-border sm:w-32"><SelectValue placeholder="Difficulty" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Easy">Easy</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleAddProblem}><Plus className="w-4 h-4 mr-1" />Add</Button>
              </div>

              {recentProblems.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No problems solved yet. Start practicing!</p>
              ) : (
                <div className="space-y-2">
                  {recentProblems.map((problem) => (
                    <div key={problem.id} className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm truncate">{problem.problem_name}</p>
                        <p className="text-xs text-muted-foreground">
                          {problem.problem_category && <span>{problem.problem_category} • </span>}
                          {problem.difficulty && (
                            <span className={problem.difficulty === "Easy" ? "text-green-500" : problem.difficulty === "Medium" ? "text-yellow-500" : "text-destructive"}>
                              {problem.difficulty}
                            </span>
                          )}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0">{new Date(problem.solved_at).toLocaleDateString()}</span>
                    </div>
                  ))}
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
