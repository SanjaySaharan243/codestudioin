// Supabase service helpers for all collections
// This replaces Firestore - all data goes to Lovable Cloud (Supabase)

import { supabase } from "@/integrations/supabase/client";

// ============ USER PROFILE ============
export interface UserProfile {
  id: string;
  firebase_uid: string;
  name: string | null;
  avatar_url: string | null;
  college_name: string | null;
  current_study: string | null;
  role: string;
  created_at: string;
  updated_at: string;
}

export async function getUserProfile(firebaseUid: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("firebase_uid", firebaseUid)
    .maybeSingle();
  
  if (error) {
    console.error("Error fetching user profile:", error);
    return null;
  }
  
  if (!data) return null;
  
  // Cast to include role field (added via migration)
  return {
    ...data,
    role: (data as any).role || "free",
  } as UserProfile;
}

export async function createUserProfile(data: {
  firebase_uid: string;
  name?: string | null;
  avatar_url?: string | null;
  college_name?: string | null;
  current_study?: string | null;
}): Promise<UserProfile | null> {
  const { data: profile, error } = await supabase
    .from("profiles")
    .insert({
      firebase_uid: data.firebase_uid,
      name: data.name || null,
      avatar_url: data.avatar_url || null,
      college_name: data.college_name || null,
      current_study: data.current_study || null,
    })
    .select()
    .single();
  
  if (error) {
    console.error("Error creating user profile:", error);
    return null;
  }
  
  return {
    ...profile,
    role: (profile as any).role || "free",
  } as UserProfile;
}

export async function updateUserProfile(firebaseUid: string, data: Partial<{
  name: string | null;
  avatar_url: string | null;
  college_name: string | null;
  current_study: string | null;
  role: string;
}>): Promise<boolean> {
  // Filter out undefined values and empty strings
  const cleanData: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) {
      cleanData[key] = value === "" ? null : value;
    }
  }
  
  const { error } = await supabase
    .from("profiles")
    .update(cleanData)
    .eq("firebase_uid", firebaseUid);
  
  if (error) {
    console.error("Error updating user profile:", error);
    return false;
  }
  return true;
}

// ============ SUBSCRIPTIONS ============
export interface Subscription {
  id: string;
  firebase_uid: string;
  plan: string;
  amount: number;
  status: string;
  payment_id: string | null;
  created_at: string;
  updated_at: string;
}

export async function createSubscription(data: {
  firebase_uid: string;
  plan: string;
  amount: number;
  payment_id: string;
}): Promise<Subscription | null> {
  // Direct insert to subscriptions table
  const { data: subscription, error } = await supabase
    .from("subscriptions" as any)
    .insert({
      firebase_uid: data.firebase_uid,
      plan: data.plan,
      amount: data.amount,
      status: "active",
      payment_id: data.payment_id,
    })
    .select()
    .single();
  
  if (error) {
    console.error("Error creating subscription:", error);
    return null;
  }
  
  // Update user role to premium
  await updateUserProfile(data.firebase_uid, { role: "premium" });
  
  return subscription as unknown as Subscription;
}

export async function getUserSubscriptions(firebaseUid: string): Promise<Subscription[]> {
  const { data, error } = await supabase
    .from("subscriptions" as any)
    .select("*")
    .eq("firebase_uid", firebaseUid)
    .order("created_at", { ascending: false });
  
  if (error) {
    console.error("Error fetching subscriptions:", error);
    return [];
  }
  return (data || []) as unknown as Subscription[];
}

// ============ PROBLEM PROGRESS ============
export interface ProblemProgress {
  id: string;
  firebase_uid: string;
  problem_name: string;
  difficulty: string | null;
  problem_category: string | null;
  solved_at: string;
}

export async function getProgress(firebaseUid: string, category?: string): Promise<ProblemProgress[]> {
  let query = supabase
    .from("problem_progress")
    .select("*")
    .eq("firebase_uid", firebaseUid);
  
  if (category) {
    query = query.eq("problem_category", category);
  }
  
  const { data, error } = await query;
  
  if (error) {
    console.error("Error fetching progress:", error);
    return [];
  }
  return data || [];
}

