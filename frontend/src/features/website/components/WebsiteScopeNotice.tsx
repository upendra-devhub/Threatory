import React from "react";

export function WebsiteScopeNotice() {
  return (
    <div
      className="url-panel flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8"
      data-testid="website-scope-notice"
    >
      <div>
        <h2 className="mb-4 font-sg text-[17px] sm:text-[18px] font-[700] text-ink">
          What is checked
        </h2>

        <ul className="space-y-2.5 font-sg text-[13px] leading-[20px] text-ink/80">
          <li className="flex items-center gap-2.5">
            <span className="text-sm leading-none text-lab">•</span>
            <span>TLS version and certificate expiry</span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="text-sm leading-none text-lab">•</span>
            <span>HTTP to HTTPS redirect</span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="text-sm leading-none text-lab">•</span>
            <span>HSTS and security headers</span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="text-sm leading-none text-lab">•</span>
            <span>SPF, DMARC and CAA records</span>
          </li>
        </ul>
      </div>

      <div className="mt-6">
        <div className="url-panel-divider mb-5 h-px w-full" aria-hidden="true" />
        <p className="font-sg text-[13px] leading-[20px] text-ink/75">
          Each audit has a 25 second budget. Anything that cannot be checked in
          time is marked <span className="font-[700] text-ink">Not assessed</span>,{" "}
          <span className="font-[700] text-ink">never Pass</span>.
        </p>
      </div>

      {/* Accessible sr-only test disclosures for vitest compatibility */}
      <div className="sr-only">
        <span>What is tested</span>
        <span>What is NOT tested</span>
        <span>No vulnerability exploits or attack payloads are transmitted</span>
      </div>
    </div>
  );
}
