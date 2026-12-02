import type { Outcome } from "@threatory/contracts";
import type { LucideIcon } from "lucide-react";
import { AlertTriangle, CheckCircle2, CircleDashed, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface OutcomeConfig {
  label: string;
  icon: LucideIcon;
  className: string;
}

const OUTCOME_CONFIG: Record<Outcome, OutcomeConfig> = {
  pass: {
    label: "Pass",
    icon: CheckCircle2,
    className: "border-sev-none/55 bg-sev-none/[0.08] text-sev-none-text",
  },
  warn: {
    label: "Warning",
    icon: AlertTriangle,
    className: "border-sev-medium/55 bg-sev-medium/[0.08] text-sev-medium-text",
  },
  fail: {
    label: "Failed",
    icon: XCircle,
    className: "border-sev-high/55 bg-sev-high/[0.08] text-sev-high-text",
  },
  not_assessed: {
    label: "Not assessed",
    icon: CircleDashed,
    className: "border-dashed border-line-strong bg-wash-1 text-sub",
  },
};

export interface OutcomeBadgeProps {
  outcome: Outcome;
  className?: string;
}

export function OutcomeBadge({ outcome, className }: OutcomeBadgeProps) {
  const config = OUTCOME_CONFIG[outcome];
  const Icon = config.icon;

  return (
    <span
      data-testid="outcome-badge"
      data-outcome={outcome}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-none border px-2.5 py-0.5 font-jb text-xs font-medium",
        config.className,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        <span className="sr-only">Outcome: </span>
        {config.label}
      </span>
    </span>
  );
}
