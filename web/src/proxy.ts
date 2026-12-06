// Copyright (c) 2026 Zainab Alawi. All rights reserved.

// Next.js 16 "proxy" (formerly middleware): sends / to /ar and keeps the locale in the URL.
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip the admin area (English only), the revalidate route, Next internals and files.
  matcher: ["/((?!admin|api|_next|_vercel|.*\\..*).*)"],
};
