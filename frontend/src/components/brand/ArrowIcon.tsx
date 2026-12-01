import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function ArrowIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 21.5 18"
      fill="none"
      aria-hidden="true"
      className={cn(
        "h-[18px] w-[21.5px] shrink-0 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-x-[3px]",
        className
      )}
      {...props}
    >
      <path d="M0 9H20.1" stroke="currentColor" strokeWidth={2} />
      <path d="M12.1 1L20.1 9L12.1 17" stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}
