import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import type { User, Session } from "@supabase/supabase-js";

export interface UserProfile {
  id: string;
  user_id: string | null;
  firebase_uid: string;
  name: string | null;
  email: string | null;
  avatar_url: string | null;
  college_name: string | null;
  branch: string | null;
  year: string | null;
  current_study: string | null;
  role: string;
  created_at: string;
  updated_at: string;
}

interface SignupData {
  name: string;
  college?: string;
  branch?: string;
  year?: string;
}

const OWNER_EMAIL = 'sanjaysaharan243@gmail.com';

interface AuthContextType {
  user: User | null;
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
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserProfile = useCallback(async (currentUser: User) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", currentUser.id)
        .maybeSingle();

      if (error) {
        console.error("Error fetching profile:", error);
        return;
      }

      if (data) {
        setUserProfile({
          ...data,
          user_id: data.user_id ?? null,
          email: (data as any).email ?? currentUser.email ?? null,
          branch: (data as any).branch ?? null,
          year: (data as any).year ?? null,
          role: data.role || "free",
        } as UserProfile);
      } else {
        // No profile yet – create basic one from auth metadata
        setUserProfile({
          id: "",
          user_id: currentUser.id,
          firebase_uid: currentUser.id,
          name: currentUser.user_metadata?.name || currentUser.user_metadata?.full_name || null,
          email: currentUser.email || null,
          avatar_url: currentUser.user_metadata?.avatar_url || null,
          college_name: null,
          branch: null,
          year: null,
          current_study: null,
          role: "free",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (user) {
      await fetchUserProfile(user);
    }
  }, [user, fetchUserProfile]);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          setUser(session.user);
          // Use setTimeout to avoid potential Supabase deadlock
          setTimeout(() => fetchUserProfile(session.user), 0);
        } else {
          setUser(null);
          setUserProfile(null);
        }
        setLoading(false);
      }
    );

    // Then check existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchUserProfile(session.user);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [fetchUserProfile]);

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) throw error;
  };

  const signInWithEmail = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signUpWithEmail = async (email: string, password: string, data: SignupData) => {
    const { data: authData, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: data.name,
        },
        emailRedirectTo: window.location.origin,
      },
    });
    if (error) throw error;

    // Create profile row
    if (authData.user) {
      const currentStudy = [data.branch, data.year].filter(Boolean).join(" - ") || null;
      const { error: profileError } = await supabase.from("profiles").insert({
        user_id: authData.user.id,
        firebase_uid: authData.user.id,
        name: data.name?.trim() || null,
        email: email,
        college_name: data.college?.trim() || null,
        branch: data.branch || null,
        year: data.year || null,
        current_study: currentStudy,
      });
      if (profileError) {
        console.error("Error creating profile:", profileError);
      }
    }
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    setUserProfile(null);
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth`,
    });
    if (error) throw error;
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
