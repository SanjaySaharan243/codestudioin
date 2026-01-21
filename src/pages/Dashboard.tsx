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
  CalendarDays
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
  updateRoutineTasks,
  getRecentProgress,
  addProgress,
  Routine,
  RoutineTaskItem,
  ProblemProgress,
  UserProfile,
} from "@/lib/firestoreService";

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

  // Profile state
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Routines state
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [newRoutineTitle, setNewRoutineTitle] = useState("");
  const [newTaskInputs, setNewTaskInputs] = useState<Record<string, string>>({});

  // Progress state
  const [recentProblems, setRecentProblems] = useState<ProblemProgress[]>([]);

  // New problem state
  const [newProblemName, setNewProblemName] = useState("");
  const [newProblemTopic, setNewProblemTopic] = useState("");
  const [newProblemDifficulty, setNewProblemDifficulty] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const fetchAllData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    
    try {
      // Fetch profile from Firestore
      const profileData = await getUserProfile(user.uid);
      if (profileData) {
        setProfile(profileData);
        setName(profileData.name || "");
        setCollege(profileData.college || "");
        setBranch(profileData.branch || "");
        setYear(profileData.year || "");
      }

      // Fetch routines from Firestore
      const routinesData = await getRoutines(user.uid);
      setRoutines(routinesData);

      // Fetch recent problems from Firestore
      const problemsData = await getRecentProgress(user.uid, 10);
      setRecentProblems(problemsData);

    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchAllData();
    }
  }, [user, fetchAllData]);

  const saveProfile = async () => {
    if (!user) return;
    setSavingProfile(true);

    try {
      await updateUserProfile(user.uid, {
        name: name.trim() || null,
        college: college.trim() || null,
        branch: branch || null,
        year: year || null,
      });

      toast({
        title: "Profile saved!",
        description: "Your profile has been updated successfully.",
      });

      await refreshProfile();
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

  const handleCreateRoutine = async () => {
    if (!user || !newRoutineTitle.trim()) return;

    try {
      await createRoutine(user.uid, newRoutineTitle.trim());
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

  const handleDeleteRoutine = async (routineId: string) => {
    try {
      await deleteRoutine(routineId);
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

  const addTask = async (routine: Routine) => {
    const taskTitle = newTaskInputs[routine.id!]?.trim();
    if (!user || !taskTitle) return;

    try {
      const newTask: RoutineTaskItem = {
        id: crypto.randomUUID(),
        title: taskTitle,
        isCompleted: false,
        completedAt: null,
      };
      
      const updatedTasks = [...(routine.tasks || []), newTask];
      await updateRoutineTasks(routine.id!, updatedTasks);

      setNewTaskInputs(prev => ({ ...prev, [routine.id!]: "" }));
      fetchAllData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add task.",
        variant: "destructive",
      });
    }
  };

  const toggleTask = async (routine: Routine, taskId: string) => {
    try {
      const updatedTasks = (routine.tasks || []).map(task => {
        if (task.id === taskId) {
          return {
            ...task,
            isCompleted: !task.isCompleted,
            completedAt: !task.isCompleted ? new Date() : null,
          };
        }
        return task;
      });
      
      await updateRoutineTasks(routine.id!, updatedTasks as RoutineTaskItem[]);
      fetchAllData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update task.",
        variant: "destructive",
      });
    }
  };

  const deleteTask = async (routine: Routine, taskId: string) => {
    try {
      const updatedTasks = (routine.tasks || []).filter(task => task.id !== taskId);
      await updateRoutineTasks(routine.id!, updatedTasks);
      fetchAllData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete task.",
        variant: "destructive",
      });
    }
  };

  const handleAddProblem = async () => {
    if (!user || !newProblemName.trim()) return;

    try {
      await addProgress({
        uid: user.uid,
        problemName: newProblemName.trim(),
        topic: newProblemTopic.trim() || null,
        difficulty: newProblemDifficulty.trim() || null,
      });

      setNewProblemName("");
      setNewProblemTopic("");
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

  const completedTasksCount = routines.reduce((acc, routine) => {
    return acc + (routine.tasks || []).filter(t => t.isCompleted).length;
  }, 0);
  
  const totalTasksCount = routines.reduce((acc, routine) => {
    return acc + (routine.tasks || []).length;
  }, 0);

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

            {/* Weekly Planner Card */}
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
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    className="bg-background border-border"
                  />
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
                        <SelectItem key={b} value={b}>
                          {b}
                        </SelectItem>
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
                        <SelectItem key={y} value={y}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button 
                  onClick={saveProfile} 
                  disabled={savingProfile}
                  className="w-full"
                >
                  {savingProfile ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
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
                <CardDescription>Create and manage your daily routines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Create Routine */}
                <div className="flex gap-2">
                  <Input
                    placeholder="New routine name..."
                    value={newRoutineTitle}
                    onChange={(e) => setNewRoutineTitle(e.target.value)}
                    className="bg-background border-border"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCreateRoutine();
                    }}
                  />
                  <Button onClick={handleCreateRoutine} size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {/* Routines List */}
                {routines.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No routines yet. Create one to get started!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {routines.map((routine) => (
                      <div key={routine.id} className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-foreground">{routine.title}</h4>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => handleDeleteRoutine(routine.id!)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Tasks */}
                        <div className="space-y-2 mb-3">
                          {(routine.tasks || []).map((task) => (
                            <div key={task.id} className="flex items-center gap-2 group">
                              <Checkbox
                                checked={task.isCompleted}
                                onCheckedChange={() => toggleTask(routine, task.id)}
                              />
                              <span className={`flex-1 text-sm ${task.isCompleted ? "line-through text-muted-foreground" : "text-foreground"}`}>
                                {task.title}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 opacity-0 group-hover:opacity-100 text-destructive"
                                onClick={() => deleteTask(routine, task.id)}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>

                        {/* Add Task */}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add task..."
                            value={newTaskInputs[routine.id!] || ""}
                            onChange={(e) => setNewTaskInputs(prev => ({ ...prev, [routine.id!]: e.target.value }))}
                            className="bg-background border-border h-8 text-sm"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") addTask(routine);
                            }}
                          />
                          <Button 
                            onClick={() => addTask(routine)} 
                            size="icon" 
                            className="h-8 w-8"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Problems */}
            <Card className="border-border bg-card lg:col-span-3">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Trophy className="w-5 h-5 text-primary" />
                  Recent Problems Solved
                </CardTitle>
                <CardDescription>Track your problem-solving progress</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Add Problem */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
                  <Input
                    placeholder="Problem name *"
                    value={newProblemName}
                    onChange={(e) => setNewProblemName(e.target.value)}
                    className="bg-background border-border"
                  />
                  <Input
                    placeholder="Topic (e.g., Arrays)"
                    value={newProblemTopic}
                    onChange={(e) => setNewProblemTopic(e.target.value)}
                    className="bg-background border-border"
                  />
                  <Input
                    placeholder="Difficulty (Easy/Medium/Hard)"
                    value={newProblemDifficulty}
                    onChange={(e) => setNewProblemDifficulty(e.target.value)}
                    className="bg-background border-border"
                  />
                  <Button onClick={handleAddProblem}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Problem
                  </Button>
                </div>

                {/* Problems List */}
                {recentProblems.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Trophy className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No problems solved yet. Start solving and track your progress!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {recentProblems.map((problem) => (
                      <div key={problem.id} className="p-3 rounded-lg bg-secondary/50 border border-border">
                        <p className="font-medium text-foreground text-sm">{problem.problemName}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {problem.topic && (
                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                              {problem.topic}
                            </span>
                          )}
                          {problem.difficulty && (
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              problem.difficulty.toLowerCase() === "easy" 
                                ? "bg-green-500/10 text-green-500"
                                : problem.difficulty.toLowerCase() === "medium"
                                ? "bg-yellow-500/10 text-yellow-500"
                                : "bg-red-500/10 text-red-500"
                            }`}>
                              {problem.difficulty}
                            </span>
                          )}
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
