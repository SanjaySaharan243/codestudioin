import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

export interface UserProfile {
  id: string;
  user_id: string | null;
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

// Owner bypass (never expires, never charged)
const OWNER_EMAIL = 'sanjaysaharan243@gmail.com';

// Complimentary premium access — kept minimal, only for support/comp accounts.
const COMPLIMENTARY_PREMIUM_EMAILS = new Set<string>([
  'shauryasinha096@gmail.com',
]);

const PREMIUM_PLANS = new Set([
  'pro-lifetime', 'yearly', 'both', 'elite-lifetime', 'starter', 'lifetime', 'monthly',
]);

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
  hasActiveSubscription: boolean;
  subscription: SubscriptionRecord | null;
  refreshProfile: () => Promise<void>;
  refreshSubscription: () => Promise<void>;
}

export interface SubscriptionRecord {
  id: string;
  firebase_uid: string;
  plan: string;
  plan_id: string | null;
  status: string;
  amount: number;
  payment_id: string | null;
  order_id: string | null;
  created_at: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionRecord | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSubscription = useCallback(async (currentUser: User) => {
    try {
      const { data, error } = await supabase
        .from("subscriptions")
        .select("id,firebase_uid,plan,plan_id,status,amount,payment_id,order_id,created_at")
        .eq("firebase_uid", currentUser.id)
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) {
        console.error("[Auth] subscription fetch error:", error.message);
        setSubscription(null);
        return;
      }
      console.log("[Auth] subscription:", data);
      setSubscription(data as SubscriptionRecord | null);
    } catch (e) {
      console.error("[Auth] subscription fetch exception:", e);
      setSubscription(null);
    }
  }, []);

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
          id: data.id,
          user_id: data.user_id ?? null,
          name: data.name ?? null,
          email: data.email ?? currentUser.email ?? null,
          avatar_url: data.avatar_url ?? null,
          college_name: data.college_name ?? null,
          branch: data.branch ?? null,
          year: data.year ?? null,
          current_study: data.current_study ?? null,
          role: data.role || "free",
          created_at: data.created_at,
          updated_at: data.updated_at,
        });
      } else {
        // No profile yet – create a temporary one from auth metadata
        setUserProfile({
          id: "",
          user_id: currentUser.id,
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

  const refreshSubscription = useCallback(async () => {
    if (user) await fetchSubscription(user);
  }, [user, fetchSubscription]);

  useEffect(() => {
    const { data: { subscription: authSub } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          setUser(session.user);
          setTimeout(() => {
            fetchUserProfile(session.user);
            fetchSubscription(session.user);
          }, 0);
        } else {
          setUser(null);
          setUserProfile(null);
          setSubscription(null);
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchUserProfile(session.user);
        fetchSubscription(session.user);
      }
      setLoading(false);
    });

    return () => authSub.unsubscribe();
  }, [fetchUserProfile, fetchSubscription]);

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: "https://codestudio.pro" },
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
        data: { name: data.name },
        emailRedirectTo: "https://codestudio.pro",
      },
    });
    if (error) throw error;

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
    setSubscription(null);
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "https://codestudio.pro/auth",
    });
    if (error) throw error;
  };

  const email = user?.email?.toLowerCase() ?? "";
  const isOwner = email === OWNER_EMAIL;
  const hasComplimentary = COMPLIMENTARY_PREMIUM_EMAILS.has(email);
  const hasActiveSubscription = !!subscription
    && subscription.status === "active"
    && PREMIUM_PLANS.has((subscription.plan || subscription.plan_id || "").toLowerCase());

  const isPremium = isOwner || hasComplimentary || hasActiveSubscription;

  if (user) {
    console.log("[Auth] premium check →", {
      uid: user.id, email, isOwner, hasComplimentary, hasActiveSubscription, isPremium,
    });
  }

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
      isPremium,
      isOwner,
      hasActiveSubscription,
      subscription,
      refreshProfile,
      refreshSubscription,
    }),
    [user, userProfile, subscription, loading, refreshProfile, refreshSubscription, isOwner, hasComplimentary, hasActiveSubscription, isPremium]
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
