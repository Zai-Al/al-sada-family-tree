// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Spinner } from "./Spinner";

// Figma "Button/*": 56px high, 28px side padding, 12px radius, bold 20px label, 22px icon.
export const buttonVariants = cva(
  [
    "inline-flex min-h-14 items-center justify-center gap-2.5 rounded-control px-7",
    "text-button font-bold whitespace-nowrap transition-[filter,background-color]",
    "hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:brightness-100",
    "[&_svg]:size-[1.1em] [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "border-2 border-accent bg-primary text-on-primary",
        secondary: "border-2 border-accent bg-card text-fg hover:bg-panel hover:brightness-100",
        success: "bg-success text-on-success",
        danger: "bg-danger text-on-danger",
      },
      fullWidth: { true: "w-full" },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Icon before the label (start side, so it flips in Arabic). */
    icon?: ReactNode;
    /** Shows a spinner, keeps the width, and blocks clicks. */
    loading?: boolean;
    /** Render the child element (e.g. a Link) with button styles instead of a <button>. */
    asChild?: boolean;
  };

export function Button({
  variant,
  fullWidth,
  icon,
  loading = false,
  asChild = false,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, fullWidth }), className);
  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Spinner /> : icon}
      {children}
    </button>
  );
}
