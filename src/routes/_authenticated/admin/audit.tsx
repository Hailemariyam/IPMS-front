import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, Download, ShieldCheck, XCircle } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { AUDIT_LOG } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/audit")({ component: AuditPage });

function AuditPage() {
  return (
    <div>
      <PageHeader
        title="Audit Log"
        description="Tamper-evident record of all sensitive admin actions."
        actions={
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.success("Audit log exported (signed CSV)")}
          >
            <Download className="mr-1.5 h-4 w-4" /> Export
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Events (24h)" value="1,284" icon={<ClipboardList className="h-4 w-4" />} />
        <KpiCard
          label="Success"
          value={`${AUDIT_LOG.filter((e) => e.result === "success").length} / ${AUDIT_LOG.length}`}
          icon={<ShieldCheck className="h-4 w-4" />}
        />
        <KpiCard
          label="Failures"
          value={String(AUDIT_LOG.filter((e) => e.result === "failure").length)}
          delta="review"
          trend="down"
          icon={<XCircle className="h-4 w-4" />}
        />
        <KpiCard label="Retention" value="7 yrs" delta="immutable" trend="up" />
      </div>

      <div className="mt-6">
        <DataTable
          title="Audit Events"
          data={AUDIT_LOG}
          searchKeys={["id", "actor", "action", "target"]}
          pageSize={12}
          columns={[
            { key: "id", label: "Event" },
            { key: "ts", label: "Timestamp" },
            { key: "actor", label: "Actor" },
            { key: "action", label: "Action" },
            { key: "target", label: "Target" },
            { key: "ip", label: "IP" },
            { key: "result", label: "Result", render: (r) => <StatusBadge status={r.result} /> },
          ]}
        />
      </div>
    </div>
  );
}
