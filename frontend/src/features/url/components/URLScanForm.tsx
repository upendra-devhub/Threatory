"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UrlScanRequest } from "@threatory/contracts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { URLExamples } from "./URLExamples";
import { ArrowRight, Link2, Loader2 } from "lucide-react";

export interface URLScanFormProps {
  onSubmit: (data: UrlScanRequest) => void | Promise<void>;
  isLoading?: boolean;
  fieldError?: string | null;
  initialValue?: string;
}

export function URLScanForm({
  onSubmit,
  isLoading = false,
  fieldError,
  initialValue = "",
}: URLScanFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm<UrlScanRequest>({
    resolver: zodResolver(UrlScanRequest),
    defaultValues: {
      url: initialValue,
    },
    mode: "onSubmit",
  });

  const currentUrl = watch("url") ?? initialValue ?? "";
  const charCount = currentUrl.length;

  useEffect(() => {
    if (fieldError) {
      setError("url", {
        type: "server",
        message: fieldError,
      });
    }
  }, [fieldError, setError]);

  const handleSelectExample = (url: string) => {
    setValue("url", url, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
    clearErrors("url");
  };

  const handleFormSubmit = handleSubmit(async (data) => {
    if (isLoading) return;
    await onSubmit(data);
  });

  const errorMessage = errors.url?.message;

  return (
    <form onSubmit={handleFormSubmit} noValidate>
      {/* Top label row with link badge */}
      <div className="flex items-center gap-3.5">
        <div className="url-icon-badge flex h-10 w-10 shrink-0 items-center justify-center">
          <Link2 className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
        </div>
        <label
          htmlFor="url-input"
          className="cursor-pointer font-sg text-[17px] sm:text-[18px] font-[700] tracking-[-0.01em] text-ink"
        >
          URL to analyze
        </label>
      </div>

      {/* URL input + CTA button row */}
      <div className="mt-5 flex flex-col gap-3.5 sm:flex-row sm:items-stretch sm:gap-4">
        <div className="relative min-w-0 flex-1">
          <Input
            id="url-input"
            type="text"
            placeholder="http://198.51.100.23/login"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            disabled={isLoading}
            aria-invalid={!!errorMessage}
            aria-describedby={errorMessage ? "url-error url-helper" : "url-helper"}
            className="url-input-box h-[52px] w-full rounded-[10px] px-4 pr-24 font-jb text-[13.5px] sm:text-[14.5px] text-ink placeholder:text-lab"
            {...register("url")}
          />
          <span
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-jb text-[12.5px] text-lab tabular-nums"
            aria-hidden="true"
          >
            {charCount} / 2048
          </span>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="url-submit-btn h-[52px] min-w-[164px] shrink-0 justify-center gap-2.5 rounded-[10px] px-6 font-sg text-[15.5px] font-[600] text-white"
          aria-label="Analyze URL"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <span>Analyze URL</span>
              <ArrowRight
                className="h-[17px] w-[17px] shrink-0 transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5"
                strokeWidth={2.1}
                aria-hidden="true"
              />
            </>
          )}
        </Button>
      </div>

      {errorMessage && (
        <p id="url-error" role="alert" className="mt-2.5 font-jb text-xs font-medium text-err">
          {errorMessage}
        </p>
      )}

      <p id="url-helper" className="mt-2.5 font-jb text-[12px] leading-[18px] text-lab">
        Enter a complete URL beginning with <code className="font-jb">http://</code> or{" "}
        <code className="font-jb">https://</code>. The destination website will not be visited.
      </p>

      <div className="url-panel-divider my-5 sm:my-6 h-px w-full" aria-hidden="true" />

      <URLExamples onSelect={handleSelectExample} disabled={isLoading} />
    </form>
  );
}
