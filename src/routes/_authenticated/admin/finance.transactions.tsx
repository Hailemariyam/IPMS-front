import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";
import { exportCsv, useFinance } from "@/store/finance";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/admin/finance/transactions")({
  component: TransactionsPage,
});

function TransactionsPage() {
  const { transactions } = useFinance();
  const [type, setType] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [detail, setDetail] = useState<(typeof transactions)[number] | null>(null);

  const filtered = useMemo(
    () =>
      transactions.filter(
        (t) => (type === "all" || t.type === type) && (status === "all" || t.status === status),
      ),
    [transactions, type, status],
  );

  return (
    <div>
      <PageHeader
        title="Transactions"
        description="All payments, refunds, and settlements across channels."
        actions={
          <Can permission={PERMISSIONS.FINANCE_EXPORT}>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                exportCsv("transactions.csv", filtered);
                toast.success(`Exported ${filtered.length} rows`);
              }}
            >
              <Download className="mr-1.5 h-4 w-4" /> Export CSV
            </Button>
          </Can>
        }
      />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="h-8 w-40 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="payment">Payment</SelectItem>
            <SelectItem value="refund">Refund</SelectItem>
            <SelectItem value="settlement">Settlement</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-8 w-40 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="settled">Settled</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable
        data={filtered}
        searchKeys={["id", "bookingId", "channel"]}
        columns={[
          { key: "id", label: "Transaction" },
          { key: "ts", label: "Timestamp" },
          {
            key: "type",
            label: "Type",
            render: (r) => <span className="capitalize">{r.type}</span>,
          },
          { key: "channel", label: "Channel" },
          { key: "bookingId", label: "Booking" },
          {
            key: "amount",
            label: "Amount",
            render: (r) => (
              <span className={r.amount < 0 ? "text-destructive tabular-nums" : "tabular-nums"}>
                ETB {r.amount.toLocaleString()}
              </span>
            ),
          },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          {
            key: "actions",
            label: "",
            render: (r) => (
              <Button
                size="sm"
                variant="ghost"
                className="h-7 text-xs"
                onClick={() => setDetail(r)}
              >
                View
              </Button>
            ),
          },
        ]}
      />

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{detail?.id}</DialogTitle>
            <DialogDescription>Transaction detail (mock)</DialogDescription>
          </DialogHeader>
          {detail && (
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <dt className="text-muted-foreground">Type</dt>
              <dd className="capitalize">{detail.type}</dd>
              <dt className="text-muted-foreground">Channel</dt>
              <dd>{detail.channel}</dd>
              <dt className="text-muted-foreground">Amount</dt>
              <dd className="tabular-nums">ETB {detail.amount.toLocaleString()}</dd>
              <dt className="text-muted-foreground">Booking</dt>
              <dd>{detail.bookingId}</dd>
              <dt className="text-muted-foreground">Status</dt>
              <dd>
                <StatusBadge status={detail.status} />
              </dd>
              <dt className="text-muted-foreground">Timestamp</dt>
              <dd>{detail.ts}</dd>
            </dl>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
