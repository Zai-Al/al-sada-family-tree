// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./vitest.setup.ts"],
    // Fake, non-routable values: unit tests never reach a real API.
    env: { NEXT_PUBLIC_API_URL: "http://api.test" },
  },
});
