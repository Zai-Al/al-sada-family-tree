// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Reading preferences (text size, less motion), shared by the inline script and the provider.
// Stored in localStorage, not cookies: the server never needs them, so pages stay static and cached.

export const TEXT_SIZES = ["md", "lg", "xl"] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

export const STORAGE_KEYS = { textSize: "text-size", motion: "motion" } as const;

export function isTextSize(value: unknown): value is TextSize {
  return typeof value === "string" && (TEXT_SIZES as readonly string[]).includes(value);
}

/** Apply preferences to <html> (data attributes read by globals.css). */
export function applyPreferences(textSize: TextSize, lessMotion: boolean): void {
  const root = document.documentElement;
  if (textSize === "md") delete root.dataset.textSize;
  else root.dataset.textSize = textSize;
  if (lessMotion) root.dataset.motion = "reduce";
  else delete root.dataset.motion;
}

/**
 * Runs in <head> before the page paints, so the chosen text size and motion setting never flash.
 * Kept tiny and dependency-free on purpose; mirrors applyPreferences().
 */
export const PREFERENCES_SCRIPT = `try{var d=document.documentElement,s=localStorage,t=s.getItem("${STORAGE_KEYS.textSize}");if(t==="lg"||t==="xl")d.dataset.textSize=t;if(s.getItem("${STORAGE_KEYS.motion}")==="reduce")d.dataset.motion="reduce"}catch(e){}`;
