# Al Sada Family «عائلة السادة»

A bilingual (Arabic first, English) family tree website where relatives across Bahrain, Kuwait and Basra can explore the family, read its history, and send stories, documents, dates and new births without creating an account.

**Live site:** _TODO: add the URL after the first production deploy._

Built for elderly relatives first: large text, simple screens, right-to-left Arabic, phone and desktop, light and dark. Family content lives in a database and is reviewed by admins in a private, two-factor-protected portal. Even the logo, favicon and home page text are edited there, so changing the site never needs a code change.

> _TODO: screenshots / GIF of the parallax tree (light and dark, Arabic and English). Fake data only._

---

## Highlights

- **Two tree views.** A guided tree (one person and their direct relatives, big cards) and a full tree you can pan and zoom, with a **camera-driven parallax**: decorative layers follow the tree's camera at different depths, so the scene feels deep instead of sliding.
- **Arabic first.** Full right-to-left layout, Arabic-tolerant search (أ/إ/آ, ة/ه, ى/ي and diacritics all match), names stored in Arabic and English.
- **Contribute without an account.** Guests send new relatives, births, stories, photos and voice notes as requests. Admins approve, edit or reject them, and every change is logged.
- **Data rules enforced by the database.** At most one father and one mother per person, no one can be their own ancestor, marriages carry status and dates. No bug in the app can break them.
- **Privacy by default for living people.** Their birth dates, photos and stories stay hidden unless an admin makes them public. The rule lives in database views, so it can't leak through the API.
- **Family Assistant.** Answers questions only from the family data (RAG with pgvector + Gemini). The relationship finder computes the path in SQL and picks the kinship term (عم، خال، ابن عم...) from a fixed table; the AI only phrases the sentence.
- **Dynamic site settings.** Logo, favicon, site name and description, home page text, SEO text and contact details are edited in **Admin > Site settings**, each with an Arabic twin.
- **Admin portal.** Email + password + authenticator code, review queue, change log, Excel import, data checker, system log, live health checks, AI knowledge rebuild, inbox.

## Architecture

```mermaid
flowchart LR
    V([Relative]) --> WEB
    A([Admin]) --> WEB

    subgraph Vercel_web["Vercel · project web"]
        WEB["Next.js (App Router)<br/>TypeScript · Tailwind · next-intl<br/>React Flow · GSAP + Lenis"]
    end

    subgraph Vercel_api["Vercel · project api"]
        API["FastAPI /v1<br/>Python · Pydantic v2"]
    end

    subgraph Supabase
        DB[("Postgres + RLS<br/>pg_trgm · pgvector")]
        AUTH["Auth<br/>password + TOTP"]
        ST["Storage<br/>photos · documents · voice · branding"]
    end

    GEM["Google Gemini<br/>chat · translation · embeddings"]

    WEB -- "typed HTTP (OpenAPI client)" --> API
    WEB -- "admin sign-in only" --> AUTH
    API -- "SQL via pooler, RLS claims per request" --> DB
    API -- "verifies admin JWT (JWKS + aal2)" --> AUTH
    API -- "signed upload URLs" --> ST
    API --> GEM
    API -. "revalidate pages after changes" .-> WEB
```

**Rules that keep the two apps apart:** the web app never talks to the database and holds no secrets. The API is the only door to data, checks every admin request (signature, 2FA, admin role) and sets row-level-security claims for each request. The contract between them is the API's OpenAPI file, turned into a typed TypeScript client; CI fails if it is out of date.

## Key decisions

| Decision | Why |
|---|---|
| **Separate web and API** (two Vercel projects, one repo) | Clean separation of UI and data. Each deploys and rolls back on its own; the API is versioned (`/v1`). |
| **FastAPI on Vercel**, not a sleeping free host | Relatives open links from WhatsApp; a one-minute cold start is not acceptable. |
| **Data rules in Postgres** (constraints, triggers, RLS) | The last line of defence; neither app can break family-tree rules. |
| **SQLAlchemy models + Alembic migrations** | Change a model, generate the migration, apply it. RLS, triggers and functions are declared next to the models (`alembic_utils`); CI fails if models and migrations drift. |
| **Dynamic site settings** | Branding and home page text are content, not code. |
| **GSAP + Lenis** for motion | Best tools for scroll and camera parallax; respects `prefers-reduced-motion` and a "Less motion" switch. |
| **pgvector inside the same database** | One database, one backup, one set of security rules for the assistant's knowledge. |
| **Deploys from GitHub Actions** | Migrations (with approval) → API → web, only after every check passes. |
| **Free tiers only** | Vercel Hobby, Supabase Free, Gemini free tier, Cloudflare Turnstile, GitHub Actions. |

## Security and privacy

