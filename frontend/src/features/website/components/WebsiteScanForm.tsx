"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { WebsiteScanRequest } from "@threatory/contracts";
import { AuthorisationCheckbox } from "./AuthorisationCheckbox";
import { ArrowRight, Loader2 } from "lucide-react";

export const websiteFormSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "Website URL is required")
    .max(2048, "URL must be 2048 characters or less"),
  authorised: z.literal(true, {
    errorMap: () => ({
      message: "You must confirm authorisation to audit this website",
    }),
  }),
});

export type WebsiteFormValues = z.infer<typeof websiteFormSchema>;

export interface WebsiteScanFormProps {
  onSubmit: (data: WebsiteScanRequest) => void | Promise<void>;
  isLoading?: boolean;
  fieldError?: string | null;
  initialUrl?: string;
  initialAuthorised?: boolean;
}

export function WebsiteScanForm({
  onSubmit,
  isLoading = false,
  fieldError,
  initialUrl = "",
  initialAuthorised = false,
}: WebsiteScanFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<WebsiteFormValues>({
    resolver: zodResolver(websiteFormSchema),
    defaultValues: {
      url: initialUrl,
      authorised: initialAuthorised as true,
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (fieldError) {
      setError("url", {
        type: "server",
        message: fieldError,
      });
    }
  }, [fieldError, setError]);

  const handleFormSubmit = handleSubmit(async (data) => {
    if (isLoading) return;
    await onSubmit({
      url: data.url,
      authorised: true,
    });
  });

  const urlErrorMessage = errors.url?.message;
  const authorisationErrorMessage = errors.authorised?.message;

  return (
    <form
      onSubmit={handleFormSubmit}
      className="flex h-full flex-col justify-between space-y-5"
      noValidate
      data-testid="website-scan-form"
    >
      <div className="space-y-5">
        <div className="space-y-2.5">
          <label
            htmlFor="website-url-input"
            className="block font-sg text-[17px] sm:text-[18px] font-[700] text-ink"
          >
            Website to audit
            <span className="sr-only">Target website URL</span>
          </label>

          <div className="relative">
            <input
              id="website-url-input"
              data-testid="website-url-input"
              type="text"
              placeholder="https://example.com"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              disabled={isLoading}
              aria-invalid={!!urlErrorMessage}
              aria-describedby={
                urlErrorMessage
                  ? "website-url-error website-url-helper"
                  : "website-url-helper"
              }
              className="analyzer-field h-11 w-full px-4 py-2 font-jb text-[13.5px] text-ink placeholder:text-lab"
              {...register("url")}
            />
          </div>

          <p id="website-url-helper" className="font-sg text-[12.5px] text-lab">
            Public http:// or https:// addresses only. Internal and private addresses are blocked.
          </p>

          {urlErrorMessage && (
            <p
              id="website-url-error"
              role="alert"
              className="mt-1 text-xs font-medium text-err"
              data-testid="website-url-error"
            >
              {urlErrorMessage}
            </p>
          )}
        </div>

        {/* Mandatory authorisation checkbox */}
        <AuthorisationCheckbox
          register={register}
          error={authorisationErrorMessage}
          disabled={isLoading}
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end pt-1">
        <button
          type="submit"
          disabled={isLoading}
          aria-label="Audit website · Run audit"
          data-testid="submit-website-scan-button"
          className="url-submit-btn group inline-flex h-[46px] min-w-[164px] cursor-pointer items-center justify-center gap-2.5 rounded-[10px] px-6 font-sg text-[15px] font-[600] text-white transition-all disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Auditing website...</span>
            </>
          ) : (
            <>
              <span>Run audit</span>
              <ArrowRight
                className="h-[17px] w-[17px] shrink-0 transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5"
                strokeWidth={2.1}
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
