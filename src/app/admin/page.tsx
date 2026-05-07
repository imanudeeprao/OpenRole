"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeftRight, Shield } from "lucide-react";
import { ADMIN_SEED_EMAIL, ADMIN_SEED_PASSWORD } from "@/lib/auth-storage";
import { useAuth } from "@/context/auth-context";

export default function AdminDashboardPage() {
  const {
    hydrated,
    currentUser,
    users,
    pendingEmployers,
    approveEmployer,
    rejectEmployer,
    logout,
  } = useAuth();
  const [activeTab, setActiveTab] = useState<"pending" | "approved">("pending");

  const approvedEmployers = useMemo(
    () =>
      users.filter(
        (u): u is Extract<(typeof users)[number], { role: "employer" }> =>
          u.role === "employer" && u.approvalStatus === "approved",
      ),
    [users],
  );

  if (!hydrated || !currentUser || currentUser.role !== "admin") {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20">
        <div className="h-48 animate-pulse rounded-2xl bg-[var(--surface)]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-8">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
            <Shield className="h-4 w-4" aria-hidden />
            Admin console
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Employer approvals
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
            Review new employer registrations before they can post jobs on the
            marketplace. Credentials for this demo are stored only in browser
            local storage—there is no server.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => logout()}
            className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted-bg)]"
          >
            Sign out
          </button>
          <Link
            href="/jobs"
            className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
          >
            View site
          </Link>
        </div>
      </div>

      <section className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
          Demo bootstrap account
        </h2>
        <p className="mt-2 text-sm text-[var(--foreground)]">
          Seeded administrator (first browser visit creates this if missing):
        </p>
        <dl className="mt-3 grid gap-2 font-mono text-xs text-[var(--muted)] sm:text-sm">
          <div>
            <dt className="inline text-[var(--foreground)]">Email: </dt>
            <dd className="inline">{ADMIN_SEED_EMAIL}</dd>
          </div>
          <div>
            <dt className="inline text-[var(--foreground)]">Password: </dt>
            <dd className="inline">{ADMIN_SEED_PASSWORD}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("pending")}
            className={`rounded-xl px-3 py-2 text-sm font-semibold ${
              activeTab === "pending"
                ? "bg-[var(--foreground)] text-[var(--background)]"
                : "text-[var(--muted)] hover:bg-[var(--muted-bg)]"
            }`}
          >
            Pending approvals ({pendingEmployers.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("approved")}
            className={`rounded-xl px-3 py-2 text-sm font-semibold ${
              activeTab === "approved"
                ? "bg-[var(--foreground)] text-[var(--background)]"
                : "text-[var(--muted)] hover:bg-[var(--muted-bg)]"
            }`}
          >
            Enrolled employers ({approvedEmployers.length})
          </button>
        </div>

        {activeTab === "pending" ? (
          pendingEmployers.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-12 text-center text-sm text-[var(--muted)]">
              No employers waiting review.
            </p>
          ) : (
            <ul className="mt-6 grid gap-4">
              {pendingEmployers.map((org) => (
                <li
                  key={org.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="text-lg font-semibold text-[var(--foreground)]">
                        {org.companyName}
                      </p>
                      <p className="text-sm text-[var(--muted)]">
                        {org.industry} · {org.companyLocation}
                      </p>
                      <p className="mt-3 text-sm text-[var(--foreground)]">
                        <span className="text-[var(--muted)]">Contact: </span>
                        {org.contactName}
                        <br />
                        <span className="text-[var(--muted)]">Email: </span>
                        {org.email}
                        <br />
                        <span className="text-[var(--muted)]">Phone: </span>
                        {org.phone}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                        {org.companyBlurb}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => approveEmployer(org.id)}
                        className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => rejectEmployer(org.id)}
                        className="rounded-xl border border-red-200 bg-transparent px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/40"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : approvedEmployers.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-12 text-center text-sm text-[var(--muted)]">
            No approved employers yet.
          </p>
        ) : (
          <ul className="mt-6 grid gap-4">
            {approvedEmployers.map((org) => (
              <li
                key={org.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm"
              >
                <p className="text-lg font-semibold text-[var(--foreground)]">
                  {org.companyName}
                </p>
                <p className="text-sm text-[var(--muted)]">
                  {org.industry} · {org.companyLocation}
                </p>
                <p className="mt-3 text-sm text-[var(--foreground)]">
                  <span className="text-[var(--muted)]">Contact: </span>
                  {org.contactName}
                  <br />
                  <span className="text-[var(--muted)]">Email: </span>
                  {org.email}
                  <br />
                  <span className="text-[var(--muted)]">Phone: </span>
                  {org.phone}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {org.companyBlurb}
                </p>
                <p className="mt-3 text-xs text-[var(--muted)]">
                  Approved and enrolled.
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="mt-12 flex items-center gap-2 text-xs text-[var(--muted)]">
        <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden />
        Administrators never see a sign-in entry point on public pages—the URL
        is <code className="mx-1 rounded bg-[var(--surface)] px-1">/admin/login</code> only.
      </p>
    </div>
  );
}
