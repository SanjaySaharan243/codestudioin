import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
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
import { supabase } from "@/integrations/supabase/client";

type AnyUser = any;

interface UserProfile {
  name: string | null;
  email: string | null;
  photo: string | null;
  premium: boolean;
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
  isPremium: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function buildUserProfile(user: AnyUser): UserProfile {
  return {
    name: user?.displayName ?? null,
    email: user?.email ?? null,
    photo: user?.photoURL ?? null,
    premium: false,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AnyUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser: AnyUser) => {
      setUser(nextUser ?? null);
      setUserProfile(nextUser ? buildUserProfile(nextUser) : null);
      
      // Sync Firebase JWT with Supabase for RLS policies
      if (nextUser) {
        try {
          const token = await nextUser.getIdToken();
          // Set session with Firebase token so get_firebase_uid() can extract the sub claim
          await supabase.auth.setSession({
            access_token: token,
            refresh_token: token, // Firebase handles refresh, this is just a placeholder
          });
        } catch (error) {
          console.error("Failed to sync Firebase token with Supabase:", error);
        }
      } else {
        // Clear Supabase session when Firebase user logs out
        await supabase.auth.signOut();
      }
      
      setLoading(false);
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
      isPremium: userProfile?.premium ?? false,
    }),
    [user, userProfile, loading]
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
