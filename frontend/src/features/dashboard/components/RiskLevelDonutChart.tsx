"use client";

import { useEffect, useState } from "react";
import type { DashboardSummary } from "@threatory/contracts";
import { Cell, Pie, PieChart } from "recharts";
import { cn } from "@/lib/utils";

export interface RiskLevelDonutChartProps {
  byRiskLevel: DashboardSummary["byRiskLevel"];
  playIntro?: boolean;
}

interface RiskItem {
  key: keyof DashboardSummary["byRiskLevel"];
  name: string;
  fillClass: string;
  swatchClass: string;
  cssFill: string;
}

const RISK_LEVELS: RiskItem[] = [
  {
    key: "none_detected",
    name: "None detected",
    fillClass: "fill-sev-none",
    swatchClass: "bg-sev-none",
    cssFill: "rgb(var(--sev-none))",
  },
  {
    key: "low",
    name: "Low",
    fillClass: "fill-sev-low",
    swatchClass: "bg-sev-low",
    cssFill: "rgb(var(--sev-low))",
  },
  {
    key: "medium",
    name: "Medium",
    fillClass: "fill-sev-medium",
    swatchClass: "bg-sev-medium",
    cssFill: "rgb(var(--sev-medium))",
  },
  {
    key: "high",
    name: "High",
    fillClass: "fill-sev-high",
    swatchClass: "bg-sev-high",
    cssFill: "rgb(var(--sev-high))",
  },
];

interface DonutGeometry {
  size: number;
  thickness: number;
}

function getGeometryForWidth(width: number): DonutGeometry {
  if (width >= 1280) return { size: 224, thickness: 24 };
  if (width >= 1024) return { size: 216, thickness: 24 };
  if (width >= 640) return { size: 200, thickness: 22 };
  return { size: 168, thickness: 20 };
}

export function RiskLevelDonutChart({
  byRiskLevel,
  playIntro = false,
}: RiskLevelDonutChartProps) {
  const [geometry, setGeometry] = useState<DonutGeometry>({ size: 216, thickness: 24 });

  useEffect(() => {
    const sync = () => setGeometry(getGeometryForWidth(window.innerWidth));
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const total = RISK_LEVELS.reduce((sum, item) => sum + (byRiskLevel[item.key] || 0), 0);

  const activeSegments = RISK_LEVELS.map((item) => ({
    ...item,
    value: byRiskLevel[item.key] || 0,
  })).filter((seg) => seg.value > 0);

  const outerRadius = geometry.size / 2 - 2;
  const innerRadius = Math.max(outerRadius - geometry.thickness, 20);

  return (
    <section
      data-intro="panel"
      aria-labelledby="risk-dist-heading"
      className="hairline-t flex h-full flex-col justify-between pt-6 sm:pt-7 xl:pt-8"
    >
      <div>
        <h2
          id="risk-dist-heading"
          className="font-sg text-[20px] leading-[26px] sm:text-[22px] sm:leading-[28px] xl:text-[24px] xl:leading-[30px] font-[700] tracking-[-0.02em] text-ink"
        >
          Risk level distribution
        </h2>
        <p className="mt-1 font-jb text-[12.5px] leading-[18px] sm:text-[13px] sm:leading-[20px] font-normal text-lab">
          Highest severity found in each report
        </p>
      </div>

      <div className="thr-fade-in mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-6 xl:gap-5">
        {/* Donut chart (Recharts PieChart -> Pie) */}
        <div
          className="relative flex shrink-0 items-center justify-center"
          style={{ width: geometry.size, height: geometry.size }}
          aria-hidden="true"
        >
          {total > 0 ? (
            <PieChart width={geometry.size} height={geometry.size}>
              <Pie
                data={activeSegments}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={90}
                endAngle={-270}
                paddingAngle={0}
                strokeWidth={2}
                cornerRadius={0}
                isAnimationActive={playIntro}
                animationDuration={800}
              >
                {activeSegments.map((seg) => (
                  <Cell
                    key={seg.key}
                    className={cn(seg.fillClass, "stroke-background")}
                    style={{
                      fill: seg.cssFill,
                      stroke: "hsl(var(--background))",
                    }}
                  />
                ))}
              </Pie>
            </PieChart>
          ) : (
            <PieChart width={geometry.size} height={geometry.size}>
              <Pie
                data={[{ key: "empty", name: "No scans", value: 1 }]}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={90}
                endAngle={-270}
                paddingAngle={0}
                stroke="none"
                cornerRadius={0}
                isAnimationActive={false}
              >
                <Cell
                  className="fill-line-soft"
                  style={{ fill: "rgb(var(--line-rgb) / .085)" }}
                />
              </Pie>
            </PieChart>
          )}

          {/* Center metric inside donut hole */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-jb text-[40px] leading-none font-[480] text-ink tabular-nums">
              {total}
            </span>
            <span className="mt-1 font-sg text-[14px] leading-none font-normal text-lab">
              scans
            </span>
          </div>
        </div>

        {/* Custom legend */}
        <div className="w-full flex-1 space-y-3.5">
          {RISK_LEVELS.map((item) => {
            const count = byRiskLevel[item.key] || 0;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;

            return (
              <div
                key={item.key}
                className="grid grid-cols-[10px_1fr_auto] items-center gap-x-3"
              >
                <span
                  className={cn("h-[10px] w-[10px] shrink-0 rounded-none", item.swatchClass)}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="whitespace-nowrap font-sg text-[17px] leading-[22px] font-normal text-ink">
                    {item.name}
                  </div>
                  <div className="whitespace-nowrap font-jb text-[12.5px] leading-[18px] font-normal text-lab">
                    {pct}% of scans
                  </div>
                </div>
                <span
                  data-testid={item.key === "high" ? "stat-high-risk-legend" : undefined}
                  className="text-right font-jb text-[18px] leading-none font-[480] text-ink tabular-nums"
                >
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible text alternative for screen readers and WCAG compliance */}
      <div className="sr-only">
        <h3>Risk level breakdown table</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">Risk Level</th>
              <th scope="col">Count</th>
              <th scope="col">Percentage</th>
            </tr>
          </thead>
          <tbody>
            {RISK_LEVELS.map((row) => (
              <tr key={row.key}>
                <td>{row.name}</td>
                <td>{byRiskLevel[row.key]}</td>
                <td>
                  {total > 0
                    ? `${Math.round(((byRiskLevel[row.key] || 0) / total) * 100)}%`
                    : "0%"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
