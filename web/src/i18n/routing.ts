// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { defineRouting } from "next-intl/routing";

// Arabic first. Every public URL starts with /ar or /en.
export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
});

export type Locale = (typeof routing.locales)[number];
export const dirFor = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
