import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader, KpiCard } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";
import { exportCsv, useFinance } from "@/store/finance";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, FileText, Plus, Send } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/finance/invoices")({
  component: InvoicesPage,
});

function InvoicesPage() {
  const { invoices, createInvoice, markInvoicePaid, sendInvoice } = useFinance();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    customer: "",
    type: "corporate" as "corporate" | "agency" | "government",
    amount: "",
    issued: new Date().toISOString().slice(0, 10),
    due: new Date(Date.now() + 30 * 86400e3).toISOString().slice(0, 10),
  });

  const totals = useMemo(
    () => ({
      outstanding: invoices.filter((i) => i.status !== "paid").reduce((s, i) => s + i.total, 0),
      overdue: invoices.filter((i) => i.status === "overdue").length,
      paidMtd: invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0),
      draft: invoices.filter((i) => i.status === "draft").length,
    }),
    [invoices],
  );

  function submit() {
    const amt = Number(form.amount);
    if (!form.customer || !amt) {
      toast.error("Customer and amount are required");
      return;
    }
    createInvoice({
      customer: form.customer,
      type: form.type,
      amount: amt,
      issued: form.issued,
      due: form.due,
    });
    toast.success("Invoice created");
    setOpen(false);
    setForm({ ...form, customer: "", amount: "" });
  }

  return (
    <div>
      <PageHeader
        title="Invoices"
        description="Corporate, agency, and government billing."
        actions={
          <>
            <Can permission={PERMISSIONS.FINANCE_EXPORT}>
              <Button
                size="sm"
                variant="outline"
                onClick={() => exportCsv("invoices.csv", invoices)}
              >
                <Download className="mr-1.5 h-4 w-4" /> Export
              </Button>
            </Can>
            <Can permission={PERMISSIONS.FINANCE_INVOICE_MANAGE}>
              <Button size="sm" onClick={() => setOpen(true)}>
                <Plus className="mr-1.5 h-4 w-4" /> New invoice
              </Button>
            </Can>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Outstanding"
          value={`ETB ${(totals.outstanding / 1000).toFixed(0)}K`}
          icon={<FileText className="h-4 w-4" />}
        />
        <KpiCard label="Overdue" value={String(totals.overdue)} trend="down" />
        <KpiCard
          label="Paid (MTD)"
          value={`ETB ${(totals.paidMtd / 1000).toFixed(0)}K`}
          trend="up"
        />
        <KpiCard label="Drafts" value={String(totals.draft)} />
      </div>

      <div className="mt-6">
        <DataTable
          data={invoices}
          searchKeys={["id", "customer"]}
          columns={[
            { key: "id", label: "Invoice" },
            { key: "customer", label: "Customer" },
            {
              key: "type",
              label: "Type",
              render: (r) => <span className="capitalize">{r.type}</span>,
            },
            { key: "issued", label: "Issued" },
            { key: "due", label: "Due" },
            { key: "amount", label: "Subtotal", render: (r) => `ETB ${r.amount.toLocaleString()}` },
            { key: "tax", label: "VAT (15%)", render: (r) => `ETB ${r.tax.toLocaleString()}` },
            {
              key: "total",
              label: "Total",
              render: (r) => (
                <span className="font-medium tabular-nums">ETB {r.total.toLocaleString()}</span>
              ),
            },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            {
              key: "actions",
              label: "",
              render: (r) => (
                <Can permission={PERMISSIONS.FINANCE_INVOICE_MANAGE}>
                  <div className="flex gap-1">
                    {r.status === "draft" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs"
                        onClick={() => {
                          sendInvoice(r.id);
                          toast.success(`${r.id} sent`);
                        }}
                      >
                        <Send className="mr-1 h-3 w-3" /> Send
                      </Button>
                    )}
                    {(r.status === "sent" || r.status === "overdue") && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs"
                        onClick={() => {
                          markInvoicePaid(r.id);
                          toast.success(`${r.id} marked paid`);
                        }}
                      >
                        Mark paid
                      </Button>
                    )}
                  </div>
                </Can>
              ),
            },
          ]}
        />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New invoice</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="customer">Customer</Label>
              <Input
                id="customer"
                value={form.customer}
                onChange={(e) => setForm({ ...form, customer: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(v) => setForm({ ...form, type: v as typeof form.type })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="corporate">Corporate</SelectItem>
                    <SelectItem value="agency">Agency</SelectItem>
                    <SelectItem value="government">Government</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="amount">Subtotal (ETB)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="issued">Issued</Label>
                <Input
                  id="issued"
                  type="date"
                  value={form.issued}
                  onChange={(e) => setForm({ ...form, issued: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="due">Due</Label>
                <Input
                  id="due"
                  type="date"
                  value={form.due}
                  onChange={(e) => setForm({ ...form, due: e.target.value })}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">VAT (15%) is calculated automatically.</p>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={submit}>Create draft</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
