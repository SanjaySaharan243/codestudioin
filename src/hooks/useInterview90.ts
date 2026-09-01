import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ALL_PROBLEMS,
  REVISION_LADDER,
  type Confidence,
  type Problem,
  type ProblemProgress,
  type ProblemStatus,
} from "@/data/interview90";

const STORAGE_KEY = "cs-interview90-progress-v1";
const STREAK_KEY = "cs-interview90-streak-v1";

type Store = Record<string, ProblemProgress>;

function readStore(): Store {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}") as Store;
  } catch {
    return {};
  }
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * Local-storage backed practice state: status, bookmarks, notes, mistakes,
 * confidence and the spaced-revision schedule.
 */
export function useInterview90() {
  const [store, setStore] = useState<Store>({});
  const [hydrated, setHydrated] = useState(false);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setStore(readStore());
    try {
      const raw = window.localStorage.getItem(STREAK_KEY);
      if (raw) {
        const s = JSON.parse(raw) as { days: number; last: string };
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        setStreak(s.last === today() || s.last === yesterday ? s.days : 0);
      }
    } catch {
      /* ignore corrupt streak data */
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((next: Store) => {
    setStore(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage full or blocked — state still works for this session */
    }
  }, []);

  const bumpStreak = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(STREAK_KEY);
      const prev = raw ? (JSON.parse(raw) as { days: number; last: string }) : { days: 0, last: "" };
      if (prev.last === today()) return;
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const days = prev.last === yesterday ? prev.days + 1 : 1;
      window.localStorage.setItem(STREAK_KEY, JSON.stringify({ days, last: today() }));
      setStreak(days);
    } catch {
      /* ignore */
    }
  }, []);

  const update = useCallback(
    (id: string, patch: Partial<ProblemProgress>) => {
      const current = store[id] ?? { status: "not-started" as ProblemStatus };
      persist({ ...store, [id]: { ...current, ...patch } });
    },
    [store, persist],
  );

  const get = useCallback(
    (id: string): ProblemProgress => store[id] ?? { status: "not-started" },
    [store],
  );

  const setStatus = useCallback(
    (id: string, status: ProblemStatus) => {
      const patch: Partial<ProblemProgress> = { status, lastAttemptedAt: new Date().toISOString() };
      if (status === "completed") {
        patch.revisionStage = 0;
        patch.revisionDueDate = addDays(REVISION_LADDER[0]);
        bumpStreak();
      }
      update(id, patch);
    },
    [update, bumpStreak],
  );

  const toggleBookmark = useCallback(
    (id: string) => update(id, { bookmarked: !get(id).bookmarked }),
    [update, get],
  );

  const setConfidence = useCallback(
    (id: string, confidence: Confidence) => update(id, { confidence }),
    [update],
  );

  const completeRevision = useCallback(
    (id: string) => {
      const stage = Math.min((get(id).revisionStage ?? 0) + 1, REVISION_LADDER.length - 1);
      update(id, { revisionStage: stage, revisionDueDate: addDays(REVISION_LADDER[stage]) });
    },
    [get, update],
  );

  const scheduleRevision = useCallback(
    (id: string) => update(id, { revisionStage: 0, revisionDueDate: addDays(REVISION_LADDER[0]) }),
    [update],
  );

  const isRevisionDue = useCallback(
    (id: string) => {
      const due = store[id]?.revisionDueDate;
      return Boolean(due && due <= today());
    },
    [store],
  );

  const stats = useMemo(() => {
    const count = (list: Problem[]) => list.filter((p) => store[p.id]?.status === "completed").length;
    const arrays = ALL_PROBLEMS.filter((p) => p.sheet === "array");
    const strings = ALL_PROBLEMS.filter((p) => p.sheet === "string");
    const completed = ALL_PROBLEMS.filter((p) => store[p.id]?.status === "completed");
    const dueToday = ALL_PROBLEMS.filter((p) => {
      const due = store[p.id]?.revisionDueDate;
      return due && due <= today();
    });
    const dueThisWeek = ALL_PROBLEMS.filter((p) => {
      const due = store[p.id]?.revisionDueDate;
      return due && due > today() && due <= addDays(7);
    });
    const revisedAtLeastOnce = ALL_PROBLEMS.filter((p) => (store[p.id]?.revisionStage ?? 0) > 0).length;
    const mediumSolved = completed.filter((p) => p.difficulty === "medium").length;
    const hardSolved = completed.filter((p) => p.difficulty === "hard").length;

    const readiness = Math.min(
      100,
      Math.round(
        (completed.length / ALL_PROBLEMS.length) * 55 +
          Math.min(mediumSolved / 40, 1) * 20 +
          Math.min(hardSolved / 15, 1) * 15 +
          Math.min(revisedAtLeastOnce / 30, 1) * 10,
      ),
    );

    return {
      arrayTotal: arrays.length,
      arrayDone: count(arrays),
      stringTotal: strings.length,
      stringDone: count(strings),
      total: ALL_PROBLEMS.length,
      done: completed.length,
      mediumSolved,
      hardSolved,
      revisedAtLeastOnce,
      readiness,
      dueToday,
      dueThisWeek,
      bookmarks: ALL_PROBLEMS.filter((p) => store[p.id]?.bookmarked),
      mistakes: ALL_PROBLEMS.filter((p) => (store[p.id]?.mistake ?? "").trim().length > 0),
      streak,
    };
  }, [store, streak]);

  /** First in-progress problem, else the first unsolved one. */
  const continueProblem = useMemo(() => {
    return (
      ALL_PROBLEMS.find((p) => store[p.id]?.status === "in-progress") ??
      ALL_PROBLEMS.find((p) => (store[p.id]?.status ?? "not-started") !== "completed") ??
      ALL_PROBLEMS[0]
    );
  }, [store]);

  const randomUnsolved = useCallback(
    (sheet?: Problem["sheet"]) => {
      const pool = ALL_PROBLEMS.filter(
        (p) => (!sheet || p.sheet === sheet) && (store[p.id]?.status ?? "not-started") !== "completed",
      );
      if (pool.length === 0) return undefined;
      return pool[Math.floor(Math.random() * pool.length)];
    },
    [store],
  );

  const weakPatterns = useMemo(() => {
    const map = new Map<string, { low: number; overdue: number; done: number; total: number }>();
    for (const p of ALL_PROBLEMS) {
      const entry = map.get(p.pattern) ?? { low: 0, overdue: 0, done: 0, total: 0 };
      entry.total += 1;
      const st = store[p.id];
      if (st?.status === "completed") entry.done += 1;
      if (st?.confidence === "low") entry.low += 1;
      if (st?.revisionDueDate && st.revisionDueDate < today()) entry.overdue += 1;
      map.set(p.pattern, entry);
    }
    return [...map.entries()]
      .map(([pattern, v]) => ({ pattern, ...v, score: v.low * 2 + v.overdue * 2 + (v.total - v.done) * 0.1 }))
      .filter((v) => v.low > 0 || v.overdue > 0)
      .sort((a, b) => b.score - a.score);
  }, [store]);

  return {
    hydrated,
    store,
    get,
    update,
    setStatus,
    toggleBookmark,
    setConfidence,
    completeRevision,
    scheduleRevision,
    isRevisionDue,
    stats,
    continueProblem,
    randomUnsolved,
    weakPatterns,
  };
}

export type Interview90Api = ReturnType<typeof useInterview90>;
