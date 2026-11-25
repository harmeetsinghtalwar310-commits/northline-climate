"use client";

import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Labeled text input with inline error, styled for either surface. */
export function Field({
  label,
  error,
  className,
  hint,
  ...props
}: { label: string; error?: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[0.82rem] font-semibold text-fg">
        {label}
        {hint && <span className="ml-2 font-normal text-muted">{hint}</span>}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(
          "h-[3.25rem] w-full rounded-md border bg-surface px-4 text-[1rem] text-fg outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-muted/70 focus:border-accent focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--a)_18%,transparent)]",
          error ? "border-ember-500" : "border-line",
        )}
        {...props}
      />
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-[0.8rem] font-medium text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
