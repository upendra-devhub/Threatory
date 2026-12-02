"use client";

import Link from "next/link";
import { useState } from "react";
import { Globe, Link2, UserCheck } from "lucide-react";
import { ArrowIcon } from "@/components/brand/ArrowIcon";
import { ErrorState } from "@/components/reports/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardSummary } from "../hooks/useDashboardSummary";
import { useIntro } from "../hooks/useIntro";
import { ModuleBarChart } from "./ModuleBarChart";
import { NewScanModal } from "./NewScanModal";
import { RecentScansTable } from "./RecentScansTable";
import { RiskLevelDonutChart } from "./RiskLevelDonutChart";
import { StartScanCard } from "./StartScanCard";
import { StatCards } from "./StatCards";

export function DashboardView() {
  const { data, error, isPending, isFetching, refetch } = useDashboardSummary();
  const [newScanOpen, setNewScanOpen] = useState(false);

  const isEmpty = Boolean(data && data.totalScans === 0);
  const { playIntro } = useIntro({ dataReady: Boolean(data) });

  const starterTools = [
    {
      title: "URL Analyzer",
      description: "Check whether a link looks like phishing, without opening it.",
      href: "/url-analyzer",
      icon: Link2,
    },
    {
      title: "Privacy Analyzer",
      description: "See what the details you choose to share could reveal.",
      href: "/privacy-analyzer",
      icon: UserCheck,
    },
    {
      title: "Website Auditor",
      description: "Review the security setup of a site you are allowed to test.",
      href: "/website-auditor",
      icon: Globe,
    },
  ];

  return (
    <div className="relative" data-testid="dashboard-view">
      {/* Shared dark/light wave background assets confined to main pane */}
      <div
        className="url-analyzer-bg pointer-events-none fixed inset-0 z-0 lg:left-[264px] xl:left-[280px] print:hidden"
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-9 sm:space-y-11 lg:space-y-12 xl:space-y-14">
      {/* Top Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div
            data-intro="rule"
            className="mb-4 h-[2px] w-9 origin-left bg-brand"
            aria-hidden="true"
          />
          <div className="overflow-hidden pb-[6px] -mb-[6px]">
            <h1
              data-intro="title"
              className="font-sg text-[34px] leading-[38px] tracking-[-1.2px] sm:text-[40px] sm:leading-[44px] sm:tracking-[-1.4px] lg:text-[44px] lg:leading-[48px] lg:tracking-[-1.5px] xl:text-[48px] xl:leading-[52px] xl:tracking-[-1.7px] font-[700] text-ink"
            >
              Dashboard
            </h1>
          </div>
          <p
            data-intro="sub"
            className="mt-2 font-jb text-[14.5px] leading-[21px] sm:text-[15.5px] sm:leading-[23px] lg:text-[16px] lg:leading-[24px] xl:text-[17px] xl:leading-[24px] font-normal text-sub"
          >
            {isEmpty
              ? "Your security checks will appear here."
              : "Your recent security checks."}
          </p>
        </div>

        {!isEmpty && !isPending && !error ? (
          <div data-intro="cta" className="w-full shrink-0 sm:w-auto">
            <Button
              type="button"
              onClick={() => setNewScanOpen(true)}
              className="w-full sm:w-auto"
            >
              <span>New scan</span>
              <ArrowIcon />
            </Button>
          </div>
        ) : null}
      </div>

      {/* New Scan modal */}
      <NewScanModal isOpen={newScanOpen} onClose={() => setNewScanOpen(false)} />

      {/* Content states */}
      {isPending ? (
        <div
          role="status"
          aria-busy="true"
          aria-label="Loading dashboard"
          className="space-y-9 sm:space-y-11 lg:space-y-12 xl:space-y-14"
        >
          <div className="hairline-t grid grid-cols-2 gap-6 pt-6 sm:pt-7 lg:grid-cols-4 xl:pt-8">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-[116px] w-full" />
            ))}
          </div>
          <div className="hairline-t grid grid-cols-1 gap-8 pt-6 sm:pt-7 lg:grid-cols-2 xl:grid-cols-[1.35fr_1fr_0.9fr] xl:pt-8">
            <Skeleton className="h-[280px] w-full lg:col-span-2 xl:col-span-1" />
            <Skeleton className="h-[280px] w-full" />
            <Skeleton className="h-[280px] w-full" />
          </div>
          <div className="hairline-t pt-6 sm:pt-7 xl:pt-8">
            <Skeleton className="h-[260px] w-full" />
          </div>
        </div>
      ) : error ? (
        <ErrorState
          title="Unable to load dashboard"
          description={
            error.message || "Failed to retrieve dashboard summary. Please try again."
          }
          onRetry={() => {
            void refetch();
          }}
          isRetrying={isFetching}
          retryLabel="Retry"
        />
      ) : isEmpty && data ? (
        <div className="space-y-9 sm:space-y-11 lg:space-y-12 xl:space-y-14">
          {/* Render zeroed stat row while omitting stat-* testids on empty state */}
          <StatCards summary={data} omitTestIds />

          <section
            data-intro="panel"
            aria-labelledby="empty-state-heading"
            className="hairline-t thr-fade-in space-y-8 pt-7 xl:pt-8"
          >
            <div>
              <div className="mb-4 h-[2px] w-9 bg-brand" aria-hidden="true" />
              <h2
                id="empty-state-heading"
                className="font-sg text-[20px] leading-[26px] sm:text-[22px] sm:leading-[28px] xl:text-[24px] xl:leading-[30px] font-[700] tracking-[-0.02em] text-ink"
              >
                Run your first scan
              </h2>
              <p className="mt-2 font-jb text-[14px] leading-[20px] font-normal text-sub">
                Pick a tool to get started. Your reports are saved to your account.
              </p>
            </div>

            <div className="hairline-t divide-y divide-line-soft border-b border-line-soft">
              {starterTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.title}
                    className="flex items-center justify-between gap-4 py-5"
                  >
                    <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                      <Icon
                        className="mt-0.5 h-[22px] w-[22px] shrink-0 text-ink sm:mt-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3 className="font-sg text-[17px] leading-[22px] font-[700] text-ink">
                          {tool.title}
                        </h3>
                        <p className="mt-0.5 font-jb text-[12.5px] leading-[18px] font-normal text-lab">
                          {tool.description}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={tool.href}
                      className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 font-sg text-[16px] font-[480] text-ink"
                    >
                      <span>Start</span>
                      <ArrowIcon />
                    </Link>
                  </div>
                );
              })}
            </div>

            <div>
              <Button
                type="button"
                onClick={() => setNewScanOpen(true)}
                className="w-full sm:w-auto"
              >
                <span>New scan</span>
                <ArrowIcon />
              </Button>
            </div>
          </section>
        </div>
      ) : data ? (
        <div className="space-y-9 sm:space-y-11 lg:space-y-12 xl:space-y-14">
          {/* Stat row (4 columns desktop, 2x2 below 1024) */}
          <StatCards summary={data} />

          {/* Middle row: Risk distribution, Scans by module, Start a scan */}
          <div className="grid grid-cols-1 items-stretch gap-9 lg:grid-cols-2 lg:gap-10 xl:grid-cols-[1.45fr_1px_0.95fr_1px_0.85fr] xl:gap-0">
            <div className="h-full lg:col-span-2 xl:col-span-1 xl:pr-6">
              <RiskLevelDonutChart byRiskLevel={data.byRiskLevel} playIntro={playIntro} />
            </div>
            <div
              className="vrule my-2 hidden xl:block"
              data-intro="vrule"
              aria-hidden="true"
            />
            <div className="h-full xl:px-6">
              <ModuleBarChart byModule={data.byModule} playIntro={playIntro} />
            </div>
            <div
              className="vrule my-2 hidden xl:block"
              data-intro="vrule"
              aria-hidden="true"
            />
            <div className="h-full xl:pl-6">
              <StartScanCard />
            </div>
          </div>

          {/* Bottom row: Recent scans table */}
          {data.recent.length > 0 ? <RecentScansTable recent={data.recent} /> : null}
        </div>
      ) : null}
      </div>
    </div>
  );
}
