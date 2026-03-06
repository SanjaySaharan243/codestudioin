// Firebase has been removed. All auth is now handled by Supabase via Lovable Cloud.
// This file is kept as a stub to prevent import errors from any remaining references.
// All Firebase functionality has been migrated to Supabase auth.

export const auth = null;
export const db = null;
export const storage = null;
export const app = null;

export const onAuthStateChanged = () => () => {};
export const signInWithEmailAndPassword = async () => ({ user: null });
export const createUserWithEmailAndPassword = async () => ({ user: null });
export const signOut = async () => {};
export const GoogleAuthProvider = class {};
export const signInWithPopup = async () => ({ user: null });
export const sendPasswordResetEmail = async () => {};
export const updateProfile = async () => {};
export const doc = () => {};
export const getDoc = async () => ({});
export const setDoc = async () => {};
export const updateDoc = async () => {};
export const deleteDoc = async () => {};
export const collection = () => {};
export const query = () => {};
export const where = () => {};
export const orderBy = () => {};
export const limit = () => {};
export const getDocs = async () => ({ docs: [] });
export const addDoc = async () => {};
export const onSnapshot = () => () => {};
export const serverTimestamp = () => null;
export const Timestamp = { now: () => ({ toDate: () => new Date() }) };
export const writeBatch = () => ({});
export const ref = () => {};
export const uploadBytes = async () => {};
export const getDownloadURL = async () => "";
export const deleteObject = async () => {};
