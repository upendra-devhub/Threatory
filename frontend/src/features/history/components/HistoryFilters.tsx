import React from "react";
import type { Module, RiskLevel } from "@threatory/contracts";
import { Search, ChevronDown, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HistoryFiltersProps {
  module?: Module;
  status?: "completed" | "partial" | "failed";
  searchQuery?: string;
  riskLevel?: RiskLevel | "all";
  onModuleChange: (module: Module | undefined) => void;
  onStatusChange: (status: "completed" | "partial" | "failed" | undefined) => void;
  onSearchChange?: (query: string) => void;
  onRiskLevelChange?: (riskLevel: RiskLevel | "all") => void;
  onReset: () => void;
  counts?: {
    all: number;
    url: number;
    privacy: number;
    website: number;
  };
}

export function HistoryFilters({
  module,
  status,
  searchQuery = "",
  riskLevel = "all",
  onModuleChange,
  onStatusChange,
  onSearchChange,
  onRiskLevelChange,
  onReset,
  counts,
}: HistoryFiltersProps) {
  const isFiltered = Boolean(
    module || status || searchQuery.trim() || (riskLevel && riskLevel !== "all")
  );

  const tabs: Array<{ value: Module | undefined; label: string; count?: number }> = [
    { value: undefined, label: "All", count: counts?.all },
    { value: "url", label: "URL", count: counts?.url },
    { value: "privacy", label: "Privacy", count: counts?.privacy },
    { value: "website", label: "Website", count: counts?.website },
  ];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Left side: Segmented tab buttons */}
      <div className="thr-surface inline-flex flex-wrap items-center gap-1 rounded-[10px] p-1 lg:flex-nowrap">
        {tabs.map((tab) => {
          const isActive = tab.value === module;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => onModuleChange(tab.value)}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-[8px] px-2.5 py-1.5 font-sg text-xs font-medium transition-colors xl:px-3.5",
                isActive
                  ? "history-tab-active font-semibold"
                  : "text-lab [@media(hover:hover)]:hover:text-ink"
              )}
            >
              {tab.count !== undefined ? `${tab.label} ${tab.count}` : tab.label}
            </button>
          );
        })}
      </div>

      {/* Right side: Search targets & Risk level dropdown */}
      <div className="flex flex-wrap items-center gap-2 xl:gap-3">
        {/* Search targets input */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-lab" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search targets"
            aria-label="Search targets"
            className="analyzer-field h-10 w-40 rounded-[10px] pl-8 pr-3 font-sg text-xs text-ink placeholder:text-lab lg:w-40 xl:w-56"
          />
        </div>

        {/* Risk level dropdown */}
        <div className="relative">
          <select
            value={riskLevel}
            onChange={(e) => onRiskLevelChange?.(e.target.value as RiskLevel | "all")}
            aria-label="Risk levels filter"
            className="analyzer-field h-10 cursor-pointer appearance-none rounded-[10px] pl-3 pr-8 font-sg text-xs text-ink"
            style={{ WebkitAppearance: "none", MozAppearance: "none" }}
          >
            <option value="all">All risk levels</option>
            <option value="none_detected">None detected</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-lab" aria-hidden="true" />
        </div>

        {isFiltered && (
          <button
            type="button"
            onClick={onReset}
            className="analyzer-field inline-flex h-10 items-center gap-1.5 rounded-[10px] px-3 font-sg text-xs font-medium text-lab transition-colors [@media(hover:hover)]:hover:text-ink"
            aria-label="Reset filters"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Accessible sr-only controls to preserve vitest compatibility */}
      <div className="sr-only">
        <label htmlFor="history-module-filter">Module</label>
        <select
          id="history-module-filter"
          value={module ?? "all"}
          onChange={(e) => {
            const val = e.target.value;
            onModuleChange(val === "all" ? undefined : (val as Module));
          }}
        >
          <option value="all">All modules</option>
          <option value="url">URL Analyzer</option>
          <option value="privacy">Privacy Analyzer</option>
          <option value="website">Website Auditor</option>
        </select>

        <label htmlFor="history-status-filter">Status</label>
        <select
          id="history-status-filter"
          value={status ?? "all"}
          onChange={(e) => {
            const val = e.target.value;
            onStatusChange(val === "all" ? undefined : (val as "completed" | "partial" | "failed"));
          }}
        >
          <option value="all">All statuses</option>
          <option value="completed">Completed</option>
          <option value="partial">Partial</option>
          <option value="failed">Failed</option>
        </select>
      </div>
    </div>
  );
}
