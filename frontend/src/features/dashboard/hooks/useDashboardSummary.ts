import { useQuery } from "@tanstack/react-query";
import { getDashboardSummary, queryKeys } from "@/lib/api-client";

export interface UseDashboardSummaryOptions {
  enabled?: boolean;
}

export function useDashboardSummary(options: UseDashboardSummaryOptions = {}) {
  return useQuery({
    queryKey: queryKeys.dashboardSummary(),
    queryFn: ({ signal }) => getDashboardSummary({ signal }),
    enabled: options.enabled ?? true,
  });
}
