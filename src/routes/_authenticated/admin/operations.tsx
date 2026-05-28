import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Gauge, Plus, Train } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { INCIDENTS, STATIONS, TRAINS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/operations")({
  component: OperationsPage,
});

function OperationsPage() {
  return (
    <div>
      <PageHeader
        title="Station Operations"
        description="Network health, station status, and incident management."
        actions={
          <Button size="sm" onClick={() => toast.success("Incident draft opened")}>
            <Plus className="mr-1.5 h-4 w-4" /> New Incident
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Stations Online"
          value={`${STATIONS.length}/${STATIONS.length}`}
          delta="100% uptime"
          trend="up"
          icon={<Gauge className="h-4 w-4" />}
        />
        <KpiCard
          label="Trains Tracked"
          value={String(TRAINS.length)}
          icon={<Train className="h-4 w-4" />}
        />
        <KpiCard
          label="Open Incidents"
          value={String(INCIDENTS.filter((i) => i.status !== "resolved").length)}
          delta="2 high severity"
          trend="down"
          icon={<AlertTriangle className="h-4 w-4" />}
        />
        <KpiCard label="On-Time Performance" value="91.4%" delta="+1.8 pts" trend="up" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Station Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {STATIONS.slice(0, 7).map((s, i) => {
              const load = 30 + ((i * 23) % 60);
              return (
                <div key={s}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{s}</span>
                    <span className="text-muted-foreground">load {load}%</span>
                  </div>
                  <Progress value={load} className="mt-1 h-1.5" />
                </div>
              );
            })}
          </CardContent>
        </Card>

        <DataTable
          title="Active Incidents"
          data={INCIDENTS}
          columns={[
            { key: "id", label: "ID" },
            { key: "title", label: "Title" },
            { key: "station", label: "Station" },
            { key: "opened", label: "Opened" },
            {
              key: "severity",
              label: "Severity",
              render: (r) => <StatusBadge status={r.severity} />,
            },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Train Status Console</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={TRAINS}
            columns={[
              { key: "id", label: "Train" },
              { key: "name", label: "Name" },
              { key: "route", label: "Route" },
              { key: "occupancy", label: "Occupancy", render: (r) => `${r.occupancy}%` },
              {
                key: "delayMin",
                label: "Delay",
                render: (r) => (r.delayMin > 0 ? `+${r.delayMin}m` : "—"),
              },
              { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}
