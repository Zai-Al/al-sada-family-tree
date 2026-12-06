// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// Figma "Person card": card background, 1.5px border, 16px radius, soft shadow (none in dark).
// "selected" = 3px gold border on the selected background. "panel" = the soft, flat panel.
const cardVariants = cva("rounded-card", {
  variants: {
    variant: {
      default: "border-[1.5px] border-border bg-card shadow-card",
      selected: "border-3 border-accent bg-selected shadow-card",
      panel: "bg-panel",
    },
    padding: { none: "", sm: "px-3 py-3.5", md: "p-6" },
  },
  defaultVariants: { variant: "default", padding: "md" },
});

type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ variant, padding, className, ...props }: CardProps) {
  return <div className={cn(cardVariants({ variant, padding }), className)} {...props} />;
}
