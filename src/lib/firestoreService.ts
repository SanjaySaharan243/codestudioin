// Firestore service helpers for all collections
import {
  db,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  addDoc,
  serverTimestamp,
  Timestamp,
} from "./firebase";

// ============ USERS COLLECTION ============
export interface UserProfile {
  uid: string;
  email: string | null;
  name: string | null;
  avatar_url: string | null;
  college_name: string | null;
  current_study: string | null;
  role: "free" | "premium";
  created_at: Timestamp;
  updated_at: Timestamp;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? (docSnap.data() as UserProfile) : null;
}

export async function createUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
  const docRef = doc(db, "users", uid);
  await setDoc(docRef, {
    uid,
    email: data.email || null,
    name: data.name || null,
    avatar_url: data.avatar_url || null,
    college_name: data.college_name || null,
    current_study: data.current_study || null,
    role: "free",
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  });
}

export async function updateUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
  const docRef = doc(db, "users", uid);
  await updateDoc(docRef, {
    ...data,
    updated_at: serverTimestamp(),
  });
}

// ============ SUBSCRIPTIONS COLLECTION ============
export interface Subscription {
  id?: string;
  uid: string;
  plan: "monthly" | "yearly" | "lifetime";
  amount: number;
  status: "active" | "expired" | "cancelled";
  paymentId: string;
  orderId?: string;
  created_at: Timestamp;
}

export async function createSubscription(data: Omit<Subscription, "id" | "created_at">): Promise<string> {
  const colRef = collection(db, "subscriptions");
  const docRef = await addDoc(colRef, {
    ...data,
    created_at: serverTimestamp(),
  });
  
  // Update user role to premium
  await updateUserProfile(data.uid, { role: "premium" });
  
  return docRef.id;
}

export async function getUserSubscriptions(uid: string): Promise<Subscription[]> {
  const colRef = collection(db, "subscriptions");
  const q = query(colRef, where("uid", "==", uid), orderBy("created_at", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Subscription));
}

// ============ PROGRESS COLLECTION ============
export interface ProblemProgress {
  id?: string;
  uid: string;
  problem_name: string;
  problem_category: string | null;
  difficulty: string | null;
  solved_at: Timestamp;
}

export async function getProgress(uid: string, category?: string): Promise<ProblemProgress[]> {
  const colRef = collection(db, "progress");
  let q = query(colRef, where("uid", "==", uid));
  if (category) {
    q = query(colRef, where("uid", "==", uid), where("problem_category", "==", category));
  }
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ProblemProgress));
}

export async function addProgress(data: Omit<ProblemProgress, "id" | "solved_at">): Promise<string> {
  const colRef = collection(db, "progress");
  const docRef = await addDoc(colRef, {
    ...data,
    solved_at: serverTimestamp(),
  });
  return docRef.id;
}

export async function removeProgress(uid: string, problemName: string, category?: string): Promise<void> {
  const colRef = collection(db, "progress");
  let q = query(colRef, where("uid", "==", uid), where("problem_name", "==", problemName));
  if (category) {
    q = query(colRef, where("uid", "==", uid), where("problem_name", "==", problemName), where("problem_category", "==", category));
  }
  const snapshot = await getDocs(q);
  for (const docSnap of snapshot.docs) {
    await deleteDoc(doc(db, "progress", docSnap.id));
  }
}

// ============ NOTES COLLECTION ============
export interface ProblemNote {
  id?: string;
  uid: string;
  problem_name: string;
  problem_category: string | null;
  note: string;
  created_at: Timestamp;
  updated_at: Timestamp;
}

export async function getNotes(uid: string, category?: string): Promise<ProblemNote[]> {
  const colRef = collection(db, "notes");
  let q = query(colRef, where("uid", "==", uid));
  if (category) {
    q = query(colRef, where("uid", "==", uid), where("problem_category", "==", category));
  }
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ProblemNote));
}

export async function saveNote(uid: string, problemName: string, category: string | null, noteText: string): Promise<void> {
  const colRef = collection(db, "notes");
  const q = query(colRef, where("uid", "==", uid), where("problem_name", "==", problemName));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) {
    await addDoc(colRef, {
      uid,
      problem_name: problemName,
      problem_category: category,
      note: noteText,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    });
  } else {
    await updateDoc(doc(db, "notes", snapshot.docs[0].id), {
      note: noteText,
      updated_at: serverTimestamp(),
    });
  }
}

export async function deleteNote(uid: string, problemName: string): Promise<void> {
  const colRef = collection(db, "notes");
  const q = query(colRef, where("uid", "==", uid), where("problem_name", "==", problemName));
  const snapshot = await getDocs(q);
  for (const docSnap of snapshot.docs) {
    await deleteDoc(doc(db, "notes", docSnap.id));
  }
}

