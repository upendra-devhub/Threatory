"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme, type Theme, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export interface ThemeToggleProps {
  className?: string;
  size?: "desktop" | "mobile";
}

export function ThemeToggle({ className, size = "desktop" }: ThemeToggleProps) {
  const theme = useTheme();
  const nextTheme: Theme = theme === "dark" ? "light" : "dark";
  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-none border border-line-strong bg-transparent text-sub transition-colors [@media(hover:hover)]:hover:border-ink [@media(hover:hover)]:hover:text-ink",
        size === "mobile" ? "h-11 w-11" : "h-9 w-9",
        className
      )}
    >
      <Sun className="hidden h-[18px] w-[18px] dark:block" strokeWidth={1.6} aria-hidden="true" />
      <Moon className="block h-[18px] w-[18px] dark:hidden" strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}
