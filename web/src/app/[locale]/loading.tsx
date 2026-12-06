// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { useTranslations } from "next-intl";

// Shown instantly while a page's data loads (streaming), so the screen is never blank.
// A client component on purpose: on the server, translations here would read request headers
// (loading.tsx gets no locale param) and turn every page in [locale] dynamic, losing static caching.
export default function Loading() {
  const t = useTranslations("common");
  return (
    <main className="flex min-h-dvh items-center justify-center text-xl" role="status">
      {t("loading")}
    </main>
  );
}
