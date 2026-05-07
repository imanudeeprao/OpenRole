"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState, type FormEvent } from "react";
import { Building2, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { employmentLabel, formatSalaryRange } from "@/lib/jobs";

function EmployerHomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const justRegistered = searchParams.get("registered") === "1";
  const {
    hydrated,
    currentUser,
    logout,
    createEmployerPosting,
    employerPostings,
    employerPostingApplications,
  } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    location: "",
    employmentType: "full_time" as "full_time" | "part_time" | "contract" | "internship",
    workMode: "remote" as "remote" | "hybrid" | "onsite",
    salaryMin: "120000",
    salaryMax: "180000",
    summary: "",
    skills: "",
    responsibilities: "",
    qualifications: "",
  });

  useEffect(() => {
    if (!hydrated) return;
    if (!currentUser) {
      router.replace("/login");
      return;
    }
    if (currentUser.role === "employee") {
      router.replace("/profile");
      return;
    }
    if (currentUser.role === "admin") {
      router.replace("/admin");
    }
  }, [hydrated, currentUser, router]);

  const myPostings = useMemo(() => {
    if (!currentUser || currentUser.role !== "employer") return [];
    return employerPostings.filter((p) => p.employerId === currentUser.id);
  }, [employerPostings, currentUser]);
  if (!hydrated || !currentUser || currentUser.role !== "employer") {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20">
        <div className="h-44 animate-pulse rounded-2xl bg-[var(--surface)]" />
      </div>
    );
  }

  const approved = currentUser.approvalStatus === "approved";
  const pending = currentUser.approvalStatus === "pending";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!currentUser || currentUser.role !== "employer") {
      setError("Employer account not found.");
      return;
    }

    const salaryMin = Number(form.salaryMin);
    const salaryMax = Number(form.salaryMax);
    if (!Number.isFinite(salaryMin) || !Number.isFinite(salaryMax)) {
      setError("Salary values must be valid numbers.");
      return;
    }
    if (salaryMin > salaryMax) {
      setError("Minimum salary cannot be greater than maximum salary.");
      return;
    }

    const result = createEmployerPosting(currentUser.id, {
      title: form.title.trim(),
      location: form.location.trim(),
      employmentType: form.employmentType,
      workMode: form.workMode,
      salaryMin,
      salaryMax,
      summary: form.summary.trim(),
      skills: splitLines(form.skills),
      responsibilities: splitLines(form.responsibilities),
      qualifications: splitLines(form.qualifications),
    });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setSuccess("Job listing published for employees.");
    setForm((prev) => ({
      ...prev,
      title: "",
      summary: "",
      skills: "",
      responsibilities: "",
      qualifications: "",
    }));
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-8">
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--chip-bg)] text-[var(--accent)]">
            <Building2 className="h-6 w-6" aria-hidden />
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            {currentUser.companyName}
          </h1>
          <p className="mt-1 text-[var(--muted)]">
            {currentUser.companyLocation} · {currentUser.industry}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            router.push("/login");
          }}
          className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted-bg)]"
        >
          Sign out
        </button>
      </header>

      {justRegistered && pending ? (
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900/40 dark:bg-amber-950/35 dark:text-amber-100">
          Registration received. Your account will appear in the administrator
          queue until it is approved.
        </div>
      ) : null}

      <section className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Post a job listing
        </h2>
        {!approved ? (
          <p
            className={`mt-3 text-sm leading-relaxed ${
              currentUser.approvalStatus === "rejected"
                ? "text-red-700 dark:text-red-300"
                : "text-[var(--muted)]"
            }`}
          >
            {currentUser.approvalStatus === "rejected"
              ? "Your employer account is rejected. Contact admin before posting."
              : "Your account is pending approval. Posting will be unlocked after admin approval."}
          </p>
        ) : (
          <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
            {error ? (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                {error}
              </p>
            ) : null}
            {success ? (
              <p className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                <CheckCircle2 className="h-4 w-4" aria-hidden />
                {success}
              </p>
            ) : null}

            <div>
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Job title
              </label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]">
                  Location
                </label>
                <input
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]">
                  Work mode
                </label>
                <select
                  value={form.workMode}
                  onChange={(e) =>
                    setForm({ ...form, workMode: e.target.value as typeof form.workMode })
                  }
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
                >
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="onsite">On-site</option>
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]">
                  Employment type
                </label>
                <select
                  value={form.employmentType}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      employmentType: e.target.value as typeof form.employmentType,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
                >
                  <option value="full_time">Full-time</option>
                  <option value="part_time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="internship">Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]">
                  Salary min (USD)
                </label>
                <input
                  type="number"
                  required
                  value={form.salaryMin}
                  onChange={(e) => setForm({ ...form, salaryMin: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]">
                  Salary max (USD)
                </label>
                <input
                  type="number"
                  required
                  value={form.salaryMax}
                  onChange={(e) => setForm({ ...form, salaryMax: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Job summary
              </label>
              <textarea
                required
                rows={3}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Skills (one per line)
              </label>
              <textarea
                rows={3}
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Responsibilities (one per line)
              </label>
              <textarea
                rows={4}
                value={form.responsibilities}
                onChange={(e) =>
                  setForm({ ...form, responsibilities: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Qualifications (one per line)
              </label>
              <textarea
                rows={4}
                value={form.qualifications}
                onChange={(e) =>
                  setForm({ ...form, qualifications: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Publish listing
            </button>
          </form>
        )}
      </section>

      <section className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Your posted listings ({myPostings.length})
        </h2>
        {myPostings.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--muted)]">
            No postings yet.
          </p>
        ) : (
          <ul className="mt-4 grid gap-3">
            {myPostings.map((job) => (
              <li
                key={job.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <p className="font-semibold text-[var(--foreground)]">{job.title}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {employmentLabel(job.employmentType)} · {job.location} ·{" "}
                  {job.workMode}
                </p>
                <p className="mt-1 text-sm text-[var(--foreground)]">
                  {formatSalaryRange(job.salaryMin, job.salaryMax, "USD")} / yr
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Applicants for your jobs
        </h2>
        {myPostings.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--muted)]">
            Publish at least one listing to receive applications.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            {myPostings.map((posting) => {
              const applicants = employerPostingApplications.filter(
                (a) => a.postingId === posting.id,
              );
              return (
                <div
                  key={posting.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <p className="font-semibold text-[var(--foreground)]">
                    {posting.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Applicants: {applicants.length}
                  </p>
                  {applicants.length === 0 ? (
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      No applications yet.
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-2">
                      {applicants.map((app) => (
                        <li
                          key={app.id}
                          className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-3"
                        >
                          <p className="font-medium text-[var(--foreground)]">
                            {app.applicantName}
                          </p>
                          <p className="text-sm text-[var(--muted)]">
                            {app.applicantEmail} · {app.applicantLocation}
                          </p>
                          <p className="mt-1 text-xs text-[var(--muted)]">
                            Applied{" "}
                            {new Date(app.appliedAt).toLocaleString(undefined, {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function EmployerPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20">
          <div className="h-44 animate-pulse rounded-2xl bg-[var(--surface)]" />
        </div>
      }
    >
      <EmployerHomeContent />
    </Suspense>
  );
}
