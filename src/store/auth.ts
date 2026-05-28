import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ROLE_PERMISSIONS, type Permission, type Role } from "@/lib/permissions";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  fullName: string;
  roles: Role[];
  department?: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  loginAs: (role: Role) => void;
  logout: () => void;
  hasPermission: (p: Permission) => boolean;
  hasAnyPermission: (ps: Permission[]) => boolean;
  hasRole: (r: Role) => boolean;
}

// Mock user directory keyed by role for quick demo logins.
const MOCK_USERS: Record<Role, AuthUser> = {
  super_admin: {
    id: "u1",
    username: "admin",
    email: "admin@ipms.local",
    fullName: "System Admin",
    roles: ["super_admin"],
    department: "IT",
  },
  finance_officer: {
    id: "u2",
    username: "finance",
    email: "finance@ipms.local",
    fullName: "Hana Tesfaye",
    roles: ["finance_officer"],
    department: "Finance",
  },
  ticketing_agent: {
    id: "u3",
    username: "agent",
    email: "agent@ipms.local",
    fullName: "Bekele Mola",
    roles: ["ticketing_agent"],
    department: "Sales",
  },
  station_operator: {
    id: "u4",
    username: "ops",
    email: "ops@ipms.local",
    fullName: "Selam Girma",
    roles: ["station_operator"],
    department: "Operations",
  },
  scheduling_officer: {
    id: "u5",
    username: "scheduler",
    email: "schedule@ipms.local",
    fullName: "Daniel Aklilu",
    roles: ["scheduling_officer"],
    department: "Operations",
  },
  customer_support: {
    id: "u6",
    username: "support",
    email: "support@ipms.local",
    fullName: "Liya Haile",
    roles: ["customer_support"],
    department: "CRM",
  },
  marketing_officer: {
    id: "u7",
    username: "marketing",
    email: "marketing@ipms.local",
    fullName: "Yonas Kebede",
    roles: ["marketing_officer"],
    department: "Marketing",
  },
  content_manager: {
    id: "u8",
    username: "content",
    email: "content@ipms.local",
    fullName: "Meron Abebe",
    roles: ["content_manager"],
    department: "Communications",
  },
  security_officer: {
    id: "u9",
    username: "security",
    email: "security@ipms.local",
    fullName: "Tariku Bedada",
    roles: ["security_officer"],
    department: "Security",
  },
  executive: {
    id: "u10",
    username: "exec",
    email: "exec@ipms.local",
    fullName: "Almaz Worku",
    roles: ["executive"],
    department: "Executive",
  },
  passenger: {
    id: "u11",
    username: "passenger",
    email: "passenger@ipms.local",
    fullName: "Sara Demeke",
    roles: ["passenger"],
  },
};

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: async (username) => {
        // Mock: match by username; default to super_admin.
        const found =
          Object.values(MOCK_USERS).find((u) => u.username === username) ?? MOCK_USERS.super_admin;
        await new Promise((r) => setTimeout(r, 250));
        set({ user: found, isAuthenticated: true });
      },
      loginAs: (role) => set({ user: MOCK_USERS[role], isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      hasPermission: (p) => {
        const u = get().user;
        if (!u) return false;
        return u.roles.some((r) => ROLE_PERMISSIONS[r]?.includes(p));
      },
      hasAnyPermission: (ps) => ps.some((p) => get().hasPermission(p)),
      hasRole: (r) => get().user?.roles.includes(r) ?? false,
    }),
    { name: "ipms-auth" },
  ),
);
