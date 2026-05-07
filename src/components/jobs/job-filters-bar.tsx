"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { useCallback, useMemo, useTransition } from "react";

const arrangements = [
  { value: "all", label: "All work modes" },
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "On-site" },
] as const;

const types = [
  { value: "all", label: "All job types" },
  { value: "full_time", label: "Full-time" },
  { value: "contract", label: "Contract" },
  { value: "part_time", label: "Part-time" },
  { value: "internship", label: "Internship" },
] as const;

const salaryFloors = [
  { value: "", label: "Any salary" },
  { value: "120000", label: "$120k+" },
  { value: "150000", label: "$150k+" },
  { value: "180000", label: "$180k+" },
];

export function JobFiltersBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const q = searchParams.get("q") ?? "";
  const arrangement = searchParams.get("arrangement") ?? "all";
  const type = searchParams.get("type") ?? "all";
  const minSalary = searchParams.get("minSalary") ?? "";

  const buildHref = useCallback(
    (next: Record<string, string | undefined>) => {
      const p = new URLSearchParams(searchParams.toString());
      for (const [k, v] of Object.entries(next)) {
        if (v === undefined || v === "" || v === "all") {
          p.delete(k);
        } else {
          p.set(k, v);
        }
      }
      const qs = p.toString();
      return qs ? `/jobs?${qs}` : "/jobs";
    },
    [searchParams],
  );

  const hrefFor = useMemo(
    () => ({
      arrangement: (v: string) => buildHref({ arrangement: v === "all" ? undefined : v }),
      type: (v: string) => buildHref({ type: v === "all" ? undefined : v }),
      minSalary: (v: string) =>
        buildHref({ minSalary: v || undefined }),
      q: (value: string) => buildHref({ q: value.trim() || undefined }),
    }),
    [buildHref],
  );

  function navigate(href: string) {
    startTransition(() => {
      router.push(href);
    });
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="relative flex-1">
          <label htmlFor="job-search" className="sr-only">
            Search jobs
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
            aria-hidden
          />
          <input
            id="job-search"
            name="q"
            defaultValue={q}
            placeholder="Role, skill, or company"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-2.5 pl-10 pr-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                navigate(hrefFor.q((e.target as HTMLInputElement).value));
              }
            }}
          />
        </div>
        <div className="grid flex-1 gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="filter-arrangement"
              className="mb-1 block text-xs font-medium text-[var(--muted)]"
            >
              Work mode
            </label>
            <div className="relative">
              <SlidersHorizontal
                className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)] sm:hidden"
                aria-hidden
              />
              <select
                id="filter-arrangement"
                className="w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--background)] py-2.5 pl-3 pr-8 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)] sm:pl-3"
                value={arrangement}
                disabled={pending}
                onChange={(e) => navigate(hrefFor.arrangement(e.target.value))}
              >
                {arrangements.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label
              htmlFor="filter-type"
              className="mb-1 block text-xs font-medium text-[var(--muted)]"
            >
              Job type
            </label>
            <select
              id="filter-type"
              className="w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--background)] py-2.5 pl-3 pr-8 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
              value={type}
              disabled={pending}
              onChange={(e) => navigate(hrefFor.type(e.target.value))}
            >
              {types.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="filter-salary"
              className="mb-1 block text-xs font-medium text-[var(--muted)]"
            >
              Compensation
            </label>
            <select
              id="filter-salary"
              className="w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--background)] py-2.5 pl-3 pr-8 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
              value={minSalary}
              disabled={pending}
              onChange={(e) =>
                navigate(hrefFor.minSalary(e.target.value))
              }
            >
              {salaryFloors.map((o) => (
                <option key={o.value || "any"} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {pending ? (
        <p className="mt-3 text-xs text-[var(--muted)]">Updating results…</p>
      ) : null}
    </div>
  );
}
