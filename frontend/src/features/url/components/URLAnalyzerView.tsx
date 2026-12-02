"use client";

import React from "react";
import { URLScanForm } from "./URLScanForm";
import { URLScanProgress } from "./URLScanProgress";
import { URLScanResult } from "./URLScanResult";
import { ErrorState } from "@/components/reports/ErrorState";
import { useUrlScan } from "../hooks/useUrlScan";
import { UrlScanRequest, Report } from "@threatory/contracts";

export interface URLAnalyzerViewProps {
  onScanOverride?: (data: UrlScanRequest) => Promise<Report>;
  initialReport?: Report | null;
}

export const DEFAULT_URL_DEMO_REPORT: Report = {
  scanId: "scan-recent-01",
  module: "url",
  status: "completed",
  rulesVersion: "url-1.0.0",
  targetSummary: "http://198.51.100.23/login",
  assessment: {
    riskLevel: "medium",
    label: "Medium",
    score: 52,
    scoreMeaning:
      "Three rules matched: the host is a raw IP address, the link uses plain HTTP, and the path contains a login keyword. These are phishing-style patterns, not proof that the site is malicious.",
  },
  findings: [
    {
      code: "URL_IP_HOST",
      category: "host",
      title: "Host is an IP address",
      outcome: "fail",
      severity: "high",
      evidence: "host: 198.51.100.23",
      explanation:
        "Legitimate services rarely ask you to sign in at a bare IP address.",
    },
    {
      code: "URL_NO_HTTPS",
      category: "scheme",
      title: "Not using HTTPS",
      outcome: "warn",
      severity: "medium",
      evidence: "scheme: http",
      explanation: "Traffic to this address would not be encrypted.",
    },
    {
      code: "URL_KEYWORDS",
      category: "path",
      title: "Suspicious keyword in path",
      outcome: "warn",
      severity: "medium",
      evidence: "path: /login",
      explanation:
        "Words such as login or verify are common in credential-harvesting links.",
    },
  ],
  limitations: [
    "URL inspected as static text only; page was never visited or fetched",
  ],
  details: {
    hostname: "198.51.100.23",
    path: "/login",
    matchedKeywords: ["login"],
  },
  createdAt: "2026-11-15T09:41:00.000Z",
};

export function URLAnalyzerView({
  onScanOverride,
  initialReport = null,
}: URLAnalyzerViewProps) {
  const urlScan = useUrlScan();

  const handleScan = async (data: UrlScanRequest) => {
    try {
      if (onScanOverride) {
        await onScanOverride(data);
        return;
      }
      await urlScan.scan(data);
    } catch {
      // Error state captured in useUrlScan hook
    }
  };

  const currentReport = urlScan.report ?? initialReport;

  return (
    <div className="relative">
      {/* Theme-aware viewport backdrop confined to main content area */}
      <div
        className="url-analyzer-bg pointer-events-none fixed inset-0 z-0 lg:left-[264px] xl:left-[280px] print:hidden"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1100px] space-y-6 sm:space-y-9">
        {/* Page Header */}
        <div>
          <div className="mb-4 h-[3px] w-10 bg-brand" aria-hidden="true" />
          <h1 className="font-sg text-[36px] leading-[40px] tracking-[-1.2px] sm:text-[42px] sm:leading-[46px] sm:tracking-[-1.4px] lg:text-[46px] lg:leading-[50px] lg:tracking-[-1.5px] font-[700] text-ink">
            URL Analyzer
          </h1>
          <p className="mt-2.5 max-w-3xl font-sg text-[15px] leading-[22px] sm:text-[16px] sm:leading-[24px] font-normal text-ink/75">
            Examine a URL for suspicious patterns and understand the indicators behind its risk assessment.
          </p>
        </div>

        {/* Main URL Analysis Panel */}
        <div className="url-panel p-5 sm:p-8 lg:p-9">
          <URLScanForm
            onSubmit={handleScan}
            isLoading={urlScan.isPending}
            fieldError={urlScan.fieldError}
            initialValue={urlScan.lastSubmittedUrl}
          />
        </div>

        {/* Progress Indicator */}
        {urlScan.isPending && <URLScanProgress />}

        {/* General Error State */}
        {urlScan.generalError && !urlScan.isPending && (
          <ErrorState
            title="Analysis could not be completed"
            description={urlScan.generalError}
            onRetry={urlScan.lastSubmittedUrl ? urlScan.retry : undefined}
            isRetrying={urlScan.isPending}
            retryLabel="Retry analysis"
            className="url-panel border border-line-strong border-l-2 border-l-brand p-6"
          />
        )}

        {/* Result Card */}
        {currentReport && !urlScan.isPending && (
          <URLScanResult report={currentReport} />
        )}
      </div>
    </div>
  );
}
