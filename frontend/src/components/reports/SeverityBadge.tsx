import type { Severity } from "@threatory/contracts";
import type { LucideIcon } from "lucide-react";
import { AlertCircle, CircleDot, Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface SeverityConfig {
  label: string;
  icon: LucideIcon;
  className: string;
}

const SEVERITY_CONFIG: Record<Severity, SeverityConfig> = {
  info: {
    label: "Info",
    icon: Info,
    className: "border border-line-strong bg-wash-1 font-normal text-sub",
  },
  low: {
    label: "Low",
    icon: CircleDot,
    className: "border border-sev-low/55 bg-sev-low/[0.08] font-medium text-sev-low-text",
  },
  medium: {
    label: "Medium",
    icon: AlertCircle,
    className: "border border-sev-medium/55 bg-sev-medium/[0.08] font-semibold text-sev-medium-text",
  },
  high: {
    label: "High",
    icon: ShieldAlert,
    className: "border-2 border-sev-high/60 bg-sev-high/[0.08] font-bold text-sev-high-text",
  },
};

export interface SeverityBadgeProps {
  severity: Severity;
  className?: string;
}

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  const config = SEVERITY_CONFIG[severity];
  const Icon = config.icon;

  return (
    <span
      data-severity={severity}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-none px-2.5 py-0.5 font-jb text-xs",
        config.className,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        <span className="sr-only">Severity: </span>
        {config.label}
      </span>
    </span>
  );
}
