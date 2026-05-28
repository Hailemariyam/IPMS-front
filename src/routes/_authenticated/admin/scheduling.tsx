import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Clock, Plus, Route as RouteIcon, Train } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";
import { ROUTES, STATIONS, TRAINS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/scheduling")({
  component: SchedulingPage,
});

const TIMETABLE = [
  { dep: "06:30", arr: "18:00", train: "T-101", route: "R-AA-DJ", days: "Mon-Sun" },
  { dep: "07:15", arr: "08:45", train: "T-305", route: "R-AA-AD", days: "Mon-Fri" },
  { dep: "08:00", arr: "11:45", train: "T-203", route: "R-AA-AW", days: "Mon-Sun" },
  { dep: "09:00", arr: "17:15", train: "T-501", route: "R-AA-DD", days: "Tue,Thu,Sat" },
  { dep: "11:30", arr: "14:40", train: "T-410", route: "R-DD-DJ", days: "Mon-Sun" },
  { dep: "14:00", arr: "22:15", train: "T-102", route: "R-AA-DD", days: "Mon-Sun" },
];

function SchedulingPage() {
  return (
    <div>
      <PageHeader
        title="Scheduling"
        description="Routes, trains, timetables, and crew assignments."
        actions={
          <Can permission={PERMISSIONS.OPS_SCHEDULE_EDIT}>
            <Button size="sm" onClick={() => toast.success("New schedule slot created")}>
              <Plus className="mr-1.5 h-4 w-4" /> New Slot
            </Button>
          </Can>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Active Routes"
          value={String(ROUTES.length)}
          icon={<RouteIcon className="h-4 w-4" />}
        />
        <KpiCard
          label="Trains in Fleet"
          value={String(TRAINS.length)}
          icon={<Train className="h-4 w-4" />}
        />
        <KpiCard
          label="Scheduled Today"
          value="34"
          delta="+2 vs avg"
          trend="up"
          icon={<Calendar className="h-4 w-4" />}
        />
        <KpiCard
          label="On-Time Rate (7d)"
          value="91.4%"
          delta="+1.8 pts"
          trend="up"
          icon={<Clock className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <DataTable
          title="Routes"
          data={ROUTES}
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Route" },
            { key: "distance", label: "Distance (km)" },
            { key: "duration", label: "Duration" },
          ]}
        />
        <DataTable
          title="Fleet"
          data={TRAINS}
          columns={[
            { key: "id", label: "Train" },
            { key: "name", label: "Name" },
            { key: "route", label: "Route" },
            { key: "capacity", label: "Capacity" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Weekly Timetable</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={TIMETABLE}
            columns={[
              { key: "train", label: "Train" },
              { key: "route", label: "Route" },
              { key: "dep", label: "Departure" },
              { key: "arr", label: "Arrival" },
              { key: "days", label: "Days" },
              {
                key: "actions",
                label: "",
                render: () => (
                  <Can permission={PERMISSIONS.OPS_SCHEDULE_EDIT}>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 text-xs"
                      onClick={() => toast.info("Schedule slot opened")}
                    >
                      Edit
                    </Button>
                  </Can>
                ),
              },
            ]}
          />
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Network Stations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {STATIONS.map((s, i) => (
              <div
                key={s}
                className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-xs"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-[10px] font-semibold text-primary">
                  {i + 1}
                </span>
                {s}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
