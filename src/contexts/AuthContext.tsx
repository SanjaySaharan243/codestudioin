import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  auth,
  db,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "@/lib/firebase";

type AnyUser = any;

export type PlanType = "monthly" | "yearly" | "lifetime" | null;

interface UserProfile {
  uid: string;
  name: string | null;
  email: string | null;
  photo: string | null;
  plan: PlanType;
  planExpiry: Date | null;
  createdAt: Date | null;
}

interface AuthContextType {
  user: AnyUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  refreshUserProfile: () => Promise<void>;
  isPremium: boolean;
  hasPlan: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      const data = userDoc.data();
      return {
        uid,
        name: data.name || null,
        email: data.email || null,
        photo: data.photo || null,
        plan: data.plan || null,
        planExpiry: data.planExpiry?.toDate() || null,
        createdAt: data.createdAt?.toDate() || null,
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return null;
  }
}

async function createUserProfile(user: AnyUser): Promise<void> {
  try {
    const userRef = doc(db, "users", user.uid);
    const userDoc = await getDoc(userRef);
    
    if (!userDoc.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        name: user.displayName || null,
        photo: user.photoURL || null,
        plan: null,
        planExpiry: null,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    console.error("Error creating user profile:", error);
  }
}

function isPlanActive(plan: PlanType, planExpiry: Date | null): boolean {
  if (!plan) return false;
  if (plan === "lifetime") return true;
  if (!planExpiry) return false;
  return new Date() < planExpiry;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AnyUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUserProfile = async () => {
    if (user?.uid) {
      const profile = await fetchUserProfile(user.uid);
      setUserProfile(profile);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser: AnyUser) => {
      setUser(nextUser ?? null);
      
      if (nextUser) {
        // Defer Firestore call to prevent auth deadlock
        setTimeout(async () => {
          await createUserProfile(nextUser);
          const profile = await fetchUserProfile(nextUser.uid);
          setUserProfile(profile);
          setLoading(false);
        }, 0);
      } else {
        setUserProfile(null);
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signInWithEmail = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUpWithEmail = async (email: string, password: string, name: string) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    if (result?.user && name?.trim()) {
      await updateProfile(result.user, { displayName: name.trim() });
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUserProfile(null);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const hasPlan = userProfile?.plan !== null && userProfile?.plan !== undefined;
  const isPremium = hasPlan && isPlanActive(userProfile?.plan ?? null, userProfile?.planExpiry ?? null);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      userProfile,
      loading,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      logout,
      resetPassword,
      refreshUserProfile,
      isPremium,
      hasPlan,
    }),
    [user, userProfile, loading, isPremium, hasPlan]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
