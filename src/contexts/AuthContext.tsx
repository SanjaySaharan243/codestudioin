import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { setAnalyticsUser, trackLogin, trackSignUp } from "@/lib/analytics";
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
  /** Deprecated: roles now come from `user_roles`. Kept optional for compatibility. */
  role?: string;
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
const COMPLIMENTARY_PREMIUM_EMAILS = new Set<string>([
  'shauryasinha096@gmail.com',
]);

// Main-plan IDs that unlock the premium course library.
const COURSE_PLANS = new Set([
  'pro-lifetime', 'yearly', 'both', 'elite-lifetime', 'starter', 'lifetime', 'monthly',
]);
// Main-plan IDs that unlock AI Mock Interview + AI Resume Review.
const AI_TOOLS_PLANS = new Set([
  'pro-lifetime', 'elite-lifetime', 'yearly', 'lifetime', 'both',
]);
// Main-plan IDs that unlock the AI Interview Prep Kit.
const AI_PREP_KIT_PLANS = new Set([
  'elite-lifetime',
]);

// Legacy addon aliases that also count as an AI tool grant.
const LEGACY_ANY_AI_ADDONS = new Set(['both', 'ai_suite']);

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
  expires_at?: string | null;
}

export interface AddonSubscriptionRecord {
  id: string;
  addon_type: string;
  status: string;
  payment_id: string | null;
  amount: number;
  expires_at: string | null;
  purchased_at: string;
}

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
  addonSubscriptions: AddonSubscriptionRecord[];
  hasPremiumCoursesAccess: boolean;
  hasAIMockInterviewAccess: boolean;
  hasAIResumeReviewAccess: boolean;
  hasAIInterviewPrepKitAccess: boolean;
  refreshProfile: () => Promise<void>;
  refreshSubscription: () => Promise<void>;
  refreshEntitlements: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function isSubscriptionActive(sub: SubscriptionRecord | null): boolean {
  if (!sub || sub.status !== 'active') return false;
  if (sub.expires_at) {
    const exp = new Date(sub.expires_at).getTime();
    if (isFinite(exp) && exp < Date.now()) return false;
  }
  return true;
}

