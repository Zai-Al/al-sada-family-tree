# API

Base path `/v1`. Interactive docs at `/docs` on local and preview (off in production).

| Area | Routes (planned) | Access |
|---|---|---|
| health | `GET /v1/health` | public |
| site settings | `GET /v1/site-settings`, `PATCH /v1/site-settings`, `POST /v1/site-settings/upload` | read public, write admin |
| public | `/v1/people/{id}`, `/v1/tree/{branch}`, `/v1/search`, history, archive | public (privacy views) |
| contribute | requests (add relative, new baby, story/photo/voice), contact form | guests + Turnstile |
| assistant | chat, relationship finder | public, rate-limited |
| admin | queue, people, branches, roles, changes, import, checker, logs, checks, ai, inbox | admin + aal2 |
| jobs | `/v1/jobs/*` | `X-Jobs-Secret` header (GitHub Actions) |
