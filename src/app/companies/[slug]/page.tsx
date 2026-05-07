import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink, MapPin } from "lucide-react";
import { JobCard } from "@/components/jobs/job-card";
import { getCompanyBySlug } from "@/data/companies";
import { getJobsByCompanyId } from "@/lib/jobs";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return { title: "Company" };
  return {
    title: company.name,
    description: company.description,
  };
}

export default async function CompanyDetailPage({ params }: Props) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const openRoles = getJobsByCompanyId(company.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-[var(--muted)]">
        <Link href="/companies" className="hover:text-[var(--foreground)]">
          Companies
        </Link>
        <span className="mx-2 text-[var(--border-strong)]">/</span>
        <span className="text-[var(--foreground)]">{company.name}</span>
      </nav>

      <header className="mt-6 flex flex-col gap-6 border-b border-[var(--border)] pb-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-semibold text-white shadow-inner"
            style={{
              background: `linear-gradient(135deg, var(--accent), color-mix(in oklab, var(--accent) 70%, #0f172a))`,
            }}
            aria-hidden
          >
            {company.logoLetter}
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              {company.name}
            </h1>
            <p className="mt-1 text-[var(--muted)]">{company.industry}</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4" aria-hidden />
                {company.hq}
              </span>
              <span>·</span>
              <span>{company.size} employees</span>
              <span>·</span>
              <span>Founded {company.founded}</span>
            </p>
          </div>
        </div>
        <a
          href={company.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--border-strong)]"
        >
          Website
          <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
      </header>

      <section className="mt-10 max-w-3xl">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          About
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
          {company.description}
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
          Open roles ({openRoles.length})
        </h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {openRoles.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
        {openRoles.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-12 text-center text-[var(--muted)]">
            No open roles right now. Check back later.
          </p>
        ) : null}
      </section>
    </div>
  );
}
