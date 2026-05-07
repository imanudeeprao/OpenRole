"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CheckCircle2, MapPin } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { employmentLabel, formatSalaryRange } from "@/lib/jobs";

export function EmployerPostingsList() {
  const {
    hydrated,
    currentUser,
    employerPostings,
    applyToEmployerPosting,
    hasAppliedToEmployerPosting,
  } = useAuth();
  const [statusByPosting, setStatusByPosting] = useState<Record<string, string>>(
    {},
  );

  const ordered = useMemo(
    () =>
      [...employerPostings].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [employerPostings],
  );

  if (!hydrated || ordered.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
        Employer-posted listings
      </h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Listings created by approved employer accounts.
      </p>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {ordered.map((job) => (
          <article
            key={job.id}
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-[var(--foreground)]">
              {job.title}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[var(--muted)]">
              {job.companyName} · {employmentLabel(job.employmentType)}
            </p>
            <p className="mt-2 inline-flex items-center gap-1 text-sm text-[var(--muted)]">
              <MapPin className="h-4 w-4" aria-hidden />
              {job.location} · {job.workMode}
            </p>
            <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">
              {formatSalaryRange(job.salaryMin, job.salaryMax, "USD")}
              <span className="ml-1 font-normal text-[var(--muted)]">/ yr</span>
            </p>
            <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[var(--muted)]">
              {job.summary}
            </p>
            {job.skills.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.skills.slice(0, 5).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-[var(--chip-bg)] px-2 py-0.5 text-xs font-medium text-[var(--chip-fg)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : null}
            <div className="mt-4">
              {!currentUser ? (
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/login"
                    className="rounded-lg bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white"
                  >
                    Sign in to apply
                  </Link>
                  <Link
                    href="/register/employee"
                    className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-semibold text-[var(--foreground)]"
                  >
                    Create employee account
                  </Link>
                </div>
              ) : currentUser.role !== "employee" ? (
                <p className="text-xs text-[var(--muted)]">
                  Employee account required to apply.
                </p>
              ) : hasAppliedToEmployerPosting(job.id, currentUser.id) ? (
                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                  Applied
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const res = applyToEmployerPosting(job.id);
                    setStatusByPosting((prev) => ({
                      ...prev,
                      [job.id]: res.ok ? "Applied." : res.error,
                    }));
                  }}
                  className="rounded-lg bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white"
                >
                  Apply now
                </button>
              )}
              {statusByPosting[job.id] ? (
                <p className="mt-2 text-xs text-[var(--muted)]">
                  {statusByPosting[job.id]}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
