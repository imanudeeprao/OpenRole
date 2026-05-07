import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { companies } from "@/data/companies";
import { getJobsByCompanyId } from "@/lib/jobs";

export const metadata: Metadata = {
  title: "Companies",
  description: "Explore hiring organizations on OpenRole.",
};

export default function CompaniesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
          Companies hiring now
        </h1>
        <p className="mt-2 text-[var(--muted)]">
          Click through for mission, size, and open roles. Sample data showcases
          how a full directory could feel.
        </p>
      </header>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        {companies.map((c) => {
          const open = getJobsByCompanyId(c.id).length;
          return (
            <li key={c.id}>
              <Link
                href={`/companies/${c.slug}`}
                className="group block h-full rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm transition hover:border-[color-mix(in_oklab,var(--accent)_35%,var(--border))] hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-4">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-semibold text-white shadow-inner"
                      style={{
                        background: `linear-gradient(135deg, var(--accent), color-mix(in oklab, var(--accent) 68%, #0f172a))`,
                      }}
                      aria-hidden
                    >
                      {c.logoLetter}
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)]">
                        {c.name}
                      </h2>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {c.industry}
                      </p>
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-[var(--muted)]">
                        <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                        {c.hq}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[var(--muted)] transition group-hover:text-[var(--accent)]"
                    aria-hidden
                  />
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
                  {c.description}
                </p>
                <p className="mt-4 text-sm font-semibold text-[var(--foreground)]">
                  {open} open role{open === 1 ? "" : "s"}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
