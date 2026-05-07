"use client";

import { AuthProvider } from "@/context/auth-context";
import { JobPortfolioProvider } from "@/context/job-portfolio";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <JobPortfolioProvider>{children}</JobPortfolioProvider>
    </AuthProvider>
  );
}
