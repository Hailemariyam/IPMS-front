// Example feature API. In production, swap for an axios/fetch wrapper hitting your backend.
// Each feature owns its own api/, hooks/, components/, types/ folders.

import type { RevenueSummary } from "../types";

export async function fetchRevenueSummary(): Promise<RevenueSummary> {
  await new Promise((r) => setTimeout(r, 250));
  return {
    today: 1_840_000,
    yesterday: 1_637_000,
    currency: "ETB",
    byChannel: [
      { channel: "Online", amount: 980_000 },
      { channel: "Counter", amount: 620_000 },
      { channel: "Agent", amount: 240_000 },
    ],
  };
}
