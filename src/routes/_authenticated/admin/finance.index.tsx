import { createFileRoute } from "@tanstack/react-router";
import { Banknote, Download, RefreshCw, TrendingUp, Wallet } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";
import { REVENUE_30D } from "@/lib/mock-data";
import { exportCsv, useFinance } from "@/store/finance";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/finance/")({
  component: FinanceOverview,
});

const CHANNEL_MIX = [
  { name: "Telebirr", value: 42, color: "var(--chart-1)" },
  { name: "Visa", value: 24, color: "var(--chart-2)" },
  { name: "M-Pesa", value: 16, color: "var(--chart-3)" },
  { name: "MasterCard", value: 12, color: "var(--chart-4)" },
  { name: "Cash", value: 6, color: "var(--chart-5)" },
];

function FinanceOverview() {
  const { transactions } = useFinance();

  return (
    <div>
      <PageHeader
        title="Finance & Revenue"
        description="Revenue monitoring, reconciliation, refunds, settlement, invoicing, and tax."
        actions={
          <>
            <Can permission={PERMISSIONS.FINANCE_EXPORT}>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  exportCsv("transactions.csv", transactions);
                  toast.success("Export downloaded");
                }}
              >
                <Download className="mr-1.5 h-4 w-4" /> Export
              </Button>
            </Can>
            <Can permission={PERMISSIONS.FINANCE_RECONCILE}>
              <Button size="sm" onClick={() => toast.info("Reconciliation job started")}>
                <RefreshCw className="mr-1.5 h-4 w-4" /> Reconcile
              </Button>
            </Can>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="MTD Revenue"
          value="ETB 38.4M"
          delta="+8.6% MoM"
          trend="up"
          icon={<Banknote className="h-4 w-4" />}
        />
        <KpiCard
          label="Settled Today"
          value="ETB 1.62M"
          delta="92% of expected"
          trend="up"
          icon={<Wallet className="h-4 w-4" />}
        />
        <KpiCard
          label="Refunds (MTD)"
          value="ETB 412K"
          delta="1.07% of revenue"
          trend="flat"
          icon={<RefreshCw className="h-4 w-4" />}
        />
        <KpiCard
          label="Failed Payments"
          value="184"
          delta="-12 vs yesterday"
          trend="up"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Revenue Trend — 30 days</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={REVENUE_30D}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={10} />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={10}
                  tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}M`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Payment Channel Mix</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={CHANNEL_MIX}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {CHANNEL_MIX.map((c) => (
                    <Cell key={c.name} fill={c.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              {CHANNEL_MIX.map((c) => (
                <div key={c.name} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: c.color }} />
                  <span className="text-muted-foreground">{c.name}</span>
                  <span className="ml-auto font-medium">{c.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Daily Reconciliation — last 7 days
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart
                data={[
                  { day: "Mon", matched: 1820, unmatched: 24 },
                  { day: "Tue", matched: 1940, unmatched: 31 },
                  { day: "Wed", matched: 1720, unmatched: 18 },
                  { day: "Thu", matched: 2110, unmatched: 42 },
                  { day: "Fri", matched: 2480, unmatched: 27 },
                  { day: "Sat", matched: 2640, unmatched: 19 },
                  { day: "Sun", matched: 2180, unmatched: 22 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="matched" stackId="r" fill="var(--chart-2)" />
                <Bar dataKey="unmatched" stackId="r" fill="var(--chart-5)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