export async function addProgress(data: {
  firebase_uid: string;
  problem_name: string;
  difficulty?: string | null;
  problem_category?: string | null;
}): Promise<ProblemProgress | null> {
  if (!data.problem_name || data.problem_name.trim() === "") {
    throw new Error("Problem name is required");
  }
  
  const { data: progress, error } = await supabase
    .from("problem_progress")
    .insert({
      firebase_uid: data.firebase_uid,
      problem_name: data.problem_name.trim(),
      difficulty: data.difficulty?.trim() || null,
      problem_category: data.problem_category?.trim() || null,
    })
    .select()
    .single();
  
  if (error) {
    console.error("Error adding progress:", error);
    return null;
  }
  return progress;
}

export async function removeProgress(firebaseUid: string, problemName: string): Promise<boolean> {
  const { error } = await supabase
    .from("problem_progress")
    .delete()
    .eq("firebase_uid", firebaseUid)
    .eq("problem_name", problemName);
  
  if (error) {
    console.error("Error removing progress:", error);
    return false;
  }
  return true;
}

export async function getRecentProgress(firebaseUid: string, count: number = 10): Promise<ProblemProgress[]> {
  const { data, error } = await supabase
    .from("problem_progress")
    .select("*")
    .eq("firebase_uid", firebaseUid)
    .order("solved_at", { ascending: false })
    .limit(count);
  
  if (error) {
    console.error("Error fetching recent progress:", error);
    return [];
  }
  return data || [];
}

export async function getTotalProblemsCount(firebaseUid: string): Promise<number> {
  const { count, error } = await supabase
    .from("problem_progress")
    .select("*", { count: "exact", head: true })
    .eq("firebase_uid", firebaseUid);
  
  if (error) {
    console.error("Error fetching problems count:", error);
    return 0;
  }
  return count || 0;
}

// ============ PROBLEM NOTES ============
export interface ProblemNote {
  id: string;
  firebase_uid: string;
  problem_name: string;
  problem_category: string | null;
  note: string;
  created_at: string;
  updated_at: string;
}

export async function getNotes(firebaseUid: string, category?: string): Promise<ProblemNote[]> {
  let query = supabase
    .from("problem_notes")
    .select("*")
    .eq("firebase_uid", firebaseUid);
  
  if (category) {
    query = query.eq("problem_category", category);
  }
  
  const { data, error } = await query;
  
  if (error) {
    console.error("Error fetching notes:", error);
    return [];
  }
  return data || [];
}

export async function saveNote(
  firebaseUid: string, 
  problemName: string, 
  category: string | null, 
  noteText: string
): Promise<boolean> {
  if (!noteText || noteText.trim() === "") {
    return await deleteNote(firebaseUid, problemName);
  }
  
  // Check if note exists
  const { data: existing } = await supabase
    .from("problem_notes")
    .select("id")
    .eq("firebase_uid", firebaseUid)
    .eq("problem_name", problemName)
    .maybeSingle();
  
  if (existing) {
    // Update existing note
    const { error } = await supabase
      .from("problem_notes")
      .update({ note: noteText.trim() })
      .eq("id", existing.id);
    
    if (error) {
      console.error("Error updating note:", error);
      return false;
    }
  } else {
    // Create new note
    const { error } = await supabase
      .from("problem_notes")
      .insert({
        firebase_uid: firebaseUid,
        problem_name: problemName,
        problem_category: category,
        note: noteText.trim(),
      });
    
    if (error) {
      console.error("Error creating note:", error);
      return false;
    }
  }
  
  return true;
}

export async function deleteNote(firebaseUid: string, problemName: string): Promise<boolean> {
  const { error } = await supabase
    .from("problem_notes")
    .delete()
    .eq("firebase_uid", firebaseUid)
    .eq("problem_name", problemName);
  
  if (error) {
    console.error("Error deleting note:", error);
    return false;
  }
  return true;
}

