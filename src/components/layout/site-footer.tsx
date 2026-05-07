import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold text-[var(--foreground)]">
            OpenRole
          </p>
          <p className="mt-1 max-w-md text-sm text-[var(--muted)]">
            A demo job marketplace: discover roles, follow companies, and manage
            applications in one workspace. Data is sample content for
            illustration.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link
            href="/jobs"
            className="text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            Browse jobs
          </Link>
          <Link
            href="/companies"
            className="text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            Companies
          </Link>
          <Link
            href="/profile"
            className="text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            Profile
          </Link>
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} OpenRole demo. Built with Next.js.
      </div>
    </footer>
  );
}
