"use client";

import Link from "next/link";
import { Globe, Link2, User, X } from "lucide-react";
import { useEffect } from "react";
import { ArrowIcon } from "@/components/brand/ArrowIcon";
import { Button } from "@/components/ui/button";

export interface NewScanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewScanModal({ isOpen, onClose }: NewScanModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tools = [
    {
      title: "URL Analyzer",
      description: "Inspect links against threat feeds, typosquatting, and heuristic checks.",
      href: "/url-analyzer",
      icon: Link2,
    },
    {
      title: "Privacy Analyzer",
      description: "Scan GitHub READMEs, docs, and handles for exposed tokens, emails, phones, and cards.",
      href: "/privacy-analyzer",
      icon: User,
    },
    {
      title: "Website Auditor",
      description: "Non-invasively audit TLS configurations, security headers, cookies, and DNS.",
      href: "/website-auditor",
      icon: Globe,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-scan-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg rounded-none border border-line-strong bg-background p-6 text-ink">
        <div className="mb-4 h-[2px] w-9 bg-brand" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 border-b border-line-soft pb-4">
          <div>
            <h2 id="new-scan-title" className="font-sg text-[22px] leading-[28px] font-[700] text-ink">
              Start a new scan
            </h2>
            <p className="mt-1 font-jb text-[12.5px] leading-[18px] text-lab">
              Select an analyzer to run an evidence-backed security check
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close dialog"
            className="text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>

        <div className="divide-y divide-line-soft">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.title}
                href={tool.href}
                onClick={onClose}
                className="group relative flex min-h-[44px] items-center justify-between gap-4 py-4 pl-3 transition-colors"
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
                    <div className="mt-0.5 font-jb text-[12.5px] leading-[18px] text-lab">
                      {tool.description}
                    </div>
                  </div>
                </div>
                <ArrowIcon className="text-ink" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
