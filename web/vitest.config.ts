// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"] },
});
