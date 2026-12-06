// Copyright (c) 2026 Zainab Alawi. All rights reserved.

"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { TEXT_SIZES } from "@/components/providers/preferences";

// Plain, accessible controls for theme, text size and "Less motion". Functional only:
// restyled with the brand components in step 0.7 and moved into the header.

const noop = () => () => {};
const BUTTON =
  "min-h-12 min-w-12 rounded-lg border border-current px-3 aria-pressed:bg-fg aria-pressed:text-bg";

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
      <button
        type="button"
        className={BUTTON}
        aria-pressed={mounted ? resolvedTheme === "dark" : undefined}
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        {t("darkMode")}
      </button>

      <div className="flex gap-2" role="group" aria-label={t("textSize")}>
        {TEXT_SIZES.map((size) => (
          <button
            key={size}
            type="button"
            className={BUTTON}
            aria-pressed={mounted ? textSize === size : undefined}
            aria-label={t(`size.${size}`)}
            onClick={() => setTextSize(size)}
          >
            {size === "md" ? "A" : size === "lg" ? "A+" : "A++"}
          </button>
        ))}
      </div>

      <button
        type="button"
        className={BUTTON}
        aria-pressed={mounted ? lessMotion : undefined}
        onClick={() => setLessMotion(!lessMotion)}
      >
        {t("lessMotion")}
      </button>
    </div>
  );
}
