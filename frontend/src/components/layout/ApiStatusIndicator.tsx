"use client";

import { useApiHealth, type ApiHealthState } from "@/hooks/useApiHealth";
import { cn } from "@/lib/utils";

export interface ApiStatusBadgeProps {
  state: ApiHealthState;
  className?: string;
}

export function ApiStatusBadge({ state, className }: ApiStatusBadgeProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-api-status={state}
      className={cn("inline-flex items-center gap-2 font-jb text-[12px] leading-4 font-normal", className)}
    >
      {state === "connected" ? (
        <>
          <span className="inline-block h-2 w-2 shrink-0 rounded-none bg-ok" aria-hidden="true" />
          <span className="text-lab">
            API online
            <span className="sr-only">API: Connected</span>
          </span>
        </>
      ) : state === "checking" ? (
        <>
          <span className="inline-block h-2 w-2 shrink-0 rounded-none bg-lab" aria-hidden="true" />
          <span className="text-lab">API: Checking</span>
        </>
      ) : (
        <>
          <span className="inline-block h-2 w-2 shrink-0 rounded-none bg-err" aria-hidden="true" />
          <span className="text-err">API: Unavailable</span>
        </>
      )}
    </div>
  );
}

export interface ApiStatusIndicatorProps {
  className?: string;
}

export function ApiStatusIndicator({ className }: ApiStatusIndicatorProps) {
  const { state } = useApiHealth();
  // In production, hide the operational indicator and only show when genuinely unavailable
  if (process.env.NODE_ENV === "production" && state !== "unavailable") {
    return null;
  }
  return <ApiStatusBadge state={state} className={className} />;
}
