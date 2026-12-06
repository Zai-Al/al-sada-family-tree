// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Arabic: DG Faseh («فصيح»), self-hosted from src/fonts/. The files are git-ignored until the
// licence is confirmed (see src/fonts/README.md); copy them in from private-notes/design/fonts/.
// English: Lora via next/font/google (downloaded at build time, served from our own domain).
import localFont from "next/font/local";
import { Lora } from "next/font/google";

export const faseh = localFont({
  src: [
    { path: "../fonts/Faseh_Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Faseh_Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-faseh",
  display: "swap",
  fallback: ["Amiri", "serif"],
});

export const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

export const fontVariables = `${faseh.variable} ${lora.variable}`;
