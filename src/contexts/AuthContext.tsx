import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import {
  auth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
} from "@/lib/firebase";
import { getUserProfile, createUserProfile, UserProfile } from "@/lib/firestoreService";

type AnyUser = any;

interface SignupData {
  name: string;
  college?: string;
  branch?: string;
  year?: string;
}

interface AuthContextType {
  user: AnyUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, data: SignupData) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  isPremium: boolean;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AnyUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserProfile = useCallback(async (firebaseUser: AnyUser) => {
    if (!firebaseUser) {
      setUserProfile(null);
      return;
    }

    try {
      let profile = await getUserProfile(firebaseUser.uid);
      
      if (!profile) {
        // Create new profile in Firestore with document ID = auth.uid
        await createUserProfile(firebaseUser.uid, {
          email: firebaseUser.email,
          name: firebaseUser.displayName,
          avatar_url: firebaseUser.photoURL,
        });
        profile = await getUserProfile(firebaseUser.uid);
      }
      
      setUserProfile(profile);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      // Set basic profile from Firebase auth data
      setUserProfile({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        name: firebaseUser.displayName,
        avatar_url: firebaseUser.photoURL,
        college: null,
        branch: null,
        year: null,
        role: "free",
        createdAt: null as any,
        updatedAt: null as any,
      });
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (user) {
      await fetchUserProfile(user);
    }
  }, [user, fetchUserProfile]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser: AnyUser) => {
      setUser(nextUser ?? null);
      
      if (nextUser) {
        await fetchUserProfile(nextUser);
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, [fetchUserProfile]);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signInWithEmail = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUpWithEmail = async (email: string, password: string, data: SignupData) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    if (result?.user) {
      // Update Firebase Auth display name
      if (data.name?.trim()) {
        await updateProfile(result.user, { displayName: data.name.trim() });
      }
      
      // Create Firestore user document with document ID = auth.uid
      await createUserProfile(result.user.uid, {
        email: result.user.email,
        name: data.name?.trim() || null,
        college: data.college?.trim() || null,
        branch: data.branch?.trim() || null,
        year: data.year?.trim() || null,
      });
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUserProfile(null);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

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
      isPremium: userProfile?.role === "premium",
      refreshProfile,
    }),
    [user, userProfile, loading, refreshProfile]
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
