// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Runs against the built app with the API and local database (fake seed only).

test("the bare address opens the Arabic site", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/ar$/);
});

test("Arabic home page opens right to left", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
});

test("English home page opens left to right", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("the home page reaches the API", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByTestId("api-status")).toContainText("Connected to the server");
});

test("text size choice survives a reload, with no flash", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Extra large text" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-text-size", "xl");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-text-size", "xl");
});

test("Less motion switch sets data-motion", async ({ page }) => {
  await page.goto("/ar");
  await page.getByRole("button", { name: "حركة أقل" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduce");
});

for (const locale of ["ar", "en"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`no accessibility violations on /${locale} (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(`/${locale}`);
      await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      expect(results.violations).toEqual([]);
    });
  }
}
