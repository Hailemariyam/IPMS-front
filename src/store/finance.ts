import { create } from "zustand";
import { REFUND_QUEUE, TRANSACTIONS } from "@/lib/mock-data";

export interface RefundRow {
  id: string;
  bookingId: string;
  passenger: string;
  amount: number;
  reason: string;
  requested: string;
  status: string;
  note?: string;
  decidedBy?: string;
  decidedAt?: string;
}

export interface SettlementRow {
  id: string;
  channel: string;
  date: string;
  gross: number;
  fees: number;
  net: number;
  status: "pending" | "settled" | "failed";
  reference: string;
}

export interface InvoiceRow {
  id: string;
  customer: string;
  type: "corporate" | "agency" | "government";
  issued: string;
  due: string;
  amount: number;
  tax: number;
  total: number;
  status: "draft" | "sent" | "paid" | "overdue";
}

export interface JournalRow {
  id: string;
  ts: string;
  account: string;
  debit: number;
  credit: number;
  memo: string;
  ref: string;
}

const CHANNELS = ["Telebirr", "M-Pesa", "Visa", "MasterCard", "Cash"];
const CUSTOMERS = [
  "Ethio Telecom",
  "UN OCHA",
  "Heineken Brewery",
  "Awash Bank",
  "MoT",
  "DHL Ethiopia",
  "EthioPost",
  "Total Energies",
];

function seedSettlements(): SettlementRow[] {
  return Array.from({ length: 14 }, (_, i) => {
    const gross = 220_000 + ((i * 4_211) % 480_000);
    const fees = Math.round(gross * 0.018);
    return {
      id: `STL-${String(7100 + i).padStart(5, "0")}`,
      channel: CHANNELS[i % CHANNELS.length],
      date: `2026-05-${String(2 + i).padStart(2, "0")}`,
      gross,
      fees,
      net: gross - fees,
      status: (["settled", "settled", "pending", "settled", "failed"] as const)[i % 5],
      reference: `BR-${100200 + i}`,
    };
  });
}

function seedInvoices(): InvoiceRow[] {
  return Array.from({ length: 12 }, (_, i) => {
    const amount = 18_000 + ((i * 3_733) % 240_000);
    const tax = Math.round(amount * 0.15);
    const statuses: InvoiceRow["status"][] = ["paid", "sent", "draft", "overdue", "paid", "sent"];
    return {
      id: `INV-${String(2026000 + i).padStart(7, "0")}`,
      customer: CUSTOMERS[i % CUSTOMERS.length],
      type: (["corporate", "agency", "government"] as const)[i % 3],
      issued: `2026-05-${String(1 + i).padStart(2, "0")}`,
      due: `2026-06-${String(1 + i).padStart(2, "0")}`,
      amount,
      tax,
      total: amount + tax,
      status: statuses[i % statuses.length],
    };
  });
}

function seedJournal(): JournalRow[] {
  const accounts = [
    "4100 Ticket Revenue",
    "1100 Cash",
    "2100 Refunds Payable",
    "2300 VAT Payable",
    "1200 AR — Corporate",
    "5100 Channel Fees",
  ];
  return Array.from({ length: 16 }, (_, i) => {
    const isDebit = i % 2 === 0;
    const amt = 4_000 + ((i * 911) % 90_000);
    return {
      id: `JE-${String(50100 + i).padStart(6, "0")}`,
      ts: `2026-05-16 0${(i % 9) + 1}:${String((i * 13) % 60).padStart(2, "0")}`,
      account: accounts[i % accounts.length],
      debit: isDebit ? amt : 0,
      credit: isDebit ? 0 : amt,
      memo: ["Booking settlement", "Refund posted", "VAT accrual", "Daily sweep", "Channel fee"][
        i % 5
      ],
      ref: `BK-${48210 + i}`,
    };
  });
}

interface FinanceState {
  refunds: RefundRow[];
  settlements: SettlementRow[];
  invoices: InvoiceRow[];
  journal: JournalRow[];
  transactions: typeof TRANSACTIONS;
  approveRefund: (id: string, by: string, note?: string) => void;
  rejectRefund: (id: string, by: string, note?: string) => void;
  retrySettlement: (id: string) => void;
  markInvoicePaid: (id: string) => void;
  sendInvoice: (id: string) => void;
  createInvoice: (
    inv: Omit<InvoiceRow, "id" | "tax" | "total" | "status"> & { status?: InvoiceRow["status"] },
  ) => void;
  postAdjustment: (entry: Omit<JournalRow, "id" | "ts">) => void;
}

export const useFinance = create<FinanceState>((set) => ({
  refunds: REFUND_QUEUE.map((r) => ({ ...r })),
  settlements: seedSettlements(),
  invoices: seedInvoices(),
  journal: seedJournal(),
  transactions: TRANSACTIONS,
  approveRefund: (id, by, note) =>
    set((s) => ({
      refunds: s.refunds.map((r) =>
        r.id === id
          ? {
              ...r,
              status: "approved",
              decidedBy: by,
              decidedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
              note,
            }
          : r,
      ),
    })),
  rejectRefund: (id, by, note) =>
    set((s) => ({
      refunds: s.refunds.map((r) =>
        r.id === id
          ? {
              ...r,
              status: "rejected",
              decidedBy: by,
              decidedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
              note,
            }
          : r,
      ),
    })),
  retrySettlement: (id) =>
    set((s) => ({
      settlements: s.settlements.map((r) => (r.id === id ? { ...r, status: "settled" } : r)),
    })),
  markInvoicePaid: (id) =>
    set((s) => ({ invoices: s.invoices.map((i) => (i.id === id ? { ...i, status: "paid" } : i)) })),
  sendInvoice: (id) =>
    set((s) => ({ invoices: s.invoices.map((i) => (i.id === id ? { ...i, status: "sent" } : i)) })),
  createInvoice: (inv) =>
    set((s) => {
      const tax = Math.round(inv.amount * 0.15);
      const next: InvoiceRow = {
        id: `INV-${String(2026000 + s.invoices.length + 1).padStart(7, "0")}`,
        tax,
        total: inv.amount + tax,
        status: inv.status ?? "draft",
        ...inv,
      };
      return { invoices: [next, ...s.invoices] };
    }),
  postAdjustment: (entry) =>
    set((s) => {
      const next: JournalRow = {
        id: `JE-${String(50100 + s.journal.length + 1).padStart(6, "0")}`,
        ts: new Date().toISOString().slice(0, 16).replace("T", " "),
        ...entry,
      };
      return { journal: [next, ...s.journal] };
    }),
}));

export function exportCsv<T extends object>(filename: string, rows: T[]) {
  if (!rows.length) return;
  const cols = Object.keys(rows[0] as Record<string, unknown>);
  const escape = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [
    cols.join(","),
    ...rows.map((r) => cols.map((c) => escape((r as Record<string, unknown>)[c])).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
