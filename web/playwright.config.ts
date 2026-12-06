// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { defineConfig, devices } from "@playwright/test";

// Chromium + WebKit (iPhone Safari engine). Runs against fake seed data only.
export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit-iphone", use: { ...devices["iPhone 15"] } },
  ],
});
