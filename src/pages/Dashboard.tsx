import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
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
  ShoppingBag, 
  Plus, 
  Trash2, 
  CheckCircle2,
  Save,
  Loader2,
  Calendar
} from "lucide-react";

interface Profile {
  id: string;
  user_id: string;
  name: string | null;
  college_name: string | null;
  current_study: string | null;
}

interface RoutineTemplate {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  created_at: string;
}

interface RoutineTask {
  id: string;
  routine_id: string;
  user_id: string;
  title: string;
  is_completed: boolean;
  sort_order: number;
}

interface ProblemProgress {
  id: string;
  problem_name: string;
  problem_category: string | null;
  difficulty: string | null;
  solved_at: string;
}

interface Purchase {
  id: string;
  plan_name: string;
  amount: string;
  purchased_at: string;
}

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Profile state
  const [profile, setProfile] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [currentStudy, setCurrentStudy] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Routines state
  const [routines, setRoutines] = useState<RoutineTemplate[]>([]);
  const [tasks, setTasks] = useState<Record<string, RoutineTask[]>>({});
  const [newRoutineTitle, setNewRoutineTitle] = useState("");
  const [newTaskInputs, setNewTaskInputs] = useState<Record<string, string>>({});

  // Progress state
  const [recentProblems, setRecentProblems] = useState<ProblemProgress[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  // New problem state
  const [newProblemName, setNewProblemName] = useState("");
  const [newProblemCategory, setNewProblemCategory] = useState("");
  const [newProblemDifficulty, setNewProblemDifficulty] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchAllData();
    }
  }, [user]);

  const fetchAllData = async () => {
    if (!user) return;
    setLoading(true);
    
    try {
      // Fetch profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.uid)
        .maybeSingle();

      if (profileData) {
        setProfile(profileData);
        setName(profileData.name || "");
        setCollegeName(profileData.college_name || "");
        setCurrentStudy(profileData.current_study || "");
      }

      // Fetch routines
      const { data: routinesData } = await supabase
        .from("routine_templates")
        .select("*")
        .eq("user_id", user.uid)
        .order("created_at", { ascending: false });

      if (routinesData) {
        setRoutines(routinesData);
        
        // Fetch tasks for each routine
        const tasksMap: Record<string, RoutineTask[]> = {};
        for (const routine of routinesData) {
          const { data: tasksData } = await supabase
            .from("routine_tasks")
            .select("*")
            .eq("routine_id", routine.id)
            .order("sort_order", { ascending: true });
          
          tasksMap[routine.id] = tasksData || [];
        }
        setTasks(tasksMap);
      }

      // Fetch recent problems
      const { data: problemsData } = await supabase
        .from("problem_progress")
        .select("*")
        .eq("user_id", user.uid)
        .order("solved_at", { ascending: false })
        .limit(10);

      if (problemsData) {
        setRecentProblems(problemsData);
      }

      // Fetch purchases
      const { data: purchasesData } = await supabase
        .from("purchases")
        .select("*")
        .eq("user_id", user.uid)
        .order("purchased_at", { ascending: false });

      if (purchasesData) {
        setPurchases(purchasesData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async () => {
    if (!user) return;
    setSavingProfile(true);

    try {
      if (profile) {
        // Update existing profile
        const { error } = await supabase
          .from("profiles")
          .update({
            name,
            college_name: collegeName,
            current_study: currentStudy,
          })
          .eq("id", profile.id);

        if (error) throw error;
      } else {
        // Create new profile
        const { error } = await supabase
          .from("profiles")
          .insert({
            user_id: user.uid,
            name,
            college_name: collegeName,
            current_study: currentStudy,
          });

        if (error) throw error;
      }

      toast({
        title: "Profile saved!",
        description: "Your profile has been updated successfully.",
      });

      fetchAllData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save profile.",
        variant: "destructive",
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const createRoutine = async () => {
    if (!user || !newRoutineTitle.trim()) return;

    try {
      const { error } = await supabase
        .from("routine_templates")
        .insert({
          user_id: user.uid,
          title: newRoutineTitle.trim(),
        });

      if (error) throw error;

      setNewRoutineTitle("");
      fetchAllData();
      
      toast({
        title: "Routine created!",
        description: "Your new routine template has been created.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create routine.",
        variant: "destructive",
      });
    }
  };

  const deleteRoutine = async (routineId: string) => {
    try {
      const { error } = await supabase
        .from("routine_templates")
        .delete()
        .eq("id", routineId);

      if (error) throw error;

      fetchAllData();
      
      toast({
        title: "Routine deleted",
        description: "The routine has been removed.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete routine.",
        variant: "destructive",
      });
    }
  };

  const addTask = async (routineId: string) => {
    if (!user || !newTaskInputs[routineId]?.trim()) return;

    try {
      const currentTasks = tasks[routineId] || [];
      const { error } = await supabase
        .from("routine_tasks")
        .insert({
          routine_id: routineId,
          user_id: user.uid,
          title: newTaskInputs[routineId].trim(),
          sort_order: currentTasks.length,
        });

      if (error) throw error;

      setNewTaskInputs(prev => ({ ...prev, [routineId]: "" }));
      fetchAllData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add task.",
        variant: "destructive",
      });
    }
  };

  const toggleTask = async (taskId: string, isCompleted: boolean) => {
    try {
      const { error } = await supabase
        .from("routine_tasks")
        .update({
          is_completed: !isCompleted,
          completed_at: !isCompleted ? new Date().toISOString() : null,
        })
        .eq("id", taskId);

      if (error) throw error;

      fetchAllData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update task.",
        variant: "destructive",
      });
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      const { error } = await supabase
        .from("routine_tasks")
        .delete()
        .eq("id", taskId);

      if (error) throw error;

      fetchAllData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete task.",
        variant: "destructive",
      });
    }
  };

  const addProblem = async () => {
    if (!user || !newProblemName.trim()) return;

    try {
      const { error } = await supabase
        .from("problem_progress")
        .insert({
          user_id: user.uid,
          problem_name: newProblemName.trim(),
          problem_category: newProblemCategory.trim() || null,
          difficulty: newProblemDifficulty.trim() || null,
        });

      if (error) throw error;

      setNewProblemName("");
      setNewProblemCategory("");
      setNewProblemDifficulty("");
      fetchAllData();

      toast({
        title: "Problem added!",
        description: "Your solved problem has been recorded.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add problem.",
        variant: "destructive",
      });
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const completedTasksCount = Object.values(tasks).flat().filter(t => t.is_completed).length;
  const totalTasksCount = Object.values(tasks).flat().length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              My Dashboard
            </h1>
            <p className="text-muted-foreground">
              Track your progress, manage routines, and stay organized
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Trophy className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{recentProblems.length}</p>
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
                    <p className="text-2xl font-bold text-foreground">{completedTasksCount}/{totalTasksCount}</p>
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
                    <p className="text-2xl font-bold text-foreground">{routines.length}</p>
                    <p className="text-xs text-muted-foreground">Routines</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-yellow-500/10">
                    <ShoppingBag className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{purchases.length}</p>
                    <p className="text-xs text-muted-foreground">Purchases</p>
                  </div>
                </div>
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
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Name</label>
                  <Input
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-background border-border"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">
                    <GraduationCap className="w-4 h-4 inline mr-1" />
                    College Name
                  </label>
                  <Input
                    placeholder="Your college/university"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    className="bg-background border-border"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">
                    <BookOpen className="w-4 h-4 inline mr-1" />
                    Current Study
                  </label>
                  <Input
                    placeholder="e.g., B.Tech CSE, 3rd Year"
                    value={currentStudy}
                    onChange={(e) => setCurrentStudy(e.target.value)}
                    className="bg-background border-border"
                  />
                </div>
                <Button 
                  onClick={saveProfile} 
                  disabled={savingProfile}
                  className="w-full"
                >
                  {savingProfile ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  Save Profile
                </Button>
              </CardContent>
            </Card>

            {/* Routines Section */}
            <Card className="border-border bg-card lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Calendar className="w-5 h-5 text-primary" />
                  My Routines
                </CardTitle>
                <CardDescription>Create and manage your daily routines like Notion templates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Add new routine */}
                <div className="flex gap-2">
                  <Input
                    placeholder="New routine name (e.g., Morning Study Routine)"
                    value={newRoutineTitle}
                    onChange={(e) => setNewRoutineTitle(e.target.value)}
                    className="bg-background border-border"
                    onKeyDown={(e) => e.key === "Enter" && createRoutine()}
                  />
                  <Button onClick={createRoutine} size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {/* Routines list */}
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {routines.length === 0 ? (
                    <p className="text-muted-foreground text-sm text-center py-8">
                      No routines yet. Create one to get started!
                    </p>
                  ) : (
                    routines.map((routine) => (
                      <div key={routine.id} className="p-4 rounded-lg bg-background border border-border">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-foreground">{routine.title}</h4>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteRoutine(routine.id)}
                            className="h-8 w-8 text-red-400 hover:text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Tasks */}
                        <div className="space-y-2">
                          {(tasks[routine.id] || []).map((task) => (
                            <div key={task.id} className="flex items-center gap-2 group">
                              <Checkbox
                                checked={task.is_completed}
                                onCheckedChange={() => toggleTask(task.id, task.is_completed)}
                              />
                              <span className={`flex-1 text-sm ${task.is_completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                                {task.title}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => deleteTask(task.id)}
                                className="h-6 w-6 opacity-0 group-hover:opacity-100 text-red-400"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}

                          {/* Add task input */}
                          <div className="flex gap-2 mt-2">
                            <Input
                              placeholder="Add a task..."
                              value={newTaskInputs[routine.id] || ""}
                              onChange={(e) => setNewTaskInputs(prev => ({ ...prev, [routine.id]: e.target.value }))}
                              className="h-8 text-sm bg-card border-border"
                              onKeyDown={(e) => e.key === "Enter" && addTask(routine.id)}
                            />
                            <Button size="sm" onClick={() => addTask(routine.id)} className="h-8">
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Problems */}
            <Card className="border-border bg-card lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Trophy className="w-5 h-5 text-primary" />
                  Recent Problems Solved
                </CardTitle>
                <CardDescription>Track your DSA practice progress</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Add problem form */}
                <div className="flex flex-wrap gap-2">
                  <Input
                    placeholder="Problem name"
                    value={newProblemName}
                    onChange={(e) => setNewProblemName(e.target.value)}
                    className="flex-1 min-w-[200px] bg-background border-border"
                  />
                  <Input
                    placeholder="Category (e.g., Arrays)"
                    value={newProblemCategory}
                    onChange={(e) => setNewProblemCategory(e.target.value)}
                    className="w-36 bg-background border-border"
                  />
                  <Input
                    placeholder="Difficulty"
                    value={newProblemDifficulty}
                    onChange={(e) => setNewProblemDifficulty(e.target.value)}
                    className="w-28 bg-background border-border"
                  />
                  <Button onClick={addProblem}>
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>

                {/* Problems list */}
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {recentProblems.length === 0 ? (
                    <p className="text-muted-foreground text-sm text-center py-4">
                      No problems recorded yet. Start adding your solved problems!
                    </p>
                  ) : (
                    recentProblems.map((problem) => (
                      <div key={problem.id} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <div>
                            <p className="font-medium text-foreground text-sm">{problem.problem_name}</p>
                            <p className="text-xs text-muted-foreground">
                              {problem.problem_category && `${problem.problem_category} • `}
                              {problem.difficulty && `${problem.difficulty} • `}
                              {new Date(problem.solved_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Purchases */}
            <Card className="border-border bg-card lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  Recent Purchases
                </CardTitle>
                <CardDescription>Your subscription history</CardDescription>
              </CardHeader>
              <CardContent>
                {purchases.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground text-sm mb-4">No purchases yet</p>
                    <Button variant="outline" asChild>
                      <a href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66" target="_blank" rel="noopener noreferrer">
                        Explore Premium Plans
                      </a>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {purchases.map((purchase) => (
                      <div key={purchase.id} className="p-3 rounded-lg bg-background border border-border">
                        <p className="font-medium text-foreground text-sm">{purchase.plan_name}</p>
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>{purchase.amount}</span>
                          <span>{new Date(purchase.purchased_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
