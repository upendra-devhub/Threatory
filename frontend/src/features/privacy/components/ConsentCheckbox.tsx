import React from "react";
import { UseFormRegister } from "react-hook-form";
import { PrivacyFormValues } from "./ProfileFields";
import { cn } from "@/lib/utils";

export interface ConsentCheckboxProps {
  register: UseFormRegister<PrivacyFormValues>;
  error?: string;
  disabled?: boolean;
}

export function ConsentCheckbox({
  register,
  error,
  disabled = false,
}: ConsentCheckboxProps) {
  const errorId = "consent-field-error";

  return (
    <div
      className={cn(
        "space-y-2 rounded-none border p-4 transition-colors",
        error
          ? "border-err/60 bg-err/10"
          : "border-border bg-muted/50"
      )}
      data-testid="privacy-consent-container"
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="privacy-consent"
          data-testid="privacy-consent-checkbox"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          aria-label="I consent to this analysis. I confirm that I have the right to submit this information and consent to its analysis by Threatory."
          className="mt-1 h-4 w-4 shrink-0 rounded-none border-line-strong bg-background text-brand focus:ring-ring cursor-pointer accent-brand"
          {...register("consent")}
        />
        <label
          htmlFor="privacy-consent"
          className="text-xs sm:text-sm leading-relaxed text-foreground select-none cursor-pointer"
        >
          <span className="font-bold text-foreground block">
            I consent to this analysis.
          </span>
          <span className="text-xs text-muted-foreground block mt-0.5">
            This information is mine, or I am authorised to submit it. It is analysed exactly as entered. No profile page is visited.
          </span>
          <span className="sr-only">
            I confirm that I have the right to submit this information and consent to its analysis by Threatory.
          </span>
        </label>
      </div>

      {error && (
        <p
          id={errorId}
          data-testid="consent-error-message"
          className="text-xs font-medium text-destructive pl-7"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
