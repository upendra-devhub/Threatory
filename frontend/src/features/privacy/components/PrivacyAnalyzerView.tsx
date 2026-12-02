"use client";

import React from "react";
import { PrivacyScanForm } from "./PrivacyScanForm";
import { PrivacyScanProgress } from "./PrivacyScanProgress";
import { PrivacyResult } from "./PrivacyResult";
import { PrivacyScopeNotice } from "./PrivacyScopeNotice";
import { ErrorState } from "@/components/reports/ErrorState";
import { usePrivacyScan } from "../hooks/usePrivacyScan";
import { PrivacyScanRequest, Report } from "@threatory/contracts";

export interface PrivacyAnalyzerViewProps {
  onScanOverride?: (data: PrivacyScanRequest) => Promise<Report | void>;
  initialReport?: Report | null;
}

export function PrivacyAnalyzerView({
  onScanOverride,
  initialReport = null,
}: PrivacyAnalyzerViewProps) {
  const privacyScan = usePrivacyScan();
  const [overrideReport, setOverrideReport] = React.useState<Report | null>(null);
  const [overrideError, setOverrideError] = React.useState<string | null>(null);
  const [overrideTrigger, setOverrideTrigger] = React.useState(0);

  const handleScan = async (data: PrivacyScanRequest) => {
    if (onScanOverride) {
      try {
        setOverrideError(null);
        const res = await onScanOverride(data);
        if (res) {
          setOverrideReport(res);
          setOverrideTrigger((c) => c + 1);
        }
      } catch (err: unknown) {
        setOverrideError(
          err instanceof Error ? err.message : "Analysis could not be completed"
        );
        throw err;
      }
      return;
    }
    await privacyScan.scan(data);
  };

  const currentReport = overrideReport ?? privacyScan.report ?? initialReport;
  const currentGeneralError = overrideError ?? privacyScan.generalError;

  return (
    <div className="relative">
      {/* Reuse shared dark/light wave background assets confined to main pane */}
      <div
        className="url-analyzer-bg pointer-events-none fixed inset-0 z-0 lg:left-[264px] xl:left-[280px] print:hidden"
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-7 sm:space-y-9">
        {/* Page Header */}
        <div>
          <div className="mb-4 h-[3px] w-10 bg-brand" aria-hidden="true" />
          <h1 className="font-sg text-[36px] leading-[40px] tracking-[-1.2px] sm:text-[42px] sm:leading-[46px] sm:tracking-[-1.4px] lg:text-[46px] lg:leading-[50px] lg:tracking-[-1.5px] font-[700] text-ink">
            Privacy Analyzer
          </h1>
          <p className="mt-2.5 max-w-3xl font-sg text-[15px] leading-[22px] sm:text-[16px] sm:leading-[24px] font-normal text-ink/75">
            Check a GitHub README, repository docs, or contributor handles for leaked secrets, personal contact details, and handle correlation before you push. Threatory only analyses what you submit.
          </p>
        </div>

        {/* Two Column Layout Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column Top: Form Panel */}
          <div className="url-panel order-1 flex flex-col p-5 sm:p-7 lg:order-none lg:col-span-8 lg:row-start-1 lg:p-8">
            <PrivacyScanForm
              onSubmit={handleScan}
              isLoading={privacyScan.isPending}
              serverFieldErrors={privacyScan.serverFieldErrors}
              resetTrigger={overrideTrigger || privacyScan.resetTrigger}
            />
          </div>

          {/* Right Column Top: Information Cards (matched height with form panel on desktop) */}
          <div className="order-3 lg:order-none lg:col-span-4 lg:row-start-1 lg:h-full">
            <PrivacyScopeNotice />
          </div>

          {/* Progress / Error / Result beneath Form Panel */}
          {(privacyScan.isPending || currentGeneralError || currentReport) && (
            <div className="order-2 space-y-6 lg:order-none lg:col-span-8 lg:row-start-2">
              {privacyScan.isPending && <PrivacyScanProgress />}

              {currentGeneralError && !privacyScan.isPending && (
                <ErrorState
                  title="Analysis could not be completed"
                  description={currentGeneralError}
                  onRetry={privacyScan.lastSubmittedRequest ? privacyScan.retry : undefined}
                  isRetrying={privacyScan.isPending}
                  retryLabel="Retry analysis"
                  className="url-panel border border-line-strong border-l-2 border-l-brand p-6"
                />
              )}

              {currentReport && !privacyScan.isPending && (
                <PrivacyResult report={currentReport} />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
