import { Suspense } from "react";
import type { Metadata } from "next";
import { JobCard } from "@/components/jobs/job-card";
import { EmployerPostingsList } from "@/components/jobs/employer-postings-list";
import { JobFiltersBar } from "@/components/jobs/job-filters-bar";
import {
  filterJobs,
  getAllJobsWithCompanies,
} from "@/lib/jobs";
import type { EmploymentType, WorkArrangement } from "@/types";

export const metadata: Metadata = {
  title: "Jobs",
  description: "Search and filter open roles across sample companies.",
};

function parseParam(sp: Record<string, string | string[] | undefined>, key: string) {
  const v = sp[key];
  return typeof v === "string" ? v : undefined;
}

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = parseParam(sp, "q");
  const arrangement = parseParam(sp, "arrangement");
  const type = parseParam(sp, "type");
  const minSalaryRaw = parseParam(sp, "minSalary");
  const minSalary =
    minSalaryRaw != null && minSalaryRaw !== ""
      ? Number(minSalaryRaw)
      : undefined;

  const all = getAllJobsWithCompanies();
  const filtered = filterJobs(all, {
    q,
    arrangement: (arrangement as WorkArrangement | "all" | undefined) ?? "all",
    type: (type as EmploymentType | "all" | undefined) ?? "all",
    minSalary: Number.isFinite(minSalary) ? minSalary : undefined,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
          Find your next role
        </h1>
        <p className="mt-2 text-[var(--muted)]">
          {filtered.length} role
          {filtered.length === 1 ? "" : "s"} match your filters. Tune keywords
          or narrow work mode to focus results.
        </p>
      </header>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="h-36 animate-pulse rounded-2xl bg-[var(--surface)]" />
          }
        >
          <JobFiltersBar />
        </Suspense>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {filtered.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      <EmployerPostingsList />

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-12 text-center text-[var(--muted)]">
          No jobs match these filters. Try clearing salary floor or switching
          work mode.
        </p>
      ) : null}
    </div>
  );
}
