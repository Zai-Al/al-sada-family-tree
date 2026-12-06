// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Arabic: DG Faseh («فصيح») by Hossam El Deen Ahmed, commercial + personal licence (see
// src/fonts/README.md). Self-hosted from src/fonts/. Using the font is allowed, redistributing the
// files is not, so they are git-ignored and never pushed; copy them in from private-notes/design/fonts/.
// English: Lora via next/font/google (downloaded at build time, served from our own domain).
import localFont from "next/font/local";
import { Lora } from "next/font/google";

export const faseh = localFont({
  src: [
    { path: "../fonts/Faseh_Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Faseh_Bold.woff2", weight: "700", style: "normal" },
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
