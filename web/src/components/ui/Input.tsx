// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { controlClasses } from "./controlStyles";
import { useFieldControl } from "./Field";

/** Text input, 60px high. Put it inside a <Field> for its label. */
export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(controlClasses, "min-h-15", className)}
      {...useFieldControl()}
      {...props}
    />
  );
}
