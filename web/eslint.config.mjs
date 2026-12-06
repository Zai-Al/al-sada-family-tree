// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Physical direction classes break right-to-left Arabic. Use logical ones instead:
// ms-/me- (margin), ps-/pe- (padding), start-/end- (position), text-start/text-end, rounded-s/-e.
const PHYSICAL_DIRECTION =
  "(^|\\s|:)-?(ml|mr|pl|pr|left|right|text-left|text-right|rounded-l|rounded-r|rounded-tl|rounded-tr|rounded-bl|rounded-br|border-l|border-r|scroll-ml|scroll-mr|scroll-pl|scroll-pr)-";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "node_modules/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: `Literal[value=/${PHYSICAL_DIRECTION}/]`,
          message: "Use logical classes (ms-, pe-, start-, text-start...) so RTL Arabic works.",
        },
        {
          selector: `TemplateElement[value.raw=/${PHYSICAL_DIRECTION}/]`,
          message: "Use logical classes (ms-, pe-, start-, text-start...) so RTL Arabic works.",
        },
      ],
    },
  },
  {
    // Data goes page -> features/<area>/api.ts -> lib/api-client. Nothing else calls the API.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/api-client/**", "src/features/**/api.ts"],
    rules: {
      "no-restricted-globals": [
        "error",
        { name: "fetch", message: "Call a function from features/<area>/api.ts instead." },
      ],
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/lib/api-client", "@/lib/api-client/*"],
              message: "Only features/<area>/api.ts may use the API client. Import from there.",
            },
          ],
        },
      ],
    },
  },
]);
