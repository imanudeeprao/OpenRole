import Link from "next/link";
import { MapPin } from "lucide-react";
import type { JobWithCompany } from "@/types";
import {
  arrangementLabel,
  employmentLabel,
  formatSalaryRange,
  relativePostedLabel,
} from "@/lib/jobs";
import { SaveJobButton } from "@/components/jobs/save-job-button";

export function JobCard({ job }: { job: JobWithCompany }) {
  return (
    <article className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm transition hover:border-[color-mix(in_oklab,var(--accent)_35%,var(--border))] hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-semibold text-white shadow-inner"
            style={{
              background: `linear-gradient(135deg, var(--accent), color-mix(in oklab, var(--accent) 70%, #0f172a))`,
            }}
            aria-hidden
          >
            {job.company.logoLetter}
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold leading-snug tracking-tight text-[var(--foreground)]">
              <Link
                href={`/jobs/${job.id}`}
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card)]"
              >
                <span className="absolute inset-0 rounded-2xl" aria-hidden />
                {job.title}
              </Link>
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[var(--muted)]">
              <Link
                href={`/companies/${job.company.slug}`}
                className="relative z-20 hover:text-[var(--accent)]"
              >
                {job.company.name}
              </Link>
              <span className="text-[var(--border-strong)]"> · </span>
              <span>{employmentLabel(job.type)}</span>
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--muted)]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {job.location}
              </span>
              <span className="hidden sm:inline">·</span>
              <span>{arrangementLabel(job.arrangement)}</span>
              <span className="hidden sm:inline">·</span>
              <span>{relativePostedLabel(job.postedAt)}</span>
            </p>
          </div>
        </div>
        <div className="relative z-20 shrink-0">
          <SaveJobButton jobId={job.id} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <p className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
          {formatSalaryRange(
            job.salaryMin,
            job.salaryMax,
            job.salaryCurrency,
          )}
          <span className="ml-1 font-normal text-[var(--muted)]">/ yr</span>
        </p>
        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 4).map((s) => (
            <span
              key={s}
              className="rounded-md bg-[var(--chip-bg)] px-2 py-0.5 text-xs font-medium text-[var(--chip-fg)]"
            >
              {s}
            </span>
          ))}
          {job.skills.length > 4 ? (
            <span className="rounded-md px-2 py-0.5 text-xs text-[var(--muted)]">
              +{job.skills.length - 4}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
