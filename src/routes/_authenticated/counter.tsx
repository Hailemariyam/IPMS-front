import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PlaceholderPanel } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_authenticated/counter")({
  component: CounterPortal,
});

function CounterPortal() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-5xl">
        <Button asChild variant="ghost" size="sm" className="mb-4">
          <Link to="/">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> All portals
          </Link>
        </Button>
        <PageHeader
          title="Counter POS"
          description="Walk-in ticketing, cash handling, and shift reconciliation."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <PlaceholderPanel
            title="Coming soon"
            hint="Portal scaffolding ready — wire features here."
          />
          <PlaceholderPanel title="Module slot" hint="Add portal-specific widgets here." />
        </div>
      </div>
    </div>
  );
}
