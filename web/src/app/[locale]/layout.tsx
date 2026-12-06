// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { dirFor, routing } from "@/i18n/routing";
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.css";

// Site name, description, logo and favicon are DYNAMIC: they come from the API's
// /v1/site-settings (edited in Admin > Site settings), never hard-coded here.
// TODO(phase 2): generateMetadata() reads them, falling back to public/fallback/.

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

  return (
    <html lang={locale} dir={dirFor(locale)} data-theme="light" className={fontVariables}>
      <body>
        {/* TODO(phase 0): Header, Footer (copyright on every page), theme + text-size + less-motion controls */}
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