// ============ ROUTINES COLLECTION ============
export interface RoutineTemplate {
  id?: string;
  uid: string;
  title: string;
  description: string | null;
  created_at: Timestamp;
  updated_at: Timestamp;
}

export interface RoutineTask {
  id?: string;
  uid: string;
  routine_id: string;
  title: string;
  is_completed: boolean;
  completed_at: Timestamp | null;
  sort_order: number;
  created_at: Timestamp;
}

export async function getRoutines(uid: string): Promise<RoutineTemplate[]> {
  const colRef = collection(db, "routines");
  const q = query(colRef, where("uid", "==", uid), orderBy("created_at", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RoutineTemplate));
}

export async function createRoutine(uid: string, title: string): Promise<string> {
  const colRef = collection(db, "routines");
  const docRef = await addDoc(colRef, {
    uid,
    title,
    description: null,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  });
  return docRef.id;
}

export async function deleteRoutine(routineId: string): Promise<void> {
  // First delete all tasks
  const tasksRef = collection(db, "routine_tasks");
  const q = query(tasksRef, where("routine_id", "==", routineId));
  const snapshot = await getDocs(q);
  for (const docSnap of snapshot.docs) {
    await deleteDoc(doc(db, "routine_tasks", docSnap.id));
  }
  // Then delete the routine
  await deleteDoc(doc(db, "routines", routineId));
}

export async function getRoutineTasks(routineId: string): Promise<RoutineTask[]> {
  const colRef = collection(db, "routine_tasks");
  const q = query(colRef, where("routine_id", "==", routineId), orderBy("sort_order", "asc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RoutineTask));
}

export async function addRoutineTask(uid: string, routineId: string, title: string, sortOrder: number): Promise<string> {
  const colRef = collection(db, "routine_tasks");
  const docRef = await addDoc(colRef, {
    uid,
    routine_id: routineId,
    title,
    is_completed: false,
    completed_at: null,
    sort_order: sortOrder,
    created_at: serverTimestamp(),
  });
  return docRef.id;
}

export async function toggleRoutineTask(taskId: string, isCompleted: boolean): Promise<void> {
  await updateDoc(doc(db, "routine_tasks", taskId), {
    is_completed: !isCompleted,
    completed_at: !isCompleted ? serverTimestamp() : null,
  });
}

export async function deleteRoutineTask(taskId: string): Promise<void> {
  await deleteDoc(doc(db, "routine_tasks", taskId));
}

// ============ WEEKLY TASKS COLLECTION ============
export interface WeeklyTask {
  id?: string;
  uid: string;
  title: string;
  day_of_week: number;
  week_start_date: string;
  is_completed: boolean;
  completed_at: Timestamp | null;
  sort_order: number;
  created_at: Timestamp;
}

export async function getWeeklyTasks(uid: string, weekStartDate: string): Promise<WeeklyTask[]> {
  const colRef = collection(db, "weekly_tasks");
  const q = query(
    colRef,
    where("uid", "==", uid),
    where("week_start_date", "==", weekStartDate),
    orderBy("sort_order", "asc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WeeklyTask));
}

export async function addWeeklyTask(data: Omit<WeeklyTask, "id" | "created_at">): Promise<string> {
  const colRef = collection(db, "weekly_tasks");
  const docRef = await addDoc(colRef, {
    ...data,
    created_at: serverTimestamp(),
  });
  return docRef.id;
}

export async function toggleWeeklyTask(taskId: string, isCompleted: boolean): Promise<void> {
  await updateDoc(doc(db, "weekly_tasks", taskId), {
    is_completed: !isCompleted,
    completed_at: !isCompleted ? serverTimestamp() : null,
  });
}

export async function deleteWeeklyTask(taskId: string): Promise<void> {
  await deleteDoc(doc(db, "weekly_tasks", taskId));
}

// ============ INTERVIEW HISTORY COLLECTION ============
export interface InterviewSession {
  id?: string;
  uid: string;
  role: string;
  resume_text: string | null;
  messages: { role: "user" | "assistant"; content: string }[];
  score: number | null;
  feedback: string | null;
  created_at: Timestamp;
  updated_at: Timestamp;
}

export async function getInterviewHistory(uid: string): Promise<InterviewSession[]> {
  const colRef = collection(db, "interviews");
  const q = query(colRef, where("uid", "==", uid), orderBy("created_at", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InterviewSession));
}

export async function saveInterviewSession(data: Omit<InterviewSession, "id" | "created_at" | "updated_at">): Promise<string> {
  const colRef = collection(db, "interviews");
  const docRef = await addDoc(colRef, {
    ...data,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateInterviewSession(sessionId: string, messages: InterviewSession["messages"]): Promise<void> {
  await updateDoc(doc(db, "interviews", sessionId), {
    messages,
    updated_at: serverTimestamp(),
  });
}

export async function deleteInterviewSession(sessionId: string): Promise<void> {
  await deleteDoc(doc(db, "interviews", sessionId));
}
