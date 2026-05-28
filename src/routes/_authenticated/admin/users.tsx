import { createFileRoute } from "@tanstack/react-router";
import { Plus, Shield, UserPlus, Users2 } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { ROLE_PERMISSIONS } from "@/lib/permissions";
import { USERS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/users")({ component: UsersPage });

function UsersPage() {
  const roleList = Object.entries(ROLE_PERMISSIONS);
  return (
    <div>
      <PageHeader
        title="Users & Roles"
        description="Identity, role assignment, and granular permissions."
        actions={
          <Button size="sm" onClick={() => toast.success("Invite sent")}>
            <UserPlus className="mr-1.5 h-4 w-4" /> Invite User
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Total Users"
          value={String(USERS.length)}
          icon={<Users2 className="h-4 w-4" />}
        />
        <KpiCard
          label="Active"
          value={String(USERS.filter((u) => u.status === "active").length)}
          delta="+1 today"
          trend="up"
        />
        <KpiCard
          label="Roles Defined"
          value={String(roleList.length)}
          icon={<Shield className="h-4 w-4" />}
        />
        <KpiCard
          label="MFA Enrolled"
          value={`${USERS.length - 1}/${USERS.length}`}
          delta="92%"
          trend="up"
        />
      </div>

      <div className="mt-6">
        <DataTable
          title="Users"
          data={USERS}
          searchKeys={["name", "email", "dept"]}
          columns={[
            { key: "name", label: "Name" },
            { key: "email", label: "Email" },
            { key: "dept", label: "Department" },
            {
              key: "roles",
              label: "Roles",
              render: (u) => (
                <div className="flex flex-wrap gap-1">
                  {u.roles.map((r) => (
                    <Badge key={r} variant="secondary" className="text-[10px]">
                      {r.replace(/_/g, " ")}
                    </Badge>
                  ))}
                </div>
              ),
            },
            { key: "lastLogin", label: "Last Login" },
            { key: "status", label: "Status", render: (u) => <StatusBadge status={u.status} /> },
            {
              key: "actions",
              label: "",
              render: (u) => (
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs"
                    onClick={() => toast.info(`Editing ${u.name}`)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs text-destructive"
                    onClick={() => toast.success(`${u.name} deactivated`)}
                  >
                    Disable
                  </Button>
                </div>
              ),
            },
          ]}
        />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Role → Permissions Matrix</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {roleList.map(([role, perms]) => (
            <div key={role} className="rounded-md border border-border p-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium capitalize">{role.replace(/_/g, " ")}</div>
                <span className="text-xs text-muted-foreground">{perms.length} permissions</span>
              </div>
              {perms.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {perms.slice(0, 14).map((p) => (
                    <Badge key={p} variant="outline" className="font-mono text-[10px]">
                      {p}
                    </Badge>
                  ))}
                  {perms.length > 14 && (
                    <Badge variant="outline" className="text-[10px]">
                      +{perms.length - 14} more
                    </Badge>
                  )}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