// ============ ROUTINES ============
export interface RoutineTemplate {
  id: string;
  firebase_uid: string;
  title: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface RoutineTask {
  id: string;
  firebase_uid: string;
  routine_id: string;
  title: string;
  is_completed: boolean;
  completed_at: string | null;
  sort_order: number;
  created_at: string;
}

export interface RoutineWithTasks extends RoutineTemplate {
  tasks: RoutineTask[];
}

export async function getRoutines(firebaseUid: string): Promise<RoutineWithTasks[]> {
  const { data: routines, error: routinesError } = await supabase
    .from("routine_templates")
    .select("*")
    .eq("firebase_uid", firebaseUid)
    .order("created_at", { ascending: false });
  
  if (routinesError) {
    console.error("Error fetching routines:", routinesError);
    return [];
  }
  
  if (!routines || routines.length === 0) return [];
  
  const { data: tasks, error: tasksError } = await supabase
    .from("routine_tasks")
    .select("*")
    .eq("firebase_uid", firebaseUid)
    .order("sort_order", { ascending: true });
  
  if (tasksError) {
    console.error("Error fetching routine tasks:", tasksError);
  }
  
  return routines.map(routine => ({
    ...routine,
    tasks: (tasks || []).filter(task => task.routine_id === routine.id),
  }));
}

export async function createRoutine(firebaseUid: string, title: string): Promise<RoutineTemplate | null> {
  if (!title || title.trim() === "") {
    throw new Error("Routine title is required");
  }
  
  const { data, error } = await supabase
    .from("routine_templates")
    .insert({
      firebase_uid: firebaseUid,
      title: title.trim(),
    })
    .select()
    .single();
  
  if (error) {
    console.error("Error creating routine:", error);
    return null;
  }
  return data;
}

export async function deleteRoutine(routineId: string): Promise<boolean> {
  // First delete all tasks for this routine
  await supabase
    .from("routine_tasks")
    .delete()
    .eq("routine_id", routineId);
  
  const { error } = await supabase
    .from("routine_templates")
    .delete()
    .eq("id", routineId);
  
  if (error) {
    console.error("Error deleting routine:", error);
    return false;
  }
  return true;
}

export async function addRoutineTask(data: {
  firebase_uid: string;
  routine_id: string;
  title: string;
  sort_order?: number;
}): Promise<RoutineTask | null> {
  if (!data.title || data.title.trim() === "") {
    throw new Error("Task title is required");
  }
  
  const { data: task, error } = await supabase
    .from("routine_tasks")
    .insert({
      firebase_uid: data.firebase_uid,
      routine_id: data.routine_id,
      title: data.title.trim(),
      is_completed: false,
      sort_order: data.sort_order || 0,
    })
    .select()
    .single();
  
  if (error) {
    console.error("Error adding routine task:", error);
    return null;
  }
  return task;
}

export async function toggleRoutineTask(taskId: string, isCompleted: boolean): Promise<boolean> {
  const { error } = await supabase
    .from("routine_tasks")
    .update({
      is_completed: !isCompleted,
      completed_at: !isCompleted ? new Date().toISOString() : null,
    })
    .eq("id", taskId);
  
  if (error) {
    console.error("Error toggling task:", error);
    return false;
  }
  return true;
}

export async function deleteRoutineTask(taskId: string): Promise<boolean> {
  const { error } = await supabase
    .from("routine_tasks")
    .delete()
    .eq("id", taskId);
  
  if (error) {
    console.error("Error deleting task:", error);
    return false;
  }
  return true;
}

// ============ WEEKLY TASKS ============
export interface WeeklyTask {
  id: string;
  firebase_uid: string;
  title: string;
  day_of_week: number;
  week_start_date: string;
  is_completed: boolean;
  completed_at: string | null;
  sort_order: number;
  created_at: string;
}

export async function getWeeklyTasks(firebaseUid: string, weekStartDate: string): Promise<WeeklyTask[]> {
  const { data, error } = await supabase
    .from("weekly_tasks")
    .select("*")
    .eq("firebase_uid", firebaseUid)
    .eq("week_start_date", weekStartDate)
    .order("sort_order", { ascending: true });
  
  if (error) {
    console.error("Error fetching weekly tasks:", error);
    return [];
  }
  return data || [];
}

export async function addWeeklyTask(data: {
  firebase_uid: string;
  title: string;
  day_of_week: number;
  week_start_date: string;
  sort_order?: number;
}): Promise<WeeklyTask | null> {
  if (!data.title || data.title.trim() === "") {
    throw new Error("Task title is required");
  }
  
  const { data: task, error } = await supabase
    .from("weekly_tasks")
    .insert({
      firebase_uid: data.firebase_uid,
      title: data.title.trim(),
      day_of_week: data.day_of_week,
      week_start_date: data.week_start_date,
      is_completed: false,
      sort_order: data.sort_order || 0,
    })
    .select()
    .single();
  
  if (error) {
    console.error("Error adding weekly task:", error);
    return null;
  }
  return task;
}

export async function toggleWeeklyTask(taskId: string, isCompleted: boolean): Promise<boolean> {
  const { error } = await supabase
    .from("weekly_tasks")
    .update({
      is_completed: !isCompleted,
      completed_at: !isCompleted ? new Date().toISOString() : null,
    })
    .eq("id", taskId);
  
  if (error) {
    console.error("Error toggling weekly task:", error);
    return false;
  }
  return true;
}

export async function deleteWeeklyTask(taskId: string): Promise<boolean> {
  const { error } = await supabase
    .from("weekly_tasks")
    .delete()
    .eq("id", taskId);
  
  if (error) {
    console.error("Error deleting weekly task:", error);
    return false;
  }
  return true;
}

// ============ INTERVIEW HISTORY ============
export interface InterviewSession {
  id: string;
  firebase_uid: string;
  role: string;
  resume_text: string | null;
  messages: { role: "user" | "assistant"; content: string }[];
  score: number | null;
  feedback: string | null;
  created_at: string;
  updated_at: string;
}

export async function getInterviewHistory(firebaseUid: string): Promise<InterviewSession[]> {
  const { data, error } = await supabase
    .from("interview_history")
    .select("*")
    .eq("firebase_uid", firebaseUid)
    .order("created_at", { ascending: false });
  
  if (error) {
    console.error("Error fetching interview history:", error);
    return [];
  }
  
  // Parse messages from JSON
  return (data || []).map(session => ({
    ...session,
    messages: Array.isArray(session.messages) 
      ? session.messages as { role: "user" | "assistant"; content: string }[]
      : [],
  }));
}

export async function saveInterviewSession(data: {
  firebase_uid: string;
  role: string;
  resume_text: string | null;
  messages: { role: "user" | "assistant"; content: string }[];
  score: number | null;
  feedback: string | null;
}): Promise<string | null> {
  const { data: session, error } = await supabase
    .from("interview_history")
    .insert({
      firebase_uid: data.firebase_uid,
      role: data.role,
      resume_text: data.resume_text,
      messages: data.messages,
      score: data.score,
      feedback: data.feedback,
    })
    .select("id")
    .single();
  
  if (error) {
    console.error("Error saving interview session:", error);
    return null;
  }
  return session?.id || null;
}

export async function updateInterviewSession(
  sessionId: string, 
  messages: { role: "user" | "assistant"; content: string }[]
): Promise<boolean> {
  const { error } = await supabase
    .from("interview_history")
    .update({ messages })
    .eq("id", sessionId);
  
  if (error) {
    console.error("Error updating interview session:", error);
    return false;
  }
  return true;
}

export async function deleteInterviewSession(sessionId: string): Promise<boolean> {
  const { error } = await supabase
    .from("interview_history")
    .delete()
    .eq("id", sessionId);
  
  if (error) {
    console.error("Error deleting interview session:", error);
    return false;
  }
  return true;
}
