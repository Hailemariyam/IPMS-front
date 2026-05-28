import { createFileRoute } from "@tanstack/react-router";
import { Lock, ShieldAlert, ShieldCheck, Users } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SECURITY_SESSIONS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/security")({ component: SecurityPage });

const THREATS_24H = Array.from({ length: 24 }, (_, i) => ({
  h: `${i}h`,
  blocked: 4 + ((i * 7) % 24),
  flagged: 1 + ((i * 3) % 6),
}));

function SecurityPage() {
  return (
    <div>
      <PageHeader
        title="Security"
        description="Sessions, threat monitoring, MFA, and access policies."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Active Sessions"
          value={String(SECURITY_SESSIONS.length)}
          icon={<Users className="h-4 w-4" />}
        />
        <KpiCard
          label="MFA Coverage"
          value="96%"
          delta="+2 pts"
          trend="up"
          icon={<ShieldCheck className="h-4 w-4" />}
        />
        <KpiCard
          label="Blocked (24h)"
          value="342"
          delta="WAF + brute force"
          trend="up"
          icon={<Lock className="h-4 w-4" />}
        />
        <KpiCard
          label="High-Risk Sessions"
          value={String(SECURITY_SESSIONS.filter((s) => s.risk === "high").length)}
          delta="reviewing"
          trend="down"
          icon={<ShieldAlert className="h-4 w-4" />}
        />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Threat Activity — 24 hours</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={THREATS_24H}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="h" stroke="var(--muted-foreground)" fontSize={10} />
              <YAxis stroke="var(--muted-foreground)" fontSize={10} />
              <Tooltip
                contentStyle={{
                  background: "var(--popover)",
                  border: "1px solid var(--border)",
                  borderRadius: 6,
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="blocked"
                stroke="var(--chart-5)"
                fill="var(--chart-5)"
                fillOpacity={0.3}
              />
              <Area
                type="monotone"
                dataKey="flagged"
                stroke="var(--chart-3)"
                fill="var(--chart-3)"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="mt-6">
        <DataTable
          title="Active Sessions"
          data={SECURITY_SESSIONS}
          searchKeys={["user", "ip", "location"]}
          columns={[
            { key: "id", label: "Session" },
            { key: "user", label: "User" },
            { key: "device", label: "Device" },
            { key: "ip", label: "IP" },
            { key: "location", label: "Location" },
            { key: "started", label: "Started" },
            { key: "risk", label: "Risk", render: (r) => <StatusBadge status={r.risk} /> },
            {
              key: "actions",
              label: "",
              render: (r) => (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs text-destructive"
                  onClick={() => toast.success(`Session ${r.id} revoked`)}
                >
                  Revoke
                </Button>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
