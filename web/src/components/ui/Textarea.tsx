// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { controlClasses } from "./controlStyles";
import { useFieldControl } from "./Field";

/** Multi-line text. Put it inside a <Field> for its label. */
export function Textarea({ className, rows = 4, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      rows={rows}
      className={cn(controlClasses, "py-3.5", className)}
      {...useFieldControl()}
      {...props}
    />
  );
}
