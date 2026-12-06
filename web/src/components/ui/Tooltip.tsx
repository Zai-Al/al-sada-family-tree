// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { Tooltip as RadixTooltip } from "radix-ui";
import type { ReactElement, ReactNode } from "react";

type TooltipProps = {
  /** Extra hint only: never the only place important information appears (phones can't hover). */
  content: ReactNode;
  /** One focusable element, e.g. an IconButton. */
  children: ReactElement;
};

/** Short hint on hover or keyboard focus, shown after a brief delay. */
export function Tooltip({ content, children }: TooltipProps) {
  return (
    <RadixTooltip.Provider delayDuration={400}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            sideOffset={8}
            className="rounded-control bg-primary text-small text-on-primary shadow-card z-50 max-w-xs px-3 py-2 font-bold"
          >
            {content}
            <RadixTooltip.Arrow className="fill-primary" />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
