import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Shortens verbose assessment copy so table badges stay single-line and scannable.
 */
export function formatAssessmentLabel(label: string): string {
  return label === "No suspicious signals detected" ? "Safe" : label;
}

