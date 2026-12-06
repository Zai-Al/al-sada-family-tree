// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Design tokens from the Figma style guide, for code that needs them in JS (GSAP, canvas, the tree
// layout). CSS has the same values as variables in globals.css: keep the two in step. Components
// style with Tailwind classes (bg-card, text-fg-muted...), never with these objects.
export const palette = {
  forest: "#183F2F",
  gold: "#B58A2E",
  goldLight: "#D8B25A",
  cream: "#F6F0DE",
  night: "#0F2A1F",
} as const;

export const themes = {
  light: {
    bg: palette.cream,
    card: "#FFFCF3",
    panel: "#EEE4C6",
    fg: "#1D2B23",
    fgMuted: "#4B5B51",
    primary: palette.forest,
    onPrimary: palette.cream,
    accent: palette.gold,
    border: "#D6C496",
    hero: palette.forest,
    onHero: palette.cream,
    success: "#2F6B3F",
    onSuccess: "#FFFFFF",
    successText: "#2F6B3F",
    danger: "#9B2C2C",
    onDanger: "#FFFFFF",
    selected: "#FFF2CF",
  },
  dark: {
    bg: palette.night,
    card: "#163627",
    panel: "#1E4534",
    fg: "#F4ECD6",
    fgMuted: "#CFC6AB",
    primary: palette.goldLight,
    onPrimary: palette.night,
    accent: palette.goldLight,
    border: "#2F5A46",
    hero: "#0A1F16",
    onHero: "#F4ECD6",
    success: "#8FD19E",
    onSuccess: palette.night,
    successText: "#9EDDAC",
    danger: "#E58B8B",
    onDanger: "#2A0E0E",
    selected: "#25513C",
  },
} as const satisfies Record<string, Record<string, string>>;

export type ThemeName = keyof typeof themes;
export type ThemeTokens = (typeof themes)[ThemeName];
