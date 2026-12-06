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
└─ fonts/                   DG Faseh WOFF2 files, git-ignored (use allowed, redistribution not; see its README)
e2e/                  Playwright (Chromium + WebKit)
```

## First-time setup

```bash
pnpm install                          # exact versions from pnpm-lock.yaml
cp .env.example .env.local            # fill in the local values (API on :8000)
pnpm exec playwright install chromium webkit   # once, for end-to-end tests
```

Installed in step 0.6: Next.js 16, React 19, next-intl, next-themes, openapi-fetch; dev: TypeScript 6.0,
Tailwind v4, ESLint 9 + eslint-config-next, Prettier, Vitest + Testing Library + jsdom, Playwright + axe,
openapi-typescript, React Compiler. Later phases add their own packages when needed (Radix/shadcn and
class-variance-authority in 0.7, TanStack Query and Supabase JS in Phase 2, React Flow, ELK, GSAP and Lenis in
Phases 1 and 4).

Version notes (revisit when the tooling catches up):

- **TypeScript 6.0, not 7** and **ESLint 9, not 10**: `eslint-config-next` and `typescript-eslint` support
  TypeScript below 6.1 and ESLint up to 9.
- **jsdom 29**: jsdom 30+ needs Node 24.15+.
- `pnpm-workspace.yaml` blocks install scripts (`allowBuilds`) and records that openapi-typescript is
  verified with TypeScript 6.

## Conventions

- **Data:** page → `features/<area>/api.ts` → `lib/api-client`. Never `fetch` in a component.
- **UI:** build from `@/components/ui` (Button, IconButton, Chip, Badge, Card, Field + Input/Select/Textarea,
  Checkbox, Switch, Dialog, Tooltip, Spinner): one component per kind with variants
  (`<Button variant="secondary">`). Colours only through the semantic tokens (`bg-card`, `text-fg-muted`,
  `bg-primary`...), never hex; no left/right classes (use `ms-`, `pe-`, `start-`). Icons: `lucide-react`.
- **Sizes match Figma:** the spacing step is 4px at the default text size, so `h-14` = 56px, `px-7` = 28px,
  `min-h-12` = 48px, and everything scales with the A / A+ / A++ control. Type: `text-display`, `text-h1`…
  `text-h3`, `text-body`, `text-label`, `text-small`.
- **Component preview:** `/ar/dev/ui` and `/en/dev/ui` in `pnpm dev` show every component in both themes.
  Hidden in production builds unless `UI_PREVIEW=1` (E2E sets it to run axe on the page).
- **Server Components first;** `"use client"` only for interactive parts. `loading.tsx` / `error.tsx` per route.
- **Speed:** React Compiler on; heavy libraries loaded only where used; `useDeferredValue` for live search;
  animations only on `transform` / `opacity` and off with "Less motion".
- **Keep pages static.** Public pages are pre-built (`●` in `pnpm build`). Server-side next-intl calls need
  the locale (`setRequestLocale` / `getTranslations({ locale })`); `loading.tsx` is a client component for that
  reason. If a page turns `ƒ` (dynamic) in the build output, find out why before merging.
- **Preferences** (text size, "Less motion") live in localStorage and are applied before first paint by an
  inline script, so the server never needs them and pages stay cacheable.
- **Enforced by ESLint:** no physical direction classes (`ml-`, `pr-`, `left-`, `text-right`...), and no
  `fetch` or API-client import outside `features/*/api.ts`.

## Run

```bash
pnpm dev            # http://localhost:3000 (/ always opens /ar)
pnpm lint && pnpm format:check && pnpm typecheck && pnpm test
pnpm build && pnpm start &
pnpm e2e            # Chromium + WebKit (iPhone), AR + EN, axe in light and dark
pnpm api-client     # regenerate src/lib/api-client/schema.d.ts (API running on :8000)
```

Port 3000 busy (another project running)? Use `pnpm dev --port 3100`, and for end-to-end tests
`pnpm exec next start --port 3100` with `E2E_BASE_URL=http://localhost:3100 pnpm e2e`.

## Deploy

Vercel project **`web`**, deployed only by `.github/workflows/deploy.yml` (Vercel Git deploys are off).
