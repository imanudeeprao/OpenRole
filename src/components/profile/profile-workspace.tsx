"use client";

import Link from "next/link";
import {
  useMemo,
  useState,
  type ComponentType,
  type FormEvent,
} from "react";
import { Briefcase, Bookmark, UserCircle } from "lucide-react";
import { employeeToPortfolioShape } from "@/lib/auth-storage";
import { useAuth } from "@/context/auth-context";
import { useJobPortfolio } from "@/context/job-portfolio";
import {
  employmentLabel,
  getAllJobsWithCompanies,
  getJobById,
} from "@/lib/jobs";
import type { EmployeeAccount } from "@/types/auth";

type Tab = "profile" | "saved" | "applications";

type EmpDraft = Pick<
  EmployeeAccount,
  | "fullName"
  | "phone"
  | "location"
  | "professionalSummary"
  | "backgroundAnswer1"
  | "backgroundAnswer2"
>;

function employeeDraft(user: EmployeeAccount): EmpDraft {
  return {
    fullName: user.fullName,
    phone: user.phone,
    location: user.location,
    professionalSummary: user.professionalSummary,
    backgroundAnswer1: user.backgroundAnswer1,
    backgroundAnswer2: user.backgroundAnswer2,
  };
}

export function ProfileWorkspace() {
  const { hydrated: portfolioReady } = useJobPortfolio();
  const { hydrated: authReady } = useAuth();
  if (!portfolioReady || !authReady) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="h-64 animate-pulse rounded-2xl bg-[var(--surface)]" />
      </div>
    );
  }
  return <ProfileWorkspaceReady />;
}

