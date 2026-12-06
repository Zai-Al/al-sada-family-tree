# providers

React context providers, mounted once in `app/[locale]/layout.tsx`:

- **Theme** (`next-themes`, `data-theme="light" | "dark"`, no flash on load)
- **Text size** (A / A+ / A++) and **Less motion**: `PreferencesProvider`, saved in localStorage and
  applied to `<html data-text-size data-motion>` before first paint by `PreferencesScript` (in `<head>`).
  localStorage, not cookies: the server never needs them, so pages stay static and cached.
- **Query client** (TanStack Query, admin portal only, Phase 2)

Components read them through hooks: `usePreferences()`, and `useReducedMotion()` (true when the phone asks
for reduced motion OR the site's switch is on). Every animation checks `useReducedMotion()`.
