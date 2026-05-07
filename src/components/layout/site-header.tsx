"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  LayoutDashboard,
  LogIn,
  LogOut,
  Search,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";

const links = [
  { href: "/jobs", label: "Find jobs", icon: Search },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/profile", label: "My workspace", icon: LayoutDashboard },
];

export function SiteHeader() {
  const router = useRouter();
  const { hydrated, currentUser, logout } = useAuth();
  const isEmployerOnly = hydrated && currentUser?.role === "employer";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-semibold tracking-tight text-[var(--foreground)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-white shadow-sm">
            <Briefcase className="h-4 w-4" aria-hidden />
          </span>
          <span className="hidden sm:inline">OpenRole</span>
        </Link>
        <nav
          className="flex flex-1 items-center justify-end gap-0.5 sm:gap-1 md:justify-center md:gap-2"
          aria-label="Main"
        >
          {isEmployerOnly ? (
            <Link
              href="/employer"
              className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-[var(--accent)] transition hover:bg-[var(--muted-bg)] sm:px-2.5 md:px-3"
            >
              <Building2 className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
              <span className="hidden md:inline">Employer dashboard</span>
            </Link>
          ) : (
            links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium text-[var(--muted)] transition hover:bg-[var(--muted-bg)] hover:text-[var(--foreground)] sm:px-2.5 md:px-3"
              >
                <Icon className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
                <span className="hidden md:inline">{label}</span>
              </Link>
            ))
          )}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {hydrated && currentUser && currentUser.role === "employer" ? (
            <Link
              href="/employer"
              className="hidden rounded-lg px-2 py-2 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--muted-bg)] md:hidden"
            >
              Employer
            </Link>
          ) : null}
          {!hydrated ? (
            <span className="h-8 w-20 animate-pulse rounded-lg bg-[var(--surface)]" />
          ) : currentUser ? (
            <div className="flex items-center gap-2">
              <span className="hidden max-w-[8rem] truncate text-xs font-medium text-[var(--muted)] lg:inline">
                {currentUser.role === "employee"
                  ? currentUser.fullName
                  : currentUser.role === "employer"
                    ? currentUser.contactName
                    : currentUser.fullName}
              </span>
              <button
                type="button"
                onClick={() => {
                  logout();
                  router.refresh();
                }}
                className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-medium text-[var(--muted)] hover:bg-[var(--muted-bg)] hover:text-[var(--foreground)]"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" aria-hidden />
                <span className="hidden sm:inline">Out</span>
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted-bg)] sm:gap-1.5 sm:px-3"
              >
                <LogIn className="h-4 w-4 shrink-0" aria-hidden />
                <span className="hidden sm:inline">Sign in</span>
              </Link>
              <Link
                href="/register"
                className="flex items-center gap-1 rounded-lg bg-[var(--accent)] px-2 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95 sm:gap-1.5 sm:px-3"
              >
                <UserPlus className="h-4 w-4 shrink-0" aria-hidden />
                <span className="hidden sm:inline">Register</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
