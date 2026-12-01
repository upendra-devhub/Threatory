"use client";

import type { DashboardSummary } from "@threatory/contracts";

export interface ModuleBarChartProps {
  byModule: DashboardSummary["byModule"];
  playIntro?: boolean;
}

interface ModuleItem {
  key: keyof DashboardSummary["byModule"];
  name: string;
}

const MODULES: ModuleItem[] = [
  { key: "url", name: "URL Analyzer" },
  { key: "privacy", name: "Privacy Analyzer" },
  { key: "website", name: "Website Auditor" },
];

export function ModuleBarChart({ byModule, playIntro = false }: ModuleBarChartProps) {
  const maxCount = Math.max(byModule.url, byModule.privacy, byModule.website, 1);

  return (
    <section
      data-intro="panel"
      aria-labelledby="module-chart-heading"
      className="hairline-t flex h-full flex-col justify-between pt-6 sm:pt-7 xl:pt-8"
    >
      <div>
        <h2
          id="module-chart-heading"
          className="font-sg text-[20px] leading-[26px] sm:text-[22px] sm:leading-[28px] xl:text-[24px] xl:leading-[30px] font-[700] tracking-[-0.02em] text-ink"
        >
          Scans by module
        </h2>
        <p className="mt-1 font-jb text-[12.5px] leading-[18px] sm:text-[13px] sm:leading-[20px] font-normal text-lab">
          Number of saved reports per tool
        </p>

        <div className="thr-fade-in mt-6 space-y-5">
          {MODULES.map((item) => {
            const count = byModule[item.key] || 0;
            const widthPct = count > 0 ? Math.max(Math.round((count / maxCount) * 100), 10) : 0;

            return (
              <div key={item.key} className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-sg text-[17px] leading-[22px] font-normal text-ink">
                    {item.name}
                  </span>
                  <span className="font-jb text-[18px] leading-none font-[480] text-ink tabular-nums">
                    {count}
                  </span>
                </div>
                <div className="h-[8px] w-full overflow-hidden rounded-none bg-line-soft">
                  <div
                    data-intro={playIntro ? "bar" : undefined}
                    className="h-full origin-left rounded-none bg-ink"
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-6 font-jb text-[12.5px] leading-[18px] font-normal text-lab">
        Counts update after every new scan.
      </p>

      {/* Accessible text alternative for screen readers and WCAG compliance */}
      <div className="sr-only">
        <h3>Module breakdown table</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">Module</th>
              <th scope="col">Count</th>
            </tr>
          </thead>
          <tbody>
            {MODULES.map((row) => (
              <tr key={row.key}>
                <td>{row.name}</td>
                <td>{byModule[row.key]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
