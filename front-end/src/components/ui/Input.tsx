"use client";

import { useId } from "react";
import type { ComponentPropsWithRef } from "react";

type InputProps = ComponentPropsWithRef<"input"> & {
  label: string;
  error?: string;
};

export default function Input({ id, label, error, className = "", ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = error ? `${inputId}-error` : undefined;
  const description = [props["aria-describedby"], errorId].filter(Boolean).join(" ");

  return (
    <div className="grid min-w-0 gap-1.5">
      <label htmlFor={inputId} className="text-sm font-semibold text-ride-forest">{label}</label>
      <input
        {...props}
        id={inputId}
        aria-describedby={description || undefined}
        aria-invalid={error ? true : props["aria-invalid"]}
        className={`min-h-[46px] w-full rounded-lg border bg-white px-3 text-sm text-ride-forest placeholder:text-ride-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ride-forest ${error ? "border-red-500" : "border-ride-border"} ${className}`}
      />
      {error && <p id={errorId} className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