function isAddonActive(a: AddonSubscriptionRecord): boolean {
  if (a.status !== 'active') return false;
  if (a.expires_at) {
    const exp = new Date(a.expires_at).getTime();
    if (isFinite(exp) && exp < Date.now()) return false;
  }
  return true;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionRecord | null>(null);
  const [addonSubscriptions, setAddonSubscriptions] = useState<AddonSubscriptionRecord[]>([]);
  const [roles, setRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSubscription = useCallback(async (currentUser: User) => {
    try {
      const { data, error } = await supabase
        .from("subscriptions")
        .select("id,firebase_uid,plan,plan_id,status,amount,payment_id,order_id,created_at,expires_at")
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
      setSubscription(data as SubscriptionRecord | null);
    } catch (e) {
      console.error("[Auth] subscription fetch exception:", e);
      setSubscription(null);
    }
  }, []);

  const fetchAddons = useCallback(async (currentUser: User) => {
    try {
      const { data, error } = await supabase
        .from("addon_subscriptions")
        .select("id,addon_type,status,payment_id,amount,expires_at,purchased_at")
        .or(`firebase_uid.eq.${currentUser.id},user_id.eq.${currentUser.id}`)
        .eq("status", "active");
      if (error) {
        console.error("[Auth] addon fetch error:", error.message);
        setAddonSubscriptions([]);
        return;
      }
      setAddonSubscriptions((data || []) as AddonSubscriptionRecord[]);
    } catch (e) {
      console.error("[Auth] addon fetch exception:", e);
      setAddonSubscriptions([]);
    }
  }, []);

  // Roles live in the server-only `user_roles` table — never in `profiles`,
  // so a member cannot grant themselves a paid or admin tier.
  const fetchRoles = useCallback(async (currentUser: User) => {
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", currentUser.id);
      if (error) { console.error("[Auth] role fetch error:", error.message); return; }
      setRoles((data || []).map((r: { role: string }) => r.role));
    } catch (e) {
      console.error("[Auth] role fetch exception:", e);
    }
  }, []);

  const fetchUserProfile = useCallback(async (currentUser: User) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("id,user_id,name,email,avatar_url,college_name,branch,year,current_study,created_at,updated_at")
        .eq("user_id", currentUser.id)
        .maybeSingle();
      if (error) { console.error("Error fetching profile:", error); return; }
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
          created_at: data.created_at,
          updated_at: data.updated_at,
        });
      } else {
        setUserProfile({
          id: "",
          user_id: currentUser.id,
          name: currentUser.user_metadata?.name || currentUser.user_metadata?.full_name || null,
          email: currentUser.email || null,
          avatar_url: currentUser.user_metadata?.avatar_url || null,
          college_name: null, branch: null, year: null, current_study: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
      await fetchRoles(currentUser);
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  }, [fetchRoles]);


  const refreshProfile = useCallback(async () => {
    if (user) await fetchUserProfile(user);
  }, [user, fetchUserProfile]);

  const refreshSubscription = useCallback(async () => {
    if (user) {
      await fetchSubscription(user);
      await fetchAddons(user);
    }
  }, [user, fetchSubscription, fetchAddons]);

  // Post-payment: the webhook can land a second or two after the client returns,
  // so poll briefly until an entitlement row shows up instead of failing silently.
  const refreshEntitlements = useCallback(async () => {
    if (!user) return;
    for (let attempt = 0; attempt < 6; attempt++) {
      const [{ data: sub }, { data: addons }] = await Promise.all([
        supabase.from("subscriptions").select("id").eq("firebase_uid", user.id).eq("status", "active").limit(1),
        supabase.from("addon_subscriptions").select("id")
          .or(`firebase_uid.eq.${user.id},user_id.eq.${user.id}`).eq("status", "active").limit(1),
      ]);
      await fetchSubscription(user);
      await fetchAddons(user);
      if ((sub && sub.length) || (addons && addons.length)) return;
      await new Promise((r) => setTimeout(r, 2000));
    }
  }, [user, fetchSubscription, fetchAddons]);

  useEffect(() => {
    const { data: { subscription: authSub } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user);
          setAnalyticsUser(session.user.id);
          if (event === "SIGNED_IN") {
            const method = session.user.app_metadata?.provider || "email";
            trackLogin(method, session.user.id);
          }
          setTimeout(() => {
            fetchUserProfile(session.user);
            fetchSubscription(session.user);
            fetchAddons(session.user);
          }, 0);
        } else {
          setUser(null);
          setAnalyticsUser(null);
          setUserProfile(null);
          setSubscription(null);
          setAddonSubscriptions([]);
          setRoles([]);
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        setAnalyticsUser(session.user.id);
        fetchUserProfile(session.user);
        fetchSubscription(session.user);
        fetchAddons(session.user);
      }
      setLoading(false);
    });

    return () => authSub.unsubscribe();
  }, [fetchUserProfile, fetchSubscription, fetchAddons]);

  // Realtime: the moment the webhook/verify function writes an entitlement row,
  // refresh access so the Premium Vault unlocks without a reload.
  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel(`entitlements-${user.id}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "subscriptions", filter: `firebase_uid=eq.${user.id}` },
        () => { fetchSubscription(user); }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "addon_subscriptions", filter: `firebase_uid=eq.${user.id}` },
        () => { fetchAddons(user); }
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user, fetchSubscription, fetchAddons]);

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
      email, password,
      options: { data: { name: data.name }, emailRedirectTo: "https://codestudio.pro" },
    });
    if (error) throw error;
    if (authData.user) {
      trackSignUp("email", authData.user.id);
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
      if (profileError) console.error("Error creating profile:", profileError);
      // Fire-and-forget welcome email (day-3 / day-7 nudges hook into the same function).
      supabase.functions
        .invoke("lifecycle-email", {
          body: { type: "welcome", email, name: data.name?.trim() || null, user_id: authData.user.id },
        })
        .catch((e) => console.warn("[auth] welcome email skipped:", e));
    }
  };


  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    setUserProfile(null);
    setSubscription(null);
    setAddonSubscriptions([]);
    setRoles([]);
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "https://codestudio.pro/auth",
    });
    if (error) throw error;
  };

  const email = user?.email?.toLowerCase() ?? "";
  const hasAdminRole = roles.includes("admin");
  const hasPremiumRole = roles.includes("premium");
  const isOwner = email === OWNER_EMAIL || hasAdminRole;
  const hasComplimentary = COMPLIMENTARY_PREMIUM_EMAILS.has(email) || hasPremiumRole;

  const activeSub = isSubscriptionActive(subscription) ? subscription : null;
  const planId = (activeSub?.plan_id || activeSub?.plan || "").toLowerCase();
  const activeAddons = addonSubscriptions.filter(isAddonActive);
  const addonTypes = new Set(activeAddons.map(a => a.addon_type));

  // Safety net: a paid, active subscription always unlocks what it paid for,
  // even if the plan id drifts (renamed plans, legacy aliases, unknown notes).
  const paidAmount = activeSub?.amount ?? 0;
  const hasCoursesFromPlan = !!activeSub && (COURSE_PLANS.has(planId) || paidAmount >= 499);
  const hasAIToolsFromPlan = !!activeSub && (AI_TOOLS_PLANS.has(planId) || paidAmount >= 999);
  const hasPrepKitFromPlan = !!activeSub && (AI_PREP_KIT_PLANS.has(planId) || paidAmount >= 1999);

  const hasAnyLegacyAIAddon = Array.from(addonTypes).some(t => LEGACY_ANY_AI_ADDONS.has(t));

  const hasPremiumCoursesAccess = isOwner || hasComplimentary || hasCoursesFromPlan;

  const addonList = Array.from(addonTypes).map(t => t.toLowerCase().replace(/_/g, "-"));
  const anyAddonMatches = (needle: string) => addonList.some(t => t.includes(needle));

  const hasAIMockInterviewAccess =
    isOwner || hasComplimentary || hasAIToolsFromPlan ||
    anyAddonMatches('mock-interview') || hasAnyLegacyAIAddon;
  const hasAIResumeReviewAccess =
    isOwner || hasComplimentary || hasAIToolsFromPlan ||
    anyAddonMatches('resume-review') || hasAnyLegacyAIAddon;
  const hasAIInterviewPrepKitAccess =
    isOwner || hasComplimentary || hasPrepKitFromPlan ||
    anyAddonMatches('interview-prep-kit') || anyAddonMatches('interview-kit');

  const hasActiveSubscription = hasCoursesFromPlan;
  const isPremium = hasPremiumCoursesAccess;

  if (user) {
    console.log("[Auth] entitlements →", {
      uid: user.id, email, planId,
      addons: Array.from(addonTypes),
      hasPremiumCoursesAccess,
      hasAIMockInterviewAccess,
      hasAIResumeReviewAccess,
      hasAIInterviewPrepKitAccess,
      isOwner, hasComplimentary,
    });
  }

  const value = useMemo<AuthContextType>(
    () => ({
      user, userProfile, loading,
      signInWithGoogle, signInWithEmail, signUpWithEmail, logout, resetPassword,
      isPremium, isOwner, hasActiveSubscription,
      subscription, addonSubscriptions,
      hasPremiumCoursesAccess,
      hasAIMockInterviewAccess,
      hasAIResumeReviewAccess,
      hasAIInterviewPrepKitAccess,
      refreshProfile, refreshSubscription, refreshEntitlements,
    }),
    [user, userProfile, subscription, addonSubscriptions, loading,
     refreshProfile, refreshSubscription, refreshEntitlements,
     roles, isOwner, hasComplimentary, hasActiveSubscription, isPremium,
     hasPremiumCoursesAccess, hasAIMockInterviewAccess, hasAIResumeReviewAccess, hasAIInterviewPrepKitAccess]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
