// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { themes } from "./tokens";

// tokens.ts (for JS) and globals.css (for CSS) hold the same colours twice. This keeps them equal.
const css = readFileSync(join(__dirname, "globals.css"), "utf8");

function block(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  const body = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(([, name, value]) => [
      name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()),
      value.toUpperCase(),
    ]),
  );
}

describe("design tokens", () => {
  it.each([
    ["light", ":root"],
    ["dark", '[data-theme="dark"]'],
  ] as const)("%s colours in tokens.ts match globals.css", (theme, selector) => {
    const fromCss = block(selector);
    const fromJs = Object.fromEntries(
      Object.entries(themes[theme]).map(([name, value]) => [name, value.toUpperCase()]),
    );
    // Only colour tokens are compared (focus is CSS-only).
    delete fromCss.focus;
    expect(fromJs).toEqual(fromCss);
  });
});
