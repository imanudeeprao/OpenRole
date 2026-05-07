"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthShell, inputClass, labelClass } from "@/components/auth/auth-shell";
import { useAuth } from "@/context/auth-context";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { hydrated, resetPublicPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const res = resetPublicPassword(email, newPassword);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    setSuccess("Password updated. You can now sign in.");
    setTimeout(() => {
      router.push("/login");
    }, 900);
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
      title="Forgot password"
      subtitle="Reset password for employee or employer accounts."
      footer={
        <p className="text-sm text-[var(--muted)]">
          Remembered it?{" "}
          <Link
            href="/login"
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            Back to sign in
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={onSubmit}>
        {error ? (
          <p
            className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
            role="alert"
          >
            {error}
          </p>
        ) : null}
        {success ? (
          <p
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
            role="status"
          >
            {success}
          </p>
        ) : null}
        <div>
          <label htmlFor="fp-email" className={labelClass}>
            Account email
          </label>
          <input
            id="fp-email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
          />
        </div>
        <div>
          <label htmlFor="fp-new" className={labelClass}>
            New password
          </label>
          <input
            id="fp-new"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            className={inputClass}
            value={newPassword}
            onChange={(ev) => setNewPassword(ev.target.value)}
          />
        </div>
        <div>
          <label htmlFor="fp-confirm" className={labelClass}>
            Confirm new password
          </label>
          <input
            id="fp-confirm"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            className={inputClass}
            value={confirmPassword}
            onChange={(ev) => setConfirmPassword(ev.target.value)}
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        >
          Reset password
        </button>
      </form>
    </AuthShell>
  );
}
