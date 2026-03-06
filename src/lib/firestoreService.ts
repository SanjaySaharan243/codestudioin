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
  college: string | null;
  branch: string | null;
  year: string | null;
  role: "free" | "premium";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? (docSnap.data() as UserProfile) : null;
}

export async function createUserProfile(
  uid: string,
  data: {
    email?: string | null;
    name?: string | null;
    avatar_url?: string | null;
    college?: string | null;
    branch?: string | null;
    year?: string | null;
  }
): Promise<void> {
  const docRef = doc(db, "users", uid);
  await setDoc(docRef, {
    uid,
    email: data.email || null,
    name: data.name || null,
    avatar_url: data.avatar_url || null,
    college: data.college || null,
    branch: data.branch || null,
    year: data.year || null,
    role: "free",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
  const docRef = doc(db, "users", uid);
  // Filter out undefined values and ensure no empty strings
  const cleanData: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) {
      cleanData[key] = value === "" ? null : value;
    }
  }
  await updateDoc(docRef, {
    ...cleanData,
    updatedAt: serverTimestamp(),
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
  createdAt: Timestamp;
}

export async function createSubscription(data: Omit<Subscription, "id" | "createdAt">): Promise<string> {
  const colRef = collection(db, "subscriptions");
  const docRef = await addDoc(colRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
  
  // Update user role to premium
  await updateUserProfile(data.uid, { role: "premium" });
  
  return docRef.id;
}

export async function getUserSubscriptions(uid: string): Promise<Subscription[]> {
  const colRef = collection(db, "subscriptions");
  const q = query(colRef, where("uid", "==", uid), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Subscription));
}

// ============ PROGRESS COLLECTION ============
export interface ProblemProgress {
  id?: string;
  uid: string;
  problemName: string;
  difficulty: string | null;
  topic: string | null;
  solvedAt: Timestamp;
}

export async function getProgress(uid: string, topic?: string): Promise<ProblemProgress[]> {
  const colRef = collection(db, "progress");
  let q;
  if (topic) {
    q = query(colRef, where("uid", "==", uid), where("topic", "==", topic));
  } else {
    q = query(colRef, where("uid", "==", uid));
  }
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...(d.data() as Omit<ProblemProgress, 'id'>) }));
}

export async function addProgress(data: {
  uid: string;
  problemName: string;
  difficulty?: string | null;
  topic?: string | null;
}): Promise<string> {
  // Validate - no empty strings
  if (!data.problemName || data.problemName.trim() === "") {
    throw new Error("Problem name is required");
  }
  
  const colRef = collection(db, "progress");
  const docRef = await addDoc(colRef, {
    uid: data.uid,
    problemName: data.problemName.trim(),
    difficulty: data.difficulty?.trim() || null,
    topic: data.topic?.trim() || null,
    solvedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function removeProgress(uid: string, problemName: string): Promise<void> {
  const colRef = collection(db, "progress");
  const q = query(colRef, where("uid", "==", uid), where("problemName", "==", problemName));
  const snapshot = await getDocs(q);
  for (const docSnap of snapshot.docs) {
    await deleteDoc(doc(db, "progress", docSnap.id));
  }
}

export async function getRecentProgress(uid: string, count: number = 10): Promise<ProblemProgress[]> {
  const colRef = collection(db, "progress");
  const q = query(colRef, where("uid", "==", uid), orderBy("solvedAt", "desc"), limit(count));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ProblemProgress));
}

// ============ NOTES COLLECTION ============
export interface ProblemNote {
  id?: string;
  uid: string;
  problemName: string;
  category: string | null;
  note: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export async function getNotes(uid: string, category?: string): Promise<ProblemNote[]> {
  const colRef = collection(db, "notes");
  let q;
  if (category) {
    q = query(colRef, where("uid", "==", uid), where("category", "==", category));
  } else {
    q = query(colRef, where("uid", "==", uid));
  }
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...(d.data() as Omit<ProblemNote, 'id'>) }));
}

