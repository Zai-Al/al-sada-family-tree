// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { createContext, useContext, useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

// Figma "Field": bold 18px label, 8px gap, then the control. Field links label, hint and error to
// the control (htmlFor / aria-describedby / aria-invalid), so Input, Textarea and Select need no ids.

type FieldIds = { id: string; describedBy?: string; invalid: boolean };
const FieldContext = createContext<FieldIds | null>(null);

/** Props a control spreads onto its element. Empty outside a Field. */
export function useFieldControl() {
  const field = useContext(FieldContext);
  if (!field) return {};
  return {
    id: field.id,
    "aria-describedby": field.describedBy,
    "aria-invalid": field.invalid || undefined,
  };
}

type FieldProps = {
  label: string;
  /** Extra help under the label. */
  hint?: string;
  /** Error message; also marks the control invalid. */
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

export function Field({ label, hint, error, required, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-label text-fg font-bold">
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-small text-fg-muted">
          {hint}
        </p>
      ) : null}
      <FieldContext value={{ id, describedBy, invalid: Boolean(error) }}>{children}</FieldContext>
      {error ? (
        <p id={errorId} className="text-small text-danger font-bold">
          {error}
        </p>
      ) : null}
    </div>
  );
}
