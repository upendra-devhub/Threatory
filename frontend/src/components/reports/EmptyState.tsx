import type { LucideIcon } from "lucide-react";
import { FileSearch } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  className?: string;
  headingLevel?: "h2" | "h3";
  children?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  icon: Icon = FileSearch,
  className,
  headingLevel: HeadingTag = "h2",
  children,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-none border border-dashed border-border bg-card px-6 py-8 text-center",
        className
      )}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-none border border-border bg-secondary text-muted-foreground">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <HeadingTag className="mt-3 text-sm font-semibold text-foreground">{title}</HeadingTag>
      <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">{description}</p>
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}
