import React from "react";
import { UseFormRegister } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { WebsiteFormValues } from "./WebsiteScanForm";

export interface AuthorisationCheckboxProps {
  register: UseFormRegister<WebsiteFormValues>;
  error?: string;
  disabled?: boolean;
}

export function AuthorisationCheckbox({
  register,
  error,
  disabled = false,
}: AuthorisationCheckboxProps) {
  const errorId = "authorisation-field-error";

  return (
    <div
      className={cn(
        "rounded-[12px] p-4 transition-colors",
        error
          ? "border border-sev-high/60 bg-sev-high/[0.08]"
          : "website-auth-card"
      )}
      data-testid="website-authorisation-container"
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="website-authorisation"
          data-testid="website-authorisation-checkbox"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded-[4px] border-line-strong bg-background text-brand accent-brand focus:ring-ring"
          {...register("authorised")}
        />
        <div>
          <label
            htmlFor="website-authorisation"
            className="block cursor-pointer select-none font-sg text-xs font-[700] text-ink sm:text-[13.5px]"
          >
            I own this site or have permission to assess it
          </label>
          <p className="mt-0.5 font-sg text-[12px] leading-relaxed text-ink/75">
            Only run audits on sites you are authorised to test. Threatory sends a few standard requests and nothing intrusive.
          </p>
        </div>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="ml-7 mt-2 text-xs font-medium text-err"
          data-testid="website-authorisation-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}
