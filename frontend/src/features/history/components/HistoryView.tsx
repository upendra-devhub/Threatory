"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Module, RiskLevel } from "@threatory/contracts";
import { History as HistoryIcon } from "lucide-react";
import { EmptyState } from "@/components/reports/EmptyState";
import { ErrorState } from "@/components/reports/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary";
import { useHistoryQuery } from "../hooks/useHistoryQuery";
import { HistoryFilters } from "./HistoryFilters";
import { HistoryPagination } from "./HistoryPagination";
import { HistoryTable } from "./HistoryTable";

const DEFAULT_LIMIT = 8;

export function HistoryView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read URL search params
  const rawModule = searchParams.get("module");
  const moduleFilter: Module | undefined =
    rawModule === "url" || rawModule === "privacy" || rawModule === "website"
      ? rawModule
      : undefined;

  const rawStatus = searchParams.get("status");
  const statusFilter: "completed" | "partial" | "failed" | undefined =
    rawStatus === "completed" || rawStatus === "partial" || rawStatus === "failed"
      ? rawStatus
      : undefined;

  const rawPage = parseInt(searchParams.get("page") ?? "1", 10);
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  const [searchQuery, setSearchQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState<RiskLevel | "all">("all");

  // Query API
  const { data, error, isPending, isFetching, refetch } = useHistoryQuery({
    module: moduleFilter,
    status: statusFilter,
    page,
    limit: DEFAULT_LIMIT,
  });

  // Fetch accurate module totals once the history list query completes
  const { data: summaryData } = useDashboardSummary({ enabled: Boolean(data) });

  // URL search params updater
  const updateQuery = (updates: {
    module?: Module | null;
    status?: "completed" | "partial" | "failed" | null;
    page?: number;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    if (updates.module !== undefined) {
      if (updates.module) params.set("module", updates.module);
      else params.delete("module");
    }

    if (updates.status !== undefined) {
      if (updates.status) params.set("status", updates.status);
      else params.delete("status");
    }

    if (updates.page !== undefined) {
      if (updates.page > 1) params.set("page", String(updates.page));
      else params.delete("page");
    }

    const queryStr = params.toString();
    const targetUrl = queryStr ? `${pathname}?${queryStr}` : pathname;
    router.push(targetUrl);
  };

  const handleModuleChange = (newModule: Module | undefined) => {
    updateQuery({ module: newModule ?? null, page: 1 });
  };

  const handleStatusChange = (newStatus: "completed" | "partial" | "failed" | undefined) => {
    updateQuery({ status: newStatus ?? null, page: 1 });
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setRiskFilter("all");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("module");
    params.delete("status");
    params.delete("page");
    const queryStr = params.toString();
    router.push(queryStr ? `${pathname}?${queryStr}` : pathname);
  };

  const handlePageChange = (newPage: number) => {
    updateQuery({ page: newPage });
  };

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const visibleItems = data
    ? data.items.filter((item) => {
        if (riskFilter !== "all" && item.assessment.riskLevel !== riskFilter) {
          return false;
        }
        if (
          normalizedSearch &&
          !item.targetSummary.toLowerCase().includes(normalizedSearch)
        ) {
          return false;
        }
        return true;
      })
    : [];

  const moduleCounts = summaryData
    ? {
        all: summaryData.totalScans,
        url: summaryData.byModule.url,
        privacy: summaryData.byModule.privacy,
        website: summaryData.byModule.website,
      }
    : !moduleFilter && !statusFilter && data && data.total <= data.items.length
      ? {
          all: data.total,
          url: data.items.filter((item) => item.module === "url").length,
          privacy: data.items.filter((item) => item.module === "privacy").length,
          website: data.items.filter((item) => item.module === "website").length,
        }
      : undefined;

  const isFiltered = Boolean(
    moduleFilter || statusFilter || normalizedSearch || riskFilter !== "all"
  );

  return (
    <div className="relative" data-testid="history-view">
      {/* Shared dark/light wave background assets confined to main pane */}
      <div
        className="url-analyzer-bg pointer-events-none fixed inset-0 z-0 lg:left-[264px] xl:left-[280px] print:hidden"
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-5 sm:space-y-6 md:flex md:min-h-[min(calc(100vh-9rem),760px)] md:flex-col md:gap-5 md:space-y-0 lg:h-[calc(100vh-5.75rem)] lg:min-h-0 lg:overflow-hidden xl:h-[min(calc(100vh-6rem),730px)]">
        {/* Page Header */}
        <div className="shrink-0">
          <div className="mb-3 h-[3px] w-10 bg-brand" aria-hidden="true" />
          <h1 className="font-sg text-[36px] leading-[40px] tracking-[-1.2px] sm:text-[42px] sm:leading-[46px] sm:tracking-[-1.4px] lg:text-[46px] lg:leading-[50px] lg:tracking-[-1.5px] font-[700] text-ink">
            Scan history
          </h1>
          <p className="mt-2 max-w-3xl font-sg text-[15px] leading-[22px] sm:text-[16px] sm:leading-[24px] font-normal text-ink/75">
            Every report saved to your account. Reports expire automatically and can be deleted at any time.
          </p>
        </div>

        {/* Top Filter Controls */}
        <div className="shrink-0">
          <HistoryFilters
            module={moduleFilter}
            status={statusFilter}
            searchQuery={searchQuery}
            riskLevel={riskFilter}
            counts={moduleCounts}
            onModuleChange={handleModuleChange}
            onStatusChange={handleStatusChange}
            onSearchChange={setSearchQuery}
            onRiskLevelChange={setRiskFilter}
            onReset={handleResetFilters}
          />
        </div>

        {/* Main Content Area */}
        {isPending ? (
          <div className="url-panel space-y-3 p-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : error ? (
          <ErrorState
            title="Unable to load history"
            description={error.message || "Failed to retrieve scan history. Please try again."}
            onRetry={() => {
              void refetch();
            }}
            isRetrying={isFetching}
            className="url-panel border border-line-strong border-l-2 border-l-brand p-6"
          />
        ) : visibleItems.length === 0 ? (
          isFiltered ? (
            <EmptyState
              icon={HistoryIcon}
              title="No matching scans"
              description="No scans match the currently selected filters."
            >
              <Button type="button" variant="outline" size="sm" onClick={handleResetFilters}>
                Clear filters
              </Button>
            </EmptyState>
          ) : (
            <EmptyState
              icon={HistoryIcon}
              title="No scans yet"
              description="You have not run any scans yet. Run your first security check to see your saved reports here."
            >
              <div className="pt-2">
                <Button asChild size="sm" className="url-submit-btn rounded-[10px] font-medium text-white">
                  <Link href="/url-analyzer">Run a scan</Link>
                </Button>
              </div>
            </EmptyState>
          )
        ) : (
          <div className="space-y-4 md:flex md:min-h-0 md:flex-1 md:flex-col md:gap-4 md:space-y-0">
            {/* Main Scans Table */}
            <HistoryTable items={visibleItems} />

            {/* Pagination Controls */}
            {data && data.total > 0 && (
              <div className="shrink-0">
                <HistoryPagination
                  page={data.page}
                  limit={data.limit}
                  total={data.total}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
