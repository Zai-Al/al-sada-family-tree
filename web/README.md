# web: Al Sada Family site (Next.js)

The front end. It draws pages only: **no database access, no secrets** (besides its revalidate token).
All data comes from the API through the generated, typed client in `src/lib/api-client/`.

## Layout

```
messages/             ar.json, en.json (UI strings; Arabic first)
public/               parallax layer art, robots.txt, fallback/ (placeholder logo + favicon only;
                      the real branding is dynamic, set in Admin > Site settings)
src/
├─ app/[locale]/(public)/   home, tree, guided, person/[id], history, archive, contribute, assistant
├─ app/admin/               English-only admin portal (login, 2fa, dashboard, queue, settings, ...)
├─ app/api/revalidate/      the only server route: refresh pages when the API says data changed
├─ components/              ui (Button, Input, Dialog... with variants), layout, modals, providers
├─ features/                tree (+ parallax), people, search, contribute, assistant, admin;
│                           each with its own api.ts (services, see features/README.md)
├─ i18n/                    next-intl routing (ar default, en)
├─ lib/                     api-client (generated), auth (Supabase sign-in only), env
├─ styles/                  globals.css (CSS tokens, light + dark), tokens.ts (same palette for JS), fonts.ts
└─ fonts/                   DG Faseh files, git-ignored (licence unconfirmed)
e2e/                  Playwright (Chromium + WebKit)
```

## First-time setup (Phase 0)

This folder holds the skeleton. Install the packages once:

```bash
pnpm add next react react-dom next-intl @xyflow/react elkjs gsap lenis \
  @supabase/supabase-js openapi-fetch next-themes class-variance-authority clsx tailwind-merge \
  @tanstack/react-query
pnpm add -D typescript @types/node @types/react @types/react-dom tailwindcss @tailwindcss/postcss \
  eslint eslint-config-next prettier prettier-plugin-tailwindcss \
  vitest jsdom @testing-library/react @playwright/test @axe-core/playwright openapi-typescript \
  babel-plugin-react-compiler
cp .env.example .env.local      # fill in the local values
```

## Conventions

- **Data:** page → `features/<area>/api.ts` → `lib/api-client`. Never `fetch` in a component.
- **UI:** one component per kind with variants (`<Button variant="primary" size="lg">`), styled only with
  brand tokens. No hard-coded colours, no left/right classes (use `ms-`, `pe-`, `start-`).
- **Server Components first;** `"use client"` only for interactive parts. `loading.tsx` / `error.tsx` per route.
- **Speed:** React Compiler on; heavy libraries loaded only where used; `useDeferredValue` for live search;
  animations only on `transform` / `opacity` and off with "Less motion".

## Run

```bash
pnpm dev            # http://localhost:3000 (redirects to /ar)
pnpm lint && pnpm typecheck && pnpm test
pnpm e2e
```

## Deploy

Vercel project **`web`**, deployed only by `.github/workflows/deploy.yml` (Vercel Git deploys are off).
