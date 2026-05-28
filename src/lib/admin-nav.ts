import {
  Banknote,
  BarChart3,
  Calendar,
  ClipboardList,
  FileText,
  Gauge,
  Headphones,
  LayoutDashboard,
  Megaphone,
  ScanLine,
  ShieldCheck,
  Ticket,
  Users,
  Users2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PERMISSIONS, type Permission } from "@/lib/permissions";

export interface NavItem {
  title: string;
  to: string;
  icon: LucideIcon;
  permission?: Permission;
  anyOf?: Permission[];
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

/** Admin portal navigation definition. Filtered at render time by RBAC. */
export const ADMIN_NAV: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", to: "/admin", icon: LayoutDashboard },
      {
        title: "Analytics",
        to: "/admin/analytics",
        icon: BarChart3,
        permission: PERMISSIONS.ANALYTICS_VIEW,
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        title: "Ticketing",
        to: "/admin/ticketing",
        icon: Ticket,
        permission: PERMISSIONS.TICKETING_VIEW,
      },
      {
        title: "Scheduling",
        to: "/admin/scheduling",
        icon: Calendar,
        permission: PERMISSIONS.OPS_VIEW,
      },
      {
        title: "Boarding",
        to: "/admin/boarding",
        icon: ScanLine,
        permission: PERMISSIONS.BOARDING_VALIDATE,
      },
      {
        title: "Station Ops",
        to: "/admin/operations",
        icon: Gauge,
        permission: PERMISSIONS.OPS_VIEW,
      },
    ],
  },
  {
    label: "People",
    items: [
      {
        title: "Passengers",
        to: "/admin/passengers",
        icon: Users,
        permission: PERMISSIONS.PASSENGERS_VIEW,
      },
      { title: "CRM", to: "/admin/crm", icon: Headphones, permission: PERMISSIONS.CRM_VIEW },
      {
        title: "Loyalty",
        to: "/admin/loyalty",
        icon: Megaphone,
        permission: PERMISSIONS.MARKETING_MANAGE,
      },
    ],
  },
  {
    label: "Business",
    items: [
      {
        title: "Finance",
        to: "/admin/finance",
        icon: Banknote,
        permission: PERMISSIONS.FINANCE_VIEW,
      },
      { title: "CMS", to: "/admin/cms", icon: FileText, permission: PERMISSIONS.CMS_PUBLISH },
    ],
  },
  {
    label: "Governance",
    items: [
      {
        title: "Security",
        to: "/admin/security",
        icon: ShieldCheck,
        permission: PERMISSIONS.SECURITY_VIEW,
      },
      {
        title: "Audit",
        to: "/admin/audit",
        icon: ClipboardList,
        permission: PERMISSIONS.AUDIT_VIEW,
      },
      {
        title: "Users & Roles",
        to: "/admin/users",
        icon: Users2,
        permission: PERMISSIONS.USERS_MANAGE,
      },
    ],
  },
];
