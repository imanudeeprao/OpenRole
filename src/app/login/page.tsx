"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthShell, inputClass, labelClass } from "@/components/auth/auth-shell";
import { useAuth } from "@/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { hydrated, loginPublic } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = loginPublic(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    if (res.user.role === "employer") {
      router.push("/employer");
    } else if (res.user.role === "employee") {
      router.push("/profile");
    } else {
      router.push("/jobs");
    }
    router.refresh();
  }

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24">
        <div className="h-48 animate-pulse rounded-2xl bg-[var(--surface)]" />
      </div>
    );
  }

  return (
    <AuthShell
      title="Sign in or create account"
      subtitle="Employees and employers use this entry point. You can browse jobs without an account, but applying requires an employee account."
      footer={
        <p className="text-sm text-[var(--muted)]">
          Need administrator access? Use{" "}
          <Link
            href="/admin/login"
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            admin portal
          </Link>
        </p>
      }
    >
      <div className="space-y-8">
        <form className="space-y-5" onSubmit={onSubmit}>
          {error ? (
            <p
              className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
              role="alert"
            >
              {error}
            </p>
          ) : null}
          <div>
            <label htmlFor="login-email" className={labelClass}>
              Email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={inputClass}
              value={email}
              onChange={(ev) => setEmail(ev.target.value)}
            />
          </div>
          <div>
            <label htmlFor="login-password" className={labelClass}>
              Password
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className={inputClass}
              value={password}
              onChange={(ev) => setPassword(ev.target.value)}
            />
            <div className="mt-2 text-right">
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            Sign in
          </button>
        </form>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            Create account
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Pick your path to get started:
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Link
              href="/register/employee"
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm font-semibold text-[var(--foreground)] hover:border-[var(--accent)]"
            >
              Employee account
            </Link>
            <Link
              href="/register/employer"
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm font-semibold text-[var(--foreground)] hover:border-[var(--accent)]"
            >
              Employer account
            </Link>
          </div>
        </div>
      </div>
    </AuthShell>
  );
}
