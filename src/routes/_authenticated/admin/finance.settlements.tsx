import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, KpiCard } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";
import { exportCsv, useFinance } from "@/store/finance";
import { toast } from "sonner";
import { Download, RotateCcw, Wallet } from "lucide-react";
import { useMemo } from "react";

export const Route = createFileRoute("/_authenticated/admin/finance/settlements")({
  component: SettlementsPage,
});

function SettlementsPage() {
  const { settlements, retrySettlement } = useFinance();
  const totals = useMemo(
    () => ({
      gross: settlements.reduce((s, r) => s + r.gross, 0),
      fees: settlements.reduce((s, r) => s + r.fees, 0),
      net: settlements.reduce((s, r) => s + r.net, 0),
      pending: settlements.filter((r) => r.status === "pending").length,
    }),
    [settlements],
  );

  return (
    <div>
      <PageHeader
        title="Settlements"
        description="Acquirer payouts grouped by channel and date."
        actions={
          <Can permission={PERMISSIONS.FINANCE_EXPORT}>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                exportCsv("settlements.csv", settlements);
                toast.success("Exported");
              }}
            >
              <Download className="mr-1.5 h-4 w-4" /> Export
            </Button>
          </Can>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Gross (MTD)"
          value={`ETB ${(totals.gross / 1000).toFixed(0)}K`}
          icon={<Wallet className="h-4 w-4" />}
        />
        <KpiCard
          label="Channel Fees"
          value={`ETB ${(totals.fees / 1000).toFixed(0)}K`}
          trend="down"
        />
        <KpiCard label="Net Payout" value={`ETB ${(totals.net / 1000).toFixed(0)}K`} trend="up" />
        <KpiCard label="Pending" value={String(totals.pending)} />
      </div>

      <div className="mt-6">
        <DataTable
          data={settlements}
          searchKeys={["id", "channel", "reference"]}
          columns={[
            { key: "id", label: "Settlement" },
            { key: "date", label: "Date" },
            { key: "channel", label: "Channel" },
            { key: "gross", label: "Gross", render: (r) => `ETB ${r.gross.toLocaleString()}` },
            {
              key: "fees",
              label: "Fees",
              render: (r) => (
                <span className="text-destructive tabular-nums">
                  - ETB {r.fees.toLocaleString()}
                </span>
              ),
            },
            {
              key: "net",
              label: "Net",
              render: (r) => (
                <span className="font-medium tabular-nums">ETB {r.net.toLocaleString()}</span>
              ),
            },
            { key: "reference", label: "Bank Ref" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            {
              key: "actions",
              label: "",
              render: (r) =>
                r.status === "failed" ? (
                  <Can permission={PERMISSIONS.FINANCE_SETTLEMENT_MANAGE}>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs"
                      onClick={() => {
                        retrySettlement(r.id);
                        toast.success(`Retried ${r.id}`);
                      }}
                    >
                      <RotateCcw className="mr-1 h-3 w-3" /> Retry
                    </Button>
                  </Can>
                ) : null,
            },
          ]}
        />
      </div>
    </div>
  );
}
