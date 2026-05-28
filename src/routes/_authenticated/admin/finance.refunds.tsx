import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader, KpiCard } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";
import { useFinance, type RefundRow } from "@/store/finance";
import { useAuth } from "@/store/auth";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RefreshCw, CheckCircle2, XCircle, Clock } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/finance/refunds")({
  component: RefundsPage,
});

function RefundsPage() {
  const { refunds, approveRefund, rejectRefund } = useFinance();
  const { user } = useAuth();
  const [action, setAction] = useState<{ row: RefundRow; kind: "approve" | "reject" } | null>(null);
  const [note, setNote] = useState("");

  const stats = useMemo(
    () => ({
      pending: refunds.filter((r) => r.status === "pending_review").length,
      approved: refunds.filter((r) => r.status === "approved").length,
      rejected: refunds.filter((r) => r.status === "rejected").length,
      total: refunds.reduce((s, r) => s + (r.status === "approved" ? r.amount : 0), 0),
    }),
    [refunds],
  );

  function submit() {
    if (!action || !user) return;
    const fn = action.kind === "approve" ? approveRefund : rejectRefund;
    fn(action.row.id, user.fullName, note);
    toast[action.kind === "approve" ? "success" : "error"](
      `Refund ${action.row.id} ${action.kind === "approve" ? "approved" : "rejected"}`,
    );
    setAction(null);
    setNote("");
  }

  return (
    <div>
      <PageHeader title="Refunds" description="Approval queue with full audit trail." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Pending Review"
          value={String(stats.pending)}
          icon={<Clock className="h-4 w-4" />}
        />
        <KpiCard
          label="Approved"
          value={String(stats.approved)}
          trend="up"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <KpiCard
          label="Rejected"
          value={String(stats.rejected)}
          trend="down"
          icon={<XCircle className="h-4 w-4" />}
        />
        <KpiCard
          label="Approved Value"
          value={`ETB ${stats.total.toLocaleString()}`}
          icon={<RefreshCw className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6">
        <DataTable
          data={refunds}
          searchKeys={["id", "bookingId", "passenger"]}
          columns={[
            { key: "id", label: "Refund" },
            { key: "bookingId", label: "Booking" },
            { key: "passenger", label: "Passenger" },
            { key: "amount", label: "Amount", render: (r) => `ETB ${r.amount.toLocaleString()}` },
            { key: "reason", label: "Reason" },
            { key: "requested", label: "Requested" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            {
              key: "decidedBy",
              label: "Decided by",
              render: (r) => r.decidedBy ?? <span className="text-muted-foreground">—</span>,
            },
            {
              key: "actions",
              label: "",
              render: (r) => (
                <Can permission={PERMISSIONS.FINANCE_REFUND_APPROVE}>
                  {r.status === "pending_review" ? (
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs"
                        onClick={() => setAction({ row: r, kind: "approve" })}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 text-xs text-destructive"
                        onClick={() => setAction({ row: r, kind: "reject" })}
                      >
                        Reject
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">{r.decidedAt}</span>
                  )}
                </Can>
              ),
            },
          ]}
        />
      </div>

      <Dialog
        open={!!action}
        onOpenChange={(o) => {
          if (!o) {
            setAction(null);
            setNote("");
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {action?.kind === "approve" ? "Approve refund" : "Reject refund"} {action?.row.id}
            </DialogTitle>
          </DialogHeader>
          {action && (
            <div className="space-y-3 text-sm">
              <div className="rounded-md border border-border bg-muted/40 p-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booking</span>
                  <span>{action.row.bookingId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Passenger</span>
                  <span>{action.row.passenger}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium">ETB {action.row.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reason</span>
                  <span>{action.row.reason}</span>
                </div>
              </div>
              <div>
                <Label htmlFor="note">Decision note</Label>
                <Textarea
                  id="note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Audit note (visible in audit log)"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => {
                setAction(null);
                setNote("");
              }}
            >
              Cancel
            </Button>
            <Button
              variant={action?.kind === "approve" ? "default" : "destructive"}
              onClick={submit}
            >
              Confirm {action?.kind}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
