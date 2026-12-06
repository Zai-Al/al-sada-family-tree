// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { Check } from "lucide-react";
import { Checkbox as RadixCheckbox } from "radix-ui";
import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

type CheckboxProps = Omit<ComponentProps<typeof RadixCheckbox.Root>, "children"> & {
  label: string;
};

/** Checkbox with its label; the whole row (48px high) is the tap target. */
export function Checkbox({ label, className, id, ...props }: CheckboxProps) {
  const autoId = useId();
  const boxId = id ?? autoId;
  return (
    <label htmlFor={boxId} className="inline-flex min-h-12 cursor-pointer items-center gap-3">
      <RadixCheckbox.Root
        id={boxId}
        className={cn(
          "border-accent bg-card flex size-7 shrink-0 items-center justify-center rounded-md border-2",
          "data-[state=checked]:bg-primary data-[state=checked]:text-on-primary",
          "disabled:cursor-not-allowed disabled:opacity-55",
          className,
        )}
        {...props}
      >
        <RadixCheckbox.Indicator>
          <Check aria-hidden className="size-5" strokeWidth={3} />
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
      <span className="text-body text-fg">{label}</span>
    </label>
  );
}
