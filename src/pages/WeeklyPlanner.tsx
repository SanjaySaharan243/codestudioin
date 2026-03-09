import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { 
  Plus, 
  Trash2, 
  ChevronLeft,
  ChevronRight,
  Loader2,
  Calendar,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

interface WeeklyTask {
  id: string;
  firebase_uid: string;
  title: string;
  day_of_week: number;
  week_start_date: string;
  is_completed: boolean;
  completed_at: string | null;
  sort_order: number;
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Get the start of the week (Sunday)
const getWeekStart = (date: Date): Date => {
  const d = new Date(date);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
};

const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

const formatDisplayDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function WeeklyPlanner() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(getWeekStart(new Date()));
  const [tasks, setTasks] = useState<WeeklyTask[]>([]);
  const [newTaskInputs, setNewTaskInputs] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user, currentWeekStart]);

  const fetchTasks = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from("weekly_tasks")
        .select("*")
        .eq("firebase_uid", user.id)
        .eq("week_start_date", formatDate(currentWeekStart))
        .order("sort_order", { ascending: true });

      if (error) throw error;
      setTasks((data || []) as WeeklyTask[]);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (dayOfWeek: number) => {
    if (!user || !newTaskInputs[dayOfWeek]?.trim()) return;

    try {
      const dayTasks = tasks.filter(t => t.day_of_week === dayOfWeek);
      
      const { error } = await supabase
        .from("weekly_tasks")
        .insert({
          firebase_uid: user.id,
          title: newTaskInputs[dayOfWeek].trim(),
          day_of_week: dayOfWeek,
          week_start_date: formatDate(currentWeekStart),
          sort_order: dayTasks.length,
        });

      if (error) throw error;

      setNewTaskInputs(prev => ({ ...prev, [dayOfWeek]: "" }));
      fetchTasks();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to add task. Please try again.",
        variant: "destructive",
      });
    }
  };

  const toggleTask = async (taskId: string, isCompleted: boolean) => {
    try {
      const { error } = await supabase
        .from("weekly_tasks")
        .update({
          is_completed: !isCompleted,
          completed_at: !isCompleted ? new Date().toISOString() : null,
        })
        .eq("id", taskId);

      if (error) throw error;
      fetchTasks();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update task. Please try again.",
        variant: "destructive",
      });
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      const { error } = await supabase
        .from("weekly_tasks")
        .delete()
        .eq("id", taskId);

      if (error) throw error;
      fetchTasks();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete task. Please try again.",
        variant: "destructive",
      });
    }
  };

  const goToPreviousWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeekStart(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeekStart(newDate);
  };

  const goToCurrentWeek = () => {
    setCurrentWeekStart(getWeekStart(new Date()));
  };

  const tasksByDay = useMemo(() => {
    const grouped: Record<number, WeeklyTask[]> = {};
    for (let i = 0; i < 7; i++) {
      grouped[i] = tasks.filter(t => t.day_of_week === i);
    }
    return grouped;
  }, [tasks]);

  const weekDates = useMemo(() => {
    return DAYS.map((_, i) => {
      const date = new Date(currentWeekStart);
      date.setDate(date.getDate() + i);
      return date;
    });
  }, [currentWeekStart]);

  const isCurrentWeek = useMemo(() => {
    const now = getWeekStart(new Date());
    return formatDate(now) === formatDate(currentWeekStart);
  }, [currentWeekStart]);

  const today = new Date().getDay();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.is_completed).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              <Calendar className="w-8 h-8 inline-block mr-2 text-primary" />
              Weekly Planner
            </h1>
            <p className="text-muted-foreground">
              Plan your week like Notion - add daily targets and track completion
            </p>
          </div>

          {/* Week Navigation */}
          <div className="flex items-center justify-between mb-6 bg-card border border-border rounded-xl p-4">
            <Button variant="outline" onClick={goToPreviousWeek} size="icon">
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">
                  {formatDisplayDate(weekDates[0])} - {formatDisplayDate(weekDates[6])}
                </p>
                <p className="text-sm text-muted-foreground">
                  {currentWeekStart.getFullYear()}
                </p>
              </div>
              
              {!isCurrentWeek && (
                <Button variant="secondary" size="sm" onClick={goToCurrentWeek}>
                  Today
                </Button>
              )}
            </div>

            <Button variant="outline" onClick={goToNextWeek} size="icon">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="mb-6 bg-card border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Weekly Progress</span>
              <span className="text-sm font-medium text-foreground">
                {completedTasks}/{totalTasks} tasks ({progressPercent}%)
              </span>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Week Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
              {DAYS.map((day, dayIndex) => {
                const dayTasks = tasksByDay[dayIndex] || [];
                const isToday = isCurrentWeek && dayIndex === today;
                const dayCompleted = dayTasks.filter(t => t.is_completed).length;
                const dayTotal = dayTasks.length;

                return (
                  <div
                    key={day}
                    className={cn(
                      "rounded-xl border p-4 min-h-[250px] flex flex-col",
                      isToday 
                        ? "border-primary bg-primary/5" 
                        : "border-border bg-card"
                    )}
                  >
                    {/* Day Header */}
                    <div className="mb-3 pb-2 border-b border-border">
                      <div className="flex items-center justify-between">
                        <span className={cn(
                          "font-semibold text-sm",
                          isToday ? "text-primary" : "text-foreground"
                        )}>
                          <span className="hidden lg:inline">{day}</span>
                          <span className="lg:hidden">{SHORT_DAYS[dayIndex]}</span>
                        </span>
                        {isToday && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-primary text-primary-foreground">
                            Today
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDisplayDate(weekDates[dayIndex])}
                      </p>
                      {dayTotal > 0 && (
                        <p className="text-xs text-muted-foreground mt-1">
                          <CheckCircle2 className="w-3 h-3 inline mr-1" />
                          {dayCompleted}/{dayTotal}
                        </p>
                      )}
                    </div>

                    {/* Tasks */}
                    <div className="flex-1 space-y-2 overflow-y-auto max-h-40">
                      {dayTasks.map((task) => (
                        <div key={task.id} className="flex items-start gap-2 group">
                          <Checkbox
                            checked={task.is_completed}
                            onCheckedChange={() => toggleTask(task.id, task.is_completed)}
                            className="mt-0.5"
                          />
                          <span className={cn(
                            "flex-1 text-sm break-words",
                            task.is_completed 
                              ? "line-through text-muted-foreground" 
                              : "text-foreground"
                          )}>
                            {task.title}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteTask(task.id)}
                            className="h-5 w-5 opacity-0 group-hover:opacity-100 text-red-400 shrink-0"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      ))}
                    </div>

                    {/* Add Task Input */}
                    <div className="mt-3 pt-2 border-t border-border">
                      <div className="flex gap-1">
                        <Input
                          placeholder="Add task..."
                          value={newTaskInputs[dayIndex] || ""}
                          onChange={(e) => setNewTaskInputs(prev => ({ 
                            ...prev, 
                            [dayIndex]: e.target.value 
                          }))}
                          className="h-8 text-xs bg-background border-border"
                          onKeyDown={(e) => e.key === "Enter" && addTask(dayIndex)}
                        />
                        <Button 
                          size="icon" 
                          onClick={() => addTask(dayIndex)} 
                          className="h-8 w-8 shrink-0"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
