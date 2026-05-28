import { createFileRoute } from "@tanstack/react-router";
import { Clock, Headphones, MessageSquare, Plus, ThumbsUp } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { CRM_TICKETS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/crm")({ component: CrmPage });

const CSAT_TREND = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  csat: 78 + Math.round(Math.sin(i / 2) * 8),
}));

function CrmPage() {
  return (
    <div>
      <PageHeader
        title="Customer Service / CRM"
        description="Tickets, complaints, SLAs, and CSAT."
        actions={
          <Button size="sm" onClick={() => toast.success("New ticket draft opened")}>
            <Plus className="mr-1.5 h-4 w-4" /> New Ticket
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Open Tickets"
          value="84"
          delta="+6 today"
          trend="down"
          icon={<MessageSquare className="h-4 w-4" />}
        />
        <KpiCard
          label="SLA Compliance"
          value="94.2%"
          delta="+1.4 pts"
          trend="up"
          icon={<Clock className="h-4 w-4" />}
        />
        <KpiCard
          label="Avg. Resolve Time"
          value="3h 42m"
          delta="-22m"
          trend="up"
          icon={<Headphones className="h-4 w-4" />}
        />
        <KpiCard
          label="CSAT"
          value="84%"
          delta="+2 pts"
          trend="up"
          icon={<ThumbsUp className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">CSAT Trend — 14 days</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={CSAT_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis domain={[60, 100]} stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Line type="monotone" dataKey="csat" stroke="var(--chart-2)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">SLA Buckets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <Row label="Within SLA" value="218" tone="success" />
            <Row label="At risk (<2h to breach)" value="14" tone="warning" />
            <Row label="Breached" value="6" tone="destructive" />
            <Row label="Reopened" value="9" tone="info" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="mt-6">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="urgent">Urgent</TabsTrigger>
        </TabsList>
        {(["all", "open", "urgent"] as const).map((t) => (
          <TabsContent value={t} key={t} className="mt-4">
            <DataTable
              data={
                t === "all"
                  ? CRM_TICKETS
                  : t === "open"
                    ? CRM_TICKETS.filter((x) => x.status === "open")
                    : CRM_TICKETS.filter((x) => x.priority === "urgent")
              }
              searchKeys={["id", "subject", "passenger"]}
              columns={[
                { key: "id", label: "Ticket" },
                { key: "subject", label: "Subject" },
                { key: "passenger", label: "Passenger" },
                { key: "agent", label: "Agent" },
                {
                  key: "priority",
                  label: "Priority",
                  render: (r) => <StatusBadge status={r.priority} />,
                },
                { key: "sla", label: "SLA" },
                {
                  key: "status",
                  label: "Status",
                  render: (r) => <StatusBadge status={r.status} />,
                },
              ]}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone: string }) {
  const colors: Record<string, string> = {
    success: "text-success",
    warning: "text-warning-foreground",
    destructive: "text-destructive",
    info: "text-info",
  };
  return (
    <div className="flex items-center justify-between border-b border-border pb-2 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className={`text-lg font-semibold tabular-nums ${colors[tone]}`}>{value}</span>
    </div>
  );
}
