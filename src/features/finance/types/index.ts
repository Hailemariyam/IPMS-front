export interface RevenueSummary {
  today: number;
  yesterday: number;
  currency: string;
  byChannel: Array<{ channel: string; amount: number }>;
}
