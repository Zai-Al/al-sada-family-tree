# 4. Performance, concurrency and real-time

- Status: accepted (6 Dec 2026)

## Context
Relatives open the site on older phones, often from WhatsApp links. It must feel fast, and everything must run on free tiers.

## Decision
- Async API (async endpoints, async SQLAlchemy engine on psycopg 3 with a tiny pool, shared `httpx.AsyncClient`); parallel calls with `asyncio.TaskGroup`; CPU-heavy work in a thread.
- API function region matches the database region; Vercel Fluid compute on.
- Caching: Next.js fetch cache with tags and on-demand revalidation, CDN cache headers on public API reads, precomputed tree per branch.
- Web: Server Components first, streaming with `loading.tsx`, React Compiler, heavy libraries loaded per page, tree layout in a Web Worker, `useDeferredValue` for search.
- Fonts as subset WOFF2 where the licence allows; images resized to WebP at upload.
- Real-time where it helps: assistant answers stream with Server-Sent Events; admin badges poll every 30 seconds (optionally replaced later by a Supabase Realtime Broadcast ping that carries no data).

## Not chosen
- WebSockets on the API: Vercel functions cannot hold them.
- Browser subscriptions to database tables: would bypass the API, the only door to data.
- Background threads after a response: serverless functions freeze; deferred work uses a queue and scheduled jobs.
- Fastify: a Node.js back end; FastAPI already fills that role.

## Consequences
Most visits are served from cache and never reach the database. Live updates for the public site come from revalidation, not sockets.