function ProfileWorkspaceReady() {
  const { savedIds, applications, profile, updateProfile } =
    useJobPortfolio();
  const { currentUser, updateEmployeeProfile } = useAuth();
  const [tab, setTab] = useState<Tab>("profile");
  const [draft, setDraft] = useState(profile);
  const [empDraft, setEmpDraft] = useState<EmpDraft | null>(() =>
    currentUser?.role === "employee"
      ? employeeDraft(currentUser)
      : null,
  );

  const savedJobs = useMemo(() => {
    return savedIds
      .map((id) => getJobById(id))
      .filter(Boolean)
      .map((j) => j!);
  }, [savedIds]);

  const appliedJobs = useMemo(() => {
    return applications.map((a) => ({
      ...a,
      job: getJobById(a.jobId),
    }));
  }, [applications]);

  function saveGuestProfile(e: FormEvent) {
    e.preventDefault();
    updateProfile(draft);
  }

  function saveEmployeeProfile(e: FormEvent) {
    e.preventDefault();
    if (currentUser?.role !== "employee" || empDraft === null) return;
    updateEmployeeProfile(currentUser.id, empDraft);
    const merged: EmployeeAccount = { ...currentUser, ...empDraft };
    updateProfile(employeeToPortfolioShape(merged));
  }

  if (currentUser?.role === "employer") {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Employer account
          </h1>
          <p className="mt-2 text-[var(--muted)]">
            Hiring tools and approval status live on your recruiter dashboard—not
            the candidate workspace.
          </p>
        </header>
        <Link
          href="/employer"
          className="mt-8 inline-flex rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white"
        >
          Open employer dashboard
        </Link>
      </div>
    );
  }

  if (currentUser?.role === "admin") {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Administrator
          </h1>
          <p className="mt-2 text-[var(--muted)]">
            Approvals run in the private admin console—not from the candidate
            workspace.
          </p>
        </header>
        <Link
          href="/admin"
          className="mt-8 inline-flex rounded-xl bg-[var(--foreground)] px-5 py-3 text-sm font-semibold text-[var(--background)]"
        >
          Open admin console
        </Link>
      </div>
    );
  }

  const employee = currentUser?.role === "employee" ? currentUser : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
          My workspace
        </h1>
        <p className="mt-2 text-[var(--muted)]">
          {employee
            ? "Your signed-in applicant profile feeds Easy Apply."
            : "Saved roles and applications stay in this browser. Register as an employee to attach a hiring profile."}
        </p>
      </header>

      {!employee ? (
        <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)]">
          <Link href="/register" className="font-semibold text-[var(--accent)] hover:underline">
            Register as an employee
          </Link>{" "}
          or{" "}
          <Link href="/login" className="font-semibold text-[var(--accent)] hover:underline">
            sign in
          </Link>{" "}
          to unlock a fuller profile for applications.
        </div>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-2 border-b border-[var(--border)] pb-2">
        <TabButton
          active={tab === "profile"}
          onClick={() => {
            setTab("profile");
            setDraft(profile);
            if (currentUser?.role === "employee") {
              setEmpDraft(employeeDraft(currentUser));
            }
          }}
          icon={UserCircle}
          label="Profile"
        />
        <TabButton
          active={tab === "saved"}
          onClick={() => setTab("saved")}
          icon={Bookmark}
          label={`Saved (${savedJobs.length})`}
        />
        <TabButton
          active={tab === "applications"}
          onClick={() => setTab("applications")}
          icon={Briefcase}
          label={`Applications (${applications.length})`}
        />
      </div>

      <div className="mt-10">
        {tab === "profile" && employee && empDraft ? (
          <form
            onSubmit={saveEmployeeProfile}
            className="max-w-xl space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm"
          >
            <div>
              <label
                htmlFor="emp-p-name"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Full name
              </label>
              <input
                id="emp-p-name"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={empDraft.fullName}
                onChange={(e) =>
                  setEmpDraft({ ...empDraft, fullName: e.target.value })
                }
              />
            </div>
            <div>
              <label
                htmlFor="emp-p-email"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Email
              </label>
              <input
                id="emp-p-email"
                type="email"
                readOnly
                disabled
                className="mt-1 w-full cursor-not-allowed rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--muted)]"
                value={employee.email}
              />
            </div>
            <div>
              <label
                htmlFor="emp-p-phone"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Phone
              </label>
              <input
                id="emp-p-phone"
                type="tel"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={empDraft.phone}
                onChange={(e) =>
                  setEmpDraft({ ...empDraft, phone: e.target.value })
                }
              />
            </div>
            <div>
              <label
                htmlFor="emp-p-loc"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Location
              </label>
              <input
                id="emp-p-loc"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={empDraft.location}
                onChange={(e) =>
                  setEmpDraft({ ...empDraft, location: e.target.value })
                }
              />
            </div>
            <div>
              <label
                htmlFor="emp-p-sum"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Professional background
              </label>
              <textarea
                id="emp-p-sum"
                rows={4}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={empDraft.professionalSummary}
                onChange={(e) =>
                  setEmpDraft({
                    ...empDraft,
                    professionalSummary: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label
                htmlFor="emp-p-q1"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                What impact do you want your next role to have?
              </label>
              <textarea
                id="emp-p-q1"
                rows={2}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={empDraft.backgroundAnswer1}
                onChange={(e) =>
                  setEmpDraft({
                    ...empDraft,
                    backgroundAnswer1: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label
                htmlFor="emp-p-q2"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                What should employers know about how you work?
              </label>
              <textarea
                id="emp-p-q2"
                rows={2}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={empDraft.backgroundAnswer2}
                onChange={(e) =>
                  setEmpDraft({
                    ...empDraft,
                    backgroundAnswer2: e.target.value,
                  })
                }
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              Save profile
            </button>
          </form>
        ) : null}

        {tab === "profile" && !employee ? (
          <form
            onSubmit={saveGuestProfile}
            className="max-w-xl space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Name
              </label>
              <input
                id="name"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </div>
            <div>
              <label
                htmlFor="headline"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Headline
              </label>
              <input
                id="headline"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={draft.headline}
                onChange={(e) =>
                  setDraft({ ...draft, headline: e.target.value })
                }
              />
            </div>
            <div>
              <label
                htmlFor="location"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Location
              </label>
              <input
                id="location"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={draft.location}
                onChange={(e) =>
                  setDraft({ ...draft, location: e.target.value })
                }
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              Save local profile
            </button>
          </form>
        ) : null}

        {tab === "saved" ? (
          <ul className="grid gap-4">
            {savedJobs.length === 0 ? (
              <EmptyState
                title="No saved jobs yet"
                body="Bookmark roles from search results or job detail pages."
                action={{ href: "/jobs", label: "Browse jobs" }}
              />
            ) : null}
            {savedJobs.map((job) => (
              <li
                key={job.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <Link
                    href={`/jobs/${job.id}`}
                    className="text-lg font-semibold text-[var(--foreground)] hover:text-[var(--accent)]"
                  >
                    {job.title}
                  </Link>
                  <p className="text-sm text-[var(--muted)]">
                    {job.company.name} · {employmentLabel(job.type)}
                  </p>
                </div>
                <Link
                  href={`/jobs/${job.id}`}
                  className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--border-strong)]"
                >
                  View role
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        {tab === "applications" ? (
          <ul className="grid gap-4">
            {appliedJobs.length === 0 ? (
              <EmptyState
                title="No applications yet"
                body="Use Easy Apply on a job to add it here."
                action={{ href: "/jobs", label: "Find a role" }}
              />
            ) : null}
            {appliedJobs.map((row) =>
              row.job ? (
                <li
                  key={row.jobId}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <Link
                        href={`/jobs/${row.job.id}`}
                        className="text-lg font-semibold text-[var(--foreground)] hover:text-[var(--accent)]"
                      >
                        {row.job.title}
                      </Link>
                      <p className="text-sm text-[var(--muted)]">
                        {row.job.company.name}
                      </p>
                    </div>
                    <span className="inline-flex w-fit rounded-full bg-[var(--chip-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--chip-fg)]">
                      {row.status}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-[var(--muted)]">
                    Applied{" "}
                    {new Date(row.appliedAt).toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </li>
              ) : (
                <li
                  key={row.jobId}
                  className="rounded-2xl border border-dashed border-[var(--border)] p-5 text-sm text-[var(--muted)]"
                >
                  This job is no longer available (id {row.jobId}).
                </li>
              ),
            )}
          </ul>
        ) : null}
      </div>

      <section className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
          Browse more
        </h2>
        <p className="mt-2 text-sm text-[var(--foreground)]">
          {getAllJobsWithCompanies().length} total listings across{" "}
          {new Set(getAllJobsWithCompanies().map((j) => j.company.id)).size}{" "}
          organizations.
        </p>
      </section>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 ${
        active
          ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm ring-1 ring-[var(--border)]"
          : "text-[var(--muted)] hover:bg-[var(--muted-bg)] hover:text-[var(--foreground)]"
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
}

function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action: { href: string; label: string };
}) {
  return (
    <li className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-12 text-center">
      <p className="font-semibold text-[var(--foreground)]">{title}</p>
      <p className="mt-2 text-sm text-[var(--muted)]">{body}</p>
      <Link
        href={action.href}
        className="mt-4 inline-flex rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
      >
        {action.label}
      </Link>
    </li>
  );
}
