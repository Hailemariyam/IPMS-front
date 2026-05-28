import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Download, TrendingUp, Users } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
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
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OCCUPANCY_BY_ROUTE, REVENUE_30D, REVENUE_7D } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/analytics")({
  component: AnalyticsPage,
});

const CHANNEL_BREAKDOWN = [
  { name: "Online", value: 54, color: "var(--chart-1)" },
  { name: "Counter", value: 28, color: "var(--chart-2)" },
  { name: "Agent", value: 12, color: "var(--chart-3)" },
  { name: "Mobile", value: 6, color: "var(--chart-4)" },
];

const COHORTS = Array.from({ length: 12 }, (_, i) => ({
  month: `M${i + 1}`,
  newUsers: 200 + ((i * 73) % 600),
  returning: 800 + ((i * 91) % 1200),
}));

function AnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Cross-domain analytics: revenue, occupancy, channels, cohorts."
        actions={
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.success("Dashboard exported as PDF")}
          >
            <Download className="mr-1.5 h-4 w-4" /> Export
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Revenue (MTD)"
          value="ETB 38.4M"
          delta="+8.6% MoM"
          trend="up"
          icon={<BarChart3 className="h-4 w-4" />}
        />
        <KpiCard
          label="Unique Passengers"
          value="14,021"
          delta="+6.2%"
          trend="up"
          icon={<Users className="h-4 w-4" />}
        />
        <KpiCard
          label="Avg. Occupancy"
          value="71.4%"
          delta="+2.1 pts"
          trend="up"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <KpiCard label="NPS" value="62" delta="+4 vs Q1" trend="up" />
      </div>

      <Tabs defaultValue="revenue" className="mt-6">
        <TabsList>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          <TabsTrigger value="channels">Channels</TabsTrigger>
          <TabsTrigger value="cohorts">Cohorts</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Revenue trend — 30d</CardTitle>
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
              <CardTitle className="text-sm font-semibold">Channel stacked — 7d</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={REVENUE_7D}>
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
                    fill="var(--chart-1)"
                    fillOpacity={0.4}
                  />
                  <Area
                    type="monotone"
                    dataKey="counter"
                    stackId="1"
                    stroke="var(--chart-2)"
                    fill="var(--chart-2)"
                    fillOpacity={0.4}
                  />
                  <Area
                    type="monotone"
                    dataKey="agent"
                    stackId="1"
                    stroke="var(--chart-3)"
                    fill="var(--chart-3)"
                    fillOpacity={0.4}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="occupancy" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Occupancy by Route</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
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
        </TabsContent>

        <TabsContent value="channels" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Sales Channel Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={CHANNEL_BREAKDOWN}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={120}
                    label
                  >
                    {CHANNEL_BREAKDOWN.map((c) => (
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
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cohorts" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">New vs Returning (12 months)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={COHORTS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: 6,
                      fontSize: 12,
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="newUsers" stackId="a" fill="var(--chart-1)" />
                  <Bar dataKey="returning" stackId="a" fill="var(--chart-2)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
