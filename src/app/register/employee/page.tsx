"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell, inputClass, labelClass } from "@/components/auth/auth-shell";
import { useAuth } from "@/context/auth-context";

export default function RegisterEmployeePage() {
  const router = useRouter();
  const { hydrated, registerEmployee } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    password: "",
    professionalSummary: "",
    backgroundAnswer1: "",
    backgroundAnswer2: "",
  });

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24">
        <div className="h-48 animate-pulse rounded-2xl bg-[var(--surface)]" />
      </div>
    );
  }

  return (
    <AuthShell
      title="Employee registration"
      subtitle="Tell us who you are and a bit about your background. This powers your applications and Easy Apply profile."
      footer={
        <p className="text-sm text-[var(--muted)]">
          <Link href="/register" className="text-[var(--accent)] hover:underline">
            ← Back
          </Link>
          {" · "}
          <Link href="/login" className="text-[var(--accent)] hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          setError(null);
          const res = registerEmployee({
            email: form.email,
            password: form.password,
            fullName: form.fullName,
            phone: form.phone,
            location: form.location,
            professionalSummary: form.professionalSummary,
            backgroundAnswer1: form.backgroundAnswer1,
            backgroundAnswer2: form.backgroundAnswer2,
          });
          if (!res.ok) {
            setError(res.error);
            return;
          }
          router.push("/profile");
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
          <label htmlFor="emp-name" className={labelClass}>
            Full name
          </label>
          <input
            id="emp-name"
            required
            className={inputClass}
            value={form.fullName}
            onChange={(ev) =>
              setForm((f) => ({ ...f, fullName: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="emp-email" className={labelClass}>
            Email
          </label>
          <input
            id="emp-email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            value={form.email}
            onChange={(ev) =>
              setForm((f) => ({ ...f, email: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="emp-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="emp-phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClass}
            value={form.phone}
            onChange={(ev) =>
              setForm((f) => ({ ...f, phone: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="emp-location" className={labelClass}>
            Location (city / region)
          </label>
          <input
            id="emp-location"
            required
            className={inputClass}
            value={form.location}
            onChange={(ev) =>
              setForm((f) => ({ ...f, location: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="emp-summary" className={labelClass}>
            Professional background
          </label>
          <textarea
            id="emp-summary"
            required
            rows={3}
            placeholder="Roles, skills, and what you are looking for next."
            className={inputClass}
            value={form.professionalSummary}
            onChange={(ev) =>
              setForm((f) => ({ ...f, professionalSummary: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="emp-q1" className={labelClass}>
            In one or two lines, what impact do you want your next role to
            have?
          </label>
          <textarea
            id="emp-q1"
            required
            rows={2}
            className={inputClass}
            value={form.backgroundAnswer1}
            onChange={(ev) =>
              setForm((f) => ({ ...f, backgroundAnswer1: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="emp-q2" className={labelClass}>
            In one or two lines, what should employers know about how you work?
          </label>
          <textarea
            id="emp-q2"
            required
            rows={2}
            className={inputClass}
            value={form.backgroundAnswer2}
            onChange={(ev) =>
              setForm((f) => ({ ...f, backgroundAnswer2: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="emp-password" className={labelClass}>
            Password
          </label>
          <input
            id="emp-password"
            type="password"
            required
            autoComplete="new-password"
            className={inputClass}
            value={form.password}
            onChange={(ev) =>
              setForm((f) => ({ ...f, password: ev.target.value }))
            }
          />
          <p className="mt-1 text-xs text-[var(--muted)]">
            Demo only: stored in your browser, not a real backend.
          </p>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        >
          Create employee account
        </button>
      </form>
    </AuthShell>
  );
}
