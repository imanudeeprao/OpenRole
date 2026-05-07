"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthShell, inputClass, labelClass } from "@/components/auth/auth-shell";
import { ADMIN_SEED_EMAIL } from "@/lib/auth-storage";
import { useAuth } from "@/context/auth-context";

export default function AdminLoginPage() {
  const router = useRouter();
  const { hydrated, loginAdmin, currentUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (hydrated && currentUser?.role === "admin") {
      router.replace("/admin");
    }
  }, [hydrated, currentUser, router]);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24">
        <div className="h-48 animate-pulse rounded-2xl bg-[var(--surface)]" />
      </div>
    );
  }

  return (
    <AuthShell
      title="Administrator sign in"
      subtitle="This page is not linked from employee or employer flows. Demo seed account is created on first visit."
      footer={
        <p className="text-xs text-[var(--muted)]">
          Demo identifier:{" "}
          <code className="rounded bg-[var(--surface)] px-1 py-0.5 text-[var(--foreground)]">
            {ADMIN_SEED_EMAIL}
          </code>
        </p>
      }
    >
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          setError(null);
          const res = loginAdmin(email, password);
          if (!res.ok) {
            setError(res.error);
            return;
          }
          router.push("/admin");
          router.refresh();
        }}
      >
        {error ? (
          <p
            className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
            role="alert"
          >
            {error}
          </p>
        ) : null}
        <div>
          <label htmlFor="adm-email" className={labelClass}>
            Email
          </label>
          <input
            id="adm-email"
            name="email"
            type="email"
            autoComplete="username"
            required
            className={inputClass}
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
          />
        </div>
        <div>
          <label htmlFor="adm-password" className={labelClass}>
            Password
          </label>
          <input
            id="adm-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClass}
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[var(--foreground)] px-4 py-3 text-sm font-semibold text-[var(--background)] shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        >
          Sign in as admin
        </button>
      </form>
    </AuthShell>
  );
}
