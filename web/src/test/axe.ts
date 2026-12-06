// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import axe from "axe-core";

/** Accessibility violations in a rendered element (jsdom). Colour contrast needs a real browser,
 *  so it is checked by the Playwright tests instead. */
export async function axeViolations(container: Element) {
  const result = await axe.run(container, {
    runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
    rules: { "color-contrast": { enabled: false } },
  });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(", ")}`);
}
