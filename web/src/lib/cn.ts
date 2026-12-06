// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge must know our custom text sizes, or it treats `text-body` like a colour and
// drops it when a colour class follows (e.g. "text-body text-fg").
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "h3", "body", "button", "label", "small"] }],
    },
  },
});

/** Join class names, letting later Tailwind classes override earlier ones (`cn(base, className)`). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
