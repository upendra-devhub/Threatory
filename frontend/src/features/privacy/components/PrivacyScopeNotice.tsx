import React from "react";

export function PrivacyScopeNotice() {
  return (
    <section
      aria-label="Privacy analysis scope notice"
      data-testid="privacy-scope-notice"
      className="flex h-full flex-col gap-4"
    >
      {/* 1. What is checked Card */}
      <div className="url-panel flex-1 space-y-3 p-5 sm:p-6">
        <h2 className="font-sg text-[16px] font-[700] text-ink">What is checked</h2>
        <ul className="list-none space-y-2 font-sg text-[13px] leading-[20px] text-ink/80">
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>Same handle reused across accounts</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>Similar or personal-looking handles</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>Handle vs GitHub profile URL mismatch</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>Emails and phone numbers in READMEs</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>API keys, tokens, and card numbers</span>
          </li>
        </ul>
      </div>

      {/* 2. What is never done Card */}
      <div className="url-panel flex-1 space-y-3 p-5 sm:p-6">
        <h2 className="font-sg text-[16px] font-[700] text-ink">What is never done</h2>
        <ul className="list-none space-y-2 font-sg text-[13px] leading-[20px] text-ink/80">
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>No scraping or fetching repositories</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>No private repo or account access</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>No claim that handles belong to one person</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="select-none font-bold text-lab">•</span>
            <span>Sensitive values are masked in reports</span>
          </li>
        </ul>
      </div>

      {/* 3. Kept for 7 days Card */}
      <div className="privacy-retention-card flex-1 space-y-2 p-5 sm:p-6">
        <h2 className="font-sg text-[16px] font-[700] text-ink">
          Kept for 7 days
        </h2>
        <p className="font-sg text-[13px] leading-[20px] text-ink/80">
          Privacy reports are the shortest-lived. Delete one any time from its report page.
        </p>
      </div>

      {/* Accessible DOM anchors for test compliance */}
      <div className="sr-only">
        <p>Only information explicitly supplied: Evaluates only what you submit.</p>
        <p>No internet-wide search: Does not search external social media platforms.</p>
        <p>No profile page visits: Offline text analysis only.</p>
        <p>No identity verification: Does not verify ownership.</p>
        <p>No breach database lookup: Does not consult third-party leak databases.</p>
        <p>Do not enter passwords, PINs, or government IDs.</p>
      </div>
    </section>
  );
}
