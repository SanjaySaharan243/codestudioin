import { useCallback, useEffect, useState } from "react";

export const PROGRESS_EVENT = "codestudio:course-progress";
export const progressKey = (userId: string, courseId: string) =>
  `course_progress_${userId}_${courseId}`;

const readCompleted = (userId?: string, courseId?: string): string[] => {
  if (!userId || !courseId) return [];
  try {
    const raw = localStorage.getItem(progressKey(userId, courseId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
};

/** Broadcast a progress change so other mounted views (vault cards, dashboard) refresh. */
export const emitProgressUpdate = (courseId: string) => {
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: { courseId } }));
};

/**
 * Live completion percentage for a course, kept in sync with the same
 * localStorage record the course player writes to.
 */
export function useCourseProgress(
  userId: string | undefined,
  courseId: string,
  totalTopics: number
) {
  const [doneCount, setDoneCount] = useState(0);

  const refresh = useCallback(() => {
    setDoneCount(readCompleted(userId, courseId).length);
  }, [userId, courseId]);

  useEffect(() => {
    refresh();
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent).detail as { courseId?: string } | undefined;
      if (!detail?.courseId || detail.courseId === courseId) refresh();
    };
    const onStorage = (e: StorageEvent) => {
      if (!userId || !e.key || e.key === progressKey(userId, courseId)) refresh();
    };
    window.addEventListener(PROGRESS_EVENT, onCustom);
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, onCustom);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [refresh, courseId, userId]);

  const pct = totalTopics > 0 ? Math.min(100, Math.round((doneCount / totalTopics) * 100)) : 0;
  return { doneCount, totalTopics, pct, refresh };
}
