import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Plus, Ticket, TrendingDown, TrendingUp } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";
import { BOOKINGS, ROUTES, TRAINS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/ticketing")({
  component: TicketingPage,
});

function TicketingPage() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <PageHeader
        title="Ticketing & Booking"
        description="Manage reservations, PNRs, cancellations, and seat inventory."
        actions={
          <Can permission={PERMISSIONS.TICKETING_BOOK}>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-1.5 h-4 w-4" /> New Booking
                </Button>
              </DialogTrigger>
              <NewBookingDialog onDone={() => setOpen(false)} />
            </Dialog>
          </Can>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Bookings (24h)"
          value="9,213"
          delta="+4.1%"
          trend="up"
          icon={<Ticket className="h-4 w-4" />}
        />
        <KpiCard
          label="Confirmed"
          value="8,712"
          delta="94.6%"
          trend="up"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <KpiCard
          label="Cancellations"
          value="284"
          delta="-3.2%"
          trend="up"
          icon={<TrendingDown className="h-4 w-4" />}
        />
        <KpiCard
          label="Avg. Ticket Value"
          value="ETB 612"
          delta="+1.8%"
          trend="up"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6">
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>
          {(["all", "confirmed", "pending", "cancelled"] as const).map((tab) => (
            <TabsContent value={tab} key={tab} className="mt-4">
              <DataTable
                data={tab === "all" ? BOOKINGS : BOOKINGS.filter((b) => b.status === tab)}
                searchKeys={["pnr", "passenger", "route"]}
                pageSize={10}
                columns={[
                  { key: "pnr", label: "PNR" },
                  { key: "passenger", label: "Passenger" },
                  { key: "route", label: "Route" },
                  { key: "train", label: "Train" },
                  { key: "class", label: "Class" },
                  { key: "channel", label: "Channel" },
                  { key: "departure", label: "Departure" },
                  {
                    key: "amount",
                    label: "Amount",
                    render: (r) => `ETB ${r.amount.toLocaleString()}`,
                  },
                  {
                    key: "status",
                    label: "Status",
                    render: (r) => <StatusBadge status={r.status} />,
                  },
                  {
                    key: "actions",
                    label: "",
                    render: (r) => (
                      <Can permission={PERMISSIONS.TICKETING_CANCEL}>
                        {r.status === "confirmed" || r.status === "pending" ? (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 text-xs text-destructive"
                            onClick={() => toast.success(`Booking ${r.pnr} cancelled`)}
                          >
                            Cancel
                          </Button>
                        ) : null}
                      </Can>
                    ),
                  },
                ]}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Today's Seat Inventory</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINS.map((t) => {
            const sold = Math.round(t.capacity * (t.occupancy / 100));
            return (
              <div key={t.id} className="rounded-md border border-border p-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">
                    {t.id} · {t.name}
                  </div>
                  <StatusBadge status={t.status} />
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  {sold} / {t.capacity} seats sold
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${t.occupancy}%` }} />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}

function NewBookingDialog({ onDone }: { onDone: () => void }) {
  const [route, setRoute] = useState("");
  const [train, setTrain] = useState("");
  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>New Booking</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4 py-2">
        <div className="grid gap-2">
          <Label>Passenger name</Label>
          <Input placeholder="Full name" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-2">
            <Label>Route</Label>
            <Select value={route} onValueChange={setRoute}>
              <SelectTrigger>
                <SelectValue placeholder="Select route" />
              </SelectTrigger>
              <SelectContent>
                {ROUTES.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Train</Label>
            <Select value={train} onValueChange={setTrain}>
              <SelectTrigger>
                <SelectValue placeholder="Select train" />
              </SelectTrigger>
              <SelectContent>
                {TRAINS.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.id} — {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-2">
            <Label>Class</Label>
            <Select defaultValue="Economy">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="First">First</SelectItem>
                <SelectItem value="Business">Business</SelectItem>
                <SelectItem value="Economy">Economy</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Date</Label>
            <Input type="date" />
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button
          onClick={() => {
            toast.success("Booking created — PNR EDR548219");
            onDone();
          }}
        >
          Create Booking
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
