import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState, type ReactNode } from "react";
import { Search } from "lucide-react";

export interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  title?: string;
  description?: string;
  data: T[];
  columns: Column<T>[];
  searchKeys?: (keyof T)[];
  actions?: ReactNode;
  pageSize?: number;
  emptyMessage?: string;
}

/** Lightweight searchable / paginated table. Swap for AG Grid when backend lands. */
export function DataTable<T extends object>({
  title,
  description,
  data,
  columns,
  searchKeys,
  actions,
  pageSize = 10,
  emptyMessage = "No records.",
}: DataTableProps<T>) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const filtered =
    q && searchKeys?.length
      ? data.filter((row) =>
          searchKeys.some((k) =>
            String(row[k] ?? "")
              .toLowerCase()
              .includes(q.toLowerCase()),
          ),
        )
      : data;

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <Card>
      {(title || actions || searchKeys) && (
        <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
          <div>
            {title && <CardTitle className="text-sm font-semibold">{title}</CardTitle>}
            {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
          </div>
          <div className="flex items-center gap-2">
            {searchKeys && (
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search..."
                  className="h-8 w-48 pl-8 text-sm"
                />
              </div>
            )}
            {actions}
          </div>
        </CardHeader>
      )}
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((c) => (
                  <TableHead key={String(c.key)} className={c.className}>
                    {c.label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="text-center text-sm text-muted-foreground py-10"
                  >
                    {emptyMessage}
                  </TableCell>
                </TableRow>
              ) : (
                pageRows.map((row, idx) => (
                  <TableRow
                    key={
                      ((row as Record<string, unknown>).id as string | number | undefined) ?? idx
                    }
                  >
                    {columns.map((c) => (
                      <TableCell key={String(c.key)} className={c.className}>
                        {c.render
                          ? c.render(row)
                          : String((row as Record<string, unknown>)[c.key as string] ?? "")}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        {filtered.length > pageSize && (
          <div className="flex items-center justify-between border-t border-border px-4 py-2 text-xs text-muted-foreground">
            <span>
              {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of{" "}
              {filtered.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded px-2 py-1 hover:bg-accent disabled:opacity-40"
              >
                Prev
              </button>
              <span className="px-2">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="rounded px-2 py-1 hover:bg-accent disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    confirmed: "bg-success/15 text-success",
    boarded: "bg-info/15 text-info",
    pending: "bg-warning/15 text-warning-foreground",
    pending_review: "bg-warning/15 text-warning-foreground",
    cancelled: "bg-destructive/15 text-destructive",
    failed: "bg-destructive/15 text-destructive",
    rejected: "bg-destructive/15 text-destructive",
    settled: "bg-success/15 text-success",
    approved: "bg-success/15 text-success",
    resolved: "bg-success/15 text-success",
    active: "bg-success/15 text-success",
    published: "bg-success/15 text-success",
    inactive: "bg-muted text-muted-foreground",
    draft: "bg-muted text-muted-foreground",
    completed: "bg-info/15 text-info",
    review: "bg-warning/15 text-warning-foreground",
    scheduled: "bg-info/15 text-info",
    boarding: "bg-info/15 text-info",
    in_transit: "bg-primary/15 text-primary",
    delayed: "bg-destructive/15 text-destructive",
    open: "bg-warning/15 text-warning-foreground",
    investigating: "bg-warning/15 text-warning-foreground",
    mitigating: "bg-info/15 text-info",
    success: "bg-success/15 text-success",
    failure: "bg-destructive/15 text-destructive",
    high: "bg-destructive/15 text-destructive",
    urgent: "bg-destructive/15 text-destructive",
    medium: "bg-warning/15 text-warning-foreground",
    low: "bg-muted text-muted-foreground",
    verified: "bg-success/15 text-success",
  };
  const cls = map[status] ?? "bg-muted text-muted-foreground";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${cls}`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}
