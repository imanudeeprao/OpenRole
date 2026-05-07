"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell, inputClass, labelClass } from "@/components/auth/auth-shell";
import { useAuth } from "@/context/auth-context";

export default function RegisterEmployerPage() {
  const router = useRouter();
  const { hydrated, registerEmployer } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    contactName: "",
    email: "",
    phone: "",
    companyName: "",
    companyLocation: "",
    industry: "",
    companyBlurb: "",
    password: "",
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
      title="Employer registration"
      subtitle="Provide company and recruiter contact details. Publishing jobs stays disabled until an administrator approves your organization."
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
          const res = registerEmployer({
            email: form.email,
            password: form.password,
            contactName: form.contactName,
            phone: form.phone,
            companyName: form.companyName,
            companyLocation: form.companyLocation,
            industry: form.industry || "General",
            companyBlurb: form.companyBlurb,
          });
          if (!res.ok) {
            setError(res.error);
            return;
          }
          router.push("/employer?registered=1");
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
          <label htmlFor="org-name" className={labelClass}>
            Company name
          </label>
          <input
            id="org-name"
            required
            className={inputClass}
            value={form.companyName}
            onChange={(ev) =>
              setForm((f) => ({ ...f, companyName: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="org-loc" className={labelClass}>
            Company location (HQ or primary office)
          </label>
          <input
            id="org-loc"
            required
            className={inputClass}
            value={form.companyLocation}
            onChange={(ev) =>
              setForm((f) => ({ ...f, companyLocation: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="org-industry" className={labelClass}>
            Industry
          </label>
          <input
            id="org-industry"
            className={inputClass}
            placeholder="e.g. Fintech, Healthtech"
            value={form.industry}
            onChange={(ev) =>
              setForm((f) => ({ ...f, industry: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="org-blurb" className={labelClass}>
            Briefly describe what you hire for (2–4 sentences)
          </label>
          <textarea
            id="org-blurb"
            required
            rows={4}
            placeholder="Team size, stack, culture, and types of roles you plan to post."
            className={inputClass}
            value={form.companyBlurb}
            onChange={(ev) =>
              setForm((f) => ({ ...f, companyBlurb: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="org-contact" className={labelClass}>
            Primary contact name
          </label>
          <input
            id="org-contact"
            required
            className={inputClass}
            value={form.contactName}
            onChange={(ev) =>
              setForm((f) => ({ ...f, contactName: ev.target.value }))
            }
          />
        </div>
        <div>
          <label htmlFor="org-email" className={labelClass}>
            Work email
          </label>
          <input
            id="org-email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            value={form.email}
            onChange={(ev) => setForm((f) => ({ ...f, email: ev.target.value }))}
          />
        </div>
        <div>
          <label htmlFor="org-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="org-phone"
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
          <label htmlFor="org-password" className={labelClass}>
            Password
          </label>
          <input
            id="org-password"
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
            Demo only: credentials stay in browser storage only.
          </p>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        >
          Submit registration
        </button>
      </form>
    </AuthShell>
  );
}
