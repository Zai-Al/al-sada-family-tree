# Architecture

_Public, cleaned summary of the technical plan. TODO(phase 0): expand from the private plan (decision D12)._

## Services

- **web** (Next.js, Vercel project `web`): pages only. No database access, no secrets except its revalidate token.
- **api** (FastAPI, Vercel project `api`, `/v1`): the only door to data, Storage and Gemini.
- **Supabase**: Postgres with RLS, Auth (admins only, password + TOTP), Storage.

Deploy order: database → API → web. Each layer stays compatible with the one before it.

## Dynamic site settings

Branding and home page content are **data**, not code. A one-row `site_settings` table holds the site
name, description, home page hero title and intro, SEO description, footer text and contact details,
each in Arabic and English, plus Storage paths for the logo (light and dark), favicon and Open Graph
image (bucket `branding`).

- Edited in **Admin > Site settings** (English UI, each field with an Arabic twin, like a CMS profile page).
- Read by the web app's layout and home page through `GET /v1/site-settings`, cached with the tag
  `site-settings`; a save triggers revalidation so the change shows at once.
- `web/public/fallback/` keeps only neutral placeholders for an empty setting or an unreachable API.

## The parallax tree

Full tree: decorative layers (sky, far, mid, tree, near) follow React Flow's viewport by a depth factor
through `gsap.quickTo`, writing transforms directly. Home and guided pages: scroll-driven parallax with
Lenis + ScrollTrigger. All motion stops with `prefers-reduced-motion` or the "Less motion" switch.

## Code structure

| Layer | Web (`web/`) | API (`api/`) |
|---|---|---|
| Entry | pages in `app/` (Server Components first) | `routers/` (thin) |
| Logic | `features/<area>/` | `services/` (family rules) |
| Data access | `features/<area>/api.ts` → one generated client in `lib/api-client` | `repositories/` (all queries, SQLAlchemy) → `core/db.py` |
| Shapes | generated TypeScript types | `schemas/` (Pydantic, the API contract), `models/` (SQLAlchemy, the database schema) |
| Shared | `components/ui` (variants), `components/providers`, `lib/` | `core/` (settings, deps, http, cache, auth), `schemas/common.py`, `models/base.py`, `integrations/` |

Patterns: ORM models with generated Alembic migrations ([ADR 0005](decisions/0005-orm-and-migrations.md)), repository, service layer, dependency injection (FastAPI `Depends`), unit of work (one
transaction per request), cached single instances for the DB pool and clients, adapters for outside
services, component variants on the web. See [ADR 0003](decisions/0003-code-structure-and-patterns.md).

## Performance

- Async end to end in the API; independent calls in parallel; CPU-heavy work in a thread.
- API and database in the same region: Mumbai (Supabase `ap-south-1`, Vercel `bom1`, pinned in both `vercel.json` files). Neither host has a Gulf region; Mumbai is the closest both offer.
- Caching in three layers: Next.js cache with on-demand revalidation, CDN headers on public API reads,
  precomputed tree per branch.
- Heavy browser libraries load only on the pages that use them; tree layout in a Web Worker.
- Assistant answers stream with Server-Sent Events; admin badges poll.

See [ADR 0004](decisions/0004-performance-and-realtime.md).