- Admin-only login (no public accounts), sign-ups disabled, email + password + TOTP; the API checks `aal2` itself
- Row-level security on every table; guests can only insert requests
- Living-people privacy enforced in database views
- Cloudflare Turnstile and per-IP rate limits on every public form
- Strict CORS (web origins only), security headers, no stack traces in responses
- No real family data, secrets or private notes in this repository: `.gitignore`, a pre-commit guard, gitleaks, and GitHub push protection
- Seed data is generated and fictional; CI checks its header
- Weekly encrypted backups to a private location

## Tech stack

**Web:** Next.js (App Router), React, TypeScript, Tailwind CSS v4, next-intl (Arabic/English, RTL), React Flow + ELK.js, GSAP + Lenis, Radix UI (shadcn/ui), supabase-js (sign-in only), openapi-fetch
**API:** Python 3.13, FastAPI, Pydantic v2, pydantic-settings, SQLAlchemy 2.0 (async, psycopg 3), Alembic + alembic_utils, PyJWT, google-genai, uv
**Data and AI:** Supabase Postgres (RLS, pg_trgm, pgvector), Supabase Auth and Storage, Google Gemini
**Quality:** Vitest, Testing Library, Playwright + axe (Chromium and WebKit), Lighthouse CI, pytest, Ruff, mypy, pgTAP, ESLint, Prettier, Lefthook, gitleaks, CodeQL, Dependabot
**Hosting:** Vercel (web and api), Supabase

## Repository layout

```
web/         Next.js site: public pages (/ar, /en), English-only admin portal (/admin)
api/         FastAPI service: routers → services → repositories, ORM models + Alembic migrations, Pydantic schemas, core
supabase/    local Supabase stack config, pgTAP tests, generated fake seed
scripts/     fake seed generator, seed and private-file checks, API client generator, CI font setup
docs/        architecture, API, data model, decision records
.github/     CI and deploy workflows, Dependabot, PR template
```

## Getting started (local)

Prerequisites: Node.js 24 + pnpm, Python 3.13 + uv, Docker Desktop, Supabase CLI.

```bash
cp web/.env.example web/.env.local     # fill in local values
cp api/.env.example api/.env
make setup
make dev        # Supabase (Docker) + API on :8000 + web on :3000
```

All seed data is fictional. Setup details: [web/README.md](web/README.md), [api/README.md](api/README.md), [supabase/README.md](supabase/README.md).

## CI/CD

| Workflow | When | What |
|---|---|---|
| Web CI | `web/**` changes | ESLint, Prettier, type check, Vitest, build, API client is current |
| API CI | `api/**` changes | Ruff, mypy, pytest (unit + local Supabase), OpenAPI breaking-change check |
| Database | models, migrations or `supabase/**` change | Alembic migrations from zero, `alembic check`, undo/redo, pgTAP, lint, seed is fake |
| E2E | pull requests | Playwright on Chromium + WebKit, Arabic + English, axe |
| Preview + Lighthouse | pull requests | preview deploys of changed services, performance and accessibility budgets |
| Deploy | push to `main` | Alembic migrations (approval) → API + health check → web + smoke test |
| Security, CodeQL | push, PR, weekly | gitleaks, dependency review, code scanning (TypeScript + Python) |
| Keep alive, Jobs, Backup | scheduled | health ping, translation retries, encrypted weekly backup |

`main` is protected and only moves forward to commits that passed CI.

## Versioning

Releases follow [Semantic Versioning](https://semver.org) (`vMAJOR.MINOR.PATCH`). Each release to `main` is tagged, with notes on the Releases page.

| Part | Goes up for | Example |
|---|---|---|
| **MAJOR** | A redesign, or an API or database change that needs a migration | `v2.0.0` |
| **MINOR** | A new feature (`feat:` commits) | `v1.1.0` |
| **PATCH** | Fixes, dependency updates and small changes (`fix:`, `chore:`, `style:`) | `v1.0.1` |

## License

Copyright (c) 2026 Zainab Alawi. All rights reserved. The code is published so it can be read and reviewed; it may not be copied, reused or redistributed without my written permission. See [LICENSE](LICENSE).

The family content is not licensed for any reuse, including AI training. See [CONTENT-NOTICE.md](CONTENT-NOTICE.md).

## Credits

- **Arabic font: DG Faseh («فصيح»)** by [Hossam El Deen Ahmed](https://harflibrary.com/designers/hossam-el-deen-ahmed), used under its commercial and personal use licence ([Harf Library](https://harflibrary.com/fonts/Faseh)). The font files are not included in this repository.
- **English font: Lora** by Cyreal, [SIL Open Font License](https://openfontlicense.org).
- **CI stand-in font: Noto Naskh Arabic** by Google, [SIL Open Font License](https://openfontlicense.org) (`web/ci/fonts/`). Used only when CI has no access to the DG Faseh files; never on the live site.
