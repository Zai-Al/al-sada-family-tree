// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { expect, test } from "@playwright/test";
import { scanAccessibility } from "./helpers";

// The component preview page (/dev/ui) exists in this build because E2E builds with UI_PREVIEW=1.
// Real browsers check what jsdom can't: colour contrast, focus and RTL layout.

for (const locale of ["ar", "en"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`components have no accessibility violations (/${locale}, ${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(`/${locale}/dev/ui`);
      await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
      // Known and accepted (step 0.7 decision: colours exactly as designed): the light "Living"
      // badge text is 4.49:1, just under 4.5. Every other element is checked.
      expect(await scanAccessibility(page, ['[data-known-contrast="living-badge"]'])).toEqual([]);
    });
  }
}

test("the dialog traps focus, closes with Escape and returns focus", async ({ page }) => {
  await page.goto("/ar/dev/ui");
  const trigger = page.getByRole("button", { name: "فتح نافذة" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "إضافة قريب" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "إغلاق" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
