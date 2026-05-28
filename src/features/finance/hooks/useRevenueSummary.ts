import { useQuery } from "@tanstack/react-query";
import { fetchRevenueSummary } from "../api/revenue";

/** TanStack Query hook example for the finance domain. Mirror this pattern per feature. */
export function useRevenueSummary() {
  return useQuery({
    queryKey: ["finance", "revenue", "summary"],
    queryFn: fetchRevenueSummary,
    staleTime: 30_000,
  });
}
