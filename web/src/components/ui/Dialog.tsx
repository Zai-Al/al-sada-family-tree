// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { X } from "lucide-react";
import { Dialog as RadixDialog } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { IconButton } from "./IconButton";

// Modal used instead of extra pages (simple screens for elderly users). Radix handles focus
// trapping, Escape, returning focus to the trigger, and hiding the page from screen readers.

export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogClose = RadixDialog.Close;

type DialogContentProps = {
  title: string;
  /** Short explanation under the title; also read when the dialog opens. */
  description?: string;
  /** Label of the corner close button ("Close" / «إغلاق»). */
  closeLabel: string;
  /** Buttons at the bottom, e.g. Cancel + Save. */
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export function DialogContent({
  title,
  description,
  closeLabel,
  footer,
  className,
  children,
}: DialogContentProps) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-40 bg-black/55" />
      <RadixDialog.Content
        // No description: tell Radix it is intentional (otherwise it warns).
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn(
          // inset-0 + m-auto + h-fit centres it with no transforms, the same in RTL and LTR.
          "fixed inset-0 z-50 m-auto flex h-fit max-h-[90dvh] w-[calc(100vw-2rem)] max-w-xl",
          "flex-col gap-5 overflow-y-auto",
          "rounded-card border-border bg-card text-fg shadow-card border-[1.5px] p-6",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <RadixDialog.Title className="text-h3 font-bold">{title}</RadixDialog.Title>
            {description ? (
              <RadixDialog.Description className="text-body text-fg-muted">
                {description}
              </RadixDialog.Description>
            ) : null}
          </div>
          <RadixDialog.Close asChild>
            <IconButton label={closeLabel}>
              <X aria-hidden />
            </IconButton>
          </RadixDialog.Close>
        </div>
        {children}
        {footer ? <div className="flex flex-wrap justify-end gap-3">{footer}</div> : null}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}
