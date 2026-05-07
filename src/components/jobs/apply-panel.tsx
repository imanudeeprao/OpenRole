"use client";

import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useJobPortfolio } from "@/context/job-portfolio";

export function ApplyPanel({ jobId }: { jobId: string }) {
  const { hydrated: authHydrated, currentUser } = useAuth();
  const { hydrated, hasApplied, applyToJob } = useJobPortfolio();
  const applied = hasApplied(jobId);

  if (!hydrated || !authHydrated) {
    return (
      <div className="h-32 animate-pulse rounded-2xl bg-[var(--surface)]" />
    );
  }

  if (!currentUser) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Interested in this role?
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          You can browse all jobs without an account. To apply, create an
          employee account or sign in.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Sign in
          </Link>
          <Link
            href="/register/employee"
            className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)]"
          >
            Create employee account
          </Link>
        </div>
      </div>
    );
  }

  if (currentUser.role !== "employee") {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Employee account required
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Easy Apply is available only for employee accounts.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)]"
        >
          Switch account
        </Link>
      </div>
    );
  }

  if (applied) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-100">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">Application submitted</p>
            <p className="mt-1 text-sm opacity-90">
              Recruiters at this company can see your OpenRole profile. You can
              track status from My workspace.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[var(--foreground)]">
        Interested in this role?
      </h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        One-click apply uses your OpenRole profile. You can refine it anytime
        under My workspace.
      </p>
      <button
        type="button"
        onClick={() => applyToJob(jobId)}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card)] sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden />
        Easy Apply
      </button>
    </div>
  );
}
