"use client";

import React from "react";
import { WebsiteScanForm } from "./WebsiteScanForm";
import { WebsiteScopeNotice } from "./WebsiteScopeNotice";
import { WebsiteScanProgress } from "./WebsiteScanProgress";
import { WebsiteResult } from "./WebsiteResult";
import { ErrorState } from "@/components/reports/ErrorState";
import { useWebsiteScan } from "../hooks/useWebsiteScan";
import { WebsiteScanRequest, Report } from "@threatory/contracts";

export const DEFAULT_WEBSITE_DEMO_REPORT: Report = {
  scanId: "scan-site-demo-001",
  module: "website",
  status: "partial",
  rulesVersion: "website-1.0.0",
  targetSummary: "https://example.com",
  assessment: {
    label: "Low",
    riskLevel: "low",
  },
  findings: [
    {
      code: "SITE_TLS_VERSION",
      category: "tls",
      title: "TLS version",
      outcome: "pass",
      severity: "info",
      evidence: "TLS 1.3 negotiated.",
      explanation: "TLS 1.3 negotiated.",
    },
    {
      code: "SITE_TLS_CERT_VALID",
      category: "tls",
      title: "Certificate validity",
      outcome: "pass",
      severity: "info",
      evidence: "Certificate is valid and expires in 74 days.",
      explanation: "Certificate is valid and expires in 74 days.",
    },
    {
      code: "SITE_HTTPS_REDIRECT",
      category: "tls",
      title: "HTTP redirects to HTTPS",
      outcome: "pass",
      severity: "info",
      evidence: "http:// requests redirect to https:// in one hop.",
      explanation: "http:// requests redirect to https:// in one hop.",
    },
    {
      code: "SITE_HSTS",
      category: "headers",
      title: "HSTS header",
      outcome: "warn",
      severity: "low",
      evidence: "Strict-Transport-Security header was not returned.",
      explanation: "Strict-Transport-Security header was not returned.",
    },
    {
      code: "SITE_DMARC",
      category: "dns",
      title: "DMARC policy",
      outcome: "warn",
      severity: "low",
      evidence: "Record found, but policy is p=none (monitoring only).",
      explanation: "Record found, but policy is p=none (monitoring only).",
    },
    {
      code: "SITE_CAA",
      category: "dns",
      title: "CAA records",
      outcome: "not_assessed",
      severity: "info",
      evidence: "DNS lookup timed out within the scan budget, so this check was not assessed.",
      explanation: "DNS lookup timed out within the scan budget, so this check was not assessed.",
    },
  ],
  limitations: [
    "Audits public HTTP headers, TLS handshake, and public DNS records only",
  ],
  details: {
    finalUrl: "https://example.com/",
  },
  createdAt: "2026-11-15T09:12:00.000Z",
};

export interface WebsiteAuditorViewProps {
  onScanOverride?: (data: WebsiteScanRequest) => Promise<Report>;
  initialReport?: Report | null;
  initialUrl?: string;
  initialAuthorised?: boolean;
}

export function WebsiteAuditorView({
  onScanOverride,
  initialReport = null,
  initialUrl = "",
  initialAuthorised = false,
}: WebsiteAuditorViewProps) {
  const websiteScan = useWebsiteScan();

  const handleScan = async (data: WebsiteScanRequest) => {
    try {
      if (onScanOverride) {
        await onScanOverride(data);
        return;
      }
      await websiteScan.scan(data);
    } catch {
      // Error state is captured and displayed via useWebsiteScan
    }
  };

  const currentReport = websiteScan.report ?? initialReport;

  return (
    <div className="relative" data-testid="website-auditor-view">
      {/* Shared dark/light wave background assets confined to main pane */}
      <div
        className="url-analyzer-bg pointer-events-none fixed inset-0 z-0 lg:left-[264px] xl:left-[280px] print:hidden"
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-7 sm:space-y-9">
        {/* Page Header */}
        <div>
          <div className="mb-4 h-[3px] w-10 bg-brand" aria-hidden="true" />
          <h1 className="font-sg text-[36px] leading-[40px] tracking-[-1.2px] sm:text-[42px] sm:leading-[46px] sm:tracking-[-1.4px] lg:text-[46px] lg:leading-[50px] lg:tracking-[-1.5px] font-[700] text-ink">
            Website Auditor
          </h1>
          <p className="mt-2.5 max-w-3xl font-sg text-[15px] leading-[22px] sm:text-[16px] sm:leading-[24px] font-normal text-ink/75">
            Check whether a site you control is configured safely: encryption, redirects, headers and email-authentication records.
          </p>
        </div>

        {/* 2-Column Equal-Height Layout Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Form Panel */}
          <div className="url-panel flex flex-col p-5 sm:p-7 lg:col-span-8 lg:p-8">
            <WebsiteScanForm
              onSubmit={handleScan}
              isLoading={websiteScan.isPending}
              fieldError={websiteScan.fieldError}
              initialUrl={websiteScan.lastSubmittedRequest?.url ?? initialUrl}
              initialAuthorised={
                websiteScan.lastSubmittedRequest?.authorised ?? initialAuthorised
              }
            />
          </div>

          {/* Right Column: What is checked info card */}
          <div className="lg:col-span-4 lg:h-full">
            <WebsiteScopeNotice />
          </div>
        </div>

        {/* Progress state during active audit (up to 25 seconds) */}
        {websiteScan.isPending && <WebsiteScanProgress />}

        {/* General error state (SSRF TARGET_BLOCKED, rate limit, server error, timeout, network error) */}
        {websiteScan.generalError && !websiteScan.isPending && (
          <ErrorState
            title="Website audit could not be completed"
            description={websiteScan.generalError}
            onRetry={websiteScan.lastSubmittedRequest ? websiteScan.retry : undefined}
            isRetrying={websiteScan.isPending}
            retryLabel="Retry audit"
            className="url-panel border border-line-strong border-l-2 border-l-brand p-6"
          />
        )}

        {/* Audit Result Card */}
        {currentReport && !websiteScan.isPending && !websiteScan.generalError && (
          <WebsiteResult report={currentReport} />
        )}
      </div>
    </div>
  );
}
