import { createFileRoute } from "@tanstack/react-router";
import { ScanLine, ShieldCheck, Users } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { BOARDING_QUEUES, BOOKINGS } from "@/lib/mock-data";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/admin/boarding")({ component: BoardingPage });

function BoardingPage() {
  const [pnr, setPnr] = useState("");
  const validate = () => {
    if (!pnr) return toast.error("Enter or scan a PNR");
    toast.success(`PNR ${pnr.toUpperCase()} — Valid · Seat 14B · Coach 3`);
    setPnr("");
  };

  return (
    <div>
      <PageHeader
        title="Boarding & Validation"
        description="Live queue control, QR/PNR validation, and gate operations."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Passengers Waiting"
          value="716"
          delta="across 6 platforms"
          icon={<Users className="h-4 w-4" />}
        />
        <KpiCard
          label="Validated (1h)"
          value="1,284"
          delta="+12% vs avg"
          trend="up"
          icon={<ScanLine className="h-4 w-4" />}
        />
        <KpiCard
          label="Rejection Rate"
          value="0.42%"
          delta="-0.1 pts"
          trend="up"
          icon={<ShieldCheck className="h-4 w-4" />}
        />
        <KpiCard label="Avg. Validate Time" value="1.8s" delta="target <2s" trend="up" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">QR / PNR Validation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex aspect-square items-center justify-center rounded-md border-2 border-dashed border-border bg-muted/30 text-center">
              <div>
                <ScanLine className="mx-auto h-12 w-12 text-muted-foreground" />
                <div className="mt-2 text-xs text-muted-foreground">
                  Scanner ready · point at QR
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Input
                value={pnr}
                onChange={(e) => setPnr(e.target.value)}
                placeholder="Or enter PNR (e.g. EDR548219)"
                className="font-mono text-sm uppercase"
              />
              <Button onClick={validate}>Validate</Button>
            </div>
            <div className="rounded-md border border-border p-3 text-xs">
              <div className="font-medium text-success">Last validated: EDR548103</div>
              <div className="mt-1 text-muted-foreground">
                Hana Tesfaye · T-101 · Coach 2 · Seat 7A · 10:42:11
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Live Platform Queues</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {BOARDING_QUEUES.map((q) => {
              const pct = Math.round((q.waiting / q.capacity) * 100);
              return (
                <div
                  key={`${q.station}-${q.platform}`}
                  className="rounded-md border border-border p-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">
                      {q.station} — {q.platform}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{q.train}</span>
                      <span>· ETA {q.eta}</span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span>
                      {q.waiting} waiting / {q.capacity} cap
                    </span>
                    <span
                      className={
                        pct > 80
                          ? "text-destructive font-medium"
                          : pct > 60
                            ? "text-warning-foreground font-medium"
                            : "text-muted-foreground"
                      }
                    >
                      {pct}%
                    </span>
                  </div>
                  <Progress value={pct} className="mt-1.5 h-1.5" />
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <DataTable
          title="Recent Boarding Events"
          data={BOOKINGS.filter((b) => b.status === "boarded" || b.status === "confirmed").slice(
            0,
            8,
          )}
          columns={[
            { key: "pnr", label: "PNR" },
            { key: "passenger", label: "Passenger" },
            { key: "train", label: "Train" },
            { key: "departure", label: "Departure" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    </div>
  );
}
