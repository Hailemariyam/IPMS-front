import type { ReactNode } from "react";
import { useAuth } from "@/store/auth";
import type { Permission } from "@/lib/permissions";

interface CanProps {
  permission?: Permission;
  anyOf?: Permission[];
  fallback?: ReactNode;
  children: ReactNode;
}

/** Component-level permission gate. Renders children only when allowed. */
export function Can({ permission, anyOf, fallback = null, children }: CanProps) {
  const { hasPermission, hasAnyPermission } = useAuth();
  const ok = permission ? hasPermission(permission) : anyOf ? hasAnyPermission(anyOf) : true;
  return <>{ok ? children : fallback}</>;
}
