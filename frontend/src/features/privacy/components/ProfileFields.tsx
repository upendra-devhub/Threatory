"use client";

import React from "react";
import { Control, FieldErrors, UseFormRegister, useFieldArray } from "react-hook-form";
import { ChevronDown, X } from "lucide-react";

export interface ProfileFormValue {
  platform: string;
  username: string;
  url?: string;
}

export interface PrivacyFormValues {
  profiles: ProfileFormValue[];
  displayName?: string;
  submittedText?: string;
  consent: boolean;
}

export interface ProfileFieldsProps {
  control: Control<PrivacyFormValues>;
  register: UseFormRegister<PrivacyFormValues>;
  errors: FieldErrors<PrivacyFormValues>;
  disabled?: boolean;
}

export function ProfileFields({
  control,
  register,
  errors,
  disabled = false,
}: ProfileFieldsProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "profiles",
  });

  const canAddProfile = fields.length < 10;
  const canRemoveProfile = fields.length > 1;

  const handleAddProfile = () => {
    if (canAddProfile && !disabled) {
      append({ platform: "GitHub", username: "", url: "" });
    }
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div>
        <h2 className="font-sg text-[17px] sm:text-[18px] font-[700] text-ink">
          Profiles to review
        </h2>
        <p className="mt-1 font-sg text-[13px] text-lab">
          Add up to 10 profiles you own or are authorised to review.
        </p>
      </div>

      {errors.profiles?.root?.message && (
        <p className="text-xs font-medium text-err" role="alert">
          {errors.profiles.root.message}
        </p>
      )}

      {/* Profile Rows */}
      <div className="space-y-3.5">
        {fields.map((field, index) => {
          const rowError = errors.profiles?.[index];
          const platformErrorId = `profile-platform-error-${index}`;
          const usernameErrorId = `profile-username-error-${index}`;
          const urlErrorId = `profile-url-error-${index}`;

          return (
            <div
              key={field.id}
              className={`grid grid-cols-1 items-start gap-3 ${
                canRemoveProfile
                  ? "sm:grid-cols-[135px_165px_1fr_auto]"
                  : "sm:grid-cols-[135px_165px_1fr]"
              }`}
              data-testid={`profile-row-${index}`}
            >
              {/* Platform Select */}
              <div className="space-y-1.5">
                <label
                  htmlFor={`profiles.${index}.platform`}
                  className="block font-sg text-[12.5px] font-medium text-ink"
                >
                  Platform
                </label>
                <div className="relative">
                  <select
                    id={`profiles.${index}.platform`}
                    disabled={disabled}
                    aria-invalid={Boolean(rowError?.platform)}
                    aria-describedby={rowError?.platform ? platformErrorId : undefined}
                    style={{
                      WebkitAppearance: "none",
                      MozAppearance: "none",
                      appearance: "none",
                    }}
                    className="analyzer-field h-10 w-full cursor-pointer px-3 py-2 pr-8 font-sg text-[13px] text-ink"
                    {...register(`profiles.${index}.platform` as const)}
                  >
                    <option value="GitHub">GitHub</option>
                    <option value="X / Twitter">X / Twitter</option>
                    <option value="Instagram">Instagram</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Reddit">Reddit</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-lab"
                    aria-hidden="true"
                  />
                </div>
                {rowError?.platform && (
                  <p
                    id={platformErrorId}
                    className="text-[11px] font-medium text-err"
                    role="alert"
                  >
                    {rowError.platform.message}
                  </p>
                )}
              </div>

              {/* Username Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor={`profiles.${index}.username`}
                  className="block font-sg text-[12.5px] font-medium text-ink"
                >
                  Username
                </label>
                <input
                  id={`profiles.${index}.username`}
                  placeholder="e.g. Jane.Doe"
                  disabled={disabled}
                  aria-invalid={Boolean(rowError?.username)}
                  aria-describedby={rowError?.username ? usernameErrorId : undefined}
                  className="analyzer-field h-10 w-full px-3 py-2 font-jb text-[13px] text-ink placeholder:text-lab"
                  {...register(`profiles.${index}.username` as const)}
                />
                {rowError?.username && (
                  <p
                    id={usernameErrorId}
                    className="text-[11px] font-medium text-err"
                    role="alert"
                  >
                    {rowError.username.message}
                  </p>
                )}
              </div>

              {/* Profile URL Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor={`profiles.${index}.url`}
                  className="block truncate font-sg text-[12.5px] font-medium text-ink"
                >
                  Profile URL <span className="font-normal text-lab">(optional, never opened)</span>
                </label>
                <input
                  id={`profiles.${index}.url`}
                  placeholder={
                    index === 0
                      ? "https://github.com/alex.morgan92"
                      : "https://x.com/alexm_dev"
                  }
                  disabled={disabled}
                  aria-invalid={Boolean(rowError?.url)}
                  aria-describedby={rowError?.url ? urlErrorId : undefined}
                  className="analyzer-field h-10 w-full px-3 py-2 font-jb text-[13px] text-ink placeholder:text-lab"
                  {...register(`profiles.${index}.url` as const)}
                />
                {rowError?.url && (
                  <p
                    id={urlErrorId}
                    className="text-[11px] font-medium text-err"
                    role="alert"
                  >
                    {rowError.url.message}
                  </p>
                )}
              </div>

              {/* Remove Button */}
              {canRemoveProfile ? (
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    disabled={disabled}
                    className="mt-6 flex h-10 w-8 items-center justify-center rounded-[8px] text-lab transition-colors hover:text-ink"
                    aria-label={`Remove profile ${index + 1}`}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Add profile button + Count */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={handleAddProfile}
          disabled={disabled || !canAddProfile}
          className="privacy-add-btn inline-flex items-center gap-1.5 px-3.5 py-2 font-sg text-[13px] font-[600] transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Add another profile"
        >
          <span>+ Add another profile</span>
        </button>
        <span className="font-jb text-[12.5px] text-lab">
          {fields.length} of 10
        </span>
        <span className="sr-only">{fields.length} / 10 profiles</span>
        {!canAddProfile && (
          <span className="font-jb text-xs font-medium text-lab">
            Maximum of 10 profiles reached.
          </span>
        )}
      </div>
    </div>
  );
}
