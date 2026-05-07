"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/auth-context";

export function AdminChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { hydrated, currentUser } = useAuth();
  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    if (!hydrated || isLogin) return;
    if (!currentUser || currentUser.role !== "admin") {
      router.replace("/admin/login");
    }
  }, [hydrated, isLogin, currentUser, router]);

  if (!hydrated && !isLogin) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20">
        <div className="h-40 animate-pulse rounded-2xl bg-[var(--surface)]" />
      </div>
    );
  }

  if (
    hydrated &&
    !isLogin &&
    (!currentUser || currentUser.role !== "admin")
  ) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm text-[var(--muted)]">
        Redirecting…
      </div>
    );
  }

  return <>{children}</>;
}
