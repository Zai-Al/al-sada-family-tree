// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { useTranslations } from "next-intl";

// A friendly message instead of a broken page. Phase 2 also reports the error to the API's log.
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("common");
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-6 px-6">
      <h1 className="text-3xl font-bold">{t("errorTitle")}</h1>
      <p className="text-lg">{t("errorBody")}</p>
      <button
        type="button"
        onClick={reset}
        className="min-h-12 rounded-lg border border-current px-5 text-lg"
      >
        {t("tryAgain")}
      </button>
    </main>
  );
}
