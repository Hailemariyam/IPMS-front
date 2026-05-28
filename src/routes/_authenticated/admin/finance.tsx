import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/store/auth";
import { PERMISSIONS, type Permission } from "@/lib/permissions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/admin/finance")({
  component: FinanceLayout,
});

interface Tab {
  to: string;
  label: string;
  permission?: Permission;
}

const TABS: Tab[] = [
  { to: "/admin/finance", label: "Overview" },
  { to: "/admin/finance/transactions", label: "Transactions" },
  {
    to: "/admin/finance/refunds",
    label: "Refunds",
    permission: PERMISSIONS.FINANCE_REFUND_APPROVE,
  },
  {
    to: "/admin/finance/reconciliation",
    label: "Reconciliation",
    permission: PERMISSIONS.FINANCE_RECONCILE,
  },
  {
    to: "/admin/finance/settlements",
    label: "Settlements",
    permission: PERMISSIONS.FINANCE_SETTLEMENT_MANAGE,
  },
  {
    to: "/admin/finance/invoices",
    label: "Invoices",
    permission: PERMISSIONS.FINANCE_INVOICE_MANAGE,
  },
  { to: "/admin/finance/taxes", label: "Tax & Journal", permission: PERMISSIONS.FINANCE_TAX_VIEW },
];

function FinanceLayout() {
  const { hasPermission } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const visible = TABS.filter((t) => !t.permission || hasPermission(t.permission));

  return (
    <div>
      <div className="mb-6 -mt-2 border-b border-border">
        <nav className="flex flex-wrap gap-1 overflow-x-auto">
          {visible.map((t) => {
            const active =
              t.to === "/admin/finance" ? pathname === t.to : pathname.startsWith(t.to);
            return (
              <Link
                key={t.to}
                to={t.to}
                className={cn(
                  "relative whitespace-nowrap px-3 py-2.5 text-sm font-medium transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
                {active && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" />}
              </Link>
            );
          })}
        </nav>
      </div>
      <Outlet />
    </div>
  );
}
