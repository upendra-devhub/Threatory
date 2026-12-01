import { Fragment } from "react";
import type { DashboardSummary } from "@threatory/contracts";
import { Globe, LayoutGrid, Link2, User } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StatCardsProps {
  summary: DashboardSummary;
  omitTestIds?: boolean;
}

export function StatCards({ summary, omitTestIds = false }: StatCardsProps) {
  const stats = [
    {
      title: "Total scans",
      count: summary.totalScans,
      description: "All saved reports",
      icon: LayoutGrid,
      testId: "stat-total-scans",
    },
    {
      title: "URL checks",
      count: summary.byModule.url,
      description: "Analysed as data, never visited",
      icon: Link2,
      testId: "stat-url-scans",
    },
    {
      title: "Privacy reviews",
      count: summary.byModule.privacy,
      description: "Only what you submitted",
      icon: User,
      testId: "stat-privacy-scans",
    },
    {
      title: "Website audits",
      count: summary.byModule.website,
      description: "Authorised targets only",
      icon: Globe,
      testId: "stat-website-scans",
    },
  ];

  return (
    <section className="hairline-t pt-6 sm:pt-7 xl:pt-8" aria-label="Summary statistics">
      <div className="grid grid-cols-2 gap-y-6 lg:grid-cols-[1fr_1px_1fr_1px_1fr_1px_1fr] lg:gap-y-0">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const isSecondRowMobile = idx >= 2;
          const isRightColMobile = idx % 2 === 1;

          return (
            <Fragment key={stat.title}>
              {idx > 0 ? (
                <div
                  className="vrule my-1 hidden lg:block"
                  data-intro="vrule"
                  aria-hidden="true"
                />
              ) : null}
              <div
                data-intro="stat"
                className={cn(
                  "flex flex-col justify-between min-w-0",
                  idx > 0 && "lg:pl-4 xl:pl-6",
                  idx < stats.length - 1 && "lg:pr-4 xl:pr-6",
                  isRightColMobile
                    ? "max-lg:border-l max-lg:border-line-soft max-lg:pl-4 sm:max-lg:pl-6"
                    : "max-lg:pr-4 sm:max-lg:pr-6",
                  isSecondRowMobile && "max-lg:hairline-t max-lg:pt-6"
                )}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <Icon
                    className="h-[18px] w-[18px] shrink-0 text-lab"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="font-sg text-[16px] leading-[22px] xl:text-[17px] font-normal tracking-[-0.4px] text-lab">
                    {stat.title}
                  </span>
                </div>

                <div
                  data-testid={omitTestIds ? undefined : stat.testId}
                  className="thr-fade-in mt-3 font-jb text-[32px] leading-[36px] sm:text-[40px] sm:leading-[44px] lg:text-[44px] lg:leading-[48px] xl:text-[48px] xl:leading-[52px] font-[480] tracking-[-1px] text-ink tabular-nums"
                >
                  {stat.count}
                </div>

                <p className="mt-2 font-jb text-[12.5px] leading-[18px] font-normal text-lab">
                  {stat.description}
                </p>
              </div>
            </Fragment>
          );
        })}
      </div>

      {/* Screen-reader / test fixture fallback for high-risk count */}
      <span
        data-testid={omitTestIds ? undefined : "stat-high-risk"}
        className="sr-only"
      >
        {summary.byRiskLevel.high}
      </span>
    </section>
  );
}
