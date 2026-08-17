import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

/**
 * Student goals / onboarding preferences (additive `student_profiles` table).
 *
 * The hook is deliberately fault tolerant: if the table or its policies are not
 * available yet, `available` becomes false and callers hide the new surface
 * instead of breaking the existing dashboard.
 */
export interface StudentProfile {
  id?: string;
  user_id: string;
  graduation_year: string | null;
  target_role: string | null;
  target_companies: string[];
  skill_level: string | null;
  weekly_hours: number | null;
  placement_timeline: string | null;
  preferred_language: string | null;
  weekly_goal_problems: number;
  onboarding_completed: boolean;
  onboarding_skipped: boolean;
}

export const EMPTY_STUDENT_PROFILE: Omit<StudentProfile, "user_id"> = {
  graduation_year: null,
  target_role: null,
  target_companies: [],
  skill_level: null,
  weekly_hours: null,
  placement_timeline: null,
  preferred_language: null,
  weekly_goal_problems: 15,
  onboarding_completed: false,
  onboarding_skipped: false,
};

export function useStudentProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [available, setAvailable] = useState(true);

  const load = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await (supabase as any)
      .from("student_profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) {
      // Missing table / no grant → feature simply stays hidden.
      setAvailable(false);
      setProfile(null);
    } else {
      setAvailable(true);
      setProfile(
        data
          ? ({ ...EMPTY_STUDENT_PROFILE, ...data, target_companies: data.target_companies ?? [] } as StudentProfile)
          : null,
      );
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (patch: Partial<Omit<StudentProfile, "id" | "user_id">>) => {
      if (!user) return { error: "Not signed in" };
      const payload = {
        ...EMPTY_STUDENT_PROFILE,
        ...(profile ?? {}),
        ...patch,
        user_id: user.id,
      };
      delete (payload as any).id;
      const { error } = await (supabase as any)
        .from("student_profiles")
        .upsert(payload, { onConflict: "user_id" });
      if (error) return { error: "Could not save your preferences. Please try again." };
      await load();
      return {};
    },
    [user, profile, load],
  );

  const needsOnboarding =
    available && !loading && !!user && (!profile || (!profile.onboarding_completed && !profile.onboarding_skipped));

  return { profile, loading, available, needsOnboarding, save, reload: load };
}
