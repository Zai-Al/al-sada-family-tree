// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // TODO(step 0.6): reactCompiler: true (after installing babel-plugin-react-compiler).
  // TODO(phase 0): security headers (CSP, HSTS, frame-ancestors) and image domains.
};

export default withNextIntl(nextConfig);
