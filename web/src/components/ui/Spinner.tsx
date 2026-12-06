// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/cn";

type SpinnerProps = {
  /** Read by screen readers, e.g. "Loading". Omit only when the parent already says so. */
  label?: string;
  className?: string;
};

/** Loading indicator. With "Less motion" on, the global motion rule stops the spin. */
export function Spinner({ label, className }: SpinnerProps) {
  return (
    <span role={label ? "status" : undefined} className="inline-flex">
      <LoaderCircle aria-hidden className={cn("size-[1.2em] animate-spin", className)} />
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  );
}
