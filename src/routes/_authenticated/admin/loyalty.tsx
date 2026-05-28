import { createFileRoute } from "@tanstack/react-router";
import { Award, Megaphone, Plus, TrendingUp, Users } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CAMPAIGNS, LOYALTY_TIERS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/loyalty")({ component: LoyaltyPage });

function LoyaltyPage() {
  const totalMembers = LOYALTY_TIERS.reduce((a, t) => a + t.members, 0);
  return (
    <div>
      <PageHeader
        title="Loyalty & Marketing"
        description="Loyalty tiers, campaigns, segments, and engagement."
        actions={
          <Button size="sm" onClick={() => toast.success("Campaign draft created")}>
            <Plus className="mr-1.5 h-4 w-4" /> New Campaign
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Total Members"
          value={totalMembers.toLocaleString()}
          delta="+412 this week"
          trend="up"
          icon={<Users className="h-4 w-4" />}
        />
        <KpiCard
          label="Active Campaigns"
          value={String(CAMPAIGNS.filter((c) => c.status === "active").length)}
          icon={<Megaphone className="h-4 w-4" />}
        />
        <KpiCard
          label="Avg. CTR"
          value="9.8%"
          delta="+1.2 pts"
          trend="up"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <KpiCard
          label="Points Redeemed (MTD)"
          value="184K"
          delta="+22%"
          trend="up"
          icon={<Award className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Tier Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={LOYALTY_TIERS}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="tier" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="members" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Tier Benefits</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={LOYALTY_TIERS}
              columns={[
                { key: "tier", label: "Tier" },
                { key: "members", label: "Members", render: (r) => r.members.toLocaleString() },
                { key: "minTrips", label: "Min. Trips" },
                {
                  key: "multiplier",
                  label: "Points Multiplier",
                  render: (r) => `${r.multiplier}x`,
                },
              ]}
            />
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <DataTable
          title="Campaigns"
          data={CAMPAIGNS}
          searchKeys={["name", "channel"]}
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Campaign" },
            { key: "channel", label: "Channel" },
            { key: "reach", label: "Reach", render: (r) => r.reach.toLocaleString() },
            { key: "ctr", label: "CTR", render: (r) => `${r.ctr}%` },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    </div>
  );
}
