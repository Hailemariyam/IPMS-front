import { createFileRoute } from "@tanstack/react-router";
import { FileText, Globe, Plus } from "lucide-react";
import { KpiCard, PageHeader } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, StatusBadge } from "@/components/layout/data-table";
import { CMS_PAGES } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/cms")({ component: CmsPage });

function CmsPage() {
  return (
    <div>
      <PageHeader
        title="Content Management"
        description="Banners, advisories, FAQs, legal pages, and notifications."
        actions={
          <Button size="sm" onClick={() => toast.success("New content draft opened")}>
            <Plus className="mr-1.5 h-4 w-4" /> New Content
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Total Pages" value="42" icon={<FileText className="h-4 w-4" />} />
        <KpiCard
          label="Published"
          value="34"
          delta="81%"
          trend="up"
          icon={<Globe className="h-4 w-4" />}
        />
        <KpiCard label="Drafts" value="6" />
        <KpiCard label="Scheduled" value="2" />
      </div>

      <div className="mt-6">
        <DataTable
          title="Content Library"
          data={CMS_PAGES}
          searchKeys={["title", "author"]}
          columns={[
            { key: "id", label: "ID" },
            { key: "title", label: "Title" },
            { key: "type", label: "Type" },
            { key: "author", label: "Author" },
            { key: "updated", label: "Updated" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            {
              key: "actions",
              label: "",
              render: (r) => (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs"
                  onClick={() => toast.info(`Editing ${r.id}`)}
                >
                  Edit
                </Button>
              ),
            },
          ]}
        />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Localizations</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { lang: "English", code: "en", coverage: 100 },
            { lang: "Amharic", code: "am", coverage: 92 },
            { lang: "Oromo", code: "om", coverage: 78 },
            { lang: "French", code: "fr", coverage: 64 },
          ].map((l) => (
            <div key={l.code} className="rounded-md border border-border p-3">
              <div className="flex items-center justify-between text-sm font-medium">
                {l.lang}
                <span className="text-xs text-muted-foreground">{l.code}</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${l.coverage}%` }} />
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{l.coverage}% coverage</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
