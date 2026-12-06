# features

One folder per area of the site. Each feature owns its components, hooks and **services**.

```
features/<area>/
├─ api.ts          services: one function per API call (getPerson, searchPeople...)
├─ components/     UI used only by this feature (built from components/ui)
└─ hooks/          behaviour used only by this feature
```

## Rules

- **Pages and components never call the API client or `fetch` directly.** They call functions from `api.ts`.
- `api.ts` uses the one client in `lib/api-client` (base URL, auth token, errors and cache tags live there),
  and the types come from the generated schema. No hand-written API types.
- Public reads run in Server Components with Next.js cache tags. Admin screens use TanStack Query.
- Code used by two or more features moves to `components/` or `lib/`.
- Heavy libraries (React Flow, ELK, GSAP, Lenis, chat) are loaded with `next/dynamic` or `import()` only
  on the pages that need them.
