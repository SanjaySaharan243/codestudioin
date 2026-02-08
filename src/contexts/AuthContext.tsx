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
import { 
  getUserProfile, 
  createUserProfile, 
  UserProfile 
} from "@/lib/supabaseService";
import { supabase } from "@/integrations/supabase/client";

type AnyUser = any;

interface SignupData {
  name: string;
  college?: string;
  branch?: string;
  year?: string;
}

const OWNER_EMAIL = 'sanjaysaharan243@gmail.com';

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
  isOwner: boolean;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AnyUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Set Firebase token for Supabase RLS
  const setSupabaseToken = useCallback(async (firebaseUser: AnyUser) => {
    if (firebaseUser) {
      try {
        // Get the Firebase ID token
        const token = await firebaseUser.getIdToken();
        // Store in localStorage for edge functions to use
        localStorage.setItem('firebase_token', token);
        localStorage.setItem('firebase_uid', firebaseUser.uid);
      } catch (error) {
        console.error("Error setting Firebase token:", error);
      }
    } else {
      localStorage.removeItem('firebase_token');
      localStorage.removeItem('firebase_uid');
    }
  }, []);

  const fetchUserProfile = useCallback(async (firebaseUser: AnyUser) => {
    if (!firebaseUser) {
      setUserProfile(null);
      return;
    }

    try {
      let profile = await getUserProfile(firebaseUser.uid);
      
      if (!profile) {
        // Create new profile in Supabase with firebase_uid
        profile = await createUserProfile({
          firebase_uid: firebaseUser.uid,
          name: firebaseUser.displayName,
          avatar_url: firebaseUser.photoURL,
        });
      }
      
      setUserProfile(profile);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      // Set basic profile from Firebase auth data
      setUserProfile({
        id: "",
        firebase_uid: firebaseUser.uid,
        name: firebaseUser.displayName,
        avatar_url: firebaseUser.photoURL,
        college_name: null,
        current_study: null,
        role: "free",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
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
        await setSupabaseToken(nextUser);
        await fetchUserProfile(nextUser);
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, [fetchUserProfile, setSupabaseToken]);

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
      
      // Create Supabase profile with firebase_uid
      // Combine branch and year into current_study
      const currentStudy = [data.branch, data.year].filter(Boolean).join(" - ") || null;
      
      await createUserProfile({
        firebase_uid: result.user.uid,
        name: data.name?.trim() || null,
        college_name: data.college?.trim() || null,
        current_study: currentStudy,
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

  const isOwner = user?.email === OWNER_EMAIL;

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
      isPremium: userProfile?.role === "premium" || isOwner,
      isOwner,
      refreshProfile,
    }),
    [user, userProfile, loading, refreshProfile, isOwner]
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
