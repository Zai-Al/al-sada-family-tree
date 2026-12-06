// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

// Figma "IconButton/*": 48×48, 12px radius, 1.5px border, 24px icon. "round" = the plus button on
// a selected person card (Figma draws it 44px; kept at the 48px tap-target minimum).
const iconButtonVariants = cva(
  [
    "inline-flex size-12 shrink-0 items-center justify-center text-label font-bold",
    "transition-colors disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:size-6",
  ],
  {
    variants: {
      variant: {
        outline: "rounded-control border-[1.5px] border-border bg-card text-fg hover:bg-panel",
        round:
          "rounded-full border-[1.5px] border-accent bg-primary text-on-primary hover:brightness-110",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

type IconButtonProps = Omit<ComponentProps<"button">, "aria-label"> &
  VariantProps<typeof iconButtonVariants> & {
    /** Required: what the button does, read by screen readers ("Search", "Larger text"). */
    label: string;
    children: ReactNode;
  };

export function IconButton({
  label,
  variant,
  className,
  children,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(iconButtonVariants({ variant }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
