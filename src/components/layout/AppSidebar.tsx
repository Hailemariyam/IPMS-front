import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronLeft, Train } from "lucide-react";
import { ADMIN_NAV } from "@/lib/admin-nav";
import { useAuth } from "@/store/auth";
import { useUI } from "@/store/ui";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const { hasPermission } = useAuth();
  const { sidebarCollapsed, toggleSidebar } = useUI();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200",
        sidebarCollapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-3">
        <Link to="/admin" className="flex items-center gap-2 overflow-hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <Train className="h-4 w-4" />
          </div>
          {!sidebarCollapsed && (
            <div className="leading-tight">
              <div className="text-sm font-semibold">IPMS</div>
              <div className="text-[10px] uppercase tracking-wider opacity-60">Admin Portal</div>
            </div>
          )}
        </Link>
        <button
          onClick={toggleSidebar}
          className="rounded p-1 hover:bg-sidebar-accent"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft
            className={cn("h-4 w-4 transition-transform", sidebarCollapsed && "rotate-180")}
          />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3">
        {ADMIN_NAV.map((group) => {
          const visible = group.items.filter((i) => !i.permission || hasPermission(i.permission));
          if (visible.length === 0) return null;
          return (
            <div key={group.label} className="mb-4">
              {!sidebarCollapsed && (
                <div className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/50">
                  {group.label}
                </div>
              )}
              <div className="space-y-0.5">
                {visible.map((item) => {
                  const active =
                    pathname === item.to || (item.to !== "/admin" && pathname.startsWith(item.to));
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-2 py-1.5 text-sm transition-colors",
                        active
                          ? "bg-sidebar-primary text-sidebar-primary-foreground"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        sidebarCollapsed && "justify-center",
                      )}
                      title={sidebarCollapsed ? item.title : undefined}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {!sidebarCollapsed && <span className="truncate">{item.title}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
