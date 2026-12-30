"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { CategoryId } from "@/types/curriculum";

export interface ActivityStat {
  attempts: number;
  correctCount: number;
  retryCount: number;
  completed: boolean;
  lastPlayedAt: string;
}

export interface RecentActivityEntry {
  activityId: string;
  category: CategoryId;
  timestamp: string;
  completed: boolean;
}

export interface ProgressState {
  version: number;
  childName: string;
  completedIds: string[];
  lastActivityId: string | null;
  activityStats: Record<string, ActivityStat>;
  recentActivities: RecentActivityEntry[];
}

interface ProgressContextValue {
  progress: ProgressState;
  hydrated: boolean;
  recordAttempt: (activityId: string, category: CategoryId, isCorrect: boolean) => void;
  markCompleted: (activityId: string, category: CategoryId) => void;
  setLastActivity: (activityId: string) => void;
  setChildName: (name: string) => void;
  resetProgress: () => void;
}

const STORAGE_KEY = "taman-cilik-progress-v1";

const DEFAULT_PROGRESS: ProgressState = {
  version: 1,
  childName: "",
  completedIds: [],
  lastActivityId: null,
  activityStats: {},
  recentActivities: [],
};

const ProgressCtx = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        if (parsed && parsed.version === 1) {
          setProgress({
            ...DEFAULT_PROGRESS,
            ...parsed,
            completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
            activityStats: parsed.activityStats ?? {},
            recentActivities: Array.isArray(parsed.recentActivities)
              ? parsed.recentActivities
              : [],
          });
        }
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress, hydrated]);

  const setLastActivity = useCallback((activityId: string) => {
    setProgress((prev) => ({
      ...prev,
      lastActivityId: activityId,
    }));
  }, []);

  const recordAttempt = useCallback(
    (activityId: string, category: CategoryId, isCorrect: boolean) => {
      const now = new Date().toISOString();
      setProgress((prev) => {
        const existing = prev.activityStats[activityId] ?? {
          attempts: 0,
          correctCount: 0,
          retryCount: 0,
          completed: false,
          lastPlayedAt: now,
        };
        return {
          ...prev,
          lastActivityId: activityId,
          activityStats: {
            ...prev.activityStats,
            [activityId]: {
              ...existing,
              attempts: existing.attempts + 1,
              correctCount: existing.correctCount + (isCorrect ? 1 : 0),
              retryCount: existing.retryCount + (isCorrect ? 0 : 1),
              lastPlayedAt: now,
            },
          },
          recentActivities: [
            { activityId, category, timestamp: now, completed: existing.completed },
            ...prev.recentActivities.filter((r) => r.activityId !== activityId),
          ].slice(0, 20),
        };
      });
    },
    []
  );

  const markCompleted = useCallback((activityId: string, category: CategoryId) => {
    const now = new Date().toISOString();
    setProgress((prev) => {
      const completedIds = prev.completedIds.includes(activityId)
        ? prev.completedIds
        : [...prev.completedIds, activityId];
      const existing = prev.activityStats[activityId] ?? {
        attempts: 0,
        correctCount: 0,
        retryCount: 0,
        completed: true,
        lastPlayedAt: now,
      };
      return {
        ...prev,
        completedIds,
        lastActivityId: activityId,
        activityStats: {
          ...prev.activityStats,
          [activityId]: {
            ...existing,
            completed: true,
            lastPlayedAt: now,
          },
        },
        recentActivities: [
          { activityId, category, timestamp: now, completed: true },
          ...prev.recentActivities.filter((r) => r.activityId !== activityId),
        ].slice(0, 20),
      };
    });
  }, []);

  const setChildName = useCallback((name: string) => {
    setProgress((prev) => ({
      ...prev,
      childName: name.trim().slice(0, 24),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      childName: prev.childName,
    }));
  }, []);

  return (
    <ProgressCtx.Provider
      value={{
        progress,
        hydrated,
        recordAttempt,
        markCompleted,
        setLastActivity,
        setChildName,
        resetProgress,
      }}
    >
      {children}
    </ProgressCtx.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressCtx);
  if (!ctx) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }
  return ctx;
}
