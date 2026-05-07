import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
        404
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-[var(--foreground)]">
        Page not found
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        The link may be outdated, or the listing was removed.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white"
      >
        Back to home
      </Link>
    </div>
  );
}
