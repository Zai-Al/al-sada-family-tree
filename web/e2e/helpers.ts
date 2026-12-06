// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

/** Axe scan once colour transitions have finished: mid-transition colours are not what users
 *  read, and scanning them gives false contrast failures (seen in WebKit). */
export async function scanAccessibility(page: Page, exclude: string[] = []) {
  // CSS transitions only: endless animations (spinners) never finish.
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every((a) => !(a instanceof CSSTransition) || a.playState !== "running"),
  );
  let builder = new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]);
  for (const selector of exclude) builder = builder.exclude(selector);
  return (await builder.analyze()).violations;
}
