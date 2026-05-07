import { companies } from "@/data/companies";
import { jobs } from "@/data/jobs";
import type {
  Company,
  EmploymentType,
  Job,
  JobWithCompany,
  WorkArrangement,
} from "@/types";

const companyById = new Map<string, Company>(companies.map((c) => [c.id, c]));

export function jobWithCompany(job: Job): JobWithCompany {
  const company = companyById.get(job.companyId);
  if (!company) {
    throw new Error(`Missing company for job ${job.id}`);
  }
  return { ...job, company };
}

export function getAllJobsWithCompanies(): JobWithCompany[] {
  return jobs.map(jobWithCompany);
}

export function getJobById(id: string): JobWithCompany | undefined {
  const job = jobs.find((j) => j.id === id);
  if (!job) return undefined;
  return jobWithCompany(job);
}

export function getJobsByCompanyId(companyId: string): JobWithCompany[] {
  return jobs.filter((j) => j.companyId === companyId).map(jobWithCompany);
}

export type JobFilters = {
  q?: string;
  arrangement?: WorkArrangement | "all";
  type?: EmploymentType | "all";
  minSalary?: number;
};

export function filterJobs(
  list: JobWithCompany[],
  filters: JobFilters,
): JobWithCompany[] {
  let result = [...list];
  const q = filters.q?.trim().toLowerCase();
  if (q) {
    result = result.filter((j) => {
      const hay = [
        j.title,
        j.company.name,
        j.location,
        j.summary,
        ...j.skills,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }
  if (filters.arrangement && filters.arrangement !== "all") {
    result = result.filter((j) => j.arrangement === filters.arrangement);
  }
  if (filters.type && filters.type !== "all") {
    result = result.filter((j) => j.type === filters.type);
  }
  if (filters.minSalary != null && filters.minSalary > 0) {
    result = result.filter((j) => j.salaryMax >= filters.minSalary!);
  }
  return result;
}

export function formatSalaryRange(
  min: number,
  max: number,
  currency: string,
): string {
  if (min === max) {
    return `${formatMoney(min, currency)}`;
  }
  return `${formatMoney(min, currency)} – ${formatMoney(max, currency)}`;
}

function formatMoney(n: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(n);
}

export function arrangementLabel(a: WorkArrangement): string {
  switch (a) {
    case "remote":
      return "Remote";
    case "hybrid":
      return "Hybrid";
    case "onsite":
      return "On-site";
  }
}

export function employmentLabel(t: EmploymentType): string {
  switch (t) {
    case "full_time":
      return "Full-time";
    case "contract":
      return "Contract";
    case "part_time":
      return "Part-time";
    case "internship":
      return "Internship";
  }
}

export function relativePostedLabel(iso: string): string {
  const posted = new Date(iso);
  const now = new Date();
  const diffDays = Math.floor(
    (now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return posted.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
