// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { defineRouting } from "next-intl/routing";

// Arabic first. Every public URL starts with /ar or /en. The bare address always opens Arabic,
// even on phones set to English (localeDetection off); visitors switch language with the link.
export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
export const dirFor = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
