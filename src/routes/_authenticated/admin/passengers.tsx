import { createFileRoute } from "@tanstack/react-router";
import { Crown, ShieldAlert, UserCheck, Users } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { PASSENGERS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/passengers")({
  component: PassengersPage,
});

function PassengersPage() {
  return (
    <div>
      <PageHeader
        title="Passengers"
        description="Passenger directory, KYC status, and travel history."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Total Passengers"
          value="26,884"
          delta="+412 this week"
          trend="up"
          icon={<Users className="h-4 w-4" />}
        />
        <KpiCard
          label="KYC Verified"
          value="24,201"
          delta="90%"
          trend="up"
          icon={<UserCheck className="h-4 w-4" />}
        />
        <KpiCard
          label="Loyalty Members"
          value="8,464"
          delta="+128 this week"
          trend="up"
          icon={<Crown className="h-4 w-4" />}
        />
        <KpiCard
          label="Flagged Accounts"
          value="14"
          delta="+2"
          trend="down"
          icon={<ShieldAlert className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6">
        <DataTable
          title="Passenger Directory"
          data={PASSENGERS}
          searchKeys={["name", "email", "phone", "id"]}
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Name" },
            { key: "email", label: "Email" },
            { key: "phone", label: "Phone" },
            {
              key: "loyalty",
              label: "Tier",
              render: (r) => (
                <StatusBadge
                  status={
                    r.loyalty.toLowerCase() === "platinum"
                      ? "approved"
                      : r.loyalty.toLowerCase() === "gold"
                        ? "scheduled"
                        : "low"
                  }
                />
              ),
            },
            { key: "totalTrips", label: "Trips" },
            {
              key: "totalSpent",
              label: "Spent",
              render: (r) => `ETB ${r.totalSpent.toLocaleString()}`,
            },
            { key: "kyc", label: "KYC", render: (r) => <StatusBadge status={r.kyc} /> },
            {
              key: "actions",
              label: "",
              render: (r) => (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs"
                  onClick={() => toast.info(`Opening profile for ${r.name}`)}
                >
                  View
                </Button>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
