// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { expect, test } from "@playwright/test";

test("Arabic home page opens right to left", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("English home page opens left to right", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});
