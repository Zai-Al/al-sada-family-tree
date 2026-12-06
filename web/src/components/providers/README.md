# providers

React context providers, mounted once in `app/[locale]/layout.tsx`:

- **Theme** (`next-themes`, `data-theme="light" | "dark"`, no flash on load)
- **Text size** (A / A+ / A++, saved in a cookie, read on the server so the first paint is right)
- **Less motion** (follows `prefers-reduced-motion`, plus the menu switch saved in a cookie)
- **Query client** (TanStack Query, admin portal only)

Components read them through hooks (`useReducedMotion()`, `useTextSize()`), never through cookies directly.
