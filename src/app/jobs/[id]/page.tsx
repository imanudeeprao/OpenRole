import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { ApplyPanel } from "@/components/jobs/apply-panel";
import { SaveJobButton } from "@/components/jobs/save-job-button";
import {
  arrangementLabel,
  employmentLabel,
  formatSalaryRange,
  getJobById,
  relativePostedLabel,
} from "@/lib/jobs";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) return { title: "Job not found" };
  return {
    title: job.title,
    description: job.summary,
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
        <article className="min-w-0 flex-1">
          <nav className="text-sm text-[var(--muted)]">
            <Link href="/jobs" className="hover:text-[var(--foreground)]">
              Jobs
            </Link>
            <span className="mx-2 text-[var(--border-strong)]">/</span>
            <span className="text-[var(--foreground)]">{job.title}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div className="flex gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl font-semibold text-white shadow-inner"
                style={{
                  background: `linear-gradient(135deg, var(--accent), color-mix(in oklab, var(--accent) 70%, #0f172a))`,
                }}
                aria-hidden
              >
                {job.company.logoLetter}
              </div>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                  {job.title}
                </h1>
                <p className="mt-1 text-lg text-[var(--muted)]">
                  <Link
                    href={`/companies/${job.company.slug}`}
                    className="font-medium text-[var(--foreground)] hover:text-[var(--accent)]"
                  >
                    {job.company.name}
                  </Link>
                  <span className="text-[var(--border-strong)]"> · </span>
                  {employmentLabel(job.type)}
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-4 w-4" aria-hidden />
                    {job.location}
                  </span>
                  <span>·</span>
                  <span>{arrangementLabel(job.arrangement)}</span>
                  <span>·</span>
                  <span>Posted {relativePostedLabel(job.postedAt)}</span>
                </p>
              </div>
            </div>
            <SaveJobButton jobId={job.id} />
          </div>

          <p className="mt-8 text-base leading-relaxed text-[var(--foreground)]">
            {job.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {job.skills.map((s) => (
              <span
                key={s}
                className="rounded-full bg-[var(--chip-bg)] px-3 py-1 text-sm font-medium text-[var(--chip-fg)]"
              >
                {s}
              </span>
            ))}
          </div>

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Responsibilities
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[var(--muted)]">
              {job.responsibilities.map((r) => (
                <li key={r} className="leading-relaxed">
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Qualifications
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[var(--muted)]">
              {job.qualifications.map((r) => (
                <li key={r} className="leading-relaxed">
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Benefits
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {job.benefits.map((b) => (
                <li
                  key={b}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--foreground)]"
                >
                  {b}
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="w-full shrink-0 lg:w-80">
          <div className="sticky top-20 space-y-5">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
              <p className="text-sm font-medium text-[var(--muted)]">
                Compensation
              </p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
                {formatSalaryRange(
                  job.salaryMin,
                  job.salaryMax,
                  job.salaryCurrency,
                )}
                <span className="ml-1 text-base font-normal text-[var(--muted)]">
                  / yr
                </span>
              </p>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Ranges are illustrative for this demo experience.
              </p>
            </div>
            <ApplyPanel jobId={job.id} />
          </div>
        </aside>
      </div>
    </div>
  );
}
