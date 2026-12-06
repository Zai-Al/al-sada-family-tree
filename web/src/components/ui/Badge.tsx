// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// Figma "Badge": pill, 4/12 padding, bold 16px, 16% tinted fill with a 50% border of the same colour.
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-small font-bold",
  {
    variants: {
      variant: {
        default: "border-accent/50 bg-accent/16 text-fg",
        success: "border-success-text/50 bg-success-text/16 text-success-text",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ variant, className, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
