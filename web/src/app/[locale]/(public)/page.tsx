// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { getTranslations, setRequestLocale } from "next-intl/server";
import { PreferencesBar } from "@/components/layout/PreferencesBar";
import { getHealth } from "@/features/health/api";
import { Link } from "@/i18n/navigation";

// Temporary "coming soon" home page (step 0.6). It proves the full path:
// page (Server Component) -> features/health/api.ts -> lib/api-client -> API -> database.
// Phase 3 replaces it with the real home page, whose text comes from site_settings.
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const health = await getHealth();

  const status =
    health?.status === "ok"
      ? t("comingSoon.apiOk", { version: health.version })
      : health
        ? t("comingSoon.apiDegraded")
        : t("comingSoon.apiDown");

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center gap-8 px-6 py-12">
      <h1 className="text-4xl font-bold">{t("site.name")}</h1>
      <p className="text-2xl">{t("comingSoon.title")}</p>
      <p className="text-lg" role="status" data-testid="api-status">
        {status}
      </p>
      <PreferencesBar />
      <Link
        href="/"
        locale={locale === "ar" ? "en" : "ar"}
        className="inline-flex min-h-12 items-center self-start underline underline-offset-4"
      >
        {t("comingSoon.otherLanguage")}
      </Link>
    </main>
  );
}
