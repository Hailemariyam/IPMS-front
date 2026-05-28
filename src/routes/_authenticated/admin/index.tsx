import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Banknote, CheckCircle2, Train, Users } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { BOOKINGS, INCIDENTS, OCCUPANCY_BY_ROUTE, REVENUE_7D, TRAINS } from "@/lib/mock-data";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/_authenticated/admin/")({ component: AdminDashboard });

function AdminDashboard() {
  return (
    <div>
      <PageHeader
        title="Operations Dashboard"
        description="Real-time view across the Ethio-Djibouti railway network."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Today's Revenue"
          value="ETB 1.84M"
          delta="+12.4% vs yesterday"
          trend="up"
          icon={<Banknote className="h-4 w-4" />}
        />
        <KpiCard
          label="Active Trains"
          value="42"
          delta="3 delayed"
          trend="down"
          icon={<Train className="h-4 w-4" />}
        />
        <KpiCard
          label="Bookings (24h)"
          value="9,213"
          delta="+4.1%"
          trend="up"
          icon={<Users className="h-4 w-4" />}
        />
        <KpiCard
          label="Open Incidents"
          value="7"
          delta="2 high severity"
          trend="down"
          icon={<AlertTriangle className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Revenue by Channel — 7 days (ETB)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={REVENUE_7D}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-3)" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="var(--chart-3)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area
                  type="monotone"
                  dataKey="online"
                  stackId="1"
                  stroke="var(--chart-1)"
                  fill="url(#g1)"
                />
                <Area
                  type="monotone"
                  dataKey="counter"
                  stackId="1"
                  stroke="var(--chart-2)"
                  fill="url(#g2)"
                />
                <Area
                  type="monotone"
                  dataKey="agent"
                  stackId="1"
                  stroke="var(--chart-3)"
                  fill="url(#g3)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Live Train Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {TRAINS.slice(0, 6).map((t) => (
              <div key={t.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">
                    {t.id} · {t.name}
                  </span>
                  <StatusBadge status={t.status} />
                </div>
                <Progress value={t.occupancy} className="h-1.5" />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Occupancy {t.occupancy}%</span>
                  <span>{t.delayMin > 0 ? `+${t.delayMin}m delay` : "On time"}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Occupancy by Route (%)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={OCCUPANCY_BY_ROUTE}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="route" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="occupancy" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Open Incidents</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {INCIDENTS.map((i) => (
              <div
                key={i.id}
                className="flex items-center justify-between rounded-md border border-border p-2.5 text-xs"
              >
                <div>
                  <div className="font-medium">{i.title}</div>
                  <div className="text-muted-foreground mt-0.5">
                    {i.id} · {i.station} · opened {i.opened}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={i.severity} />
                  <StatusBadge status={i.status} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <DataTable
          title="Recent Bookings"
          data={BOOKINGS.slice(0, 10)}
          searchKeys={["passenger", "pnr", "route"]}
          columns={[
            { key: "pnr", label: "PNR" },
            { key: "passenger", label: "Passenger" },
            { key: "route", label: "Route" },
            { key: "train", label: "Train" },
            { key: "departure", label: "Departure" },
            { key: "amount", label: "Amount", render: (r) => `ETB ${r.amount.toLocaleString()}` },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-md border border-border bg-card p-3 text-xs text-muted-foreground">
        <CheckCircle2 className="h-4 w-4 text-success" />
        Data is mocked. AG Grid, ECharts, and Socket.IO realtime feeds activate once the backend
        contract is finalized.
      </div>
    </div>
  );
}
