// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { Switch as RadixSwitch } from "radix-ui";
import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

type SwitchProps = Omit<ComponentProps<typeof RadixSwitch.Root>, "children"> & {
  label: string;
};

// Figma "Toggle": 64×36 track. On = primary track, light knob at the end side; off = panel track,
// muted knob at the start side. The knob moves toward the end side, so it mirrors in Arabic.
export function Switch({ label, className, id, ...props }: SwitchProps) {
  const autoId = useId();
  const switchId = id ?? autoId;
  return (
    <label htmlFor={switchId} className="inline-flex min-h-12 cursor-pointer items-center gap-3">
      <RadixSwitch.Root
        id={switchId}
        className={cn(
          "group border-border bg-panel relative inline-flex h-9 w-16 shrink-0 items-center rounded-full border-[1.5px]",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary transition-colors",
          "disabled:cursor-not-allowed disabled:opacity-55",
          className,
        )}
        {...props}
      >
        <RadixSwitch.Thumb
          className={cn(
            "bg-fg-muted block size-6.5 translate-x-1 rounded-full transition-transform",
            "group-data-[state=checked]:bg-on-primary group-data-[state=checked]:translate-x-8",
            "rtl:-translate-x-1 rtl:group-data-[state=checked]:-translate-x-8",
          )}
        />
      </RadixSwitch.Root>
      <span className="text-body text-fg">{label}</span>
    </label>
  );
}
