// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PreferencesScript } from "@/components/providers/PreferencesScript";
import { Providers } from "@/components/providers/Providers";
import { dirFor, routing } from "@/i18n/routing";
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.css";

// Site name, description, logo and favicon are DYNAMIC: they come from the API's
// /v1/site-settings (edited in Admin > Site settings), never hard-coded here.
// TODO(phase 2): read them from the API, falling back to public/fallback/.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  // Fallback title until site_settings exists (Phase 2). Screen readers announce it first.
  const t = await getTranslations({ locale, namespace: "site" });
  return { title: t("name") };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  // suppressHydrationWarning: next-themes and PreferencesScript set attributes on <html>
  // before React loads, on purpose (no flash of the wrong theme or text size).
  return (
    <html lang={locale} dir={dirFor(locale)} className={fontVariables} suppressHydrationWarning>
      <head>
        <PreferencesScript />
      </head>
      <body className="bg-bg text-fg min-h-dvh antialiased">
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
