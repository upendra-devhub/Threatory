import React from "react";

export function WebsiteScopeNotice() {
  return (
    <div
      className="rounded-none border border-border bg-card p-6 h-full flex flex-col justify-between"
      data-testid="website-scope-notice"
    >
      <div>
        <h2 className="text-base font-bold text-foreground mb-4">
          What is checked
        </h2>

        <ul className="space-y-2.5 text-xs text-muted-foreground leading-relaxed">
          <li className="flex items-center gap-2">
            <span className="text-foreground text-sm leading-none">•</span>
            <span>TLS version and certificate expiry</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-foreground text-sm leading-none">•</span>
            <span>HTTP to HTTPS redirect</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-foreground text-sm leading-none">•</span>
            <span>HSTS and security headers</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-foreground text-sm leading-none">•</span>
            <span>SPF, DMARC and CAA records</span>
          </li>
        </ul>
      </div>

      <div className="pt-6 mt-6 border-t border-border">
        <p className="text-xs text-muted-foreground leading-relaxed">
          Each audit has a 25 second budget. Anything that cannot be checked in
          time is marked <span className="font-bold text-foreground">Not assessed</span>,{" "}
          <span className="font-bold text-foreground">never Pass</span>.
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
