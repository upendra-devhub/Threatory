"use client";

import Link from "next/link";
import { Globe, Link2, User } from "lucide-react";
import { ArrowIcon } from "@/components/brand/ArrowIcon";

export function StartScanCard() {
  const tools = [
    {
      title: "URL Analyzer",
      description: "Is this link suspicious?",
      href: "/url-analyzer",
      icon: Link2,
    },
    {
      title: "Privacy Analyzer",
      description: "Is my README or handle leaking data?",
      href: "/privacy-analyzer",
      icon: User,
    },
    {
      title: "Website Auditor",
      description: "Is my site configured safely?",
      href: "/website-auditor",
      icon: Globe,
    },
  ];

  return (
    <section
      data-intro="panel"
      aria-labelledby="start-scan-heading"
      className="thr-surface flex h-full min-w-0 flex-col overflow-hidden p-5 sm:p-6"
    >
      <h2
        id="start-scan-heading"
        className="font-sg text-[20px] leading-[26px] sm:text-[22px] sm:leading-[28px] xl:text-[24px] xl:leading-[30px] font-[700] tracking-[-0.02em] text-ink"
      >
        Start a scan
      </h2>

      <div className="mt-5 flex min-w-0 flex-1 flex-col divide-y divide-line-soft border-t border-b border-line-soft lg:grid lg:grid-cols-1 lg:grid-rows-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.title}
              href={tool.href}
              className="group relative flex min-h-[44px] w-full min-w-0 items-center justify-between gap-3 py-4 pl-3 transition-colors lg:h-full lg:py-0"
            >
              <span
                className="pointer-events-none absolute inset-y-2 left-0 w-[2px] bg-brand opacity-0 transition-opacity [@media(hover:hover)]:group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="flex min-w-0 items-center gap-3.5">
                <Icon
                  className="h-[22px] w-[22px] shrink-0 text-ink"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="font-sg text-[17px] leading-[22px] font-[700] text-ink">
                    {tool.title}
                  </div>
                  <div className="mt-0.5 truncate font-jb text-[12.5px] leading-[18px] font-normal text-lab">
                    {tool.description}
                  </div>
                </div>
              </div>
              <ArrowIcon className="shrink-0 text-ink" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
