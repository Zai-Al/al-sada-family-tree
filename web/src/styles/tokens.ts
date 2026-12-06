// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Design tokens from the Figma style guide, for code that needs them in JS (GSAP, canvas,
// charts). CSS uses the same values as variables in globals.css. Keep the two in step.
export const palette = {
  forest: "#183F2F", // primary green
  gold: "#B58A2E", // accent
  goldLight: "#D8B25A", // accent on dark
  cream: "#F6F0DE", // light background
  night: "#0F2A1F", // dark background (deeper green)
} as const;

export const themes = {
  light: { bg: palette.cream, fg: palette.forest, accent: palette.gold, surface: "#FFFFFF" },
  dark: {
    bg: palette.night,
    fg: palette.cream,
    accent: palette.goldLight,
    surface: palette.forest,
  },
} as const;

export type ThemeName = keyof typeof themes;
