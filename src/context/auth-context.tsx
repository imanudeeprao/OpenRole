"use client";

import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AdminAccount,
  AuthSession,
  AuthUser,
  EmployeeAccount,
  EmployerAccount,
  EmployerPostingApplication,
  EmployerJobPosting,
} from "@/types/auth";
import {
  ADMIN_SEED_EMAIL,
  ADMIN_SEED_PASSWORD,
  normalizeEmail,
  readEmployerPostingApplications,
  readEmployerPostings,
  readSession,
  readUsers,
  syncJobPortfolioProfile,
  writeEmployerPostingApplications,
  writeEmployerPostings,
  writeSession,
  writeUsers,
} from "@/lib/auth-storage";

type RegisterEmployeeInput = Omit<
  EmployeeAccount,
  "id" | "role" | "createdAt"
>;

type RegisterEmployerInput = Omit<
  EmployerAccount,
  | "id"
  | "role"
  | "createdAt"
  | "approvalStatus"
>;

type CreateEmployerPostingInput = Omit<
  EmployerJobPosting,
  "id" | "employerId" | "companyName" | "createdAt"
>;

type AuthContextValue = {
  hydrated: boolean;
  users: AuthUser[];
  session: AuthSession;
  currentUser: AuthUser | null;
  registerEmployee: (
    data: RegisterEmployeeInput,
  ) => { ok: true } | { ok: false; error: string };
  registerEmployer: (
    data: RegisterEmployerInput,
  ) => { ok: true } | { ok: false; error: string };
  loginPublic: (
    email: string,
    password: string,
  ) =>
    | { ok: true; user: AuthUser }
    | {
        ok: false;
        error: string;
      };
  loginAdmin: (
    email: string,
    password: string,
  ) => { ok: true } | { ok: false; error: string };
  resetPublicPassword: (
    email: string,
    newPassword: string,
  ) => { ok: true } | { ok: false; error: string };
  employerPostings: EmployerJobPosting[];
  employerPostingApplications: EmployerPostingApplication[];
  createEmployerPosting: (
    employerId: string,
    input: CreateEmployerPostingInput,
  ) => { ok: true } | { ok: false; error: string };
  applyToEmployerPosting: (
    postingId: string,
  ) => { ok: true } | { ok: false; error: string };
  hasAppliedToEmployerPosting: (postingId: string, userId: string) => boolean;
  logout: () => void;
  approveEmployer: (employerId: string) => void;
  rejectEmployer: (employerId: string) => void;
  updateEmployeeProfile: (
    userId: string,
    patch: Partial<
      Pick<
        EmployeeAccount,
        | "fullName"
        | "phone"
        | "location"
        | "professionalSummary"
        | "backgroundAnswer1"
        | "backgroundAnswer2"
      >
    >,
  ) => void;
  pendingEmployers: EmployerAccount[];
};

const AuthContext = createContext<AuthContextValue | null>(null);

