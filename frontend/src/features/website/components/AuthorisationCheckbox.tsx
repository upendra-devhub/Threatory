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
        "rounded-none border p-4 transition-colors",
        error
          ? "border-sev-high/60 bg-sev-high/[0.08]"
          : "border-sev-medium/40 bg-sev-medium/[0.06]"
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
          className="mt-1 h-4 w-4 shrink-0 rounded-none border-line-strong bg-background text-brand focus:ring-ring cursor-pointer accent-brand"
          {...register("authorised")}
        />
        <div>
          <label
            htmlFor="website-authorisation"
            className="text-xs sm:text-sm font-bold text-foreground block select-none cursor-pointer"
          >
            I own this site or have permission to assess it
          </label>
          <p className="text-xs text-muted-foreground mt-0.5">
            Only run audits on sites you are authorised to test. Threatory sends a few standard requests and nothing intrusive.
          </p>
        </div>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-destructive mt-2 ml-7"
          data-testid="website-authorisation-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}
