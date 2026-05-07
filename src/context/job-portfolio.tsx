"use client";

import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ApplicationRecord } from "@/types";

const SAVED_KEY = "openrole_saved_jobs";
const APPS_KEY = "openrole_applications";
const PROFILE_KEY = "openrole_profile";

export type UserProfile = {
  name: string;
  headline: string;
  location: string;
  email: string;
};

const defaultProfile: UserProfile = {
  name: "Alex Rivera",
  headline: "Product-minded engineer exploring platform roles",
  location: "Portland, OR",
  email: "alex.rivera@example.com",
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

type PortfolioContextValue = {
  hydrated: boolean;
  savedIds: string[];
  savedIdSet: Set<string>;
  applications: ApplicationRecord[];
  profile: UserProfile;
  toggleSave: (jobId: string) => void;
  isSaved: (jobId: string) => boolean;
  applyToJob: (jobId: string) => void;
  hasApplied: (jobId: string) => boolean;
  updateProfile: (next: UserProfile) => void;
};

const JobPortfolioContext = createContext<PortfolioContextValue | null>(null);

export function JobPortfolioProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [profile, setProfileState] = useState<UserProfile>(defaultProfile);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = readJson<string[]>(SAVED_KEY, []);
    const apps = readJson<ApplicationRecord[]>(APPS_KEY, []);
    const p = readJson<UserProfile | null>(PROFILE_KEY, null);
    startTransition(() => {
      setSavedIds(saved);
      setApplications(apps);
      setProfileState(p ?? defaultProfile);
      setHydrated(true);
    });
  }, []);

  const toggleSave = useCallback(
    (jobId: string) => {
      setSavedIds((prev) => {
        const next = prev.includes(jobId)
          ? prev.filter((id) => id !== jobId)
          : [...prev, jobId];
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  const isSaved = useCallback(
    (jobId: string) => savedIds.includes(jobId),
    [savedIds],
  );

  const applyToJob = useCallback(
    (jobId: string) => {
      setApplications((prev) => {
        if (prev.some((a) => a.jobId === jobId)) return prev;
        const record: ApplicationRecord = {
          jobId,
          appliedAt: new Date().toISOString(),
          status: "submitted",
        };
        const next = [record, ...prev];
        localStorage.setItem(APPS_KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  const hasApplied = useCallback(
    (jobId: string) => applications.some((a) => a.jobId === jobId),
    [applications],
  );

  const updateProfile = useCallback((next: UserProfile) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    setProfileState(next);
  }, []);

  const savedIdSet = useMemo(() => new Set(savedIds), [savedIds]);

  const value = useMemo(
    () =>
      ({
        hydrated,
        savedIds,
        savedIdSet,
        applications,
        profile,
        toggleSave,
        isSaved,
        applyToJob,
        hasApplied,
        updateProfile,
      }) satisfies PortfolioContextValue,
    [
      hydrated,
      savedIds,
      savedIdSet,
      applications,
      profile,
      toggleSave,
      isSaved,
      applyToJob,
      hasApplied,
      updateProfile,
    ],
  );

  return (
    <JobPortfolioContext.Provider value={value}>
      {children}
    </JobPortfolioContext.Provider>
  );
}

export function useJobPortfolio(): PortfolioContextValue {
  const ctx = useContext(JobPortfolioContext);
  if (!ctx) {
    throw new Error("useJobPortfolio must be used within JobPortfolioProvider");
  }
  return ctx;
}
