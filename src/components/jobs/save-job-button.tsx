"use client";

import { Bookmark } from "lucide-react";
import { useJobPortfolio } from "@/context/job-portfolio";

export function SaveJobButton({ jobId }: { jobId: string }) {
  const { hydrated, isSaved, toggleSave } = useJobPortfolio();
  const saved = isSaved(jobId);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSave(jobId);
      }}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card)] ${
        saved
          ? "border-[color-mix(in_oklab,var(--accent)_40%,var(--border))] bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] text-[var(--accent)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
      }`}
      aria-pressed={saved}
      title={saved ? "Remove from saved" : "Save job"}
      disabled={!hydrated}
    >
      <Bookmark
        className={`h-4 w-4 ${saved ? "fill-current" : ""}`}
        aria-hidden
      />
      <span className="hidden sm:inline">{saved ? "Saved" : "Save"}</span>
    </button>
  );
}