function seedAdminIfNeeded(list: AuthUser[]): AuthUser[] {
  const hasAdmin = list.some((u) => u.role === "admin");
  if (hasAdmin) return list;
  const admin: AdminAccount = {
    id: `admin_${crypto.randomUUID()}`,
    role: "admin",
    email: normalizeEmail(ADMIN_SEED_EMAIL),
    password: ADMIN_SEED_PASSWORD,
    fullName: "Platform administrator",
    createdAt: new Date().toISOString(),
  };
  return [...list, admin];
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [session, setSession] = useState<AuthSession>(null);
  const [employerPostings, setEmployerPostings] = useState<EmployerJobPosting[]>(
    [],
  );
  const [employerPostingApplications, setEmployerPostingApplications] = useState<
    EmployerPostingApplication[]
  >([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raw = readUsers();
    const next = seedAdminIfNeeded(raw);
    if (next.length !== raw.length) {
      writeUsers(next);
    }
    const sess = readSession();
    const postings = readEmployerPostings();
    const postingApps = readEmployerPostingApplications();
    startTransition(() => {
      setUsers(next);
      setSession(sess);
      setEmployerPostings(postings);
      setEmployerPostingApplications(postingApps);
      setHydrated(true);
    });
  }, []);

  const persistUsers = useCallback((next: AuthUser[]) => {
    writeUsers(next);
    setUsers(next);
  }, []);

  const persistEmployerPostings = useCallback((next: EmployerJobPosting[]) => {
    writeEmployerPostings(next);
    setEmployerPostings(next);
  }, []);

  const persistEmployerPostingApplications = useCallback(
    (next: EmployerPostingApplication[]) => {
      writeEmployerPostingApplications(next);
      setEmployerPostingApplications(next);
    },
    [],
  );

  const registerEmployee = useCallback(
    (data: RegisterEmployeeInput) => {
      const email = normalizeEmail(data.email);
      if (users.some((u) => normalizeEmail(u.email) === email)) {
        return { ok: false as const, error: "An account with this email already exists." };
      }
      const user: EmployeeAccount = {
        id: `emp_${crypto.randomUUID()}`,
        role: "employee",
        ...data,
        email,
        createdAt: new Date().toISOString(),
      };
      const next = [...users, user];
      persistUsers(next);
      writeSession({ userId: user.id });
      setSession({ userId: user.id });
      syncJobPortfolioProfile(user);
      return { ok: true as const };
    },
    [users, persistUsers],
  );

  const registerEmployer = useCallback(
    (data: RegisterEmployerInput) => {
      const email = normalizeEmail(data.email);
      if (users.some((u) => normalizeEmail(u.email) === email)) {
        return { ok: false as const, error: "An account with this email already exists." };
      }
      const user: EmployerAccount = {
        id: `org_${crypto.randomUUID()}`,
        role: "employer",
        ...data,
        email,
        approvalStatus: "pending",
        createdAt: new Date().toISOString(),
      };
      persistUsers([...users, user]);
      writeSession({ userId: user.id });
      setSession({ userId: user.id });
      return { ok: true as const };
    },
    [users, persistUsers],
  );

  const loginPublic = useCallback(
    (email: string, password: string) => {
      const e = normalizeEmail(email);
      const user = users.find((u) => normalizeEmail(u.email) === e);
      if (!user) {
        return { ok: false as const, error: "Invalid email or password." };
      }
      if (user.role === "admin") {
        return {
          ok: false as const,
          error: "Sign in through the administrator portal instead.",
        };
      }
      if (user.password !== password) {
        return { ok: false as const, error: "Invalid email or password." };
      }
      if (user.role === "employer") {
        if (user.approvalStatus === "rejected") {
          return {
            ok: false as const,
            error:
              "This employer account was not approved. Please contact support or register again.",
          };
        }
      }
      writeSession({ userId: user.id });
      setSession({ userId: user.id });
      if (user.role === "employee") {
        syncJobPortfolioProfile(user);
      }
      return { ok: true as const, user };
    },
    [users],
  );

  const loginAdmin = useCallback(
    (email: string, password: string) => {
      const e = normalizeEmail(email);
      const user = users.find((u) => normalizeEmail(u.email) === e);
      if (!user || user.role !== "admin") {
        return { ok: false as const, error: "Invalid administrator credentials." };
      }
      if (user.password !== password) {
        return { ok: false as const, error: "Invalid administrator credentials." };
      }
      writeSession({ userId: user.id });
      setSession({ userId: user.id });
      return { ok: true as const };
    },
    [users],
  );

  const resetPublicPassword = useCallback(
    (email: string, newPassword: string) => {
      const normalizedEmail = normalizeEmail(email);
      const user = users.find(
        (u) => normalizeEmail(u.email) === normalizedEmail,
      );
      if (!user) {
        return { ok: false as const, error: "No account found for this email." };
      }
      if (user.role === "admin") {
        return {
          ok: false as const,
          error: "Administrator password must be reset from admin flow.",
        };
      }
      const trimmedPassword = newPassword.trim();
      if (trimmedPassword.length < 6) {
        return {
          ok: false as const,
          error: "Password must be at least 6 characters long.",
        };
      }
      const nextUsers = users.map((u) =>
        u.id === user.id ? { ...u, password: trimmedPassword } : u,
      );
      persistUsers(nextUsers);
      return { ok: true as const };
    },
    [users, persistUsers],
  );

  const createEmployerPosting = useCallback(
    (employerId: string, input: CreateEmployerPostingInput) => {
      const employer = users.find(
        (u): u is EmployerAccount => u.id === employerId && u.role === "employer",
      );
      if (!employer) {
        return { ok: false as const, error: "Employer account not found." };
      }
      if (employer.approvalStatus !== "approved") {
        return {
          ok: false as const,
          error: "Employer must be approved before posting jobs.",
        };
      }
      const posting: EmployerJobPosting = {
        id: `post_${crypto.randomUUID()}`,
        employerId,
        companyName: employer.companyName,
        ...input,
        createdAt: new Date().toISOString(),
      };
      persistEmployerPostings([posting, ...employerPostings]);
      return { ok: true as const };
    },
    [users, employerPostings, persistEmployerPostings],
  );

  const hasAppliedToEmployerPosting = useCallback(
    (postingId: string, userId: string) =>
      employerPostingApplications.some(
        (a) => a.postingId === postingId && a.applicantUserId === userId,
      ),
    [employerPostingApplications],
  );

  const applyToEmployerPosting = useCallback(
    (postingId: string) => {
      const sessionUser =
        session?.userId != null
          ? users.find((u) => u.id === session.userId) ?? null
          : null;
      if (!sessionUser || sessionUser.role !== "employee") {
        return {
          ok: false as const,
          error: "Only employees can apply for posted jobs.",
        };
      }
      const posting = employerPostings.find((p) => p.id === postingId);
      if (!posting) {
        return { ok: false as const, error: "Job posting not found." };
      }
      const alreadyApplied = employerPostingApplications.some(
        (a) =>
          a.postingId === postingId && a.applicantUserId === sessionUser.id,
      );
      if (alreadyApplied) {
        return { ok: false as const, error: "You already applied to this job." };
      }
      const application: EmployerPostingApplication = {
        id: `epa_${crypto.randomUUID()}`,
        postingId: posting.id,
        employerId: posting.employerId,
        applicantUserId: sessionUser.id,
        applicantName: sessionUser.fullName,
        applicantEmail: sessionUser.email,
        applicantLocation: sessionUser.location,
        appliedAt: new Date().toISOString(),
      };
      persistEmployerPostingApplications([
        application,
        ...employerPostingApplications,
      ]);
      return { ok: true as const };
    },
    [
      session,
      users,
      employerPostings,
      employerPostingApplications,
      persistEmployerPostingApplications,
    ],
  );

  const logout = useCallback(() => {
    writeSession(null);
    setSession(null);
  }, []);

  const approveEmployer = useCallback(
    (employerId: string) => {
      const next = users.map((u) =>
        u.id === employerId && u.role === "employer"
          ? { ...u, approvalStatus: "approved" as const }
          : u,
      );
      persistUsers(next);
    },
    [users, persistUsers],
  );

  const rejectEmployer = useCallback(
    (employerId: string) => {
      const next = users.map((u) =>
        u.id === employerId && u.role === "employer"
          ? { ...u, approvalStatus: "rejected" as const }
          : u,
      );
      persistUsers(next);
    },
    [users, persistUsers],
  );

  const updateEmployeeProfile = useCallback(
    (
      userId: string,
      patch: Partial<
        Pick<
          EmployeeAccount,
          | "fullName"
          | "phone"
          | "location"
          | "professionalSummary"
          | "backgroundAnswer1"
          | "backgroundAnswer2"
        >
      >,
    ) => {
      const next = users.map((u) => {
        if (u.id !== userId || u.role !== "employee") return u;
        const updated = { ...u, ...patch };
        if (session?.userId === userId) {
          syncJobPortfolioProfile(updated);
        }
        return updated;
      });
      persistUsers(next);
    },
    [users, session, persistUsers],
  );

  const currentUser = useMemo(() => {
    if (!session?.userId) return null;
    return users.find((u) => u.id === session.userId) ?? null;
  }, [session, users]);

  const pendingEmployers = useMemo(
    () =>
      users.filter(
        (u): u is EmployerAccount =>
          u.role === "employer" && u.approvalStatus === "pending",
      ),
    [users],
  );

  const value = useMemo(
    () =>
      ({
        hydrated,
        users,
        session,
        currentUser,
        registerEmployee,
        registerEmployer,
        loginPublic,
        loginAdmin,
        resetPublicPassword,
        employerPostings,
        employerPostingApplications,
        createEmployerPosting,
        applyToEmployerPosting,
        hasAppliedToEmployerPosting,
        logout,
        approveEmployer,
        rejectEmployer,
        updateEmployeeProfile,
        pendingEmployers,
      }) satisfies AuthContextValue,
    [
      hydrated,
      users,
      session,
      currentUser,
      registerEmployee,
      registerEmployer,
      loginPublic,
      loginAdmin,
      resetPublicPassword,
      employerPostings,
      employerPostingApplications,
      createEmployerPosting,
      applyToEmployerPosting,
      hasAppliedToEmployerPosting,
      logout,
      approveEmployer,
      rejectEmployer,
      updateEmployeeProfile,
      pendingEmployers,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
