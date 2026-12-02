"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { HistoryItem, Module, RiskLevel } from "@threatory/contracts";
import { ChevronRight, Info } from "lucide-react";
import { cn, formatAssessmentLabel } from "@/lib/utils";

export interface RecentScansTableProps {
  recent: HistoryItem[];
}

const MODULE_LABELS: Record<Module, string> = {
  url: "URL",
  privacy: "Privacy",
  website: "Website",
};

const RISK_STYLES: Record<RiskLevel, { chip: string; dot: string }> = {
  none_detected: {
    chip: "border-sev-none/[.55] bg-sev-none/[.08] text-sev-none-text",
    dot: "bg-sev-none",
  },
  low: {
    chip: "border-sev-low/[.55] bg-sev-low/[.08] text-sev-low-text",
    dot: "bg-sev-low",
  },
  medium: {
    chip: "border-sev-medium/[.55] bg-sev-medium/[.08] text-sev-medium-text",
    dot: "bg-sev-medium",
  },
  high: {
    chip: "border-sev-high/[.55] bg-sev-high/[.08] text-sev-high-text",
    dot: "bg-sev-high",
  },
};

function getStatusDotClass(status: string): string {
  if (status === "completed") return "bg-ok";
  if (status === "failed" || status === "blocked") return "bg-err";
  return "bg-lab";
}

function formatRecentDate(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    return isoTimestamp;
  }
  const day = date.getUTCDate();
  const month = date.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  return `${day} ${month}, ${hours}:${minutes}`;
}

export function RecentScansTable({ recent }: RecentScansTableProps) {
  const router = useRouter();

  return (
    <section
      data-intro="panel"
      aria-labelledby="recent-scans-heading"
      className="thr-surface space-y-5 p-5 sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="recent-scans-heading"
          className="font-sg text-[20px] leading-[26px] sm:text-[22px] sm:leading-[28px] xl:text-[24px] xl:leading-[30px] font-[700] tracking-[-0.02em] text-ink"
        >
          Recent scans
        </h2>
        <Link
          href="/history"
          className="font-jb text-[14px] font-normal text-ink underline decoration-[1.5px] underline-offset-4 transition-colors [@media(hover:hover)]:hover:decoration-brand"
        >
          View all history
        </Link>
      </div>

      <div className="w-full overflow-x-hidden">
        <table className="w-full border-collapse text-left" aria-label="Recent scans">
          <thead className="border-b border-line font-jb text-[12px] font-normal uppercase tracking-[0.18em] text-lab max-md:sr-only">
            <tr>
              <th scope="col" className="pb-3.5 pr-2.5 xl:pr-4 font-normal">
                WHEN
              </th>
              <th scope="col" className="px-2.5 xl:px-4 pb-3.5 font-normal">
                MODULE
              </th>
              <th scope="col" className="px-2.5 xl:px-4 pb-3.5 font-normal">
                TARGET
              </th>
              <th scope="col" className="px-2.5 xl:px-4 pb-3.5 font-normal">
                ASSESSMENT
              </th>
              <th scope="col" className="px-2.5 xl:px-4 pb-3.5 font-normal">
                STATUS
              </th>
              <th scope="col" className="pb-3.5 pl-2.5 xl:pl-4 text-right font-normal">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="thr-fade-in divide-y divide-line-soft">
            {recent.map((item) => {
              const reportUrl = `/reports/${encodeURIComponent(item.scanId)}`;
              const moduleLabel = MODULE_LABELS[item.module];
              const riskStyle = RISK_STYLES[item.assessment.riskLevel];
              const statusDotClass = getStatusDotClass(item.status);

              return (
                <tr
                  key={item.scanId}
                  data-intro="row"
                  onClick={() => router.push(reportUrl)}
                  className="cursor-pointer transition-colors [@media(hover:hover)]:hover:bg-wash-1 max-md:grid max-md:grid-cols-[minmax(0,1fr)_auto] max-md:items-center max-md:gap-x-3 max-md:gap-y-2 max-md:py-4"
                >
                  <td
                    data-label="When"
                    className="whitespace-nowrap py-[18px] pr-2.5 xl:pr-4 align-middle font-jb text-[13.5px] font-normal text-lab max-md:col-start-1 max-md:row-start-1 max-md:p-0"
                  >
                    <time dateTime={item.createdAt}>{formatRecentDate(item.createdAt)}</time>
                  </td>

                  <td
                    data-label="Module"
                    className="whitespace-nowrap px-2.5 xl:px-4 py-[18px] align-middle max-md:col-start-1 max-md:row-start-3 max-md:p-0"
                  >
                    <span className="inline-block rounded-none border border-line-strong px-2 py-[2px] font-jb text-[12px] font-normal uppercase tracking-[0.14em] text-ink">
                      {moduleLabel}
                    </span>
                  </td>

                  {/* CRITICAL: Target summary is rendered as PLAIN TEXT only. Never clickable, never raw privacy input */}
                  <td
                    data-label="Target"
                    className="max-w-xs py-[18px] px-2.5 xl:px-4 align-middle lg:max-w-[105px] xl:max-w-sm max-md:col-start-1 max-md:row-start-2 max-md:max-w-none max-md:min-w-0 max-md:p-0"
                  >
                    <span
                      data-testid="recent-target-summary"
                      className="block truncate font-jb text-[13.5px] font-normal text-ink"
                      title={item.targetSummary}
                    >
                      {item.targetSummary}
                    </span>
                  </td>

                  <td
                    data-label="Assessment"
                    className="whitespace-nowrap px-2.5 xl:px-4 py-[18px] align-middle max-md:col-start-2 max-md:row-start-3 max-md:justify-self-end max-md:p-0"
                  >
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-none border px-2 py-0.5 font-jb text-[12.5px] font-normal",
                        riskStyle.chip
                      )}
                    >
                      <span
                        className={cn("h-1.5 w-1.5 shrink-0 rounded-none", riskStyle.dot)}
                        aria-hidden="true"
                      />
                      <span>{formatAssessmentLabel(item.assessment.label)}</span>
                    </span>
                  </td>

                  <td
                    data-label="Status"
                    className="whitespace-nowrap px-2.5 xl:px-4 py-[18px] align-middle max-md:col-start-2 max-md:row-start-1 max-md:justify-self-end max-md:p-0"
                  >
                    <span className="inline-flex items-center gap-2 font-jb text-[13.5px] font-normal text-sub">
                      <span
                        className={cn("h-2 w-2 shrink-0 rounded-none", statusDotClass)}
                        aria-hidden="true"
                      />
                      <span className="capitalize">{item.status}</span>
                    </span>
                  </td>

                  <td className="whitespace-nowrap py-[18px] pl-2.5 xl:pl-4 text-right align-middle max-md:col-start-2 max-md:row-start-2 max-md:justify-self-end max-md:p-0">
                    <Link
                      href={reportUrl}
                      aria-label="View"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex min-h-[28px] items-center justify-center text-lab transition-colors [@media(hover:hover)]:hover:text-ink"
                    >
                      <span className="sr-only">View</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Data retention notice */}
      <div className="hairline-t flex items-start gap-2.5 pt-4 font-jb text-xs text-lab">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-lab" aria-hidden="true" />
        <p className="leading-relaxed">
          Privacy reports are kept for 7 days and other reports for 30 days, then deleted automatically. You can delete any report earlier.
          <span className="sr-only">
            Reports belong to this browser session and expire automatically: privacy reports expire after 7 days, and URL and website reports after 30 days.
          </span>
        </p>
      </div>
    </section>
  );
}
