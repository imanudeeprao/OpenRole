import type {
  AuthSession,
  AuthUser,
  EmployeeAccount,
  EmployerPostingApplication,
  EmployerJobPosting,
} from "@/types/auth";

const USERS_KEY = "openrole_auth_users";
const SESSION_KEY = "openrole_auth_session";
const EMPLOYER_POSTINGS_KEY = "openrole_employer_postings";
const EMPLOYER_POSTING_APPS_KEY = "openrole_employer_posting_apps";

/** Demo bootstrap only. Replace with a secure backend before production. */
export const ADMIN_SEED_EMAIL = "admin@openrole.demo";
export const ADMIN_SEED_PASSWORD = "OpenRole-Admin-2026";

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function readUsers(): AuthUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as AuthUser[];
  } catch {
    return [];
  }
}

export function writeUsers(users: AuthUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function readSession(): AuthSession {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function writeSession(session: AuthSession) {
  if (session == null) {
    localStorage.removeItem(SESSION_KEY);
  } else {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

export function readEmployerPostings(): EmployerJobPosting[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(EMPLOYER_POSTINGS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as EmployerJobPosting[];
  } catch {
    return [];
  }
}

export function writeEmployerPostings(postings: EmployerJobPosting[]) {
  localStorage.setItem(EMPLOYER_POSTINGS_KEY, JSON.stringify(postings));
}

export function readEmployerPostingApplications(): EmployerPostingApplication[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(EMPLOYER_POSTING_APPS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as EmployerPostingApplication[];
  } catch {
    return [];
  }
}

export function writeEmployerPostingApplications(
  apps: EmployerPostingApplication[],
) {
  localStorage.setItem(EMPLOYER_POSTING_APPS_KEY, JSON.stringify(apps));
}

const PROFILE_KEY = "openrole_profile";

export type PortfolioProfileShape = {
  name: string;
  headline: string;
  location: string;
  email: string;
};

export function employeeToPortfolioShape(
  employee: EmployeeAccount,
): PortfolioProfileShape {
  const headlineSource = employee.professionalSummary.trim();
  const headline =
    headlineSource.length > 90
      ? `${headlineSource.slice(0, 87)}…`
      : headlineSource || "Job seeker on OpenRole";
  return {
    name: employee.fullName,
    headline,
    location: employee.location,
    email: employee.email,
  };
}

export function syncJobPortfolioProfile(employee: EmployeeAccount) {
  localStorage.setItem(
    PROFILE_KEY,
    JSON.stringify(employeeToPortfolioShape(employee)),
  );
}
