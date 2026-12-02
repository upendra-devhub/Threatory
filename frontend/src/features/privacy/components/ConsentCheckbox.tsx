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
        "space-y-2 rounded-[12px] p-4 transition-colors",
        error
          ? "border border-err/60 bg-err/10"
          : "analyzer-subcard"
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
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded-[4px] border-line-strong bg-background text-brand accent-brand focus:ring-ring"
          {...register("consent")}
        />
        <label
          htmlFor="privacy-consent"
          className="cursor-pointer select-none font-sg text-xs leading-relaxed text-ink sm:text-[13px]"
        >
          <span className="block font-[700] text-ink">
            I consent to this analysis.
          </span>
          <span className="mt-0.5 block text-[12px] text-lab">
            This README, snippet, or handle data is mine, or I am authorised to submit it. It is analysed locally as entered. No repository or profile page is visited.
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
          className="pl-7 text-xs font-medium text-err"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
