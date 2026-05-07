export type WorkArrangement = "remote" | "hybrid" | "onsite";

export type EmploymentType = "full_time" | "contract" | "part_time" | "internship";

export type Company = {
  id: string;
  slug: string;
  name: string;
  logoLetter: string;
  industry: string;
  size: string;
  hq: string;
  description: string;
  website: string;
  founded: number;
};

export type Job = {
  id: string;
  title: string;
  companyId: string;
  location: string;
  arrangement: WorkArrangement;
  type: EmploymentType;
  salaryMin: number;
  salaryMax: number;
  salaryCurrency: "USD";
  postedAt: string;
  skills: string[];
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
};

export type JobWithCompany = Job & { company: Company };

export type ApplicationRecord = {
  jobId: string;
  appliedAt: string;
  status: "submitted" | "reviewing" | "interview";
};
