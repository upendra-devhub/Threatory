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
    className: "border border-line bg-white/[0.04] font-normal text-sub",
  },
  low: {
    label: "Low",
    icon: CircleDot,
    className: "border border-sev-low/50 bg-sev-low/10 font-medium text-sev-low",
  },
  medium: {
    label: "Medium",
    icon: AlertCircle,
    className: "border border-sev-med/50 bg-sev-med/10 font-semibold text-sev-med",
  },
  high: {
    label: "High",
    icon: ShieldAlert,
    className: "border-2 border-err/60 bg-err/10 font-bold text-err",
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
