// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type ChipProps = Omit<ComponentProps<"button">, "aria-pressed"> & {
  /** On/off state, announced to screen readers ("pressed"). */
  selected: boolean;
};

// Figma "Chip": 48px pill, 18px padding, bold 18px. Selected = filled primary; not selected = card
// with a 1.5px border. A toggle button, used for filters ("Living", a branch, a country). No colour
// transition: state can change right after load (preferences), and a fade there looks like a flicker.
export function Chip({ selected, className, type = "button", ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "text-label inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] px-4.5 font-bold",
        "disabled:cursor-not-allowed disabled:opacity-55",
        selected
          ? "border-primary bg-primary text-on-primary"
          : "border-border bg-card text-fg hover:bg-panel",
        className,
      )}
      {...props}
    />
  );
}