export async function saveNote(uid: string, problemName: string, category: string | null, noteText: string): Promise<void> {
  if (!noteText || noteText.trim() === "") {
    // Delete note if empty
    await deleteNote(uid, problemName);
    return;
  }
  
  const colRef = collection(db, "notes");
  const q = query(colRef, where("uid", "==", uid), where("problemName", "==", problemName));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) {
    await addDoc(colRef, {
      uid,
      problemName,
      category,
      note: noteText.trim(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    await updateDoc(doc(db, "notes", snapshot.docs[0].id), {
      note: noteText.trim(),
      updatedAt: serverTimestamp(),
    });
  }
}

export async function deleteNote(uid: string, problemName: string): Promise<void> {
  const colRef = collection(db, "notes");
  const q = query(colRef, where("uid", "==", uid), where("problemName", "==", problemName));
  const snapshot = await getDocs(q);
  for (const docSnap of snapshot.docs) {
    await deleteDoc(doc(db, "notes", docSnap.id));
  }
}

// ============ ROUTINES COLLECTION ============
export interface Routine {
  id?: string;
  uid: string;
  title: string;
  tasks: RoutineTaskItem[];
  createdAt: Timestamp;
}

export interface RoutineTaskItem {
  id: string;
  title: string;
  isCompleted: boolean;
  completedAt?: Timestamp | null;
}

export async function getRoutines(uid: string): Promise<Routine[]> {
  const colRef = collection(db, "routines");
  const q = query(colRef, where("uid", "==", uid), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Routine));
}

export async function createRoutine(uid: string, title: string): Promise<string> {
  if (!title || title.trim() === "") {
    throw new Error("Routine title is required");
  }
  
  const colRef = collection(db, "routines");
  const docRef = await addDoc(colRef, {
    uid,
    title: title.trim(),
    tasks: [],
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateRoutineTasks(routineId: string, tasks: RoutineTaskItem[]): Promise<void> {
  await updateDoc(doc(db, "routines", routineId), {
    tasks,
  });
}

export async function deleteRoutine(routineId: string): Promise<void> {
  await deleteDoc(doc(db, "routines", routineId));
}

// ============ WEEKLY TASKS COLLECTION ============
export interface WeeklyTask {
  id?: string;
  uid: string;
  title: string;
  dayOfWeek: number;
  weekStartDate: string;
  isCompleted: boolean;
  completedAt: Timestamp | null;
  sortOrder: number;
  createdAt: Timestamp;
}

export async function getWeeklyTasks(uid: string, weekStartDate: string): Promise<WeeklyTask[]> {
  const colRef = collection(db, "weekly_tasks");
  const q = query(
    colRef,
    where("uid", "==", uid),
    where("weekStartDate", "==", weekStartDate),
    orderBy("sortOrder", "asc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WeeklyTask));
}

export async function addWeeklyTask(data: Omit<WeeklyTask, "id" | "createdAt">): Promise<string> {
  if (!data.title || data.title.trim() === "") {
    throw new Error("Task title is required");
  }
  
  const colRef = collection(db, "weekly_tasks");
  const docRef = await addDoc(colRef, {
    ...data,
    title: data.title.trim(),
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function toggleWeeklyTask(taskId: string, isCompleted: boolean): Promise<void> {
  await updateDoc(doc(db, "weekly_tasks", taskId), {
    isCompleted: !isCompleted,
    completedAt: !isCompleted ? serverTimestamp() : null,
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
  resumeText: string | null;
  messages: { role: "user" | "assistant"; content: string }[];
  score: number | null;
  feedback: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export async function getInterviewHistory(uid: string): Promise<InterviewSession[]> {
  const colRef = collection(db, "interviews");
  const q = query(colRef, where("uid", "==", uid), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InterviewSession));
}

export async function saveInterviewSession(data: Omit<InterviewSession, "id" | "createdAt" | "updatedAt">): Promise<string> {
  const colRef = collection(db, "interviews");
  const docRef = await addDoc(colRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateInterviewSession(sessionId: string, messages: InterviewSession["messages"]): Promise<void> {
  await updateDoc(doc(db, "interviews", sessionId), {
    messages,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteInterviewSession(sessionId: string): Promise<void> {
  await deleteDoc(doc(db, "interviews", sessionId));
}
