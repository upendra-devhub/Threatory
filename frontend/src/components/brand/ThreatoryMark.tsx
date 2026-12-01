import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function ThreatoryMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 46 46"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <g stroke="currentColor" strokeWidth={3} strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M23 0V19.5" />
        <path d="M14 10.2L23 19.2L32 10.2" />
        <g transform="rotate(90 23 23)">
          <path d="M23 0V19.5" />
          <path d="M14 10.2L23 19.2L32 10.2" />
        </g>
        <g transform="rotate(180 23 23)">
          <path d="M23 0V19.5" />
          <path d="M14 10.2L23 19.2L32 10.2" />
        </g>
        <g transform="rotate(270 23 23)">
          <path d="M23 0V19.5" />
          <path d="M14 10.2L23 19.2L32 10.2" />
        </g>
      </g>
    </svg>
  );
}
