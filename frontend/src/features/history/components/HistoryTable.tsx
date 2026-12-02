"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { HistoryItem, Module, RiskLevel } from "@threatory/contracts";
import { ChevronRight, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

const MODULE_LABELS: Record<Module, string> = {
  url: "URL",
  privacy: "Privacy",
  website: "Website",
};

const MODULE_CLASSES: Record<Module, string> = {
  url: "border border-line-strong text-ink bg-wash-1",
  website: "border border-line-strong text-ink bg-wash-1",
  privacy: "border border-line-strong text-ink bg-wash-1",
};

const RISK_BADGE_CLASSES: Record<RiskLevel, { badge: string; dot: string }> = {
  none_detected: {
    badge: "border border-sev-none/55 bg-sev-none/[0.08] text-sev-none-text",
    dot: "bg-sev-none",
  },
  low: {
    badge: "border border-sev-low/55 bg-sev-low/[0.08] text-sev-low-text",
    dot: "bg-sev-low",
  },
  medium: {
    badge: "border border-sev-medium/55 bg-sev-medium/[0.08] text-sev-medium-text",
    dot: "bg-sev-medium",
  },
  high: {
    badge: "border border-sev-high/55 bg-sev-high/[0.08] text-sev-high-text",
    dot: "bg-sev-high",
  },
};

const STATUS_DOT_CLASSES: Record<HistoryItem["status"], string> = {
  completed: "bg-ok",
  partial: "bg-lab",
  failed: "bg-err",
};

function formatHistoryDate(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    return isoTimestamp;
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  }).format(date);
}

export interface HistoryTableProps {
  items: HistoryItem[];
  onDelete?: (scanId: string) => void;
}

export function HistoryTable({ items, onDelete }: HistoryTableProps) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-none border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm" aria-label="Scan history list">
          <thead className="border-b border-border bg-card text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-6 py-3.5">WHEN</th>
              <th scope="col" className="px-4 py-3.5">MODULE</th>
              <th scope="col" className="px-4 py-3.5">TARGET</th>
              <th scope="col" className="px-4 py-3.5">ASSESSMENT</th>
              <th scope="col" className="px-4 py-3.5">STATUS</th>
              <th scope="col" className="px-6 py-3.5 text-right"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => {
              const reportUrl = `/reports/${encodeURIComponent(item.scanId)}`;
              const riskCfg = RISK_BADGE_CLASSES[item.assessment.riskLevel] ?? RISK_BADGE_CLASSES.none_detected;
              const statusDot = STATUS_DOT_CLASSES[item.status] ?? "bg-muted-foreground";

              return (
                <tr
                  key={item.scanId}
                  data-testid="history-table-row"
                  onClick={() => router.push(reportUrl)}
                  className="cursor-pointer transition-colors hover:bg-muted/40"
                >
                  {/* When / Timestamp */}
                  <td className="whitespace-nowrap px-6 py-3.5 text-xs font-medium text-muted-foreground">
                    <time dateTime={item.createdAt}>{formatHistoryDate(item.createdAt)}</time>
                  </td>

                  {/* Module badge */}
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-none px-2 py-0.5 text-xs font-semibold",
                        MODULE_CLASSES[item.module] ?? "border border-border text-foreground"
                      )}
                    >
                      {MODULE_LABELS[item.module]}
                    </span>
                  </td>

                  {/* Plain text target - strictly not an <a> tag */}
                  <td className="max-w-md px-4 py-3.5">
                    <span
                      data-testid="history-target-summary"
                      className="block truncate font-mono text-xs text-foreground"
                      title={item.targetSummary}
                    >
                      {item.targetSummary}
                    </span>
                  </td>

                  {/* Assessment risk badge */}
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-none px-2.5 py-0.5 text-xs font-semibold",
                        riskCfg.badge
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-none", riskCfg.dot)} aria-hidden="true" />
                      <span>{item.assessment.label}</span>
                    </span>
                  </td>

                  {/* Status dot + text */}
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium capitalize text-foreground">
                      <span className={cn("h-1.5 w-1.5 rounded-none", statusDot)} aria-hidden="true" />
                      <span>{item.status}</span>
                    </span>
                  </td>

                  {/* Actions: Trash button + Right Chevron Link */}
                  <td className="whitespace-nowrap px-6 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => onDelete?.(item.scanId)}
                        aria-label={`Delete scan ${item.scanId}`}
                        className="rounded-none p-1.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <Link
                        href={reportUrl}
                        aria-label={`View report ${item.scanId}`}
                        className="rounded-none p-1 text-muted-foreground hover:text-foreground transition-colors inline-flex items-center"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">View report</span>
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
