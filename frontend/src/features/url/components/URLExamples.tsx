"use client";

import React, { useEffect, useRef, useState } from "react";
import rawGoldenInputs from "@threatory/contracts/golden-inputs.json";
import { Check, Copy } from "lucide-react";

export interface UrlExampleItem {
  id: string;
  label: string;
  url: string;
  description: string;
}

const findGoldenUrl = (id: string, fallback: string): string => {
  const item = (rawGoldenInputs as Array<{ id: string; input?: { url?: string } }>).find(
    (g) => g.id === id
  );
  return item?.input?.url ?? fallback;
};

export const URL_EXAMPLES: UrlExampleItem[] = [
  {
    id: "U1",
    label: "Example 1 — U1",
    url: findGoldenUrl("U1", "http://198.51.100.23/login"),
    description: "Demonstrates an IP-host URL using HTTP and suspicious keywords.",
  },
  {
    id: "U2",
    label: "Example 2 — U2",
    url: findGoldenUrl("U2", "https://example.com/"),
    description: "Demonstrates a normal URL with no suspicious signals.",
  },
  {
    id: "U3",
    label: "Example 3 — U3",
    url: findGoldenUrl("U3", "https://paypal.com@example.net/login"),
    description: "Demonstrates embedded user information in a URL.",
  },
];

export interface URLExamplesProps {
  onSelect: (url: string) => void;
  disabled?: boolean;
}

export function URLExamples({ onSelect, disabled = false }: URLExamplesProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function handleCopy(example: UrlExampleItem) {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(example.url);
      }
      setCopiedId(example.id);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopiedId((prev) => (prev === example.id ? null : prev));
      }, 1600);
    } catch {
      // Clipboard permissions may be unavailable in restricted contexts.
    }
  }

  return (
    <div className="space-y-3">
      <div className="font-jb text-[11.5px] font-medium uppercase tracking-[0.18em] text-lab">
        SAMPLE INPUTS
      </div>

      <div className="flex flex-wrap xl:flex-nowrap items-stretch gap-2.5 sm:gap-3">
        {URL_EXAMPLES.map((example) => {
          const copied = copiedId === example.id;

          return (
            <div
              key={example.id}
              className="url-sample-card flex w-full min-w-0 max-w-full items-center justify-between gap-2 rounded-[10px] px-2.5 py-2 transition-colors sm:w-auto sm:flex-auto"
            >
              <button
                type="button"
                disabled={disabled}
                onClick={() => onSelect(example.url)}
                className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[6px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                aria-label={`${example.label}: ${example.url}`}
                title={example.description}
              >
                <span className="url-sample-id inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] font-jb text-[12px] font-bold">
                  {example.id}
                </span>
                <span className="truncate font-jb text-[12px] sm:text-[12.5px] text-ink">
                  {example.url}
                </span>
              </button>

              <button
                type="button"
                disabled={disabled}
                onClick={() => void handleCopy(example)}
                aria-label={copied ? `Copied ${example.id} sample URL` : `Copy ${example.id} sample URL`}
                title={`Copy ${example.url}`}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] text-lab transition-colors [@media(hover:hover)]:hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                {copied ? (
                  <Check className="h-[15px] w-[15px] text-ok" aria-hidden="true" />
                ) : (
                  <Copy className="h-[15px] w-[15px]" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
