// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";

/** Every app-wide provider, mounted once in each root layout. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      themes={["light", "dark"]}
      defaultTheme="system"
      enableSystem
    >
      <PreferencesProvider>{children}</PreferencesProvider>
    </ThemeProvider>
  );
}
