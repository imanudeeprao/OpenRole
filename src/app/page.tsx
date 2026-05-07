import Link from "next/link";
import { ArrowRight, Building2, Sparkles, Target } from "lucide-react";
import { JobCard } from "@/components/jobs/job-card";
import { getAllJobsWithCompanies } from "@/lib/jobs";
import { companies } from "@/data/companies";

export default function HomePage() {
  const featured = getAllJobsWithCompanies().slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--card)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            background:
              "radial-gradient(900px 420px at 10% -10%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 55%), radial-gradient(700px 380px at 90% 0%, color-mix(in oklab, #22d3ee 18%, transparent), transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[color-mix(in_oklab,var(--card)_70%,transparent)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted)] backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden />
            Hiring, simplified
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            The job board that respects your time
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            Search curated roles, dig into company context, and keep
            applications organized—without the noise of a generic feed.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card)]"
            >
              Browse open roles
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] shadow-sm transition hover:border-[color-mix(in_oklab,var(--accent)_35%,var(--border))]"
            >
              Register — employee or employer
            </Link>
            <Link
              href="/companies"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[color-mix(in_oklab,var(--card)_55%,transparent)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] backdrop-blur transition hover:border-[var(--border-strong)]"
            >
              Explore companies
            </Link>
          </div>
          <dl className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_70%,transparent)] p-5">
              <dt className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                <Target className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                Role-first search
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Filter by work mode, job type, and compensation bands that
                actually match how you work.
              </dd>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_70%,transparent)] p-5">
              <dt className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                <Building2 className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                Company context
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {companies.length} sample organizations with missions, size,
                and HQ so you can choose culture—not just a title.
              </dd>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_70%,transparent)] p-5">
              <dt className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                Workspace
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Employees can register and save progress in-browser; employers
                go through lightweight approval before publishing roles.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Fresh roles worth a look
            </h2>
            <p className="mt-2 max-w-2xl text-[var(--muted)]">
              Hand-picked highlights from the full catalog—updated with sample
              postings.
            </p>
          </div>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            View all jobs
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {featured.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>
    </>
  );
}
