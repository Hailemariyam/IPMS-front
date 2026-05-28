import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader, KpiCard } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/layout/data-table";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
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
import { Textarea } from "@/components/ui/textarea";
import { Download, Plus, Receipt } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/finance/taxes")({
  component: TaxesPage,
});

const VAT_BY_MONTH = [
  { m: "Jan", vat: 410_000 },
  { m: "Feb", vat: 442_000 },
  { m: "Mar", vat: 498_000 },
  { m: "Apr", vat: 520_000 },
  { m: "May", vat: 576_000 },
];

function TaxesPage() {
  const { journal, postAdjustment } = useFinance();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    account: "4100 Ticket Revenue",
    debit: "",
    credit: "",
    memo: "",
    ref: "",
  });

  const totals = useMemo(
    () => ({
      debit: journal.reduce((s, j) => s + j.debit, 0),
      credit: journal.reduce((s, j) => s + j.credit, 0),
    }),
    [journal],
  );

  function submit() {
    const d = Number(form.debit) || 0;
    const c = Number(form.credit) || 0;
    if ((d === 0 && c === 0) || (d > 0 && c > 0)) {
      toast.error("Enter either a debit OR a credit");
      return;
    }
    postAdjustment({
      account: form.account,
      debit: d,
      credit: c,
      memo: form.memo,
      ref: form.ref || "MANUAL",
    });
    toast.success("Journal entry posted");
    setOpen(false);
    setForm({ ...form, debit: "", credit: "", memo: "", ref: "" });
  }

  return (
    <div>
      <PageHeader
        title="Tax & Journal"
        description="VAT accrual, monthly returns, and manual adjustments."
        actions={
          <>
            <Can permission={PERMISSIONS.FINANCE_EXPORT}>
              <Button size="sm" variant="outline" onClick={() => exportCsv("journal.csv", journal)}>
                <Download className="mr-1.5 h-4 w-4" /> Export journal
              </Button>
            </Can>
            <Can permission={PERMISSIONS.FINANCE_ADJUST}>
              <Button size="sm" onClick={() => setOpen(true)}>
                <Plus className="mr-1.5 h-4 w-4" /> Post adjustment
              </Button>
            </Can>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="VAT Payable (MTD)"
          value="ETB 576K"
          icon={<Receipt className="h-4 w-4" />}
        />
        <KpiCard label="VAT Filed (YTD)" value="ETB 2.87M" trend="up" />
        <KpiCard label="Withholding Tax" value="ETB 142K" />
        <KpiCard label="Next Filing" value="2026-06-15" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">VAT — YTD</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={VAT_BY_MONTH}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="vat" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Trial Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Total Debits</dt>
                <dd className="tabular-nums">ETB {totals.debit.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Total Credits</dt>
                <dd className="tabular-nums">ETB {totals.credit.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2">
                <dt className="font-medium">Variance</dt>
                <dd
                  className={`font-medium tabular-nums ${totals.debit === totals.credit ? "text-success" : "text-destructive"}`}
                >
                  ETB {(totals.debit - totals.credit).toLocaleString()}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <DataTable
          title="General Journal"
          data={journal}
          searchKeys={["id", "account", "ref"]}
          columns={[
            { key: "id", label: "Entry" },
            { key: "ts", label: "Timestamp" },
            { key: "account", label: "Account" },
            {
              key: "debit",
              label: "Debit",
              render: (r) =>
                r.debit ? (
                  <span className="tabular-nums">ETB {r.debit.toLocaleString()}</span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                ),
            },
            {
              key: "credit",
              label: "Credit",
              render: (r) =>
                r.credit ? (
                  <span className="tabular-nums">ETB {r.credit.toLocaleString()}</span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                ),
            },
            { key: "memo", label: "Memo" },
            { key: "ref", label: "Ref" },
          ]}
        />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Post manual adjustment</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="acc">Account</Label>
              <Input
                id="acc"
                value={form.account}
                onChange={(e) => setForm({ ...form, account: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="dr">Debit (ETB)</Label>
                <Input
                  id="dr"
                  type="number"
                  value={form.debit}
                  onChange={(e) => setForm({ ...form, debit: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="cr">Credit (ETB)</Label>
                <Input
                  id="cr"
                  type="number"
                  value={form.credit}
                  onChange={(e) => setForm({ ...form, credit: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="ref">Reference</Label>
              <Input
                id="ref"
                value={form.ref}
                onChange={(e) => setForm({ ...form, ref: e.target.value })}
                placeholder="e.g. BK-048210"
              />
            </div>
            <div>
              <Label htmlFor="memo">Memo</Label>
              <Textarea
                id="memo"
                value={form.memo}
                onChange={(e) => setForm({ ...form, memo: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={submit}>Post entry</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
