// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { controlClasses } from "./controlStyles";
import { useFieldControl } from "./Field";

/** Native <select>, styled like Input. Native on purpose: phones show their own large, familiar
 *  picker, which is easier for elderly users than a custom dropdown. */
export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(controlClasses, "min-h-15 appearance-none pe-12", className)}
        {...useFieldControl()}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="text-fg-muted pointer-events-none absolute end-4 top-1/2 size-6 -translate-y-1/2"
      />
    </div>
  );
}
