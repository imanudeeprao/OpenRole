export type EmployerApprovalStatus = "pending" | "approved" | "rejected";

export type EmployeeAccount = {
  id: string;
  role: "employee";
  email: string;
  password: string;
  fullName: string;
  phone: string;
  location: string;
  /** Short professional background / summary */
  professionalSummary: string;
  /** Two short answers about background */
  backgroundAnswer1: string;
  backgroundAnswer2: string;
  createdAt: string;
};

export type EmployerAccount = {
  id: string;
  role: "employer";
  email: string;
  password: string;
  contactName: string;
  phone: string;
  companyName: string;
  companyLocation: string;
  industry: string;
  /** Brief description for hiring context */
  companyBlurb: string;
  approvalStatus: EmployerApprovalStatus;
  createdAt: string;
};

export type AdminAccount = {
  id: string;
  role: "admin";
  email: string;
  password: string;
  fullName: string;
  createdAt: string;
};

export type EmployerJobPosting = {
  id: string;
  employerId: string;
  companyName: string;
  title: string;
  location: string;
  employmentType: "full_time" | "part_time" | "contract" | "internship";
  workMode: "remote" | "hybrid" | "onsite";
  salaryMin: number;
  salaryMax: number;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  skills: string[];
  createdAt: string;
};

export type EmployerPostingApplication = {
  id: string;
  postingId: string;
  employerId: string;
  applicantUserId: string;
  applicantName: string;
  applicantEmail: string;
  applicantLocation: string;
  appliedAt: string;
};

export type AuthUser = EmployeeAccount | EmployerAccount | AdminAccount;

export type AuthSession = {
  userId: string;
} | null;
