// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { TEXT_SIZES } from "@/components/providers/preferences";
import { Chip } from "@/components/ui";

// Theme, text size and "Less motion" switches, as Chips (on/off toggles). Moves into the site
// header when the header is built.

const noop = () => () => {};

export function PreferencesBar() {
  const t = useTranslations("preferences");
  const { resolvedTheme, setTheme } = useTheme();
  const { textSize, setTextSize, lessMotion, setLessMotion } = usePreferences();
  // The theme is only known in the browser; render neutral buttons on the server.
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  return (
    <div className="flex flex-wrap items-center gap-3" role="group" aria-label={t("label")}>
      <Chip
        selected={mounted && resolvedTheme === "dark"}
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        {t("darkMode")}
      </Chip>

      <div className="flex gap-2" role="group" aria-label={t("textSize")}>
        {TEXT_SIZES.map((size) => (
          <Chip
            key={size}
            className="min-w-12 justify-center"
            selected={mounted && textSize === size}
            aria-label={t(`size.${size}`)}
            onClick={() => setTextSize(size)}
          >
            {size === "md" ? "A" : size === "lg" ? "A+" : "A++"}
          </Chip>
        ))}
      </div>

      <Chip selected={mounted && lessMotion} onClick={() => setLessMotion(!lessMotion)}>
        {t("lessMotion")}
      </Chip>
    </div>
  );
}
