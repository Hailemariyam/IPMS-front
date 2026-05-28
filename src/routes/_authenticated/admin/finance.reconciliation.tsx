import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, KpiCard } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { Progress } from "@/components/ui/progress";
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";
import { toast } from "sonner";
import { RefreshCw, FileWarning, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/finance/reconciliation")({
  component: ReconciliationPage,
});

interface MismatchRow extends Record<string, unknown> {
  id: string;
  date: string;
  channel: string;
  expected: number;
  received: number;
  diff: number;
  reference: string;
  status: string;
}

const SEED: MismatchRow[] = Array.from({ length: 9 }, (_, i) => {
  const expected = 180_000 + ((i * 7_341) % 320_000);
  const received = expected - (i % 3 === 0 ? Math.round(expected * 0.012) : 0);
  return {
    id: `MM-${String(1010 + i).padStart(4, "0")}`,
    date: `2026-05-${String(8 + i).padStart(2, "0")}`,
    channel: ["Telebirr", "M-Pesa", "Visa", "MasterCard", "Cash"][i % 5],
    expected,
    received,
    diff: received - expected,
    reference: `BR-${100100 + i}`,
    status: i % 3 === 0 ? "open" : "resolved",
  };
});

function ReconciliationPage() {
  const [rows, setRows] = useState<MismatchRow[]>(SEED);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(100);

  const openMismatches = rows.filter((r) => r.status === "open").length;
  const totalDiff = rows.filter((r) => r.status === "open").reduce((s, r) => s + r.diff, 0);

  function runJob() {
    setRunning(true);
    setProgress(0);
    const start = Date.now();
    const t = setInterval(() => {
      const p = Math.min(100, Math.round(((Date.now() - start) / 1800) * 100));
      setProgress(p);
      if (p >= 100) {
        clearInterval(t);
        setRunning(false);
        toast.success("Reconciliation complete — 1,847 records matched");
      }
    }, 120);
  }

  function resolve(id: string) {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status: "resolved" } : r)));
    toast.success(`Mismatch ${id} resolved`);
  }

  return (
    <div>
      <PageHeader
        title="Reconciliation"
        description="Match bank settlement files against system transactions."
        actions={
          <Can permission={PERMISSIONS.FINANCE_RECONCILE}>
            <Button size="sm" onClick={runJob} disabled={running}>
              <RefreshCw className={`mr-1.5 h-4 w-4 ${running ? "animate-spin" : ""}`} />
              {running ? "Running..." : "Run reconciliation"}
            </Button>
          </Can>
        }
      />

      {running && (
        <div className="mb-4">
          <Progress value={progress} />
          <p className="mt-1 text-xs text-muted-foreground">Matching transactions — {progress}%</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Today's Match Rate"
          value="98.7%"
          trend="up"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <KpiCard
          label="Open Mismatches"
          value={String(openMismatches)}
          trend="down"
          icon={<FileWarning className="h-4 w-4" />}
        />
        <KpiCard
          label="Net Difference"
          value={`ETB ${totalDiff.toLocaleString()}`}
          trend={totalDiff < 0 ? "down" : "flat"}
        />
        <KpiCard label="Last Job" value="2 min ago" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Mismatch Queue</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              data={rows}
              columns={[
                { key: "id", label: "ID" },
                { key: "date", label: "Date" },
                { key: "channel", label: "Channel" },
                {
                  key: "expected",
                  label: "Expected",
                  render: (r) => `ETB ${r.expected.toLocaleString()}`,
                },
                {
                  key: "received",
                  label: "Received",
                  render: (r) => `ETB ${r.received.toLocaleString()}`,
                },
                {
                  key: "diff",
                  label: "Diff",
                  render: (r) => (
                    <span className={r.diff < 0 ? "text-destructive tabular-nums" : "tabular-nums"}>
                      ETB {r.diff.toLocaleString()}
                    </span>
                  ),
                },
                {
                  key: "status",
                  label: "Status",
                  render: (r) => <StatusBadge status={r.status} />,
                },
                {
                  key: "actions",
                  label: "",
                  render: (r) =>
                    r.status === "open" ? (
                      <Can permission={PERMISSIONS.FINANCE_ADJUST}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 text-xs"
                          onClick={() => resolve(r.id)}
                        >
                          Resolve
                        </Button>
                      </Can>
                    ) : null,
                },
              ]}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Channel Health (24h)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              { c: "Telebirr", v: 99.4 },
              { c: "Visa", v: 99.1 },
              { c: "M-Pesa", v: 97.8 },
              { c: "MasterCard", v: 98.6 },
              { c: "Cash", v: 100 },
            ].map((row) => (
              <div key={row.c}>
                <div className="mb-1 flex justify-between text-xs">
                  <span>{row.c}</span>
                  <span className="tabular-nums">{row.v}%</span>
                </div>
                <Progress value={row.v} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
