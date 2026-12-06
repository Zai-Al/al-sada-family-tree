// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Figma "Input": card background, 1.5px border, 12px radius, 18px side padding, 20px text, muted
// placeholder. Shared by Input, Textarea and Select so they always look the same.
export const controlClasses = [
  "w-full rounded-control border-[1.5px] border-border bg-card px-4.5 text-body text-fg",
  "placeholder:text-fg-muted disabled:cursor-not-allowed disabled:opacity-55",
  "aria-invalid:border-danger aria-invalid:border-2",
].join(" ");
