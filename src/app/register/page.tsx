import Link from "next/link";
import type { Metadata } from "next";
import { Building2, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Register",
  description: "Create an employee or employer account on OpenRole.",
};

export default function RegisterLandingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
        Create your account
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        Choose how you will use OpenRole. Employer accounts require
        administrator approval before you can publish jobs.
      </p>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        <li>
          <Link
            href="/register/employee"
            className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm transition hover:border-[color-mix(in_oklab,var(--accent)_35%,var(--border))] hover:shadow-md"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--chip-bg)] text-[var(--accent)]">
              <User className="h-5 w-5" aria-hidden />
            </span>
            <span className="mt-4 text-lg font-semibold text-[var(--foreground)]">
              I am hiring for myself
            </span>
            <span className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              Job seeker: profile, background, and contact so you can apply with
              Easy Apply.
            </span>
            <span className="mt-4 text-sm font-semibold text-[var(--accent)]">
              Register as employee →
            </span>
          </Link>
        </li>
        <li>
          <Link
            href="/register/employer"
            className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm transition hover:border-[color-mix(in_oklab,var(--accent)_35%,var(--border))] hover:shadow-md"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--chip-bg)] text-[var(--accent)]">
              <Building2 className="h-5 w-5" aria-hidden />
            </span>
            <span className="mt-4 text-lg font-semibold text-[var(--foreground)]">
              I represent a company
            </span>
            <span className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              Employer: company and contact details. An admin will approve your
              account before jobs go live.
            </span>
            <span className="mt-4 text-sm font-semibold text-[var(--accent)]">
              Register as employer →
            </span>
          </Link>
        </li>
      </ul>

      <p className="mt-10 text-center text-sm text-[var(--muted)]">
        Already registered?{" "}
        <Link
          href="/login"
          className="font-semibold text-[var(--accent)] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
